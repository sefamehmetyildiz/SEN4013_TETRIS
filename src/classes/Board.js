import { BOARD_WIDTH, BOARD_HEIGHT, COLORS } from '../constants/gameConstants.js';

export class Board {
  constructor() {
    this.grid = this.createEmptyGrid();
  }

  createEmptyGrid() {
    return Array(BOARD_HEIGHT).fill(null).map(() => 
      Array(BOARD_WIDTH).fill(0)
    );
  }

  isValidPosition(tetromino, x, y, rotation = 0) {
    const shape = tetromino.getShape(rotation);
    
    for (let row = 0; row < shape.length; row++) {
      for (let col = 0; col < shape[row].length; col++) {
        if (shape[row][col]) {
          const newX = x + col;
          const newY = y + row;
          
          if (newX < 0 || newX >= BOARD_WIDTH || 
              newY >= BOARD_HEIGHT || 
              (newY >= 0 && this.grid[newY][newX])) {
            return false;
          }
        }
      }
    }
    return true;
  }

  placeTetromino(tetromino, x, y) {
    const shape = tetromino.getCurrentShape();
    
    for (let row = 0; row < shape.length; row++) {
      for (let col = 0; col < shape[row].length; col++) {
        if (shape[row][col]) {
          const boardX = x + col;
          const boardY = y + row;
          
          if (boardY >= 0 && boardY < BOARD_HEIGHT && 
              boardX >= 0 && boardX < BOARD_WIDTH) {
            this.grid[boardY][boardX] = tetromino.type;
          }
        }
      }
    }
  }

  clearLines() {
    let linesCleared = 0;
    const newGrid = [];
    
    for (let row = BOARD_HEIGHT - 1; row >= 0; row--) {
      if (!this.grid[row].every(cell => cell !== 0)) {
        newGrid.unshift(this.grid[row]);
      } else {
        linesCleared++;
      }
    }
    
    while (newGrid.length < BOARD_HEIGHT) {
      newGrid.unshift(Array(BOARD_WIDTH).fill(0));
    }
    
    this.grid = newGrid;
    return linesCleared;
  }

  getGhostPosition(tetromino, x, y) {
    let ghostY = y;
    while (this.isValidPosition(tetromino, x, ghostY + 1)) {
      ghostY++;
    }
    return ghostY;
  }

  reset() {
    this.grid = this.createEmptyGrid();
  }

  getGrid() {
    return this.grid;
  }
}