/* ============================================
   CAT CLICKER - GAME LOGIC (OPTIMIZED)
   ============================================ */

// ============================================
// GAME STATE
// ============================================
const gameState = {
    cats: 0,
    totalCats: 0,
    catsPerClick: 1,
    catsPerSecond: 0,
    clickMultiplier: 1,
    prestigePoints: 0,
    totalPrestigePoints: 0,
    prestigeMultiplier: 1,
    currentEvolution: 0,
    ownedEvolutions: [0],
    ownedUpgrades: [],
    autoClickers: {},
    achievements: [],
    lastSave: Date.now(),
    needsRender: true
};

// ============================================
// EVOLUTIONS
// ============================================
const evolutions = [
    { id: 0, name: "Gattino", emoji: "🐱", cost: 0, multiplier: 1, description: "Un tenero gattino" },
    { id: 1, name: "Gatto Domestico", emoji: "🐈", cost: 100, multiplier: 2, description: "Un gatto cresciuto x2" },
    { id: 2, name: "Gatto Leone", emoji: "🦁", cost: 1000, multiplier: 5, description: "Il re dei gatti x5" },
    { id: 3, name: "Gatto Tigre", emoji: "🐯", cost: 10000, multiplier: 15, description: "Potente e feroce x15" },
    { id: 4, name: "Gatto Leopardo", emoji: "🐆", cost: 100000, multiplier: 50, description: "Veloce e agile x50" },
    { id: 5, name: "Gatto Divino", emoji: "👑", cost: 1000000, multiplier: 200, description: "L'essere supremo x200" },
    { id: 6, name: "Gatto Cosmico", emoji: "🌌", cost: 10000000, multiplier: 1000, description: "Creatore di galassie x1000" },
    { id: 7, name: "Gatto Onnipotente", emoji: "✨", cost: 100000000, multiplier: 5000, description: "Oltre la comprensione x5000" }
];

// ============================================
// UPGRADES
// ============================================
const upgrades = [
    { id: 0, name: "Artigli Affilati", emoji: "🔪", cost: 50, bonus: 1, type: "click", description: "+1 gatto per click" },
    { id: 1, name: "Doppio Click", emoji: "✌️", cost: 200, bonus: 2, type: "click", description: "+2 gatti per click" },
    { id: 2, name: "Zampe Veloci", emoji: "🐾", cost: 500, bonus: 5, type: "click", description: "+5 gatti per click" },
    { id: 3, name: "Miagolii Ipnotici", emoji: "🎵", cost: 2000, bonus: 10, type: "click", description: "+10 gatti per click" },
    { id: 4, name: "Fischio Magico", emoji: "🎶", cost: 10000, bonus: 25, type: "click", description: "+25 gatti per click" },
    { id: 5, name: "Pozione Felina", emoji: "🧪", cost: 50000, bonus: 50, type: "click", description: "+50 gatti per click" },
    { id: 6, name: "Cristallo del Gatto", emoji: "💎", cost: 250000, bonus: 100, type: "click", description: "+100 gatti per click" },
    { id: 7, name: "Moltiplicatore x2", emoji: "⚡", cost: 100000, bonus: 2, type: "multiplier", description: "Raddoppia tutti i gatti" },
    { id: 8, name: "Moltiplicatore x3", emoji: "💫", cost: 500000, bonus: 3, type: "multiplier", description: "Triplica tutti i gatti" },
    { id: 9, name: "Moltiplicatore x5", emoji: "🌟", cost: 2000000, bonus: 5, type: "multiplier", description: "x5 tutti i gatti" }
];

// ============================================
// AUTO CLICKERS
// ============================================
const autoClickerTypes = [
    { id: 0, name: "Gatto Aiutante", emoji: "😺", baseCost: 15, cps: 0.1, description: "Genera 0.1 gatti/s" },
    { id: 1, name: "Gatto Operaio", emoji: "🐱", baseCost: 100, cps: 1, description: "Genera 1 gatto/s" },
    { id: 2, name: "Gatto Ingegnere", emoji: "🔧", baseCost: 1100, cps: 8, description: "Genera 8 gatti/s" },
    { id: 3, name: "Gatto Scienziato", emoji: "🔬", baseCost: 12000, cps: 47, description: "Genera 47 gatti/s" },
    { id: 4, name: "Gatto Mago", emoji: "🧙", baseCost: 130000, cps: 260, description: "Genera 260 gatti/s" },
    { id: 5, name: "Gatto Alchimista", emoji: "⚗️", baseCost: 1400000, cps: 1400, description: "Genera 1.4K gatti/s" },
    { id: 6, name: "Gatto Dimensionale", emoji: "🌀", baseCost: 20000000, cps: 7800, description: "Genera 7.8K gatti/s" },
    { id: 7, name: "Gatto Temporale", emoji: "⏰", baseCost: 330000000, cps: 44000, description: "Genera 44K gatti/s" },
    { id: 8, name: "Gatto Quantistico", emoji: "⚛️", baseCost: 5100000000, cps: 260000, description: "Genera 260K gatti/s" }
];

