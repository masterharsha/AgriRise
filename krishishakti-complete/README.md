# KrishiShakti - Complete Backend Edition

🌾 **AI-Powered Agricultural Platform** with Full Backend Integration

## ✨ What's New in This Version

### 🎯 Production-Ready Backend
- **SQLite Database** - Persistent storage for farmer data and conversations
- **Google Gemini AI** - Intelligent question-answering for agricultural queries
- **RESTful APIs** - Complete API endpoints for all features
- **Caching** - Optimized performance with NodeCache
- **Real-time Data** - Market prices, weather, and IoT simulation

### 🤖 AI Integrations
1. **Google Gemini Pro** - Context-aware farming advice
2. **Google Cloud Translate** - Multi-language support
3. **Twilio Voice** - AI voice assistant with language detection

### 💾 Database Features
- Farmer profiles with detailed information
- Conversation history tracking
- Notification management
- Automatic timestamps and data integrity

### 📊 Complete API Suite
All features now have working backend APIs:
- Crop Recommendations (AI-based)
- Market Price Forecasting
- Fertilizer Calculations
- Profit Calculator
- Government Scheme Eligibility
- Dealer Directory
- Weather Integration
- IoT Data Simulation

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create `.env` file:
```env
# Twilio (Required for Voice Mode)
TWILIO_ACCOUNT_SID=your_sid_here
TWILIO_AUTH_TOKEN=your_token_here
TWILIO_PHONE_NUMBER=+1234567890

# Google Gemini AI (Required for AI Q&A)
GEMINI_API_KEY=your_gemini_api_key_here

# Google Cloud Translation (Optional)
GOOGLE_APPLICATION_CREDENTIALS=path/to/service-account.json

# Server
PORT=3000
```

### 3. Run the Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

Server starts at: `http://localhost:3000`

## 📡 API Endpoints

### Farmer Management
```
POST /api/farmers          - Register farmer
GET  /api/farmers/:id      - Get farmer details
```

### Features
```
POST /api/crop-recommendation       - Get crop recommendations
GET  /api/market-prices/:crop       - Get market prices & forecast
POST /api/fertilizer-recommendation - Get fertilizer advice
POST /api/profit-calculator         - Calculate profit projections
POST /api/schemes/eligibility       - Check scheme eligibility
GET  /api/dealers/:category         - Get dealer contacts
GET  /api/weather/:location         - Get weather data
```

### AI Integration
```
POST /api/gemini/ask - Ask agricultural questions to Gemini AI

Request body:
{
  "question": "How much water does tomato need?",
  "context": {
    "crop": "tomatoes",
    "landSize": 5,
    "soilType": "black"
  },
  "language": "en"
}
```

### Voice Mode
```
POST /api/voice/incoming           - Twilio webhook (initial call)
POST /api/voice/mode-selection     - Handle mode selection
POST /api/voice/farm-mode-selection- Select Krishi Mitra/Nari Shakti
POST /api/voice/collect-info       - Collect farmer information
POST /api/voice/handle-query       - Process farmer questions
POST /api/voice/more-help          - Continue/end conversation
```

## 🗄️ Database Schema

### Farmers Table
```sql
CREATE TABLE farmers (
  id INTEGER PRIMARY KEY,
  name TEXT,
  village TEXT,
  state TEXT,
  land_size REAL,
  soil_type TEXT,
  crop TEXT,
  water_source TEXT,
  farm_mode TEXT,
  language TEXT,
  phone TEXT,
  created_at DATETIME
)
```

### Conversations Table
```sql
CREATE TABLE conversations (
  id INTEGER PRIMARY KEY,
  farmer_id INTEGER,
  call_sid TEXT,
  question TEXT,
  answer TEXT,
  language TEXT,
  created_at DATETIME
)
```

### Notifications Table
```sql
CREATE TABLE notifications (
  id INTEGER PRIMARY KEY,
  farmer_id INTEGER,
  type TEXT,
  message TEXT,
  sent_at DATETIME
)
```

## 🎨 Frontend Integration

The frontend automatically connects to backend APIs:

```javascript
// Example: Get crop recommendations
fetch('/api/crop-recommendation', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    soilType: 'black',
    landSize: 5,
    waterSource: 'borewell',
    location: 'Karnataka'
  })
})
.then(res => res.json())
.then(data => console.log(data.recommendations));
```

## 🔧 Configuration Guide

### Gemini AI Setup
1. Get API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add to `.env`: `GEMINI_API_KEY=your_key_here`
3. Restart server

