// Enhanced Features JavaScript
const API_BASE = window.location.origin + '/api';

// Soil to Crop Filter
async function loadCropsForSoil(soilType) {
    try {
        const response = await fetch(`${API_BASE}/enhanced/get-crops-for-soil`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ soilType })
        });
        const data = await response.json();

        if (data.success) {
            const cropSelect = document.getElementById('crop-select');
            if (cropSelect) {
                cropSelect.innerHTML = '<option value="">Select Crop</option>';
                data.crops.forEach(crop => {
                    cropSelect.innerHTML += `<option value="${crop}">${crop}</option>`;
                });
            }
        }
    } catch (error) {
        console.error('Error loading crops:', error);
    }
}

// Crop Recommendation
async function getCropRecommendation(params) {
    try {
        showLoader('Analyzing crop recommendations...');
        const response = await fetch(`${API_BASE}/enhanced/crop-recommendation`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(params)
        });
        const data = await response.json();

        hideLoader();

        if (data.success) {
            displayCropRecommendation(data);
        }
    } catch (error) {
        hideLoader();
        console.error('Error getting recommendation:', error);
        showError('Failed to get crop recommendation');
    }
}

function displayCropRecommendation(data) {
    const container = document.getElementById('recommendation-result');
    if (!container) return;

    container.innerHTML = `
        <div class="recommendation-card">
            <h3>${data.crop}</h3>
            ${data.cropInfo && data.cropInfo.image ? `<img src="${data.cropInfo.image}" alt="${data.crop}" class="crop-image">` : ''}

            <div class="info-grid">
                <div class="info-item">
                    <strong>Season:</strong> ${data.season}
                </div>
                <div class="info-item">
                    <strong>Expected Profit:</strong> ₹${data.profit.profit.toLocaleString()}
                    <small>(₹${data.profit.profitPerAcre.toLocaleString()}/acre)</small>
                </div>
                <div class="info-item">
                    <strong>Risk Level:</strong>
                    <span class="risk-badge risk-${data.risk.level.toLowerCase()}">${data.risk.level}</span>
                </div>
                <div class="info-item">
                    <strong>Total Yield:</strong> ${data.profit.totalYield} ${data.profit.yieldUnit}
                </div>
            </div>

            <div class="profit-breakdown">
                <h4>Profit Breakdown</h4>
                <p>Revenue: ₹${data.profit.revenue.toLocaleString()}</p>
                <p>Costs: ₹${data.profit.costs.toLocaleString()}</p>
                <p><strong>Net Profit: ₹${data.profit.profit.toLocaleString()}</strong></p>
            </div>

            ${data.aiAdvice ? `
                <div class="ai-advice">
                    <h4>AI Recommendations</h4>
                    <div class="advice-text">${data.aiAdvice.replace(/\n/g, '<br>')}</div>
                </div>
            ` : ''}
        </div>
    `;
}

