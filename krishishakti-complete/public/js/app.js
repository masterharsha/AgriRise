// Global state
let appState = {
    mode: null, // 'voice' or 'manual'
    farmMode: null, // 'krishi-mitra' or 'nari-shakti'
    language: 'en',
    farmerData: {}
};

// Web Speech API variables
let recognition = null;
let synthesis = window.speechSynthesis;
let isListening = false;
let currentUtterance = null;

// Initialize Speech Recognition
function initSpeechRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();

        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = getVoiceLanguageCode(appState.language || 'en');

        recognition.onstart = function() {
            isListening = true;
            document.getElementById('voiceStatus').textContent = 'Listening... Speak now';
            document.getElementById('micIcon').classList.add('listening');
            document.getElementById('startVoiceBtn').classList.add('hidden');
            document.getElementById('stopVoiceBtn').classList.remove('hidden');
        };

        recognition.onresult = function(event) {
            let transcript = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript;
            }
            document.getElementById('voiceTranscript').textContent = transcript;

            if (event.results[event.results.length - 1].isFinal) {
                handleVoiceQuery(transcript);
            }
        };

        recognition.onerror = function(event) {
            console.error('Speech recognition error:', event.error);
            document.getElementById('voiceStatus').textContent = 'Error: ' + event.error + '. Please try again.';
            resetVoiceControls();
        };

        recognition.onend = function() {
            isListening = false;
            resetVoiceControls();
        };

        return true;
    } else {
        alert('Sorry, your browser does not support speech recognition. Please use Chrome or Edge.');
        return false;
    }
}

// Get language code for speech recognition
function getVoiceLanguageCode(lang) {
    const langMap = {
        'en': 'en-US',
        'hi': 'hi-IN',
        'kn': 'kn-IN',
        'ta': 'ta-IN',
        'te': 'te-IN',
        'ml': 'ml-IN',
        'mr': 'mr-IN',
        'bn': 'bn-IN',
        'gu': 'gu-IN',
        'pa': 'pa-IN'
    };
    return langMap[lang] || 'en-US';
}

// Show voice mode screen
function showVoiceMode() {
    hideAllScreens();

    // Initialize speech recognition first
    if (!recognition && !initSpeechRecognition()) {
        return; // Exit if speech recognition is not supported
    }

    document.getElementById('voiceScreen').classList.remove('hidden');
    appState.mode = 'voice';

    // Reset voice UI
    document.getElementById('voiceTranscript').textContent = 'Waiting for your voice input...';
    document.getElementById('voiceResponseContainer').classList.add('hidden');
    document.getElementById('voiceStatus').textContent = 'Click microphone to speak...';

    saveAppState();
}

// Start voice recognition
function startVoiceRecognition() {
    if (recognition) {
        // Update language if changed
        recognition.lang = getVoiceLanguageCode(appState.language || 'en');
        recognition.start();
    } else {
        if (!initSpeechRecognition()) {
            return;
        }
        recognition.start();
    }
}

// Stop voice recognition
function stopVoiceRecognition() {
    if (recognition && isListening) {
        recognition.stop();
    }
}

// Reset voice controls
function resetVoiceControls() {
    isListening = false;
    document.getElementById('micIcon').classList.remove('listening');
    document.getElementById('startVoiceBtn').classList.remove('hidden');
    document.getElementById('stopVoiceBtn').classList.add('hidden');
    document.getElementById('voiceStatus').textContent = 'Click microphone to speak again...';
}

// Handle voice query
async function handleVoiceQuery(query) {
    document.getElementById('voiceStatus').textContent = 'Processing your question...';

    try {
        // Call Gemini API for response
        const response = await fetch('/api/gemini/query', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                query: query,
                language: appState.language || 'en',
                farmerData: appState.farmerData
            })
        });

        const data = await response.json();

        if (data.success) {
            // Show response
            document.getElementById('voiceResponse').textContent = data.answer;
            document.getElementById('voiceResponseContainer').classList.remove('hidden');
            document.getElementById('voiceStatus').textContent = 'Response received! You can speak again or hear the response.';

            // Auto-speak response
            speakResponse(data.answer);
        } else {
            throw new Error(data.error || 'Failed to get response');
        }
    } catch (error) {
        console.error('Error processing voice query:', error);
        document.getElementById('voiceStatus').textContent = 'Error processing your question. Please try again.';
    }
}

