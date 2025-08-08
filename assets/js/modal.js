/**
 * FinancePro - Modal JavaScript
 * Gestion des modales et formulaires
 */

// ===== MODAL TEMPLATES =====
const modalTemplates = {
    addPortfolio: {
        title: 'Nouveau Portefeuille',
        content: `
            <form id="addPortfolioForm">
                <div class="form-group">
                    <label for="portfolioName" class="form-label">Nom du Portefeuille</label>
                    <input type="text" id="portfolioName" class="form-input" placeholder="Ex: Portefeuille Actions US" required>
                </div>
                <div class="form-group">
                    <label for="portfolioDescription" class="form-label">Description</label>
                    <textarea id="portfolioDescription" class="form-input form-textarea" placeholder="Description du portefeuille..."></textarea>
                </div>
                <div class="form-group">
                    <label for="portfolioType" class="form-label">Type de Portefeuille</label>
                    <select id="portfolioType" class="form-input form-select" required>
                        <option value="">Sélectionner un type</option>
                        <option value="actions">Actions</option>
                        <option value="obligations">Obligations</option>
                        <option value="mixte">Mixte</option>
                        <option value="conservateur">Conservateur</option>
                        <option value="agressif">Agressif</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="portfolioAmount" class="form-label">Montant Initial (€)</label>
                    <input type="number" id="portfolioAmount" class="form-input" placeholder="0.00" min="0" step="0.01" required>
                </div>
                <div class="form-group">
                    <label for="portfolioCurrency" class="form-label">Devise</label>
                    <select id="portfolioCurrency" class="form-input form-select" required>
                        <option value="EUR">EUR (€)</option>
                        <option value="USD">USD ($)</option>
                        <option value="GBP">GBP (£)</option>
                        <option value="CHF">CHF (Fr)</option>
                    </select>
                </div>
            </form>
        `,
        buttons: [
            { text: 'Annuler', class: 'btn-secondary', action: 'close' },
            { text: 'Créer', class: 'btn-primary', action: 'submit' }
        ]
    },
    
    addTransaction: {
        title: 'Nouvelle Transaction',
        content: `
            <form id="addTransactionForm">
                <div class="form-group">
                    <label for="transactionType" class="form-label">Type de Transaction</label>
                    <select id="transactionType" class="form-input form-select" required>
                        <option value="">Sélectionner un type</option>
                        <option value="buy">Achat</option>
                        <option value="sell">Vente</option>
                        <option value="transfer">Transfert</option>
                        <option value="dividend">Dividende</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="transactionPortfolio" class="form-label">Portefeuille</label>
                    <select id="transactionPortfolio" class="form-input form-select" required>
                        <option value="">Sélectionner un portefeuille</option>
                        <option value="1">Portefeuille Actions US</option>
                        <option value="2">Portefeuille Obligations</option>
                        <option value="3">Portefeuille Mixte</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="transactionAsset" class="form-label">Actif</label>
                    <input type="text" id="transactionAsset" class="form-input" placeholder="Ex: Apple Inc. (AAPL)" required>
                </div>
                <div class="form-group">
                    <label for="transactionAmount" class="form-label">Montant (€)</label>
                    <input type="number" id="transactionAmount" class="form-input" placeholder="0.00" min="0" step="0.01" required>
                </div>
                <div class="form-group">
                    <label for="transactionQuantity" class="form-label">Quantité</label>
                    <input type="number" id="transactionQuantity" class="form-input" placeholder="0" min="0" step="0.01">
                </div>
                <div class="form-group">
                    <label for="transactionDate" class="form-label">Date de Transaction</label>
                    <input type="datetime-local" id="transactionDate" class="form-input" required>
                </div>
                <div class="form-group">
                    <label for="transactionNotes" class="form-label">Notes</label>
                    <textarea id="transactionNotes" class="form-input form-textarea" placeholder="Notes supplémentaires..."></textarea>
                </div>
            </form>
        `,
        buttons: [
            { text: 'Annuler', class: 'btn-secondary', action: 'close' },
            { text: 'Enregistrer', class: 'btn-primary', action: 'submit' }
        ]
    },
    
    addInvestment: {
        title: 'Nouvel Investissement',
        content: `
            <form id="addInvestmentForm">
                <div class="form-group">
                    <label for="investmentType" class="form-label">Type d'Investissement</label>
                    <select id="investmentType" class="form-input form-select" required>
                        <option value="">Sélectionner un type</option>
                        <option value="action">Action</option>
                        <option value="obligation">Obligation</option>
                        <option value="etf">ETF</option>
                        <option value="fonds">Fonds Commun</option>
                        <option value="immobilier">Immobilier</option>
                        <option value="commodite">Commodité</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="investmentName" class="form-label">Nom de l'Investissement</label>
                    <input type="text" id="investmentName" class="form-input" placeholder="Ex: Apple Inc." required>
                </div>
                <div class="form-group">
                    <label for="investmentSymbol" class="form-label">Symbole</label>
                    <input type="text" id="investmentSymbol" class="form-input" placeholder="Ex: AAPL">
                </div>
                <div class="form-group">
                    <label for="investmentAmount" class="form-label">Montant Investi (€)</label>
                    <input type="number" id="investmentAmount" class="form-input" placeholder="0.00" min="0" step="0.01" required>
                </div>
                <div class="form-group">
                    <label for="investmentDate" class="form-label">Date d'Investissement</label>
                    <input type="date" id="investmentDate" class="form-input" required>
                </div>
                <div class="form-group">
                    <label for="investmentRisk" class="form-label">Niveau de Risque</label>
                    <select id="investmentRisk" class="form-input form-select" required>
                        <option value="">Sélectionner un niveau</option>
                        <option value="faible">Faible</option>
                        <option value="modere">Modéré</option>
                        <option value="eleve">Élevé</option>
                        <option value="tres-eleve">Très Élevé</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="investmentDescription" class="form-label">Description</label>
                    <textarea id="investmentDescription" class="form-input form-textarea" placeholder="Description de l'investissement..."></textarea>
                </div>
            </form>
        `,
        buttons: [
            { text: 'Annuler', class: 'btn-secondary', action: 'close' },
            { text: 'Ajouter', class: 'btn-primary', action: 'submit' }
        ]
    }
};

