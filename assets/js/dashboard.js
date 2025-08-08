/**
 * FinancePro - Dashboard JavaScript
 * Gestion du tableau de bord et des KPI
 */

// ===== DASHBOARD DATA =====
let dashboardData = {
    kpis: {
        roi: {
            current: 12.5,
            previous: 10.2,
            change: 2.3
        },
        cashFlow: {
            current: 45230,
            previous: 41650,
            change: 8.7
        },
        profitability: {
            current: 18.2,
            previous: 16.7,
            change: 1.5
        },
        assets: {
            current: 2400000,
            previous: 2280000,
            change: 5.2
        }
    },
    recentTransactions: [],
    portfolioPerformance: [],
    assetAllocation: []
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.dashboard')) {
        initializeDashboard();
    }
});

/**
 * Initialise le tableau de bord
 */
function initializeDashboard() {
    loadDashboardData();
    setupChartControls();
    setupKPIUpdates();
    loadRecentTransactions();
}

/**
 * Charge les données du tableau de bord
 */
function loadDashboardData() {
    // Simuler le chargement des données depuis une API
    console.log('Chargement des données du tableau de bord...');
    
    // Données simulées pour les transactions récentes
    dashboardData.recentTransactions = [
        {
            id: 1,
            date: new Date('2024-01-15T10:30:00'),
            type: 'buy',
            description: 'Achat Apple Inc.',
            amount: 5000,
            status: 'completed'
        },
        {
            id: 2,
            date: new Date('2024-01-15T09:15:00'),
            type: 'sell',
            description: 'Vente Tesla Inc.',
            amount: 3200,
            status: 'completed'
        },
        {
            id: 3,
            date: new Date('2024-01-14T16:45:00'),
            type: 'transfer',
            description: 'Transfert vers compte épargne',
            amount: 10000,
            status: 'pending'
        },
        {
            id: 4,
            date: new Date('2024-01-14T14:20:00'),
            type: 'buy',
            description: 'Achat ETF S&P 500',
            amount: 7500,
            status: 'completed'
        },
        {
            id: 5,
            date: new Date('2024-01-13T11:30:00'),
            type: 'sell',
            description: 'Vente Microsoft Corp.',
            amount: 4200,
            status: 'failed'
        }
    ];

    // Données simulées pour la performance des portefeuilles
    dashboardData.portfolioPerformance = [
        { date: '2024-01-01', value: 100 },
        { date: '2024-01-02', value: 102.5 },
        { date: '2024-01-03', value: 101.8 },
        { date: '2024-01-04', value: 104.2 },
        { date: '2024-01-05', value: 103.9 },
        { date: '2024-01-06', value: 106.1 },
        { date: '2024-01-07', value: 105.7 },
        { date: '2024-01-08', value: 108.3 },
        { date: '2024-01-09', value: 107.5 },
        { date: '2024-01-10', value: 110.2 },
        { date: '2024-01-11', value: 109.8 },
        { date: '2024-01-12', value: 112.5 },
        { date: '2024-01-13', value: 111.9 },
        { date: '2024-01-14', value: 114.3 },
        { date: '2024-01-15', value: 112.5 }
    ];

    // Données simulées pour la répartition des actifs
    dashboardData.assetAllocation = [
        { category: 'Actions', value: 45, color: '#3b82f6' },
        { category: 'Obligations', value: 25, color: '#10b981' },
        { category: 'Immobilier', value: 15, color: '#f59e0b' },
        { category: 'Liquidités', value: 10, color: '#8b5cf6' },
        { category: 'Commodités', value: 5, color: '#ef4444' }
    ];

    updateKPIDisplay();
}

/**
 * Configure les contrôles des graphiques
 */
