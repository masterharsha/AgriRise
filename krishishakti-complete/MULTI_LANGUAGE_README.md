# KrishiShakti - Multi-Language System Documentation

## Overview
KrishiShakti now supports **10 Indian languages** across the ENTIRE application with persistent language selection.

## Supported Languages

1. **English** (en)
2. **Hindi** (hi) - हिन्दी
3. **Kannada** (kn) - ಕನ್ನಡ
4. **Tamil** (ta) - தமிழ்
5. **Telugu** (te) - తెలుగు
6. **Malayalam** (ml) - മലയാളം
7. **Marathi** (mr) - मराठी
8. **Bengali** (bn) - বাংলা
9. **Gujarati** (gu) - ગુજરાતી
10. **Punjabi** (pa) - ਪੰਜਾਬੀ

## How It Works

### Language Selection Flow
1. User opens the app → **Welcome Screen**
2. Selects "Manual Mode" → **Language Selection Screen**
3. Chooses preferred language → Language is stored globally
4. Entire app UI updates to selected language
5. Language persists across all pages using `localStorage`

### Global Language State
```javascript
// Stored in localStorage
appLanguage = "kn" // Example: Kannada

// All UI elements automatically translate
```

### Key Features

✅ **Persistent Language**: Selected language saved in browser storage
✅ **Instant UI Update**: All text updates immediately when language changes
✅ **Cross-Page Support**: Language works on index.html AND features.html
✅ **Dynamic Translation**: Translation function available for runtime content
✅ **Fallback System**: Falls back to English if translation missing

## Technical Implementation

### File Structure
```
public/
├── js/
│   ├── translations.js   ← All 10 languages defined here
│   ├── app.js            ← Language integration & app flow
│   ├── features.js       ← Feature pages logic
│   └── charts.js         ← Chart rendering
├── index.html            ← Main page (includes translations.js)
└── features.html         ← Features page (includes translations.js)
```

### Translation System (translations.js)

```javascript
const translations = {
    en: { dashboardTitle: 'Dashboard', ... },
    hi: { dashboardTitle: 'डैशबोर्ड', ... },
    kn: { dashboardTitle: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', ... },
    // ... 7 more languages
};
```

### Core Functions

#### 1. `setLanguage(lang)`
Sets the current language and updates the entire UI.
```javascript
setLanguage('kn'); // Switch to Kannada
```

#### 2. `updateUILanguage()`
Updates all UI elements with current language translations.
- Searches for elements by ID
- Updates text content, button labels, input placeholders
- Handles both `<button>` and `<input>` elements

#### 3. `translate(key)` or `t(key)`
Get translation for a specific key programmatically.
```javascript
const title = translate('dashboardTitle'); // Returns translated text
```

### HTML Element Integration

All translatable elements must have an `id` matching the translation key:

```html
<!-- Example -->
<h2 id="dashboardTitle">Dashboard</h2>
<!-- Becomes: ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ when Kannada is selected -->
```

### Adding New Translations

To add a new UI element for translation:

1. **Add translation keys to all 10 languages** in `translations.js`:
```javascript
en: { newFeature: 'New Feature' },
hi: { newFeature: 'नया फीचर' },
kn: { newFeature: 'ಹೊಸ ವೈಶಿಷ್ಟ್ಯ' },
// ... add for all languages
```

2. **Add `id` attribute** to HTML element:
```html
<h3 id="newFeature">New Feature</h3>
```

3. **Call `updateUILanguage()`** to apply (auto-called on language change)

## Google Translate API Integration (Future Enhancement)

The system is designed to integrate with Google Translate API for:
- Dynamic content translation
- Real-time voice translation
- User-generated content translation

### Placeholder Function
```javascript
function translateDynamicContent(text, targetLang) {
    // Future: Call Google Translate API
    // For now: returns original text
    return text;
}
```

### Integration Steps (When Ready)
1. Get Google Cloud Translation API Key
2. Add API key to environment variables
3. Update `translateDynamicContent()` function
4. Enable server-side translation route in `server/translateRoutes.js`

## Language Persistence

Language selection is automatically saved and restored:

```javascript
// Saved on language selection
localStorage.setItem('appLanguage', 'kn');

// Restored on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('appLanguage');
    if (savedLang && translations[savedLang]) {
        currentLanguage = savedLang;
        updateUILanguage();
    }
});
```

## Testing Language System

### Test Checklist
- [✓] Language selection screen shows all 10 languages
- [✓] Clicking a language updates the UI immediately
- [✓] Language persists when navigating between pages
- [✓] Language persists after browser refresh
- [✓] Dashboard shows correct language
- [✓] Feature pages show correct language
- [✓] Form labels and buttons are translated
- [✓] Fallback to English works if translation missing

### Quick Test
1. Open app in browser
2. Click "Manual Mode"
3. Select "ಕನ್ನಡ (Kannada)"
4. Verify all text changes to Kannada
5. Navigate to dashboard → Check language persists
6. Open feature pages → Check language persists
7. Refresh browser → Check language is still Kannada

## Extending to More Languages

To add more languages (e.g., Odia, Assamese):

1. Add new language code to `translations` object
2. Translate all existing keys to new language
3. Add language button to language selection screen:
```html
<button class="lang-btn" onclick="setLanguage('or')">ଓଡ଼ିଆ (Odia)</button>
```

## Performance Considerations

- ✅ Lightweight: ~50KB for all 10 languages
- ✅ No external API calls for static translations
- ✅ localStorage for instant load
- ✅ Minimal DOM manipulation

## Browser Support

Works on all modern browsers supporting:
- localStorage
- ES6 JavaScript
- DOM querySelector

## Known Limitations

1. Static translations only (user content not translated)
2. No right-to-left (RTL) support yet
3. Date/number formatting not localized
4. Some feature page content hardcoded (to be migrated)

## Future Enhancements

1. ✨ Google Translate API integration for dynamic content
2. ✨ Voice input/output in selected language
3. ✨ Currency and number formatting per locale
4. ✨ Date formatting per locale
5. ✨ More granular translations for feature pages

## Support

For issues or questions about the multi-language system:
- Check console for errors
- Verify `translations.js` is loaded
- Ensure element IDs match translation keys
- Test in incognito mode to clear localStorage

---

**Built with ❤️ for Indian Farmers**
Supporting 10 major Indian languages for inclusive agricultural technology
