# Defect Report

All defects were found by executing the real code (Jest test cases or the probe file `docs/evidence/phase1-probes.probe.js`). None of them was fixed: this project verifies the existing software, and the fixes are **recommendations** only.

Severity scale: **High** = a core game rule is broken for the player; **Medium** = a visible wrong result or unreliable tests; **Low** = limited impact or an unused API.

## Summary

| ID | Title | Module | Severity | Found by | Status |
|---|---|---|---|---|---|
| D-07 | Collision check ignores the piece's rotation | Board / Game | **High** | TC-06, probe P8, P9 | Open |
| D-01 | Automatic gravity awards soft-drop points | Game | Medium | TC-20, probe P1, browser | Open |
| D-02 | Corrupted stored high score blocks all future records | ScoreManager | Medium | TC-15, probe P2 | Open |
| T-01 | `localStorage` mock in the test setup has no effect | tests/setup.js | Medium (test infrastructure) | probe P2a/P5a | Open (worked around in the new tests) |
| D-03 | 7-bag guarantee broken for the first pieces of a game | Game / TetrominoFactory | Low | probe P3 | Open |
| D-04 | `InputHandler.destroy()` does not remove the key listeners | InputHandler | Low | probe P4 | Open |
| D-05 | `peek()` predicts the wrong pieces past the end of the bag | TetrominoFactory | Low | probe P6 | Open |
| D-06 | `isNewHighScore()` is always false after saving | ScoreManager | Low | probe P5 | Open |

---

## D-07 — Collision check ignores the piece's rotation (High)
- **Location:** `src/classes/Board.js:14` (`isValidPosition(tetromino, x, y, rotation = 0)`); callers `Game.js:110, 116, 134, 166` and `Board.js:74` do not pass the rotation.
- **Requirement violated:** REQ-02 (walls/floor), REQ-03 (no overlap), REQ-09 (4 blocks).
- **Steps to reproduce:** `npx jest tests/vv/board.vv.test.js -t TC-06`. Manually: start the game, rotate an I piece to vertical, and try to move it against the left wall.
- **Expected:** The vertical I reaches columns 0 and 9; a hard drop on an empty board leaves 4 blocks.
- **Actual:** It reaches only columns 2–8; the hard drop leaves **2** blocks (the other 2 are placed below row 19 and silently dropped by `placeTetromino`). A rotated piece can also be accepted on top of a locked block (probe P8b: `true` instead of `false`).
- **Further consequence:** The rotation check in `Game.rotate()` always succeeds, so the wall-kick code (`Game.js:114-125, 177-213`) and the lock-out branch (`147-148`) can never run. Evidence: probe P9 — 46,410 rotations in 300 random games, 0 wall-kick calls (see `coverage-analysis.md` §3).
- **Recommended fix:** Use the piece's own rotation as the default: `isValidPosition(tetromino, x, y, rotation = tetromino.rotation)`. After this change, re-run all tests, and check the wall-kick tables (hypothesis H-01 in `repository-analysis.md`), because they will start to run.

## D-01 — Automatic gravity awards soft-drop points (Medium)
- **Location:** `Game.update()` (`Game.js:63-67`) calls `moveDown()`, which always calls `addScore('SOFT_DROP')` (`Game.js:84`).
- **Requirement violated:** REQ-11 with assumption A-06 (soft drop = the ↓ key, HOW-TO-PLAY "Controls").
- **Steps to reproduce:** `npx jest tests/vv/game.vv.test.js -t TC-20`. In the browser: start a game and press nothing; the score increases by 1 for every row the piece falls (observed: 36 → 37 after a hard drop, without any key).
- **Expected:** Score 0 after one gravity step. **Actual:** Score 1.
- **Recommended fix:** Let `update()` move the piece without scoring (for example, a separate `applyGravity()` that uses `movePiece(0, 1)` and `lockPiece()`), and keep scoring only in the player's `moveDown()`.
- **Note:** The expected result depends on assumption A-06. If the product owner decided that gravity should score, this would be a documentation issue instead.

## D-02 — Corrupted stored high score blocks all future records (Medium)
- **Location:** `ScoreManager.loadHighScore()` (`ScoreManager.js:86-89`).
- **Requirement violated:** REQ-13.
- **Steps to reproduce:** `npx jest tests/vv/score.vv.test.js -t TC-15`. In the browser: `localStorage.setItem('tetris-high-score','abc')`, then reload the page and play.
- **Expected:** High score 1200 saved. **Actual:** `NaN`; the stored value stays `'abc'`. `score > NaN` is always false, so no record can ever be saved again.
- **Recommended fix:** `const n = parseInt(saved, 10); return Number.isFinite(n) && n >= 0 ? n : 0;`

