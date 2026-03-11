const express = require('express');
const router = express.Router();

// Generate Digital Twin farm layout
router.post('/generate', (req, res) => {
  try {
    const { crop, landSize, soilType, waterSource } = req.body;

    // Calculate crop distribution
    const mainCropPercentage = 75;
    const secondaryCropPercentage = 25;

    // Determine secondary crop based on main crop and soil
    const secondaryCropMap = {
      'Tomato': 'Wheat',
      'Rice': 'Pulses',
      'Wheat': 'Mustard',
      'Cotton': 'Soybean',
      'Sugarcane': 'Wheat',
      'Groundnut': 'Millet',
      'Tea': 'Cardamom',
      'Coffee': 'Spices'
    };

    const secondaryCrop = secondaryCropMap[crop] || 'Vegetables';

    // Generate farm layout grid (10x10)
    const gridSize = 10;
    const layout = [];

    for (let i = 0; i < gridSize; i++) {
      const row = [];
      for (let j = 0; j < gridSize; j++) {
        // First 75 cells are main crop, rest are secondary
        const cellNumber = i * gridSize + j;
        if (cellNumber < 75) {
          row.push({ type: 'main', crop: crop, status: 'healthy' });
        } else {
          row.push({ type: 'secondary', crop: secondaryCrop, status: 'healthy' });
        }
      }
      layout.push(row);
    }

    // Add irrigation points based on water source
    const irrigationPoints = [];
    if (waterSource === 'Canal' || waterSource === 'River') {
      irrigationPoints.push({ x: 0, y: 5, type: 'canal' });
      irrigationPoints.push({ x: 9, y: 5, type: 'canal' });
    } else if (waterSource === 'Borewell' || waterSource === 'Well') {
      irrigationPoints.push({ x: 5, y: 5, type: 'well' });
    } else if (waterSource === 'Rainwater') {
      irrigationPoints.push({ x: 2, y: 2, type: 'tank' });
      irrigationPoints.push({ x: 7, y: 7, type: 'tank' });
    }

    // Calculate profit maximization suggestions
    const suggestions = [
      {
        title: 'Optimize crop distribution',
        description: `Current: ${mainCropPercentage}% ${crop}, ${secondaryCropPercentage}% ${secondaryCrop}`,
        impact: 'Medium',
        profitIncrease: '8-12%'
      },
      {
        title: 'Improve irrigation efficiency',
        description: `Install drip irrigation for ${crop} sections`,
        impact: 'High',
        profitIncrease: '15-20%'
      },
      {
        title: 'Intercropping strategy',
        description: `Add border crop of vegetables between main sections`,
        impact: 'Low',
        profitIncrease: '3-5%'
      }
    ];

    res.json({
      layout: layout,
      mainCrop: {
        name: crop,
        percentage: mainCropPercentage,
        area: (parseFloat(landSize) * mainCropPercentage / 100).toFixed(2)
      },
      secondaryCrop: {
        name: secondaryCrop,
        percentage: secondaryCropPercentage,
        area: (parseFloat(landSize) * secondaryCropPercentage / 100).toFixed(2)
      },
      irrigation: {
        source: waterSource,
        points: irrigationPoints
      },
      suggestions: suggestions,
      totalArea: parseFloat(landSize)
    });

  } catch (error) {
    console.error('Digital Twin generation error:', error);
    res.status(500).json({ error: 'Failed to generate digital twin' });
  }
});

module.exports = router;
