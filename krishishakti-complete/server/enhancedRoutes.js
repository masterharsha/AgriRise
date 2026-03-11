const express = require('express');
const router = express.Router();
const { getCropsForSoil, getNPKRecommendation, getCropInfo } = require('./soilCropData');
const { calculateProfit, getRiskLevel, getAIRecommendations, getCurrentSeason, MARKET_PRICES } = require('./cropRecommendation');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'demo-key');

// 1. Soil → Crop Filter
router.post('/get-crops-for-soil', (req, res) => {
  const { soilType } = req.body;
  try {
    const crops = getCropsForSoil(soilType);
    res.json({ success: true, crops, soilType });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 2. Crop Recommendation with AI & Weather
router.post('/crop-recommendation', async (req, res) => {
  const { soilType, crop, landSize, waterSource, weather, location } = req.body;

  try {
    const currentSeason = getCurrentSeason();
    const cropInfo = getCropInfo(crop);
    const profit = calculateProfit(crop, landSize, waterSource, weather);
    const risk = getRiskLevel(crop, soilType, currentSeason, weather);

    // Get AI recommendations
    const aiAdvice = await getAIRecommendations({
      soilType,
      currentCrop: crop,
      landSize,
      waterSource,
      weather,
      season: currentSeason,
      location
    });

    res.json({
      success: true,
      crop,
      cropInfo,
      profit,
      risk,
      season: currentSeason,
      aiAdvice,
      weatherImpact: weather || null
    });
  } catch (error) {
    console.error('Crop recommendation error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 3. Digital Twin Farm Simulation
router.post('/digital-twin', (req, res) => {
  const { mainCrop, landSize, soilType, waterSource } = req.body;

  try {
    // Calculate optimal crop distribution
    const mainCropPercentage = 75;
    const companionCropPercentage = 25;

    // Suggest companion crop based on main crop
    const companionCrops = {
      'Tomato': 'Wheat',
      'Cotton': 'Soybean',
      'Rice': 'Fish farming',
      'Sugarcane': 'Wheat',
      'Groundnut': 'Millet'
    };

    const companionCrop = companionCrops[mainCrop] || 'Vegetables';

    // Calculate profits for both
    const mainProfit = calculateProfit(mainCrop, landSize * 0.75, waterSource, null);
    const companionProfit = calculateProfit(companionCrop, landSize * 0.25, waterSource, null);

    const totalProfit = mainProfit.profit + companionProfit.profit;

    res.json({
      success: true,
      layout: {
        mainCrop: { name: mainCrop, percentage: mainCropPercentage, area: landSize * 0.75 },
        companionCrop: { name: companionCrop, percentage: companionCropPercentage, area: landSize * 0.25 }
      },
      irrigation: waterSource,
      totalProfit,
      mainCropProfit: mainProfit,
      companionCropProfit: companionProfit,
      visualization: {
        zones: [
          { crop: mainCrop, color: '#4CAF50', percentage: 75 },
          { crop: companionCrop, color: '#FFC107', percentage: 25 }
        ]
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 4. Smart Irrigation with Realistic Updates
let irrigationCache = {};

router.get('/irrigation-status/:farmerId', (req, res) => {
  const { farmerId } = req.params;
  const now = Date.now();

  // Check cache for this farmer
  if (irrigationCache[farmerId]) {
    const lastUpdate = irrigationCache[farmerId].timestamp;
    const timeDiff = now - lastUpdate;

    // Temperature: update every 30 minutes (1800000 ms)
    // Humidity: update every 30 minutes
    // Soil moisture: update every 1 hour (3600000 ms)

    if (timeDiff < 1800000) { // Less than 30 min, return cached
      return res.json(irrigationCache[farmerId].data);
    }
  }

  // Generate new realistic data
  const temperature = 25 + Math.random() * 15; // 25-40°C realistic range
  const humidity = 40 + Math.random() * 40; // 40-80% realistic range
  const soilMoisture = 30 + Math.random() * 50; // 30-80% realistic range

  const needsIrrigation = soilMoisture < 45;
  const schedule = generateIrrigationSchedule(soilMoisture, temperature, humidity);

  const data = {
    success: true,
    temperature: Math.round(temperature * 10) / 10,
    humidity: Math.round(humidity * 10) / 10,
    soilMoisture: Math.round(soilMoisture * 10) / 10,
    needsIrrigation,
    schedule,
    lastUpdated: new Date().toISOString(),
    nextUpdate: new Date(now + 1800000).toISOString()
  };

  irrigationCache[farmerId] = {
    timestamp: now,
    data
  };

  res.json(data);
});

function generateIrrigationSchedule(moisture, temp, humidity) {
  const schedule = [];
  const hours = [6, 18]; // Morning and evening

  if (moisture < 40) {
    schedule.push({ time: '06:00 AM', duration: '2 hours', amount: '500 liters', priority: 'High' });
    schedule.push({ time: '06:00 PM', duration: '2 hours', amount: '500 liters', priority: 'High' });
  } else if (moisture < 60) {
    schedule.push({ time: '06:00 AM', duration: '1.5 hours', amount: '350 liters', priority: 'Medium' });
  } else {
    schedule.push({ time: 'No irrigation needed', duration: '-', amount: '-', priority: 'Low' });
  }

  return schedule;
}

// 5. Fertilizer Recommendation with NPK Database
router.post('/fertilizer-recommendation', (req, res) => {
  const { crop, soilType, growthStage } = req.body;

  try {
    const npk = getNPKRecommendation(crop, soilType);

    if (!npk) {
      return res.json({
        success: true,
        npk: { n: 19, p: 19, k: 19 }, // Generic fallback
        message: 'Using generic NPK ratio. Specific data not available for this crop-soil combination.',
        timing: 'Consult local agricultural officer'
      });
    }

    // Adjust based on growth stage
    let adjustedNPK = { ...npk };
    if (growthStage === 'seedling') {
      adjustedNPK.n *= 0.5;
      adjustedNPK.p *= 1.2;
    } else if (growthStage === 'flowering') {
      adjustedNPK.p *= 1.3;
      adjustedNPK.k *= 1.2;
    }

    res.json({
      success: true,
      crop,
      soilType,
      growthStage,
      npk: adjustedNPK,
      ratio: `${npk.n}:${npk.p}:${npk.k}`,
      timing: npk.timing,
      unit: npk.unit || 'kg/acre'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 6. Pest & Disease Detection with Gemini Vision
router.post('/detect-pest-disease', async (req, res) => {
  const { imageBase64, crop } = req.body;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `You are an expert plant pathologist. Analyze this plant image and identify:
1. Disease/pest name (be specific, don't always say Leaf Blight)
2. Confidence level (%)
3. Detailed symptoms
4. Recommended treatment/pesticide
5. Organic remedy alternative
6. Risk level (Low/Medium/High)
7. Spread probability

Crop: ${crop || 'Unknown'}

Provide response in JSON format.`;

    const imageParts = [
      {
        inlineData: {
          data: imageBase64.split(',')[1],
          mimeType: "image/jpeg"
        }
      }
    ];

    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    const text = response.text();

    // Try to parse JSON, fallback to text
    let detection;
    try {
      detection = JSON.parse(text);
    } catch (e) {
      // Extract info from text response
      detection = {
        disease: extractInfo(text, 'disease') || 'Disease detected',
        confidence: extractConfidence(text) || 75,
        symptoms: extractInfo(text, 'symptoms') || 'Visible damage on leaves',
        treatment: extractInfo(text, 'treatment') || 'Apply recommended fungicide',
        organicRemedy: extractInfo(text, 'organic') || 'Neem oil spray',
        riskLevel: extractInfo(text, 'risk') || 'Medium'
      };
    }

    res.json({
      success: true,
      detection,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Pest detection error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

function extractInfo(text, keyword) {
  const lines = text.split('\n');
  for (let line of lines) {
    if (line.toLowerCase().includes(keyword)) {
      return line.split(':')[1]?.trim();
    }
  }
  return null;
}

function extractConfidence(text) {
  const match = text.match(/(\d+)%/);
  return match ? parseInt(match[1]) : null;
}

// 7. Market Prices with AGMARKNET (demo data)
router.get('/market-prices/:crop', (req, res) => {
  const { crop } = req.params;
  const { mandi } = req.query;

  try {
    const priceData = MARKET_PRICES[crop];

    if (!priceData) {
      return res.status(404).json({ success: false, error: 'Crop not found' });
    }

    res.json({
      success: true,
      crop,
      mandi: mandi || 'Delhi Azadpur',
      pricePerQuintal: Math.round((priceData.min + priceData.max) / 2),
      minPrice: priceData.min,
      maxPrice: priceData.max,
      trend: priceData.trend,
      lastUpdated: new Date().toISOString(),
      forecast7Days: priceData.forecast,
      change: priceData.trend === 'rising' ? '+5%' : priceData.trend === 'falling' ? '-3%' : '0%'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 8. Smart Loan Planning
router.post('/loan-planning', (req, res) => {
  const { landSize, crop, expectedProfit, investment } = req.body;

  try {
    const loanAmount = Math.min(investment * 0.7, landSize * 50000); // Max 70% of investment or 50k/acre
    const interestRate = 7; // 7% annual
    const tenure = 12; // months

    const monthlyEMI = calculateEMI(loanAmount, interestRate, tenure);
    const totalRepayment = monthlyEMI * tenure;
    const totalInterest = totalRepayment - loanAmount;

    res.json({
      success: true,
      loanAmount: Math.round(loanAmount),
      interestRate,
      tenure,
      monthlyEMI: Math.round(monthlyEMI),
      totalRepayment: Math.round(totalRepayment),
      totalInterest: Math.round(totalInterest),
      expectedProfit,
      profitAfterLoan: expectedProfit - totalRepayment,
      recommendation: expectedProfit > totalRepayment ? 'Recommended' : 'High Risk'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

function calculateEMI(principal, rate, tenure) {
  const monthlyRate = rate / (12 * 100);
  return (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);
}

module.exports = router;
