// V&V test cases TC-10 … TC-15 (ScoreManager).

import { ScoreManager } from '../../src/classes/ScoreManager.js';

const HIGH_SCORE_KEY = 'tetris-high-score';

describe('V&V — Scoring', () => {
  beforeEach(() => {
    localStorage.clear(); // T-01: isolate every test from stored high scores
  });

  test('TC-10 line-clear score decision table (lines 1-4 x level 1-2)', () => {
    const table = [
      { lines: 1, level: 1, score: 40 },
      { lines: 2, level: 1, score: 100 },
      { lines: 3, level: 1, score: 300 },
      { lines: 4, level: 1, score: 1200 },
      { lines: 1, level: 2, score: 80 },
      { lines: 2, level: 2, score: 200 },
      { lines: 3, level: 2, score: 600 },
      { lines: 4, level: 2, score: 2400 }
    ];

    const actual = table.map(row => {
      // Arrange: fresh manager at the required level (precondition)
      const sm = new ScoreManager();
      sm.level = row.level;
      // Act
      sm.clearLines(row.lines);
      return { lines: sm.getLines(), level: row.level, score: sm.getScore() };
    });

    // Assert
    expect(actual).toEqual(table);
  });

  test('TC-11 level boundaries at 10 and 20 lines', () => {
    // Arrange
    const sm = new ScoreManager();
    const levelAfter = {};

    // Act: clear one line at a time and record the level at the checkpoints
    for (let lines = 1; lines <= 20; lines++) {
      sm.clearLines(1);
      if ([9, 10, 19, 20].includes(lines)) levelAfter[lines] = sm.getLevel();
    }

    // Assert
    expect(levelAfter).toEqual({ 9: 1, 10: 2, 19: 2, 20: 3 });
    expect(sm.getLines()).toBe(20);
  });

  test('TC-12 invalid scoring inputs are ignored', () => {
    // Arrange
    const sm = new ScoreManager();

    // Act: every invalid equivalence class
    expect(() => {
      sm.clearLines(0);
      sm.clearLines(5);
      sm.clearLines(-1);
      sm.clearLines('2');
      sm.clearLines(undefined);
      sm.addScore('INVALID', 10);
      sm.addScore(undefined);
    }).not.toThrow();

    // Assert
    expect({ score: sm.getScore(), lines: sm.getLines(), level: sm.getLevel() })
      .toEqual({ score: 0, lines: 0, level: 1 });
  });

  test('TC-13 hard-drop (2/cell) and soft-drop (1/cell) points', () => {
    // Arrange
    const sm = new ScoreManager();
    const scores = [];

    // Act
    sm.addScore('HARD_DROP', 18); scores.push(sm.getScore());
    sm.addScore('SOFT_DROP', 3); scores.push(sm.getScore());
    sm.addScore('HARD_DROP', 0); scores.push(sm.getScore());

    // Assert
    expect(scores).toEqual([36, 39, 39]);
  });

  test('TC-14 high score is stored, reloaded, only replaced by a higher score, and kept on reset', () => {
    // Game 1: score 1200 and save
    const first = new ScoreManager();
    first.clearLines(4);
    first.saveHighScore();
    expect(first.getHighScore()).toBe(1200);
    expect(localStorage.getItem(HIGH_SCORE_KEY)).toBe('1200');

    // Game 2 (new session): reloads the stored value
    const second = new ScoreManager();
    expect(second.getHighScore()).toBe(1200);

    // A lower score must not replace the record
    second.clearLines(2);
    second.saveHighScore();
    expect(second.getHighScore()).toBe(1200);
    expect(localStorage.getItem(HIGH_SCORE_KEY)).toBe('1200');

    // Reset clears the game values but keeps the record
    second.reset();
    expect(second.getStats()).toMatchObject({ score: 0, lines: 0, level: 1, highScore: 1200 });
  });

  test('TC-15 a corrupted stored high score does not block new records', () => {
    // Arrange: stored value is not a number
    localStorage.setItem(HIGH_SCORE_KEY, 'abc');
    const sm = new ScoreManager();

    // Act
    sm.clearLines(4); // 1200 points
    sm.saveHighScore();

    // Assert
    expect({ highScore: sm.getHighScore(), stored: localStorage.getItem(HIGH_SCORE_KEY) })
      .toEqual({ highScore: 1200, stored: '1200' });
  });
});
