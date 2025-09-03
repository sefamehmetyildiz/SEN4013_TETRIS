import { BOARD_WIDTH, BOARD_HEIGHT, BLOCK_SIZE, COLORS } from '../constants/gameConstants.js';

export class Renderer {
  constructor(canvas, nextCanvas) {
    this.canvas = canvas;
    this.nextCanvas = nextCanvas;
    this.ctx = canvas.getContext('2d');
    this.nextCtx = nextCanvas.getContext('2d');
    
    this.setupCanvas();
  }

  setupCanvas() {
    this.canvas.width = BOARD_WIDTH * BLOCK_SIZE;
    this.canvas.height = BOARD_HEIGHT * BLOCK_SIZE;
    
    this.nextCanvas.width = 120;
    this.nextCanvas.height = 120;
    
    this.ctx.imageSmoothingEnabled = false;
    this.nextCtx.imageSmoothingEnabled = false;
  }

  clear() {
    this.ctx.fillStyle = COLORS.EMPTY;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.nextCtx.fillStyle = COLORS.EMPTY;
    this.nextCtx.fillRect(0, 0, this.nextCanvas.width, this.nextCanvas.height);
  }

  render(gameState) {
    this.clear();
    this.drawGrid();
    this.drawBoard(gameState.board);
    
    if (gameState.currentPiece) {
      this.drawGhost(gameState.currentPiece, gameState.board);
      this.drawTetromino(gameState.currentPiece);
    }
    
    if (gameState.nextPiece) {
      this.drawNextPiece(gameState.nextPiece);
    }
  }

  drawGrid() {
    this.ctx.strokeStyle = COLORS.BORDER;
    this.ctx.lineWidth = 1;
    
    for (let x = 0; x <= BOARD_WIDTH; x++) {
      this.ctx.beginPath();
      this.ctx.moveTo(x * BLOCK_SIZE, 0);
      this.ctx.lineTo(x * BLOCK_SIZE, BOARD_HEIGHT * BLOCK_SIZE);
      this.ctx.stroke();
    }
    
    for (let y = 0; y <= BOARD_HEIGHT; y++) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y * BLOCK_SIZE);
      this.ctx.lineTo(BOARD_WIDTH * BLOCK_SIZE, y * BLOCK_SIZE);
      this.ctx.stroke();
    }
  }

  drawBoard(board) {
    for (let y = 0; y < BOARD_HEIGHT; y++) {
      for (let x = 0; x < BOARD_WIDTH; x++) {
        if (board[y][x]) {
          this.drawBlock(x, y, COLORS[board[y][x]]);
        }
      }
    }
  }

  drawTetromino(tetromino) {
    const shape = tetromino.getCurrentShape();
    const color = COLORS[tetromino.type];
    
    for (let y = 0; y < shape.length; y++) {
      for (let x = 0; x < shape[y].length; x++) {
        if (shape[y][x]) {
          const boardX = tetromino.x + x;
          const boardY = tetromino.y + y;
          
          if (boardY >= 0) {
            this.drawBlock(boardX, boardY, color);
          }
        }
      }
    }
  }

  drawGhost(tetromino, board) {
    const ghostY = this.getGhostPosition(tetromino, board);
    if (ghostY === tetromino.y) return;
    
    const shape = tetromino.getCurrentShape();
    
    for (let y = 0; y < shape.length; y++) {
      for (let x = 0; x < shape[y].length; x++) {
        if (shape[y][x]) {
          const boardX = tetromino.x + x;
          const boardY = ghostY + y;
          
          if (boardY >= 0 && boardY < BOARD_HEIGHT) {
            this.drawGhostBlock(boardX, boardY);
          }
        }
      }
    }
  }

  drawNextPiece(nextPiece) {
    const shape = nextPiece.getCurrentShape();
    const color = COLORS[nextPiece.type];
    const blockSize = 25;
    
    const offsetX = (this.nextCanvas.width - shape[0].length * blockSize) / 2;
    const offsetY = (this.nextCanvas.height - shape.length * blockSize) / 2;
    
    for (let y = 0; y < shape.length; y++) {
      for (let x = 0; x < shape[y].length; x++) {
        if (shape[y][x]) {
          this.drawNextBlock(
            offsetX + x * blockSize,
            offsetY + y * blockSize,
            blockSize,
            color
          );
        }
      }
    }
  }

  drawBlock(x, y, color) {
    const pixelX = x * BLOCK_SIZE;
    const pixelY = y * BLOCK_SIZE;
    
    this.ctx.fillStyle = color;
    this.ctx.fillRect(pixelX, pixelY, BLOCK_SIZE, BLOCK_SIZE);
    
    this.ctx.strokeStyle = '#000000';
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(pixelX, pixelY, BLOCK_SIZE, BLOCK_SIZE);
    
    this.addBlockHighlight(pixelX, pixelY, BLOCK_SIZE);
  }

  drawGhostBlock(x, y) {
    const pixelX = x * BLOCK_SIZE;
    const pixelY = y * BLOCK_SIZE;
    
    this.ctx.strokeStyle = COLORS.GHOST;
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(pixelX + 2, pixelY + 2, BLOCK_SIZE - 4, BLOCK_SIZE - 4);
  }

  drawNextBlock(x, y, size, color) {
    this.nextCtx.fillStyle = color;
    this.nextCtx.fillRect(x, y, size, size);
    
    this.nextCtx.strokeStyle = '#000000';
    this.nextCtx.lineWidth = 1;
    this.nextCtx.strokeRect(x, y, size, size);
  }

  addBlockHighlight(x, y, size) {
    const gradient = this.ctx.createLinearGradient(x, y, x + size, y + size);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0.3)');
    
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(x, y, size, size);
  }

  getGhostPosition(tetromino, board) {
    let ghostY = tetromino.y;
    
    while (this.isValidPosition(tetromino, tetromino.x, ghostY + 1, board)) {
      ghostY++;
    }
    
    return ghostY;
  }

  isValidPosition(tetromino, x, y, board) {
    const shape = tetromino.getCurrentShape();
    
    for (let row = 0; row < shape.length; row++) {
      for (let col = 0; col < shape[row].length; col++) {
        if (shape[row][col]) {
          const newX = x + col;
          const newY = y + row;
          
          if (newX < 0 || newX >= BOARD_WIDTH || 
              newY >= BOARD_HEIGHT || 
              (newY >= 0 && board[newY][newX])) {
            return false;
          }
        }
      }
    }
    return true;
  }
}