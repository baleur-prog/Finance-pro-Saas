/**
 * FinancePro - Charts JavaScript
 * Gestion des graphiques avec Chart.js
 */

// ===== CHART INSTANCES =====
let portfolioChart = null;
let assetsChart = null;

// ===== CHART CONFIGURATIONS =====
const chartConfig = {
    colors: {
        primary: '#3b82f6',
        secondary: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
        purple: '#8b5cf6',
        gray: '#6b7280'
    },
    fontFamily: 'Inter, sans-serif'
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.dashboard')) {
        initializeCharts();
    }
});

/**
 * Initialise les graphiques
 */
function initializeCharts() {
    createPortfolioChart();
    createAssetsChart();
}

/**
 * Crée le graphique de performance des portefeuilles
 */
function createPortfolioChart() {
    const ctx = document.getElementById('portfolioChart');
    if (!ctx) return;

    const data = generatePortfolioData(30);

    portfolioChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Performance',
                data: data.values,
                borderColor: chartConfig.colors.primary,
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: chartConfig.colors.primary,
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: chartConfig.colors.primary,
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `Performance: ${context.parsed.y.toFixed(2)}%`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    display: true,
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#64748b',
                        font: {
                            family: chartConfig.fontFamily,
                            size: 12
                        }
                    }
                },
                y: {
                    display: true,
                    grid: {
                        color: '#e2e8f0',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#64748b',
                        font: {
                            family: chartConfig.fontFamily,
                            size: 12
                        },
                        callback: function(value) {
                            return value.toFixed(0) + '%';
                        }
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            },
            elements: {
                point: {
                    hoverBackgroundColor: chartConfig.colors.primary
                }
            }
        }
    });
}

/**
 * Crée le graphique de répartition des actifs
 */
