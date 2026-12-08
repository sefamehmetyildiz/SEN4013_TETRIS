// V&V test cases TC-07 … TC-09 (Tetromino).

import { Tetromino } from '../../src/classes/Tetromino.js';
import { countBlocks, ALL_TYPES } from './helpers.js';

describe('V&V — Tetromino', () => {
  test('TC-07 shape invariants for all 7 pieces (4 blocks, 4 x CW = identity)', () => {
    ALL_TYPES.forEach(type => {
      // Arrange
      const piece = new Tetromino(type);
      const original = piece.getCurrentShape();

      // Assert: every orientation has exactly 4 blocks
      for (let r = 0; r < 4; r++) {
        expect({ type, r, blocks: countBlocks(piece.getShape(r)) }).toEqual({ type, r, blocks: 4 });
      }

      // Act: a full turn
      for (let i = 0; i < 4; i++) piece.rotate();

      // Assert: back to the original shape and orientation
      expect({ type, rotation: piece.rotation, shape: piece.getCurrentShape() })
        .toEqual({ type, rotation: 0, shape: original });
    });
  });

  test('TC-08 counter-clockwise rotation is the inverse of clockwise rotation', () => {
    ALL_TYPES.forEach(type => {
      // Arrange
      const piece = new Tetromino(type);
      const original = piece.getCurrentShape();

      // Act + Assert: CW then CCW returns to the start
      piece.rotate();
      piece.rotateReverse();
      expect({ type, rotation: piece.rotation, shape: piece.getCurrentShape() })
        .toEqual({ type, rotation: 0, shape: original });

      // Act + Assert: one CCW step from 0 equals three CW steps (wrap-around 0 -> 3)
      const ccw = new Tetromino(type);
      ccw.rotateReverse();
      const cw3 = new Tetromino(type);
      cw3.rotate(); cw3.rotate(); cw3.rotate();
      expect({ type, rotation: ccw.rotation, shape: ccw.getCurrentShape() })
        .toEqual({ type, rotation: 3, shape: cw3.getCurrentShape() });
    });
  });

  test('TC-09 changing a clone does not change the original', () => {
    // Arrange
    const original = new Tetromino('T');
    original.setPosition(5, 10);
    original.rotation = 2;

    // Act
    const copy = original.clone();
    copy.move(1, 1);
    copy.rotate();

    // Assert
    expect({ x: original.x, y: original.y, rotation: original.rotation }).toEqual({ x: 5, y: 10, rotation: 2 });
    expect({ x: copy.x, y: copy.y, rotation: copy.rotation }).toEqual({ x: 6, y: 11, rotation: 3 });
  });
});
