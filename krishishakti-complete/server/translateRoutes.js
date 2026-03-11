const express = require('express');
const router = express.Router();

// Google Cloud Translate setup
let translate = null;
let useGoogleTranslate = false;

try {
  const { Translate } = require('@google-cloud/translate').v2;

  // Try to initialize Google Translate
  // This will work if GOOGLE_APPLICATION_CREDENTIALS is set
  translate = new Translate();
  useGoogleTranslate = true;
  console.log('✓ Google Cloud Translate API initialized');
} catch (error) {
  console.log('⚠ Google Cloud Translate not configured. Using fallback translations.');
  console.log('  To enable: Set GOOGLE_APPLICATION_CREDENTIALS environment variable');
}

// Fallback translations for common terms (used when Google Translate is not available)
const fallbackTranslations = {
  hi: { // Hindi
    'Hello': 'नमस्ते',
    'Welcome': 'स्वागत',
    'Name': 'नाम',
    'Village': 'गाँव',
    'State': 'राज्य',
    'Continue': 'जारी रखें',
    'Back': 'वापस',
    'Submit': 'जमा करें',
    'Calculate': 'गणना करें'
  },
  kn: { // Kannada
    'Hello': 'ನಮಸ್ಕಾರ',
    'Welcome': 'ಸ್ವಾಗತ',
    'Name': 'ಹೆಸರು',
    'Village': 'ಗ್ರಾಮ',
    'State': 'ರಾಜ್ಯ',
    'Continue': 'ಮುಂದುವರಿಸಿ',
    'Back': 'ಹಿಂದೆ',
    'Submit': 'ಸಲ್ಲಿಸಿ',
    'Calculate': 'ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ'
  },
  ta: { // Tamil
    'Hello': 'வணக்கம்',
    'Welcome': 'வரவேற்கிறோம்',
    'Name': 'பெயர்',
    'Village': 'கிராமம்',
    'State': 'மாநிலம்',
    'Continue': 'தொடரவும்',
    'Back': 'பின்செல்',
    'Submit': 'சமர்ப்பிக்கவும்',
    'Calculate': 'கணக்கிடுங்கள்'
  },
  te: { // Telugu
    'Hello': 'నమస్కారం',
    'Welcome': 'స్వాగతం',
    'Name': 'పేరు',
    'Village': 'గ్రామం',
    'State': 'రాష్ట్రం',
    'Continue': 'కొనసాగించు',
    'Back': 'వెనక్కి',
    'Submit': 'సమర్పించండి',
    'Calculate': 'లెక్కించండి'
  },
  ml: { // Malayalam
    'Hello': 'ഹലോ',
    'Welcome': 'സ്വാഗതം',
    'Name': 'പേര്',
    'Village': 'ഗ്രാമം',
    'State': 'സംസ്ഥാനം',
    'Continue': 'തുടരുക',
    'Back': 'തിരികെ',
    'Submit': 'സമർപ്പിക്കുക',
    'Calculate': 'കണക്കാക്കുക'
  },
  mr: { // Marathi
    'Hello': 'नमस्कार',
    'Welcome': 'स्वागत',
    'Name': 'नाव',
    'Village': 'गाव',
    'State': 'राज्य',
    'Continue': 'सुरू ठेवा',
    'Back': 'परत',
    'Submit': 'सबमिट करा',
    'Calculate': 'गणना करा'
  },
  bn: { // Bengali
    'Hello': 'হ্যালো',
    'Welcome': 'স্বাগতম',
    'Name': 'নাম',
    'Village': 'গ্রাম',
    'State': 'রাজ্য',
    'Continue': 'চালিয়ে যান',
    'Back': 'ফিরে যান',
    'Submit': 'জমা দিন',
    'Calculate': 'গণনা করুন'
  },
  gu: { // Gujarati
    'Hello': 'નમસ્તે',
    'Welcome': 'સ્વાગત',
    'Name': 'નામ',
    'Village': 'ગામ',
    'State': 'રાજ્ય',
    'Continue': 'ચાલુ રાખો',
    'Back': 'પાછા',
    'Submit': 'સબમિટ કરો',
    'Calculate': 'ગણતરી કરો'
  },
  pa: { // Punjabi
    'Hello': 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ',
    'Welcome': 'ਸੁਆਗਤ',
    'Name': 'ਨਾਮ',
    'Village': 'ਪਿੰਡ',
    'State': 'ਰਾਜ',
    'Continue': 'ਜਾਰੀ ਰੱਖੋ',
    'Back': 'ਵਾਪਸ',
    'Submit': 'ਜਮ੍ਹਾਂ ਕਰੋ',
    'Calculate': 'ਗਣਨਾ ਕਰੋ'
  }
};

