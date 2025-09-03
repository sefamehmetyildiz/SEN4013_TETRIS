import { Tetromino } from '../src/classes/Tetromino.js';

describe('Tetromino', () => {
  describe('constructor', () => {
    test('should create tetromino with correct type', () => {
      const tetromino = new Tetromino('I');
      expect(tetromino.type).toBe('I');
      expect(tetromino.rotation).toBe(0);
    });
  });

  describe('getCurrentShape', () => {
    test('should return correct shape for I piece', () => {
      const tetromino = new Tetromino('I');
      const shape = tetromino.getCurrentShape();
      
      expect(shape).toEqual([
        [0, 0, 0, 0],
        [1, 1, 1, 1],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
      ]);
    });

    test('should return correct shape for O piece', () => {
      const tetromino = new Tetromino('O');
      const shape = tetromino.getCurrentShape();
      
      expect(shape).toEqual([
        [1, 1],
        [1, 1]
      ]);
    });
  });

  describe('rotate', () => {
    test('should rotate piece clockwise', () => {
      const tetromino = new Tetromino('I');
      tetromino.rotate();
      
      expect(tetromino.rotation).toBe(1);
      
      const shape = tetromino.getCurrentShape();
      expect(shape).toEqual([
        [0, 0, 1, 0],
        [0, 0, 1, 0],
        [0, 0, 1, 0],
        [0, 0, 1, 0]
      ]);
    });

    test('should wrap rotation after 4 turns', () => {
      const tetromino = new Tetromino('I');
      
      for (let i = 0; i < 4; i++) {
        tetromino.rotate();
      }
      
      expect(tetromino.rotation).toBe(0);
    });
  });

  describe('move', () => {
    test('should move piece by given offset', () => {
      const tetromino = new Tetromino('I');
      tetromino.setPosition(0, 0);
      tetromino.move(1, 2);
      
      expect(tetromino.x).toBe(1);
      expect(tetromino.y).toBe(2);
    });
  });

  describe('clone', () => {
    test('should create identical copy', () => {
      const original = new Tetromino('T');
      original.setPosition(5, 10);
      original.rotation = 2;
      
      const clone = original.clone();
      
      expect(clone.type).toBe(original.type);
      expect(clone.x).toBe(original.x);
      expect(clone.y).toBe(original.y);
      expect(clone.rotation).toBe(original.rotation);
      expect(clone).not.toBe(original);
    });
  });

  describe('getBounds', () => {
    test('should return correct bounds for I piece', () => {
      const tetromino = new Tetromino('I');
      const bounds = tetromino.getBounds();
      
      expect(bounds.width).toBe(4);
      expect(bounds.height).toBe(1);
      expect(bounds.minX).toBe(0);
      expect(bounds.maxX).toBe(3);
      expect(bounds.minY).toBe(1);
      expect(bounds.maxY).toBe(1);
    });

    test('should return correct bounds for O piece', () => {
      const tetromino = new Tetromino('O');
      const bounds = tetromino.getBounds();
      
      expect(bounds.width).toBe(2);
      expect(bounds.height).toBe(2);
    });
  });
});