# KrishiShakti Extended Features - Documentation

## New Features Added

This document describes all the enhanced features added to the KrishiShakti platform.

---

## 1. SOIL → CROP FILTER SYSTEM ✅

### What's New
- **Automatic crop filtering based on soil type**
- When a farmer selects their soil type, only scientifically-appropriate crops are shown

### Soil-Crop Mappings

| Soil Type | Recommended Crops |
|-----------|------------------|
| Alluvial | Rice, Wheat, Sugarcane, Jute, Maize, Vegetables |
| Black | Cotton, Soybean, Ragi, Jowar, Sunflower, Chilli |
| Red | Groundnut, Millet, Ragi, Tobacco, Pulses, Potato |
| Laterite | Cashew, Tea, Coffee, Rubber, Tapioca, Coconut |
| Desert | Bajra, Barley, Pulses, Mustard |
| Forest | Tea, Coffee, Cardamom, Spices, Fruits |
| Peaty | Rice, Jute, Hemp |
| Saline | Barley, Sugar beet, Cotton, Wheat (salt-tolerant) |
| Sandy Loam | Ragi, Groundnut, Vegetables, Melons |

### API Endpoint
```javascript
GET /api/crop-recommendation/crops-by-soil/:soilType
```

---

## 2. CROP RECOMMENDATION SYSTEM ✅

### Enhanced with Real-Time Data

#### Features
1. **Soil-based filtering** - Only shows crops suitable for farmer's soil type
2. **Weather integration** - Uses OpenWeatherMap API for current conditions
3. **Season detection** - Automatically identifies Kharif, Rabi, or Summer season
4. **Profit calculation** - Based on:
   - Market price (₹/quintal)
   - Yield estimate (kg/acre)
   - Land size (acres)
   - Operating costs

#### Output Includes
- **Crop Image** - Visual representation
- **Expected Profit** - Percentage and absolute value
- **Risk Level** - Low/Medium/High
- **Current Season** - Kharif/Rabi/Summer
- **Weather Conditions** - Temperature, humidity, rainfall
- **Alternative Crops** - Top 3 alternatives with profit comparison

#### API Endpoint
```javascript
POST /api/crop-recommendation/recommend
Body: {
  soilType: "Alluvial",
  landSize: 5,
  waterSource: "Borewell",
  location: "Bangalore"
}
```

---

## 3. DIGITAL TWIN FARM SIMULATION 🌾

### Interactive Farm Visualization

#### Features
1. **10x10 Grid Layout** - Visual representation of farm distribution
2. **Crop Distribution** - 75% main crop, 25% secondary crop (optimized for profit)
3. **Irrigation Points** - Shows water source locations
4. **Profit Maximization Suggestions** - AI-generated recommendations

#### Example Output
```
Farm Layout: 5 acres
├── 75% Tomato (3.75 acres)
└── 25% Wheat (1.25 acres)

Irrigation: Canal irrigation with 2 distribution points

Suggestions:
✓ Install drip irrigation → 15-20% profit increase
✓ Add border vegetables → 3-5% profit increase
```

#### API Endpoint
```javascript
POST /api/digital-twin/generate
Body: {
  crop: "Tomato",
  landSize: 5,
  soilType: "Alluvial",
  waterSource: "Canal"
}
```

---

## 4. SMART IRRIGATION (REALISTIC UPDATES) 💧

### Fixed Update Intervals

#### Update Schedule
- **Temperature**: Every 30 minutes
- **Humidity**: Every 30 minutes
- **Soil Moisture**: Every 1 hour

#### Features
1. **IoT Sensor Simulation** - Realistic value changes
2. **Automatic Schedule Generation** - 7-day irrigation calendar
3. **Smart Notifications** - Alert when irrigation needed
4. **Water Calculation** - Total liters needed based on land size

#### Alert Levels
- 🔴 **Critical** (< 30% moisture): "Irrigate immediately!"
- 🟡 **Warning** (30-50% moisture): "Plan irrigation in 1-2 days"
- 🟢 **Good** (> 50% moisture): "Soil moisture optimal"

