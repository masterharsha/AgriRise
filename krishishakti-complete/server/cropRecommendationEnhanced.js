const express = require('express');
const router = express.Router();
const axios = require('axios');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const { SOIL_CROP_MAPPING, NPK_DATABASE, CROP_INFO } = require('./soilCropData');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// Crop yield and market data
const CROP_MARKET_DATA = {
  'Rice': { yieldPerAcre: 2500, marketPrice: 2200, riskLevel: 'Low', profitMargin: 15 },
  'Wheat': { yieldPerAcre: 2000, marketPrice: 2400, riskLevel: 'Low', profitMargin: 12 },
  'Sugarcane': { yieldPerAcre: 35000, marketPrice: 300, riskLevel: 'High', profitMargin: 20 },
  'Cotton': { yieldPerAcre: 1000, marketPrice: 6500, riskLevel: 'Medium', profitMargin: 18 },
  'Soybean': { yieldPerAcre: 800, marketPrice: 4200, riskLevel: 'Medium', profitMargin: 16 },
  'Ragi': { yieldPerAcre: 1200, marketPrice: 3500, riskLevel: 'Low', profitMargin: 14 },
  'Groundnut': { yieldPerAcre: 1000, marketPrice: 6000, riskLevel: 'Medium', profitMargin: 17 },
  'Bajra': { yieldPerAcre: 1500, marketPrice: 2000, riskLevel: 'Low', profitMargin: 13 },
  'Barley': { yieldPerAcre: 1800, marketPrice: 1800, riskLevel: 'Low', profitMargin: 11 },
  'Tea': { yieldPerAcre: 1500, marketPrice: 15000, riskLevel: 'Medium', profitMargin: 25 },
  'Coffee': { yieldPerAcre: 800, marketPrice: 20000, riskLevel: 'Medium', profitMargin: 28 },
  'Cashew': { yieldPerAcre: 500, marketPrice: 12000, riskLevel: 'Low', profitMargin: 22 },
  'Jute': { yieldPerAcre: 2000, marketPrice: 4500, riskLevel: 'Medium', profitMargin: 14 },
  'Cardamom': { yieldPerAcre: 200, marketPrice: 150000, riskLevel: 'High', profitMargin: 35 },
  'Sugar beet': { yieldPerAcre: 25000, marketPrice: 350, riskLevel: 'Medium', profitMargin: 16 }
};

// Get current season
function getCurrentSeason() {
  const month = new Date().getMonth() + 1;
  if (month >= 6 && month <= 9) return 'Kharif';
  if (month >= 10 || month <= 3) return 'Rabi';
  return 'Summer';
}

// Get weather data (using OpenWeatherMap API)
async function getWeatherData(location = 'Bangalore,IN') {
  try {
    const apiKey = process.env.OPENWEATHER_API_KEY || 'demo';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;
    const response = await axios.get(url);

    return {
      temperature: response.data.main.temp,
      humidity: response.data.main.humidity,
      rainfall: response.data.rain ? response.data.rain['1h'] || 0 : 0,
      description: response.data.weather[0].description,
      location: response.data.name
    };
  } catch (error) {
    // Return simulated data if API fails
    return {
      temperature: 28,
      humidity: 65,
      rainfall: 0,
      description: 'Clear sky',
      location: 'Bangalore'
    };
  }
}

// Get crop recommendations using Gemini AI
router.post('/recommend', async (req, res) => {
  try {
    const { soilType, landSize, waterSource, location, crop } = req.body;

    // Get eligible crops for soil type
    const soilKey = soilType.toLowerCase().replace(/ /g, '_').replace(/\//g, '_');
    const soilData = SOIL_CROP_MAPPING[soilKey];

    if (!soilData) {
      return res.status(400).json({ error: 'Invalid soil type' });
    }

    const eligibleCrops = soilData.crops;

    // Get weather data
    const weather = await getWeatherData(location);
    const currentSeason = getCurrentSeason();

    // Calculate profitability for each crop
    const recommendations = eligibleCrops.map(cropName => {
      const marketData = CROP_MARKET_DATA[cropName] || {
        yieldPerAcre: 1000,
        marketPrice: 3000,
        riskLevel: 'Medium',
        profitMargin: 15
      };

      const expectedYield = marketData.yieldPerAcre * parseFloat(landSize);
      const grossRevenue = (expectedYield * marketData.marketPrice) / 100; // Price per quintal
      const estimatedCost = grossRevenue * (1 - marketData.profitMargin / 100);
      const netProfit = grossRevenue - estimatedCost;
      const profitPercentage = marketData.profitMargin;

      return {
        crop: cropName,
        expectedProfit: Math.round(netProfit),
        profitPercentage: profitPercentage,
        riskLevel: marketData.riskLevel,
        season: currentSeason,
        yield: expectedYield,
        revenue: Math.round(grossRevenue)
      };
    });

    // Sort by profit
    recommendations.sort((a, b) => b.expectedProfit - a.expectedProfit);

    // Get top recommendation
    const topRecommendation = recommendations[0];
    const alternatives = recommendations.slice(1, 4);

    res.json({
      recommended: {
        ...topRecommendation,
        image: `/images/crops/${topRecommendation.crop.toLowerCase().replace(/ /g, '-')}.jpg`,
        soilType: soilData.name,
        weather: weather,
        waterRequirement: CROP_INFO[topRecommendation.crop]?.waterRequirement || 'Medium'
      },
      alternatives: alternatives.map(alt => ({
        ...alt,
        image: `/images/crops/${alt.crop.toLowerCase().replace(/ /g, '-')}.jpg`
      })),
      weather: weather,
      season: currentSeason
    });

  } catch (error) {
    console.error('Crop recommendation error:', error);
    res.status(500).json({ error: 'Failed to generate recommendations' });
  }
});

// Get crops for soil type (for filter system)
router.get('/crops-by-soil/:soilType', (req, res) => {
  try {
    const soilType = req.params.soilType.toLowerCase().replace(/ /g, '_').replace(/\//g, '_');
    const soilData = SOIL_CROP_MAPPING[soilType];

    if (!soilData) {
      return res.status(404).json({ error: 'Soil type not found' });
    }

    res.json({
      soilType: soilData.name,
      crops: soilData.crops,
      characteristics: soilData.characteristics
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch crops' });
  }
});

module.exports = router;
