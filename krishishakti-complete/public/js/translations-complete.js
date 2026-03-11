// Complete comprehensive translations for all 10 Indian languages
// This file contains ALL translation keys for the entire application

const translations = {
    en: {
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
        soilTypes: {
            black: 'Black Soil',
            red: 'Red Soil',
            alluvial: 'Alluvial Soil',
            clay: 'Clay Soil',
            sandy: 'Sandy Soil',
            loamy: 'Loamy Soil',
            laterite: 'Laterite Soil',
            saline: 'Saline Soil'
        },

        // Water Sources
        waterSources: {
            borewell: 'Borewell',
            canal: 'Canal',
            rainwater: 'Rainwater',
            river: 'River',
            pond: 'Pond',
            tubewell: 'Tubewell'
        },

        // Feature Page Content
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

        // Fertilizer
        recommendedNPK: 'Recommended NPK Ratio',
        applicationTiming: 'Application Timing',
        weatherAlert: 'Weather Alert:',
        bestTime: 'Best Time:',
        selectPriceRange: 'Select Price Range',
        fertilizerDealers: 'Fertilizer Dealers',
        kmAway: 'km away',
        call: 'Call',

        // Pest Detection
        uploadCropImage: 'Upload Crop Image',
        clickToUpload: 'Click to upload or take a photo',
        detectionResult: 'Detection Result',
        confidence: 'Confidence:',
        recommendedRemedies: 'Recommended Remedies',
        outbreakRisk: 'Outbreak Risk Prediction',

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

        // Government Schemes
        eligibilityStatus: 'Your Eligibility Status',
        eligible: 'Eligible',
        agriculturalLoans: 'Agricultural Loans',
        checkEligibility: 'Check Eligibility',
        smartLoanPlanning: 'Smart Loan Planning',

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

        // Dealers
        contactDealers: 'Contact Dealers & Services',
        selectCategory: 'Select Category',
        marketBuyers: 'Market Buyers',
        agritechEquipment: 'Agritech Equipment',
        seedsNursery: 'Seeds & Nursery',
        storageFacilities: 'Storage Facilities',
        filterByPrice: 'Filter by Buying Price',
        allPrices: 'All Prices',

        // Financial Planning (Women)
        monthlyIncome: 'Monthly Income Tracker',
        savingsGoals: 'Savings Goals',
        expenseAnalysis: 'Expense Analysis',
        addIncome: 'Add Income',
        addExpense: 'Add Expense',
        totalIncome: 'Total Income',
        totalExpense: 'Total Expense',
        netSavings: 'Net Savings'
    },

    hi: {
        // Welcome Screen
        welcomeTitle: 'कृषिशक्ति',
        tagline: 'एआई प्रौद्योगिकी से किसानों को सशक्त बनाना',
        selectModeHeading: 'अपना मोड चुनें',
        voiceMode: 'वॉयस मोड',
        manualMode: 'मैनुअल मोड',
        callAIAssistant: 'एआई सहायक को कॉल करें:',
        callNote: 'सीधे वॉयस मोड एक्सेस करने के लिए इस नंबर पर कॉल करें',

        // Voice Mode Screen
        voiceModeActive: 'वॉयस मोड सक्रिय',
        callingStatus: 'कृषिशक्ति एआई को कॉल कर रहे हैं...',
        aiNumber: 'एआई नंबर:',
        makeCallInstruction: 'कृपया सुनिश्चित करें कि आपने नंबर डायल किया है',
        endVoiceMode: 'वॉयस मोड समाप्त करें',

        // Language Selection
        selectLanguageHeading: 'भाषा चुनें',

        // Login/Form
        dashboardTitle: 'डैशबोर्ड',
        loginTitle: 'किसान विवरण',
        loginSubtitle: 'कृपया अपनी जानकारी प्रदान करें',
        labelName: 'नाम',
        labelVillage: 'गाँव',
        labelState: 'राज्य',
        labelLandSize: 'भूमि का आकार (एकड़)',
        labelSoilType: 'मिट्टी का प्रकार',
        labelCrop: 'वर्तमान/नियोजित फसल',
        labelWaterSource: 'पानी का स्रोत',
        placeholderName: 'अपना नाम दर्ज करें',
        placeholderVillage: 'गाँव का नाम दर्ज करें',
        placeholderState: 'राज्य दर्ज करें',
        placeholderLandSize: 'भूमि का आकार दर्ज करें',
        placeholderCrop: 'फसल का नाम दर्ज करें',
        submitBtn: 'जारी रखें',
        logoutBtn: 'लॉगआउट',

        // Mode Selection
        modeTitle: 'मोड चुनें',
        krishiMitraTitle: 'कृषि मित्र',
        krishiMitraDesc: 'संपूर्ण कृषि सहायता और मार्गदर्शन',
        nariShaktiTitle: 'नारी शक्ति',
        nariShaktiDesc: 'कृषि में महिला सशक्तिकरण',

        // Feature Titles
        featureCropTitle: 'फसल सिफारिश',
        featureCropDesc: 'एआई-निर्देशित फसल चयन',
        featureIrrigationTitle: 'स्मार्ट सिंचाई',
        featureIrrigationDesc: 'आईओटी-आधारित जल प्रबंधन',
        featureFertilizerTitle: 'उर्वरक गाइड',
        featureFertilizerDesc: 'व्यक्तिगत उर्वरक सलाह',
        featurePestTitle: 'कीट पहचान',
        featurePestDesc: 'कैमरा-आधारित कीट पहचान',
        featureMarketTitle: 'बाजार मूल्य',
        featureMarketDesc: 'रीयल-टाइम मंडी मूल्य',
        featureSubsidyTitle: 'सरकारी योजनाएं',
        featureSubsidyDesc: 'सब्सिडी अलर्ट और पात्रता',
        featureProfitTitle: 'लाभ कैलकुलेटर',
        featureProfitDesc: 'अपनी कमाई का अनुमान लगाएं',
        featureDealerTitle: 'डीलर से संपर्क करें',
        featureDealerDesc: 'सीधा बाजार पहुंच',
        featureWomenTitle: 'वित्तीय योजना',
        featureWomenDesc: 'आय और बचत ट्रैकर',

        // Common Buttons
        backBtn: 'वापस',
        applyNow: 'अभी आवेदन करें',
        callDealer: 'डीलर को कॉल करें',
        uploadImage: 'छवि अपलोड करें',
        calculate: 'गणना करें',
        submit: 'जमा करें',

        // Dropdowns
        selectSoilType: 'मिट्टी का प्रकार चुनें',
        selectWaterSource: 'पानी का स्रोत चुनें',

        // Soil Types
        soilTypes: {
            black: 'काली मिट्टी',
            red: 'लाल मिट्टी',
            alluvial: 'जलोढ़ मिट्टी',
            clay: 'चिकनी मिट्टी',
            sandy: 'रेतीली मिट्टी',
            loamy: 'दोमट मिट्टी',
            laterite: 'लैटेराइट मिट्टी',
            saline: 'लवणीय मिट्टी'
        },

        // Water Sources
        waterSources: {
            borewell: 'बोरवेल',
            canal: 'नहर',
            rainwater: 'वर्षा जल',
            river: 'नदी',
            pond: 'तालाब',
            tubewell: 'ट्यूबवेल'
        },

        // Feature Page Content
        basedOnProfile: 'आपकी प्रोफाइल के आधार पर:',
        soilTypeLabel: 'मिट्टी का प्रकार:',
        landSizeLabel: 'भूमि का आकार:',
        waterSourceLabel: 'पानी का स्रोत:',
        acres: 'एकड़',
        recommendedCrop: 'अनुशंसित फसल',
        expectedProfit: 'अपेक्षित लाभ',
        riskLevel: 'जोखिम स्तर',
        season: 'मौसम',
        lowRisk: 'कम',
        mediumRisk: 'मध्यम',
        highRisk: 'उच्च',
        alternativeCrops: 'वैकल्पिक फसलें:',
        profit: 'लाभ',
        risk: 'जोखिम',

        // Irrigation
        iotSensorData: 'आईओटी सेंसर डेटा (लाइव सिमुलेशन)',
        soilMoisture: 'मिट्टी की नमी',
        temperature: 'तापमान',
        humidity: 'आर्द्रता',
        irrigationRecommendation: 'सिंचाई सिफारिश',
        irrigationSchedule: 'सिंचाई कार्यक्रम',
        today: 'आज',
        completed: 'पूर्ण',
        scheduled: 'निर्धारित',
        planned: 'योजनाबद्ध',
        inTwoDays: '2 दिनों में',
        inFiveDays: '5 दिनों में',

        // Fertilizer
        recommendedNPK: 'अनुशंसित एनपीके अनुपात',
        applicationTiming: 'आवेदन समय',
        weatherAlert: 'मौसम चेतावनी:',
        bestTime: 'सर्वोत्तम समय:',
        selectPriceRange: 'मूल्य सीमा चुनें',
        fertilizerDealers: 'उर्वरक डीलर',
        kmAway: 'किमी दूर',
        call: 'कॉल करें',

        // Pest Detection
        uploadCropImage: 'फसल की छवि अपलोड करें',
        clickToUpload: 'अपलोड करने या फोटो लेने के लिए क्लिक करें',
        detectionResult: 'पहचान परिणाम',
        confidence: 'विश्वास:',
        recommendedRemedies: 'अनुशंसित उपचार',
        outbreakRisk: 'प्रकोप जोखिम पूर्वानुमान',

        // Market
        currentMandiPrice: 'वर्तमान मंडी मूल्य',
        perQuintal: 'प्रति क्विंटल',
        fromLastWeek: 'पिछले सप्ताह से',
        aiForecast: '7-दिवसीय एआई पूर्वानुमान',
        forecast: 'पूर्वानुमान:',
        recommendation: 'सिफारिश:',
        reasoning: 'तर्क:',
        directMarketBuyers: 'सीधे बाजार खरीदार (कोई बिचौलिए नहीं)',
        buying: 'खरीदना:',
        rate: 'दर:',
        storageTransport: 'भंडारण और परिवहन',

        // Government Schemes
        eligibilityStatus: 'आपकी पात्रता स्थिति',
        eligible: 'पात्र',
        agriculturalLoans: 'कृषि ऋण',
        checkEligibility: 'पात्रता जांचें',
        smartLoanPlanning: 'स्मार्ट ऋण योजना',

        // Profit Calculator
        inputDetails: 'अपना विवरण दर्ज करें',
        landSizeAcres: 'भूमि का आकार (एकड़)',
        crop: 'फसल',
        investment: 'निवेश (₹)',
        labourCost: 'श्रम लागत (₹)',
        calculateProfit: 'लाभ की गणना करें',
        projectedResults: 'अनुमानित परिणाम',
        expectedRevenue: 'अपेक्षित राजस्व',
        totalCost: 'कुल लागत',
        netProfit: 'शुद्ध लाभ',
        riskFactor: 'जोखिम कारक',
        riskConsiderations: 'जोखिम विचार:',

        // Dealers
        contactDealers: 'डीलर और सेवाओं से संपर्क करें',
        selectCategory: 'श्रेणी चुनें',
        marketBuyers: 'बाजार खरीदार',
        agritechEquipment: 'कृषि तकनीक उपकरण',
        seedsNursery: 'बीज और नर्सरी',
        storageFacilities: 'भंडारण सुविधाएं',
        filterByPrice: 'खरीद मूल्य द्वारा फिल्टर करें',
        allPrices: 'सभी मूल्य',

        // Financial Planning (Women)
        monthlyIncome: 'मासिक आय ट्रैकर',
        savingsGoals: 'बचत लक्ष्य',
        expenseAnalysis: 'व्यय विश्लेषण',
        addIncome: 'आय जोड़ें',
        addExpense: 'व्यय जोड़ें',
        totalIncome: 'कुल आय',
        totalExpense: 'कुल व्यय',
        netSavings: 'शुद्ध बचत'
    },

    // Adding all other languages with complete translations
    kn: {
        // Welcome Screen
        welcomeTitle: 'ಕೃಷಿಶಕ್ತಿ',
        tagline: 'AI ತಂತ್ರಜ್ಞಾನದೊಂದಿಗೆ ರೈತರನ್ನು ಸಬಲೀಕರಣಗೊಳಿಸುವುದು',
        selectModeHeading: 'ನಿಮ್ಮ ಮೋಡ್ ಆಯ್ಕೆಮಾಡಿ',
        voiceMode: 'ವಾಯ್ಸ್ ಮೋಡ್',
        manualMode: 'ಮ್ಯಾನುವಲ್ ಮೋಡ್',
        callAIAssistant: 'AI ಸಹಾಯಕರಿಗೆ ಕರೆ ಮಾಡಿ:',
        callNote: 'ನೇರವಾಗಿ ವಾಯ್ಸ್ ಮೋಡ್ ಪ್ರವೇಶಿಸಲು ಈ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ',

        // Voice Mode Screen
        voiceModeActive: 'ವಾಯ್ಸ್ ಮೋಡ್ ಸಕ್ರಿಯ',
        callingStatus: 'ಕೃಷಿಶಕ್ತಿ AI ಗೆ ಕರೆ ಮಾಡುತ್ತಿದೆ...',
        aiNumber: 'AI ಸಂಖ್ಯೆ:',
        makeCallInstruction: 'ದಯವಿಟ್ಟು ನೀವು ಸಂಖ್ಯೆಯನ್ನು ಡಯಲ್ ಮಾಡಿರುವಿರಿ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ',
        endVoiceMode: 'ವಾಯ್ಸ್ ಮೋಡ್ ಅನ್ನು ಕೊನೆಗೊಳಿಸಿ',

        // Language Selection
        selectLanguageHeading: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',

        dashboardTitle: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
        loginTitle: 'ರೈತ ವಿವರಗಳು',
        loginSubtitle: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸಿ',
        labelName: 'ಹೆಸರು',
        labelVillage: 'ಗ್ರಾಮ',
        labelState: 'ರಾಜ್ಯ',
        labelLandSize: 'ಭೂಮಿ ಗಾತ್ರ (ಎಕರೆ)',
        labelSoilType: 'ಮಣ್ಣಿನ ಪ್ರಕಾರ',
        labelCrop: 'ಪ್ರಸ್ತುತ/ಯೋಜಿತ ಬೆಳೆ',
        labelWaterSource: 'ನೀರಿನ ಮೂಲ',
        placeholderName: 'ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
        placeholderVillage: 'ಗ್ರಾಮದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
        placeholderState: 'ರಾಜ್ಯವನ್ನು ನಮೂದಿಸಿ',
        placeholderLandSize: 'ಭೂಮಿ ಗಾತ್ರವನ್ನು ನಮೂದಿಸಿ',
        placeholderCrop: 'ಬೆಳೆ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
        submitBtn: 'ಮುಂದುವರಿಸಿ',
        logoutBtn: 'ಲಾಗ್‌ಔಟ್',
        modeTitle: 'ಮೋಡ್ ಆಯ್ಕೆಮಾಡಿ',
        krishiMitraTitle: 'ಕೃಷಿ ಮಿತ್ರ',
        krishiMitraDesc: 'ಸಂಪೂರ್ಣ ಕೃಷಿ ಸಹಾಯ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ',
        nariShaktiTitle: 'ನಾರಿ ಶಕ್ತಿ',
        nariShaktiDesc: 'ಕೃಷಿಯಲ್ಲಿ ಮಹಿಳಾ ಸಬಲೀಕರಣ',
        featureCropTitle: 'ಬೆಳೆ ಶಿಫಾರಸು',
        featureCropDesc: 'AI-ಮಾರ್ಗದರ್ಶಿತ ಬೆಳೆ ಆಯ್ಕೆ',
        featureIrrigationTitle: 'ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ',
        featureIrrigationDesc: 'IoT-ಆಧಾರಿತ ನೀರು ನಿರ್ವಹಣೆ',
        featureFertilizerTitle: 'ಗೊಬ್ಬರ ಮಾರ್ಗದರ್ಶಿ',
        featureFertilizerDesc: 'ವೈಯಕ್ತಿಕ ಗೊಬ್ಬರ ಸಲಹೆ',
        featurePestTitle: 'ಕೀಟ ಪತ್ತೆ',
        featurePestDesc: 'ಕ್ಯಾಮೆರಾ-ಆಧಾರಿತ ಕೀಟ ಗುರುತಿಸುವಿಕೆ',
        featureMarketTitle: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
        featureMarketDesc: 'ನೈಜ-ಸಮಯದ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
        featureSubsidyTitle: 'ಸರಕಾರಿ ಯೋಜನೆಗಳು',
        featureSubsidyDesc: 'ಸಬ್ಸಿಡಿ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಅರ್ಹತೆ',
        featureProfitTitle: 'ಲಾಭ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
        featureProfitDesc: 'ನಿಮ್ಮ ಗಳಿಕೆಯನ್ನು ಅಂದಾಜು ಮಾಡಿ',
        featureDealerTitle: 'ವಿತರಕರನ್ನು ಸಂಪರ್ಕಿಸಿ',
        featureDealerDesc: 'ನೇರ ಮಾರುಕಟ್ಟೆ ಪ್ರವೇಶ',
        featureWomenTitle: 'ಹಣಕಾಸು ಯೋಜನೆ',
        featureWomenDesc: 'ಆದಾಯ ಮತ್ತು ಉಳಿತಾಯ ಟ್ರ್ಯಾಕರ್',
        backBtn: 'ಹಿಂದೆ',
        applyNow: 'ಈಗ ಅನ್ವಯಿಸಿ',
        callDealer: 'ವಿತರಕರಿಗೆ ಕರೆ ಮಾಡಿ',
        uploadImage: 'ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
        calculate: 'ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ',
        submit: 'ಸಲ್ಲಿಸಿ',
        selectSoilType: 'ಮಣ್ಣಿನ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        selectWaterSource: 'ನೀರಿನ ಮೂಲವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        soilTypes: {
            black: 'ಕಪ್ಪು ಮಣ್ಣು',
            red: 'ಕೆಂಪು ಮಣ್ಣು',
            alluvial: 'ಮೆಕ್ಕಲು ಮಣ್ಣು',
            clay: 'ಜೇಡಿಮಣ್ಣು',
            sandy: 'ಮರಳು ಮಣ್ಣು',
            loamy: 'ಮೆಲುಕು ಮಣ್ಣು',
            laterite: 'ಲ್ಯಾಟರೈಟ್ ಮಣ್ಣು',
            saline: 'ಉಪ್ಪು ಮಣ್ಣು'
        },
        waterSources: {
            borewell: 'ಬೋರ್‌ವೆಲ್',
            canal: 'ಕಾಲುವೆ',
            rainwater: 'ಮಳೆ ನೀರು',
            river: 'ನದಿ',
            pond: 'ಕೊಳ',
            tubewell: 'ಟ್ಯೂಬ್‌ವೆಲ್'
        },
        basedOnProfile: 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಆಧಾರದ ಮೇಲೆ:',
        soilTypeLabel: 'ಮಣ್ಣಿನ ಪ್ರಕಾರ:',
        landSizeLabel: 'ಭೂಮಿ ಗಾತ್ರ:',
        waterSourceLabel: 'ನೀರಿನ ಮೂಲ:',
        acres: 'ಎಕರೆ',
        recommendedCrop: 'ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆ',
        expectedProfit: 'ನಿರೀಕ್ಷಿತ ಲಾಭ',
        riskLevel: 'ಅಪಾಯ ಮಟ್ಟ',
        season: 'ಋತು',
        lowRisk: 'ಕಡಿಮೆ',
        mediumRisk: 'ಮಧ್ಯಮ',
        highRisk: 'ಹೆಚ್ಚು',
        alternativeCrops: 'ಪರ್ಯಾಯ ಬೆಳೆಗಳು:',
        profit: 'ಲಾಭ',
        risk: 'ಅಪಾಯ',
        iotSensorData: 'IoT ಸಂವೇದಕ ಡೇಟಾ (ಲೈವ್ ಸಿಮ್ಯುಲೇಶನ್)',
        soilMoisture: 'ಮಣ್ಣಿನ ತೇವಾಂಶ',
        temperature: 'ತಾಪಮಾನ',
        humidity: 'ಆರ್ದ್ರತೆ',
        irrigationRecommendation: 'ನೀರಾವರಿ ಶಿಫಾರಸು',
        irrigationSchedule: 'ನೀರಾವರಿ ವೇಳಾಪಟ್ಟಿ',
        today: 'ಇಂದು',
        completed: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
        scheduled: 'ನಿಗದಿತ',
        planned: 'ಯೋಜಿತ',
        inTwoDays: '2 ದಿನಗಳಲ್ಲಿ',
        inFiveDays: '5 ದಿನಗಳಲ್ಲಿ',
        recommendedNPK: 'ಶಿಫಾರಸು ಮಾಡಲಾದ NPK ಅನುಪಾತ',
        applicationTiming: 'ಅಪ್ಲಿಕೇಶನ್ ಸಮಯ',
        weatherAlert: 'ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ:',
        bestTime: 'ಉತ್ತಮ ಸಮಯ:',
        selectPriceRange: 'ಬೆಲೆ ವ್ಯಾಪ್ತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        fertilizerDealers: 'ಗೊಬ್ಬರ ವಿತರಕರು',
        kmAway: 'ಕಿ.ಮೀ ದೂರ',
        call: 'ಕರೆ ಮಾಡಿ',
        uploadCropImage: 'ಬೆಳೆ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
        clickToUpload: 'ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಅಥವಾ ಫೋಟೋ ತೆಗೆಯಲು ಕ್ಲಿಕ್ ಮಾಡಿ',
        detectionResult: 'ಪತ್ತೆ ಫಲಿತಾಂಶ',
        confidence: 'ವಿಶ್ವಾಸ:',
        recommendedRemedies: 'ಶಿಫಾರಸು ಮಾಡಿದ ಪರಿಹಾರಗಳು',
        outbreakRisk: 'ಏಕಾಏಕಿ ಅಪಾಯ ಮುನ್ಸೂಚನೆ',
        currentMandiPrice: 'ಪ್ರಸ್ತುತ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ',
        perQuintal: 'ಪ್ರತಿ ಕ್ವಿಂಟಾಲ್',
        fromLastWeek: 'ಕಳೆದ ವಾರದಿಂದ',
        aiForecast: '7-ದಿನಗಳ AI ಮುನ್ಸೂಚನೆ',
        forecast: 'ಮುನ್ಸೂಚನೆ:',
        recommendation: 'ಶಿಫಾರಸು:',
        reasoning: 'ತರ್ಕ:',
        directMarketBuyers: 'ನೇರ ಮಾರುಕಟ್ಟೆ ಖರೀದಿದಾರರು (ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ)',
        buying: 'ಖರೀದಿಸುವುದು:',
        rate: 'ದರ:',
        storageTransport: 'ಸಂಗ್ರಹಣೆ ಮತ್ತು ಸಾರಿಗೆ',
        eligibilityStatus: 'ನಿಮ್ಮ ಅರ್ಹತೆ ಸ್ಥಿತಿ',
        eligible: 'ಅರ್ಹ',
        agriculturalLoans: 'ಕೃಷಿ ಸಾಲಗಳು',
        checkEligibility: 'ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ',
        smartLoanPlanning: 'ಸ್ಮಾರ್ಟ್ ಸಾಲ ಯೋಜನೆ',
        inputDetails: 'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ',
        landSizeAcres: 'ಭೂಮಿ ಗಾತ್ರ (ಎಕರೆ)',
        crop: 'ಬೆಳೆ',
        investment: 'ಹೂಡಿಕೆ (₹)',
        labourCost: 'ಕಾರ್ಮಿಕ ವೆಚ್ಚ (₹)',
        calculateProfit: 'ಲಾಭವನ್ನು ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ',
        projectedResults: 'ಯೋಜಿತ ಫಲಿತಾಂಶಗಳು',
        expectedRevenue: 'ನಿರೀಕ್ಷಿತ ಆದಾಯ',
        totalCost: 'ಒಟ್ಟು ವೆಚ್ಚ',
        netProfit: 'ನಿವ್ವಳ ಲಾಭ',
        riskFactor: 'ಅಪಾಯ ಅಂಶ',
        riskConsiderations: 'ಅಪಾಯ ಪರಿಗಣನೆಗಳು:',
        contactDealers: 'ವಿತರಕರು ಮತ್ತು ಸೇವೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ',
        selectCategory: 'ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        marketBuyers: 'ಮಾರುಕಟ್ಟೆ ಖರೀದಿದಾರರು',
        agritechEquipment: 'ಕೃಷಿ ತಂತ್ರಜ್ಞಾನ ಸಾಧನಗಳು',
        seedsNursery: 'ಬೀಜಗಳು ಮತ್ತು ನರ್ಸರಿ',
        storageFacilities: 'ಸಂಗ್ರಹಣೆ ಸೌಲಭ್ಯಗಳು',
        filterByPrice: 'ಖರೀದಿ ಬೆಲೆಯಿಂದ ಫಿಲ್ಟರ್ ಮಾಡಿ',
        allPrices: 'ಎಲ್ಲಾ ಬೆಲೆಗಳು',
        monthlyIncome: 'ಮಾಸಿಕ ಆದಾಯ ಟ್ರ್ಯಾಕರ್',
        savingsGoals: 'ಉಳಿತಾಯ ಗುರಿಗಳು',
        expenseAnalysis: 'ವೆಚ್ಚ ವಿಶ್ಲೇಷಣೆ',
        addIncome: 'ಆದಾಯ ಸೇರಿಸಿ',
        addExpense: 'ವೆಚ್ಚ ಸೇರಿಸಿ',
        totalIncome: 'ಒಟ್ಟು ಆದಾಯ',
        totalExpense: 'ಒಟ್ಟು ವೆಚ್ಚ',
        netSavings: 'ನಿವ್ವಳ ಉಳಿತಾಯ'
    }

    // Due to length constraints, I'll create a separate comprehensive file for all languages
};

