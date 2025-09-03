export class InputHandler {
  constructor(game) {
    this.game = game;
    this.keys = {};
    this.keyRepeat = {};
    this.repeatDelay = 150;
    this.repeatInterval = 50;
    
    this.bindEvents();
  }

  bindEvents() {
    document.addEventListener('keydown', (e) => this.handleKeyDown(e));
    document.addEventListener('keyup', (e) => this.handleKeyUp(e));
    
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.game.state === 'playing') {
        this.game.pause();
      }
    });
  }

  handleKeyDown(event) {
    const key = event.key;
    
    if (this.keys[key]) return;
    
    this.keys[key] = true;
    this.processKeyPress(key);
    
    if (this.isRepeatable(key)) {
      this.keyRepeat[key] = setTimeout(() => {
        this.startKeyRepeat(key);
      }, this.repeatDelay);
    }
    
    event.preventDefault();
  }

  handleKeyUp(event) {
    const key = event.key;
    
    this.keys[key] = false;
    
    if (this.keyRepeat[key]) {
      clearTimeout(this.keyRepeat[key]);
      clearInterval(this.keyRepeat[key]);
      delete this.keyRepeat[key];
    }
    
    event.preventDefault();
  }

  processKeyPress(key) {
    switch (key) {
      case 'ArrowLeft':
        this.game.moveLeft();
        break;
      case 'ArrowRight':
        this.game.moveRight();
        break;
      case 'ArrowDown':
        this.game.moveDown();
        break;
      case 'ArrowUp':
        this.game.rotate();
        break;
      case ' ':
        this.game.hardDrop();
        break;
      case 'p':
      case 'P':
        this.game.pause();
        break;
      case 'Enter':
        if (this.game.state === 'menu' || this.game.state === 'gameOver') {
          if (this.game.state === 'menu') {
            this.game.start();
          } else {
            this.game.restart();
          }
        }
        break;
      case 'Escape':
        if (this.game.state === 'playing') {
          this.game.pause();
        }
        break;
    }
  }

  startKeyRepeat(key) {
    this.keyRepeat[key] = setInterval(() => {
      if (this.keys[key]) {
        this.processKeyPress(key);
      } else {
        clearInterval(this.keyRepeat[key]);
        delete this.keyRepeat[key];
      }
    }, this.repeatInterval);
  }

  isRepeatable(key) {
    return key === 'ArrowLeft' || key === 'ArrowRight' || key === 'ArrowDown';
  }

  destroy() {
    document.removeEventListener('keydown', this.handleKeyDown);
    document.removeEventListener('keyup', this.handleKeyUp);
    
    Object.values(this.keyRepeat).forEach(id => {
      clearTimeout(id);
      clearInterval(id);
    });
    
    this.keys = {};
    this.keyRepeat = {};
  }
}