// Speak response using Text-to-Speech
function speakResponse(text) {
    // Stop any ongoing speech
    if (synthesis.speaking) {
        synthesis.cancel();
    }

    const responseText = text || document.getElementById('voiceResponse').textContent;

    if (!responseText) return;

    currentUtterance = new SpeechSynthesisUtterance(responseText);
    currentUtterance.lang = getVoiceLanguageCode(appState.language || 'en');
    currentUtterance.rate = 0.9;
    currentUtterance.pitch = 1;

    // Get appropriate voice for language
    const voices = synthesis.getVoices();
    const langCode = getVoiceLanguageCode(appState.language || 'en');
    const voice = voices.find(v => v.lang.startsWith(langCode.split('-')[0])) || voices[0];

    if (voice) {
        currentUtterance.voice = voice;
    }

    currentUtterance.onend = function() {
        document.getElementById('voiceStatus').textContent = 'You can ask another question...';
    };

    currentUtterance.onerror = function(event) {
        console.error('Speech synthesis error:', event);
    };

    synthesis.speak(currentUtterance);
}

// End voice mode
function endVoiceMode() {
    // Stop any ongoing recognition or speech
    if (recognition && isListening) {
        recognition.stop();
    }
    if (synthesis.speaking) {
        synthesis.cancel();
    }

    hideAllScreens();
    document.getElementById('welcomeScreen').classList.remove('hidden');
}

// Show language selection
function showLanguageSelection() {
    hideAllScreens();
    document.getElementById('languageScreen').classList.remove('hidden');
    appState.mode = 'manual';
    saveAppState();
}

// Set language and proceed to mode selection
function setLanguage(lang) {
    appState.language = lang;
    currentLanguage = lang;
    localStorage.setItem('appLanguage', lang);
    updateUILanguage();

    // Populate dropdowns with correct language
    if (typeof populateSoilTypes === 'function') populateSoilTypes();
    if (typeof populateWaterSources === 'function') populateWaterSources();

    // Show mode selection screen
    hideAllScreens();
    document.getElementById('modeScreen').classList.remove('hidden');
}

// Select farm mode (Krishi Mitra or Nari Shakti)
function selectFarmMode(mode) {
    appState.farmMode = mode;
    saveAppState();

    // Show login screen
    hideAllScreens();
    document.getElementById('loginScreen').classList.remove('hidden');
    updateUILanguage();

    // Ensure dropdowns are populated
    if (typeof populateSoilTypes === 'function') populateSoilTypes();
    if (typeof populateWaterSources === 'function') populateWaterSources();
}

// Submit login form
function submitLogin(event) {
    event.preventDefault();

    // Validate all fields are filled
    const form = document.getElementById('farmerForm');
    const formData = new FormData(form);
    let allFilled = true;

    formData.forEach((value, key) => {
        if (!value || value.trim() === '') {
            allFilled = false;
        }
    });

    if (!allFilled) {
        alert(currentLanguage === 'en' ? 'Please fill all fields!' :
              currentLanguage === 'hi' ? 'कृपया सभी फ़ील्ड भरें!' :
              currentLanguage === 'kn' ? 'ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ!' :
              'Please fill all fields!');
        return false;
    }

    // Collect farmer data
    appState.farmerData = {
        name: document.getElementById('farmerName').value,
        village: document.getElementById('farmerVillage').value,
        state: document.getElementById('farmerState').value,
        landSize: document.getElementById('farmerLandSize').value,
        soilType: document.getElementById('farmerSoilType').value,
        crop: document.getElementById('farmerCrop').value,
        waterSource: document.getElementById('farmerWaterSource').value
    };

    saveAppState();

    // Show dashboard
    showDashboard();

    return false;
}

