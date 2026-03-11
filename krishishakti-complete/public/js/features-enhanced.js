// Enhanced Features JavaScript with API Integration

// Global state
let currentFarmerData = {};
let sensorUpdateInterval = null;
let chartInstances = {};

// Load farmer data on page load
document.addEventListener('DOMContentLoaded', async () => {
    const savedState = localStorage.getItem('appState');
    if (savedState) {
        const appState = JSON.parse(savedState);
        currentFarmerData = appState.farmerData || {};
    }

    const urlParams = new URLSearchParams(window.location.search);
    const feature = urlParams.get('feature');

    if (feature) {
        await loadFeatureEnhanced(feature);
    }
});

// Load feature with enhanced data
async function loadFeatureEnhanced(feature) {
    switch (feature) {
        case 'crop-recommendation':
            await loadCropRecommendation();
            break;
        case 'irrigation':
            await loadSmartIrrigation();
            break;
        case 'fertilizer':
            await loadFertilizerRecommendation();
            break;
        case 'pest-detection':
            setupPestDetection();
            break;
        case 'market':
            await loadMarketPrices();
            break;
    }
}

// ===== CROP RECOMMENDATION =====
async function loadCropRecommendation() {
    try {
        const response = await fetch('/api/crop-recommendation/recommend', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                soilType: currentFarmerData.soilType || 'Alluvial',
                landSize: currentFarmerData.landSize || 5,
                waterSource: currentFarmerData.waterSource || 'Borewell',
                location: currentFarmerData.village || 'Bangalore',
                crop: currentFarmerData.crop
            })
        });

        const data = await response.json();
        displayCropRecommendation(data);
    } catch (error) {
        console.error('Error loading crop recommendation:', error);
    }
}

function displayCropRecommendation(data) {
    const rec = data.recommended;

    // Update main recommendation
    document.querySelector('.crop-name').textContent = rec.crop;
    document.querySelector('.metric-value.profit').textContent = rec.profitPercentage + '%';
    document.querySelector('.metric-value.risk').textContent = rec.riskLevel;
    document.querySelectorAll('.metric-value')[2].textContent = rec.season;

    // Show weather info
    if (data.weather) {
        const weatherInfo = `🌡️ ${Math.round(data.weather.temperature)}°C | 💧 ${data.weather.humidity}% | ${data.weather.description}`;
        const weatherEl = document.createElement('div');
        weatherEl.className = 'weather-info';
        weatherEl.innerHTML = `<p><strong>Current Weather:</strong> ${weatherInfo}</p>`;
        document.querySelector('.recommendation-card').appendChild(weatherEl);
    }

    // Update alternatives
    const cropList = document.querySelector('.crop-list');
    if (cropList && data.alternatives) {
        cropList.innerHTML = data.alternatives.map(alt =>
            `<div class="crop-item">${alt.crop} - ${alt.profitPercentage}% profit, ${alt.riskLevel} risk</div>`
        ).join('');
    }
}

// ===== SOIL TO CROP FILTER =====
async function filterCropsBySoil(soilType) {
    try {
        const response = await fetch(`/api/crop-recommendation/crops-by-soil/${encodeURIComponent(soilType)}`);
        const data = await response.json();

        // Update crop dropdown
        const cropSelect = document.getElementById('cropSelect');
        if (cropSelect) {
            cropSelect.innerHTML = data.crops.map(crop =>
                `<option value="${crop}">${crop}</option>`
            ).join('');
        }

        return data.crops;
    } catch (error) {
        console.error('Error filtering crops:', error);
        return [];
    }
}

// ===== DIGITAL TWIN =====
async function loadDigitalTwin() {
    try {
        const response = await fetch('/api/digital-twin/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                crop: currentFarmerData.crop || 'Tomato',
                landSize: currentFarmerData.landSize || 5,
                soilType: currentFarmerData.soilType || 'Alluvial',
                waterSource: currentFarmerData.waterSource || 'Borewell'
            })
        });

        const data = await response.json();
        displayDigitalTwin(data);
    } catch (error) {
        console.error('Error loading digital twin:', error);
    }
}