// ===== MODAL FUNCTIONS =====

/**
 * Ouvre une modal
 */
function openModal(modalType) {
    const modalOverlay = document.getElementById('modalOverlay');
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    if (!modalOverlay || !modal || !modalTitle || !modalBody) {
        console.error('Éléments de modal manquants');
        return;
    }
    
    const template = modalTemplates[modalType];
    if (!template) {
        console.error(`Template de modal non trouvé: ${modalType}`);
        return;
    }
    
    // Configurer la modal
    modalTitle.textContent = template.title;
    modalBody.innerHTML = template.content;
    
    // Ajouter les boutons
    const modalFooter = modal.querySelector('.modal-footer');
    if (modalFooter) {
        modalFooter.innerHTML = '';
        template.buttons.forEach(button => {
            const btn = document.createElement('button');
            btn.className = `btn ${button.class}`;
            btn.textContent = button.text;
            btn.onclick = () => handleModalAction(button.action, modalType);
            modalFooter.appendChild(btn);
        });
    }
    
    // Afficher la modal
    modalOverlay.classList.add('active');
    
    // Focus sur le premier input
    setTimeout(() => {
        const firstInput = modalBody.querySelector('input, select, textarea');
        if (firstInput) {
            firstInput.focus();
        }
    }, 100);
}

/**
 * Ferme la modal
 */
function closeModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
    }
}

/**
 * Gère les actions de la modal
 */
function handleModalAction(action, modalType) {
    switch (action) {
        case 'close':
            closeModal();
            break;
        case 'submit':
            handleModalSubmit(modalType);
            break;
        default:
            console.log('Action non reconnue:', action);
    }
}

/**
 * Gère la soumission des formulaires de modal
 */
function handleModalSubmit(modalType) {
    const form = document.getElementById(`${modalType}Form`);
    if (!form) {
        console.error(`Formulaire non trouvé: ${modalType}Form`);
        return;
    }
    
    // Valider le formulaire
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Récupérer les données du formulaire
    const formData = new FormData(form);
    const data = {};
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    // Traiter selon le type de modal
    switch (modalType) {
        case 'addPortfolio':
            handleAddPortfolio(data);
            break;
        case 'addTransaction':
            handleAddTransaction(data);
            break;
        case 'addInvestment':
            handleAddInvestment(data);
            break;
        default:
            console.error(`Type de modal non géré: ${modalType}`);
    }
}

/**
 * Gère l'ajout d'un portefeuille
 */
function handleAddPortfolio(data) {
    // Simuler l'ajout d'un portefeuille
    console.log('Ajout du portefeuille:', data);
    
    // Ici, vous feriez un appel API pour sauvegarder le portefeuille
    showAlert('Portefeuille créé avec succès !', 'success');
    
    // Fermer la modal
    closeModal();
    
    // Rafraîchir les données si nécessaire
    if (window.refreshDashboard) {
        window.refreshDashboard();
    }
}

/**
 * Gère l'ajout d'une transaction
 */
function handleAddTransaction(data) {
    // Simuler l'ajout d'une transaction
    console.log('Ajout de la transaction:', data);
    
    // Ici, vous feriez un appel API pour sauvegarder la transaction
    showAlert('Transaction enregistrée avec succès !', 'success');
    
    // Fermer la modal
    closeModal();
    
    // Rafraîchir les données si nécessaire
    if (window.loadRecentTransactions) {
        window.loadRecentTransactions();
    }
}

/**
 * Gère l'ajout d'un investissement
 */
function handleAddInvestment(data) {
    // Simuler l'ajout d'un investissement
    console.log('Ajout de l\'investissement:', data);
    
    // Ici, vous feriez un appel API pour sauvegarder l'investissement
    showAlert('Investissement ajouté avec succès !', 'success');
    
    // Fermer la modal
    closeModal();
    
    // Rafraîchir les données si nécessaire
    if (window.refreshDashboard) {
        window.refreshDashboard();
    }
}

/**
 * Valide un formulaire
 */
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    // Validation personnalisée si nécessaire
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

/**
 * Nettoie un formulaire
 */
function clearForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    form.reset();
    
    // Retirer les classes d'erreur
    const inputs = form.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.classList.remove('error', 'success');
    });
}

/**
 * Affiche une erreur de validation
 */
function showValidationError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    
    field.classList.add('error');
    
    // Supprimer l'ancien message d'erreur s'il existe
    const existingError = field.parentNode.querySelector('.form-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Ajouter le nouveau message d'erreur
    const errorElement = document.createElement('div');
    errorElement.className = 'form-error';
    errorElement.textContent = message;
    field.parentNode.appendChild(errorElement);
}

/**
 * Supprime une erreur de validation
 */
function clearValidationError(fieldId) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    
    field.classList.remove('error');
    
    const errorElement = field.parentNode.querySelector('.form-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', function() {
    // Fermer la modal en cliquant sur l'overlay
    const modalOverlay = document.getElementById('modalOverlay');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }
    
    // Fermer la modal avec la touche Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
});

// ===== EXPORTS =====
window.Modal = {
    openModal,
    closeModal,
    validateForm,
    clearForm,
    showValidationError,
    clearValidationError
};

// Rendre les fonctions disponibles globalement
window.openModal = openModal;
window.closeModal = closeModal;