// ============================================
// ACHIEVEMENTS
// ============================================
const achievementsList = [
    { id: 0, name: "Primo Click", emoji: "👆", condition: () => gameState.totalCats >= 1, tooltip: "Clicca il tuo primo gatto" },
    { id: 1, name: "100 Gatti", emoji: "💯", condition: () => gameState.totalCats >= 100, tooltip: "Raggiungi 100 gatti totali" },
    { id: 2, name: "1K Gatti", emoji: "🎉", condition: () => gameState.totalCats >= 1000, tooltip: "Raggiungi 1,000 gatti" },
    { id: 3, name: "10K Gatti", emoji: "🚀", condition: () => gameState.totalCats >= 10000, tooltip: "Raggiungi 10,000 gatti" },
    { id: 4, name: "100K Gatti", emoji: "💎", condition: () => gameState.totalCats >= 100000, tooltip: "Raggiungi 100,000 gatti" },
    { id: 5, name: "1M Gatti", emoji: "👑", condition: () => gameState.totalCats >= 1000000, tooltip: "Raggiungi 1 milione di gatti" },
    { id: 6, name: "Prima Evo", emoji: "🧬", condition: () => gameState.ownedEvolutions.length >= 2, tooltip: "Sblocca la prima evoluzione" },
    { id: 7, name: "Evoluto", emoji: "🦁", condition: () => gameState.ownedEvolutions.length >= 4, tooltip: "Sblocca 4 evoluzioni" },
    { id: 8, name: "Automatico", emoji: "🤖", condition: () => Object.keys(gameState.autoClickers).length >= 1, tooltip: "Compra il primo auto-clicker" },
    { id: 9, name: "Fabbrica", emoji: "🏭", condition: () => getTotalAutoClickers() >= 10, tooltip: "Possiedi 10 auto-clicker" },
    { id: 10, name: "Prestige!", emoji: "⭐", condition: () => gameState.totalPrestigePoints >= 1, tooltip: "Esegui il primo prestige" },
    { id: 11, name: "1B Gatti", emoji: "🌍", condition: () => gameState.totalCats >= 1000000000, tooltip: "Raggiungi 1 miliardo di gatti" },
    { id: 12, name: "1T Gatti", emoji: "🌌", condition: () => gameState.totalCats >= 1000000000000, tooltip: "Raggiungi 1 trilione di gatti" }
];

// ============================================
// DOM ELEMENTS
// ============================================
let elements = {};

function initElements() {
    elements = {
        catCount: document.getElementById('catCount'),
        catsPerClick: document.getElementById('catsPerClick'),
        catsPerSecond: document.getElementById('catsPerSecond'),
        prestigePoints: document.getElementById('prestigePoints'),
        mainCat: document.getElementById('mainCat'),
        catEmoji: document.getElementById('catEmoji'),
        floatingCats: document.getElementById('floatingCats'),
        evolutionsList: document.getElementById('evolutionsList'),
        upgradesList: document.getElementById('upgradesList'),
        autoclickersList: document.getElementById('autoclickersList'),
        achievementsList: document.getElementById('achievementsList'),
        clickEffects: document.getElementById('clickEffects'),
        toastContainer: document.getElementById('toastContainer'),
        prestigeBtn: document.getElementById('prestigeBtn'),
        prestigeGain: document.getElementById('prestigeGain')
    };
}

// ============================================
// NUMBER FORMATTING
// ============================================
function formatNumber(num) {
    if (num < 1000) return Math.floor(num).toString();
    if (num < 1000000) return (num / 1000).toFixed(1) + 'K';
    if (num < 1000000000) return (num / 1000000).toFixed(2) + 'M';
    if (num < 1000000000000) return (num / 1000000000).toFixed(2) + 'B';
    if (num < 1000000000000000) return (num / 1000000000000).toFixed(2) + 'T';
    if (num < 1e18) return (num / 1e15).toFixed(2) + 'Qa';
    if (num < 1e21) return (num / 1e18).toFixed(2) + 'Qi';
    if (num < 1e24) return (num / 1e21).toFixed(2) + 'Sx';
    return num.toExponential(2);
}