function displayDigitalTwin(data) {
    const container = document.getElementById('digitalTwinContainer');
    if (!container) return;

    let html = `
        <div class="digital-twin-visualization">
            <h3>Farm Layout - ${data.totalArea} acres</h3>
            <div class="farm-grid">`;

    // Draw grid
    data.layout.forEach((row, i) => {
        row.forEach((cell, j) => {
            const colorClass = cell.type === 'main' ? 'main-crop' : 'secondary-crop';
            html += `<div class="grid-cell ${colorClass}" title="${cell.crop}"></div>`;
        });
    });

    html += `</div>
            <div class="crop-distribution">
                <div class="dist-item">
                    <span class="color-box main-crop-color"></span>
                    <span>${data.mainCrop.percentage}% ${data.mainCrop.name} (${data.mainCrop.area} acres)</span>
                </div>
                <div class="dist-item">
                    <span class="color-box secondary-crop-color"></span>
                    <span>${data.secondaryCrop.percentage}% ${data.secondaryCrop.name} (${data.secondaryCrop.area} acres)</span>
                </div>
            </div>
            <div class="irrigation-info">
                <h4>Irrigation: ${data.irrigation.source}</h4>
            </div>
            <div class="optimization-suggestions">
                <h4>💡 Profit Maximization Suggestions:</h4>
                <ul>`;

    data.suggestions.forEach(sug => {
        html += `<li><strong>${sug.title}:</strong> ${sug.description} (${sug.profitIncrease} profit increase)</li>`;
    });

    html += `</ul></div></div>`;
    container.innerHTML = html;
}

// ===== SMART IRRIGATION =====
let lastSensorUpdate = {};
async function loadSmartIrrigation() {
    try {
        // Get initial sensor data
        await updateSensorData();

        // Get irrigation schedule
        const scheduleResponse = await fetch('/api/irrigation/schedule', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                crop: currentFarmerData.crop || 'Tomato',
                soilType: currentFarmerData.soilType || 'Alluvial',
                landSize: currentFarmerData.landSize || 5
            })
        });

        const schedule = await scheduleResponse.json();
        displayIrrigationSchedule(schedule);

        // Set up periodic sensor updates (check every 5 minutes)
        if (sensorUpdateInterval) clearInterval(sensorUpdateInterval);
        sensorUpdateInterval = setInterval(checkSensorUpdates, 5 * 60 * 1000);

    } catch (error) {
        console.error('Error loading irrigation data:', error);
    }
}

async function updateSensorData() {
    try {
        const response = await fetch('/api/irrigation/sensors');
        const data = await response.json();

        // Update display
        const moistureEl = document.getElementById('soilMoisture');
        if (moistureEl) moistureEl.textContent = data.soilMoisture + '%';

        const tempEl = document.getElementById('temperature');
        if (tempEl) tempEl.textContent = data.temperature + '°C';

        const humidityEl = document.getElementById('humidity');
        if (humidityEl) humidityEl.textContent = data.humidity + '%';

        // Store last update times
        lastSensorUpdate = data.lastUpdated;

        // Get notification
        const notifResponse = await fetch('/api/irrigation/notification');
        const notification = await notifResponse.json();
        displayIrrigationNotification(notification);

    } catch (error) {
        console.error('Error updating sensor data:', error);
    }
}

async function checkSensorUpdates() {
    await updateSensorData();
}

function displayIrrigationNotification(notification) {
    const messageEl = document.getElementById('irrigationMessage');
    if (messageEl) {
        messageEl.textContent = notification.message;
        messageEl.className = 'irrigation-message ' + notification.level;
    }
}

function displayIrrigationSchedule(schedule) {
    const scheduleList = document.querySelector('.schedule-list');
    if (!scheduleList) return;

    scheduleList.innerHTML = schedule.schedule.map(day => {
        const statusIcon = day.status === 'urgent' ? '⚠️' :
            day.status === 'scheduled' ? '🔔' :
                day.status === 'completed' ? '✓' : '📅';

        const statusText = day.status === 'urgent' ? 'URGENT' :
            day.status === 'scheduled' ? `Scheduled ${day.time}` :
                day.status === 'completed' ? 'Completed' : 'Not Required';

        return `
            <div class="schedule-item ${day.status}">
                <span class="date">${day.day} (${day.date})</span>
                <span class="action">${statusIcon} ${statusText}</span>
                ${day.duration > 0 ? `<span class="duration">${day.duration} hours, ${day.amount}L</span>` : ''}
            </div>
        `;
    }).join('');
}

