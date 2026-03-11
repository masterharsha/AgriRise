// Features page translation helper
// This script translates all text content on the features page

// Translation map for features page
const featureTextTranslations = {
    en: {
        // Crop Recommendation
        'Based on Your Profile:': 'Based on Your Profile:',
        'Soil Type:': 'Soil Type:',
        'Land Size:': 'Land Size:',
        'Water Source:': 'Water Source:',
        'acres': 'acres',
        '🌟 Recommended Crop': '🌟 Recommended Crop',
        'Expected Profit': 'Expected Profit',
        'Risk Level': 'Risk Level',
        'Season': 'Season',
        'Low': 'Low',
        'Medium': 'Medium',
        'High': 'High',
        'Alternative Crops:': 'Alternative Crops:',
        'profit': 'profit',
        'risk': 'risk',

        // Irrigation
        'IoT Sensor Data (Live Simulation)': 'IoT Sensor Data (Live Simulation)',
        'Soil Moisture': 'Soil Moisture',
        'Temperature': 'Temperature',
        'Humidity': 'Humidity',
        'Irrigation Recommendation': 'Irrigation Recommendation',
        'Irrigation Schedule': 'Irrigation Schedule',
        'Today': 'Today',
        'Completed': 'Completed',
        'Scheduled': 'Scheduled',
        'Planned': 'Planned',
        'In 2 days': 'In 2 days',
        'In 5 days': 'In 5 days',

        // Fertilizer
        'Recommended NPK Ratio': 'Recommended NPK Ratio',
        'Application Timing': 'Application Timing',
        'Weather Alert:': 'Weather Alert:',
        'Best Time:': 'Best Time:',
        'Select Price Range': 'Select Price Range',
        'Fertilizer Dealers': 'Fertilizer Dealers',
        'km away': 'km away',
        'Call': 'Call',

        // Pest Detection
        'Upload Crop Image': 'Upload Crop Image',
        'Click to upload or take a photo': 'Click to upload or take a photo',
        'Detection Result': 'Detection Result',
        'Confidence:': 'Confidence:',
        'Recommended Remedies': 'Recommended Remedies',
        'Outbreak Risk Prediction': 'Outbreak Risk Prediction',

        // Market
        'Current Mandi Price': 'Current Mandi Price',
        'per quintal': 'per quintal',
        'from last week': 'from last week',
        '7-Day AI Forecast': '7-Day AI Forecast',
        'Forecast:': 'Forecast:',
        'Recommendation:': 'Recommendation:',
        'Reasoning:': 'Reasoning:',
        'Direct Market Buyers (No Middlemen)': 'Direct Market Buyers (No Middlemen)',
        'Buying:': 'Buying:',
        'Rate:': 'Rate:',
        'Storage & Transportation': 'Storage & Transportation',

        // Government Schemes
        'Your Eligibility Status': 'Your Eligibility Status',
        'Eligible': 'Eligible',
        'Apply Now': 'Apply Now',
        'Agricultural Loans': 'Agricultural Loans',
        'Check Eligibility': 'Check Eligibility',
        'Smart Loan Planning': 'Smart Loan Planning',

        // Profit Calculator
        'Input Your Details': 'Input Your Details',
        'Land Size (acres)': 'Land Size (acres)',
        'Crop': 'Crop',
        'Investment (₹)': 'Investment (₹)',
        'Labour Cost (₹)': 'Labour Cost (₹)',
        'Calculate Profit': 'Calculate Profit',
        'Projected Results': 'Projected Results',
        'Expected Revenue': 'Expected Revenue',
        'Total Cost': 'Total Cost',
        'Net Profit': 'Net Profit',
        'Risk Factor': 'Risk Factor',
        'Risk Considerations:': 'Risk Considerations:',

        // Dealers
        'Contact Dealers & Services': 'Contact Dealers & Services',
        'Select Category': 'Select Category',
        'Market Buyers': 'Market Buyers',
        'Fertilizer Dealers': 'Fertilizer Dealers',
        'Agritech Equipment': 'Agritech Equipment',
        'Seeds & Nursery': 'Seeds & Nursery',
        'Storage Facilities': 'Storage Facilities',
        'Filter by Buying Price': 'Filter by Buying Price',
        'All Prices': 'All Prices',

        // Women Finance
        'Financial Planning Dashboard': 'Financial Planning Dashboard',
        'Monthly Income': 'Monthly Income',
        'Monthly Expenses': 'Monthly Expenses',
        'Savings': 'Savings',
        'Income Tracker': 'Income Tracker',
        'Household Expense Planner': 'Household Expense Planner',
        'Smart Savings Suggestions': 'Smart Savings Suggestions',
        'Self-Help Group (SHG) Benefits': 'Self-Help Group (SHG) Benefits',
        'Join Local SHG': 'Join Local SHG',
        'Join SHG': 'Join SHG',
        'Climate Protection & Insurance': 'Climate Protection & Insurance',
    },
    hi: {
        // Crop Recommendation
        'Based on Your Profile:': 'आपकी प्रोफाइल के आधार पर:',
        'Soil Type:': 'मिट्टी का प्रकार:',
        'Land Size:': 'भूमि का आकार:',
        'Water Source:': 'पानी का स्रोत:',
        'acres': 'एकड़',
        '🌟 Recommended Crop': '🌟 अनुशंसित फसल',
        'Expected Profit': 'अपेक्षित लाभ',
        'Risk Level': 'जोखिम स्तर',
        'Season': 'सीजन',
        'Low': 'कम',
        'Medium': 'मध्यम',
        'High': 'उच्च',
        'Alternative Crops:': 'वैकल्पिक फसलें:',
        'profit': 'लाभ',
        'risk': 'जोखिम',

        // Irrigation
        'IoT Sensor Data (Live Simulation)': 'IoT सेंसर डेटा (लाइव सिमुलेशन)',
        'Soil Moisture': 'मिट्टी की नमी',
        'Temperature': 'तापमान',
        'Humidity': 'आर्द्रता',
        'Irrigation Recommendation': 'सिंचाई सिफारिश',
        'Irrigation Schedule': 'सिंचाई अनुसूची',
        'Today': 'आज',
        'Completed': 'पूर्ण',
        'Scheduled': 'अनुसूचित',
        'Planned': 'योजनाबद्ध',
        'In 2 days': '2 दिनों में',
        'In 5 days': '5 दिनों में',

        // Fertilizer
        'Recommended NPK Ratio': 'अनुशंसित NPK अनुपात',
        'Application Timing': 'आवेदन समय',
        'Weather Alert:': 'मौसम चेतावनी:',
        'Best Time:': 'सर्वोत्तम समय:',
        'Select Price Range': 'मूल्य सीमा चुनें',
        'Fertilizer Dealers': 'उर्वरक डीलर',
        'km away': 'किमी दूर',
        'Call': 'कॉल करें',

        // Pest Detection
        'Upload Crop Image': 'फसल की छवि अपलोड करें',
        'Click to upload or take a photo': 'अपलोड करने या फ़ोटो लेने के लिए क्लिक करें',
        'Detection Result': 'पहचान परिणाम',
        'Confidence:': 'विश्वास:',
        'Recommended Remedies': 'अनुशंसित उपचार',
        'Outbreak Risk Prediction': 'प्रकोप जोखिम पूर्वानुमान',

        // Market
        'Current Mandi Price': 'वर्तमान मंडी मूल्य',
        'per quintal': 'प्रति क्विंटल',
        'from last week': 'पिछले सप्ताह से',
        '7-Day AI Forecast': '7-दिन AI पूर्वानुमान',
        'Forecast:': 'पूर्वानुमान:',
        'Recommendation:': 'सिफारिश:',
        'Reasoning:': 'तर्क:',
        'Direct Market Buyers (No Middlemen)': 'सीधे बाजार खरीदार (बिना बिचौलिए)',
        'Buying:': 'खरीद:',
        'Rate:': 'दर:',
        'Storage & Transportation': 'भंडारण और परिवहन',

        // Government Schemes
        'Your Eligibility Status': 'आपकी पात्रता स्थिति',
        'Eligible': 'पात्र',
        'Apply Now': 'अभी आवेदन करें',
        'Agricultural Loans': 'कृषि ऋण',
        'Check Eligibility': 'पात्रता जांचें',
        'Smart Loan Planning': 'स्मार्ट ऋण योजना',

        // Profit Calculator
        'Input Your Details': 'अपना विवरण दर्ज करें',
        'Land Size (acres)': 'भूमि का आकार (एकड़)',
        'Crop': 'फसल',
        'Investment (₹)': 'निवेश (₹)',
        'Labour Cost (₹)': 'श्रम लागत (₹)',
        'Calculate Profit': 'लाभ की गणना करें',
        'Projected Results': 'अनुमानित परिणाम',
        'Expected Revenue': 'अपेक्षित राजस्व',
        'Total Cost': 'कुल लागत',
        'Net Profit': 'शुद्ध लाभ',
        'Risk Factor': 'जोखिम कारक',
        'Risk Considerations:': 'जोखिम विचार:',

        // Dealers
        'Contact Dealers & Services': 'डीलर और सेवाओं से संपर्क करें',
        'Select Category': 'श्रेणी चुनें',
        'Market Buyers': 'बाजार खरीदार',
        'Fertilizer Dealers': 'उर्वरक डीलर',
        'Agritech Equipment': 'कृषि प्रौद्योगिकी उपकरण',
        'Seeds & Nursery': 'बीज और नर्सरी',
        'Storage Facilities': 'भंडारण सुविधाएं',
        'Filter by Buying Price': 'खरीद मूल्य के अनुसार फ़िल्टर करें',
        'All Prices': 'सभी कीमतें',

        // Women Finance
        'Financial Planning Dashboard': 'वित्तीय योजना डैशबोर्ड',
        'Monthly Income': 'मासिक आय',
        'Monthly Expenses': 'मासिक खर्च',
        'Savings': 'बचत',
        'Income Tracker': 'आय ट्रैकर',
        'Household Expense Planner': 'घरेलू खर्च योजनाकार',
        'Smart Savings Suggestions': 'स्मार्ट बचत सुझाव',
        'Self-Help Group (SHG) Benefits': 'स्वयं सहायता समूह (SHG) लाभ',
        'Join Local SHG': 'स्थानीय SHG में शामिल हों',
        'Join SHG': 'SHG में शामिल हों',
        'Climate Protection & Insurance': 'जलवायु सुरक्षा और बीमा',
    }
    // Add more languages as needed...
};

// Function to translate page content
function translateFeaturePage() {
    const lang = localStorage.getItem('appLanguage') || 'en';
    const t = featureTextTranslations[lang] || featureTextTranslations.en;

    // Translate all h2, h3, h4, p, span, div, button, label elements
    const elements = document.querySelectorAll('h2, h3, h4, p, span, button, label, .metric-label, .result-label, .sensor-label');

    elements.forEach(el => {
        const text = el.textContent.trim();
        if (t[text]) {
            el.textContent = t[text];
        }
    });

    // Also update the feature title in nav
    if (typeof getFeatureTitle === 'function' && typeof updateUILanguage === 'function') {
        updateUILanguage();
    }
}

// Apply translations when DOM is loaded
document.addEventListener('DOMContentLoaded', translateFeaturePage);