// ============================================
// GAME CALCULATIONS
// ============================================
function calculateCatsPerClick() {
    let base = 1;

    // Add upgrades
    gameState.ownedUpgrades.forEach(upgradeId => {
        const upgrade = upgrades.find(u => u.id === upgradeId);
        if (upgrade && upgrade.type === 'click') {
            base += upgrade.bonus;
        }
    });

    // Apply evolution multiplier
    const currentEvo = evolutions[gameState.currentEvolution];
    let multiplier = currentEvo ? currentEvo.multiplier : 1;

    // Apply upgrade multipliers
    gameState.ownedUpgrades.forEach(upgradeId => {
        const upgrade = upgrades.find(u => u.id === upgradeId);
        if (upgrade && upgrade.type === 'multiplier') {
            multiplier *= upgrade.bonus;
        }
    });

    // Apply prestige multiplier
    multiplier *= gameState.prestigeMultiplier;

    gameState.catsPerClick = base * multiplier;
    gameState.clickMultiplier = multiplier;
}

function calculateCatsPerSecond() {
    let cps = 0;

    autoClickerTypes.forEach(type => {
        const count = gameState.autoClickers[type.id] || 0;
        cps += type.cps * count;
    });

    // Apply evolution multiplier
    const currentEvo = evolutions[gameState.currentEvolution];
    let multiplier = currentEvo ? currentEvo.multiplier : 1;

    // Apply upgrade multipliers
    gameState.ownedUpgrades.forEach(upgradeId => {
        const upgrade = upgrades.find(u => u.id === upgradeId);
        if (upgrade && upgrade.type === 'multiplier') {
            multiplier *= upgrade.bonus;
        }
    });

    // Apply prestige multiplier
    multiplier *= gameState.prestigeMultiplier;

    gameState.catsPerSecond = cps * multiplier;
}

function getAutoClickerCost(typeId) {
    const type = autoClickerTypes.find(t => t.id === typeId);
    const count = gameState.autoClickers[typeId] || 0;
    return Math.floor(type.baseCost * Math.pow(1.15, count));
}

function getTotalAutoClickers() {
    return Object.values(gameState.autoClickers).reduce((a, b) => a + b, 0);
}

function calculatePrestigeGain() {
    return Math.floor(Math.sqrt(gameState.totalCats / 1000000));
}

// ============================================
// GAME ACTIONS
// ============================================
function clickCat(event) {
    const catsGained = gameState.catsPerClick;
    gameState.cats += catsGained;
    gameState.totalCats += catsGained;

    // Visual effects
    createFloatingCat();
    createClickEffect(event, catsGained);

    // Add click animation
    elements.mainCat.classList.add('clicked');
    setTimeout(() => elements.mainCat.classList.remove('clicked'), 100);

    gameState.needsRender = true;
    updateStats();
    checkAchievements();
}

function createFloatingCat() {
    const cat = document.createElement('span');
    cat.className = 'floating-cat';
    cat.textContent = evolutions[gameState.currentEvolution].emoji;
    cat.style.left = Math.random() * 80 + 10 + '%';
    cat.style.top = '50%';
    elements.floatingCats.appendChild(cat);
    setTimeout(() => cat.remove(), 3000);
}

function createClickEffect(event, amount) {
    const effect = document.createElement('div');
    effect.className = 'click-effect';
    effect.textContent = '+' + formatNumber(amount);
    effect.style.left = event.clientX + 'px';
    effect.style.top = event.clientY + 'px';
    elements.clickEffects.appendChild(effect);
    setTimeout(() => effect.remove(), 1000);
}

