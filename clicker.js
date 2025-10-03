// Scores en upgrades
let score = parseInt(localStorage.getItem("score")) || 0;
let upgrades = {
    autoClick: parseInt(localStorage.getItem("autoClick")) || 0,
    doubleClick: parseInt(localStorage.getItem("doubleClick")) || 0,
    megaClick: parseInt(localStorage.getItem("megaClick")) || 0
};

// Upgrade kosten
let upgradeCosts = {
    autoClick: 50,
    doubleClick: 100,
    megaClick: 500
};

// Elementen
const scoreElement = document.getElementById("score");
const clickerButton = document.getElementById("clicker");
const upgradeButtons = document.querySelectorAll(".upgrade-btn");

// Update display
function updateDisplay() {
    scoreElement.textContent = score;

    document.querySelectorAll(".upgrade-card").forEach(card => {
        const btn = card.querySelector(".upgrade-btn");
        const type = btn.dataset.upgrade;

        // kosten bijwerken
        card.querySelector(".upgradeCost").textContent = upgradeCosts[type];

        // aantal upgrades bijwerken
        if(type === "autoClick") card.querySelector(".autoClicks").textContent = upgrades.autoClick;
        if(type === "doubleClick") card.querySelector(".doubleClicks").textContent = upgrades.doubleClick;
        if(type === "megaClick") card.querySelector(".megaClicks").textContent = upgrades.megaClick;
    });
}

// Save
function saveGame() {
    localStorage.setItem("score", score);
    localStorage.setItem("autoClick", upgrades.autoClick);
    localStorage.setItem("doubleClick", upgrades.doubleClick);
    localStorage.setItem("megaClick", upgrades.megaClick);
}

// Score animatie
function animateScore() {
    scoreElement.classList.remove("pop");
    void scoreElement.offsetWidth; // force reflow
    scoreElement.classList.add("pop");
}

// Click event
clickerButton.addEventListener("click", () => {
    let clickValue = 1 + upgrades.doubleClick*1 + upgrades.megaClick*10;
    score += clickValue;
    animateScore();
    updateDisplay();
    saveGame();
});

// Upgrade buttons
upgradeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const type = btn.dataset.upgrade;
        if(score >= upgradeCosts[type]){
            score -= upgradeCosts[type];
            upgrades[type]++;
            upgradeCosts[type] = Math.floor(upgradeCosts[type] * 1.5);
            updateDisplay();
            saveGame();
        } else {
            alert("Niet genoeg punten!");
        }
    });
});

// Auto-click functie
setInterval(() => {
    if(upgrades.autoClick > 0){
        score += upgrades.autoClick;
        animateScore();
        updateDisplay();
        saveGame();
    }
}, 1000);

// Start
updateDisplay();
