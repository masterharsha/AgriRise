const express = require('express');
const router = express.Router();
const axios = require('axios');
const NodeCache = require('node-cache');

// Cache for market prices (TTL: 6 hours)
const priceCache = new NodeCache({ stdTTL: 21600 });

// Crop name mapping for AGMARKNET
const CROP_MAPPING = {
  'Tomato': 'Tomato',
  'Tomatoes': 'Tomato',
  'Onion': 'Onion',
  'Potato': 'Potato',
  'Rice': 'Paddy(Dhan)(Common)',
  'Wheat': 'Wheat',
  'Cotton': 'Cotton',
  'Sugarcane': 'Sugarcane',
  'Groundnut': 'Groundnut',
  'Soybean': 'Soybean'
};

// Simulated historical price data (for demonstration)
function generatePriceHistory(currentPrice, days = 7) {
  const history = [];
  let price = currentPrice * 0.9; // Start 10% lower

  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    // Random price fluctuation
    price += (Math.random() - 0.45) * (currentPrice * 0.05);
    price = Math.max(currentPrice * 0.8, Math.min(currentPrice * 1.2, price));

    history.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(price)
    });
  }

  return history;
}

// Generate price forecast
function generateForecast(currentPrice, trend, days = 7) {
  const forecast = [];
  let price = currentPrice;
  const trendMultiplier = trend === 'up' ? 1.02 : trend === 'down' ? 0.98 : 1.0;

  for (let i = 1; i <= days; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);

    price = price * trendMultiplier;
    price += (Math.random() - 0.5) * (currentPrice * 0.03);

    forecast.push({
      date: date.toISOString().split('T')[0],
      day: date.toLocaleDateString('en-IN', { weekday: 'short' }),
      predictedPrice: Math.round(price),
      confidence: Math.max(60, 95 - (i * 5)) // Confidence decreases over time
    });
  }

  return forecast;
}

// Get market price for crop
router.get('/price/:cropName', async (req, res) => {
  try {
    const cropName = req.params.cropName;
    const location = req.query.location || 'Bangalore';

    // Check cache first
    const cacheKey = `${cropName}_${location}`;
    const cachedPrice = priceCache.get(cacheKey);

    if (cachedPrice) {
      return res.json(cachedPrice);
    }

    // Try to fetch from AGMARKNET (Note: This requires an API key and proper setup)
    // For now, we'll use simulated data
    let currentPrice;
    let mandiName;

    // Simulated prices (in real app, fetch from AGMARKNET API)
    const simulatedPrices = {
      'Tomato': { price: 1800, mandi: 'Bangalore Mandi' },
      'Tomatoes': { price: 1800, mandi: 'Bangalore Mandi' },
      'Onion': { price: 2200, mandi: 'Bangalore Mandi' },
      'Potato': { price: 1500, mandi: 'Bangalore Mandi' },
      'Rice': { price: 2400, mandi: 'Bangalore Mandi' },
      'Wheat': { price: 2200, mandi: 'Bangalore Mandi' },
      'Cotton': { price: 6500, mandi: 'Bangalore Mandi' },
      'Sugarcane': { price: 320, mandi: 'Bangalore Mandi' },
      'Groundnut': { price: 6000, mandi: 'Bangalore Mandi' },
      'Soybean': { price: 4200, mandi: 'Bangalore Mandi' }
    };

    const priceData = simulatedPrices[cropName] || { price: 2000, mandi: 'Local Mandi' };
    currentPrice = priceData.price;
    mandiName = priceData.mandi;

    // Calculate price change
    const lastWeekPrice = currentPrice * (0.95 + Math.random() * 0.1);
    const priceChange = ((currentPrice - lastWeekPrice) / lastWeekPrice) * 100;
    const trend = priceChange > 2 ? 'up' : priceChange < -2 ? 'down' : 'stable';

    // Generate history and forecast
    const history = generatePriceHistory(currentPrice, 7);
    const forecast = generateForecast(currentPrice, trend, 7);

    // Determine recommendation
    let recommendation, reasoning;
    if (trend === 'up') {
      recommendation = 'HOLD';
      reasoning = `Prices are trending upward (${priceChange.toFixed(1)}% increase). Better prices expected in next 3-5 days.`;
    } else if (trend === 'down') {
      recommendation = 'SELL NOW';
      reasoning = `Prices are declining (${Math.abs(priceChange).toFixed(1)}% decrease). Sell immediately to avoid further loss.`;
    } else {
      recommendation = 'SELL OR HOLD';
      reasoning = `Prices are stable. You can sell now or wait for better opportunities.`;
    }

    const response = {
      crop: cropName,
      currentPrice: currentPrice,
      unit: 'per quintal',
      mandi: mandiName,
      location: location,
      priceChange: {
        value: priceChange.toFixed(1),
        percentage: `${priceChange > 0 ? '+' : ''}${priceChange.toFixed(1)}%`,
        trend: trend,
        period: 'from last week'
      },
      history: history,
      forecast: forecast,
      recommendation: {
        action: recommendation,
        reasoning: reasoning,
        confidence: 75
      },
      lastUpdated: new Date().toISOString()
    };

    // Cache the response
    priceCache.set(cacheKey, response);

    res.json(response);

  } catch (error) {
    console.error('Market price error:', error);
    res.status(500).json({ error: 'Failed to fetch market prices' });
  }
});

// Get multiple mandi prices for comparison
router.get('/mandis/:cropName', (req, res) => {
  try {
    const cropName = req.params.cropName;

    // Simulated mandi prices
    const basePrice = 1800;
    const mandis = [
      {
        name: 'Bangalore Central Mandi',
        price: basePrice,
        distance: '5 km',
        rating: 4.5
      },
      {
        name: 'Mysore Wholesale Market',
        price: Math.round(basePrice * 1.05),
        distance: '140 km',
        rating: 4.2
      },
      {
        name: 'Tumkur Agricultural Market',
        price: Math.round(basePrice * 0.95),
        distance: '70 km',
        rating: 4.0
      },
      {
        name: 'Hassan Mandi',
        price: Math.round(basePrice * 1.08),
        distance: '180 km',
        rating: 4.3
      }
    ];

    res.json({
      crop: cropName,
      mandis: mandis,
      bestPrice: mandis.reduce((max, m) => m.price > max.price ? m : max, mandis[0])
    });

  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch mandi prices' });
  }
});

module.exports = router;