function buyEvolution(evolutionId) {
    const evolution = evolutions.find(e => e.id === evolutionId);
    if (!evolution) return false;

    // If already owned, just switch to it
    if (gameState.ownedEvolutions.includes(evolutionId)) {
        gameState.currentEvolution = evolutionId;
        elements.catEmoji.textContent = evolution.emoji;
        calculateCatsPerClick();
        calculateCatsPerSecond();
        showToast('🔄 Cambio!', `Ora stai usando ${evolution.emoji} ${evolution.name}!`);
        gameState.needsRender = true;
        return true;
    }

    // Try to buy
    if (gameState.cats >= evolution.cost) {
        gameState.cats -= evolution.cost;
        gameState.ownedEvolutions.push(evolutionId);
        gameState.currentEvolution = evolutionId;
        elements.catEmoji.textContent = evolution.emoji;

        showToast('🧬 Evoluzione!', `Hai sbloccato ${evolution.emoji} ${evolution.name}!`);

        calculateCatsPerClick();
        calculateCatsPerSecond();
        gameState.needsRender = true;
        checkAchievements();
        return true;
    } else {
        showToast('❌ Non abbastanza!', `Ti servono ${formatNumber(evolution.cost)} gatti!`);
        return false;
    }
}

function buyUpgrade(upgradeId) {
    const upgrade = upgrades.find(u => u.id === upgradeId);
    if (!upgrade) return false;

    if (gameState.ownedUpgrades.includes(upgradeId)) {
        showToast('ℹ️ Info', 'Hai già questo upgrade!');
        return false;
    }

    if (gameState.cats >= upgrade.cost) {
        gameState.cats -= upgrade.cost;
        gameState.ownedUpgrades.push(upgradeId);

        showToast('⬆️ Upgrade!', `Hai acquistato ${upgrade.emoji} ${upgrade.name}!`);

        calculateCatsPerClick();
        calculateCatsPerSecond();
        gameState.needsRender = true;
        return true;
    } else {
        showToast('❌ Non abbastanza!', `Ti servono ${formatNumber(upgrade.cost)} gatti!`);
        return false;
    }
}

function buyAutoClicker(typeId) {
    const cost = getAutoClickerCost(typeId);
    const type = autoClickerTypes.find(t => t.id === typeId);

    if (gameState.cats >= cost) {
        gameState.cats -= cost;
        gameState.autoClickers[typeId] = (gameState.autoClickers[typeId] || 0) + 1;

        if (gameState.autoClickers[typeId] === 1) {
            showToast('🤖 Auto-Clicker!', `Hai comprato ${type.emoji} ${type.name}!`);
        }

        calculateCatsPerSecond();
        gameState.needsRender = true;
        checkAchievements();
        return true;
    } else {
        showToast('❌ Non abbastanza!', `Ti servono ${formatNumber(cost)} gatti!`);
        return false;
    }
}

function doPrestige() {
    const gain = calculatePrestigeGain();
    if (gain < 1) {
        showToast('❌ Non ancora!', 'Ti servono almeno 1M gatti totali per fare prestige!');
        return;
    }

    if (!confirm(`Vuoi fare PRESTIGE e guadagnare ${gain} punti?\n\nPerderai tutti i gatti, evoluzioni e upgrade ma terrai i punti prestige!`)) {
        return;
    }

    gameState.prestigePoints += gain;
    gameState.totalPrestigePoints += gain;
    gameState.prestigeMultiplier = 1 + (gameState.prestigePoints * 0.1);

    // Reset
    gameState.cats = 0;
    gameState.totalCats = 0;
    gameState.catsPerClick = 1;
    gameState.catsPerSecond = 0;
    gameState.currentEvolution = 0;
    gameState.ownedEvolutions = [0];
    gameState.ownedUpgrades = [];
    gameState.autoClickers = {};

    elements.catEmoji.textContent = evolutions[0].emoji;

    showToast('⭐ PRESTIGE!', `+${gain} punti! Bonus permanente: x${gameState.prestigeMultiplier.toFixed(1)}`);

    calculateCatsPerClick();
    calculateCatsPerSecond();
    gameState.needsRender = true;
    checkAchievements();
    saveGame();
}

// ============================================
// UI UPDATES (OPTIMIZED)
// ============================================
function updateStats() {
    elements.catCount.textContent = formatNumber(gameState.cats);
    elements.catsPerClick.textContent = formatNumber(gameState.catsPerClick);
    elements.catsPerSecond.textContent = formatNumber(gameState.catsPerSecond);
    elements.prestigePoints.textContent = formatNumber(gameState.prestigePoints);

    // Prestige button
    const prestigeGain = calculatePrestigeGain();
    if (prestigeGain >= 1) {
        elements.prestigeBtn.style.display = 'block';
        elements.prestigeGain.textContent = formatNumber(prestigeGain);
    } else {
        elements.prestigeBtn.style.display = 'none';
    }
}

