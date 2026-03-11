const express = require('express');
const router = express.Router();
const axios = require('axios');
const NodeCache = require('node-cache');

// Cache for API responses (1 hour TTL)
const cache = new NodeCache({ stdTTL: 3600 });

// Save farmer data
router.post('/farmers', (req, res) => {
  const db = req.app.locals.db;
  const {
    name, village, state, landSize, soilType,
    crop, waterSource, farmMode, language, phone
  } = req.body;

  const sql = `INSERT INTO farmers (name, village, state, land_size, soil_type, crop, water_source, farm_mode, language, phone)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.run(sql, [name, village, state, landSize, soilType, crop, waterSource, farmMode, language, phone], function(err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ success: false, error: err.message });
    }

    res.json({
      success: true,
      farmerId: this.lastID,
      message: 'Farmer data saved successfully'
    });
  });
});

// Get farmer data
router.get('/farmers/:id', (req, res) => {
  const db = req.app.locals.db;
  const sql = 'SELECT * FROM farmers WHERE id = ?';

  db.get(sql, [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true, farmer: row });
  });
});

// Crop recommendation
router.post('/crop-recommendation', async (req, res) => {
  const { soilType, landSize, waterSource, location } = req.body;

  const recommendations = getCropRecommendations(soilType, waterSource, landSize);

  res.json({
    success: true,
    recommendations: recommendations
  });
});

function getCropRecommendations(soilType, waterSource, landSize) {
  const cropDatabase = {
    'black': {
      'borewell': ['Cotton', 'Sugarcane', 'Sunflower'],
      'canal': ['Wheat', 'Soybean', 'Cotton'],
      'rainwater': ['Sorghum', 'Millets', 'Pulses'],
      'river': ['Rice', 'Sugarcane', 'Vegetables']
    },
    'red': {
      'borewell': ['Groundnut', 'Millets', 'Pulses'],
      'canal': ['Cotton', 'Maize', 'Vegetables'],
      'rainwater': ['Ragi', 'Jowar', 'Groundnut'],
      'river': ['Rice', 'Vegetables', 'Fruits']
    },
    'alluvial': {
      'borewell': ['Wheat', 'Rice', 'Sugarcane'],
      'canal': ['Rice', 'Wheat', 'Vegetables'],
      'rainwater': ['Pulses', 'Oilseeds', 'Vegetables'],
      'river': ['Rice', 'Wheat', 'Jute']
    }
  };

  const crops = cropDatabase[soilType]?.[waterSource] || ['Tomatoes', 'Onions', 'Potatoes'];

  return crops.map((crop, index) => ({
    name: crop,
    profit: (15 + 10 * Math.random()).toFixed(0) + '%',
    risk: index === 0 ? 'Low' : index === 1 ? 'Medium' : 'Low',
    season: getCurrentSeason(),
    recommended: index === 0
  }));
}

function getCurrentSeason() {
  const month = new Date().getMonth();
  if (month >= 6 && month <= 10) return 'Kharif';
  if (month >= 10 || month <= 2) return 'Rabi';
  return 'Zaid';
}

// Market prices
router.get('/market-prices/:crop', async (req, res) => {
  const crop = req.params.crop;
  const cacheKey = 'market_' + crop;

  const cached = cache.get(cacheKey);
  if (cached) {
    return res.json(cached);
  }

  const basePrice = {
    'tomatoes': 1800,
    'onions': 1500,
    'potatoes': 1200,
    'rice': 2000,
    'wheat': 2100,
    'cotton': 6000
  };

  const price = basePrice[crop.toLowerCase()] || 1500;
  const forecast = generatePriceForecast(price);

  const response = {
    success: true,
    crop: crop,
    currentPrice: price,
    unit: 'per quintal',
    change: '+5%',
    forecast: forecast,
    recommendation: forecast[forecast.length - 1] > price ? 'HOLD' : 'SELL'
  };

  cache.set(cacheKey, response);
  res.json(response);
});

function generatePriceForecast(basePrice) {
  const forecast = [basePrice];
  for (let i = 1; i <= 6; i++) {
    const change = (Math.random() - 0.4) * 100;
    forecast.push((forecast[i-1] + change).toFixed(0));
  }
  return forecast;
}

// Weather API
router.get('/weather/:location', async (req, res) => {
  const weather = {
    success: true,
    location: req.params.location,
    temperature: (25 + Math.random() * 10).toFixed(0),
    humidity: (60 + Math.random() * 30).toFixed(0),
    rainfall: Math.random() > 0.7 ? 'Expected in 2 days' : 'No rain expected'
  };

  res.json(weather);
});

// Fertilizer recommendations
router.post('/fertilizer-recommendation', (req, res) => {
  const { crop, soilType, landSize } = req.body;

  const recommendation = {
    success: true,
    npk: '19:19:19',
    quantity: (landSize * 2).toFixed(0) + '-' + (landSize * 3).toFixed(0) + ' bags',
    timing: 'Apply in split doses',
    weatherAlert: 'Heavy rain expected in 2 days',
    costEstimate: '₹' + (landSize * 450).toFixed(0) + '-₹' + (landSize * 650).toFixed(0)
  };

  res.json(recommendation);
});

// Government schemes
router.post('/schemes/eligibility', (req, res) => {
  const { landSize } = req.body;

  const schemes = [
    {
      name: 'PM-KISAN',
      eligible: landSize > 0,
      benefit: '₹6,000/year'
    },
    {
      name: 'Soil Health Card',
      eligible: true,
      benefit: 'Free'
    },
    {
      name: 'Kisan Credit Card',
      eligible: landSize >= 1,
      benefit: 'Up to ₹3 lakhs'
    }
  ];

  res.json({
    success: true,
    schemes: schemes.filter(s => s.eligible)
  });
});

// Profit calculator
router.post('/profit-calculator', (req, res) => {
  const { crop, landSize, investment, labour } = req.body;

  const yieldPerAcre = {
    'tomatoes': 12000,
    'onions': 10000,
    'wheat': 3000,
    'rice': 4000
  };

  const pricePerKg = {
    'tomatoes': 18,
    'onions': 15,
    'wheat': 25,
    'rice': 30
  };

  const totalYield = (yieldPerAcre[crop.toLowerCase()] || 10000) * landSize;
  const revenue = totalYield * (pricePerKg[crop.toLowerCase()] || 20);
  const totalCost = parseFloat(investment) + parseFloat(labour);
  const profit = revenue - totalCost;

  res.json({
    success: true,
    revenue: revenue,
    totalCost: totalCost,
    netProfit: profit,
    profitPercentage: ((profit / totalCost) * 100).toFixed(0),
    riskFactor: (10 + Math.random() * 15).toFixed(0)
  });
});

// Get dealers
router.get('/dealers/:category', (req, res) => {
  const dealers = getDealersByCategory(req.params.category);

  res.json({
    success: true,
    category: req.params.category,
    dealers: dealers
  });
});

function getDealersByCategory(category) {
  const dealerDatabase = {
    market: [
      { name: 'Fresh Vegetables Co.', rate: '₹1,850/quintal', phone: '7349546345', location: 'Bangalore Market' },
      { name: 'Direct Farm Exports', rate: '₹1,900/quintal', phone: '7975893443', location: 'Mysore Hub' }
    ],
    fertilizer: [
      { name: 'Agro Suppliers Co.', rate: '₹450/bag', phone: '7349546345', location: '5 km away' },
      { name: "Farmer's Choice", rate: '₹650/bag', phone: '7975893443', location: '8 km away' }
    ]
  };

  return dealerDatabase[category] || [];
}

module.exports = router;
