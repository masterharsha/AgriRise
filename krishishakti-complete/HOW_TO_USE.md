# 🌾 KrishiShakti - How to Use Guide

## 🚀 Quick Start

### Method 1: Use Complete Agri Platform (Recommended for Farmers)

The **Complete Agri Platform** is a standalone, all-in-one agricultural tool that works without any setup!

**Steps:**
1. Extract the zip file
2. Navigate to `public/complete_agri.html`
3. Double-click to open in any web browser
4. **That's it!** No installation, no server needed!

**Features Available:**
- 🌱 Crop Recommendation System
- 💧 Smart Irrigation Management
- 🌿 Fertilizer Guide
- 🐛 Pest Detection & Management
- 💰 Market Price Information
- 🏛️ Government Schemes
- 📊 Profit Calculator
- 📞 Contact Dealers Network

**Works:**
- ✅ On any device (phone, tablet, computer)
- ✅ Offline (once loaded)
- ✅ No login required
- ✅ No technical knowledge needed

---

### Method 2: Use Full KrishiShakti Platform (with Multi-language & Voice)

For the complete experience with multilingual support and voice features:

**Requirements:**
- Node.js installed on your system
- Internet connection for first-time setup

**Steps:**

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Environment Variables**
   - Copy `.env.example` to `.env`
   - Add your Google Gemini API key (optional, for AI features)
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

3. **Start the Server**
   ```bash
   npm start
   ```
   Or:
   ```bash
   node server.js
   ```

4. **Open in Browser**
   - Go to: `http://localhost:3000`
   - Choose your language (English, Hindi, Kannada, Tamil, etc.)
   - Select Voice Mode or Manual Mode
   - Choose Krishi Mitra or Nari Shakti mode
   - Enter your details and start using!

5. **Access Complete Agri Platform**
   - From the dashboard, click on **"🌾 Complete Agri Platform"** card
   - OR directly go to: `http://localhost:3000/complete_agri.html`

---

## 📱 Two Platforms in One

### Platform 1: Main KrishiShakti App (`index.html`)
**Best for:** Users who want multilingual support and voice interaction

**Features:**
- 🌍 **10 Languages**: English, Hindi, Kannada, Tamil, Telugu, Malayalam, Marathi, Bengali, Gujarati, Punjabi
- 🎤 **Voice Mode**: Speak to AI assistant
- 🤖 **AI Chat**: Powered by Google Gemini
- 👨‍🌾 **Krishi Mitra**: General farming mode
- 👩‍🌾 **Nari Shakti**: Women empowerment mode
- 🔄 **Digital Twin**: Farm simulation
- 📊 **IoT Sensors**: Live data visualization
- 🧮 **All 8 agricultural features**

**Access:** Start from `index.html` → Go through welcome → Select language → Login → Dashboard

---

### Platform 2: Complete Agri App (`complete_agri.html`)
**Best for:** Quick access to all farming tools without setup

**Features:**
- 🌱 **8 Complete Agricultural Tools** (all in one page)
- 🚀 **No Setup Required** (works offline)
- 📱 **Mobile Optimized** (works on any device)
- ⚡ **Fast & Simple** (instant access)
- 🎯 **Focused Interface** (no distractions)

**Access:** Open `public/complete_agri.html` directly in browser

---

## 🎯 Which Platform Should You Use?

### Use Complete Agri App if:
- ✅ You want quick access without setup
- ✅ You don't need multilingual support
- ✅ You prefer a simple, focused interface
- ✅ You have limited internet connectivity
- ✅ You're comfortable with English
- ✅ You want to use it offline

### Use Main KrishiShakti Platform if:
- ✅ You need regional language support
- ✅ You want voice interaction with AI
- ✅ You need advanced features like Digital Twin
- ✅ You want personalized farming guidance
- ✅ You prefer a guided experience
- ✅ You have good internet connection

---

## 📂 File Structure

