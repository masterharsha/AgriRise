# Google Cloud Translate API Setup Guide

## Overview

KrishiShakti now includes **full Google Cloud Translate API integration** for real-time translation of dynamic content across all 10 supported Indian languages.

## Features

✅ **10 Indian Languages Fully Supported**:
- English (en)
- Hindi (hi) - हिन्दी
- Kannada (kn) - ಕನ್ನಡ
- Tamil (ta) - தமிழ்
- Telugu (te) - తెలుగు
- Malayalam (ml) - മലയാളം
- Marathi (mr) - मराठी
- Bengali (bn) - বাংলা
- Gujarati (gu) - ગુજરાતી
- Punjabi (pa) - ਪੰजाबी

✅ **Dual Translation System**:
- **Client-side**: Pre-translated UI elements for instant language switching
- **Server-side**: Google Translate API for dynamic content translation

✅ **Fallback System**: Works even without Google Cloud credentials using built-in translations

## Quick Start (Works Out of the Box)

The application works immediately with built-in translations:

```bash
npm install
npm start
```

Visit `http://localhost:3000` and select any language - all UI elements are pre-translated!

## Enable Google Translate API (Optional - for Dynamic Content)

### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select an existing one
3. Enable billing for the project (required for API usage)

### Step 2: Enable Cloud Translation API

1. Navigate to **APIs & Services** > **Library**
2. Search for "Cloud Translation API"
3. Click **Enable**

### Step 3: Create Service Account

1. Go to **IAM & Admin** > **Service Accounts**
2. Click **Create Service Account**
3. Name: `krishishakti-translate`
4. Role: **Cloud Translation API User**
5. Click **Create and Continue**
6. Click **Done**

### Step 4: Generate JSON Key

1. Click on the newly created service account
2. Go to **Keys** tab
3. Click **Add Key** > **Create New Key**
4. Choose **JSON** format
5. Click **Create**
6. Save the downloaded JSON file securely

### Step 5: Configure Environment Variable

**On Linux/Mac:**
```bash
export GOOGLE_APPLICATION_CREDENTIALS="/path/to/your/service-account-key.json"
```

**On Windows (PowerShell):**
```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS="C:\path\to\your\service-account-key.json"
```

**Or create a `.env` file:**
```env
GOOGLE_APPLICATION_CREDENTIALS=/path/to/your/service-account-key.json
```

### Step 6: Restart the Server

```bash
npm start
```

You should see:
```
✓ Google Cloud Translate API initialized
Server running on port 3000
```

## API Endpoints

### Translate Single Text

**POST** `/api/translate`

```json
{
  "text": "Hello, farmer",
  "targetLanguage": "hi",
  "sourceLanguage": "en"
}
```

**Response:**
```json
{
  "success": true,
  "translatedText": "नमस्ते, किसान",
  "sourceLanguage": "en",
  "targetLanguage": "hi",
  "method": "google-translate"
}
```

### Translate Multiple Texts (Batch)

**POST** `/api/translate/batch`

```json
{
  "texts": ["Hello", "Welcome", "Thank you"],
  "targetLanguage": "hi",
  "sourceLanguage": "en"
}
```

**Response:**
```json
{
  "success": true,
  "translations": ["नमस्ते", "स्वागत", "धन्यवाद"],
  "sourceLanguage": "en",
  "targetLanguage": "hi",
  "method": "google-translate",
  "count": 3
}
```

### Detect Language

**POST** `/api/detect`

```json
{
  "text": "नमस्ते"
}
```

**Response:**
```json
{
  "success": true,
  "language": "hi",
  "confidence": 0.95,
  "method": "google-translate"
}
```

### Get Supported Languages

**GET** `/api/languages`

**Response:**
```json
{
  "success": true,
  "languages": [
    { "code": "en", "name": "English", "nativeName": "English" },
    { "code": "hi", "name": "Hindi", "nativeName": "हिन्दी" },
    ...
  ],
  "count": 10,
  "googleTranslateEnabled": true
}
```

## Pricing

Google Cloud Translation API pricing (as of 2026):
- **$20 per million characters**
- First 500,000 characters per month: **FREE**

For a farming application with moderate usage, this typically costs **$0-5 per month**.

## Troubleshooting

### Error: "Google Cloud Translate not configured"

This means the API is not enabled. The application will use fallback translations automatically.

**Solution**: Follow the setup steps above or continue using fallback mode.

### Error: "GOOGLE_APPLICATION_CREDENTIALS not set"

**Solution**: Set the environment variable correctly:
```bash
export GOOGLE_APPLICATION_CREDENTIALS="/full/path/to/key.json"
```

### Error: "Permission denied" or "API not enabled"

**Solution**:
1. Ensure Cloud Translation API is enabled in Google Cloud Console
2. Verify service account has "Cloud Translation API User" role
3. Check billing is enabled for the project

### Translations not working

**Check:**
1. Service account JSON file path is correct
2. JSON file has correct permissions (readable)
3. Server was restarted after setting environment variable
4. Check server logs for error messages

## Development vs Production

### Development
```bash
# Use fallback translations (no API costs)
npm start
```

### Production with Google Translate
```bash
# Set credentials and start
export GOOGLE_APPLICATION_CREDENTIALS="/path/to/key.json"
npm start
```

### Using Docker
```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ENV GOOGLE_APPLICATION_CREDENTIALS=/app/service-account-key.json
COPY service-account-key.json /app/
EXPOSE 3000
CMD ["npm", "start"]
```

## Security Best Practices

1. **Never commit** service account JSON to Git
2. Add to `.gitignore`:
   ```
   service-account-key.json
   *.json
   !package.json
   ```
3. Use environment variables in production
4. Rotate service account keys regularly
5. Use minimal IAM permissions (Cloud Translation API User only)

## Alternative: Google Translate API Key (Simpler Setup)

For simpler setup, you can use an API key instead:

1. Go to **APIs & Services** > **Credentials**
2. Click **Create Credentials** > **API Key**
3. Copy the API key
4. Restrict the key to Cloud Translation API only

**Update code to use API key:**
```javascript
const translate = new Translate({
  key: 'YOUR_API_KEY_HERE'
});
```

⚠️ **Note**: Service accounts are more secure for production use.

## Testing

Test the translation endpoints:

```bash
# Test translation
curl -X POST http://localhost:3000/api/translate \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello farmer","targetLanguage":"hi"}'

# Test language detection
curl -X POST http://localhost:3000/api/detect \
  -H "Content-Type: application/json" \
  -d '{"text":"नमस्ते किसान"}'

# Get supported languages
curl http://localhost:3000/api/languages
```

## Support

For issues with Google Cloud setup:
- [Google Cloud Translation Documentation](https://cloud.google.com/translate/docs)
- [Node.js Client Library](https://www.npmjs.com/package/@google-cloud/translate)
- [Pricing Calculator](https://cloud.google.com/products/calculator)

For KrishiShakti-specific issues, check the main README.md file.
