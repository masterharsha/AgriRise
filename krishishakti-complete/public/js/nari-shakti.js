// Nari Shakti Module JavaScript
const NARI_API = window.location.origin + '/api/nari-shakti';

// Poultry Management Functions
async function getPoultryBreedRecommendation(purpose, space, budget) {
    try {
        const response = await fetch(`${NARI_API}/poultry/breed-recommendation`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ purpose, space, budget })
        });
        const data = await response.json();

        if (data.success) {
            displayPoultryRecommendation(data);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

async function calculatePoultryFeed(birdCount, birdType, age) {
    try {
        const response = await fetch(`${NARI_API}/poultry/feed-calculator`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ birdCount, birdType, age })
        });
        const data = await response.json();

        if (data.success) {
            displayPoultryFeed(data);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

async function calculateEggProfit(birdCount, eggPrice) {
    try {
        const response = await fetch(`${NARI_API}/poultry/egg-profit-calculator`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ birdCount, eggPrice })
        });
        const data = await response.json();

        if (data.success) {
            displayEggProfit(data);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

function displayPoultryRecommendation(data) {
    const container = document.getElementById('poultry-recommendation');
    if (!container) return;

    container.innerHTML = `
        <div class="nari-card">
            <h3>Recommended: ${data.recommendedType}</h3>
            <div class="breed-info">
                <p><strong>Purpose:</strong> ${data.breedInfo.purpose}</p>
                <p><strong>Recommended Breeds:</strong> ${data.breedInfo.breeds.join(', ')}</p>
                <p><strong>Suggested Bird Count:</strong> ${data.suggestedCount}</p>
            </div>
            <div class="investment-details">
                <h4>Investment Required</h4>
                <p>Chicks: ${data.estimatedInvestment.chicks}</p>
                <p>Feed: ${data.estimatedInvestment.feed}</p>
                <p>Housing: ${data.estimatedInvestment.housing}</p>
            </div>
        </div>
    `;
}

function displayPoultryFeed(data) {
    const container = document.getElementById('feed-calculation');
    if (!container) return;

    container.innerHTML = `
        <div class="nari-card">
            <h3>Feed Requirement</h3>
            <p><strong>Total Birds:</strong> ${data.birdCount}</p>
            <p><strong>Feed per Bird:</strong> ${data.feedPerBird}</p>
            <p><strong>Daily Feed:</strong> ${data.totalFeedPerDay}</p>
            <p><strong>Monthly Feed:</strong> ${data.monthlyFeed}</p>
            <p><strong>Monthly Cost:</strong> ${data.monthlyCost}</p>
            <p><strong>Feed Type:</strong> ${data.feedType}</p>
        </div>
    `;
}

function displayEggProfit(data) {
    const container = document.getElementById('egg-profit');
    if (!container) return;

    container.innerHTML = `
        <div class="nari-card profit-card">
            <h3>Egg Production Profit</h3>
            <div class="profit-grid">
                <div class="profit-item">
                    <span>Daily Eggs:</span>
                    <strong>${data.eggsPerDay}</strong>
                </div>
                <div class="profit-item">
                    <span>Monthly Eggs:</span>
                    <strong>${data.monthlyEggs}</strong>
                </div>
                <div class="profit-item">
                    <span>Revenue:</span>
                    <strong>₹${data.revenue}</strong>
                </div>
                <div class="profit-item">
                    <span>Feed Cost:</span>
                    <strong>₹${data.feedCost}</strong>
                </div>
                <div class="profit-item">
                    <span>Other Costs:</span>
                    <strong>₹${data.otherCosts}</strong>
                </div>
                <div class="profit-item highlight">
                    <span>Monthly Profit:</span>
                    <strong>₹${data.profit}</strong>
                </div>
            </div>
        </div>
    `;
}

// Horticulture Functions
async function getKitchenGardenPlan(area, season) {
    try {
        const response = await fetch(`${NARI_API}/horticulture/kitchen-garden-plan?area=${area}&season=${season}`);
        const data = await response.json();

        if (data.success) {
            displayGardenPlan(data);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

async function predictHarvest(crop, plantedDate, plantCount) {
    try {
        const response = await fetch(`${NARI_API}/horticulture/harvest-prediction`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ crop, plantedDate, plantCount })
        });
        const data = await response.json();

        if (data.success) {
            displayHarvestPrediction(data);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

function displayGardenPlan(data) {
    const container = document.getElementById('garden-plan');
    if (!container) return;

    container.innerHTML = `
        <div class="nari-card">
            <h3>Kitchen Garden Plan</h3>
            <p><strong>Area:</strong> ${data.area}</p>
            <p><strong>Season:</strong> ${data.season}</p>

            <div class="garden-layout">
                <h4>Layout</h4>
                ${data.layout.map(l => `
                    <div class="layout-item">
                        <strong>${l.crop}</strong>: ${l.area} (${l.estimatedPlants} plants)
                    </div>
                `).join('')}
            </div>

            <div class="recommended-crops">
                <h4>Recommended Crops</h4>
                ${data.recommendedCrops.map(c => `
                    <div class="crop-detail">
                        <h5>${c.crop}</h5>
                        <p>Duration: ${c.duration}</p>
                        <p>Yield: ${c.yield}</p>
                        <p>Care: ${c.careInstructions}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function displayHarvestPrediction(data) {
    const container = document.getElementById('harvest-prediction');
    if (!container) return;

    container.innerHTML = `
        <div class="nari-card">
            <h3>Harvest Prediction</h3>
            <p><strong>Crop:</strong> ${data.crop}</p>
            <p><strong>Planted Date:</strong> ${data.plantedDate}</p>
            <p><strong>Expected Harvest:</strong> ${data.harvestDate}</p>
            <p><strong>Days Remaining:</strong> ${data.daysRemaining} days</p>
            <p><strong>Estimated Yield:</strong> ${data.estimatedYield}</p>
            <p><strong>Care Instructions:</strong> ${data.careInstructions}</p>
        </div>
    `;
}

// Livestock Functions
async function trackMilkProduction(animalType, animalCount, avgMilkPerAnimal, milkPrice) {
    try {
        const response = await fetch(`${NARI_API}/livestock/milk-production-tracker`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ animalType, animalCount, avgMilkPerAnimal, milkPrice })
        });
        const data = await response.json();

        if (data.success) {
            displayMilkProduction(data);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

async function getLivestockFeedPlan(animalType, animalCount, milkProduction) {
    try {
        const response = await fetch(`${NARI_API}/livestock/feed-planner`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ animalType, animalCount, milkProduction })
        });
        const data = await response.json();

        if (data.success) {
            displayLivestockFeed(data);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

function displayMilkProduction(data) {
    const container = document.getElementById('milk-production');
    if (!container) return;

    container.innerHTML = `
        <div class="nari-card">
            <h3>Milk Production Tracking</h3>
            <div class="production-stats">
                <div class="stat-item">
                    <span>Daily Production:</span>
                    <strong>${data.dailyProduction}</strong>
                </div>
                <div class="stat-item">
                    <span>Monthly Production:</span>
                    <strong>${data.monthlyProduction}</strong>
                </div>
                <div class="stat-item">
                    <span>Daily Revenue:</span>
                    <strong>${data.dailyRevenue}</strong>
                </div>
                <div class="stat-item">
                    <span>Monthly Revenue:</span>
                    <strong>${data.monthlyRevenue}</strong>
                </div>
                <div class="stat-item">
                    <span>Feed Cost:</span>
                    <strong>${data.feedCost}</strong>
                </div>
                <div class="stat-item highlight">
                    <span>Monthly Profit:</span>
                    <strong>${data.monthlyProfit}</strong>
                </div>
            </div>
        </div>
    `;
}

function displayLivestockFeed(data) {
    const container = document.getElementById('livestock-feed');
    if (!container) return;

    container.innerHTML = `
        <div class="nari-card">
            <h3>Livestock Feed Plan</h3>
            <p><strong>Animal Type:</strong> ${data.animalType}</p>
            <p><strong>Feed Required:</strong> ${data.feedRequiredPerAnimal}</p>

            <div class="recommendations">
                <h4>Recommended Feed</h4>
                <p>Green Fodder: ${data.recommendations.greenFodder}</p>
                <p>Concentrate: ${data.recommendations.concentrate}</p>
                <p>Water: ${data.recommendations.water}</p>
            </div>

            <div class="feed-schedule">
                <h4>Feeding Schedule</h4>
                ${data.feedSchedule.map(s => `
                    <div class="schedule-item">
                        <strong>${s.time}</strong>: ${s.feed}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Financial Planning
async function trackIncomeExpense(monthlyIncome, expenses) {
    try {
        const response = await fetch(`${NARI_API}/financial/income-expense-tracker`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ monthlyIncome, expenses })
        });
        const data = await response.json();

        if (data.success) {
            displayFinancialDashboard(data);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

function displayFinancialDashboard(data) {
    const container = document.getElementById('financial-dashboard');
    if (!container) return;

    container.innerHTML = `
        <div class="nari-card">
            <h3>Financial Dashboard</h3>

            <div class="financial-summary">
                <div class="summary-item">
                    <span>Monthly Income:</span>
                    <strong>₹${data.monthlyIncome}</strong>
                </div>
                <div class="summary-item">
                    <span>Total Expenses:</span>
                    <strong>₹${data.totalExpenses}</strong>
                </div>
                <div class="summary-item highlight">
                    <span>Savings:</span>
                    <strong>₹${data.savings}</strong>
                </div>
                <div class="summary-item">
                    <span>Savings %:</span>
                    <strong>${data.savingsPercent}%</strong>
                </div>
            </div>

            <div class="expense-breakdown">
                <h4>Expense Breakdown</h4>
                <canvas id="expense-chart"></canvas>
                ${data.expenseBreakdown.map(e => `
                    <div class="expense-item">
                        <span>${e.category}</span>
                        <span>₹${e.amount} (${e.percentage}%)</span>
                    </div>
                `).join('')}
            </div>

            <div class="financial-health">
                <h4>Financial Health: ${data.financialHealth}</h4>
            </div>

            <div class="suggestions">
                <h4>Suggestions</h4>
                ${data.suggestions.map(s => `<p>• ${s}</p>`).join('')}
            </div>
        </div>
    `;

    // Draw expense pie chart
    drawExpenseChart(data.expenseBreakdown);
}

function drawExpenseChart(breakdown) {
    const canvas = document.getElementById('expense-chart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 300;
    canvas.height = 300;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 100;

    const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'];

    let currentAngle = 0;
    breakdown.forEach((item, index) => {
        const sliceAngle = (item.percentage / 100) * 2 * Math.PI;

        ctx.fillStyle = colors[index % colors.length];
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fill();

        currentAngle += sliceAngle;
    });
}

// Women Market Link
async function getWomenMarketInfo() {
    try {
        const response = await fetch(`${NARI_API}/women-market/products`);
        const data = await response.json();

        if (data.success) {
            displayMarketInfo(data);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

function displayMarketInfo(data) {
    const container = document.getElementById('women-market');
    if (!container) return;

    container.innerHTML = `
        <div class="nari-card">
            <h3>Women Market Link</h3>

            <div class="market-categories">
                ${data.categories.map(cat => `
                    <div class="category-card">
                        <h4>${cat.name}</h4>
                        <p><strong>Buyer Types:</strong> ${cat.buyerTypes.join(', ')}</p>
                        <p><strong>Average Price:</strong> ${cat.avgPrice}</p>
                        ${cat.items ? `<p><strong>Items:</strong> ${cat.items.join(', ')}</p>` : ''}
                        <p><strong>Tips:</strong> ${cat.tips}</p>
                    </div>
                `).join('')}
            </div>

            <div class="online-platforms">
                <h4>Online Selling Platforms</h4>
                ${data.onlinePlatforms.map(p => `<span class="platform-badge">${p}</span>`).join('')}
            </div>
        </div>
    `;
}

// Make functions globally available
window.NariShakti = {
    getPoultryBreedRecommendation,
    calculatePoultryFeed,
    calculateEggProfit,
    getKitchenGardenPlan,
    predictHarvest,
    trackMilkProduction,
    getLivestockFeedPlan,
    trackIncomeExpense,
    getWomenMarketInfo
};
