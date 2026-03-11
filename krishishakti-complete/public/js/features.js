// Features page JavaScript

// Go back to dashboard
function goBackToDashboard() {
    window.location.href = 'index.html';
}

// Load feature based on URL parameter
window.addEventListener('DOMContentLoaded', () => {
    // Apply translations first
    updateUILanguage();

    const urlParams = new URLSearchParams(window.location.search);
    const feature = urlParams.get('feature');

    if (feature) {
        // Hide all feature contents
        document.querySelectorAll('.feature-content').forEach(el => {
            el.classList.add('hidden');
        });

        // Show selected feature
        const featureElement = document.getElementById(feature);
        if (featureElement) {
            featureElement.classList.remove('hidden');
            document.getElementById('featureNavTitle').textContent = getFeatureTitle(feature);

            // Load feature-specific data
            loadFeatureData(feature);
        }
    }

    // Load app state
    const savedState = localStorage.getItem('appState');
    if (savedState) {
        const appState = JSON.parse(savedState);

        // Populate farmer data in features
        if (appState.farmerData) {
            populateFarmerData(appState.farmerData);
        }

        // Show women-only features if in Nari Shakti mode
        if (appState.farmMode === 'nari-shakti') {
            document.querySelectorAll('.women-only').forEach(el => {
                el.classList.remove('hidden');
            });
        }
    }

    // Start IoT simulation
    startIoTSimulation();
});

// Get feature title with translation support
function getFeatureTitle(featureId) {
    const t = translations[currentLanguage] || translations.en;
    const titles = {
        'crop-recommendation': t.featureCropTitle || 'Crop Recommendation',
        'irrigation': t.featureIrrigationTitle || 'Smart Irrigation',
        'fertilizer': t.featureFertilizerTitle || 'Fertilizer Guide',
        'pest-detection': t.featurePestTitle || 'Pest Detection',
        'market': t.featureMarketTitle || 'Market Prices',
        'subsidies': t.featureSubsidyTitle || 'Government Schemes',
        'profit-calculator': t.featureProfitTitle || 'Profit Calculator',
        'dealers': t.featureDealerTitle || 'Contact Dealers',
        'women-finance': t.featureWomenTitle || 'Financial Planning'
    };
    return titles[featureId] || 'Feature';
}

// Populate farmer data
function populateFarmerData(data) {
    // Crop recommendation
    const cropSoilType = document.getElementById('cropSoilType');
    if (cropSoilType) cropSoilType.textContent = data.soilType || 'N/A';

    const cropLandSize = document.getElementById('cropLandSize');
    if (cropLandSize) cropLandSize.textContent = data.landSize || 'N/A';

    const cropWaterSource = document.getElementById('cropWaterSource');
    if (cropWaterSource) cropWaterSource.textContent = data.waterSource || 'N/A';
}

// Load feature-specific data
function loadFeatureData(feature) {
    switch (feature) {
        case 'irrigation':
            startIoTSimulation();
            break;
        case 'market':
            loadMarketPrices();
            break;
        case 'profit-calculator':
            setupProfitCalculator();
            break;
        case 'dealers':
            showDealerCategory('market');
            break;
    }
}

// IoT Simulation
let iotInterval;
function startIoTSimulation() {
    let soilMoisture = 65;
    let temperature = 28;
    let humidity = 72;

    iotInterval = setInterval(() => {
        // Simulate sensor value changes
        soilMoisture += (Math.random() - 0.5) * 5;
        temperature += (Math.random() - 0.5) * 2;
        humidity += (Math.random() - 0.5) * 3;

        // Keep values in realistic ranges
        soilMoisture = Math.max(20, Math.min(90, soilMoisture));
        temperature = Math.max(20, Math.min(40, temperature));
        humidity = Math.max(40, Math.min(95, humidity));

        // Update display
        const moistureEl = document.getElementById('soilMoisture');
        if (moistureEl) moistureEl.textContent = Math.round(soilMoisture) + '%';

        const tempEl = document.getElementById('temperature');
        if (tempEl) tempEl.textContent = Math.round(temperature) + '°C';

        const humidityEl = document.getElementById('humidity');
        if (humidityEl) humidityEl.textContent = Math.round(humidity) + '%';

        // Update irrigation alert
        const irrigationMessage = document.getElementById('irrigationMessage');
        if (irrigationMessage) {
            if (soilMoisture < 30) {
                irrigationMessage.textContent = `⚠️ Irrigation recommended immediately. Current moisture is ${Math.round(soilMoisture)}%.`;
                irrigationMessage.style.color = '#e53e3e';
            } else if (soilMoisture < 50) {
                irrigationMessage.textContent = `Soil moisture is moderate (${Math.round(soilMoisture)}%). Plan irrigation in 1-2 days.`;
                irrigationMessage.style.color = '#f6ad55';
            } else {
                irrigationMessage.textContent = `Soil moisture is optimal (${Math.round(soilMoisture)}%). Next irrigation in 2-3 days.`;
                irrigationMessage.style.color = '#48bb78';
            }
        }
    }, 3000); // Update every 3 seconds
}

