/**
 * FinancePro - Main JavaScript File
 * Gestion des fonctionnalités principales de l'application
 */

// ===== GLOBAL VARIABLES =====
let currentUser = {
    id: 1,
    name: 'Jean Dupont',
    email: 'jean.dupont@financepro.com',
    avatar: 'assets/img/avatar.jpg'
};

let appState = {
    sidebarOpen: true,
    currentPage: 'dashboard',
    notifications: []
};

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Initialise l'application
 */
function initializeApp() {
    setupEventListeners();
    setupSidebar();
    setupSearch();
    setupNotifications();
    loadUserData();
    
    // Ajouter la classe fade-in pour l'animation
    document.body.classList.add('fade-in');
}

/**
 * Configure les écouteurs d'événements
 */
function setupEventListeners() {
    // Toggle sidebar
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }

    // Fermer la sidebar en cliquant à l'extérieur sur mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 1024) {
            const sidebar = document.getElementById('sidebar');
            const sidebarToggle = document.getElementById('sidebarToggle');
            
            if (sidebar && !sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                sidebar.classList.remove('open');
                appState.sidebarOpen = false;
            }
        }
    });

    // Gestion du redimensionnement de la fenêtre
    window.addEventListener('resize', handleResize);
}

/**
 * Configure la sidebar
 */
function setupSidebar() {
    const sidebar = document.getElementById('sidebar');
    const navLinks = sidebar.querySelectorAll('.nav-link');
    
    // Marquer le lien actif
    const currentPath = window.location.pathname;
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath || 
            (currentPath === '/' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Gestion des clics sur les liens
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Retirer la classe active de tous les liens
            navLinks.forEach(l => l.classList.remove('active'));
            // Ajouter la classe active au lien cliqué
            this.classList.add('active');
        });
    });
}

/**
 * Configure la barre de recherche
 */
function setupSearch() {
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
    }
}

/**
 * Configure les notifications
 */
function setupNotifications() {
    const notificationIcon = document.querySelector('.notifications');
    if (notificationIcon) {
        notificationIcon.addEventListener('click', showNotifications);
    }
}

/**
 * Charge les données utilisateur
 */
function loadUserData() {
    // Simuler le chargement des données utilisateur
    console.log('Chargement des données utilisateur...');
    
    // Ici, vous pourriez faire un appel API pour récupérer les données
    // Pour l'instant, on utilise les données simulées
    updateUserProfile();
}

/**
 * Met à jour le profil utilisateur dans l'interface
 */
function updateUserProfile() {
    const userName = document.querySelector('.user-name');
    const userAvatar = document.querySelector('.avatar');
    
    if (userName) {
        userName.textContent = currentUser.name;
    }
    
    if (userAvatar) {
        userAvatar.src = currentUser.avatar;
        userAvatar.alt = currentUser.name;
    }
}

/**
 * Bascule l'état de la sidebar
 */
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    appState.sidebarOpen = !appState.sidebarOpen;
    
    if (appState.sidebarOpen) {
        sidebar.classList.add('open');
    } else {
        sidebar.classList.remove('open');
    }
}

/**
 * Gère la recherche
 */
function handleSearch(e) {
    const query = e.target.value.trim();
    
    if (query.length >= 2) {
        // Simuler une recherche en temps réel
        console.log('Recherche:', query);
        // Ici, vous pourriez implémenter une recherche en temps réel
    }
}

/**
 * Effectue une recherche
 */
function performSearch(query) {
    if (query.trim()) {
        console.log('Recherche effectuée:', query);
        // Rediriger vers une page de résultats ou afficher des résultats
        showAlert('Recherche en cours...', 'info');
    }
}

/**
 * Affiche les notifications
 */
function showNotifications() {
    // Simuler l'affichage des notifications
    const notifications = [
        { id: 1, message: 'Nouvelle transaction ajoutée', type: 'info', time: '2 min' },
        { id: 2, message: 'Portefeuille mis à jour', type: 'success', time: '5 min' },
        { id: 3, message: 'Rapport mensuel disponible', type: 'warning', time: '1 heure' }
    ];
    
    // Ici, vous pourriez afficher une modal ou un dropdown avec les notifications
    console.log('Notifications:', notifications);
}

/**
 * Gère le redimensionnement de la fenêtre
 */
function handleResize() {
    if (window.innerWidth > 1024) {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.remove('open');
        appState.sidebarOpen = false;
    }
}

/**
 * Affiche une alerte
 */
function showAlert(message, type = 'info', duration = 5000) {
    const alertContainer = document.createElement('div');
    alertContainer.className = `alert alert-${type}`;
    
    const icon = document.createElement('div');
    icon.className = 'alert-icon';
    
    const icons = {
        info: 'fas fa-info-circle',
        success: 'fas fa-check-circle',
        warning: 'fas fa-exclamation-triangle',
        error: 'fas fa-times-circle'
    };
    
    icon.innerHTML = `<i class="${icons[type]}"></i>`;
    
    const content = document.createElement('div');
    content.className = 'alert-content';
    content.innerHTML = `<div class="alert-message">${message}</div>`;
    
    alertContainer.appendChild(icon);
    alertContainer.appendChild(content);
    
    // Ajouter l'alerte au début du main-content
    const mainContent = document.querySelector('.main-content');
    mainContent.insertBefore(alertContainer, mainContent.firstChild);
    
    // Supprimer l'alerte après la durée spécifiée
    setTimeout(() => {
        alertContainer.remove();
    }, duration);
}

/**
 * Formate un montant en euros
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(amount);
}

/**
 * Formate un pourcentage
 */
function formatPercentage(value) {
    return `${value > 0 ? '+' : ''}${value.toFixed(2)}%`;
}

/**
 * Formate une date
 */
function formatDate(date) {
    return new Intl.DateTimeFormat('fr-FR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(new Date(date));
}

/**
 * Génère un ID unique
 */
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Valide un email
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Valide un numéro de téléphone
 */
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

/**
 * Débounce une fonction
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle une fonction
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== EXPORTS =====
window.FinancePro = {
    showAlert,
    formatCurrency,
    formatPercentage,
    formatDate,
    generateId,
    isValidEmail,
    isValidPhone,
    debounce,
    throttle
};
