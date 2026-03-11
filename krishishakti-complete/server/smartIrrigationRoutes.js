const express = require('express');
const router = express.Router();
const NodeCache = require('node-cache');

// Cache for sensor data (TTL in seconds)
const sensorCache = new NodeCache();

// Initialize sensor data
let sensorData = {
  soilMoisture: 65,
  temperature: 28,
  humidity: 72,
  lastUpdated: {
    soilMoisture: Date.now(),
    temperature: Date.now(),
    humidity: Date.now()
  }
};

// Update intervals (in milliseconds)
const UPDATE_INTERVALS = {
  temperature: 30 * 60 * 1000,  // 30 minutes
  humidity: 30 * 60 * 1000,      // 30 minutes
  soilMoisture: 60 * 60 * 1000   // 1 hour
};

// Simulate sensor data updates
function updateSensorData() {
  const now = Date.now();

  // Update temperature every 30 minutes
  if (now - sensorData.lastUpdated.temperature >= UPDATE_INTERVALS.temperature) {
    sensorData.temperature += (Math.random() - 0.5) * 3;
    sensorData.temperature = Math.max(20, Math.min(40, sensorData.temperature));
    sensorData.lastUpdated.temperature = now;
  }

  // Update humidity every 30 minutes
  if (now - sensorData.lastUpdated.humidity >= UPDATE_INTERVALS.humidity) {
    sensorData.humidity += (Math.random() - 0.5) * 5;
    sensorData.humidity = Math.max(40, Math.min(95, sensorData.humidity));
    sensorData.lastUpdated.humidity = now;
  }

  // Update soil moisture every 1 hour
  if (now - sensorData.lastUpdated.soilMoisture >= UPDATE_INTERVALS.soilMoisture) {
    sensorData.soilMoisture += (Math.random() - 0.5) * 8;
    sensorData.soilMoisture = Math.max(20, Math.min(90, sensorData.soilMoisture));
    sensorData.lastUpdated.soilMoisture = now;
  }
}

// Get current sensor data
router.get('/sensors', (req, res) => {
  updateSensorData();

  res.json({
    soilMoisture: Math.round(sensorData.soilMoisture),
    temperature: Math.round(sensorData.temperature * 10) / 10,
    humidity: Math.round(sensorData.humidity),
    lastUpdated: sensorData.lastUpdated,
    updateIntervals: {
      temperature: '30 minutes',
      humidity: '30 minutes',
      soilMoisture: '1 hour'
    }
  });
});

// Generate irrigation schedule
router.post('/schedule', (req, res) => {
  try {
    const { crop, soilType, landSize, weatherForecast } = req.body;

    updateSensorData();

    const moisture = sensorData.soilMoisture;
    const schedule = [];

    // Determine irrigation need
    let irrigationNeeded = false;
    let nextIrrigationDays = 3;
    let irrigationDuration = 2; // hours

    if (moisture < 30) {
      irrigationNeeded = true;
      nextIrrigationDays = 0;
      irrigationDuration = 3;
    } else if (moisture < 50) {
      nextIrrigationDays = 1;
      irrigationDuration = 2.5;
    } else if (moisture < 65) {
      nextIrrigationDays = 2;
      irrigationDuration = 2;
    }

    // Generate schedule for next 7 days
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);

      const needsIrrigation = (i % nextIrrigationDays === 0 && i !== 0) || (i === 0 && irrigationNeeded);

      schedule.push({
        date: date.toISOString().split('T')[0],
        day: date.toLocaleDateString('en-IN', { weekday: 'long' }),
        status: i === 0 && irrigationNeeded ? 'urgent' : (needsIrrigation ? 'scheduled' : 'not-required'),
        duration: needsIrrigation ? irrigationDuration : 0,
        time: '06:00 AM',
        amount: needsIrrigation ? Math.round(landSize * 1000 * irrigationDuration / 2) : 0 // liters
      });
    }

    res.json({
      currentMoisture: Math.round(moisture),
      irrigationNeeded: irrigationNeeded,
      schedule: schedule,
      recommendation: moisture < 30
        ? 'Immediate irrigation required'
        : moisture < 50
        ? 'Irrigation recommended within 1-2 days'
        : 'Soil moisture is adequate',
      totalWaterNeeded: schedule.reduce((sum, day) => sum + day.amount, 0)
    });

  } catch (error) {
    console.error('Irrigation schedule error:', error);
    res.status(500).json({ error: 'Failed to generate irrigation schedule' });
  }
});

// Get irrigation notification
router.get('/notification', (req, res) => {
  updateSensorData();

  const moisture = sensorData.soilMoisture;
  let notification = null;

  if (moisture < 30) {
    notification = {
      level: 'critical',
      message: `⚠️ URGENT: Soil moisture critically low at ${Math.round(moisture)}%. Irrigate immediately!`,
      action: 'Irrigate now'
    };
  } else if (moisture < 50) {
    notification = {
      level: 'warning',
      message: `⚡ Soil moisture at ${Math.round(moisture)}%. Plan irrigation within 24 hours.`,
      action: 'Schedule irrigation'
    };
  } else {
    notification = {
      level: 'info',
      message: `✓ Soil moisture optimal at ${Math.round(moisture)}%. No irrigation needed.`,
      action: 'Continue monitoring'
    };
  }

  res.json(notification);
});

module.exports = router;