function renderAll() {
    if (!gameState.needsRender) return;
    gameState.needsRender = false;

    updateStats();
    renderEvolutions();
    renderUpgrades();
    renderAutoClickers();
}

function renderEvolutions() {
    let html = '';

    evolutions.forEach(evo => {
        const isOwned = gameState.ownedEvolutions.includes(evo.id);
        const canAfford = gameState.cats >= evo.cost;
        const isCurrent = gameState.currentEvolution === evo.id;

        const cardClass = `item-card ${!canAfford && !isOwned ? 'locked' : ''} ${isOwned ? 'evolution-owned' : ''} ${isCurrent ? 'current' : ''}`;

        html += `
            <div class="${cardClass}" data-type="evolution" data-id="${evo.id}">
                <span class="item-icon">${evo.emoji}</span>
                <div class="item-info">
                    <div class="item-name">${evo.name} ${isCurrent ? '✓' : ''}</div>
                    <div class="item-description">${evo.description}</div>
                    ${isOwned ?
                '<span class="item-owned">Sbloccato - Clicca per usare</span>' :
                `<span class="item-cost">🐱 ${formatNumber(evo.cost)}</span>`
            }
                </div>
            </div>
        `;
    });

    elements.evolutionsList.innerHTML = html;
}

function renderUpgrades() {
    let html = '';
    let hasUpgrades = false;

    upgrades.forEach(upgrade => {
        const isOwned = gameState.ownedUpgrades.includes(upgrade.id);
        if (isOwned) return;

        hasUpgrades = true;
        const canAfford = gameState.cats >= upgrade.cost;

        html += `
            <div class="item-card ${!canAfford ? 'locked' : ''}" data-type="upgrade" data-id="${upgrade.id}">
                <span class="item-icon">${upgrade.emoji}</span>
                <div class="item-info">
                    <div class="item-name">${upgrade.name}</div>
                    <div class="item-description">${upgrade.description}</div>
                    <span class="item-cost">🐱 ${formatNumber(upgrade.cost)}</span>
                </div>
            </div>
        `;
    });

    if (!hasUpgrades) {
        html = '<p class="panel-empty">Tutti gli upgrade acquistati! ✨</p>';
    }

    elements.upgradesList.innerHTML = html;
}

function renderAutoClickers() {
    let html = '';

    autoClickerTypes.forEach(type => {
        const count = gameState.autoClickers[type.id] || 0;
        const cost = getAutoClickerCost(type.id);
        const canAfford = gameState.cats >= cost;

        html += `
            <div class="item-card ${!canAfford ? 'locked' : ''} ${count > 0 ? 'owned' : ''}" data-type="autoclicker" data-id="${type.id}">
                <span class="item-icon">${type.emoji}</span>
                <div class="item-info">
                    <div class="item-name">${type.name}</div>
                    <div class="item-description">${type.description}</div>
                    <span class="item-cost">🐱 ${formatNumber(cost)}</span>
                </div>
                <span class="item-count">${count}</span>
            </div>
        `;
    });

    elements.autoclickersList.innerHTML = html;
}

function renderAchievements() {
    let html = '';

    achievementsList.forEach(achievement => {
        const isUnlocked = gameState.achievements.includes(achievement.id);
        html += `<span class="achievement ${isUnlocked ? 'unlocked' : ''}" data-tooltip="${achievement.tooltip}">${achievement.emoji}</span>`;
    });

    elements.achievementsList.innerHTML = html;
}

function checkAchievements() {
    achievementsList.forEach(achievement => {
        if (!gameState.achievements.includes(achievement.id) && achievement.condition()) {
            gameState.achievements.push(achievement.id);
            showToast('🏆 Traguardo!', `${achievement.emoji} ${achievement.name}`);
            renderAchievements();
        }
    });
}