// Filter fertilizers by price
function filterFertilizers(priceRange) {
    // Highlight selected button
    document.querySelectorAll('.price-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter logic would go here
    console.log('Filtering fertilizers by price:', priceRange);
}

// Filter storage by price
function filterStorage(priceRange) {
    document.querySelectorAll('.price-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    console.log('Filtering storage by price:', priceRange);
}

// Analyze pest image
function analyzePestImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('pestImagePreview');
            const previewImg = document.getElementById('previewImg');
            previewImg.src = e.target.result;
            preview.classList.remove('hidden');

            // Simulate AI analysis
            setTimeout(() => {
                document.getElementById('pestResult').classList.remove('hidden');
                document.getElementById('pestName').textContent = 'Leaf Blight Detected';
                document.getElementById('pestConfidence').textContent = 'Confidence: ' + Math.round(Math.random() * 20 + 75) + '%';
            }, 2000);
        };
        reader.readAsDataURL(file);
    }
}

// Load market prices
function loadMarketPrices() {
    // Simulate market price chart
    // This would be implemented with a charting library like Chart.js
    console.log('Loading market prices');
}

// Calculate profit
function calculateProfit(event) {
    event.preventDefault();

    const landSize = parseFloat(document.getElementById('calcLandSize').value);
    const crop = document.getElementById('calcCrop').value;
    const investment = parseFloat(document.getElementById('calcInvestment').value);
    const labour = parseFloat(document.getElementById('calcLabour').value);

    // Simple calculation (in real app, this would use ML models)
    const yieldPerAcre = {
        'tomatoes': 12000, // kg per acre
        'onions': 10000,
        'wheat': 3000,
        'rice': 4000,
        'cotton': 1500
    };

    const pricePerKg = {
        'tomatoes': 18,
        'onions': 15,
        'wheat': 25,
        'rice': 30,
        'cotton': 60
    };

    const totalYield = (yieldPerAcre[crop] || 10000) * landSize;
    const revenue = totalYield * (pricePerKg[crop] || 20);
    const totalCost = investment + labour;
    const profit = revenue - totalCost;
    const riskFactor = Math.round(Math.random() * 20 + 10);

    // Display results
    document.getElementById('resultRevenue').textContent = '₹' + revenue.toLocaleString('en-IN');
    document.getElementById('resultCost').textContent = '₹' + totalCost.toLocaleString('en-IN');
    document.getElementById('resultProfit').textContent = '₹' + profit.toLocaleString('en-IN');
    document.getElementById('resultRisk').textContent = riskFactor + '%';

    document.getElementById('profitResults').classList.remove('hidden');

    return false;
}

// Setup profit calculator
function setupProfitCalculator() {
    const form = document.getElementById('profitForm');
    if (form) {
        form.addEventListener('submit', calculateProfit);
    }
}

// Apply for scheme
function applyScheme(schemeId) {
    alert('Redirecting to scheme application portal for: ' + schemeId);
}

// Apply for loan
function applyLoan(loanType) {
    alert('Checking eligibility for: ' + loanType);
}

// Apply for insurance
function applyInsurance() {
    alert('Getting insurance quote...');
}

// Show dealer category
function showDealerCategory(category) {
    // Hide all categories
    document.querySelectorAll('.dealer-category-content').forEach(el => {
        el.classList.add('hidden');
    });

    // Show selected category
    const categoryElement = document.getElementById('dealer-' + category);
    if (categoryElement) {
        categoryElement.classList.remove('hidden');
    }

    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Filter dealers by price
function filterDealersByPrice(category, priceRange) {
    document.querySelectorAll('.price-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    console.log(`Filtering ${category} dealers by price: ${priceRange}`);
    // Filtering logic would go here
}

// Filter agritech by type
function filterAgritech(type) {
    document.querySelectorAll('.price-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    console.log('Filtering agritech by type:', type);
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (iotInterval) {
        clearInterval(iotInterval);
    }
});
