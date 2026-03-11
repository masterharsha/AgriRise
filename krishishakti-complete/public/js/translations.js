// Complete Language translations for all 10 Indian languages
const translations = {
    en: {
        dashboardTitle: 'Dashboard', loginTitle: 'Farmer Details', loginSubtitle: 'Please provide your information',
        labelName: 'Name', labelVillage: 'Village', labelState: 'State', labelLandSize: 'Land Size (acres)',
        labelSoilType: 'Soil Type', labelCrop: 'Current/Planned Crop', labelWaterSource: 'Water Source',
        submitBtn: 'Continue', modeTitle: 'Select Mode', krishiMitraTitle: 'Krishi Mitra',
        krishiMitraDesc: 'Complete farming assistance and guidance', nariShaktiTitle: 'Nari Shakti',
        nariShaktiDesc: 'Women empowerment in agriculture', featureCropTitle: 'Crop Recommendation',
        featureCropDesc: 'AI-guided crop selection', featureIrrigationTitle: 'Smart Irrigation',
        featureIrrigationDesc: 'IoT-based water management', featureFertilizerTitle: 'Fertilizer Guide',
        featureFertilizerDesc: 'Personalized fertilizer advice', featurePestTitle: 'Pest Detection',
        featurePestDesc: 'Camera-based pest identification', featureMarketTitle: 'Market Prices',
        featureMarketDesc: 'Real-time mandi prices', featureSubsidyTitle: 'Government Schemes',
        featureSubsidyDesc: 'Subsidy alerts & eligibility', featureProfitTitle: 'Profit Calculator',
        featureProfitDesc: 'Estimate your earnings', featureDealerTitle: 'Contact Dealers',
        featureDealerDesc: 'Direct market access', featureWomenTitle: 'Financial Planning',
        featureWomenDesc: 'Income & savings tracker', backBtn: 'Back', applyNow: 'Apply Now',
        callDealer: 'Call Dealer', uploadImage: 'Upload Image', calculate: 'Calculate', submit: 'Submit',
        selectSoilType: 'Select soil type', selectWaterSource: 'Select water source',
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
        waterSources: {
            borewell: 'Borewell',
            canal: 'Canal',
            rainwater: 'Rainwater',
            river: 'River',
            pond: 'Pond',
            tubewell: 'Tubewell'
        }
    },
    hi: {
        dashboardTitle: 'डैशबोर्ड', loginTitle: 'किसान विवरण', loginSubtitle: 'कृपया अपनी जानकारी प्रदान करें',
        labelName: 'नाम', labelVillage: 'गाँव', labelState: 'राज्य', labelLandSize: 'भूमि का आकार (एकड़)',
        labelSoilType: 'मिट्टी का प्रकार', labelCrop: 'वर्तमान/नियोजित फसल', labelWaterSource: 'पानी का स्रोत',
        submitBtn: 'जारी रखें', modeTitle: 'मोड चुनें', krishiMitraTitle: 'कृषि मित्र',
        krishiMitraDesc: 'संपूर्ण कृषि सहायता और मार्गदर्शन', nariShaktiTitle: 'नारी शक्ति',
        nariShaktiDesc: 'कृषि में महिला सशक्तिकरण', featureCropTitle: 'फसल सिफारिश',
        featureCropDesc: 'एआई-निर्देशित फसल चयन', featureIrrigationTitle: 'स्मार्ट सिंचाई',
        featureIrrigationDesc: 'आईओटी-आधारित जल प्रबंधन', featureFertilizerTitle: 'उर्वरक गाइड',
        featureFertilizerDesc: 'व्यक्तिगत उर्वरक सलाह', featurePestTitle: 'कीट पहचान',
        featurePestDesc: 'कैमरा-आधारित कीट पहचान', featureMarketTitle: 'बाजार मूल्य',
        featureMarketDesc: 'रीयल-टाइम मंडी मूल्य', featureSubsidyTitle: 'सरकारी योजनाएं',
        featureSubsidyDesc: 'सब्सिडी अलर्ट और पात्रता', featureProfitTitle: 'लाभ कैलकुलेटर',
        featureProfitDesc: 'अपनी कमाई का अनुमान लगाएं', featureDealerTitle: 'डीलर से संपर्क करें',
        featureDealerDesc: 'सीधा बाजार पहुंच', featureWomenTitle: 'वित्तीय योजना',
        featureWomenDesc: 'आय और बचत ट्रैकर', backBtn: 'वापस', applyNow: 'अभी आवेदन करें',
        callDealer: 'डीलर को कॉल करें', uploadImage: 'छवि अपलोड करें', calculate: 'गणना करें', submit: 'जमा करें',
        selectSoilType: 'मिट्टी का प्रकार चुनें', selectWaterSource: 'पानी का स्रोत चुनें',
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
        waterSources: {
            borewell: 'बोरवेल',
            canal: 'नहर',
            rainwater: 'वर्षा जल',
            river: 'नदी',
            pond: 'तालाब',
            tubewell: 'ट्यूबवेल'
        }
    },
    kn: {
        dashboardTitle: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', loginTitle: 'ರೈತ ವಿವರಗಳು', loginSubtitle: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸಿ',
        labelName: 'ಹೆಸರು', labelVillage: 'ಗ್ರಾಮ', labelState: 'ರಾಜ್ಯ', labelLandSize: 'ಭೂಮಿ ಗಾತ್ರ (ಎಕರೆ)',
        labelSoilType: 'ಮಣ್ಣಿನ ಪ್ರಕಾರ', labelCrop: 'ಪ್ರಸ್ತುತ/ಯೋಜಿತ ಬೆಳೆ', labelWaterSource: 'ನೀರಿನ ಮೂಲ',
        submitBtn: 'ಮುಂದುವರಿಸಿ', modeTitle: 'ಮೋಡ್ ಆಯ್ಕೆಮಾಡಿ', krishiMitraTitle: 'ಕೃಷಿ ಮಿತ್ರ',
        krishiMitraDesc: 'ಸಂಪೂರ್ಣ ಕೃಷಿ ಸಹಾಯ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ', nariShaktiTitle: 'ನಾರಿ ಶಕ್ತಿ',
        nariShaktiDesc: 'ಕೃಷಿಯಲ್ಲಿ ಮಹಿಳಾ ಸಬಲೀಕರಣ', featureCropTitle: 'ಬೆಳೆ ಶಿಫಾರಸು',
        featureCropDesc: 'AI-ಮಾರ್ಗದರ್ಶಿತ ಬೆಳೆ ಆಯ್ಕೆ', featureIrrigationTitle: 'ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ',
        featureIrrigationDesc: 'IoT-ಆಧಾರಿತ ನೀರು ನಿರ್ವಹಣೆ', featureFertilizerTitle: 'ಗೊಬ್ಬರ ಮಾರ್ಗದರ್ಶಿ',
        featureFertilizerDesc: 'ವೈಯಕ್ತಿಕ ಗೊಬ್ಬರ ಸಲಹೆ', featurePestTitle: 'ಕೀಟ ಪತ್ತೆ',
        featurePestDesc: 'ಕ್ಯಾಮೆರಾ-ಆಧಾರಿತ ಕೀಟ ಗುರುತಿಸುವಿಕೆ', featureMarketTitle: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
        featureMarketDesc: 'ನೈಜ-ಸಮಯದ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು', featureSubsidyTitle: 'ಸರಕಾರಿ ಯೋಜನೆಗಳು',
        featureSubsidyDesc: 'ಸಬ್ಸಿಡಿ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಅರ್ಹತೆ', featureProfitTitle: 'ಲಾಭ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
        featureProfitDesc: 'ನಿಮ್ಮ ಗಳಿಕೆಯನ್ನು ಅಂದಾಜು ಮಾಡಿ', featureDealerTitle: 'ವಿತರಕರನ್ನು ಸಂಪರ್ಕಿಸಿ',
        featureDealerDesc: 'ನೇರ ಮಾರುಕಟ್ಟೆ ಪ್ರವೇಶ', featureWomenTitle: 'ಹಣಕಾಸು ಯೋಜನೆ',
        featureWomenDesc: 'ಆದಾಯ ಮತ್ತು ಉಳಿತಾಯ ಟ್ರ್ಯಾಕರ್', backBtn: 'ಹಿಂದೆ', applyNow: 'ಈಗ ಅನ್ವಯಿಸಿ',
        callDealer: 'ವಿತರಕರಿಗೆ ಕರೆ ಮಾಡಿ', uploadImage: 'ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ', calculate: 'ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ', submit: 'ಸಲ್ಲಿಸಿ',
        selectSoilType: 'ಮಣ್ಣಿನ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ', selectWaterSource: 'ನೀರಿನ ಮೂಲವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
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
        }
    },
    ta: {
        dashboardTitle: 'டாஷ்போர்டு', loginTitle: 'விவசாயி விவரங்கள்', loginSubtitle: 'தயவுசெய்து உங்கள் தகவலை வழங்கவும்',
        labelName: 'பெயர்', labelVillage: 'கிராமம்', labelState: 'மாநிலம்', labelLandSize: 'நில அளவு (ஏக்கர்)',
        labelSoilType: 'மண் வகை', labelCrop: 'தற்போதைய/திட்டமிட்ட பயிர்', labelWaterSource: 'நீர் ஆதாரம்',
        submitBtn: 'தொடரவும்', modeTitle: 'பயன்முறையைத் தேர்ந்தெடுக்கவும்', krishiMitraTitle: 'கிருஷி மித்ரா',
        krishiMitraDesc: 'முழுமையான விவசாய உதவி மற்றும் வழிகாட்டுதல்', nariShaktiTitle: 'நாரி சக்தி',
        nariShaktiDesc: 'விவசாயத்தில் பெண்கள் வலுவூட்டல்', featureCropTitle: 'பயிர் பரிந்துரை',
        featureCropDesc: 'AI-வழிகாட்டப்பட்ட பயிர் தேர்வு', featureIrrigationTitle: 'ஸ்மார்ட் நீர்ப்பாசனம்',
        featureIrrigationDesc: 'IoT-அடிப்படையிலான நீர் நிர்வாகம்', featureFertilizerTitle: 'உர வழிகாட்டி',
        featureFertilizerDesc: 'தனிப்பயனாக்கப்பட்ட உர ஆலோசனை', featurePestTitle: 'பூச்சி கண்டறிதல்',
        featurePestDesc: 'கேமரா அடிப்படையிலான பூச்சி அடையாளம்', featureMarketTitle: 'சந்தை விலைகள்',
        featureMarketDesc: 'நேரடி மண்டி விலைகள்', featureSubsidyTitle: 'அரசு திட்டங்கள்',
        featureSubsidyDesc: 'மானிய எச்சரிக்கைகள் மற்றும் தகுதி', featureProfitTitle: 'லாப கணக்கீடு',
        featureProfitDesc: 'உங்கள் வருமானத்தை மதிப்பிடுங்கள்', featureDealerTitle: 'வியாபாரிகளைத் தொடர்பு கொள்ளவும்',
        featureDealerDesc: 'நேரடி சந்தை அணுகல்', featureWomenTitle: 'நிதித் திட்டமிடல்',
        featureWomenDesc: 'வருமானம் மற்றும் சேமிப்பு டிராக்கர்', backBtn: 'பின்செல்', applyNow: 'இப்போது விண்ணப்பிக்கவும்',
        callDealer: 'வியாபாரியை அழைக்கவும்', uploadImage: 'படத்தைப் பதிவேற்றவும்', calculate: 'கணக்கிடுங்கள்', submit: 'சமர்ப்பிக்கவும்',
        selectSoilType: 'மண் வகையைத் தேர்ந்தெடுக்கவும்', selectWaterSource: 'நீர் ஆதாரத்தைத் தேர்ந்தெடுக்கவும்',
        soilTypes: {
            black: 'கருப்பு மண்',
            red: 'சிவப்பு மண்',
            alluvial: 'வண்டல் மண்',
            clay: 'களிமண்',
            sandy: 'மணல் மண்',
            loamy: 'கலவை மண்',
            laterite: 'லேட்டரைட் மண்',
            saline: 'உப்பு மண்'
        },
        waterSources: {
            borewell: 'துளைக்கிணறு',
            canal: 'கால்வாய்',
            rainwater: 'மழை நீர்',
            river: 'ஆறு',
            pond: 'குளம்',
            tubewell: 'குழாய் கிணறு'
        }
    },
    te: {
        dashboardTitle: 'డాష్‌బోర్డ్', loginTitle: 'రైతు వివరాలు', loginSubtitle: 'దయచేసి మీ సమాచారాన్ని అందించండి',
        labelName: 'పేరు', labelVillage: 'గ్రామం', labelState: 'రాష్ట్రం', labelLandSize: 'భూమి పరిమాణం (ఎకరాలు)',
        labelSoilType: 'నేల రకం', labelCrop: 'ప్రస్తుత/ప్రణాళిక పంట', labelWaterSource: 'నీటి మూలం',
        submitBtn: 'కొనసాగించు', modeTitle: 'మోడ్‌ను ఎంచుకోండి', krishiMitraTitle: 'కృషి మిత్ర',
        krishiMitraDesc: 'పూర్తి వ్యవసాయ సహాయం మరియు మార్గదర్శకత్వం', nariShaktiTitle: 'నారీ శక్తి',
        nariShaktiDesc: 'వ్యవసాయంలో మహిళా సాధికారత', featureCropTitle: 'పంట సిఫార్సు',
        featureCropDesc: 'AI-మార్గదర్శిత పంట ఎంపిక', featureIrrigationTitle: 'స్మార్ట్ నీటిపారుదల',
        featureIrrigationDesc: 'IoT-ఆధారిత నీటి నిర్వహణ', featureFertilizerTitle: 'ఎరువుల మార్గదర్శి',
        featureFertilizerDesc: 'వ్యక్తిగత ఎరువుల సలహా', featurePestTitle: 'చీడపురుగుల గుర్తింపు',
        featurePestDesc: 'కెమెరా-ఆధారిత చీడపురుగుల గుర్తింపు', featureMarketTitle: 'మార్కెట్ ధరలు',
        featureMarketDesc: 'రియల్-టైమ్ మార్కెట్ ధరలు', featureSubsidyTitle: 'ప్రభుత్వ పథకాలు',
        featureSubsidyDesc: 'సబ్సిడీ హెచ్చరికలు & అర్హత', featureProfitTitle: 'లాభం కాలిక్యులేటర్',
        featureProfitDesc: 'మీ ఆదాయాన్ని అంచనా వేయండి', featureDealerTitle: 'డీలర్లను సంప్రదించండి',
        featureDealerDesc: 'ప్రత్యక్ష మార్కెట్ యాక్సెస్', featureWomenTitle: 'ఆర్థిక ప్రణాళిక',
        featureWomenDesc: 'ఆదాయం & పొదుపు ట్రాకర్', backBtn: 'వెనక్కి', applyNow: 'ఇప్పుడే దరఖాస్తు చేయండి',
        callDealer: 'డీలర్‌కి కాల్ చేయండి', uploadImage: 'చిత్రాన్ని అప్‌లోడ్ చేయండి', calculate: 'లెక్కించండి', submit: 'సమర్పించండి',
        selectSoilType: 'నేల రకాన్ని ఎంచుకోండి', selectWaterSource: 'నీటి మూలాన్ని ఎంచుకోండి',
        soilTypes: {
            black: 'నల్ల నేల',
            red: 'ఎర్ర నేల',
            alluvial: 'ఒండ్రు నేల',
            clay: 'మట్టి నేల',
            sandy: 'ఇసుక నేల',
            loamy: 'మెత్తని నేల',
            laterite: 'లేటరైట్ నేల',
            saline: 'ఉప్పు నేల'
        },
        waterSources: {
            borewell: 'బోర్‌వెల్',
            canal: 'కాలువ',
            rainwater: 'వర్షపు నీరు',
            river: 'నది',
            pond: 'చెరువు',
            tubewell: 'ట్యూబ్‌వెల్'
        }
    },
    ml: {
        dashboardTitle: 'ഡാഷ്‌ബോർഡ്', loginTitle: 'കർഷക വിശദാംശങ്ങൾ', loginSubtitle: 'ദയവായി നിങ്ങളുടെ വിവരങ്ങൾ നൽകുക',
        labelName: 'പേര്', labelVillage: 'ഗ്രാമം', labelState: 'സംസ്ഥാനം', labelLandSize: 'ഭൂമി വലിപ്പം (ഏക്കർ)',
        labelSoilType: 'മണ്ണിന്റെ തരം', labelCrop: 'നിലവിലെ/ആസൂത്രിത വിള', labelWaterSource: 'ജല സ്രോതസ്സ്',
        submitBtn: 'തുടരുക', modeTitle: 'മോഡ് തിരഞ്ഞെടുക്കുക', krishiMitraTitle: 'കൃഷി മിത്ര',
        krishiMitraDesc: 'സമ്പൂർണ്ണ കാർഷിക സഹായവും മാർഗനിർദേശവും', nariShaktiTitle: 'നാരീ ശക്തി',
        nariShaktiDesc: 'കാർഷികമേഖലയിൽ സ്ത്രീ ശാക്തീകരണം', featureCropTitle: 'വിള ശുപാർശ',
        featureCropDesc: 'AI-മാർഗനിർദേശിത വിള തിരഞ്ഞെടുപ്പ്', featureIrrigationTitle: 'സ്‌മാർട്ട് ജലസേചനം',
        featureIrrigationDesc: 'IoT-അടിസ്ഥാന ജല മാനേജ്‌മെന്റ്', featureFertilizerTitle: 'വളം ഗൈഡ്',
        featureFertilizerDesc: 'വ്യക്തിഗത വള ഉപദേശം', featurePestTitle: 'കീട കണ്ടെത്തൽ',
        featurePestDesc: 'ക്യാമറ അടിസ്ഥാന കീട തിരിച്ചറിയൽ', featureMarketTitle: 'മാർക്കറ്റ് വിലകൾ',
        featureMarketDesc: 'തത്സമയ മാർക്കറ്റ് വിലകൾ', featureSubsidyTitle: 'സർക്കാർ പദ്ധതികൾ',
        featureSubsidyDesc: 'സബ്‌സിഡി അലേർട്ടുകളും യോഗ്യതയും', featureProfitTitle: 'ലാഭം കാൽക്കുലേറ്റർ',
        featureProfitDesc: 'നിങ്ങളുടെ വരുമാനം കണക്കാക്കുക', featureDealerTitle: 'ഡീലർമാരെ ബന്ധപ്പെടുക',
        featureDealerDesc: 'നേരിട്ടുള്ള വിപണി പ്രവേശനം', featureWomenTitle: 'സാമ്പത്തിക ആസൂത്രണം',
        featureWomenDesc: 'വരുമാനവും സമ്പാദ്യ ട്രാക്കറും', backBtn: 'തിരികെ', applyNow: 'ഇപ്പോൾ അപേക്ഷിക്കുക',
        callDealer: 'ഡീലറെ വിളിക്കുക', uploadImage: 'ചിത്രം അപ്‌ലോഡ് ചെയ്യുക', calculate: 'കണക്കാക്കുക', submit: 'സമർപ്പിക്കുക',
        selectSoilType: 'മണ്ണിന്റെ തരം തിരഞ്ഞെടുക്കുക', selectWaterSource: 'ജല സ്രോതസ്സ് തിരഞ്ഞെടുക്കുക',
        soilTypes: {
            black: 'കറുത്ത മണ്ണ്',
            red: 'ചുവന്ന മണ്ണ്',
            alluvial: 'അലൂവിയൽ മണ്ണ്',
            clay: 'കളിമണ്ണ്',
            sandy: 'മണൽ മണ്ണ്',
            loamy: 'ലോമി മണ്ണ്',
            laterite: 'ലാറ്ററൈറ്റ് മണ്ണ്',
            saline: 'ഉപ്പ് മണ്ണ്'
        },
        waterSources: {
            borewell: 'ബോർവെൽ',
            canal: 'കനാൽ',
            rainwater: 'മഴവെള്ളം',
            river: 'നദി',
            pond: 'കുളം',
            tubewell: 'ട്യൂബ്‌വെൽ'
        }
    },
    mr: {
        dashboardTitle: 'डॅशबोर्ड', loginTitle: 'शेतकरी तपशील', loginSubtitle: 'कृपया आपली माहिती प्रदान करा',
        labelName: 'नाव', labelVillage: 'गाव', labelState: 'राज्य', labelLandSize: 'जमीन आकार (एकर)',
        labelSoilType: 'मातीचा प्रकार', labelCrop: 'सध्याचे/नियोजित पीक', labelWaterSource: 'पाण्याचा स्रोत',
        submitBtn: 'सुरू ठेवा', modeTitle: 'मोड निवडा', krishiMitraTitle: 'कृषी मित्र',
        krishiMitraDesc: 'संपूर्ण शेती सहाय्य आणि मार्गदर्शन', nariShaktiTitle: 'नारी शक्ती',
        nariShaktiDesc: 'शेतीमध्ये महिला सबलीकरण', featureCropTitle: 'पीक शिफारस',
        featureCropDesc: 'AI-मार्गदर्शित पीक निवड', featureIrrigationTitle: 'स्मार्ट सिंचन',
        featureIrrigationDesc: 'IoT-आधारित पाणी व्यवस्थापन', featureFertilizerTitle: 'खत मार्गदर्शक',
        featureFertilizerDesc: 'वैयक्तिक खत सल्ला', featurePestTitle: 'कीटक शोध',
        featurePestDesc: 'कॅमेरा-आधारित कीटक ओळख', featureMarketTitle: 'बाजार किंमती',
        featureMarketDesc: 'रिअल-टाइम मंडी किंमती', featureSubsidyTitle: 'सरकारी योजना',
        featureSubsidyDesc: 'सबसिडी अलर्ट आणि पात्रता', featureProfitTitle: 'नफा कॅल्क्युलेटर',
        featureProfitDesc: 'आपली कमाई अंदाज करा', featureDealerTitle: 'डीलरशी संपर्क साधा',
        featureDealerDesc: 'थेट बाजार प्रवेश', featureWomenTitle: 'आर्थिक नियोजन',
        featureWomenDesc: 'उत्पन्न आणि बचत ट्रॅकर', backBtn: 'परत', applyNow: 'आता अर्ज करा',
        callDealer: 'डीलरला कॉल करा', uploadImage: 'चित्र अपलोड करा', calculate: 'गणना करा', submit: 'सबमिट करा',
        selectSoilType: 'मातीचा प्रकार निवडा', selectWaterSource: 'पाण्याचा स्रोत निवडा',
        soilTypes: {
            black: 'काळी माती',
            red: 'लाल माती',
            alluvial: 'गाळाची माती',
            clay: 'चिकणमाती',
            sandy: 'वाळूची माती',
            loamy: 'दोन माती',
            laterite: 'लॅटेराइट माती',
            saline: 'खारट माती'
        },
        waterSources: {
            borewell: 'बोअरवेल',
            canal: 'कालवा',
            rainwater: 'पावसाचे पाणी',
            river: 'नदी',
            pond: 'तलाव',
            tubewell: 'ट्यूबवेल'
        }
    },
    bn: {
        dashboardTitle: 'ড্যাশবোর্ড', loginTitle: 'কৃষক বিবরণ', loginSubtitle: 'অনুগ্রহ করে আপনার তথ্য প্রদান করুন',
        labelName: 'নাম', labelVillage: 'গ্রাম', labelState: 'রাজ্য', labelLandSize: 'জমির আকার (একর)',
        labelSoilType: 'মাটির ধরন', labelCrop: 'বর্তমান/পরিকল্পিত ফসল', labelWaterSource: 'জলের উৎস',
        submitBtn: 'চালিয়ে যান', modeTitle: 'মোড নির্বাচন করুন', krishiMitraTitle: 'কৃষি মিত্র',
        krishiMitraDesc: 'সম্পূর্ণ কৃষি সহায়তা এবং নির্দেশনা', nariShaktiTitle: 'নারী শক্তি',
        nariShaktiDesc: 'কৃষিতে নারী ক্ষমতায়ন', featureCropTitle: 'ফসল সুপারিশ',
        featureCropDesc: 'AI-নির্দেশিত ফসল নির্বাচন', featureIrrigationTitle: 'স্মার্ট সেচ',
        featureIrrigationDesc: 'IoT-ভিত্তিক জল ব্যবস্থাপনা', featureFertilizerTitle: 'সার গাইড',
        featureFertilizerDesc: 'ব্যক্তিগত সার পরামর্শ', featurePestTitle: 'কীটপতঙ্গ সনাক্তকরণ',
        featurePestDesc: 'ক্যামেরা-ভিত্তিক কীটপতঙ্গ সনাক্তকরণ', featureMarketTitle: 'বাজার মূল্য',
        featureMarketDesc: 'রিয়েল-টাইম বাজার মূল্য', featureSubsidyTitle: 'সরকারি প্রকল্প',
        featureSubsidyDesc: 'ভর্তুকি সতর্কতা এবং যোগ্যতা', featureProfitTitle: 'লাভ ক্যালকুলেটর',
        featureProfitDesc: 'আপনার আয় অনুমান করুন', featureDealerTitle: 'ডিলারদের সাথে যোগাযোগ করুন',
        featureDealerDesc: 'সরাসরি বাজার অ্যাক্সেস', featureWomenTitle: 'আর্থিক পরিকল্পনা',
        featureWomenDesc: 'আয় এবং সঞ্চয় ট্র্যাকার', backBtn: 'ফিরে যান', applyNow: 'এখনই আবেদন করুন',
        callDealer: 'ডিলারকে কল করুন', uploadImage: 'ছবি আপলোড করুন', calculate: 'গণনা করুন', submit: 'জমা দিন',
        selectSoilType: 'মাটির ধরন নির্বাচন করুন', selectWaterSource: 'জলের উৎস নির্বাচন করুন',
        soilTypes: {
            black: 'কালো মাটি',
            red: 'লাল মাটি',
            alluvial: 'পলিমাটি',
            clay: 'এঁটেল মাটি',
            sandy: 'বালি মাটি',
            loamy: 'দোআঁশ মাটি',
            laterite: 'ল্যাটেরাইট মাটি',
            saline: 'লবণাক্ত মাটি'
        },
        waterSources: {
            borewell: 'বোরওয়েল',
            canal: 'খাল',
            rainwater: 'বৃষ্টির জল',
            river: 'নদী',
            pond: 'পুকুর',
            tubewell: 'টিউবওয়েল'
        }
    },
    gu: {
        dashboardTitle: 'ડેશબોર્ડ', loginTitle: 'ખેડૂત વિગતો', loginSubtitle: 'કૃપા કરીને તમારી માહિતી પ્રદાન કરો',
        labelName: 'નામ', labelVillage: 'ગામ', labelState: 'રાજ્ય', labelLandSize: 'જમીનનું કદ (એકર)',
        labelSoilType: 'માટીનો પ્રકાર', labelCrop: 'વર્તમાન/આયોજિત પાક', labelWaterSource: 'પાણીનો સ્રોત',
        submitBtn: 'ચાલુ રાખો', modeTitle: 'મોડ પસંદ કરો', krishiMitraTitle: 'કૃષિ મિત્ર',
        krishiMitraDesc: 'સંપૂર્ણ ખેતી સહાય અને માર્ગદર્શન', nariShaktiTitle: 'નારી શક્તિ',
        nariShaktiDesc: 'કૃષિમાં મહિલા સશક્તિકરણ', featureCropTitle: 'પાક ભલામણ',
        featureCropDesc: 'AI-માર્ગદર્શિત પાક પસંદગી', featureIrrigationTitle: 'સ્માર્ટ સિંચાઈ',
        featureIrrigationDesc: 'IoT-આધારિત પાણી વ્યવસ્થાપન', featureFertilizerTitle: 'ખાતર માર્ગદર્શિકા',
        featureFertilizerDesc: 'વ્યક્તિગત ખાતર સલાહ', featurePestTitle: 'જંતુ શોધ',
        featurePestDesc: 'કેમેરા-આધારિત જંતુ ઓળખ', featureMarketTitle: 'બજાર ભાવ',
        featureMarketDesc: 'રિયલ-ટાઇમ બજાર ભાવ', featureSubsidyTitle: 'સરકારી યોજનાઓ',
        featureSubsidyDesc: 'સબસિડી ચેતવણીઓ અને પાત્રતા', featureProfitTitle: 'નફો કેલ્ક્યુલેટર',
        featureProfitDesc: 'તમારી કમાણીનો અંદાજ કરો', featureDealerTitle: 'ડીલરોનો સંપર્ક કરો',
        featureDealerDesc: 'સીધો બજાર પ્રવેશ', featureWomenTitle: 'નાણાકીય આયોજન',
        featureWomenDesc: 'આવક અને બચત ટ્રેકર', backBtn: 'પાછા', applyNow: 'હવે અરજી કરો',
        callDealer: 'ડીલરને કૉલ કરો', uploadImage: 'છબી અપલોડ કરો', calculate: 'ગણતરી કરો', submit: 'સબમિટ કરો',
        selectSoilType: 'માટીનો પ્રકાર પસંદ કરો', selectWaterSource: 'પાણીનો સ્રોત પસંદ કરો',
        soilTypes: {
            black: 'કાળી માટી',
            red: 'લાલ માટી',
            alluvial: 'કાંપની માટી',
            clay: 'ચીકણી માટી',
            sandy: 'રેતાળ માટી',
            loamy: 'રેતાળ માટી',
            laterite: 'લેટરાઇટ માટી',
            saline: 'ખારી માટી'
        },
        waterSources: {
            borewell: 'બોરવેલ',
            canal: 'નહેર',
            rainwater: 'વરસાદી પાણી',
            river: 'નદી',
            pond: 'તળાવ',
            tubewell: 'ટ્યુબવેલ'
        }
    },
    pa: {
        dashboardTitle: 'ਡੈਸ਼ਬੋਰਡ', loginTitle: 'ਕਿਸਾਨ ਵੇਰਵੇ', loginSubtitle: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀ ਜਾਣਕਾਰੀ ਪ੍ਰਦਾਨ ਕਰੋ',
        labelName: 'ਨਾਮ', labelVillage: 'ਪਿੰਡ', labelState: 'ਰਾਜ', labelLandSize: 'ਜ਼ਮੀਨ ਦਾ ਆਕਾਰ (ਏਕੜ)',
        labelSoilType: 'ਮਿੱਟੀ ਦੀ ਕਿਸਮ', labelCrop: 'ਮੌਜੂਦਾ/ਯੋਜਨਾਬੱਧ ਫਸਲ', labelWaterSource: 'ਪਾਣੀ ਦਾ ਸਰੋਤ',
        submitBtn: 'ਜਾਰੀ ਰੱਖੋ', modeTitle: 'ਮੋਡ ਚੁਣੋ', krishiMitraTitle: 'ਕ੍ਰਿਸ਼ੀ ਮਿੱਤਰ',
        krishiMitraDesc: 'ਸੰਪੂਰਨ ਖੇਤੀਬਾੜੀ ਸਹਾਇਤਾ ਅਤੇ ਮਾਰਗਦਰਸ਼ਨ', nariShaktiTitle: 'ਨਾਰੀ ਸ਼ਕਤੀ',
        nariShaktiDesc: 'ਖੇਤੀਬਾੜੀ ਵਿੱਚ ਔਰਤ ਸਸ਼ਕਤੀਕਰਨ', featureCropTitle: 'ਫਸਲ ਸਿਫਾਰਸ਼',
        featureCropDesc: 'AI-ਮਾਰਗਦਰਸ਼ਿਤ ਫਸਲ ਚੋਣ', featureIrrigationTitle: 'ਸਮਾਰਟ ਸਿੰਚਾਈ',
        featureIrrigationDesc: 'IoT-ਅਧਾਰਿਤ ਪਾਣੀ ਪ੍ਰਬੰਧਨ', featureFertilizerTitle: 'ਖਾਦ ਗਾਈਡ',
        featureFertilizerDesc: 'ਵਿਅਕਤੀਗਤ ਖਾਦ ਸਲਾਹ', featurePestTitle: 'ਕੀੜੇ ਖੋਜ',
        featurePestDesc: 'ਕੈਮਰਾ-ਅਧਾਰਿਤ ਕੀੜੇ ਪਛਾਣ', featureMarketTitle: 'ਮਾਰਕੀਟ ਕੀਮਤਾਂ',
        featureMarketDesc: 'ਰੀਅਲ-ਟਾਈਮ ਮੰਡੀ ਕੀਮਤਾਂ', featureSubsidyTitle: 'ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ',
        featureSubsidyDesc: 'ਸਬਸਿਡੀ ਚੇਤਾਵਨੀਆਂ ਅਤੇ ਯੋਗਤਾ', featureProfitTitle: 'ਲਾਭ ਕੈਲਕੁਲੇਟਰ',
        featureProfitDesc: 'ਆਪਣੀ ਕਮਾਈ ਦਾ ਅੰਦਾਜ਼ਾ ਲਗਾਓ', featureDealerTitle: 'ਡੀਲਰਾਂ ਨਾਲ ਸੰਪਰਕ ਕਰੋ',
        featureDealerDesc: 'ਸਿੱਧੀ ਮਾਰਕੀਟ ਪਹੁੰਚ', featureWomenTitle: 'ਵਿੱਤੀ ਯੋਜਨਾ',
        featureWomenDesc: 'ਆਮਦਨ ਅਤੇ ਬਚਤ ਟ੍ਰੈਕਰ', backBtn: 'ਵਾਪਸ', applyNow: 'ਹੁਣੇ ਅਰਜ਼ੀ ਦਿਓ',
        callDealer: 'ਡੀਲਰ ਨੂੰ ਕਾਲ ਕਰੋ', uploadImage: 'ਤਸਵੀਰ ਅੱਪਲੋਡ ਕਰੋ', calculate: 'ਗਣਨਾ ਕਰੋ', submit: 'ਜਮ੍ਹਾਂ ਕਰੋ',
        selectSoilType: 'ਮਿੱਟੀ ਦੀ ਕਿਸਮ ਚੁਣੋ', selectWaterSource: 'ਪਾਣੀ ਦਾ ਸਰੋਤ ਚੁਣੋ',
        soilTypes: {
            black: 'ਕਾਲੀ ਮਿੱਟੀ',
            red: 'ਲਾਲ ਮਿੱਟੀ',
            alluvial: 'ਮਿੱਟੀ ਮਿੱਟੀ',
            clay: 'ਚਿੱਕੜ ਮਿੱਟੀ',
            sandy: 'ਰੇਤਲੀ ਮਿੱਟੀ',
            loamy: 'ਲੋਮੀ ਮਿੱਟੀ',
            laterite: 'ਲੈਟਰਾਈਟ ਮਿੱਟੀ',
            saline: 'ਖਾਰੀ ਮਿੱਟੀ'
        },
        waterSources: {
            borewell: 'ਬੋਰਵੈੱਲ',
            canal: 'ਨਹਿਰ',
            rainwater: 'ਮੀਂਹ ਦਾ ਪਾਣੀ',
            river: 'ਨਦੀ',
            pond: 'ਤਲਾਬ',
            tubewell: 'ਟਿਊਬਵੈੱਲ'
        }
    }
};

