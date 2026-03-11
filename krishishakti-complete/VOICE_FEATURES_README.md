# KrishiShakti Voice Features - Web Speech API

## Overview
This version of KrishiShakti uses the **Web Speech API** for voice-based AI interaction, replacing the previous Twilio phone-based system. This provides a modern, browser-based voice interface with no phone calls required.

## Features

### 1. Voice Recognition (Speech-to-Text)
- **Browser-based speech recognition** using Web Speech API
- **Multi-language support** for 10 Indian languages:
  - English, Hindi, Kannada, Tamil, Telugu, Malayalam, Marathi, Bengali, Gujarati, Punjabi
- **Real-time transcription** of farmer questions
- **Visual feedback** during voice input

### 2. Text-to-Speech Response
- **AI-powered responses** using Google Gemini
- **Automatic speech synthesis** of AI responses
- **Language-matched voices** for each supported language
- **Manual playback control** for hearing responses again

### 3. User Interface
- **Microphone-based interface** - Click to start/stop speaking
- **Visual indicators** - Animated microphone icon during listening
- **Transcript display** - See your question as you speak
- **Response display** - Read and hear AI responses
- **Easy controls** - Simple start, stop, and exit buttons

## How to Use

### For Farmers:
1. **Select Voice Mode** from the welcome screen
2. **Click "Start Speaking"** button
3. **Speak your question** clearly in your preferred language
4. **Wait for transcription** to complete
5. **Receive AI response** - both text and spoken
6. **Ask follow-up questions** or exit voice mode

### Browser Requirements:
- **Chrome** (recommended) - Full support
- **Edge** - Full support
- **Safari** - Partial support (iOS 14.5+)
- **Firefox** - Limited support

### Permissions:
- Allow **microphone access** when prompted
- Ensure stable **internet connection**

## Technical Details

### Speech Recognition
```javascript
// Language codes for speech recognition
- English: en-US
- Hindi: hi-IN
- Kannada: kn-IN
- Tamil: ta-IN
- Telugu: te-IN
- Malayalam: ml-IN
- Marathi: mr-IN
- Bengali: bn-IN
- Gujarati: gu-IN
- Punjabi: pa-IN
```

### API Integration
- Voice queries are sent to `/api/gemini/query`
- Responses are generated using Google Gemini AI
- Translations are handled server-side
- No external phone service required

## Advantages Over Phone System

### For Farmers:
- **No phone charges** - Completely free to use
- **No number to remember** - Built into the app
- **Visual feedback** - See your questions and answers
- **Instant responses** - No waiting on hold
- **Better accuracy** - Can see and verify text

### For Developers:
- **No Twilio costs** - Free browser API
- **Easier deployment** - No phone number configuration
- **Better scalability** - No concurrent call limits
- **Simpler maintenance** - Pure frontend solution
- **Offline capability** - Can work with cached responses

## Files Modified

### Backend:
- `server.js` - Removed Twilio routes
- `package.json` - Removed Twilio dependency
- `server/voiceRoutes.js` - Deleted (no longer needed)
- `.env.example` - Removed Twilio configuration

### Frontend:
- `public/index.html` - Updated voice UI
- `public/js/app.js` - Added Web Speech API code
- `public/css/style.css` - New voice interface styles
- `public/features.html` - Removed phone call buttons

## Browser Compatibility

| Browser | Speech Recognition | Text-to-Speech | Status |
|---------|-------------------|----------------|--------|
| Chrome | ✅ Full | ✅ Full | Recommended |
| Edge | ✅ Full | ✅ Full | Recommended |
| Safari | ⚠️ Partial | ✅ Full | iOS 14.5+ |
| Firefox | ❌ Limited | ✅ Full | Not Recommended |

## Future Enhancements

1. **Offline Mode** - Cache responses for common questions
2. **Voice Commands** - Navigate app using voice
3. **Noise Cancellation** - Better recognition in noisy environments
4. **Voice Profiles** - Save farmer voice preferences
5. **Multi-turn Conversations** - Context-aware follow-ups

## Setup Instructions

1. **No special setup required** - Just run the server
2. **Ensure HTTPS** - Required for microphone access in production
3. **Test microphone** - Verify browser permissions
4. **Configure Gemini API** - Set `GEMINI_API_KEY` in `.env`

## Troubleshooting

### Microphone Not Working:
- Check browser permissions
- Ensure HTTPS connection
- Try different browser
- Verify microphone hardware

### Speech Not Recognized:
- Speak clearly and slowly
- Check language selection
- Reduce background noise
- Try manual mode instead

### No Audio Response:
- Check device volume
- Verify browser sound settings
- Ensure no mute status
- Try clicking "Hear Response" manually

## Support

For issues or questions:
- Check browser console for errors
- Verify API keys are configured
- Test with different browsers
- Use manual mode as fallback

---

**Powered by Web Speech API + Google Gemini AI**
