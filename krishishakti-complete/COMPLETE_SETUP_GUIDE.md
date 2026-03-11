# 🌾 KrishiShakti - Complete Setup Guide

## 📋 Overview

KrishiShakti is a comprehensive AI-powered agricultural platform designed to empower farmers with:
- **Voice Assistant Mode** - Hands-free interaction using Web Speech API
- **Unified Dashboard** - All features integrated in one place
- **8 Core Agricultural Modules**
- **Multi-language Support** - 10 Indian languages
- **Real-time AI Recommendations**

---

## 🚀 Quick Start

### Prerequisites

1. **Node.js** (v14 or higher)
2. **npm** (comes with Node.js)
3. **Modern Browser** (Chrome or Edge recommended for voice features)

### Installation Steps

```bash
# 1. Navigate to project directory
cd krishishakti-complete

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Edit .env file with your API keys (optional for basic functionality)
# You can use a text editor like nano, vim, or any IDE

# 5. Start the server
npm start
```

### Access the Platform

Open your browser and navigate to:
- **Main Dashboard**: http://localhost:3000
- **Unified Dashboard**: http://localhost:3000/unified_dashboard.html
- **Complete Features**: http://localhost:3000/complete_agri.html

---

## 🎯 Features Overview

### 1. **Unified Dashboard** (NEW! ⭐)
**URL**: `/unified_dashboard.html`

The most comprehensive interface featuring:
- ✅ All 8 modules in a single page
- ✅ Voice Assistant Toggle (top right corner)
- ✅ Real-time voice recognition
- ✅ Multi-language voice support
- ✅ Interactive modules with live calculations

**Modules Included:**
1. 🌱 **Crop Recommendation** - AI-based crop selection
2. 💧 **Smart Irrigation** - Water management system
3. 🧪 **Fertilizer Guide** - NPK recommendations
4. 🐛 **Pest Detection** - Image-based pest identification
5. 📊 **Market Prices** - Real-time mandi rates
6. 💰 **Profit Calculator** - ROI estimation
7. 🏛️ **Government Schemes** - Subsidy eligibility checker
8. 📞 **Contact Dealers** - Buyer/supplier directory

---

## 🎤 Voice Mode Features

### How to Use Voice Assistant

1. **Enable Voice Mode**
   - Click the "🎤 Voice Mode" button in the navigation bar
   - Button will turn red and show "🔴 Stop Voice"
   - Voice panel will appear below navigation

2. **Give Voice Commands**
   - Speak naturally in English or your preferred language
   - Example commands:
     - "Tell me about crop recommendations"
     - "How do I use irrigation system?"
     - "Show me market prices"
     - "Calculate profit for wheat"

3. **Hear Responses**
   - AI will provide text response
   - Click "🔊 Hear Response" to listen to the answer
   - Voice continues listening for follow-up questions

4. **Stop Voice Mode**
   - Click "🔴 Stop Voice" button
   - Voice panel will close
   - Returns to manual mode

### Voice Recognition Supported Languages

```javascript
English (en-IN)
Hindi (hi-IN)
Kannada (kn-IN)
Tamil (ta-IN)
Telugu (te-IN)
Malayalam (ml-IN)
Marathi (mr-IN)
Bengali (bn-IN)
Gujarati (gu-IN)
Punjabi (pa-IN)
```

### Browser Compatibility for Voice

| Browser | Voice Recognition | Text-to-Speech |
|---------|------------------|----------------|
| Chrome  | ✅ Full Support   | ✅ Full Support |
| Edge    | ✅ Full Support   | ✅ Full Support |
| Firefox | ⚠️ Limited       | ✅ Supported   |
| Safari  | ⚠️ Limited       | ✅ Supported   |

**Recommendation**: Use **Google Chrome** or **Microsoft Edge** for best voice experience.

---

## 📦 Module Usage Guide

### 1. Crop Recommendation
**Input Required:**
- Soil Type (Loamy, Clay, Sandy, Black, Red)
- Season (Kharif, Rabi, Zaid)
- Land Size (in acres)

**Output:**
- Top recommended crops
- Expected yield per acre
- Cultivation notes

### 2. Smart Irrigation
**Input Required:**
- Crop Type
- Current Soil Moisture (%)
- Temperature (°C)

