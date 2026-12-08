// Phase 1 exploratory probes. NOT part of the project test suite.
// Purpose: confirm or reject suspected defects found during code reading.
// Run from the repository root:
//   npx jest --testMatch "**/docs/evidence/*.probe.js"
// The file uses the .probe.js extension so that `npm test` does NOT pick it up.
const SRC = '../../src';
const { Game } = require(`${SRC}/classes/Game.js`);
const { ScoreManager } = require(`${SRC}/classes/ScoreManager.js`);
const { InputHandler } = require(`${SRC}/classes/InputHandler.js`);
const { TetrominoFactory } = require(`${SRC}/classes/TetrominoFactory.js`);

describe('Phase 1 probes', () => {
  test('P1: automatic gravity (update) awards soft-drop points', () => {
    jest.useFakeTimers();
    jest.setSystemTime(0);
    const game = new Game();
    game.start();
    const before = game.scoreManager.getScore();
    jest.setSystemTime(game.dropTime + 1); // let one gravity tick elapse
    game.update(); // no player input at all
    const after = game.scoreManager.getScore();
    jest.useRealTimers();
    console.log(`P1 score before=${before} after gravity tick=${after}`);
  });

  test('P2: corrupted stored high score', () => {
    console.log('P2a localStorage is jest mock? '+(typeof localStorage.getItem.mock!=='undefined')+', ctor='+Object.prototype.toString.call(localStorage)); localStorage.setItem('tetris-high-score','abc');
    const sm = new ScoreManager();
    sm.score = 500;
    sm.saveHighScore();
    console.log(`P2 highScore=${sm.getHighScore()} stored=${localStorage.getItem('tetris-high-score')}`);
  });

  test('P3: 7-bag property over the first 7 pieces of a new game', () => {
    let violations = 0;
    const trials = 1000;
    for (let t = 0; t < trials; t++) {
      const game = new Game();
      game.start();
      const seq = [game.currentPiece.type, game.nextPiece.type];
      for (let i = 0; i < 5; i++) seq.push(game.factory.getNext().type);
      if (new Set(seq).size !== 7) violations++;
    }
    console.log(`P3 games whose first 7 pieces are not all distinct: ${violations}/${trials}`);
  });

  test('P4: InputHandler.destroy() removes keyboard listeners', () => {
    const fakeGame = { state: 'playing', moveLeft: jest.fn(), pause: jest.fn() };
    const handler = new InputHandler(fakeGame);
    handler.destroy();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    console.log(`P4 moveLeft calls after destroy=${fakeGame.moveLeft.mock.calls.length}`);
  });

  test('P5: isNewHighScore after saveHighScore', () => {
    // Observation: tests/setup.js mock is ineffective, so P2's 'abc' leaks into this test.
    console.log(`P5a value leaked from previous test: ${localStorage.getItem('tetris-high-score')}`);
    localStorage.clear(); // isolate this probe
    const sm = new ScoreManager();
    sm.score = 100;
    const beforeSave = sm.isNewHighScore();
    sm.saveHighScore();
    console.log(`P5 isNewHighScore before save=${beforeSave} after save=${sm.isNewHighScore()}`);
  });

  test('P6: peek() across bag boundary vs actual getNext()', () => {
    let mismatches = 0;
    for (let t = 0; t < 200; t++) {
      const f = new TetrominoFactory();
      for (let i = 0; i < 6; i++) f.getNext(); // leave 1 in bag
      const predicted = f.peek(3);
      const actual = [f.getNext().type, f.getNext().type, f.getNext().type];
      if (predicted.join() !== actual.join()) mismatches++;
    }
    console.log(`P6 peek(3) mispredictions: ${mismatches}/200`);
  });

  test('P8: collision check for a ROTATED piece (vertical I)', () => {
    const { Tetromino } = require(`${SRC}/classes/Tetromino.js`);
    const game = new Game();
    game.start();
    game.currentPiece = new Tetromino('I');
    game.currentPiece.setPosition(3, 5);
    game.rotate(); // vertical I: filled column is matrix column 2
    let moves = 0;
    while (game.moveLeft()) moves++;
    const leftCol = game.currentPiece.x + 2;
    while (game.moveRight()) moves++;
    const rightCol = game.currentPiece.x + 2;
    console.log(`P8 vertical I reachable columns: leftmost=${leftCol} rightmost=${rightCol} (board columns 0..9)`);

    // Overlap: vertical I next to a locked block that only the vertical shape touches
    const board = game.board;
    board.reset();
    board.grid[8][2] = 'X'; // in column 2, rows 6..9 belong to vertical I at (0,6)
    const vertical = new Tetromino('I');
    vertical.rotate();
    const ok = board.isValidPosition(vertical, 0, 6); // default rotation argument
    const okExplicit = board.isValidPosition(vertical, 0, 6, vertical.rotation);
    console.log(`P8b vertical I overlapping a block: isValidPosition(default)=${ok}, (explicit rotation)=${okExplicit}`);

    // Floor: hard-drop a vertical I on an empty board and count the locked blocks
    board.reset();
    game.currentPiece = new Tetromino('I');
    game.currentPiece.setPosition(3, 0);
    game.rotate();
    game.hardDrop();
    const locked = board.getGrid().flat().filter(c => c !== 0).length;
    console.log(`P8c blocks on board after hard-dropping a vertical I (expected 4): ${locked}`);
  });

  test('P9: are wall kicks / lock-out ever reached in random play?', () => {
    let rotations = 0, failedRotations = 0, kickLookups = 0, negativeY = 0, games = 0;
    for (let g = 0; g < 300; g++) {
      const game = new Game();
      const kickSpy = jest.spyOn(game, 'getWallKicks');
      game.start();
      games++;
      for (let step = 0; step < 2000 && game.state === 'playing'; step++) {
        const r = Math.random();
        if (r < 0.35) { rotations++; if (!game.rotate()) failedRotations++; }
        else if (r < 0.55) game.moveLeft();
        else if (r < 0.75) game.moveRight();
        else if (r < 0.97) game.moveDown();
        else game.hardDrop();
        if (game.currentPiece && game.currentPiece.y < 0) negativeY++;
      }
      kickLookups += kickSpy.mock.calls.length;
    }
    console.log(`P9 games=${games} rotations=${rotations} failedRotations=${failedRotations} wallKickLookups=${kickLookups} piecesWithNegativeY=${negativeY}`);
  });

  test('P7: state guards', () => {
    const game = new Game();
    const inMenu = game.moveLeft();
    game.start();
    game.pause();
    const whilePaused = game.moveLeft();
    const startWhilePaused = (game.start(), game.state);
    console.log(`P7 moveLeft in MENU=${inMenu}, while PAUSED=${whilePaused}, start() while PAUSED -> state=${startWhilePaused}`);
  });
});
