import { Tetromino } from './Tetromino.js';

export class TetrominoFactory {
  constructor() {
    this.types = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
    this.bag = [];
    this.refillBag();
  }

  refillBag() {
    this.bag = [...this.types];
    this.shuffleBag();
  }

  shuffleBag() {
    for (let i = this.bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]];
    }
  }

  getNext() {
    if (this.bag.length === 0) {
      this.refillBag();
    }
    
    const type = this.bag.pop();
    const tetromino = new Tetromino(type);
    
    tetromino.setPosition(
      Math.floor((10 - tetromino.getBounds().width) / 2),
      0
    );
    
    return tetromino;
  }

  peek(count = 1) {
    const result = [];
    let tempBag = [...this.bag];
    
    for (let i = 0; i < count; i++) {
      if (tempBag.length === 0) {
        tempBag = [...this.types];
        this.shuffleArray(tempBag);
      }
      result.push(tempBag.pop());
    }
    
    return count === 1 ? result[0] : result;
  }

  shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  reset() {
    this.bag = [];
    this.refillBag();
  }
}