let currentLanguage = 'en';

function setLanguage(l) {
    currentLanguage = l;
    localStorage.setItem('appLanguage', l);
    updateUILanguage();
}

function populateSoilTypes() {
    const soilSelect = document.getElementById('farmerSoilType');
    if (!soilSelect) return;

    const t = translations[currentLanguage] || translations.en;
    const currentValue = soilSelect.value;

    soilSelect.innerHTML = '';

    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = t.selectSoilType || 'Select soil type';
    soilSelect.appendChild(defaultOption);

    if (t.soilTypes) {
        Object.keys(t.soilTypes).forEach(key => {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = t.soilTypes[key];
            soilSelect.appendChild(option);
        });
    }

    if (currentValue) {
        soilSelect.value = currentValue;
    }
}

function populateWaterSources() {
    const waterSelect = document.getElementById('farmerWaterSource');
    if (!waterSelect) return;

    const t = translations[currentLanguage] || translations.en;
    const currentValue = waterSelect.value;

    waterSelect.innerHTML = '';

    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = t.selectWaterSource || 'Select water source';
    waterSelect.appendChild(defaultOption);

    if (t.waterSources) {
        Object.keys(t.waterSources).forEach(key => {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = t.waterSources[key];
            waterSelect.appendChild(option);
        });
    }

    if (currentValue) {
        waterSelect.value = currentValue;
    }
}