// ===== FERTILIZER RECOMMENDATION =====
async function loadFertilizerRecommendation() {
    try {
        const response = await fetch('/api/fertilizer/recommend', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                crop: currentFarmerData.crop || 'Rice',
                soilType: currentFarmerData.soilType || 'Alluvial',
                growthStage: 'basal',
                landSize: currentFarmerData.landSize || 5
            })
        });

        const data = await response.json();
        displayFertilizerRecommendation(data);
    } catch (error) {
        console.error('Error loading fertilizer recommendation:', error);
    }
}

function displayFertilizerRecommendation(data) {
    // Update NPK display
    const npkNumbers = document.querySelectorAll('.npk-number');
    if (npkNumbers.length >= 3) {
        npkNumbers[0].textContent = data.npk.nitrogen;
        npkNumbers[1].textContent = data.npk.phosphorus;
        npkNumbers[2].textContent = data.npk.potassium;
    }

    // Show application timing
    const timingEl = document.querySelector('.fertilizer-timing p:last-child');
    if (timingEl) {
        timingEl.innerHTML = `<strong>Application Guide:</strong> ${data.applicationTiming}`;
    }

    // Add detailed info
    const infoContainer = document.querySelector('.npk-recommendation');
    if (infoContainer) {
        const detailsEl = document.createElement('div');
        detailsEl.className = 'npk-details';
        detailsEl.innerHTML = `
            <h4>Total Required for ${data.landSize} acres:</h4>
            <p>Nitrogen (N): ${data.totalRequired.nitrogen} ${data.totalRequired.unit}</p>
            <p>Phosphorus (P): ${data.totalRequired.phosphorus} ${data.totalRequired.unit}</p>
            <p>Potassium (K): ${data.totalRequired.potassium} ${data.totalRequired.unit}</p>
        `;
        infoContainer.appendChild(detailsEl);
    }
}

// ===== PEST DETECTION =====
function setupPestDetection() {
    const imageInput = document.getElementById('pestImage');
    if (imageInput) {
        imageInput.addEventListener('change', async (e) => {
            await analyzePestImageEnhanced(e);
        });
    }
}