```
krishishakti-complete/
│
├── public/
│   ├── index.html              ← Main app entry point
│   ├── complete_agri.html      ← Standalone all-in-one platform ⭐
│   ├── features.html           ← Individual feature pages
│   ├── css/                    ← Styles
│   ├── js/                     ← JavaScript modules
│   └── images/                 ← Assets
│
├── server/                     ← Backend APIs (for main platform)
├── server.js                   ← Main server file
├── package.json                ← Dependencies
│
└── Documentation/
    ├── README.md               ← Project overview
    ├── HOW_TO_USE.md          ← This file ⭐
    ├── SETUP_GUIDE.md         ← Detailed setup
    └── DEPLOYMENT_GUIDE.md    ← Production deployment
```

---

## 🔧 Troubleshooting

### Complete Agri App Issues

**Problem:** Page doesn't load properly
**Solution:**
- Make sure you're opening `complete_agri.html` directly (not through file:///)
- Try a different browser (Chrome, Firefox, Safari)
- Clear browser cache

**Problem:** Features don't work
**Solution:**
- Check browser console for errors (F12)
- Make sure JavaScript is enabled
- Try in incognito/private mode

---

### Main Platform Issues

**Problem:** `npm install` fails
**Solution:**
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json
# Try again
npm install
```

**Problem:** Server won't start
**Solution:**
- Check if port 3000 is already in use
- Try a different port:
  ```bash
  PORT=8080 npm start
  ```

**Problem:** AI features not working
**Solution:**
- Make sure you've set `GEMINI_API_KEY` in `.env`
- Check your API key is valid
- Check internet connection

---

## 💡 Tips & Best Practices

### For Farmers:
1. **Start with Complete Agri App** - It's the easiest to use
2. **Bookmark the page** - For quick access later
3. **Try all 8 features** - Each one helps different aspects of farming
4. **Use Profit Calculator** - Plan your crops based on potential profit
5. **Check Market Prices** - Know when to sell for best prices
6. **Apply for Schemes** - Don't miss government benefits

### For Developers:
1. **Read all documentation** - Especially `SETUP_GUIDE.md`
2. **Check `.env.example`** - For required environment variables
3. **Test both platforms** - Make sure everything works
4. **Customize as needed** - Add your own features
5. **Deploy properly** - Follow `DEPLOYMENT_GUIDE.md`

---

## 🌟 Feature Highlights

### 1. Crop Recommendation
- Input: Soil type, pH, temperature, rainfall, NPK levels
- Output: Top 3 crop recommendations with suitability %
- Benefit: Choose the right crop for maximum yield

### 2. Smart Irrigation
- Input: Soil moisture, weather data
- Output: 7-day irrigation schedule
- Benefit: Save water, improve crop health

### 3. Fertilizer Guide
- Input: Crop type, soil condition
- Output: NPK ratio recommendations
- Benefit: Optimize fertilizer use, reduce costs

### 4. Pest Detection
- Input: Upload pest photo
- Output: Pest identification + treatment
- Benefit: Quick pest control, save crops

### 5. Market Prices
- Input: Commodity selection
- Output: Real-time prices across markets
- Benefit: Sell at the right time for maximum profit

### 6. Government Schemes
- Input: Your profile
- Output: Eligible schemes + how to apply
- Benefit: Access government subsidies

### 7. Profit Calculator
- Input: Crop, land size, investment
- Output: Profit projection + ROI
- Benefit: Plan your farming business

### 8. Contact Dealers
- Categories: Buyers, Fertilizers, Equipment, Seeds
- Output: Direct contact information
- Benefit: Eliminate middlemen, better prices

---

## 📞 Support

### Need Help?

1. **Check Documentation:**
   - `README.md` - Project overview
   - `SETUP_GUIDE.md` - Setup instructions
   - `DEPLOYMENT_GUIDE.md` - Deployment guide

2. **Common Issues:**
   - Check troubleshooting section above
   - Search in documentation files

3. **Technical Support:**
   - Check server logs for errors
   - Open browser console (F12) for frontend issues

---

## 🎉 You're Ready!

Choose your preferred method and start using KrishiShakti to revolutionize your farming!

**Quick Links:**
- 🌾 Complete Agri App: `public/complete_agri.html`
- 🏠 Main Platform: `public/index.html`
- 📚 Full Documentation: `README.md`

Happy Farming! 🚜🌱
