// V&V test cases TC-01 … TC-06 (Board and collision).
// Expected values come from docs/software-requirements.md, not from the code.

import { Board } from '../../src/classes/Board.js';
import { Tetromino } from '../../src/classes/Tetromino.js';
import { Game } from '../../src/classes/Game.js';
import { countBlocks, fillRow, hasStandardSize } from './helpers.js';

describe('V&V — Board and collision', () => {
  let board;

  beforeEach(() => {
    localStorage.clear(); // T-01: the localStorage mock in tests/setup.js has no effect
    board = new Board();
  });

  test('TC-01 playfield boundary values (left, right, bottom, top)', () => {
    // Arrange: O piece, 2x2, no empty matrix cells
    const piece = new Tetromino('O');
    const cases = [
      { x: -1, y: 0, valid: false }, // left, just outside
      { x: 0, y: 0, valid: true },   // left, on the limit
      { x: 8, y: 0, valid: true },   // right, on the limit (cols 8-9)
      { x: 9, y: 0, valid: false },  // right, just outside (col 10)
      { x: 4, y: 18, valid: true },  // bottom, on the limit (rows 18-19)
      { x: 4, y: 19, valid: false }, // bottom, just outside (row 20)
      { x: 4, y: -1, valid: true }   // top, partly above the field (A-03)
    ];

    // Act
    const actual = cases.map(c => ({ x: c.x, y: c.y, valid: board.isValidPosition(piece, c.x, c.y) }));

    // Assert: comparing whole arrays shows exactly which boundary failed
    expect(actual).toEqual(cases);
  });

  test('TC-02 collision with a locked block (overlap vs. touching)', () => {
    // Arrange
    board.grid[10][5] = 'X';
    const piece = new Tetromino('O');

    // Act + Assert
    expect(board.isValidPosition(piece, 4, 9)).toBe(false); // overlaps (5,10)
    expect(board.isValidPosition(piece, 4, 8)).toBe(true);  // directly above
    expect(board.isValidPosition(piece, 6, 9)).toBe(true);  // right neighbour
    expect(board.isValidPosition(piece, 3, 9)).toBe(true);  // left neighbour
  });

  test('TC-03 clearing non-adjacent full rows shifts the row between them', () => {
    // Arrange
    fillRow(board, 17);
    fillRow(board, 19);
    board.grid[18][0] = 'M';

    // Act
    const cleared = board.clearLines();

    // Assert
    expect(cleared).toBe(2);
    expect(board.grid[19][0]).toBe('M');
    expect(countBlocks(board.grid)).toBe(1);
    expect(hasStandardSize(board.grid)).toBe(true);
  });

  test('TC-04 clearing four rows at once (Tetris)', () => {
    // Arrange
    for (let row = 16; row <= 19; row++) fillRow(board, row);
    board.grid[15][3] = 'M';

    // Act
    const cleared = board.clearLines();

    // Assert
    expect(cleared).toBe(4);
    expect(board.grid[19][3]).toBe('M');
    expect(countBlocks(board.grid)).toBe(1);
    expect(hasStandardSize(board.grid)).toBe(true);
  });

  test('TC-05 ghost piece landing row, without moving the piece', () => {
    // Arrange
    const piece = new Tetromino('O');
    piece.setPosition(4, 0);

    // Act + Assert: empty board
    expect(board.getGhostPosition(piece, 4, 0)).toBe(18);

    // Act + Assert: obstacle at (4,15)
    board.grid[15][4] = 'X';
    expect(board.getGhostPosition(piece, 4, 0)).toBe(13);

    // The ghost calculation must not move the real piece
    expect(piece.y).toBe(0);
    expect(piece.x).toBe(4);
  });

  test('TC-06 a rotated (vertical I) piece reaches both walls and keeps 4 blocks when it lands', () => {
    // Arrange
    const game = new Game();
    game.start();
    game.board.reset();
    game.currentPiece = new Tetromino('I');
    game.currentPiece.setPosition(3, 5);
    game.rotate(); // vertical I: its blocks are in matrix column 2

    // Act: move as far left / right as the game allows
    while (game.moveLeft()) { /* keep moving */ }
    const leftmostColumn = game.currentPiece.x + 2;
    while (game.moveRight()) { /* keep moving */ }
    const rightmostColumn = game.currentPiece.x + 2;

    // Act: hard-drop a new vertical I on an empty board
    game.board.reset();
    game.currentPiece = new Tetromino('I');
    game.currentPiece.setPosition(3, 0);
    game.rotate();
    game.hardDrop();
    const blocksOnBoard = countBlocks(game.board.getGrid());

    // Assert
    expect({ leftmostColumn, rightmostColumn, blocksOnBoard })
      .toEqual({ leftmostColumn: 0, rightmostColumn: 9, blocksOnBoard: 4 });
  });
});