function createAssetsChart() {
    const ctx = document.getElementById('assetsChart');
    if (!ctx) return;

    const data = generateAssetsData();

    assetsChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: data.labels,
            datasets: [{
                data: data.values,
                backgroundColor: data.colors,
                borderWidth: 2,
                borderColor: '#ffffff',
                hoverBorderWidth: 3,
                hoverBorderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            family: chartConfig.fontFamily,
                            size: 12
                        },
                        color: '#334155'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: chartConfig.colors.primary,
                    borderWidth: 1,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: ${percentage}%`;
                        }
                    }
                }
            }
        }
    });
}

/**
 * Génère les données pour le graphique de performance
 */
function generatePortfolioData(days = 30) {
    const labels = [];
    const values = [];
    const baseValue = 100;
    
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' }));
        
        // Simuler une progression avec des variations aléatoires
        const previousValue = values.length > 0 ? values[values.length - 1] : baseValue;
        const variation = (Math.random() - 0.5) * 2; // Variation de ±1%
        values.push(Math.max(previousValue + variation, 95)); // Minimum 95%
    }
    
    return { labels, values };
}

/**
 * Génère les données pour le graphique de répartition des actifs
 */
function generateAssetsData() {
    const data = [
        { category: 'Actions', value: 45, color: chartConfig.colors.primary },
        { category: 'Obligations', value: 25, color: chartConfig.colors.secondary },
        { category: 'Immobilier', value: 15, color: chartConfig.colors.warning },
        { category: 'Liquidités', value: 10, color: chartConfig.colors.purple },
        { category: 'Commodités', value: 5, color: chartConfig.colors.danger }
    ];
    
    return {
        labels: data.map(item => item.category),
        values: data.map(item => item.value),
        colors: data.map(item => item.color)
    };
}

/**
 * Met à jour le graphique de performance des portefeuilles
 */
function updatePortfolioChart(period = 30) {
    if (!portfolioChart) return;
    
    const data = generatePortfolioData(parseInt(period));
    
    portfolioChart.data.labels = data.labels;
    portfolioChart.data.datasets[0].data = data.values;
    portfolioChart.update('active');
}

/**
 * Met à jour le graphique de répartition des actifs
 */
function updateAssetsChart(type = 'pie') {
    if (!assetsChart) return;
    
    // Changer le type de graphique
    assetsChart.config.type = type;
    
    // Mettre à jour les données si nécessaire
    const data = generateAssetsData();
    assetsChart.data.labels = data.labels;
    assetsChart.data.datasets[0].data = data.values;
    assetsChart.data.datasets[0].backgroundColor = data.colors;
    
    assetsChart.update('active');
}

/**
 * Crée un graphique en barres
 */
function createBarChart(canvasId, data, options = {}) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    const defaultOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: '#64748b',
                    font: {
                        family: chartConfig.fontFamily,
                        size: 12
                    }
                }
            },
            y: {
                grid: {
                    color: '#e2e8f0',
                    drawBorder: false
                },
                ticks: {
                    color: '#64748b',
                    font: {
                        family: chartConfig.fontFamily,
                        size: 12
                    }
                }
            }
        }
    };

    return new Chart(ctx, {
        type: 'bar',
        data: data,
        options: { ...defaultOptions, ...options }
    });
}

/**
 * Crée un graphique en ligne
 */
function createLineChart(canvasId, data, options = {}) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    const defaultOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: '#64748b',
                    font: {
                        family: chartConfig.fontFamily,
                        size: 12
                    }
                }
            },
            y: {
                grid: {
                    color: '#e2e8f0',
                    drawBorder: false
                },
                ticks: {
                    color: '#64748b',
                    font: {
                        family: chartConfig.fontFamily,
                        size: 12
                    }
                }
            }
        }
    };

    return new Chart(ctx, {
        type: 'line',
        data: data,
        options: { ...defaultOptions, ...options }
    });
}

/**
 * Crée un graphique circulaire
 */
function createPieChart(canvasId, data, options = {}) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    const defaultOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    padding: 20,
                    font: {
                        family: chartConfig.fontFamily,
                        size: 12
                    },
                    color: '#334155'
                }
            }
        }
    };

    return new Chart(ctx, {
        type: 'pie',
        data: data,
        options: { ...defaultOptions, ...options }
    });
}

/**
 * Génère des données aléatoires pour les tests
 */
function generateRandomData(count = 10, min = 0, max = 100) {
    const data = [];
    for (let i = 0; i < count; i++) {
        data.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return data;
}

/**
 * Formate les données pour un graphique en barres
 */
function formatBarChartData(labels, values, backgroundColor = chartConfig.colors.primary) {
    return {
        labels: labels,
        datasets: [{
            label: 'Valeurs',
            data: values,
            backgroundColor: backgroundColor,
            borderColor: backgroundColor,
            borderWidth: 1,
            borderRadius: 4
        }]
    };
}

/**
 * Formate les données pour un graphique en ligne
 */
function formatLineChartData(labels, values, color = chartConfig.colors.primary) {
    return {
        labels: labels,
        datasets: [{
            label: 'Valeurs',
            data: values,
            borderColor: color,
            backgroundColor: color.replace(')', ', 0.1)').replace('rgb', 'rgba'),
            borderWidth: 2,
            fill: true,
            tension: 0.4
        }]
    };
}

/**
 * Formate les données pour un graphique circulaire
 */
function formatPieChartData(labels, values, colors = []) {
    const defaultColors = [
        chartConfig.colors.primary,
        chartConfig.colors.secondary,
        chartConfig.colors.warning,
        chartConfig.colors.danger,
        chartConfig.colors.purple
    ];

    return {
        labels: labels,
        datasets: [{
            data: values,
            backgroundColor: colors.length > 0 ? colors : defaultColors.slice(0, values.length),
            borderWidth: 2,
            borderColor: '#ffffff'
        }]
    };
}

// ===== EXPORTS =====
window.Charts = {
    createBarChart,
    createLineChart,
    createPieChart,
    generateRandomData,
    formatBarChartData,
    formatLineChartData,
    formatPieChartData,
    updatePortfolioChart,
    updateAssetsChart
};

// Rendre les fonctions disponibles globalement
window.updatePortfolioChart = updatePortfolioChart;
window.updateAssetsChart = updateAssetsChart;
