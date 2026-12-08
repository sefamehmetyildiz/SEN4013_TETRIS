// Small helpers shared by the V&V test files (tests/vv/).
// This file has no ".test.js" suffix, so Jest does not run it as a test suite.

import { BOARD_WIDTH, BOARD_HEIGHT } from '../../src/constants/gameConstants.js';

// Number of non-empty cells in a board grid (or in a tetromino shape matrix).
export function countBlocks(matrix) {
  return matrix.flat().filter(cell => cell !== 0).length;
}

// Fills one board row completely with the given value.
export function fillRow(board, row, value = 'X') {
  for (let x = 0; x < BOARD_WIDTH; x++) {
    board.grid[row][x] = value;
  }
}

// Checks that the grid still has the specified size (REQ-01).
export function hasStandardSize(grid) {
  return grid.length === BOARD_HEIGHT && grid.every(row => row.length === BOARD_WIDTH);
}

export const ALL_TYPES = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