async function analyzePestImageEnhanced(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Show preview
    const reader = new FileReader();
    reader.onload = function (e) {
        const preview = document.getElementById('pestImagePreview');
        const previewImg = document.getElementById('previewImg');
        previewImg.src = e.target.result;
        preview.classList.remove('hidden');
    };
    reader.readAsDataURL(file);

    // Show loading
    const resultDiv = document.getElementById('pestResult');
    resultDiv.innerHTML = '<div class="loading">Analyzing image with AI...</div>';
    resultDiv.classList.remove('hidden');

    try {
        const formData = new FormData();
        formData.append('image', file);
        formData.append('humidity', 72);
        formData.append('temperature', 28);

        const response = await fetch('/api/pest-detection/analyze', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();
        displayPestResult(data);
    } catch (error) {
        console.error('Error analyzing image:', error);
        resultDiv.innerHTML = '<div class="error">Failed to analyze image. Please try again.</div>';
    }
}

function displayPestResult(data) {
    const resultDiv = document.getElementById('pestResult');

    let remediesHtml = '';
    if (data.remedies) {
        remediesHtml = `
            <div class="remedy-section">
                <h4>🌿 Organic Remedies:</h4>
                <ul>${data.remedies.organic.map(r => `<li>${r}</li>`).join('')}</ul>
            </div>
            <div class="remedy-section">
                <h4>💊 Chemical Treatment:</h4>
                <ul>${data.remedies.chemical.map(r => `<li>${r}</li>`).join('')}</ul>
            </div>
            <div class="remedy-section">
                <h4>🛡️ Prevention:</h4>
                <ul>${data.remedies.prevention.map(r => `<li>${r}</li>`).join('')}</ul>
            </div>
        `;
    }

    resultDiv.innerHTML = `
        <div class="result-card">
            <h3>Detection Result</h3>
            <div class="pest-detected">
                <h4 id="pestName">${data.disease}</h4>
                <p id="pestConfidence">Confidence: ${data.confidence}%</p>
                <p class="severity ${data.severity.toLowerCase()}">Severity: ${data.severity}</p>
                ${data.description ? `<p class="description">${data.description}</p>` : ''}
            </div>
        </div>
        <div class="remedy-card">
            <h3>Recommended Remedies</h3>
            ${remediesHtml}
        </div>
        <div class="outbreak-prediction">
            <h3>Outbreak Risk Prediction</h3>
            <div class="risk-meter">
                <div class="risk-level ${data.outbreakRisk.level.toLowerCase()}">
                    <span>${data.outbreakRisk.level} Risk: ${data.outbreakRisk.percentage}%</span>
                </div>
            </div>
            <p>Risk Factors:</p>
            <ul>${data.outbreakRisk.factors.map(f => `<li>${f}</li>`).join('')}</ul>
        </div>
    `;
}

// ===== MARKET PRICES =====
async function loadMarketPrices() {
    try {
        const crop = currentFarmerData.crop || 'Tomato';
        const response = await fetch(`/api/market/price/${encodeURIComponent(crop)}?location=${currentFarmerData.village || 'Bangalore'}`);
        const data = await response.json();

        displayMarketPrices(data);
    } catch (error) {
        console.error('Error loading market prices:', error);
    }
}

function displayMarketPrices(data) {
    // Update current price
    const cropNameEl = document.querySelector('.current-price .crop-name');
    if (cropNameEl) cropNameEl.textContent = data.crop;

    const priceValueEl = document.querySelector('.price-value');
    if (priceValueEl) {
        priceValueEl.innerHTML = `₹${data.currentPrice} <span class="unit">${data.unit}</span>`;
    }

    const priceChangeEl = document.querySelector('.price-change');
    if (priceChangeEl) {
        const changeClass = data.priceChange.trend === 'up' ? 'positive' : data.priceChange.trend === 'down' ? 'negative' : 'neutral';
        const arrow = data.priceChange.trend === 'up' ? '↑' : data.priceChange.trend === 'down' ? '↓' : '→';
        priceChangeEl.className = `price-change ${changeClass}`;
        priceChangeEl.textContent = `${arrow} ${data.priceChange.percentage} ${data.priceChange.period}`;
    }

    // Update recommendation
    const recEl = document.querySelector('.forecast-recommendation .recommendation');
    if (recEl) {
        recEl.innerHTML = `<strong>Recommendation: ${data.recommendation.action}</strong>`;
    }

    const reasoningEl = document.querySelector('.forecast-recommendation .reasoning');
    if (reasoningEl) {
        reasoningEl.textContent = `Reasoning: ${data.recommendation.reasoning}`;
    }

    // Draw price chart
    drawPriceChart(data.history, data.forecast);
}

function drawPriceChart(history, forecast) {
    const canvas = document.getElementById('priceChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Destroy existing chart
    if (chartInstances.priceChart) {
        chartInstances.priceChart.destroy();
    }

    const allDates = [...history.map(h => h.date), ...forecast.map(f => f.date)];
    const historicalPrices = history.map(h => h.price);
    const forecastPrices = Array(history.length).fill(null).concat(forecast.map(f => f.predictedPrice));

    chartInstances.priceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: allDates,
            datasets: [
                {
                    label: 'Historical Price',
                    data: [...historicalPrices, null],
                    borderColor: '#4299e1',
                    backgroundColor: 'rgba(66, 153, 225, 0.1)',
                    fill: true
                },
                {
                    label: 'Forecast',
                    data: forecastPrices,
                    borderColor: '#48bb78',
                    backgroundColor: 'rgba(72, 187, 120, 0.1)',
                    borderDash: [5, 5],
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: 'Price (₹/quintal)'
                    }
                }
            }
        }
    });
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (sensorUpdateInterval) {
        clearInterval(sensorUpdateInterval);
    }
    Object.values(chartInstances).forEach(chart => {
        if (chart) chart.destroy();
    });
});
