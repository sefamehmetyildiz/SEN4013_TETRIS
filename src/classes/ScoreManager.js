import { SCORING } from '../constants/gameConstants.js';

export class ScoreManager {
  constructor() {
    this.score = 0;
    this.lines = 0;
    this.level = 1;
    this.highScore = this.loadHighScore();
  }

  reset() {
    this.score = 0;
    this.lines = 0;
    this.level = 1;
  }

  addScore(type, multiplier = 1) {
    let points = 0;
    
    switch (type) {
      case 'SOFT_DROP':
        points = SCORING.SOFT_DROP * multiplier;
        break;
      case 'HARD_DROP':
        points = SCORING.HARD_DROP * multiplier;
        break;
      default:
        return;
    }
    
    this.score += points;
  }

  clearLines(linesCleared) {
    let points = 0;
    
    switch (linesCleared) {
      case 1:
        points = SCORING.SINGLE * this.level;
        break;
      case 2:
        points = SCORING.DOUBLE * this.level;
        break;
      case 3:
        points = SCORING.TRIPLE * this.level;
        break;
      case 4:
        points = SCORING.TETRIS * this.level;
        break;
      default:
        return;
    }
    
    this.score += points;
    this.lines += linesCleared;
    
    const newLevel = Math.floor(this.lines / 10) + 1;
    if (newLevel > this.level) {
      this.level = newLevel;
    }
  }

  getScore() {
    return this.score;
  }

  getLines() {
    return this.lines;
  }

  getLevel() {
    return this.level;
  }

  getHighScore() {
    return this.highScore;
  }

  saveHighScore() {
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem('tetris-high-score', this.highScore.toString());
    }
  }

  loadHighScore() {
    const saved = localStorage.getItem('tetris-high-score');
    return saved ? parseInt(saved, 10) : 0;
  }

  isNewHighScore() {
    return this.score > this.highScore;
  }

  getStats() {
    return {
      score: this.score,
      lines: this.lines,
      level: this.level,
      highScore: this.highScore,
      isNewHighScore: this.isNewHighScore()
    };
  }
}