## T-01 — `localStorage` mock in `tests/setup.js` has no effect (Medium, test infrastructure)
- **Location:** `tests/setup.js:30-36, 55`.
- **Problem:** In jsdom, `window.localStorage` cannot be replaced by assignment, so `global.localStorage = localStorageMock` silently does nothing. Tests use the real jsdom `Storage`, and values written in one test are visible in the next test.
- **Evidence:** Probe P2a (`[object Storage]`, not a Jest mock); probe P5a (the value `'abc'` written by P2 was read in P5).
- **Impact:** Tests that depend on the high score can pass or fail depending on the test order.
- **Workaround used:** Every new V&V test file calls `localStorage.clear()` in `beforeEach`.
- **Recommended fix:** Use `jest.spyOn(Storage.prototype, 'getItem')` etc., or simply `localStorage.clear()` in the global `beforeEach`.

## D-03 — 7-bag guarantee broken for the first pieces of a game (Low)
- **Location:** `Game` constructor takes `nextPiece` from the first bag (`Game.js:22`), then `start()` calls `factory.reset()` (`Game.js:30`) and uses the old `nextPiece` as the first piece.
- **Expected (7-bag rule, as implemented by `TetrominoFactory`):** The first 7 pieces are 7 different types.
- **Actual:** A type repeats within the first 7 pieces in about 6 of 7 games (probe P3, five runs of 1000 games: 848, 859, 867, 851, 850; the theoretical value is 6/7 ≈ 857. The saved output file contains the last run).
- **Recommended fix:** In `start()`, reset the factory first, then take both `currentPiece` and `nextPiece` from the new bag.

## D-04 — `InputHandler.destroy()` does not remove the key listeners (Low)
- **Location:** `InputHandler.js:13-14` adds arrow functions; `InputHandler.js:108-109` removes `this.handleKeyDown`, which is a different function.
- **Actual:** After `destroy()`, an `ArrowLeft` key event still calls `game.moveLeft()` (probe P4).
- **Recommended fix:** Store the bound handlers (`this.onKeyDown = e => this.handleKeyDown(e)`) and remove the same references.

## D-05 — `peek()` predicts the wrong pieces past the end of the bag (Low)
- **Location:** `TetrominoFactory.peek()` (`TetrominoFactory.js:38-51`) shuffles a temporary bag that is not the one `getNext()` will use.
- **Actual:** 193–199 wrong predictions in 200 trials (probe P6). `peek()` is not used by the game, so players are not affected today.
- **Recommended fix:** Generate the next bag in advance and use it in both `peek()` and `getNext()`, or remove the unused method.

## D-06 — `isNewHighScore()` is always false after saving (Low)
- **Location:** `ScoreManager.saveHighScore()` sets `highScore = score`, after which `score > highScore` is false (`ScoreManager.js:79-93`).
- **Actual:** `true` before saving, `false` after (probe P5). `getStats().isNewHighScore` can therefore never report a new record at game over.
- **Recommended fix:** Store a `newRecord` flag inside `saveHighScore()`.

---

## Other findings (not defects in the game logic)

| ID | Type | Finding | Evidence |
|---|---|---|---|
| F-01 | Documentation | README claims "90%+ coverage"; the baseline was 16.35%. | `baseline-coverage.txt` |
| F-02 | Documentation | Scripts `test:watch`, `lint:fix`, `typecheck`, `deploy`, `preview` are documented but do not exist. | `npm run` → "Missing script" |
| F-03 | Documentation | Files `tetrominoShapes.js`, `colors.js` and the `docs/` folder in the README tree do not exist. | file listing |
| F-04 | Validation | HOW-TO-PLAY promises T-Spin, combo and Perfect Clear bonuses; they are not implemented. | `ScoreManager.js` has no such logic |
| F-05 | Static analysis | ESLint reports 241 errors and 4 warnings even without the line-ending rule, so `npm run build` and the CI test job fail. | `baseline-lint.txt` |
| F-06 | Architecture | `game.html` is a second, independent implementation with different rules (e.g. drop speed), not covered by any test. | `game.html:409` |