#### API Endpoints
```javascript
GET /api/irrigation/sensors
POST /api/irrigation/schedule
GET /api/irrigation/notification
```

---

## 5. FERTILIZER RECOMMENDATION (ACCURATE NPK) 🌱

### Crop-Soil Specific NPK Ratios

#### No More "19:19:19" for Everything!

Each crop-soil combination has scientifically accurate NPK values.

#### Examples

| Crop | Soil Type | NPK Ratio | Timing |
|------|-----------|-----------|---------|
| Rice | Alluvial | 120:60:40 | Split: 50% basal, 25% tillering, 25% panicle |
| Wheat | Alluvial | 120:60:40 | Split: 50% basal, 50% crown root |
| Cotton | Black | 120:60:60 | Split: 50% basal, 25% squaring, 25% flowering |
| Groundnut | Red | 20:40:60 | All at sowing (legume, fixes nitrogen) |
| Tea | Laterite | 100:40:40 | Split: 3-4 times during growing season |

#### Features
1. **170+ Crop-Soil Combinations** - Comprehensive database
2. **Growth Stage Adjustment** - Different NPK for basal/vegetative/flowering
3. **Land Size Calculation** - Total fertilizer needed in kg/acres
4. **Application Timing** - When and how much to apply

#### API Endpoint
```javascript
POST /api/fertilizer/recommend
Body: {
  crop: "Rice",
  soilType: "Alluvial",
  growthStage: "basal",
  landSize: 5
}
```

---

## 6. PEST & DISEASE DETECTION (GEMINI VISION) 🔍

### AI-Powered Image Analysis

#### No More "Leaf Blight" for Every Image!

Uses **Google Gemini Vision API** for accurate detection.

#### Features
1. **Image Upload** - Camera or file upload
2. **AI Analysis** - Gemini 1.5 Flash model
3. **Disease Identification** - Specific disease name
4. **Confidence Score** - Accuracy percentage
5. **Severity Level** - Low/Medium/High

#### Remedies Provided
- **Organic Solutions** - Neem oil, copper fungicide, etc.
- **Chemical Treatment** - Specific pesticides with dosage
- **Prevention Tips** - How to avoid future outbreaks

#### Outbreak Risk Prediction
Calculates risk based on:
- Current humidity (%)
- Temperature (°C)
- Season conditions
- Disease severity

#### Disease Database (28 Diseases)
- Early Blight
- Late Blight
- Leaf Spot
- Powdery Mildew
- Bacterial Wilt
- Mosaic Virus
- Root Rot
- Anthracnose
- And 20 more...

#### API Endpoint
```javascript
POST /api/pest-detection/analyze
Content-Type: multipart/form-data
Body: {
  image: <file>,
  humidity: 72,
  temperature: 28
}
```

---

## 7. MARKET PRICE SYSTEM (WITH TREND ANALYSIS) 📈

### Real-Time Market Intelligence

#### Features
1. **Current Mandi Price** - ₹/quintal
2. **Price Trend** - Up/Down/Stable with percentage
3. **7-Day History Graph** - Visual price movement
4. **7-Day Forecast** - AI prediction with confidence
5. **Buy/Sell Recommendation** - HOLD, SELL NOW, or SELL OR HOLD

#### Example Output
```
Crop: Tomato
Current Price: ₹1,800/quintal
Trend: ↑ +5.2% from last week

Forecast: Prices expected to rise 12% in next 3 days

Recommendation: HOLD
Reasoning: Increased demand from nearby cities,
reduced supply from other regions. Better prices
expected in 3-5 days.
```

#### Price Graph
- **Historical** (last 7 days): Solid blue line
- **Forecast** (next 7 days): Dashed green line
- **Confidence**: Decreases over time (95% day 1 → 60% day 7)

#### Multiple Mandi Comparison
Shows prices from 4+ mandis:
- Bangalore Central Mandi
- Mysore Wholesale Market
- Tumkur Agricultural Market
- Hassan Mandi

#### API Endpoints
```javascript
GET /api/market/price/:cropName?location=Bangalore
GET /api/market/mandis/:cropName
```