let currentLanguage='en';

function setLanguage(l){
    currentLanguage=l;
    localStorage.setItem('appLanguage',l);
    updateUILanguage();
}

function populateSoilTypes() {
    const soilSelect = document.getElementById('farmerSoilType');
    if (!soilSelect) return;

    const t = translations[currentLanguage] || translations.en;
    const currentValue = soilSelect.value;

    // Clear existing options
    soilSelect.innerHTML = '';

    // Add default option
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = t.selectSoilType || 'Select soil type';
    soilSelect.appendChild(defaultOption);

    // Add soil type options
    if (t.soilTypes) {
        Object.keys(t.soilTypes).forEach(key => {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = t.soilTypes[key];
            soilSelect.appendChild(option);
        });
    }

    // Restore previous value if it exists
    if (currentValue) {
        soilSelect.value = currentValue;
    }
}

function populateWaterSources() {
    const waterSelect = document.getElementById('farmerWaterSource');
    if (!waterSelect) return;

    const t = translations[currentLanguage] || translations.en;
    const currentValue = waterSelect.value;

    // Clear existing options
    waterSelect.innerHTML = '';

    // Add default option
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = t.selectWaterSource || 'Select water source';
    waterSelect.appendChild(defaultOption);

    // Add water source options
    if (t.waterSources) {
        Object.keys(t.waterSources).forEach(key => {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = t.waterSources[key];
            waterSelect.appendChild(option);
        });
    }

    // Restore previous value if it exists
    if (currentValue) {
        waterSelect.value = currentValue;
    }
}

function updateUILanguage(){
    const t=translations[currentLanguage]||translations.en;
    Object.keys(t).forEach(k=>{
        const e=document.getElementById(k);
        if(e){
            if(e.tagName==='INPUT'||e.tagName==='BUTTON'){
                e.value=t[k];
                if(e.tagName==='BUTTON')e.textContent=t[k]
            }else e.textContent=t[k]
        }
    });
    document.querySelectorAll('[data-translate]').forEach(e=>{
        const k=e.getAttribute('data-translate');
        if(t[k]){
            if(e.tagName==='INPUT'||e.tagName==='BUTTON'){
                if(e.type==='submit'||e.tagName==='BUTTON')e.textContent=t[k];
                else e.placeholder=t[k]
            }else e.textContent=t[k]
        }
    });

    // Populate dropdowns with translated values
    populateSoilTypes();
    populateWaterSources();
}

function translate(k){return(translations[currentLanguage]||translations.en)[k]||k}

window.addEventListener('DOMContentLoaded',()=>{
    const s=localStorage.getItem('appLanguage');
    if(s&&translations[s]){
        currentLanguage=s;
        updateUILanguage();
    }

    // Initialize dropdowns on page load
    populateSoilTypes();
    populateWaterSources();
});
