import { Board } from './Board.js';
import { TetrominoFactory } from './TetrominoFactory.js';
import { ScoreManager } from './ScoreManager.js';
import { GAME_STATES, DROP_TIME, LEVEL_MULTIPLIER } from '../constants/gameConstants.js';

export class Game {
  constructor() {
    this.board = new Board();
    this.factory = new TetrominoFactory();
    this.scoreManager = new ScoreManager();
    this.state = GAME_STATES.MENU;
    
    this.currentPiece = null;
    this.nextPiece = null;
    this.dropTime = DROP_TIME;
    this.lastDrop = 0;
    
    this.initializeGame();
  }

  initializeGame() {
    this.nextPiece = this.factory.getNext();
  }

  start() {
    if (this.state !== GAME_STATES.MENU) return;
    
    this.state = GAME_STATES.PLAYING;
    this.board.reset();
    this.factory.reset();
    this.scoreManager.reset();
    
    this.currentPiece = this.nextPiece;
    this.nextPiece = this.factory.getNext();
    this.lastDrop = Date.now();
    
    this.updateDropTime();
  }

  pause() {
    if (this.state === GAME_STATES.PLAYING) {
      this.state = GAME_STATES.PAUSED;
    } else if (this.state === GAME_STATES.PAUSED) {
      this.state = GAME_STATES.PLAYING;
      this.lastDrop = Date.now();
    }
  }

  gameOver() {
    this.state = GAME_STATES.GAME_OVER;
    this.scoreManager.saveHighScore();
  }

  restart() {
    this.state = GAME_STATES.MENU;
    this.initializeGame();
    this.start();
  }

  update() {
    if (this.state !== GAME_STATES.PLAYING) return;

    const now = Date.now();
    if (now - this.lastDrop >= this.dropTime) {
      this.moveDown();
      this.lastDrop = now;
    }
  }

  moveLeft() {
    if (this.state !== GAME_STATES.PLAYING || !this.currentPiece) return false;
    return this.movePiece(-1, 0);
  }

  moveRight() {
    if (this.state !== GAME_STATES.PLAYING || !this.currentPiece) return false;
    return this.movePiece(1, 0);
  }

  moveDown() {
    if (this.state !== GAME_STATES.PLAYING || !this.currentPiece) return false;
    
    if (this.movePiece(0, 1)) {
      this.scoreManager.addScore('SOFT_DROP');
      return true;
    } else {
      this.lockPiece();
      return false;
    }
  }

  hardDrop() {
    if (this.state !== GAME_STATES.PLAYING || !this.currentPiece) return;
    
    let dropDistance = 0;
    while (this.movePiece(0, 1)) {
      dropDistance++;
    }
    
    this.scoreManager.addScore('HARD_DROP', dropDistance);
    this.lockPiece();
  }

  rotate() {
    if (this.state !== GAME_STATES.PLAYING || !this.currentPiece) return false;
    
    const originalRotation = this.currentPiece.rotation;
    this.currentPiece.rotate();
    
    if (this.board.isValidPosition(this.currentPiece, this.currentPiece.x, this.currentPiece.y)) {
      return true;
    }
    
    const wallKicks = this.getWallKicks(originalRotation, this.currentPiece.rotation);
    for (const kick of wallKicks) {
      if (this.board.isValidPosition(this.currentPiece, 
          this.currentPiece.x + kick.x, this.currentPiece.y + kick.y)) {
        this.currentPiece.x += kick.x;
        this.currentPiece.y += kick.y;
        return true;
      }
    }
    
    this.currentPiece.rotation = originalRotation;
    return false;
  }

  movePiece(dx, dy) {
    if (!this.currentPiece) return false;
    
    const newX = this.currentPiece.x + dx;
    const newY = this.currentPiece.y + dy;
    
    if (this.board.isValidPosition(this.currentPiece, newX, newY)) {
      this.currentPiece.x = newX;
      this.currentPiece.y = newY;
      return true;
    }
    
    return false;
  }

