// Global State
let allPlayers = [];
let selectedPlayers = [];
let userCoins = 0;
const COIN_INCREMENT = 5000000; // 5 million per click
const MAX_PLAYERS = 6;

// DOM Elements
const coinAmountEl = document.getElementById('coinAmount');
const claimCreditBtn = document.getElementById('claimCreditBtn');
const availableBtn = document.getElementById('availableBtn');
const selectedBtn = document.getElementById('selectedBtn');
const selectedCountEl = document.getElementById('selectedCount');
const availablePlayersEl = document.getElementById('availablePlayers');
const selectedPlayersEl = document.getElementById('selectedPlayers');
const sectionTitleEl = document.getElementById('sectionTitle');
const addMoreBtn = document.getElementById('addMoreBtn');
const newsletterForm = document.getElementById('newsletterForm');
const emailInput = document.getElementById('emailInput');

// Toast Notification Helper
function showToast(message, type = 'success') {
    const backgroundColor = type === 'success' ? 
        'linear-gradient(to right, #4CAF50, #45a049)' : 
        type === 'error' ? 
        'linear-gradient(to right, #f44336, #da190b)' : 
        type === 'warning' ? 
        'linear-gradient(to right, #ff9800, #fb8c00)' :
        'linear-gradient(to right, #2196F3, #0b7dda)';

    Toastify({
        text: message,
        duration: 3000,
        gravity: 'top',
        position: 'right',
        stopOnFocus: true,
        style: {
            background: backgroundColor,
            borderRadius: '8px',
            fontSize: '16px',
            padding: '16px 24px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
        }
    }).showToast();
}

// Update Coin Display
function updateCoinDisplay() {
    coinAmountEl.textContent = userCoins.toLocaleString();
}

// Update Selected Count
function updateSelectedCount() {
    selectedCountEl.textContent = selectedPlayers.length;
}

// Get Virtual Coins Button Handler
claimCreditBtn.addEventListener('click', () => {
    userCoins += COIN_INCREMENT;
    updateCoinDisplay();
    showToast(`🎉 ${COIN_INCREMENT.toLocaleString()} virtual coins added to your account!`, 'success');
});

// Fetch and Load Players
async function loadPlayers() {
    try {
        const response = await fetch('players.json');
        allPlayers = await response.json();
        displayAvailablePlayers();
    } catch (error) {
        console.error('Error loading players:', error);
        showToast('Failed to load players. Please refresh the page.', 'error');
    }
}

// Format Price
function formatPrice(price) {
    if (price >= 1000000) {
        return `$${(price / 1000000).toFixed(1)}M`;
    }
    return `$${price.toLocaleString()}`;
}

// Create Player Card
function createPlayerCard(player) {
    const isSelected = selectedPlayers.some(p => p.playerId === player.playerId);
    
    const card = document.createElement('div');
    card.className = 'player-card slide-up';
    card.innerHTML = `
        <div class="player-header">
            <img src="${player.image}" alt="${player.name}" class="player-image" 
                 onerror="this.src='https://via.placeholder.com/80?text=${player.name.charAt(0)}'">
            <div class="player-basic-info">
                <h3>${player.name}</h3>
                <p class="player-country">
                    <i class="fas fa-flag"></i>
                    ${player.country}
                </p>
            </div>
        </div>
        <div class="player-details">
            <div class="detail-row">
                <span class="detail-label">Role:</span>
                <span class="role-badge">${player.role}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Batting:</span>
                <span class="detail-value">${player.battingType}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Bowling:</span>
                <span class="detail-value">${player.bowlingType}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Price:</span>
                <span class="price">${formatPrice(player.biddingPrice)}</span>
            </div>
        </div>
        <button class="btn-choose ${isSelected ? 'selected' : ''}" 
                data-player-id="${player.playerId}"
                ${isSelected ? 'disabled' : ''}>
            <i class="fas fa-${isSelected ? 'check-circle' : 'user-plus'}"></i>
            ${isSelected ? 'Selected' : 'Choose Player'}
        </button>
    `;
    
    // Add event listener to the button
    const chooseBtn = card.querySelector('.btn-choose');
    if (!isSelected) {
        chooseBtn.addEventListener('click', () => handleChoosePlayer(player));
    }
    
    return card;
}

// Display Available Players
function displayAvailablePlayers() {
    availablePlayersEl.innerHTML = '';
    
    allPlayers.forEach(player => {
        const card = createPlayerCard(player);
        availablePlayersEl.appendChild(card);
    });
}

// Handle Choose Player
function handleChoosePlayer(player) {
    // Validation 1: Check if already selected
    if (selectedPlayers.some(p => p.playerId === player.playerId)) {
        showToast('⚠️ This player is already selected!', 'warning');
        return;
    }
    
    // Validation 2: Check if max players reached
    if (selectedPlayers.length >= MAX_PLAYERS) {
        showToast(`❌ You can only select maximum ${MAX_PLAYERS} players!`, 'error');
        return;
    }
    
    // Validation 3: Check if user has enough coins
    if (userCoins < player.biddingPrice) {
        showToast('💰 Insufficient coins! Get more virtual coins to buy this player.', 'error');
        return;
    }
    
    // Deduct coins and add player
    userCoins -= player.biddingPrice;
    selectedPlayers.push(player);
    
    // Update UI
    updateCoinDisplay();
    updateSelectedCount();
    displayAvailablePlayers(); // Refresh to show updated button states
    
    showToast(`✅ ${player.name} added to your team!`, 'success');
}