---

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
```bash
cp .env.example .env
```

Edit `.env` and add your API keys:
```env
GEMINI_API_KEY=your_gemini_api_key_here
OPENWEATHER_API_KEY=your_openweather_key_here
```

### 3. Get API Keys

#### Google Gemini AI (Required)
1. Visit: https://makersuite.google.com/app/apikey
2. Create an API key
3. Add to `.env` as `GEMINI_API_KEY`

#### OpenWeatherMap (Optional)
1. Visit: https://openweathermap.org/api
2. Sign up for free tier
3. Add to `.env` as `OPENWEATHER_API_KEY`

### 4. Run the Server
```bash
npm start
```

Server will start at: http://localhost:3000

---

## Database Schema

### SQLite Database (Auto-created)

#### Tables
1. **farmers** - User profiles
2. **conversations** - AI chat history
3. **notifications** - Irrigation/weather alerts

#### Location
`./database/krishishakti.db`

---

## Technology Stack

### Backend
- **Node.js** + Express
- **SQLite** - Database
- **Google Gemini AI** - Crop recommendations & pest detection
- **OpenWeatherMap API** - Weather data
- **Multer** - Image uploads
- **Node-Cache** - Performance optimization

### Frontend
- **Vanilla JavaScript** - No framework overhead
- **Chart.js** - Interactive graphs
- **Web Speech API** - Voice features
- **Responsive CSS** - Mobile-friendly

---

## Testing Features

### 1. Test Soil-Crop Filter
```javascript
// In browser console
await filterCropsBySoil('Alluvial');
// Should return: ["Rice", "Wheat", "Sugarcane", ...]
```

### 2. Test Crop Recommendation
Navigate to: `features.html?feature=crop-recommendation`

Expected: Dynamic data from API with weather info

### 3. Test Digital Twin
In crop recommendation page, click "Generate Farm Layout"

Expected: 10x10 grid with crop distribution

### 4. Test Smart Irrigation
Navigate to: `features.html?feature=irrigation`

Expected: Sensor data updates every 30-60 minutes (not every second!)

### 5. Test Fertilizer Recommendation
Navigate to: `features.html?feature=fertilizer`

Expected: Correct NPK ratios (not 19:19:19)

### 6. Test Pest Detection
Navigate to: `features.html?feature=pest-detection`

Upload a plant disease image

Expected: Accurate disease identification with remedies

### 7. Test Market Prices
Navigate to: `features.html?feature=market`

Expected: Price graph with trend and forecast

---

## Troubleshooting

### Issue: Sensor data updates too fast
**Solution**: Check `smartIrrigationRoutes.js` - update intervals are set correctly

### Issue: All crops show same NPK
**Solution**: Verify `soilCropData.js` is being imported correctly

### Issue: Pest detection always shows "Leaf Blight"
**Solution**: Check `GEMINI_API_KEY` is configured in `.env`

### Issue: Market prices don't show
**Solution**: AGMARKNET API is optional - uses simulated data by default

---

## Performance Optimizations

1. **Caching** - Sensor data (5 min), Market prices (6 hours)
2. **Lazy Loading** - Features load only when accessed
3. **Update Intervals** - Realistic IoT simulation
4. **Compressed Images** - Faster page loads

---

## Future Enhancements

1. **Real AGMARKNET Integration** - Live government mandi prices
2. **Satellite Imagery** - NDVI analysis for crop health
3. **Blockchain** - Transparent supply chain
4. **Mobile App** - React Native version
5. **Drone Integration** - Automated field surveys

---

## Credits

**Developed for**: Smart Agriculture Initiative
**AI Models**: Google Gemini 1.5 Flash
**Weather Data**: OpenWeatherMap
**Agricultural Data**: ICAR, AGMARKNET, State Agriculture Departments

---

## License

MIT License - Free to use and modify

---

## Support

For issues or questions:
- GitHub Issues: [repository link]
- Email: support@krishishakti.in
- WhatsApp: +91-XXXXXXXXXX

---

**Built with ❤️ for Indian Farmers 🌾**