**Output:**
- Next irrigation timing
- Water amount required (liters/acre)
- Irrigation frequency
- Smart recommendations

### 3. Fertilizer Guide
**Input Required:**
- Crop Name
- Soil Type
- Growth Stage (Seedling, Vegetative, Flowering, Fruiting)

**Output:**
- NPK ratios (kg/acre)
- Recommended fertilizer types
- Application tips
- Timing suggestions

### 4. Pest Detection
**Input Required:**
- Upload plant/pest image (JPG, PNG)

**Output:**
- Pest/disease identification
- Severity level
- Treatment recommendations
- Prevention tips

### 5. Market Prices
**Input Required:**
- State
- Commodity name

**Output:**
- Current mandi prices
- Price trends
- Multiple market comparisons
- Last updated time

### 6. Profit Calculator
**Input Required:**
- Crop name
- Land size (acres)
- Expected yield (quintals/acre)
- Market price (₹/quintal)
- Total costs (₹)

**Output:**
- Total production
- Revenue estimation
- Net profit/loss
- Profit margin %
- Profitability analysis

### 7. Government Schemes
**Input Required:**
- Land size (acres)
- Farmer category (Small/Marginal/Women)

**Output:**
- Eligible schemes list
- Benefit amounts
- Scheme details
- Eligibility confirmation

### 8. Contact Dealers
**Categories:**
- Buyers (crop purchase)
- Fertilizer dealers
- Equipment suppliers
- Seed vendors

**Output:**
- Dealer name and location
- Contact numbers
- Ratings
- Specializations

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Required for AI features
GEMINI_API_KEY=your_google_gemini_api_key

# Required for translation features
GOOGLE_TRANSLATE_API_KEY=your_google_translate_key

# Required for weather integration
OPENWEATHER_API_KEY=your_openweather_api_key

# Server configuration
PORT=3000
NODE_ENV=development

# Database
DATABASE_PATH=./database/krishishakti.db

# Optional: Market data API
AGMARKNET_API_KEY=your_agmarknet_key
```

### Getting API Keys

1. **Google Gemini AI**
   - Visit: https://makersuite.google.com/app/apikey
   - Create API key
   - Add to `.env` as `GEMINI_API_KEY`

2. **Google Translate**
   - Visit: https://console.cloud.google.com
   - Enable Cloud Translation API
   - Create credentials
   - Add to `.env` as `GOOGLE_TRANSLATE_API_KEY`

3. **OpenWeather**
   - Visit: https://openweathermap.org/api
   - Sign up for free API key
   - Add to `.env` as `OPENWEATHER_API_KEY`

**Note**: The platform works WITHOUT API keys but with limited AI features. Voice mode works independently using browser's Web Speech API.

---

## 🌐 Deployment

### Local Development
```bash
npm run dev
# Server runs on http://localhost:3000
```

### Production Deployment
```bash
# Build and start
npm start

# For cloud deployment (Heroku, AWS, etc.)
# Ensure environment variables are set
# Configure PORT in hosting platform
```

### Recommended Hosting Platforms
- **Heroku** - Easy deployment
- **AWS EC2** - Full control
- **DigitalOcean** - Simple setup
- **Render** - Free tier available

---

## 🐛 Troubleshooting

### Voice Mode Not Working

**Problem**: Voice button doesn't respond
**Solution**:
1. Use Chrome or Edge browser
2. Allow microphone permissions
3. Ensure HTTPS (or localhost)
4. Check browser console for errors

**Problem**: Voice not recognized
**Solution**:
1. Speak clearly and slowly
2. Reduce background noise
3. Select correct language from dropdown
4. Check microphone is working in system settings

### Server Issues

**Problem**: Port 3000 already in use
**Solution**:
```bash
# Change port in .env file
PORT=3001

# Or kill existing process
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Linux/Mac:
lsof -ti:3000 | xargs kill
```

**Problem**: Database connection error
**Solution**:
```bash
# Create database directory
mkdir -p database

