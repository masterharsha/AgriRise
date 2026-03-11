const { GoogleGenerativeAI } = require("@google/generative-ai");
const { getCropInfo, SOIL_CROP_MAPPING } = require('./soilCropData');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'demo-key');

// Market price data (can be replaced with AGMARKNET API)
const MARKET_PRICES = {
  'Rice': { min: 2000, max: 2500, trend: 'stable', forecast: [2100, 2200, 2300, 2200, 2150, 2200, 2250] },
  'Wheat': { min: 2200, max: 2600, trend: 'rising', forecast: [2300, 2350, 2400, 2450, 2500, 2550, 2600] },
  'Cotton': { min: 6000, max: 7500, trend: 'rising', forecast: [6500, 6700, 6900, 7100, 7200, 7300, 7400] },
  'Sugarcane': { min: 280, max: 350, trend: 'stable', forecast: [300, 310, 315, 310, 305, 310, 320] },
  'Groundnut': { min: 5500, max: 6500, trend: 'rising', forecast: [5800, 5900, 6000, 6100, 6200, 6300, 6400] },
  'Soybean': { min: 4000, max: 4500, trend: 'stable', forecast: [4100, 4200, 4150, 4200, 4250, 4300, 4350] },
  'Tomato': { min: 1500, max: 3000, trend: 'volatile', forecast: [2000, 2500, 2200, 1800, 2300, 2600, 2400] },
  'Bajra': { min: 1800, max: 2200, trend: 'stable', forecast: [1900, 2000, 2050, 2000, 1950, 2000, 2100] },
  'Barley': { min: 1600, max: 2000, trend: 'stable', forecast: [1700, 1800, 1850, 1900, 1850, 1900, 1950] },
  'Ragi': { min: 2500, max: 3000, trend: 'rising', forecast: [2600, 2700, 2750, 2800, 2850, 2900, 2950] }
};

// Yield estimates (tons/acre or quintals/acre)
const YIELD_ESTIMATES = {
  'Rice': { min: 2.5, max: 5, unit: 'tons' },
  'Wheat': { min: 1.5, max: 2.5, unit: 'tons' },
  'Cotton': { min: 8, max: 12, unit: 'quintals' },
  'Sugarcane': { min: 30, max: 40, unit: 'tons' },
  'Groundnut': { min: 8, max: 12, unit: 'quintals' },
  'Soybean': { min: 6, max: 10, unit: 'quintals' },
  'Tomato': { min: 8, max: 15, unit: 'tons' },
  'Bajra': { min: 4, max: 8, unit: 'quintals' },
  'Barley': { min: 6, max: 10, unit: 'quintals' },
  'Ragi': { min: 5, max: 9, unit: 'quintals' }
};

// Season info
const SEASONS = {
  'Kharif': { months: ['June', 'July', 'August', 'September'], current: false },
  'Rabi': { months: ['October', 'November', 'December', 'January', 'February', 'March'], current: false },
  'Zaid': { months: ['April', 'May'], current: false },
  'Year-round': { months: [], current: true }
};

function getCurrentSeason() {
  const month = new Date().getMonth() + 1; // 1-12
  if (month >= 6 && month <= 9) return 'Kharif';
  if (month >= 10 || month <= 3) return 'Rabi';
  if (month >= 4 && month <= 5) return 'Zaid';
  return 'Year-round';
}

function calculateProfit(crop, landSize, waterSource, weather) {
  const marketData = MARKET_PRICES[crop] || { min: 2000, max: 3000 };
  const yieldData = YIELD_ESTIMATES[crop] || { min: 5, max: 10, unit: 'quintals' };

  // Base yield calculation
  let baseYield = (yieldData.min + yieldData.max) / 2;

  // Adjust for land size
  let totalYield = baseYield * landSize;

  // Adjust for water source
  const waterMultiplier = {
    'Canal': 1.0,
    'Borewell': 0.95,
    'River': 1.05,
    'Rainwater': 0.85,
    'Drip Irrigation': 1.1,
    'Sprinkler': 1.05
  };
  totalYield *= (waterMultiplier[waterSource] || 1.0);

  // Adjust for weather (if provided)
  if (weather && weather.rainfall) {
    if (weather.rainfall === 'heavy') totalYield *= 1.05;
    if (weather.rainfall === 'low') totalYield *= 0.9;
  }

  // Convert to quintals if needed
  if (yieldData.unit === 'tons') {
    totalYield = totalYield * 10; // 1 ton = 10 quintals
  }

  // Calculate revenue
  const avgPrice = (marketData.min + marketData.max) / 2;
  const revenue = totalYield * avgPrice;

  // Estimate costs (40-50% of revenue typically)
  const costs = revenue * 0.45;
  const profit = revenue - costs;

  return {
    totalYield: Math.round(totalYield * 10) / 10,
    yieldUnit: 'quintals',
    avgPrice: avgPrice,
    revenue: Math.round(revenue),
    costs: Math.round(costs),
    profit: Math.round(profit),
    profitPerAcre: Math.round(profit / landSize)
  };
}

function getRiskLevel(crop, soilType, season, weather) {
  let riskScore = 0;

  // Check soil compatibility
  const soilKey = soilType.toLowerCase().replace(' ', '_');
  const soilData = SOIL_CROP_MAPPING[soilKey];
  if (soilData && !soilData.crops.includes(crop)) {
    riskScore += 40; // High risk if crop not suitable for soil
  }

  // Check season compatibility
  const cropInfo = getCropInfo(crop);
  const currentSeason = getCurrentSeason();
  if (cropInfo && cropInfo.season && !cropInfo.season.includes(currentSeason)) {
    riskScore += 30; // Medium risk if off-season
  }

  // Weather risk
  if (weather) {
    if (weather.extremeTemp) riskScore += 15;
    if (weather.drought) riskScore += 20;
    if (weather.flood) riskScore += 25;
  }

  // Market volatility
  const marketData = MARKET_PRICES[crop];
  if (marketData && marketData.trend === 'volatile') {
    riskScore += 20;
  }

  if (riskScore < 20) return { level: 'Low', color: 'green', score: riskScore };
  if (riskScore < 50) return { level: 'Medium', color: 'orange', score: riskScore };
  return { level: 'High', color: 'red', score: riskScore };
}

async function getAIRecommendations(params) {
  const { soilType, currentCrop, landSize, waterSource, weather, season, location } = params;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `As an agricultural expert, provide crop recommendations for:

Soil Type: ${soilType}
Current Crop: ${currentCrop || 'None'}
Land Size: ${landSize} acres
Water Source: ${waterSource}
Current Season: ${season || getCurrentSeason()}
Location: ${location || 'India'}
Weather: ${weather ? JSON.stringify(weather) : 'Normal'}

Please recommend:
1. Top 3 suitable crops for this soil and season
2. Intercropping suggestions if applicable
3. Best practices for water management
4. Expected challenges and mitigation
5. Organic farming tips

Keep response concise and practical for farmers.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('AI recommendation error:', error);
    return null;
  }
}

module.exports = {
  getCurrentSeason,
  calculateProfit,
  getRiskLevel,
  getAIRecommendations,
  MARKET_PRICES,
  YIELD_ESTIMATES
};
