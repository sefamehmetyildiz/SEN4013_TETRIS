// V&V test cases TC-16 … TC-20 (Game: state machine and integration).

import { Game } from '../../src/classes/Game.js';
import { Tetromino } from '../../src/classes/Tetromino.js';
import { GAME_STATES } from '../../src/constants/gameConstants.js';
import { countBlocks } from './helpers.js';

const { MENU, PLAYING, PAUSED, GAME_OVER } = GAME_STATES;

describe('V&V — Game state machine and integration', () => {
  beforeEach(() => {
    localStorage.clear(); // T-01
    jest.useFakeTimers();  // Date.now() is controlled by the test
    jest.setSystemTime(0);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('TC-16 valid state transitions, and restart resets the game', () => {
    // Arrange
    const game = new Game();
    const visited = [game.state];

    // Act: follow one valid path through the model
    game.start(); visited.push(game.state);
    game.pause(); visited.push(game.state);
    game.pause(); visited.push(game.state);
    game.scoreManager.clearLines(1);  // some progress in the game
    game.board.grid[19][0] = 'X';
    game.gameOver(); visited.push(game.state);
    game.restart(); visited.push(game.state);

    // Assert: states along the path
    expect(visited).toEqual([MENU, PLAYING, PAUSED, PLAYING, GAME_OVER, PLAYING]);

    // Assert: nothing from the previous game is left
    const s = game.getState();
    expect({ score: s.score, lines: s.lines, level: s.level, blocks: countBlocks(s.board) })
      .toEqual({ score: 0, lines: 0, level: 1, blocks: 0 });
    expect(s.currentPiece).not.toBeNull();
  });

  test('TC-17 invalid events are ignored and the game is frozen while paused', () => {
    const game = new Game();

    // MENU: movement is not allowed
    expect(game.moveLeft()).toBe(false);
    expect(game.rotate()).toBe(false);
    expect(() => game.hardDrop()).not.toThrow();
    game.pause();
    expect(game.state).toBe(MENU);

    // PAUSED: movement and gravity are not allowed
    game.start();
    game.pause();
    const before = { x: game.currentPiece.x, y: game.currentPiece.y, rotation: game.currentPiece.rotation };
    expect(game.moveLeft()).toBe(false);
    expect(game.moveDown()).toBe(false);
    expect(game.rotate()).toBe(false);
    jest.setSystemTime(5000); // 5 seconds pass
    game.update();
    game.start();             // start is only valid in MENU
    expect(game.state).toBe(PAUSED);
    expect({ x: game.currentPiece.x, y: game.currentPiece.y, rotation: game.currentPiece.rotation })
      .toEqual(before);

    // GAME_OVER: pause and movement are not allowed
    game.gameOver();
    game.pause();
    expect(game.moveLeft()).toBe(false);
    expect(game.state).toBe(GAME_OVER);
  });

  test('TC-18 game over when a new piece cannot be placed', () => {
    // Arrange
    const game = new Game();
    game.start();
    game.scoreManager.clearLines(1); // score 40
    for (let row = 0; row <= 1; row++) {
      for (let x = 0; x <= 8; x++) game.board.grid[row][x] = 'X'; // spawn area blocked, rows not full
    }

    // Act
    game.spawnNextPiece();

    // Assert
    expect(game.state).toBe(GAME_OVER);
    expect(game.scoreManager.getHighScore()).toBe(40);
    expect(localStorage.getItem('tetris-high-score')).toBe('40');
  });

  test('TC-19 integration: hard drop completes two rows and updates score, lines and board', () => {
    // Arrange
    const game = new Game();
    game.start();
    for (const row of [18, 19]) {
      for (let x = 0; x < 10; x++) {
        if (x !== 4 && x !== 5) game.board.grid[row][x] = 'X';
      }
    }
    const oPiece = new Tetromino('O');
    oPiece.setPosition(4, 0);
    game.currentPiece = oPiece;

    // Act
    game.hardDrop();

    // Assert: 18 cells x 2 (hard drop) + 100 x level 1 (double) = 136
    const s = game.getState();
    expect({ score: s.score, lines: s.lines, level: s.level, blocks: countBlocks(s.board), state: s.state })
      .toEqual({ score: 136, lines: 2, level: 1, blocks: 0, state: PLAYING });
    expect(s.currentPiece).not.toBe(oPiece);
  });

  test('TC-20 automatic gravity moves the piece but does not give soft-drop points', () => {
    // Arrange
    const game = new Game();
    game.start();
    const y0 = game.currentPiece.y;

    // Act: no player input, only time passes
    jest.setSystemTime(game.dropTime + 1);
    game.update();

    // Assert
    expect(game.currentPiece.y).toBe(y0 + 1);       // gravity works
    expect(game.scoreManager.getScore()).toBe(0);   // A-06: gravity is not a soft drop
  });
});