function showToast(title, message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
    `;
    elements.toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// EVENT DELEGATION (OPTIMIZED)
// ============================================
function handlePanelClick(event) {
    const card = event.target.closest('.item-card');
    if (!card) return;

    const type = card.dataset.type;
    const id = parseInt(card.dataset.id);

    // Add click feedback
    card.classList.add('clicking');
    setTimeout(() => card.classList.remove('clicking'), 200);

    switch (type) {
        case 'evolution':
            buyEvolution(id);
            break;
        case 'upgrade':
            buyUpgrade(id);
            break;
        case 'autoclicker':
            buyAutoClicker(id);
            break;
    }

    renderAll();
}

// ============================================
// SAVE / LOAD
// ============================================
function saveGame() {
    const saveData = {
        cats: gameState.cats,
        totalCats: gameState.totalCats,
        currentEvolution: gameState.currentEvolution,
        ownedEvolutions: gameState.ownedEvolutions,
        ownedUpgrades: gameState.ownedUpgrades,
        autoClickers: gameState.autoClickers,
        achievements: gameState.achievements,
        prestigePoints: gameState.prestigePoints,
        totalPrestigePoints: gameState.totalPrestigePoints,
        prestigeMultiplier: gameState.prestigeMultiplier,
        lastSave: Date.now()
    };

    localStorage.setItem('catClickerSave', JSON.stringify(saveData));
    console.log('💾 Gioco salvato!');
}

function loadGame() {
    const saveData = localStorage.getItem('catClickerSave');
    if (!saveData) return;

    try {
        const data = JSON.parse(saveData);

        gameState.cats = data.cats || 0;
        gameState.totalCats = data.totalCats || 0;
        gameState.currentEvolution = data.currentEvolution || 0;
        gameState.ownedEvolutions = data.ownedEvolutions || [0];
        gameState.ownedUpgrades = data.ownedUpgrades || [];
        gameState.autoClickers = data.autoClickers || {};
        gameState.achievements = data.achievements || [];
        gameState.prestigePoints = data.prestigePoints || 0;
        gameState.totalPrestigePoints = data.totalPrestigePoints || 0;
        gameState.prestigeMultiplier = data.prestigeMultiplier || 1;

        // Offline earnings
        const offlineTime = (Date.now() - data.lastSave) / 1000;
        if (offlineTime > 0 && offlineTime < 86400) {
            calculateCatsPerSecond();
            const offlineCats = gameState.catsPerSecond * offlineTime * 0.5;
            if (offlineCats > 0) {
                gameState.cats += offlineCats;
                gameState.totalCats += offlineCats;
                setTimeout(() => {
                    showToast('🌙 Bentornato!', `+${formatNumber(offlineCats)} gatti offline!`);
                }, 500);
            }
        }

        elements.catEmoji.textContent = evolutions[gameState.currentEvolution].emoji;
        console.log('📂 Gioco caricato!');

    } catch (e) {
        console.error('Errore caricamento:', e);
    }
}

function resetGame() {
    if (confirm('Vuoi davvero cancellare tutto il progresso?')) {
        localStorage.removeItem('catClickerSave');
        location.reload();
    }
}

// ============================================
// GAME LOOP
// ============================================
let lastRenderTime = 0;

function gameLoop(timestamp) {
    // Add passive cats
    if (gameState.catsPerSecond > 0) {
        const catsToAdd = gameState.catsPerSecond / 60;
        gameState.cats += catsToAdd;
        gameState.totalCats += catsToAdd;
    }

    // Update stats every frame
    updateStats();

    // Full render every 500ms
    if (timestamp - lastRenderTime > 500) {
        gameState.needsRender = true;
        renderAll();
        lastRenderTime = timestamp;
    }

    checkAchievements();
    requestAnimationFrame(gameLoop);
}

// ============================================
// INITIALIZATION
// ============================================
function init() {
    initElements();
    loadGame();

    calculateCatsPerClick();
    calculateCatsPerSecond();

    // Initial render
    gameState.needsRender = true;
    renderAll();
    renderAchievements();

    // Event listeners using delegation
    elements.mainCat.addEventListener('click', clickCat);
    elements.prestigeBtn.addEventListener('click', doPrestige);

    // Panel click delegation
    elements.evolutionsList.addEventListener('click', handlePanelClick);
    elements.upgradesList.addEventListener('click', handlePanelClick);
    elements.autoclickersList.addEventListener('click', handlePanelClick);

    // Start game loop
    requestAnimationFrame(gameLoop);

    // Auto-save
    setInterval(saveGame, 30000);
    window.addEventListener('beforeunload', saveGame);

    console.log('🐱 Cat Clicker inizializzato!');
}

document.addEventListener('DOMContentLoaded', init);

// Export for console debugging
window.catGame = {
    state: gameState,
    save: saveGame,
    reset: resetGame,
    addCats: (n) => { gameState.cats += n; gameState.totalCats += n; gameState.needsRender = true; }
};