# Restart server
npm start
```

### Module Not Loading

**Problem**: Features not displaying
**Solution**:
1. Clear browser cache (Ctrl+Shift+Del)
2. Check browser console (F12)
3. Verify all dependencies installed (`npm install`)
4. Restart server

---

## 📱 Mobile Compatibility

The platform is fully responsive and works on:
- 📱 Mobile phones (Android & iOS)
- 📲 Tablets
- 💻 Laptops
- 🖥️ Desktops

**Note**: Voice mode works best on Android Chrome and iOS Safari (15+)

---

## 🔒 Security Features

- ✅ Input validation on all forms
- ✅ SQL injection prevention
- ✅ CORS protection
- ✅ Environment variable protection
- ✅ Secure file uploads (image validation)

---

## 📊 Database Schema

The platform uses SQLite with the following tables:

```sql
-- Farmers table
farmers (
  id, name, village, state, land_size,
  soil_type, crop, water_source, farm_mode,
  language, phone, created_at
)

-- Conversations table (voice/chat history)
conversations (
  id, farmer_id, question, answer,
  language, created_at
)

-- Notifications table
notifications (
  id, farmer_id, type, message, sent_at
)
```

---

## 🆘 Support & Resources

### Documentation Files
- `README.md` - Main documentation
- `SETUP_GUIDE.md` - Detailed setup instructions
- `DEPLOYMENT_GUIDE.md` - Production deployment
- `VOICE_FEATURES_README.md` - Voice mode details
- `HOW_TO_USE.md` - User guide

### Need Help?
- Check the documentation files
- Review troubleshooting section
- Check browser console for errors
- Verify all dependencies are installed

---

## ✨ Key Highlights

### What Makes This Platform Special?

1. **🎤 Voice-First Design**
   - Natural language interaction
   - Hands-free operation for farmers in fields
   - Multi-language voice support

2. **🧠 AI-Powered Intelligence**
   - Google Gemini integration
   - Smart recommendations
   - Real-time analysis

3. **📱 Farmer-Friendly UI**
   - Simple, intuitive design
   - Large buttons and text
   - Visual feedback
   - Minimal clicks required

4. **🌍 Truly Multi-lingual**
   - 10 Indian languages
   - Voice and text support
   - Automatic translation

5. **⚡ All-in-One Platform**
   - No need to switch between apps
   - Unified dashboard
   - Complete farm management

---

## 🎯 Usage Recommendations

### For Best Experience:

1. **Start with Unified Dashboard**
   - Access all features in one place
   - Try voice mode for hands-free operation

2. **Use Voice Mode in Field**
   - Perfect for on-the-go queries
   - Speak in your preferred language
   - Get instant AI responses

3. **Regular Modules for Detailed Work**
   - Use individual module pages for in-depth analysis
   - Complete Agri Platform for comprehensive features

4. **Mobile-First Approach**
   - Platform designed for mobile farmers
   - Works offline (basic features)
   - Low data consumption

---

## 📈 Version Information

**Current Version**: 2.0.0
**Release Date**: 2026-03-06
**Status**: Production Ready ✅

**Features**:
- ✅ Voice Assistant Mode
- ✅ Unified Dashboard
- ✅ 8 Agricultural Modules
- ✅ Multi-language Support
- ✅ Real-time Calculations
- ✅ AI Integration
- ✅ Mobile Responsive
- ✅ Offline Capable (basic features)

---

## 🎓 Quick Tips

1. **Voice Commands Work Best When**:
   - Speaking clearly
   - Using simple language
   - Asking one question at a time

2. **For Faster Results**:
   - Fill forms completely
   - Use dropdown options when available
   - Keep data ready (land size, costs, etc.)

3. **Save Time**:
   - Use Unified Dashboard for quick access
   - Enable voice mode while working
   - Bookmark frequently used features

---

## ✅ Testing Checklist

Before deploying, verify:

- [ ] Server starts without errors
- [ ] All pages load correctly
- [ ] Voice mode activates
- [ ] Speech recognition works
- [ ] Text-to-speech works
- [ ] All 8 modules functional
- [ ] Forms accept and validate input
- [ ] Results display correctly
- [ ] Mobile responsive design works
- [ ] Language selector works
- [ ] Database initializes
- [ ] No console errors

---

## 🎉 You're All Set!

Your KrishiShakti platform is ready to empower farmers with AI-powered agricultural assistance!

**Start the journey**:
```bash
npm start
```

Then visit: **http://localhost:3000/unified_dashboard.html**

---

**Happy Farming! 🌾**
