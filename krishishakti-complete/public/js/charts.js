// Simulated chart rendering (using HTML5 Canvas)
// In production, use Chart.js or similar library

// Draw simple line chart
function drawLineChart(canvasId, data, options = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = canvas.offsetHeight || 200;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Set styles
    ctx.strokeStyle = options.color || '#667eea';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Calculate scaling
    const maxValue = Math.max(...data);
    const minValue = Math.min(...data);
    const range = maxValue - minValue;
    const padding = 20;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    // Draw line
    ctx.beginPath();
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - ((value - minValue) / range) * chartHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();

    // Draw points
    ctx.fillStyle = options.color || '#667eea';
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - ((value - minValue) / range) * chartHeight;

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    });
}

// Draw bar chart
function drawBarChart(canvasId, data, options = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = canvas.offsetHeight || 250;

    ctx.clearRect(0, 0, width, height);

    const maxValue = Math.max(...data);
    const padding = 30;
    const chartHeight = height - padding * 2;
    const barWidth = (width - padding * 2) / data.length - 10;

    data.forEach((value, index) => {
        const barHeight = (value / maxValue) * chartHeight;
        const x = padding + index * (barWidth + 10);
        const y = height - padding - barHeight;

        // Draw bar
        const gradient = ctx.createLinearGradient(x, y, x, y + barHeight);
        gradient.addColorStop(0, options.color || '#667eea');
        gradient.addColorStop(1, options.colorEnd || '#764ba2');

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);

        // Draw value label
        ctx.fillStyle = '#2d3748';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(Math.round(value), x + barWidth / 2, y - 5);
    });
}

// Initialize charts when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
    // Moisture chart
    const moistureData = Array.from({ length: 20 }, () => Math.random() * 40 + 50);
    drawLineChart('moistureChart', moistureData, { color: '#48bb78' });

    // Temperature chart
    const tempData = Array.from({ length: 20 }, () => Math.random() * 10 + 25);
    drawLineChart('tempChart', tempData, { color: '#f6ad55' });

    // Humidity chart
    const humidityData = Array.from({ length: 20 }, () => Math.random() * 30 + 60);
    drawLineChart('humidityChart', humidityData, { color: '#667eea' });

    // Price forecast chart
    const priceData = [1800, 1750, 1820, 1900, 1950, 2000, 2100];
    drawLineChart('priceChart', priceData, { color: '#48bb78' });

    // Profit chart
    const profitData = [150000, 80000, 100000, 15];
    drawBarChart('profitChart', profitData, { color: '#667eea', colorEnd: '#764ba2' });

    // Income chart
    const incomeData = [20000, 22000, 25000, 23000, 25000, 28000];
    drawLineChart('incomeChart', incomeData, { color: '#48bb78' });

    // Update charts periodically
    setInterval(() => {
        // Update IoT sensor charts
        const newMoistureData = Array.from({ length: 20 }, () => Math.random() * 40 + 50);
        drawLineChart('moistureChart', newMoistureData, { color: '#48bb78' });

        const newTempData = Array.from({ length: 20 }, () => Math.random() * 10 + 25);
        drawLineChart('tempChart', newTempData, { color: '#f6ad55' });

        const newHumidityData = Array.from({ length: 20 }, () => Math.random() * 30 + 60);
        drawLineChart('humidityChart', newHumidityData, { color: '#667eea' });
    }, 5000); // Update every 5 seconds
});