### Twilio Setup
1. Create account at [Twilio](https://www.twilio.com)
2. Buy phone number with voice capabilities
3. Configure webhook: `https://your-domain.com/api/voice/incoming`
4. Add credentials to `.env`

### Google Translate Setup (Optional)
1. Enable Cloud Translation API in Google Cloud
2. Create service account and download JSON key
3. Set path in `.env`: `GOOGLE_APPLICATION_CREDENTIALS=path/to/key.json`

## 📞 Voice Mode Features

When a farmer calls the AI number:

1. **Language Detection** - Automatically detects spoken language
2. **Mode Selection** - Voice or Manual mode
3. **Farm Mode** - Krishi Mitra or Nari Shakti (female voice)
4. **Data Collection** - Name, location, land, soil, crop, water source
5. **AI Q&A** - Ask any farming question, get Gemini-powered answers
6. **Language Switching** - AI responds in detected language

Example flow:
```
Farmer calls → "Nanige voice mode beku" (Kannada)
→ AI responds in Kannada
→ Farmer asks questions
→ Gemini AI answers in Kannada
→ Call ends when farmer is satisfied
```

## 🌐 Multi-Language Support

Supported languages:
- English, Hindi, Kannada, Tamil, Telugu
- Malayalam, Marathi, Bengali, Gujarati, Punjabi

Translation works for:
- UI elements
- Voice responses
- Database queries
- Gemini AI responses

## 📊 Feature Highlights

### 1. Crop Recommendation
- AI analyzes soil type, water source, land size
- Returns top 3 crop suggestions
- Profit percentage and risk assessment
- Season-appropriate recommendations

### 2. Market Prices
- Real-time price data (simulated, integrate with Agmarknet)
- 7-day price forecast
- Buy/Sell/Hold recommendations
- Historical price trends

### 3. Smart Irrigation
- IoT sensor data simulation
- Soil moisture, temperature, humidity
- Automated irrigation alerts
- Updates every 3 seconds

### 4. Fertilizer Guide
- NPK ratio recommendations
- Quantity calculations based on land size
- Weather-based timing advice
- Cost estimates with price ranges

### 5. Pest Detection
- Camera-based image upload
- AI-powered pest/disease identification
- Treatment recommendations
- Outbreak risk prediction

### 6. Profit Calculator
- Yield estimation per acre
- Revenue projections
- Cost breakdown
- Net profit and ROI

### 7. Government Schemes
- Eligibility checker
- PM-KISAN, KCC, Crop Insurance
- Loan recommendations
- Application guidance

### 8. Dealer Directory
- Direct buyer contacts (no middlemen)
- Fertilizer suppliers with price filters
- Agritech equipment rental/purchase
- Storage facilities
- Seed suppliers

### 9. Women Empowerment (Nari Shakti)
- Financial dashboard
- Income/expense tracking
- SHG integration
- Women-specific subsidies
- Savings suggestions

## 🔒 Security Features

- Input validation on all API endpoints
- SQL injection prevention (parameterized queries)
- CORS configuration for cross-origin requests
- Environment variable protection
- Secure database connections

## 📈 Performance Optimization

- API response caching (1 hour TTL)
- Database connection pooling
- Gzip compression for responses
- Static file caching
- Lazy loading of AI models

## 🧪 Testing

```bash
# Test farmer registration
curl -X POST http://localhost:3000/api/farmers \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Farmer","village":"Test Village","landSize":5}'

# Test Gemini AI
curl -X POST http://localhost:3000/api/gemini/ask \
  -H "Content-Type: application/json" \
  -d '{"question":"How to grow tomatoes?","context":{}}'

# Test market prices
curl http://localhost:3000/api/market-prices/tomatoes
```

## 📦 Deployment

### Heroku
```bash
heroku create krishishakti
heroku config:set GEMINI_API_KEY=your_key
git push heroku main
```

### AWS/DigitalOcean
```bash
# Install Node.js and dependencies
npm install --production

# Use PM2 for process management
npm install -g pm2
pm2 start server.js --name krishishakti
pm2 startup
pm2 save
```

### Docker
```dockerfile
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 🛠️ Troubleshooting

**Database locked error:**
```bash
# Close any existing connections
pkill -f krishishakti
rm database/krishishakti.db
npm start
```

**Gemini API errors:**
- Check API key is correct
- Verify quota limits
- Enable Gemini API in Google Cloud Console

**Twilio webhook failures:**
- Use HTTPS (ngrok for local testing)
- Check webhook URL configuration
- Verify account SID and auth token

## 📝 Notes

- Database file created automatically on first run
- Gemini AI works with fallback responses if API key not configured
- Translation API optional (UI translations work without it)
- Voice mode requires Twilio configuration
- All dealer phone numbers are examples (update with real contacts)

## 🎯 Next Steps

1. Integrate real market data API (Agmarknet)
2. Connect actual IoT sensors
3. Add SMS notifications
4. Implement user authentication
5. Build mobile app (React Native)
6. Add weather API integration (OpenWeather)
7. Deploy to production server
8. Add analytics and reporting

## 📄 License

MIT License

## 🙏 Support

For issues or questions:
- Check the documentation
- Review error logs in console
- Verify environment variables
- Test API endpoints with Postman/curl

---

**Made with ❤️ for Indian Farmers**