// Translation endpoint
router.post('/translate', async (req, res) => {
  try {
    const { text, targetLanguage, sourceLanguage = 'en' } = req.body;

    if (!text || !targetLanguage) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameters: text and targetLanguage'
      });
    }

    let translatedText = text;

    // Try Google Translate first
    if (useGoogleTranslate && translate) {
      try {
        const [translation] = await translate.translate(text, targetLanguage);
        translatedText = translation;
      } catch (googleError) {
        console.error('Google Translate error:', googleError.message);
        // Fall through to fallback
      }
    }

    // Use fallback if Google Translate failed or not available
    if (translatedText === text && fallbackTranslations[targetLanguage]) {
      translatedText = fallbackTranslations[targetLanguage][text] || text;
    }

    res.json({
      success: true,
      translatedText,
      sourceLanguage,
      targetLanguage,
      method: translatedText !== text ?
        (useGoogleTranslate ? 'google-translate' : 'fallback') :
        'unchanged'
    });
  } catch (error) {
    console.error('Translation error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Batch translation endpoint (for multiple texts)
router.post('/translate/batch', async (req, res) => {
  try {
    const { texts, targetLanguage, sourceLanguage = 'en' } = req.body;

    if (!texts || !Array.isArray(texts) || !targetLanguage) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameters: texts (array) and targetLanguage'
      });
    }

    let translations = texts;

    // Try Google Translate for batch
    if (useGoogleTranslate && translate) {
      try {
        const results = await translate.translate(texts, targetLanguage);
        translations = results[0];
        if (!Array.isArray(translations)) {
          translations = [results[0]];
        }
      } catch (googleError) {
        console.error('Google Translate batch error:', googleError.message);
        // Use fallback for each text
        if (fallbackTranslations[targetLanguage]) {
          translations = texts.map(text =>
            fallbackTranslations[targetLanguage][text] || text
          );
        }
      }
    } else if (fallbackTranslations[targetLanguage]) {
      // Use fallback
      translations = texts.map(text =>
        fallbackTranslations[targetLanguage][text] || text
      );
    }

    res.json({
      success: true,
      translations,
      sourceLanguage,
      targetLanguage,
      method: useGoogleTranslate ? 'google-translate' : 'fallback',
      count: translations.length
    });
  } catch (error) {
    console.error('Batch translation error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Language detection endpoint
router.post('/detect', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameter: text'
      });
    }

    let detectedLanguage = 'en';
    let confidence = 0.5;

    if (useGoogleTranslate && translate) {
      try {
        const [detection] = await translate.detect(text);
        detectedLanguage = detection.language;
        confidence = detection.confidence || 0.95;
      } catch (googleError) {
        console.error('Language detection error:', googleError.message);
        // Simple fallback detection based on character sets
        if (/[\u0900-\u097F]/.test(text)) detectedLanguage = 'hi'; // Hindi
        else if (/[\u0C80-\u0CFF]/.test(text)) detectedLanguage = 'kn'; // Kannada
        else if (/[\u0B80-\u0BFF]/.test(text)) detectedLanguage = 'ta'; // Tamil
        else if (/[\u0C00-\u0C7F]/.test(text)) detectedLanguage = 'te'; // Telugu
        else if (/[\u0D00-\u0D7F]/.test(text)) detectedLanguage = 'ml'; // Malayalam
        else if (/[\u0980-\u09FF]/.test(text)) detectedLanguage = 'bn'; // Bengali
        else if (/[\u0A80-\u0AFF]/.test(text)) detectedLanguage = 'gu'; // Gujarati
        else if (/[\u0A00-\u0A7F]/.test(text)) detectedLanguage = 'pa'; // Punjabi
        confidence = 0.8;
      }
    }

    res.json({
      success: true,
      language: detectedLanguage,
      confidence,
      method: useGoogleTranslate ? 'google-translate' : 'character-set'
    });
  } catch (error) {
    console.error('Detection error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Supported languages endpoint
router.get('/languages', (req, res) => {
  const supportedLanguages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
    { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
    { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
    { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' }
  ];

  res.json({
    success: true,
    languages: supportedLanguages,
    count: supportedLanguages.length,
    googleTranslateEnabled: useGoogleTranslate
  });
});

module.exports = router;
