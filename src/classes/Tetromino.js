import { TETROMINO_SHAPES } from '../constants/gameConstants.js';

export class Tetromino {
  constructor(type) {
    this.type = type;
    this.rotation = 0;
    this.x = 0;
    this.y = 0;
  }

  getCurrentShape() {
    return this.getShape(this.rotation);
  }

  getShape(rotation = this.rotation) {
    const shape = TETROMINO_SHAPES[this.type];
    const normalizedRotation = ((rotation % 4) + 4) % 4;
    
    return this.rotateMatrix(shape, normalizedRotation);
  }

  rotateMatrix(matrix, times) {
    let result = matrix;
    
    for (let i = 0; i < times; i++) {
      result = this.rotateMatrixOnce(result);
    }
    
    return result;
  }

  rotateMatrixOnce(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const rotated = Array(cols).fill(null).map(() => Array(rows).fill(0));
    
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        rotated[col][rows - 1 - row] = matrix[row][col];
      }
    }
    
    return rotated;
  }

  rotate() {
    this.rotation = (this.rotation + 1) % 4;
  }

  rotateReverse() {
    this.rotation = (this.rotation - 1 + 4) % 4;
  }

  move(dx, dy) {
    this.x += dx;
    this.y += dy;
  }

  setPosition(x, y) {
    this.x = x;
    this.y = y;
  }

  clone() {
    const cloned = new Tetromino(this.type);
    cloned.rotation = this.rotation;
    cloned.x = this.x;
    cloned.y = this.y;
    return cloned;
  }

  getBounds() {
    const shape = this.getCurrentShape();
    let minX = shape[0].length, maxX = -1;
    let minY = shape.length, maxY = -1;
    
    for (let row = 0; row < shape.length; row++) {
      for (let col = 0; col < shape[row].length; col++) {
        if (shape[row][col]) {
          minX = Math.min(minX, col);
          maxX = Math.max(maxX, col);
          minY = Math.min(minY, row);
          maxY = Math.max(maxY, row);
        }
      }
    }
    
    return {
      minX, maxX, minY, maxY,
      width: maxX - minX + 1,
      height: maxY - minY + 1
    };
  }
}