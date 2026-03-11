# KrishiShakti Setup Guide

## Quick Start

Follow these steps to get KrishiShakti running on your system.

## Step 1: Install Node.js

Download and install Node.js from: https://nodejs.org/
- Recommended version: v16 or higher
- Verify installation: `node --version`

## Step 2: Setup Twilio Account

### Create Twilio Account
1. Go to https://www.twilio.com/
2. Sign up for a free trial account
3. Verify your email and phone number

### Get Twilio Credentials
1. Go to Twilio Console Dashboard
2. Note down your **Account SID** and **Auth Token**
3. Go to Phone Numbers > Buy a Number
4. Purchase a phone number with Voice capabilities

### Configure Twilio Webhook
1. Go to Phone Numbers > Active Numbers
2. Click on your purchased number
3. Under "Voice & Fax" section:
   - A Call Comes In: Webhook
   - URL: `https://your-domain.com/api/voice/incoming`
   - HTTP Method: POST
4. Save configuration

**Important**: Twilio requires HTTPS webhook URL. For local development:
- Use ngrok: `ngrok http 3000`
- Copy the HTTPS URL and use it in Twilio webhook configuration

## Step 3: Setup Google Cloud Translation

### Create Google Cloud Project
1. Go to https://console.cloud.google.com/
2. Create a new project: "KrishiShakti"
3. Enable billing (free tier available)

### Enable Translation API
1. Go to APIs & Services > Library
2. Search for "Cloud Translation API"
3. Click Enable

### Create Service Account
1. Go to IAM & Admin > Service Accounts
2. Create Service Account
3. Name: "krishishakti-translator"
4. Grant role: "Cloud Translation API User"
5. Click "Create Key" > JSON
6. Download the JSON file

### Save Credentials
- Save the JSON file in your project root
- Note the file path for .env configuration

## Step 4: Install Project Dependencies

```bash
# Navigate to project directory
cd krishishakti

# Install dependencies
npm install
```

## Step 5: Configure Environment Variables

Create a `.env` file in the project root:

```env
# Twilio Configuration
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=+1234567890

# Google Cloud Translation
GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json
GOOGLE_PROJECT_ID=your-project-id

# Server
PORT=3000
```

Replace the values:
- `TWILIO_ACCOUNT_SID`: Your Twilio Account SID
- `TWILIO_AUTH_TOKEN`: Your Twilio Auth Token
- `TWILIO_PHONE_NUMBER`: Your Twilio phone number
- `GOOGLE_APPLICATION_CREDENTIALS`: Path to your JSON key file
- `GOOGLE_PROJECT_ID`: Your Google Cloud project ID

## Step 6: Add Images

Add the following images to `public/images/` folder:

1. `farmer-welcome.jpg` - Welcome screen image
2. `ai-farming.jpg` - Language selection background
3. `krishi-mitra-bg.jpg` - Krishi Mitra mode card
4. `nari-shakti-bg.jpg` - Nari Shakti mode card

You can download free stock images from:
- Unsplash.com
- Pexels.com
- Pixabay.com

## Step 7: Run the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on: `http://localhost:3000`

## Step 8: Test the Application

### Test Manual Mode
1. Open browser: `http://localhost:3000`
2. Click "Manual Mode"
3. Select a language
4. Choose mode (Krishi Mitra or Nari Shakti)
5. Fill farmer details
6. Explore features

### Test Voice Mode
1. For local testing, use ngrok:
   ```bash
   ngrok http 3000
   ```
2. Update Twilio webhook with ngrok HTTPS URL
3. Call your Twilio number
4. Test voice interaction

## Step 9: Integrate Google Gemini (Optional)

To enable AI-powered question answering:

1. Get Gemini API key from Google AI Studio
2. Install Gemini SDK:
   ```bash
   npm install @google/generative-ai
   ```
3. Update `server/voiceRoutes.js` to integrate Gemini
4. Add API key to .env file

## Troubleshooting

### Issue: Twilio webhook not working
**Solution**:
- Ensure you're using HTTPS URL (use ngrok for local testing)
- Check webhook URL is correct in Twilio console
- Verify server is running

### Issue: Translation not working
**Solution**:
- Verify Google Cloud Translation API is enabled
- Check service account has correct permissions
- Ensure GOOGLE_APPLICATION_CREDENTIALS path is correct

### Issue: Images not loading
**Solution**:
- Add images to `public/images/` folder
- Check image file names match exactly
- Clear browser cache

### Issue: Port already in use
**Solution**:
- Change PORT in .env file
- Or kill process using port 3000:
  ```bash
  # Linux/Mac
  lsof -ti:3000 | xargs kill -9

  # Windows
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  ```

## Production Deployment

### Deploy to Heroku

1. Install Heroku CLI
2. Login to Heroku:
   ```bash
   heroku login
   ```
3. Create app:
   ```bash
   heroku create krishishakti
   ```
4. Set environment variables:
   ```bash
   heroku config:set TWILIO_ACCOUNT_SID=your_sid
   heroku config:set TWILIO_AUTH_TOKEN=your_token
   heroku config:set TWILIO_PHONE_NUMBER=your_number
   ```
5. Deploy:
   ```bash
   git push heroku main
   ```
6. Update Twilio webhook with Heroku URL

### Deploy to AWS/DigitalOcean

1. Set up server with Node.js
2. Clone repository
3. Install dependencies
4. Configure environment variables
5. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start server.js
   pm2 startup
   pm2 save
   ```
6. Set up NGINX as reverse proxy
7. Configure SSL with Let's Encrypt
8. Update Twilio webhook with your domain

## Support

For issues or questions:
- Check documentation in README.md
- Review error logs in console
- Verify all environment variables are set correctly

## Next Steps

1. Customize translations for additional languages
2. Integrate with real IoT sensors
3. Connect to live market data APIs
4. Add database for farmer data persistence
5. Implement user authentication
6. Add SMS notifications
7. Build mobile app version

Enjoy using KrishiShakti! 🌾
