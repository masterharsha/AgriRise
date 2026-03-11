const express = require('express');
const router = express.Router();

// Notification types
const NOTIFICATION_TYPES = {
  CROP_ALERT: 'crop_alert',
  IRRIGATION: 'irrigation',
  PEST: 'pest_alert',
  MARKET: 'market_price',
  WEATHER: 'weather_alert',
  LOAN: 'loan_reminder',
  HARVEST: 'harvest_reminder',
  VACCINATION: 'vaccination_reminder'
};

// In-memory storage (replace with DB in production)
let notifications = [];
let notificationId = 1;

// Create notification
router.post('/create', (req, res) => {
  const { farmerId, type, message, priority, data } = req.body;

  try {
    const notification = {
      id: notificationId++,
      farmerId,
      type,
      message,
      priority: priority || 'medium', // low, medium, high
      data,
      read: false,
      createdAt: new Date().toISOString()
    };

    notifications.push(notification);

    res.json({
      success: true,
      notification
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get notifications for farmer
router.get('/farmer/:farmerId', (req, res) => {
  const { farmerId } = req.params;
  const { unreadOnly } = req.query;

  try {
    let farmerNotifications = notifications.filter(n => n.farmerId == farmerId);

    if (unreadOnly === 'true') {
      farmerNotifications = farmerNotifications.filter(n => !n.read);
    }

    // Sort by priority and date
    farmerNotifications.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    res.json({
      success: true,
      notifications: farmerNotifications,
      unreadCount: farmerNotifications.filter(n => !n.read).length
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Mark notification as read
router.put('/read/:notificationId', (req, res) => {
  const { notificationId } = req.params;

  try {
    const notification = notifications.find(n => n.id == notificationId);

    if (!notification) {
      return res.status(404).json({ success: false, error: 'Notification not found' });
    }

    notification.read = true;

    res.json({
      success: true,
      notification
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Mark all as read
router.put('/read-all/:farmerId', (req, res) => {
  const { farmerId } = req.params;

  try {
    notifications
      .filter(n => n.farmerId == farmerId)
      .forEach(n => n.read = true);

    res.json({
      success: true,
      message: 'All notifications marked as read'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete notification
router.delete('/:notificationId', (req, res) => {
  const { notificationId } = req.params;

  try {
    const index = notifications.findIndex(n => n.id == notificationId);

    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Notification not found' });
    }

    notifications.splice(index, 1);

    res.json({
      success: true,
      message: 'Notification deleted'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Auto-generate smart notifications based on conditions
router.post('/generate-smart-alerts/:farmerId', async (req, res) => {
  const { farmerId } = req.params;
  const { soilMoisture, temperature, cropStage, marketPrices, weather } = req.body;

  try {
    const generatedNotifications = [];

    // Irrigation alert
    if (soilMoisture < 40) {
      const notification = {
        id: notificationId++,
        farmerId,
        type: NOTIFICATION_TYPES.IRRIGATION,
        message: `Low soil moisture detected (${soilMoisture}%). Irrigation recommended.`,
        priority: soilMoisture < 30 ? 'high' : 'medium',
        data: { soilMoisture },
        read: false,
        createdAt: new Date().toISOString()
      };
      notifications.push(notification);
      generatedNotifications.push(notification);
    }

    // Weather alert
    if (weather && (weather.extremeTemp || weather.heavyRain)) {
      const notification = {
        id: notificationId++,
        farmerId,
        type: NOTIFICATION_TYPES.WEATHER,
        message: weather.extremeTemp
          ? `Extreme temperature alert (${weather.temp}°C). Provide shade and water to crops.`
          : 'Heavy rainfall expected in next 24 hours. Check drainage systems.',
        priority: 'high',
        data: weather,
        read: false,
        createdAt: new Date().toISOString()
      };
      notifications.push(notification);
      generatedNotifications.push(notification);
    }

    // Market price alert
    if (marketPrices && marketPrices.trend === 'rising') {
      const notification = {
        id: notificationId++,
        farmerId,
        type: NOTIFICATION_TYPES.MARKET,
        message: `${marketPrices.crop} prices rising! Current: Rs ${marketPrices.price}/quintal (+${marketPrices.change})`,
        priority: 'medium',
        data: marketPrices,
        read: false,
        createdAt: new Date().toISOString()
      };
      notifications.push(notification);
      generatedNotifications.push(notification);
    }

    // Crop stage reminders
    if (cropStage === 'flowering') {
      const notification = {
        id: notificationId++,
        farmerId,
        type: NOTIFICATION_TYPES.CROP_ALERT,
        message: 'Flowering stage detected. Apply potassium-rich fertilizer and check for pests.',
        priority: 'medium',
        data: { cropStage },
        read: false,
        createdAt: new Date().toISOString()
      };
      notifications.push(notification);
      generatedNotifications.push(notification);
    }

    res.json({
      success: true,
      generated: generatedNotifications.length,
      notifications: generatedNotifications
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get notification statistics
router.get('/stats/:farmerId', (req, res) => {
  const { farmerId } = req.params;

  try {
    const farmerNotifications = notifications.filter(n => n.farmerId == farmerId);

    const stats = {
      total: farmerNotifications.length,
      unread: farmerNotifications.filter(n => !n.read).length,
      byType: {},
      byPriority: {
        high: farmerNotifications.filter(n => n.priority === 'high').length,
        medium: farmerNotifications.filter(n => n.priority === 'medium').length,
        low: farmerNotifications.filter(n => n.priority === 'low').length
      },
      recent: farmerNotifications
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)
    };

    // Count by type
    farmerNotifications.forEach(n => {
      stats.byType[n.type] = (stats.byType[n.type] || 0) + 1;
    });

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
