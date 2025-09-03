import { Game } from './classes/Game.js';
import { Renderer } from './classes/Renderer.js';
import { InputHandler } from './classes/InputHandler.js';
import { SoundManager } from './classes/SoundManager.js';
import { GAME_STATES } from './constants/gameConstants.js';

class TetrisApp {
  constructor() {
    this.game = null;
    this.renderer = null;
    this.inputHandler = null;
    this.soundManager = null;
    this.lastTime = 0;
    this.animationId = null;
    
    this.initializeApp();
  }

  initializeApp() {
    const gameCanvas = document.getElementById('game-canvas');
    const nextCanvas = document.getElementById('next-canvas');
    
    if (!gameCanvas || !nextCanvas) {
      console.error('Required canvas elements not found');
      return;
    }
    
    console.log('Initializing Tetris game...');
    
    this.game = new Game();
    this.renderer = new Renderer(gameCanvas, nextCanvas);
    this.soundManager = new SoundManager();
    this.inputHandler = new InputHandler(this.game);
    
    console.log('Game state:', this.game.getState());
    
    this.setupUI();
    this.setupEventListeners();
    this.startGameLoop();
    
    this.updateUI();
  }

  setupUI() {
    const startButton = document.getElementById('start-button');
    const restartButton = document.getElementById('restart-button');
    
    if (startButton) {
      startButton.addEventListener('click', () => {
        this.startGame();
      });
    }
    
    if (restartButton) {
      restartButton.addEventListener('click', () => {
        this.restartGame();
      });
    }
  }

  setupEventListeners() {
    const originalMoveLeft = this.game.moveLeft.bind(this.game);
    const originalMoveRight = this.game.moveRight.bind(this.game);
    const originalRotate = this.game.rotate.bind(this.game);
    const originalMoveDown = this.game.moveDown.bind(this.game);
    const originalHardDrop = this.game.hardDrop.bind(this.game);
    
    this.game.moveLeft = () => {
      if (originalMoveLeft()) {
        this.soundManager.playMove();
        return true;
      }
      return false;
    };
    
    this.game.moveRight = () => {
      if (originalMoveRight()) {
        this.soundManager.playMove();
        return true;
      }
      return false;
    };
    
    this.game.rotate = () => {
      if (originalRotate()) {
        this.soundManager.playRotate();
        return true;
      }
      return false;
    };
    
    this.game.moveDown = () => {
      const result = originalMoveDown();
      if (!result) {
        this.soundManager.playDrop();
      }
      return result;
    };
    
    this.game.hardDrop = () => {
      originalHardDrop();
      this.soundManager.playDrop();
    };
    
    const originalClearLines = this.game.board.clearLines.bind(this.game.board);
    this.game.board.clearLines = () => {
      const linesCleared = originalClearLines();
      if (linesCleared > 0) {
        this.soundManager.playLine(linesCleared);
      }
      return linesCleared;
    };
    
    const originalGameOver = this.game.gameOver.bind(this.game);
    this.game.gameOver = () => {
      originalGameOver();
      this.soundManager.playGameOver();
      this.soundManager.stopMusic();
    };
  }

  startGame() {
    console.log('Starting game...');
    this.game.start();
    console.log('Game state after start:', this.game.getState());
    this.soundManager.startMusic();
    this.showGameScreen();
  }

  restartGame() {
    this.game.restart();
    this.soundManager.startMusic();
    this.showGameScreen();
  }

  startGameLoop() {
    const gameLoop = (currentTime) => {
      const deltaTime = currentTime - this.lastTime;
      this.lastTime = currentTime;
      
      this.update(deltaTime);
      this.render();
      
      this.animationId = requestAnimationFrame(gameLoop);
    };
    
    this.animationId = requestAnimationFrame(gameLoop);
  }

  update(deltaTime) {
    this.game.update();
    this.updateUI();
  }

  render() {
    const gameState = this.game.getState();
    this.renderer.render(gameState);
  }

  updateUI() {
    const gameState = this.game.getState();
    
    this.updateScore(gameState.score);
    this.updateLevel(gameState.level);
    this.updateLines(gameState.lines);
    this.updateHighScore(gameState.highScore);
    
    this.updateGameState(gameState.state);
  }

  updateScore(score) {
    const scoreElement = document.getElementById('score');
    if (scoreElement) {
      scoreElement.textContent = score.toLocaleString();
    }
  }

  updateLevel(level) {
    const levelElement = document.getElementById('level');
    if (levelElement) {
      levelElement.textContent = level;
    }
  }

  updateLines(lines) {
    const linesElement = document.getElementById('lines');
    if (linesElement) {
      linesElement.textContent = lines;
    }
  }

  updateHighScore(highScore) {
    const highScoreElement = document.getElementById('high-score-value');
    if (highScoreElement) {
      highScoreElement.textContent = highScore.toLocaleString();
    }
  }

  updateGameState(state) {
    const overlay = document.getElementById('game-overlay');
    const menuScreen = document.getElementById('menu-screen');
    const pauseScreen = document.getElementById('pause-screen');
    const gameOverScreen = document.getElementById('game-over-screen');
    const finalScore = document.getElementById('final-score');
    
    if (!overlay) return;
    
    switch (state) {
      case GAME_STATES.MENU:
        this.showScreen(overlay, menuScreen);
        break;
        
      case GAME_STATES.PLAYING:
        this.hideOverlay(overlay);
        break;
        
      case GAME_STATES.PAUSED:
        this.showScreen(overlay, pauseScreen);
        break;
        
      case GAME_STATES.GAME_OVER:
        if (finalScore) {
          finalScore.textContent = this.game.getState().score.toLocaleString();
        }
        this.showScreen(overlay, gameOverScreen);
        break;
    }
  }

  showScreen(overlay, screen) {
    if (overlay) {
      overlay.classList.remove('hidden');
    }
    
    const screens = [
      document.getElementById('menu-screen'),
      document.getElementById('pause-screen'),
      document.getElementById('game-over-screen')
    ];
    
    screens.forEach(s => {
      if (s) {
        s.classList.add('hidden');
      }
    });
    
    if (screen) {
      screen.classList.remove('hidden');
    }
  }

  hideOverlay(overlay) {
    if (overlay) {
      overlay.classList.add('hidden');
    }
  }

  showGameScreen() {
    const overlay = document.getElementById('game-overlay');
    this.hideOverlay(overlay);
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    
    if (this.inputHandler) {
      this.inputHandler.destroy();
    }
    
    if (this.soundManager) {
      this.soundManager.stopMusic();
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.tetrisApp = new TetrisApp();
});

window.addEventListener('beforeunload', () => {
  if (window.tetrisApp) {
    window.tetrisApp.destroy();
  }
});