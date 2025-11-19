"use strict";
class ClickerGame {
    constructor() {
        this.coins = 0;
        this.totalClicks = 0;
        this.coinsPerClick = 1;
        this.coinCountElement = document.getElementById('coinCount');
        this.totalClicksElement = document.getElementById('totalClicks');
        this.coinsPerClickElement = document.getElementById('coinsPerClick');
        this.clickButton = document.getElementById('clickButton');
        this.coinAnimation = document.getElementById('coinAnimation');
        this.initializeGame();
    }
    initializeGame() {
        this.updateDisplay();
        this.clickButton.addEventListener('click', () => this.handleClick());
        // Load saved game state from localStorage
        this.loadGameState();
    }
    handleClick() {
        this.coins += this.coinsPerClick;
        this.totalClicks++;
        this.updateDisplay();
        this.showCoinAnimation();
        this.saveGameState();
    }
    updateDisplay() {
        this.coinCountElement.textContent = this.formatNumber(this.coins);
        this.totalClicksElement.textContent = this.formatNumber(this.totalClicks);
        this.coinsPerClickElement.textContent = this.formatNumber(this.coinsPerClick);
    }
    showCoinAnimation() {
        this.coinAnimation.textContent = `+${this.coinsPerClick} 🪙`;
        this.coinAnimation.classList.remove('show');
        // Trigger reflow to restart animation
        void this.coinAnimation.offsetWidth;
        this.coinAnimation.classList.add('show');
        setTimeout(() => {
            this.coinAnimation.classList.remove('show');
        }, 500);
    }
    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(2) + 'M';
        }
        else if (num >= 1000) {
            return (num / 1000).toFixed(2) + 'K';
        }
        return num.toString();
    }
    saveGameState() {
        const gameState = {
            coins: this.coins,
            totalClicks: this.totalClicks,
            coinsPerClick: this.coinsPerClick
        };
        localStorage.setItem('clickerGameState', JSON.stringify(gameState));
    }
    loadGameState() {
        const savedState = localStorage.getItem('clickerGameState');
        if (savedState) {
            try {
                const gameState = JSON.parse(savedState);
                this.coins = gameState.coins || 0;
                this.totalClicks = gameState.totalClicks || 0;
                this.coinsPerClick = gameState.coinsPerClick || 1;
                this.updateDisplay();
            }
            catch (error) {
                console.error('Error loading game state:', error);
            }
        }
    }
}
// Initialize the game when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ClickerGame();
});
