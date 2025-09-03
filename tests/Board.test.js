import { Board } from '../src/classes/Board.js';
import { Tetromino } from '../src/classes/Tetromino.js';

describe('Board', () => {
  let board;

  beforeEach(() => {
    board = new Board();
  });

  describe('constructor', () => {
    test('should create empty grid', () => {
      const grid = board.getGrid();
      expect(grid).toHaveLength(20);
      expect(grid[0]).toHaveLength(10);
      expect(grid[0].every(cell => cell === 0)).toBe(true);
    });
  });

  describe('isValidPosition', () => {
    test('should return true for valid position', () => {
      const tetromino = new Tetromino('I');
      tetromino.setPosition(0, 0);
      expect(board.isValidPosition(tetromino, 0, 0)).toBe(true);
    });

    test('should return false for position out of bounds', () => {
      const tetromino = new Tetromino('I');
      expect(board.isValidPosition(tetromino, -1, 0)).toBe(false);
      expect(board.isValidPosition(tetromino, 10, 0)).toBe(false);
      expect(board.isValidPosition(tetromino, 0, 20)).toBe(false);
    });

    test('should return false for occupied position', () => {
      const tetromino = new Tetromino('I');
      tetromino.setPosition(0, 0);
      
      // Place a piece on the board
      board.grid[1][1] = 'I';
      
      expect(board.isValidPosition(tetromino, 0, 0)).toBe(false);
    });
  });

  describe('clearLines', () => {
    test('should clear full lines', () => {
      // Fill a line
      for (let x = 0; x < 10; x++) {
        board.grid[19][x] = 'I';
      }
      
      const linesCleared = board.clearLines();
      expect(linesCleared).toBe(1);
      expect(board.grid[19].every(cell => cell === 0)).toBe(true);
    });

    test('should not clear partial lines', () => {
      // Fill partial line
      for (let x = 0; x < 9; x++) {
        board.grid[19][x] = 'I';
      }
      
      const linesCleared = board.clearLines();
      expect(linesCleared).toBe(0);
    });

    test('should clear multiple lines', () => {
      // Fill two lines
      for (let x = 0; x < 10; x++) {
        board.grid[18][x] = 'I';
        board.grid[19][x] = 'I';
      }
      
      const linesCleared = board.clearLines();
      expect(linesCleared).toBe(2);
    });
  });

  describe('placeTetromino', () => {
    test('should place tetromino on board', () => {
      const tetromino = new Tetromino('O');
      tetromino.setPosition(0, 0);
      
      board.placeTetromino(tetromino, 0, 0);
      
      expect(board.grid[0][0]).toBe('O');
      expect(board.grid[0][1]).toBe('O');
      expect(board.grid[1][0]).toBe('O');
      expect(board.grid[1][1]).toBe('O');
    });
  });

  describe('reset', () => {
    test('should reset board to empty state', () => {
      board.grid[0][0] = 'I';
      board.reset();
      
      const grid = board.getGrid();
      expect(grid[0][0]).toBe(0);
      expect(grid.every(row => row.every(cell => cell === 0))).toBe(true);
    });
  });
});