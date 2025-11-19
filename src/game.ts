class ClickerGame {
    private coins: number = 0;
    private totalClicks: number = 0;
    private coinsPerClick: number = 1;
    
    private coinCountElement: HTMLElement;
    private totalClicksElement: HTMLElement;
    private coinsPerClickElement: HTMLElement;
    private clickButton: HTMLButtonElement;
    private coinAnimation: HTMLElement;
    
    constructor() {
        this.coinCountElement = document.getElementById('coinCount') as HTMLElement;
        this.totalClicksElement = document.getElementById('totalClicks') as HTMLElement;
        this.coinsPerClickElement = document.getElementById('coinsPerClick') as HTMLElement;
        this.clickButton = document.getElementById('clickButton') as HTMLButtonElement;
        this.coinAnimation = document.getElementById('coinAnimation') as HTMLElement;
        
        this.initializeGame();
    }
    
    private initializeGame(): void {
        this.updateDisplay();
        this.clickButton.addEventListener('click', () => this.handleClick());
        
        // Load saved game state from localStorage
        this.loadGameState();
    }
    
    private handleClick(): void {
        this.coins += this.coinsPerClick;
        this.totalClicks++;
        
        this.updateDisplay();
        this.showCoinAnimation();
        this.saveGameState();
    }
    
    private updateDisplay(): void {
        this.coinCountElement.textContent = this.formatNumber(this.coins);
        this.totalClicksElement.textContent = this.formatNumber(this.totalClicks);
        this.coinsPerClickElement.textContent = this.formatNumber(this.coinsPerClick);
    }
    
    private showCoinAnimation(): void {
        this.coinAnimation.textContent = `+${this.coinsPerClick} 🪙`;
        this.coinAnimation.classList.remove('show');
        
        // Trigger reflow to restart animation
        void this.coinAnimation.offsetWidth;
        
        this.coinAnimation.classList.add('show');
        
        setTimeout(() => {
            this.coinAnimation.classList.remove('show');
        }, 500);
    }
    
    private formatNumber(num: number): string {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(2) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(2) + 'K';
        }
        return num.toString();
    }
    
    private saveGameState(): void {
        const gameState = {
            coins: this.coins,
            totalClicks: this.totalClicks,
            coinsPerClick: this.coinsPerClick
        };
        localStorage.setItem('clickerGameState', JSON.stringify(gameState));
    }
    
    private loadGameState(): void {
        const savedState = localStorage.getItem('clickerGameState');
        if (savedState) {
            try {
                const gameState = JSON.parse(savedState);
                this.coins = gameState.coins || 0;
                this.totalClicks = gameState.totalClicks || 0;
                this.coinsPerClick = gameState.coinsPerClick || 1;
                this.updateDisplay();
            } catch (error) {
                console.error('Error loading game state:', error);
            }
        }
    }
}

// Initialize the game when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ClickerGame();
});