function setupChartControls() {
    // Contrôle de la période pour le graphique de performance
    const periodSelect = document.getElementById('portfolioChartPeriod');
    if (periodSelect) {
        periodSelect.addEventListener('change', function() {
            updatePortfolioChart(this.value);
        });
    }

    // Contrôles du type de graphique pour les actifs
    const chartTypeBtns = document.querySelectorAll('.chart-type-btn');
    chartTypeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            updateAssetsChart(type);
            
            // Mettre à jour les boutons actifs
            chartTypeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

/**
 * Configure les mises à jour des KPI
 */
function setupKPIUpdates() {
    // Mettre à jour les KPI toutes les 30 secondes (simulation)
    setInterval(() => {
        updateKPIDisplay();
    }, 30000);
}

/**
 * Met à jour l'affichage des KPI
 */
function updateKPIDisplay() {
    const kpiCards = document.querySelectorAll('.kpi-card');
    
    kpiCards.forEach(card => {
        const valueElement = card.querySelector('.kpi-value');
        const changeElement = card.querySelector('.kpi-change');
        
        if (valueElement && changeElement) {
            // Simuler des variations mineures pour l'effet dynamique
            const currentValue = parseFloat(valueElement.textContent.replace(/[^\d.-]/g, ''));
            const variation = (Math.random() - 0.5) * 0.1; // Variation de ±0.05%
            
            // Mettre à jour seulement si la variation est significative
            if (Math.abs(variation) > 0.01) {
                const newValue = currentValue + variation;
                
                if (valueElement.textContent.includes('%')) {
                    valueElement.textContent = `${newValue > 0 ? '+' : ''}${newValue.toFixed(1)}%`;
                } else if (valueElement.textContent.includes('€')) {
                    valueElement.textContent = formatCurrency(newValue);
                } else {
                    valueElement.textContent = `${newValue.toFixed(1)}%`;
                }
            }
        }
    });
}

/**
 * Charge les transactions récentes
 */
function loadRecentTransactions() {
    const tableBody = document.getElementById('transactionsTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    dashboardData.recentTransactions.forEach(transaction => {
        const row = document.createElement('tr');
        
        const typeIcon = {
            buy: 'fas fa-arrow-up',
            sell: 'fas fa-arrow-down',
            transfer: 'fas fa-exchange-alt'
        };

        const typeClass = {
            buy: 'buy',
            sell: 'sell',
            transfer: 'transfer'
        };

        const statusClass = {
            completed: 'completed',
            pending: 'pending',
            failed: 'failed'
        };

        row.innerHTML = `
            <td>${formatDate(transaction.date)}</td>
            <td>
                <span class="transaction-type ${typeClass[transaction.type]}">
                    <i class="${typeIcon[transaction.type]}"></i>
                    ${transaction.type.toUpperCase()}
                </span>
            </td>
            <td>${transaction.description}</td>
            <td class="transaction-amount ${transaction.type === 'buy' ? 'negative' : 'positive'}">
                ${transaction.type === 'buy' ? '-' : '+'}${formatCurrency(transaction.amount)}
            </td>
            <td>
                <span class="transaction-status ${statusClass[transaction.status]}">
                    ${transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                </span>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

/**
 * Met à jour le graphique de performance des portefeuilles
 */
function updatePortfolioChart(period = 30) {
    // Cette fonction sera implémentée dans charts.js
    if (window.updatePortfolioChart) {
        window.updatePortfolioChart(period);
    }
}

/**
 * Met à jour le graphique de répartition des actifs
 */
function updateAssetsChart(type = 'pie') {
    // Cette fonction sera implémentée dans charts.js
    if (window.updateAssetsChart) {
        window.updateAssetsChart(type);
    }
}

/**
 * Génère un rapport
 */
function generateReport() {
    showAlert('Génération du rapport en cours...', 'info');
    
    // Simuler la génération d'un rapport
    setTimeout(() => {
        showAlert('Rapport généré avec succès !', 'success');
        
        // Ici, vous pourriez télécharger le rapport ou l'ouvrir dans une nouvelle fenêtre
        console.log('Rapport généré:', {
            date: new Date(),
            kpis: dashboardData.kpis,
            transactions: dashboardData.recentTransactions.length,
            performance: dashboardData.portfolioPerformance
        });
    }, 2000);
}

/**
 * Ouvre une modal pour ajouter un portefeuille
 */
function openAddPortfolioModal() {
    if (window.openModal) {
        window.openModal('addPortfolio');
    }
}

/**
 * Ouvre une modal pour ajouter une transaction
 */
function openAddTransactionModal() {
    if (window.openModal) {
        window.openModal('addTransaction');
    }
}

/**
 * Ouvre une modal pour ajouter un investissement
 */
function openAddInvestmentModal() {
    if (window.openModal) {
        window.openModal('addInvestment');
    }
}

/**
 * Rafraîchit les données du tableau de bord
 */
function refreshDashboard() {
    showAlert('Actualisation des données...', 'info');
    
    // Simuler un rafraîchissement
    setTimeout(() => {
        loadDashboardData();
        showAlert('Données actualisées !', 'success');
    }, 1000);
}

/**
 * Exporte les données du tableau de bord
 */
function exportDashboardData() {
    const data = {
        kpis: dashboardData.kpis,
        transactions: dashboardData.recentTransactions,
        performance: dashboardData.portfolioPerformance,
        allocation: dashboardData.assetAllocation,
        exportDate: new Date()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dashboard-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showAlert('Données exportées avec succès !', 'success');
}

// ===== EXPORTS =====
window.Dashboard = {
    refreshDashboard,
    exportDashboardData,
    generateReport,
    openAddPortfolioModal,
    openAddTransactionModal,
    openAddInvestmentModal
};
