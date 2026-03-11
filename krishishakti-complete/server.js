const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize database
const db = new sqlite3.Database('./database/krishishakti.db', (err) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Create tables
function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS farmers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      village TEXT,
      state TEXT,
      land_size REAL,
      soil_type TEXT,
      crop TEXT,
      water_source TEXT,
      farm_mode TEXT,
      language TEXT,
      phone TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS conversations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      farmer_id INTEGER,
      question TEXT,
      answer TEXT,
      language TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (farmer_id) REFERENCES farmers(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      farmer_id INTEGER,
      type TEXT,
      message TEXT,
      sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (farmer_id) REFERENCES farmers(id)
    )
  `);

  console.log('Database tables initialized');
}

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes
const translateRoutes = require('./server/translateRoutes');
const apiRoutes = require('./server/apiRoutes');
const geminiRoutes = require('./server/geminiRoutes');
const enhancedRoutes = require('./server/enhancedRoutes');
const nariShaktiRoutes = require('./server/nariShaktiRoutes');
const notificationRoutes = require('./server/notificationRoutes');
const cropRecommendationEnhanced = require('./server/cropRecommendationEnhanced');
const digitalTwinRoutes = require('./server/digitalTwinRoutes');
const smartIrrigationRoutes = require('./server/smartIrrigationRoutes');
const fertilizerEnhancedRoutes = require('./server/fertilizerEnhancedRoutes');
const pestDetectionEnhanced = require('./server/pestDetectionEnhanced');
const marketPriceRoutes = require('./server/marketPriceRoutes');

app.use('/api/translate', translateRoutes);
app.use('/api', apiRoutes);
app.use('/api/gemini', geminiRoutes);
app.use('/api/enhanced', enhancedRoutes);
app.use('/api/nari-shakti', nariShaktiRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/crop-recommendation', cropRecommendationEnhanced);
app.use('/api/digital-twin', digitalTwinRoutes);
app.use('/api/irrigation', smartIrrigationRoutes);
app.use('/api/fertilizer', fertilizerEnhancedRoutes);
app.use('/api/pest-detection', pestDetectionEnhanced);
app.use('/api/market', marketPriceRoutes);

// Serve static files
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/features.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'features.html'));
});

// Export database for use in routes
app.locals.db = db;

// Start server
app.listen(PORT, () => {
  console.log(`\n🌾 KrishiShakti Server Running`);
  console.log(`==================================`);
  console.log(`📍 Server: http://localhost:${PORT}`);
  console.log(`🎤 AI Voice: Web Speech API Integration`);
  console.log(`🗄️  Database: SQLite (krishishakti.db)`);
  console.log(`🤖 AI: Google Gemini Integration`);
  console.log(`🌐 Translation: Google Cloud Translate`);
  console.log(`==================================\n`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Database connection closed.');
    process.exit(0);
  });
});

module.exports = app;
