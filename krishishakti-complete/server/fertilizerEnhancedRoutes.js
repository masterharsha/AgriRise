const express = require('express');
const router = express.Router();
const { NPK_DATABASE } = require('./soilCropData');

// Get NPK recommendation for crop and soil
router.post('/recommend', (req, res) => {
  try {
    const { crop, soilType, growthStage, landSize } = req.body;

    // Get NPK data
    const cropData = NPK_DATABASE[crop];
    if (!cropData) {
      return res.status(404).json({ error: 'Crop not found in database' });
    }

    const soilKey = soilType.toLowerCase().replace(/ /g, '_').replace(/\//g, '_');
    const npkData = cropData[soilKey];

    if (!npkData) {
      return res.status(404).json({
        error: 'No NPK data for this crop-soil combination',
        availableSoils: Object.keys(cropData)
      });
    }

    // Calculate total fertilizer needed based on land size
    const areaMultiplier = parseFloat(landSize) || 1;
    const totalN = npkData.n * areaMultiplier;
    const totalP = npkData.p * areaMultiplier;
    const totalK = npkData.k * areaMultiplier;

    // Adjust for growth stage
    let stageMultiplier = 1.0;
    let stageTiming = npkData.timing;

    if (growthStage === 'basal') {
      stageMultiplier = 0.5; // 50% at basal
      stageTiming = 'Apply at sowing/planting';
    } else if (growthStage === 'vegetative') {
      stageMultiplier = 0.3; // 30% during vegetative
      stageTiming = 'Apply during vegetative growth';
    } else if (growthStage === 'flowering') {
      stageMultiplier = 0.2; // 20% at flowering
      stageTiming = 'Apply at flowering stage';
    }

    const stageN = Math.round(totalN * stageMultiplier);
    const stageP = Math.round(totalP * stageMultiplier);
    const stageK = Math.round(totalK * stageMultiplier);

    res.json({
      npk: {
        nitrogen: npkData.n,
        phosphorus: npkData.p,
        potassium: npkData.k,
        ratio: `${npkData.n}:${npkData.p}:${npkData.k}`
      },
      totalRequired: {
        nitrogen: Math.round(totalN),
        phosphorus: Math.round(totalP),
        potassium: Math.round(totalK),
        unit: npkData.unit || 'kg/acre'
      },
      currentStage: {
        nitrogen: stageN,
        phosphorus: stageP,
        potassium: stageK,
        timing: stageTiming
      },
      applicationTiming: npkData.timing,
      landSize: areaMultiplier
    });

  } catch (error) {
    console.error('Fertilizer recommendation error:', error);
    res.status(500).json({ error: 'Failed to generate fertilizer recommendation' });
  }
});

// Get all NPK data for a crop
router.get('/crop/:cropName', (req, res) => {
  try {
    const crop = req.params.cropName;
    const cropData = NPK_DATABASE[crop];

    if (!cropData) {
      return res.status(404).json({ error: 'Crop not found' });
    }

    res.json({
      crop: crop,
      soilTypes: cropData
    });

  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch crop data' });
  }
});

module.exports = router;
