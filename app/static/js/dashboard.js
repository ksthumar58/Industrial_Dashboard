// Update the initialization function
async function initializeDashboard() {
    await Promise.all([
        fetchQualityScore(),
        fetchDefectTrends(),
        fetchLiveAlerts(),
        fetchQualityMetrics()
    ]);
}

async function fetchQualityScore() {
    try {
        const response = await fetch('/api/quality-score');
        const data = await response.json();
        renderQualityScoreChart(data);
    } catch (error) {
        console.error('Error fetching quality score:', error);
    }
}

async function fetchDefectTrends() {
    try {
        const response = await fetch('/api/defect-trends');
        const data = await response.json();
        renderDefectTrendsChart(data);
    } catch (error) {
        console.error('Error fetching defect trends:', error);
    }
}

async function fetchLiveAlerts() {
    try {
        const response = await fetch('/api/live-alerts');
        const alerts = await response.json();
        renderLiveAlerts(alerts);
    } catch (error) {
        console.error('Error fetching live alerts:', error);
    }
}

async function fetchQualityMetrics() {
    try {
        const response = await fetch('/api/quality-metrics');
        const metrics = await response.json();
        renderQualityMetrics(metrics);
    } catch (error) {
        console.error('Error fetching quality metrics:', error);
    }
}

// Update chart rendering functions to accept data parameters
function renderQualityScoreChart(data) {
    const ctx = document.getElementById('qualityScoreChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.times,
            datasets: [{
                label: 'Quality Score',
                data: data.scores,
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            }
        }
    });
}

function renderDefectTrendsChart(data) {
    const ctx = document.getElementById('defectTrendsChart').getContext('2d');
    
    const colors = {
        'Breakage': '#e74c3c',
        'ED': '#3498db',
        'Green': '#2ecc71',
        'ID': '#f39c12',
        'Oversize': '#9b59b6',
        'UC': '#1abc9c'
    };

    const datasets = Object.keys(data.defects).map(defect => ({
        label: defect,
        data: data.defects[defect],
        borderColor: colors[defect],
        backgroundColor: colors[defect] + '20',
        borderWidth: 2,
        tension: 0.4
    }));

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.times,
            datasets: datasets
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '% of Spec Limit'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            },
            plugins: {
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            }
        }
    });
}

// Update other rendering functions similarly...