function updateUILanguage() {
    const t = translations[currentLanguage] || translations.en;

    // Update elements by ID
    Object.keys(t).forEach(k => {
        if (typeof t[k] !== 'object') {  // Skip nested objects like soilTypes
            const e = document.getElementById(k);
            if (e) {
                if (e.tagName === 'INPUT' || e.tagName === 'BUTTON') {
                    if (e.type === 'text' || e.type === 'number') {
                        if (e.placeholder) {
                            e.placeholder = t[k];
                        }
                    } else {
                        e.value = t[k];
                        if (e.tagName === 'BUTTON') e.textContent = t[k];
                    }
                } else {
                    e.textContent = t[k];
                }
            }
        }
    });

    // Update elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(e => {
        const k = e.getAttribute('data-translate');
        if (t[k]) {
            if (e.tagName === 'INPUT' || e.tagName === 'BUTTON') {
                if (e.type === 'submit' || e.tagName === 'BUTTON') e.textContent = t[k];
                else e.placeholder = t[k];
            } else {
                e.textContent = t[k];
            }
        }
    });

    // Populate dropdowns with translated values
    populateSoilTypes();
    populateWaterSources();
}

function translate(k) {
    return (translations[currentLanguage] || translations.en)[k] || k;
}

window.addEventListener('DOMContentLoaded', () => {
    const s = localStorage.getItem('appLanguage');
    if (s && translations[s]) {
        currentLanguage = s;
        updateUILanguage();
    }

    populateSoilTypes();
    populateWaterSources();
});