  lockPiece() {
    if (!this.currentPiece) return;
    
    if (this.currentPiece.y < 0) {
      this.gameOver();
      return;
    }
    
    this.board.placeTetromino(this.currentPiece, this.currentPiece.x, this.currentPiece.y);
    
    const linesCleared = this.board.clearLines();
    if (linesCleared > 0) {
      this.scoreManager.clearLines(linesCleared);
      this.updateDropTime();
    }
    
    this.spawnNextPiece();
  }

  spawnNextPiece() {
    this.currentPiece = this.nextPiece;
    this.nextPiece = this.factory.getNext();
    
    if (!this.board.isValidPosition(this.currentPiece, this.currentPiece.x, this.currentPiece.y)) {
      this.gameOver();
    }
  }

  updateDropTime() {
    const level = this.scoreManager.getLevel();
    this.dropTime = DROP_TIME * Math.pow(LEVEL_MULTIPLIER, level - 1);
  }

  getWallKicks(fromRotation, toRotation) {
    if (this.currentPiece.type === 'I') {
      return this.getIKicks(fromRotation, toRotation);
    } else {
      return this.getStandardKicks(fromRotation, toRotation);
    }
  }

  getStandardKicks(fromRotation, toRotation) {
    const kicks = {
      '0->1': [{ x: -1, y: 0 }, { x: -1, y: 1 }, { x: 0, y: -2 }, { x: -1, y: -2 }],
      '1->0': [{ x: 1, y: 0 }, { x: 1, y: -1 }, { x: 0, y: 2 }, { x: 1, y: 2 }],
      '1->2': [{ x: 1, y: 0 }, { x: 1, y: -1 }, { x: 0, y: 2 }, { x: 1, y: 2 }],
      '2->1': [{ x: -1, y: 0 }, { x: -1, y: 1 }, { x: 0, y: -2 }, { x: -1, y: -2 }],
      '2->3': [{ x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: -2 }, { x: 1, y: -2 }],
      '3->2': [{ x: -1, y: 0 }, { x: -1, y: -1 }, { x: 0, y: 2 }, { x: -1, y: 2 }],
      '3->0': [{ x: -1, y: 0 }, { x: -1, y: -1 }, { x: 0, y: 2 }, { x: -1, y: 2 }],
      '0->3': [{ x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: -2 }, { x: 1, y: -2 }]
    };
    
    const key = `${fromRotation}->${toRotation}`;
    return kicks[key] || [];
  }

  getIKicks(fromRotation, toRotation) {
    const kicks = {
      '0->1': [{ x: -2, y: 0 }, { x: 1, y: 0 }, { x: -2, y: -1 }, { x: 1, y: 2 }],
      '1->0': [{ x: 2, y: 0 }, { x: -1, y: 0 }, { x: 2, y: 1 }, { x: -1, y: -2 }],
      '1->2': [{ x: -1, y: 0 }, { x: 2, y: 0 }, { x: -1, y: 2 }, { x: 2, y: -1 }],
      '2->1': [{ x: 1, y: 0 }, { x: -2, y: 0 }, { x: 1, y: -2 }, { x: -2, y: 1 }],
      '2->3': [{ x: 2, y: 0 }, { x: -1, y: 0 }, { x: 2, y: 1 }, { x: -1, y: -2 }],
      '3->2': [{ x: -2, y: 0 }, { x: 1, y: 0 }, { x: -2, y: -1 }, { x: 1, y: 2 }],
      '3->0': [{ x: 1, y: 0 }, { x: -2, y: 0 }, { x: 1, y: -2 }, { x: -2, y: 1 }],
      '0->3': [{ x: -1, y: 0 }, { x: 2, y: 0 }, { x: -1, y: 2 }, { x: 2, y: -1 }]
    };
    
    const key = `${fromRotation}->${toRotation}`;
    return kicks[key] || [];
  }

  getState() {
    return {
      state: this.state,
      board: this.board.getGrid(),
      currentPiece: this.currentPiece,
      nextPiece: this.nextPiece,
      score: this.scoreManager.getScore(),
      level: this.scoreManager.getLevel(),
      lines: this.scoreManager.getLines(),
      highScore: this.scoreManager.getHighScore()
    };
  }
}