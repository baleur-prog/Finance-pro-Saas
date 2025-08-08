/**
 * FinancePro - KPI JavaScript
 * Gestion des indicateurs de performance clés
 */

// ===== KPI DATA =====
let kpiData = {
    roi: {
        current: 12.5,
        previous: 10.2,
        change: 2.3,
        target: 15.0,
        trend: 'up'
    },
    cashFlow: {
        current: 45230,
        previous: 41650,
        change: 8.7,
        target: 50000,
        trend: 'up'
    },
    profitability: {
        current: 18.2,
        previous: 16.7,
        change: 1.5,
        target: 20.0,
        trend: 'up'
    },
    assets: {
        current: 2400000,
        previous: 2280000,
        change: 5.2,
        target: 2500000,
        trend: 'up'
    },
    volatility: {
        current: 8.5,
        previous: 9.2,
        change: -0.7,
        target: 7.0,
        trend: 'down'
    },
    sharpeRatio: {
        current: 1.8,
        previous: 1.6,
        change: 0.2,
        target: 2.0,
        trend: 'up'
    }
};

// ===== KPI FUNCTIONS =====

/**
 * Initialise les KPI
 */
function initializeKPIs() {
    updateKPIDisplay();
    setupKPIAnimations();
    setupKPITooltips();
}

/**
 * Met à jour l'affichage des KPI
 */
function updateKPIDisplay() {
    const kpiCards = document.querySelectorAll('.kpi-card');
    
    kpiCards.forEach(card => {
        const valueElement = card.querySelector('.kpi-value');
        const changeElement = card.querySelector('.kpi-change');
        const iconElement = card.querySelector('.kpi-icon i');
        
        if (valueElement && changeElement) {
            // Identifier le type de KPI basé sur le contenu
            const kpiType = identifyKPIType(card);
            
            if (kpiType && kpiData[kpiType]) {
                const data = kpiData[kpiType];
                
                // Mettre à jour la valeur
                updateKPIValue(valueElement, data.current, kpiType);
                
                // Mettre à jour le changement
                updateKPIChange(changeElement, data.change, data.trend);
                
                // Mettre à jour l'icône si nécessaire
                if (iconElement) {
                    updateKPIIcon(iconElement, data.trend);
                }
                
                // Ajouter des classes CSS pour le style
                updateKPIStyling(card, data);
            }
        }
    });
}

/**
 * Identifie le type de KPI basé sur le contenu de la carte
 */
function identifyKPIType(card) {
    const title = card.querySelector('h3')?.textContent.toLowerCase();
    
    if (title.includes('roi')) return 'roi';
    if (title.includes('cash flow') || title.includes('cashflow')) return 'cashFlow';
    if (title.includes('rentabilité') || title.includes('profitability')) return 'profitability';
    if (title.includes('actifs') || title.includes('assets')) return 'assets';
    if (title.includes('volatilité') || title.includes('volatility')) return 'volatility';
    if (title.includes('sharpe') || title.includes('ratio')) return 'sharpeRatio';
    
    return null;
}

/**
 * Met à jour la valeur d'un KPI
 */