// Create Selected Player Card
function createSelectedPlayerCard(player) {
    const card = document.createElement('div');
    card.className = 'selected-player-card fade-in';
    card.innerHTML = `
        <div class="selected-player-info">
            <img src="${player.image}" alt="${player.name}" class="player-image"
                 onerror="this.src='https://via.placeholder.com/70?text=${player.name.charAt(0)}'">
            <div class="selected-player-details">
                <h3>${player.name}</h3>
                <p>${player.role} • ${player.country}</p>
            </div>
        </div>
        <div class="selected-player-price">
            ${formatPrice(player.biddingPrice)}
        </div>
        <button class="btn-remove" data-player-id="${player.playerId}">
            <i class="fas fa-trash-alt"></i>
            Remove
        </button>
    `;
    
    // Add remove event listener
    const removeBtn = card.querySelector('.btn-remove');
    removeBtn.addEventListener('click', () => handleRemovePlayer(player));
    
    return card;
}

// Display Selected Players
function displaySelectedPlayers() {
    const listContainer = selectedPlayersEl.querySelector('.selected-players-list');
    listContainer.innerHTML = '';
    
    if (selectedPlayers.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-users"></i>
                <h3>No Players Selected</h3>
                <p>Click "Add More Player" to start building your dream team!</p>
            </div>
        `;
    } else {
        selectedPlayers.forEach(player => {
            const card = createSelectedPlayerCard(player);
            listContainer.appendChild(card);
        });
    }
}

// Handle Remove Player
function handleRemovePlayer(player) {
    // Remove player from selected list
    selectedPlayers = selectedPlayers.filter(p => p.playerId !== player.playerId);
    
    // Refund coins
    userCoins += player.biddingPrice;
    
    // Update UI
    updateCoinDisplay();
    updateSelectedCount();
    displaySelectedPlayers();
    
    // If we're showing available players view, refresh it to update button states
    if (!selectedPlayersEl.classList.contains('hidden')) {
        displayAvailablePlayers();
    }
    
    showToast(`🔄 ${player.name} removed from your team!`, 'info');
}

// Toggle Between Views
function showAvailablePlayers() {
    availablePlayersEl.style.display = 'grid';
    selectedPlayersEl.classList.add('hidden');
    availableBtn.classList.add('active');
    selectedBtn.classList.remove('active');
    sectionTitleEl.textContent = 'Available Players';
    displayAvailablePlayers(); // Refresh to show current states
}

function showSelectedPlayers() {
    availablePlayersEl.style.display = 'none';
    selectedPlayersEl.classList.remove('hidden');
    availableBtn.classList.remove('active');
    selectedBtn.classList.add('active');
    sectionTitleEl.textContent = `Selected Players (${selectedPlayers.length}/${MAX_PLAYERS})`;
    displaySelectedPlayers();
}

// Event Listeners for Toggle Buttons
availableBtn.addEventListener('click', showAvailablePlayers);
selectedBtn.addEventListener('click', showSelectedPlayers);
addMoreBtn.addEventListener('click', showAvailablePlayers);

// Newsletter Form Handler
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    
    if (email) {
        // Check if already subscribed (LocalStorage)
        const existingEmail = localStorage.getItem('subscribedEmail');
        
        if (existingEmail === email) {
            showToast(`Welcome back, ${email}! You're already subscribed.`, 'info');
        } else {
            // Store email in LocalStorage
            localStorage.setItem('subscribedEmail', email);
            showToast(`🎉 Thank you for subscribing, ${email}!`, 'success');
        }
        
        emailInput.value = '';
    }
});

// Check for existing subscription on load
window.addEventListener('load', () => {
    const subscribedEmail = localStorage.getItem('subscribedEmail');
    if (subscribedEmail) {
        const welcomeMessage = document.createElement('p');
        welcomeMessage.style.cssText = 'color: #4CAF50; font-weight: 600; margin-top: 10px;';
        welcomeMessage.innerHTML = `<i class="fas fa-check-circle"></i> Welcome back, ${subscribedEmail}!`;
        document.querySelector('.newsletter-content').appendChild(welcomeMessage);
    }
});

// Footer Subscribe Handler
const footerSubscribe = document.querySelector('.footer-subscribe');
if (footerSubscribe) {
    footerSubscribe.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = footerSubscribe.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (email) {
            localStorage.setItem('subscribedEmail', email);
            showToast(`🎉 Thank you for subscribing, ${email}!`, 'success');
            emailInput.value = '';
        }
    });
}

// Initialize the Application
function initApp() {
    updateCoinDisplay();
    updateSelectedCount();
    loadPlayers();
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
}

// Start the app when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Add some keyboard shortcuts for better UX
document.addEventListener('keydown', (e) => {
    // Press 'A' to show Available Players
    if (e.key === 'a' || e.key === 'A') {
        if (!e.target.matches('input, textarea')) {
            showAvailablePlayers();
        }
    }
    
    // Press 'S' to show Selected Players
    if (e.key === 's' || e.key === 'S') {
        if (!e.target.matches('input, textarea')) {
            showSelectedPlayers();
        }
    }
    
    // Press 'C' to get virtual coins
    if (e.key === 'c' || e.key === 'C') {
        if (!e.target.matches('input, textarea')) {
            claimCreditBtn.click();
        }
    }
});

// Add animation observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all player cards when they're created
const observeCards = () => {
    document.querySelectorAll('.player-card, .selected-player-card').forEach(card => {
        observer.observe(card);
    });
};

// Call observeCards when cards are loaded
setTimeout(observeCards, 100);