// Digital Twin Farm Simulation
async function generateDigitalTwin(params) {
    try {
        showLoader('Generating digital twin...');
        const response = await fetch(`${API_BASE}/enhanced/digital-twin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(params)
        });
        const data = await response.json();

        hideLoader();

        if (data.success) {
            displayDigitalTwin(data);
        }
    } catch (error) {
        hideLoader();
        console.error('Error generating digital twin:', error);
    }
}

function displayDigitalTwin(data) {
    const container = document.getElementById('digital-twin-result');
    if (!container) return;

    container.innerHTML = `
        <div class="digital-twin-viz">
            <h3>Your Farm Layout</h3>
            <div class="farm-visualization">
                <div class="crop-zone" style="width: ${data.layout.mainCrop.percentage}%; background: #4CAF50;">
                    <div class="zone-label">
                        ${data.layout.mainCrop.name}<br>
                        ${data.layout.mainCrop.percentage}%<br>
                        ${data.layout.mainCrop.area} acres
                    </div>
                </div>
                <div class="crop-zone" style="width: ${data.layout.companionCrop.percentage}%; background: #FFC107;">
                    <div class="zone-label">
                        ${data.layout.companionCrop.name}<br>
                        ${data.layout.companionCrop.percentage}%<br>
                        ${data.layout.companionCrop.area} acres
                    </div>
                </div>
            </div>

            <div class="twin-info">
                <p><strong>Irrigation:</strong> ${data.irrigation}</p>
                <p><strong>Total Profit:</strong> ₹${data.totalProfit.toLocaleString()}</p>
                <p><strong>Main Crop Profit:</strong> ₹${data.mainCropProfit.profit.toLocaleString()}</p>
                <p><strong>Companion Crop Profit:</strong> ₹${data.companionCropProfit.profit.toLocaleString()}</p>
            </div>
        </div>
    `;
}

// Smart Irrigation
let irrigationInterval = null;

async function startIrrigationMonitoring(farmerId) {
    if (irrigationInterval) clearInterval(irrigationInterval);

    await updateIrrigationStatus(farmerId);

    // Update every 30 minutes (realistic interval)
    irrigationInterval = setInterval(() => {
        updateIrrigationStatus(farmerId);
    }, 30 * 60 * 1000);
}

async function updateIrrigationStatus(farmerId) {
    try {
        const response = await fetch(`${API_BASE}/enhanced/irrigation-status/${farmerId}`);
        const data = await response.json();

        if (data.success) {
            displayIrrigationStatus(data);
        }
    } catch (error) {
        console.error('Error updating irrigation:', error);
    }
}

function displayIrrigationStatus(data) {
    const container = document.getElementById('irrigation-status');
    if (!container) return;

    container.innerHTML = `
        <div class="irrigation-dashboard">
            <div class="sensor-readings">
                <div class="reading">
                    <span class="reading-label">Temperature</span>
                    <span class="reading-value">${data.temperature}°C</span>
                </div>
                <div class="reading">
                    <span class="reading-label">Humidity</span>
                    <span class="reading-value">${data.humidity}%</span>
                </div>
                <div class="reading">
                    <span class="reading-label">Soil Moisture</span>
                    <span class="reading-value">${data.soilMoisture}%</span>
                </div>
            </div>

            <div class="irrigation-alert ${data.needsIrrigation ? 'needs-water' : 'sufficient'}">
                ${data.needsIrrigation ? '⚠️ Irrigation Needed' : '✓ Soil Moisture Sufficient'}
            </div>

            <div class="irrigation-schedule">
                <h4>Irrigation Schedule</h4>
                ${data.schedule.map(s => `
                    <div class="schedule-item priority-${s.priority.toLowerCase()}">
                        <strong>${s.time}</strong> - ${s.duration} - ${s.amount}
                    </div>
                `).join('')}
            </div>

            <div class="last-update">
                Last updated: ${new Date(data.lastUpdated).toLocaleTimeString()}
                <br>Next update: ${new Date(data.nextUpdate).toLocaleTimeString()}
            </div>
        </div>
    `;
}

// Fertilizer Recommendation
async function getFertilizerRecommendation(params) {
    try {
        const response = await fetch(`${API_BASE}/enhanced/fertilizer-recommendation`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(params)
        });
        const data = await response.json();

        if (data.success) {
            displayFertilizerRecommendation(data);
        }
    } catch (error) {
        console.error('Error getting fertilizer recommendation:', error);
    }
}

function displayFertilizerRecommendation(data) {
    const container = document.getElementById('fertilizer-result');
    if (!container) return;

    container.innerHTML = `
        <div class="fertilizer-card">
            <h3>NPK Recommendation for ${data.crop}</h3>
            <div class="npk-ratio">
                <div class="npk-box">
                    <div class="npk-letter">N</div>
                    <div class="npk-value">${data.npk.n}</div>
                </div>
                <div class="npk-separator">:</div>
                <div class="npk-box">
                    <div class="npk-letter">P</div>
                    <div class="npk-value">${data.npk.p}</div>
                </div>
                <div class="npk-separator">:</div>
                <div class="npk-box">
                    <div class="npk-letter">K</div>
                    <div class="npk-value">${data.npk.k}</div>
                </div>
            </div>
            <p><strong>Ratio:</strong> ${data.ratio}</p>
            <p><strong>Unit:</strong> ${data.unit}</p>
            <p><strong>Application Timing:</strong> ${data.timing}</p>
            ${data.message ? `<p class="info-message">${data.message}</p>` : ''}
        </div>
    `;
}

// Pest Detection
async function detectPestDisease(imageFile, crop) {
    try {
        showLoader('Analyzing image for pests and diseases...');

        const reader = new FileReader();
        reader.onloadend = async function() {
            const imageBase64 = reader.result;

            const response = await fetch(`${API_BASE}/enhanced/detect-pest-disease`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ imageBase64, crop })
            });
            const data = await response.json();

            hideLoader();

            if (data.success) {
                displayPestDetection(data.detection);
            }
        };
        reader.readAsDataURL(imageFile);
    } catch (error) {
        hideLoader();
        console.error('Error detecting pest:', error);
    }
}

function displayPestDetection(detection) {
    const container = document.getElementById('pest-result');
    if (!container) return;

    container.innerHTML = `
        <div class="pest-detection-card">
            <h3>Detection Result</h3>
            <div class="detection-info">
                <p><strong>Disease/Pest:</strong> ${detection.disease}</p>
                <p><strong>Confidence:</strong> ${detection.confidence}%</p>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: ${detection.confidence}%"></div>
                </div>
                <p><strong>Symptoms:</strong> ${detection.symptoms}</p>
                <p><strong>Treatment:</strong> ${detection.treatment}</p>
                <p><strong>Organic Remedy:</strong> ${detection.organicRemedy}</p>
                <p><strong>Risk Level:</strong> <span class="risk-badge risk-${detection.riskLevel?.toLowerCase()}">${detection.riskLevel}</span></p>
            </div>
        </div>
    `;
}

// Market Prices
async function getMarketPrices(crop, mandi) {
    try {
        const response = await fetch(`${API_BASE}/enhanced/market-prices/${crop}?mandi=${mandi || ''}`);
        const data = await response.json();

        if (data.success) {
            displayMarketPrices(data);
        }
    } catch (error) {
        console.error('Error getting market prices:', error);
    }
}

function displayMarketPrices(data) {
    const container = document.getElementById('market-prices-result');
    if (!container) return;

    container.innerHTML = `
        <div class="market-price-card">
            <h3>${data.crop} - ${data.mandi}</h3>
            <div class="price-info">
                <div class="current-price">
                    <span class="price-label">Current Price</span>
                    <span class="price-value">₹${data.pricePerQuintal}/quintal</span>
                    <span class="price-change ${data.trend}">${data.change}</span>
                </div>
                <div class="price-range">
                    <span>Min: ₹${data.minPrice}</span>
                    <span>Max: ₹${data.maxPrice}</span>
                </div>
            </div>

            <div class="price-forecast">
                <h4>7-Day Forecast</h4>
                <canvas id="price-chart"></canvas>
            </div>

            <div class="market-trend">
                <strong>Trend:</strong>
                <span class="trend-badge trend-${data.trend}">${data.trend}</span>
            </div>

            <small>Last updated: ${new Date(data.lastUpdated).toLocaleString()}</small>
        </div>
    `;

    // Draw chart
    drawPriceChart(data.forecast7Days);
}

function drawPriceChart(forecast) {
    const canvas = document.getElementById('price-chart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 400;
    canvas.height = 200;

    const padding = 30;
    const width = canvas.width - 2 * padding;
    const height = canvas.height - 2 * padding;

    const max = Math.max(...forecast);
    const min = Math.min(...forecast);
    const range = max - min;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#4CAF50';
    ctx.lineWidth = 2;

    ctx.beginPath();
    forecast.forEach((price, i) => {
        const x = padding + (i / (forecast.length - 1)) * width;
        const y = padding + height - ((price - min) / range) * height;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();

    // Draw axes
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();
}

// Loan Planning
async function calculateLoan(params) {
    try {
        const response = await fetch(`${API_BASE}/enhanced/loan-planning`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(params)
        });
        const data = await response.json();

        if (data.success) {
            displayLoanPlan(data);
        }
    } catch (error) {
        console.error('Error calculating loan:', error);
    }
}

function displayLoanPlan(data) {
    const container = document.getElementById('loan-result');
    if (!container) return;

    container.innerHTML = `
        <div class="loan-plan-card">
            <h3>Loan Plan</h3>
            <div class="loan-details">
                <p><strong>Loan Amount:</strong> ₹${data.loanAmount.toLocaleString()}</p>
                <p><strong>Interest Rate:</strong> ${data.interestRate}% per annum</p>
                <p><strong>Tenure:</strong> ${data.tenure} months</p>
                <p><strong>Monthly EMI:</strong> ₹${data.monthlyEMI.toLocaleString()}</p>
                <p><strong>Total Repayment:</strong> ₹${data.totalRepayment.toLocaleString()}</p>
                <p><strong>Total Interest:</strong> ₹${data.totalInterest.toLocaleString()}</p>
                <p><strong>Expected Profit:</strong> ₹${data.expectedProfit.toLocaleString()}</p>
                <p><strong>Profit After Loan:</strong> ₹${data.profitAfterLoan.toLocaleString()}</p>
            </div>
            <div class="loan-recommendation ${data.recommendation === 'Recommended' ? 'positive' : 'warning'}">
                ${data.recommendation}
            </div>
        </div>
    `;
}

// Utility functions
function showLoader(message) {
    const loader = document.getElementById('loader') || createLoader();
    loader.innerHTML = `<div class="loader-spinner"></div><p>${message}</p>`;
    loader.style.display = 'flex';
}

function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) loader.style.display = 'none';
}

function createLoader() {
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.className = 'loader-overlay';
    document.body.appendChild(loader);
    return loader;
}

function showError(message) {
    alert(message); // Replace with better notification
}

// Make functions globally available
window.EnhancedFeatures = {
    loadCropsForSoil,
    getCropRecommendation,
    generateDigitalTwin,
    startIrrigationMonitoring,
    getFertilizerRecommendation,
    detectPestDisease,
    getMarketPrices,
    calculateLoan
};