// Show dashboard
function showDashboard() {
    hideAllScreens();
    document.getElementById('dashboardScreen').classList.remove('hidden');

    // Update farmer name
    document.getElementById('farmerNameDisplay').textContent = appState.farmerData.name;

    // Update mode badge
    const modeBadge = document.getElementById('modeBadge');
    if (appState.farmMode === 'nari-shakti') {
        modeBadge.textContent = currentLanguage === 'en' ? 'Nari Shakti' :
                               currentLanguage === 'hi' ? 'नारी शक्ति' :
                               currentLanguage === 'kn' ? 'ನಾರಿ ಶಕ್ತಿ' :
                               'Nari Shakti';
        modeBadge.className = 'mode-badge nari-shakti';

        // Show women-only features
        document.querySelectorAll('.women-only').forEach(el => {
            el.classList.remove('hidden');
        });
    } else {
        modeBadge.textContent = currentLanguage === 'en' ? 'Krishi Mitra' :
                               currentLanguage === 'hi' ? 'कृषि मित्र' :
                               currentLanguage === 'kn' ? 'ಕೃಷಿ ಮಿತ್ರ' :
                               'Krishi Mitra';
        modeBadge.className = 'mode-badge krishi-mitra';
    }

    updateUILanguage();
}

// Open feature page
function openFeature(featureId) {
    // Save current feature
    localStorage.setItem('currentFeature', featureId);

    // Open features page
    window.location.href = 'features.html?feature=' + featureId;
}

// Logout
function logout() {
    if (confirm(currentLanguage === 'en' ? 'Are you sure you want to logout?' :
               currentLanguage === 'hi' ? 'क्या आप लॉगआउट करना चाहते हैं?' :
               currentLanguage === 'kn' ? 'ನೀವು ಲಾಗ್ಔಟ್ ಮಾಡಲು ಖಚಿತವಾಗಿ ಬಯಸುವಿರಾ?' :
               'Are you sure you want to logout?')) {
        localStorage.clear();
        location.reload();
    }
}

// Hide all screens
function hideAllScreens() {
    const screens = [
        'welcomeScreen',
        'voiceScreen',
        'languageScreen',
        'modeScreen',
        'loginScreen',
        'dashboardScreen'
    ];

    screens.forEach(screenId => {
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('hidden');
        }
    });
}

// Save app state to localStorage
function saveAppState() {
    localStorage.setItem('appState', JSON.stringify(appState));
}

// Load app state from localStorage
function loadAppState() {
    const saved = localStorage.getItem('appState');
    if (saved) {
        appState = JSON.parse(saved);

        // Restore language
        if (appState.language) {
            currentLanguage = appState.language;
            localStorage.setItem('appLanguage', appState.language);
        }

        // If user was logged in, show dashboard
        if (appState.farmerData && appState.farmerData.name) {
            showDashboard();
        }
    }
}

// Initialize app
window.addEventListener('DOMContentLoaded', () => {
    loadAppState();
    updateUILanguage();

    // Add notification support
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }

    // Start simulating IoT notifications (for demo)
    startNotificationSimulation();
});

// Notification simulation for demo
function startNotificationSimulation() {
    // Check if user is logged in
    if (!appState.farmerData || !appState.farmerData.name) {
        return;
    }

    // Simulate notifications every 2 minutes (for demo purposes)
    setInterval(() => {
        if (Notification.permission === 'granted') {
            const notifications = [
                {
                    title: 'Irrigation Alert',
                    body: 'Soil moisture is low (28%). Irrigation recommended.',
                    icon: '/images/notification-icon.png'
                },
                {
                    title: 'Weather Update',
                    body: 'Heavy rain expected in 2 days. Plan accordingly.',
                    icon: '/images/notification-icon.png'
                },
                {
                    title: 'Market Price Alert',
                    body: 'Tomato prices increased by 12%. Good time to sell!',
                    icon: '/images/notification-icon.png'
                },
                {
                    title: 'Fertilizer Reminder',
                    body: 'Apply NPK fertilizer today for best results.',
                    icon: '/images/notification-icon.png'
                }
            ];

            const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];

            new Notification(randomNotification.title, {
                body: randomNotification.body,
                icon: randomNotification.icon || '/favicon.ico'
            });
        }
    }, 120000); // Every 2 minutes
}

// Helper function to show notifications
function showNotification(title, body) {
    if (Notification.permission === 'granted') {
        new Notification(title, {
            body: body,
            icon: '/favicon.ico'
        });
    }
}

// Service worker registration for notifications (optional)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {
        // Service worker registration failed, continue without it
    });
}
