/**
 * FinancePro - Portfolio JavaScript
 * Gestion des portefeuilles d'investissement
 */

// ===== PORTFOLIO DATA =====
let portfolios = [
    {
        id: 1,
        name: 'Portefeuille Actions US',
        description: 'Portefeuille diversifié d\'actions américaines',
        type: 'actions',
        status: 'actif',
        currency: 'EUR',
        initialAmount: 50000,
        currentValue: 58750,
        roi: 17.5,
        risk: 'modéré',
        createdAt: '2023-01-15',
        lastUpdated: '2024-01-15',
        assets: [
            { name: 'Apple Inc.', symbol: 'AAPL', quantity: 100, value: 18750 },
            { name: 'Microsoft Corp.', symbol: 'MSFT', quantity: 50, value: 18750 },
            { name: 'Tesla Inc.', symbol: 'TSLA', quantity: 200, value: 21250 }
        ]
    },
    {
        id: 2,
        name: 'Portefeuille Obligations',
        description: 'Portefeuille conservateur d\'obligations',
        type: 'obligations',
        status: 'actif',
        currency: 'EUR',
        initialAmount: 100000,
        currentValue: 103500,
        roi: 3.5,
        risk: 'faible',
        createdAt: '2023-03-20',
        lastUpdated: '2024-01-15',
        assets: [
            { name: 'OAT 10 ans', symbol: 'OAT10', quantity: 1000, value: 103500 }
        ]
    },
    {
        id: 3,
        name: 'Portefeuille Mixte',
        description: 'Portefeuille équilibré actions/obligations',
        type: 'mixte',
        status: 'actif',
        currency: 'EUR',
        initialAmount: 75000,
        currentValue: 82500,
        roi: 10.0,
        risk: 'modéré',
        createdAt: '2023-06-10',
        lastUpdated: '2024-01-15',
        assets: [
            { name: 'ETF S&P 500', symbol: 'SPY', quantity: 200, value: 41250 },
            { name: 'Obligations Corporate', symbol: 'CORP', quantity: 500, value: 41250 }
        ]
    },
    {
        id: 4,
        name: 'Portefeuille Tech',
        description: 'Portefeuille spécialisé en technologies',
        type: 'agressif',
        status: 'actif',
        currency: 'EUR',
        initialAmount: 30000,
        currentValue: 37500,
        roi: 25.0,
        risk: 'élevé',
        createdAt: '2023-09-05',
        lastUpdated: '2024-01-15',
        assets: [
            { name: 'NVIDIA Corp.', symbol: 'NVDA', quantity: 100, value: 18750 },
            { name: 'AMD Inc.', symbol: 'AMD', quantity: 300, value: 18750 }
        ]
    },
    {
        id: 5,
        name: 'Portefeuille Conservateur',
        description: 'Portefeuille à faible risque',
        type: 'conservateur',
        status: 'actif',
        currency: 'EUR',
        initialAmount: 150000,
        currentValue: 156000,
        roi: 4.0,
        risk: 'faible',
        createdAt: '2023-02-28',
        lastUpdated: '2024-01-15',
        assets: [
            { name: 'Obligations d\'État', symbol: 'GOVT', quantity: 1500, value: 156000 }
        ]
    }
];

let currentFilters = {
    type: '',
    status: '',
    performance: ''
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.portfolio-management')) {
        initializePortfolioManagement();
    }
});

/**
 * Initialise la gestion des portefeuilles
 */
function initializePortfolioManagement() {
    loadPortfolios();
    setupFilters();
    updatePortfolioStats();
}

/**
 * Charge et affiche les portefeuilles
 */
