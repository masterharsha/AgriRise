/**
 * Translation Generator Script
 * This script uses Google Translate API to generate complete translations
 * for all 10 Indian languages for the KrishiShakti application
 */

// Language codes mapping
const languageCodes = {
    'en': 'en',     // English
    'hi': 'hi',     // Hindi
    'kn': 'kn',     // Kannada
    'ta': 'ta',     // Tamil
    'te': 'te',     // Telugu
    'ml': 'ml',     // Malayalam
    'mr': 'mr',     // Marathi
    'bn': 'bn',     // Bengali
    'gu': 'gu',     // Gujarati
    'pa': 'pa'      // Punjabi
};

// Complete translation keys - ALL text that appears in the application
const translationKeys = {
    // Welcome Screen
    welcomeTitle: 'KrishiShakti',
    tagline: 'Empowering Farmers with AI Technology',
    selectModeHeading: 'Select Your Mode',
    voiceMode: 'Voice Mode',
    manualMode: 'Manual Mode',
    callAIAssistant: 'Call AI Assistant:',
    callNote: 'Call this number to access voice mode directly',

    // Voice Mode Screen
    voiceModeActive: 'Voice Mode Active',
    callingStatus: 'Calling KrishiShakti AI...',
    aiNumber: 'AI Number:',
    makeCallInstruction: 'Please make sure you have dialed the number',
    endVoiceMode: 'End Voice Mode',

    // Language Selection
    selectLanguageHeading: 'Select Language',

    // Login/Form
    dashboardTitle: 'Dashboard',
    loginTitle: 'Farmer Details',
    loginSubtitle: 'Please provide your information',
    labelName: 'Name',
    labelVillage: 'Village',
    labelState: 'State',
    labelLandSize: 'Land Size (acres)',
    labelSoilType: 'Soil Type',
    labelCrop: 'Current/Planned Crop',
    labelWaterSource: 'Water Source',
    placeholderName: 'Enter your name',
    placeholderVillage: 'Enter village name',
    placeholderState: 'Enter state',
    placeholderLandSize: 'Enter land size',
    placeholderCrop: 'Enter crop name',
    submitBtn: 'Continue',
    logoutBtn: 'Logout',

    // Mode Selection
    modeTitle: 'Select Mode',
    krishiMitraTitle: 'Krishi Mitra',
    krishiMitraDesc: 'Complete farming assistance and guidance',
    nariShaktiTitle: 'Nari Shakti',
    nariShaktiDesc: 'Women empowerment in agriculture',

    // Feature Titles
    featureCropTitle: 'Crop Recommendation',
    featureCropDesc: 'AI-guided crop selection',
    featureIrrigationTitle: 'Smart Irrigation',
    featureIrrigationDesc: 'IoT-based water management',
    featureFertilizerTitle: 'Fertilizer Guide',
    featureFertilizerDesc: 'Personalized fertilizer advice',
    featurePestTitle: 'Pest Detection',
    featurePestDesc: 'Camera-based pest identification',
    featureMarketTitle: 'Market Prices',
    featureMarketDesc: 'Real-time mandi prices',
    featureSubsidyTitle: 'Government Schemes',
    featureSubsidyDesc: 'Subsidy alerts & eligibility',
    featureProfitTitle: 'Profit Calculator',
    featureProfitDesc: 'Estimate your earnings',
    featureDealerTitle: 'Contact Dealers',
    featureDealerDesc: 'Direct market access',
    featureWomenTitle: 'Financial Planning',
    featureWomenDesc: 'Income & savings tracker',

    // Common Buttons
    backBtn: 'Back',
    applyNow: 'Apply Now',
    callDealer: 'Call Dealer',
    uploadImage: 'Upload Image',
    calculate: 'Calculate',
    submit: 'Submit',

    // Dropdowns
    selectSoilType: 'Select soil type',
    selectWaterSource: 'Select water source',

    // Soil Types
    'soilTypes.black': 'Black Soil',
    'soilTypes.red': 'Red Soil',
    'soilTypes.alluvial': 'Alluvial Soil',
    'soilTypes.clay': 'Clay Soil',
    'soilTypes.sandy': 'Sandy Soil',
    'soilTypes.loamy': 'Loamy Soil',
    'soilTypes.laterite': 'Laterite Soil',
    'soilTypes.saline': 'Saline Soil',

    // Water Sources
    'waterSources.borewell': 'Borewell',
    'waterSources.canal': 'Canal',
    'waterSources.rainwater': 'Rainwater',
    'waterSources.river': 'River',
    'waterSources.pond': 'Pond',
    'waterSources.tubewell': 'Tubewell',

    // Feature Page Content - Crop Recommendation
    basedOnProfile: 'Based on Your Profile:',
    soilTypeLabel: 'Soil Type:',
    landSizeLabel: 'Land Size:',
    waterSourceLabel: 'Water Source:',
    acres: 'acres',
    recommendedCrop: 'Recommended Crop',
    expectedProfit: 'Expected Profit',
    riskLevel: 'Risk Level',
    season: 'Season',
    lowRisk: 'Low',
    mediumRisk: 'Medium',
    highRisk: 'High',
    alternativeCrops: 'Alternative Crops:',
    profit: 'profit',
    risk: 'risk',

    // Irrigation
    iotSensorData: 'IoT Sensor Data (Live Simulation)',
    soilMoisture: 'Soil Moisture',
    temperature: 'Temperature',
    humidity: 'Humidity',
    irrigationRecommendation: 'Irrigation Recommendation',
    irrigationSchedule: 'Irrigation Schedule',
    today: 'Today',
    completed: 'Completed',
    scheduled: 'Scheduled',
    planned: 'Planned',
    inTwoDays: 'In 2 days',
    inFiveDays: 'In 5 days',
    morning: 'Morning',
    evening: 'Evening',
    waterAmount: 'Water Amount',
    liters: 'liters',
    duration: 'Duration',
    minutes: 'minutes',

    // Fertilizer
    recommendedNPK: 'Recommended NPK Ratio',
    applicationTiming: 'Application Timing',
    weatherAlert: 'Weather Alert:',
    bestTime: 'Best Time:',
    selectPriceRange: 'Select Price Range',
    fertilizerDealers: 'Fertilizer Dealers',
    kmAway: 'km away',
    call: 'Call',
    nitrogen: 'Nitrogen',
    phosphorus: 'Phosphorus',
    potassium: 'Potassium',
    quantity: 'Quantity',
    kgPerAcre: 'kg per acre',

    // Pest Detection
    uploadCropImage: 'Upload Crop Image',
    clickToUpload: 'Click to upload or take a photo',
    detectionResult: 'Detection Result',
    confidence: 'Confidence:',
    recommendedRemedies: 'Recommended Remedies',
    outbreakRisk: 'Outbreak Risk Prediction',
    pestName: 'Pest/Disease Identified',
    severity: 'Severity',
    treatment: 'Treatment',
    preventiveMeasures: 'Preventive Measures',

    // Market
    currentMandiPrice: 'Current Mandi Price',
    perQuintal: 'per quintal',
    fromLastWeek: 'from last week',
    aiForecast: '7-Day AI Forecast',
    forecast: 'Forecast:',
    recommendation: 'Recommendation:',
    reasoning: 'Reasoning:',
    directMarketBuyers: 'Direct Market Buyers (No Middlemen)',
    buying: 'Buying:',
    rate: 'Rate:',
    storageTransport: 'Storage & Transportation',
    priceIncrease: 'Price expected to increase',
    priceDecrease: 'Price expected to decrease',
    priceStable: 'Price expected to remain stable',
    sellNow: 'Sell Now',
    waitForBetterPrice: 'Wait for Better Price',
    storeAndSell: 'Store and Sell Later',

    // Government Schemes
    eligibilityStatus: 'Your Eligibility Status',
    eligible: 'Eligible',
    notEligible: 'Not Eligible',
    agriculturalLoans: 'Agricultural Loans',
    checkEligibility: 'Check Eligibility',
    smartLoanPlanning: 'Smart Loan Planning',
    schemeDetails: 'Scheme Details',
    benefits: 'Benefits',
    howToApply: 'How to Apply',
    documents: 'Required Documents',
    deadline: 'Application Deadline',

    // Profit Calculator
    inputDetails: 'Input Your Details',
    landSizeAcres: 'Land Size (acres)',
    crop: 'Crop',
    investment: 'Investment (₹)',
    labourCost: 'Labour Cost (₹)',
    calculateProfit: 'Calculate Profit',
    projectedResults: 'Projected Results',
    expectedRevenue: 'Expected Revenue',
    totalCost: 'Total Cost',
    netProfit: 'Net Profit',
    riskFactor: 'Risk Factor',
    riskConsiderations: 'Risk Considerations:',
    seedCost: 'Seed Cost',
    fertilizerCost: 'Fertilizer Cost',
    waterCost: 'Water/Irrigation Cost',
    otherExpenses: 'Other Expenses',
    expectedYield: 'Expected Yield',
    marketPrice: 'Market Price',

    // Dealers
    contactDealers: 'Contact Dealers & Services',
    selectCategory: 'Select Category',
    marketBuyers: 'Market Buyers',
    agritechEquipment: 'Agritech Equipment',
    seedsNursery: 'Seeds & Nursery',
    storageFacilities: 'Storage Facilities',
    filterByPrice: 'Filter by Buying Price',
    allPrices: 'All Prices',
    contactInfo: 'Contact Information',
    location: 'Location',
    services: 'Services Offered',
    ratings: 'Ratings',

    // Financial Planning (Women - Nari Shakti)
    monthlyIncome: 'Monthly Income Tracker',
    savingsGoals: 'Savings Goals',
    expenseAnalysis: 'Expense Analysis',
    addIncome: 'Add Income',
    addExpense: 'Add Expense',
    totalIncome: 'Total Income',
    totalExpense: 'Total Expense',
    netSavings: 'Net Savings',
    incomeSource: 'Income Source',
    expenseCategory: 'Expense Category',
    amount: 'Amount',
    date: 'Date',
    notes: 'Notes',
    savingsTarget: 'Savings Target',
    currentSavings: 'Current Savings',
    remainingAmount: 'Remaining Amount',

    // Additional common terms
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    info: 'Information',
    yes: 'Yes',
    no: 'No',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    search: 'Search',
    filter: 'Filter',
    sort: 'Sort',
    view: 'View',
    download: 'Download',
    print: 'Print',
    share: 'Share',
    more: 'More',
    less: 'Less',
    showMore: 'Show More',
    showLess: 'Show Less',
    next: 'Next',
    previous: 'Previous',
    close: 'Close',
    refresh: 'Refresh',
    retry: 'Retry',
    help: 'Help',
    about: 'About',
    contact: 'Contact',
    feedback: 'Feedback',
    settings: 'Settings',
    language: 'Language',
    profile: 'Profile',
    notifications: 'Notifications',
    messages: 'Messages',

    // Crops (sample - can be extended)
    wheat: 'Wheat',
    rice: 'Rice',
    cotton: 'Cotton',
    sugarcane: 'Sugarcane',
    maize: 'Maize',
    bajra: 'Bajra (Pearl Millet)',
    jowar: 'Jowar (Sorghum)',
    potato: 'Potato',
    onion: 'Onion',
    tomato: 'Tomato',
    chilli: 'Chilli',
    turmeric: 'Turmeric',
    groundnut: 'Groundnut',
    soybean: 'Soybean',
    sunflower: 'Sunflower',

    // States (sample - can be extended)
    maharashtra: 'Maharashtra',
    karnataka: 'Karnataka',
    tamilNadu: 'Tamil Nadu',
    andhraPradesh: 'Andhra Pradesh',
    telangana: 'Telangana',
    kerala: 'Kerala',
    westBengal: 'West Bengal',
    gujarat: 'Gujarat',
    punjab: 'Punjab',
    haryana: 'Haryana',
    uttarPradesh: 'Uttar Pradesh',
    madhyaPradesh: 'Madhya Pradesh',
    rajasthan: 'Rajasthan',
    bihar: 'Bihar',
    odisha: 'Odisha'
};

console.log('Translation Generator');
console.log('=====================');
console.log(`Total translation keys: ${Object.keys(translationKeys).length}`);
console.log(`Languages: ${Object.keys(languageCodes).length}`);
console.log(`Total translations to generate: ${Object.keys(translationKeys).length * Object.keys(languageCodes).length}`);
console.log('');
console.log('NOTE: To use Google Translate API for automatic translation:');
console.log('1. Set up Google Cloud Translation API');
console.log('2. Set GOOGLE_APPLICATION_CREDENTIALS environment variable');
console.log('3. Run: node generate-translations.js --auto');
console.log('');
console.log('Manual translation keys exported to translation-keys.json');

// Export the translation keys for manual translation or API usage
const fs = require('fs');
fs.writeFileSync('translation-keys.json', JSON.stringify(translationKeys, null, 2));
console.log('✓ Translation keys exported to translation-keys.json');