function updateKPIValue(element, value, type) {
    if (!element) return;
    
    let formattedValue;
    
    switch (type) {
        case 'roi':
        case 'profitability':
        case 'volatility':
            formattedValue = `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
            break;
        case 'cashFlow':
            formattedValue = formatCurrency(value);
            break;
        case 'assets':
            formattedValue = formatLargeCurrency(value);
            break;
        case 'sharpeRatio':
            formattedValue = value.toFixed(2);
            break;
        default:
            formattedValue = value.toString();
    }
    
    // Animation de la valeur
    animateValue(element, formattedValue);
}

/**
 * Met à jour le changement d'un KPI
 */
function updateKPIChange(element, change, trend) {
    if (!element) return;
    
    const changeText = `${change > 0 ? '+' : ''}${change.toFixed(1)}% vs mois dernier`;
    
    element.textContent = changeText;
    element.className = `kpi-change ${trend === 'up' ? 'positive' : 'negative'}`;
}

/**
 * Met à jour l'icône d'un KPI
 */
function updateKPIIcon(iconElement, trend) {
    if (!iconElement) return;
    
    const iconClass = trend === 'up' ? 'fas fa-arrow-up' : 'fas fa-arrow-down';
    iconElement.className = iconClass;
}

/**
 * Met à jour le style d'un KPI
 */
function updateKPIStyling(card, data) {
    // Retirer les anciennes classes
    card.classList.remove('kpi-trend-up', 'kpi-trend-down', 'kpi-target-met', 'kpi-target-missed');
    
    // Ajouter les nouvelles classes
    if (data.trend === 'up') {
        card.classList.add('kpi-trend-up');
    } else {
        card.classList.add('kpi-trend-down');
    }
    
    // Vérifier si l'objectif est atteint
    if (data.current >= data.target) {
        card.classList.add('kpi-target-met');
    } else {
        card.classList.add('kpi-target-missed');
    }
}

/**
 * Anime la valeur d'un KPI
 */
function animateValue(element, newValue) {
    const currentValue = element.textContent;
    
    // Si la valeur n'a pas changé, ne pas animer
    if (currentValue === newValue) return;
    
    // Animation simple avec fade
    element.style.opacity = '0.5';
    
    setTimeout(() => {
        element.textContent = newValue;
        element.style.opacity = '1';
    }, 150);
}

/**
 * Configure les animations des KPI
 */
function setupKPIAnimations() {
    const kpiCards = document.querySelectorAll('.kpi-card');
    
    kpiCards.forEach((card, index) => {
        // Animation d'entrée avec délai
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

/**
 * Configure les tooltips des KPI
 */
function setupKPITooltips() {
    const kpiCards = document.querySelectorAll('.kpi-card');
    
    kpiCards.forEach(card => {
        const kpiType = identifyKPIType(card);
        
        if (kpiType && kpiData[kpiType]) {
            const data = kpiData[kpiType];
            const tooltip = createKPITooltip(data, kpiType);
            
            card.addEventListener('mouseenter', () => {
                showKPITooltip(card, tooltip);
            });
            
            card.addEventListener('mouseleave', () => {
                hideKPITooltip(card);
            });
        }
    });
}

/**
 * Crée un tooltip pour un KPI
 */
function createKPITooltip(data, type) {
    const tooltipContent = {
        roi: {
            title: 'Return on Investment',
            description: 'Rendement sur investissement total',
            target: `Objectif: ${data.target}%`
        },
        cashFlow: {
            title: 'Cash Flow',
            description: 'Flux de trésorerie mensuel',
            target: `Objectif: ${formatCurrency(data.target)}`
        },
        profitability: {
            title: 'Taux de Rentabilité',
            description: 'Rentabilité globale du portefeuille',
            target: `Objectif: ${data.target}%`
        },
        assets: {
            title: 'Actifs sous Gestion',
            description: 'Valeur totale des actifs gérés',
            target: `Objectif: ${formatLargeCurrency(data.target)}`
        },
        volatility: {
            title: 'Volatilité',
            description: 'Mesure du risque du portefeuille',
            target: `Objectif: ${data.target}%`
        },
        sharpeRatio: {
            title: 'Ratio de Sharpe',
            description: 'Rendement ajusté au risque',
            target: `Objectif: ${data.target}`
        }
    };
    
    return tooltipContent[type] || {
        title: 'KPI',
        description: 'Indicateur de performance',
        target: 'Objectif non défini'
    };
}

/**
 * Affiche le tooltip d'un KPI
 */
function showKPITooltip(card, tooltip) {
    // Supprimer l'ancien tooltip s'il existe
    hideKPITooltip(card);
    
    const tooltipElement = document.createElement('div');
    tooltipElement.className = 'kpi-tooltip';
    tooltipElement.innerHTML = `
        <div class="tooltip-header">
            <h4>${tooltip.title}</h4>
        </div>
        <div class="tooltip-content">
            <p>${tooltip.description}</p>
            <p class="tooltip-target">${tooltip.target}</p>
        </div>
    `;
    
    card.appendChild(tooltipElement);
    
    // Positionner le tooltip
    setTimeout(() => {
        tooltipElement.classList.add('active');
    }, 10);
}

/**
 * Cache le tooltip d'un KPI
 */
function hideKPITooltip(card) {
    const tooltip = card.querySelector('.kpi-tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

/**
 * Formate un montant en devise pour les grandes valeurs
 */
function formatLargeCurrency(amount) {
    if (amount >= 1000000) {
        return `€${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
        return `€${(amount / 1000).toFixed(1)}K`;
    } else {
        return formatCurrency(amount);
    }
}

/**
 * Calcule le ROI
 */
function calculateROI(initialInvestment, currentValue) {
    if (initialInvestment === 0) return 0;
    return ((currentValue - initialInvestment) / initialInvestment) * 100;
}

/**
 * Calcule le ratio de Sharpe
 */
function calculateSharpeRatio(returns, riskFreeRate = 0.02) {
    if (returns.length === 0) return 0;
    
    const avgReturn = returns.reduce((sum, ret) => sum + ret, 0) / returns.length;
    const variance = returns.reduce((sum, ret) => sum + Math.pow(ret - avgReturn, 2), 0) / returns.length;
    const stdDev = Math.sqrt(variance);
    
    if (stdDev === 0) return 0;
    
    return (avgReturn - riskFreeRate) / stdDev;
}

/**
 * Calcule la volatilité
 */
function calculateVolatility(returns) {
    if (returns.length === 0) return 0;
    
    const avgReturn = returns.reduce((sum, ret) => sum + ret, 0) / returns.length;
    const variance = returns.reduce((sum, ret) => sum + Math.pow(ret - avgReturn, 2), 0) / returns.length;
    
    return Math.sqrt(variance) * Math.sqrt(12); // Annualisé
}

/**
 * Met à jour les données KPI avec de nouvelles valeurs
 */
function updateKPIData(newData) {
    kpiData = { ...kpiData, ...newData };
    updateKPIDisplay();
}

/**
 * Récupère les données KPI actuelles
 */
function getKPIData() {
    return kpiData;
}

/**
 * Exporte les données KPI
 */
function exportKPIData() {
    const data = {
        kpis: kpiData,
        exportDate: new Date().toISOString(),
        version: '1.0'
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kpi-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showAlert('Données KPI exportées avec succès !', 'success');
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.kpi-grid')) {
        initializeKPIs();
    }
});

// ===== EXPORTS =====
window.KPI = {
    initializeKPIs,
    updateKPIDisplay,
    updateKPIData,
    getKPIData,
    exportKPIData,
    calculateROI,
    calculateSharpeRatio,
    calculateVolatility,
    formatLargeCurrency
};