function loadPortfolios() {
    const grid = document.getElementById('portfolioGrid');
    if (!grid) return;

    grid.innerHTML = '';

    const filteredPortfolios = filterPortfolios(portfolios, currentFilters);

    filteredPortfolios.forEach(portfolio => {
        const portfolioCard = createPortfolioCard(portfolio);
        grid.appendChild(portfolioCard);
    });

    // Afficher un message si aucun portefeuille
    if (filteredPortfolios.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-briefcase"></i>
                <h3>Aucun portefeuille trouvé</h3>
                <p>Aucun portefeuille ne correspond aux critères sélectionnés.</p>
                <button class="btn btn-primary" onclick="clearFilters()">
                    Effacer les filtres
                </button>
            </div>
        `;
    }
}

/**
 * Crée une carte de portefeuille
 */
function createPortfolioCard(portfolio) {
    const card = document.createElement('div');
    card.className = 'portfolio-card';
    card.setAttribute('data-id', portfolio.id);

    const performanceClass = portfolio.roi >= 0 ? 'positive' : 'negative';
    const riskClass = getRiskClass(portfolio.risk);

    card.innerHTML = `
        <div class="portfolio-header">
            <div class="portfolio-info">
                <h3>${portfolio.name}</h3>
                <p class="portfolio-description">${portfolio.description}</p>
            </div>
            <div class="portfolio-actions">
                <button class="btn btn-sm btn-secondary" onclick="editPortfolio(${portfolio.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deletePortfolio(${portfolio.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
        <div class="portfolio-content">
            <div class="portfolio-metrics">
                <div class="metric">
                    <span class="metric-label">Valeur</span>
                    <span class="metric-value">${formatCurrency(portfolio.currentValue)}</span>
                </div>
                <div class="metric">
                    <span class="metric-label">ROI</span>
                    <span class="metric-value ${performanceClass}">${portfolio.roi > 0 ? '+' : ''}${portfolio.roi.toFixed(1)}%</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Risque</span>
                    <span class="metric-value ${riskClass}">${portfolio.risk}</span>
                </div>
            </div>
            <div class="portfolio-details">
                <div class="detail">
                    <i class="fas fa-tag"></i>
                    <span>${portfolio.type}</span>
                </div>
                <div class="detail">
                    <i class="fas fa-circle"></i>
                    <span class="status-${portfolio.status}">${portfolio.status}</span>
                </div>
                <div class="detail">
                    <i class="fas fa-calendar"></i>
                    <span>Créé le ${formatDate(portfolio.createdAt)}</span>
                </div>
            </div>
        </div>
        <div class="portfolio-footer">
            <button class="btn btn-sm btn-primary" onclick="viewPortfolioDetails(${portfolio.id})">
                Voir détails
            </button>
            <button class="btn btn-sm btn-secondary" onclick="addTransaction(${portfolio.id})">
                Ajouter transaction
            </button>
        </div>
    `;

    return card;
}

/**
 * Configure les filtres
 */
function setupFilters() {
    const typeFilter = document.getElementById('typeFilter');
    const statusFilter = document.getElementById('statusFilter');
    const performanceFilter = document.getElementById('performanceFilter');

    if (typeFilter) {
        typeFilter.addEventListener('change', function() {
            currentFilters.type = this.value;
        });
    }

    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            currentFilters.status = this.value;
        });
    }

    if (performanceFilter) {
        performanceFilter.addEventListener('change', function() {
            currentFilters.performance = this.value;
        });
    }
}

/**
 * Applique les filtres
 */
function applyFilters() {
    loadPortfolios();
    updatePortfolioStats();
}

/**
 * Efface les filtres
 */
function clearFilters() {
    currentFilters = {
        type: '',
        status: '',
        performance: ''
    };

    // Réinitialiser les sélecteurs
    const typeFilter = document.getElementById('typeFilter');
    const statusFilter = document.getElementById('statusFilter');
    const performanceFilter = document.getElementById('performanceFilter');

    if (typeFilter) typeFilter.value = '';
    if (statusFilter) statusFilter.value = '';
    if (performanceFilter) performanceFilter.value = '';

    loadPortfolios();
    updatePortfolioStats();
}

/**
 * Filtre les portefeuilles selon les critères
 */
function filterPortfolios(portfolios, filters) {
    return portfolios.filter(portfolio => {
        // Filtre par type
        if (filters.type && portfolio.type !== filters.type) {
            return false;
        }

        // Filtre par statut
        if (filters.status && portfolio.status !== filters.status) {
            return false;
        }

        // Filtre par performance
        if (filters.performance) {
            if (filters.performance === 'positive' && portfolio.roi < 0) {
                return false;
            }
            if (filters.performance === 'negative' && portfolio.roi >= 0) {
                return false;
            }
        }

        return true;
    });
}

/**
 * Met à jour les statistiques des portefeuilles
 */
function updatePortfolioStats() {
    const filteredPortfolios = filterPortfolios(portfolios, currentFilters);
    
    const totalPortfolios = filteredPortfolios.length;
    const totalValue = filteredPortfolios.reduce((sum, p) => sum + p.currentValue, 0);
    const averageROI = filteredPortfolios.length > 0 
        ? filteredPortfolios.reduce((sum, p) => sum + p.roi, 0) / filteredPortfolios.length 
        : 0;
    const averageRisk = calculateAverageRisk(filteredPortfolios);

    // Mettre à jour les cartes de statistiques
    updateStatCard('Total Portefeuilles', totalPortfolios.toString());
    updateStatCard('Valeur Totale', formatLargeCurrency(totalValue));
    updateStatCard('ROI Moyen', `${averageROI.toFixed(1)}%`);
    updateStatCard('Risque Moyen', averageRisk);
}

/**
 * Met à jour une carte de statistique
 */
function updateStatCard(label, value) {
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        const title = card.querySelector('h3');
        const valueElement = card.querySelector('.stat-value');
        
        if (title && title.textContent === label && valueElement) {
            valueElement.textContent = value;
        }
    });
}

/**
 * Calcule le risque moyen
 */
function calculateAverageRisk(portfolios) {
    if (portfolios.length === 0) return 'N/A';

    const riskValues = {
        'faible': 1,
        'modéré': 2,
        'élevé': 3
    };

    const totalRisk = portfolios.reduce((sum, p) => sum + (riskValues[p.risk] || 2), 0);
    const averageRisk = totalRisk / portfolios.length;

    if (averageRisk <= 1.5) return 'Faible';
    if (averageRisk <= 2.5) return 'Modéré';
    return 'Élevé';
}

/**
 * Obtient la classe CSS pour le risque
 */
function getRiskClass(risk) {
    switch (risk.toLowerCase()) {
        case 'faible':
            return 'risk-low';
        case 'modéré':
            return 'risk-medium';
        case 'élevé':
            return 'risk-high';
        default:
            return 'risk-medium';
    }
}

/**
 * Affiche les détails d'un portefeuille
 */
function viewPortfolioDetails(portfolioId) {
    const portfolio = portfolios.find(p => p.id === portfolioId);
    if (!portfolio) {
        showAlert('Portefeuille non trouvé', 'error');
        return;
    }

    // Ici, vous pourriez ouvrir une modal avec les détails complets
    // ou naviguer vers une page de détails
    console.log('Détails du portefeuille:', portfolio);
    showAlert(`Affichage des détails pour ${portfolio.name}`, 'info');
}

/**
 * Édite un portefeuille
 */
function editPortfolio(portfolioId) {
    const portfolio = portfolios.find(p => p.id === portfolioId);
    if (!portfolio) {
        showAlert('Portefeuille non trouvé', 'error');
        return;
    }

    // Ici, vous pourriez ouvrir une modal d'édition
    console.log('Édition du portefeuille:', portfolio);
    showAlert(`Édition de ${portfolio.name}`, 'info');
}

/**
 * Supprime un portefeuille
 */
function deletePortfolio(portfolioId) {
    const portfolio = portfolios.find(p => p.id === portfolioId);
    if (!portfolio) {
        showAlert('Portefeuille non trouvé', 'error');
        return;
    }

    if (confirm(`Êtes-vous sûr de vouloir supprimer le portefeuille "${portfolio.name}" ?`)) {
        portfolios = portfolios.filter(p => p.id !== portfolioId);
        loadPortfolios();
        updatePortfolioStats();
        showAlert('Portefeuille supprimé avec succès', 'success');
    }
}

/**
 * Ajoute une transaction à un portefeuille
 */
function addTransaction(portfolioId) {
    const portfolio = portfolios.find(p => p.id === portfolioId);
    if (!portfolio) {
        showAlert('Portefeuille non trouvé', 'error');
        return;
    }

    // Ouvrir la modal d'ajout de transaction
    if (window.openModal) {
        window.openModal('addTransaction');
    }
}

/**
 * Exporte les portefeuilles
 */
function exportPortfolios() {
    const data = {
        portfolios: portfolios,
        exportDate: new Date().toISOString(),
        filters: currentFilters
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolios-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showAlert('Portefeuilles exportés avec succès !', 'success');
}

/**
 * Rafraîchit les portefeuilles
 */
function refreshPortfolios() {
    showAlert('Actualisation des portefeuilles...', 'info');
    
    // Simuler un rafraîchissement
    setTimeout(() => {
        loadPortfolios();
        updatePortfolioStats();
        showAlert('Portefeuilles actualisés !', 'success');
    }, 1000);
}

// ===== EXPORTS =====
window.Portfolio = {
    loadPortfolios,
    applyFilters,
    clearFilters,
    exportPortfolios,
    refreshPortfolios,
    viewPortfolioDetails,
    editPortfolio,
    deletePortfolio,
    addTransaction
};

// Rendre les fonctions disponibles globalement
window.applyFilters = applyFilters;
window.clearFilters = clearFilters;
window.exportPortfolios = exportPortfolios;
window.refreshPortfolios = refreshPortfolios;
window.viewPortfolioDetails = viewPortfolioDetails;
window.editPortfolio = editPortfolio;
window.deletePortfolio = deletePortfolio;
window.addTransaction = addTransaction;
