# Test Cases

Template fields: Test ID, Title, Requirement ID, Testing Method, Objective, Preconditions, Input Data, Test Steps, Expected Result, Actual Result, Pass/Fail Status, Explanation.
Two extra lines answer "What would constitute a defect?" and "How can it be reproduced?".

- **Expected results** come from `software-requirements.md` (REQ-xx / A-xx), not from the code.
- **Actual Result** and **Status** were filled in from the real Jest run on 2026-12-08 (`docs/evidence/phase3-test-run.txt`).
- Coordinates are `(x = column, y = row)`. Row 0 is the top and row 19 is the bottom. Column 0 is the left wall side.
- "O piece" = 2×2 block with no empty matrix cells. "Vertical I" = I piece rotated once clockwise; its blocks are in matrix column 2.
- Common reproduce command: `npx jest tests/vv --verbose` from the repository root.

---

## A. Board and collision

### TC-01 — Playfield boundary values (left, right, bottom, top)
- **Requirement:** REQ-01, REQ-02, REQ-04
- **Method:** Boundary Value Analysis
- **Objective:** Check that `isValidPosition` accepts the last valid position and rejects the first invalid position at each of the four edges.
- **Preconditions:** Empty board; O piece, rotation 0.
- **Input data:**

| # | (x, y) | Edge | Expected |
|---|---|---|---|
| 1 | (−1, 0) | left, just outside | `false` |
| 2 | (0, 0) | left, on the limit | `true` |
| 3 | (8, 0) | right, on the limit (cols 8–9) | `true` |
| 4 | (9, 0) | right, just outside (col 10) | `false` |
| 5 | (4, 18) | bottom, on the limit (rows 18–19) | `true` |
| 6 | (4, 19) | bottom, just outside (row 20) | `false` |
| 7 | (4, −1) | top, partly above the field | `true` (A-03) |

- **Steps:** 1. Create `Board` and `Tetromino('O')`. 2. Call `isValidPosition(piece, x, y)` for each row. 3. Compare with the expected value.
- **Expected result:** As in the table.
- **Actual result (2026-12-08, Jest 29.7):** All 7 boundary points returned the expected value. **Status:** ✅ Pass
- **Explanation:** Off-by-one errors are most likely exactly at the edges, so BVA tests the value on the limit and the value just past it. The existing tests check only three invalid points with the I piece and never the **valid** limit values. The O piece is used because its matrix has no empty cells, so the piece edge equals the matrix edge.
- **Defect if:** Any valid limit is rejected, or any outside value is accepted.

### TC-02 — Collision with a locked block
- **Requirement:** REQ-03
- **Method:** Equivalence Partitioning
- **Objective:** Check one representative from each class: *overlapping*, *touching from above*, *touching from the side*.
- **Preconditions:** Empty board with one locked block at (5, 10).
- **Input data:** O piece at (4, 9) → overlaps (5,10); (4, 8) → directly above; (6, 9) → right neighbour; (3, 9) → left neighbour.
- **Steps:** Set `grid[10][5] = 'X'`, then call `isValidPosition` for each position.
- **Expected result:** (4,9) `false`; (4,8) `true`; (6,9) `true`; (3,9) `true`.
- **Actual result (2026-12-08, Jest 29.7):** (4,9) false; (4,8) true; (6,9) true; (3,9) true. **Status:** ✅ Pass
- **Explanation:** The existing test has only one "occupied" case. Touching is **not** colliding; if a piece were blocked by a *neighbouring* cell, the player could not fill gaps. One test per class is enough because all cells in the same class behave the same way.
- **Defect if:** An overlapping position is accepted, or a touching position is rejected.

### TC-03 — Clearing non-adjacent full rows shifts the rows above
- **Requirement:** REQ-05
- **Method:** Functional (black-box)
- **Objective:** Check that two **non-adjacent** full rows are cleared and the partial row between them moves down to the correct row.
- **Preconditions:** Empty board.
- **Input data:** Rows 17 and 19 completely filled; row 18 has only one marker block `'M'` at column 0.
- **Steps:** 1. Fill the board as described. 2. Call `clearLines()`.
- **Expected result:** Returns `2`. The marker is now at (0, 19). All other cells are empty. The board still has 20 rows of 10 columns.
- **Actual result (2026-12-08, Jest 29.7):** Returned 2; marker at (0,19); 1 block left; board 20 × 10. **Status:** ✅ Pass
- **Explanation:** The existing tests only clear **adjacent** bottom rows and never check where the remaining blocks end up. A wrong row index during the shift would leave the marker in the wrong place or delete it.
- **Defect if:** Wrong count, the marker is missing or in the wrong row, or the board size changes.

### TC-04 — Clearing four rows at once (Tetris)
- **Requirement:** REQ-06, REQ-01
- **Method:** Functional / Boundary Value Analysis (maximum number of lines)
- **Objective:** Check the maximum clear of 4 rows.
- **Preconditions:** Empty board.
- **Input data:** Rows 16–19 full; marker `'M'` at (3, 15).
- **Steps:** Fill the board, then call `clearLines()`.
- **Expected result:** Returns `4`. The marker is at (3, 19). Exactly 1 non-empty cell remains. The board is 20 × 10.
- **Actual result (2026-12-08, Jest 29.7):** Returned 4; marker at (3,19); 1 block left; board 20 × 10. **Status:** ✅ Pass
- **Explanation:** 4 lines is the upper limit and gives the highest score. It is not covered by the existing tests.
- **Defect if:** The count is not 4, or the marker is not moved down by 4 rows.

### TC-05 — Ghost piece landing row
- **Requirement:** REQ-07
- **Method:** Functional
- **Objective:** Check that the ghost position is the lowest valid row, both on an empty board and above an obstacle, and that the piece itself does not move.
- **Preconditions:** Empty board; O piece at (4, 0).
- **Input data:** Case 1: empty board. Case 2: block at (4, 15).
- **Steps:** 1. Call `getGhostPosition(piece, 4, 0)`. 2. Place the block. 3. Call it again. 4. Check `piece.y`.
- **Expected result:** Case 1 → `18` (piece rows 18–19 on the floor). Case 2 → `13` (piece rows 13–14, directly on the block). `piece.y` is still `0`.
- **Actual result (2026-12-08, Jest 29.7):** Ghost rows 18 and 13; piece still at (4,0). **Status:** ✅ Pass
- **Explanation:** `getGhostPosition` has 0% coverage in the baseline (`Board.js:73-77`). The ghost is a visible feature; a wrong value misleads the player.
- **Defect if:** Wrong row, or the piece position changes.

### TC-06 — A rotated piece can reach both walls and keeps all 4 blocks when it lands
- **Requirement:** REQ-02, REQ-09
- **Method:** Integration (Game → Board → Tetromino), Boundary Value Analysis
- **Objective:** Check that collision checks use the **current** orientation of the piece.
- **Preconditions:** Game started; the current piece is replaced with an I piece at (3, 5).
- **Input data:** Rotate once (vertical I). Then move left until blocked, then move right until blocked. Then, on an empty board, a new vertical I at (3, 0) is hard-dropped.
- **Steps:** 1. `rotate()`. 2. Repeat `moveLeft()` until it returns `false`; record the block column (`x + 2`). 3. Repeat `moveRight()`; record the column. 4. Reset the board, set a new I at (3, 0), `rotate()`, `hardDrop()`. 5. Count the non-empty cells.
- **Expected result:** Leftmost column `0`, rightmost column `9`. After the hard drop, exactly `4` blocks are on the board, in one column, rows 16–19.
- **Actual result (2026-12-08, Jest 29.7):** Leftmost column **2**, rightmost column **8**, **2** blocks on the board after the hard drop. **Status:** ❌ **Fail → defect D-07**
- **Explanation:** A vertical I piece is the standard way to fill a 1-wide well at the wall. If it cannot reach column 0 or 9, or loses blocks below the floor, the game breaks a basic rule. This case was found while designing TC-01: `Board.isValidPosition` has a parameter `rotation = 0`, and `Game` never passes the piece's rotation.
- **Defect if:** Any column limit other than 0/9, or a block count other than 4.

---

## B. Tetromino

### TC-07 — Shape invariants for all 7 pieces
- **Requirement:** REQ-08, REQ-09
- **Method:** Property / invariant testing
- **Objective:** For every piece type I, O, T, S, Z, J, L: every orientation has exactly 4 blocks, and 4 clockwise rotations give back the original shape.
- **Preconditions:** None.
- **Input data:** The 7 types; rotations 0–3.
- **Steps:** For each type: 1. Count the blocks in `getShape(r)` for r = 0..3. 2. Save the initial shape, call `rotate()` 4 times, compare.
- **Expected result:** Count = 4 for all 28 orientations. After 4 rotations: same shape and `rotation === 0`.
- **Actual result (2026-12-08, Jest 29.7):** All 28 orientations have 4 blocks; all 7 types return to the original shape and rotation 0. **Status:** ✅ Pass
- **Explanation:** The existing test checks only that the rotation **number** wraps for the I piece, not the shape, and not the other 6 pieces. An invariant over all inputs is stronger than one example.
- **Defect if:** Any orientation has ≠ 4 blocks, or the shape differs after a full turn.

### TC-08 — Counter-clockwise rotation is the inverse of clockwise rotation
- **Requirement:** REQ-08
- **Method:** Property testing (inverse property), Structural (covers `rotateReverse`)
- **Objective:** Check that `rotateReverse()` undoes `rotate()` and that going backwards from orientation 0 gives orientation 3.
- **Preconditions:** None.
- **Input data:** The 7 types.
- **Steps:** For each type: 1. `rotate()` then `rotateReverse()` → compare with the original. 2. On a new piece, call `rotateReverse()` once → compare with a piece rotated 3 times clockwise.
- **Expected result:** Step 1: original shape, `rotation === 0`. Step 2: `rotation === 3`, and the shapes are equal.
- **Actual result (2026-12-08, Jest 29.7):** CW + CCW returns to the original for all 7 types; CCW from 0 gives rotation 3, equal to 3 × CW. **Status:** ✅ Pass
- **Explanation:** `rotateReverse` is the only uncovered line in `Tetromino.js` (line 51). The wrap-around from 0 to 3 is a boundary of the modulo arithmetic, where negative numbers often cause errors in JavaScript (`-1 % 4 === -1`).
- **Defect if:** The inverse does not return to the original, or 0 does not wrap to 3.

### TC-09 — Clone is independent of the original
- **Requirement:** REQ-09 (a copied piece must not change the real piece)
- **Method:** Functional
- **Objective:** Check that changing a clone does not change the original (deep enough copy).
- **Preconditions:** T piece at (5, 10), rotation 2.
- **Input data:** On the clone: `move(1, 1)` and `rotate()`.
- **Steps:** 1. `clone()`. 2. Change the clone. 3. Check both objects.
- **Expected result:** Original: (5, 10), rotation 2. Clone: (6, 11), rotation 3.
- **Actual result (2026-12-08, Jest 29.7):** Original (5,10), rotation 2; clone (6,11), rotation 3. **Status:** ✅ Pass
- **Explanation:** The existing test only checks that the copy is **equal** right after cloning. A shallow copy that shares state would pass that test but fail this one.
- **Defect if:** Any change to the clone appears on the original.

---

## C. Scoring

### TC-10 — Line-clear score decision table
- **Requirement:** REQ-10
- **Method:** Decision table
- **Objective:** Check every combination of lines (1–4) and level (1, 2).
- **Preconditions:** New `ScoreManager` for each cell of the table; for level 2 the level is set to 2 before the clear.
- **Input data / Expected result:**

| Lines | Level 1 | Level 2 |
|---|---|---|
| 1 | 40 | 80 |
| 2 | 100 | 200 |
| 3 | 300 | 600 |
| 4 | 1200 | 2400 |

- **Steps:** Call `clearLines(n)` and read `getScore()` and `getLines()`.
- **Expected result:** Score as in the table; `getLines() === n`.
- **Actual result (2026-12-08, Jest 29.7):** All 8 table cells match. **Status:** ✅ Pass
- **Explanation:** The score depends on two inputs. A decision table lists all 8 combinations, so a wrong base value **or** a missing level multiplier is detected. `ScoreManager` has 0% baseline coverage.
- **Defect if:** Any cell is different.

### TC-11 — Level boundaries at 10 and 20 lines
- **Requirement:** REQ-12
- **Method:** Boundary Value Analysis
- **Objective:** Check the level just before and exactly on each level boundary.
- **Preconditions:** New `ScoreManager` (level 1).
- **Input data:** Single-line clears one by one; check after 9, 10, 19 and 20 lines.
- **Steps:** Call `clearLines(1)` repeatedly and read `getLevel()` at the checkpoints.
- **Expected result:** 9 lines → level 1; 10 → 2; 19 → 2; 20 → 3.
- **Actual result (2026-12-08, Jest 29.7):** Levels 1 / 2 / 2 / 3 after 9 / 10 / 19 / 20 lines; 20 lines counted. **Status:** ✅ Pass
- **Explanation:** "Every 10 lines" is a classic off-by-one risk (`>` vs `>=`, starting at 0 or 1). Checking two boundaries shows that the rule repeats and is not a one-time special case.
- **Defect if:** The level changes one line too early or too late.

### TC-12 — Invalid scoring inputs are ignored
- **Requirement:** REQ-17
- **Method:** Equivalence Partitioning (invalid classes)
- **Objective:** Check that values outside the valid class do not change the state or throw an error.
- **Preconditions:** New `ScoreManager`.
- **Input data:** `clearLines(0)` (no lines), `clearLines(5)` (above the maximum), `clearLines(-1)` (negative), `clearLines('2')` (wrong type), `clearLines(undefined)`; `addScore('INVALID', 10)`, `addScore(undefined)`.
- **Steps:** Call each one and then read the stats.
- **Expected result:** No exception. Score 0, lines 0, level 1.
- **Actual result (2026-12-08, Jest 29.7):** No exception; score 0, lines 0, level 1. **Status:** ✅ Pass
- **Explanation:** These are the invalid partitions around the valid class 1–4. Bad values could otherwise produce negative lines, `NaN` or a jump in level. This also covers the `default` branches of both `switch` statements (structural).
- **Defect if:** Any value changes, or an exception is thrown.

### TC-13 — Hard-drop and soft-drop points
- **Requirement:** REQ-11
- **Method:** Functional, Boundary Value Analysis (distance 0)
- **Objective:** Check 2 points per cell for a hard drop and 1 point per cell for a soft drop.
- **Preconditions:** New `ScoreManager`.
- **Input data:** `addScore('HARD_DROP', 18)`, then `addScore('SOFT_DROP', 3)`, then `addScore('HARD_DROP', 0)`.
- **Steps:** Call them in order and read the score after each call.
- **Expected result:** 36 → 39 → 39.
- **Actual result (2026-12-08, Jest 29.7):** Scores 36 → 39 → 39. **Status:** ✅ Pass
- **Explanation:** 18 is the longest possible drop for an O piece from the top (row 0 → row 18). Distance 0 is the lower boundary (hard drop on a piece that is already resting).
- **Defect if:** Any other value.

### TC-14 — High score is stored, reloaded, only replaced by a higher score, and kept on reset
- **Requirement:** REQ-13
- **Method:** Functional (persistence)
- **Objective:** Check the whole high-score life cycle.
- **Preconditions:** `localStorage` cleared.
- **Input data:** Game 1: a 4-line clear (1200 points). Game 2: a 2-line clear (100 points).
- **Steps:** 1. Manager 1: `clearLines(4)`, `saveHighScore()`. 2. Create manager 2 (simulates a new browser session). 3. Manager 2: `clearLines(2)`, `saveHighScore()`. 4. `reset()`.
- **Expected result:** After step 1: high score 1200, stored `'1200'`. Step 2: manager 2 loads 1200. Step 3: still 1200 (lower score does not replace it). Step 4: score 0, lines 0, level 1, high score still 1200.
- **Actual result (2026-12-08, Jest 29.7):** Stored and reloaded 1200; not replaced by 100; kept after reset. **Status:** ✅ Pass
- **Explanation:** README lists persistent high score as a feature. `localStorage` must be cleared first because the mock in `tests/setup.js` does not work (T-01).
- **Defect if:** Not stored, not reloaded, overwritten by a lower score, or lost on reset.

### TC-15 — A corrupted stored high score does not block new records
- **Requirement:** REQ-13
- **Method:** Equivalence Partitioning (invalid stored data), robustness
- **Objective:** Check behaviour when the stored value is not a number.
- **Preconditions:** `localStorage['tetris-high-score'] = 'abc'`.
- **Input data:** New manager, then a 4-line clear (1200), then `saveHighScore()`.
- **Steps:** As above; read `getHighScore()` and the stored value.
- **Expected result:** High score is the number `1200` and the stored value is `'1200'`.
- **Actual result (2026-12-08, Jest 29.7):** High score **NaN**; stored value stays **'abc'**. **Status:** ❌ **Fail → defect D-02**
- **Explanation:** Stored data can be changed by the user, by another version of the game, or by a browser extension. Real software must recover from bad input instead of being blocked for ever.
- **Defect if:** The high score is `NaN` or the new record is not saved.

---

## D. Game (state machine and integration)

### TC-16 — Valid state transitions, and restart resets the game
- **Requirement:** REQ-14, REQ-16
- **Method:** Model-based (state-transition) testing
- **Objective:** Follow one valid path through the whole state model.
- **Preconditions:** New `Game`, `localStorage` cleared.
- **Input data / path:** MENU –start→ PLAYING –pause→ PAUSED –pause→ PLAYING –(progress: 1 line cleared, one block on the board)→ –gameOver→ GAME_OVER –restart→ PLAYING.
- **Steps:** Call the events in order and check `state` after each one. After `restart()`, check score, lines, level, board and current piece.
- **Expected result:** States exactly as in the path. After restart: score 0, lines 0, level 1, empty board, a current piece exists.
- **Actual result (2026-12-08, Jest 29.7):** States MENU → PLAYING → PAUSED → PLAYING → GAME_OVER → PLAYING; after restart score 0, lines 0, level 1, empty board, piece present. **Status:** ✅ Pass
- **Explanation:** `Game.js` has 0% baseline coverage. A state-transition path covers every state and each kind of transition once. Restart must not carry over data from the previous game.
- **Defect if:** Any wrong state, or leftover data after restart.

### TC-17 — Invalid events are ignored and the game is frozen while paused
- **Requirement:** REQ-14
- **Method:** Model-based testing (invalid transitions / sneak paths)
- **Objective:** Check that events not allowed in a state do nothing.
- **Preconditions:** Fake timers (`Date.now` controlled).
- **Input data:**
  - MENU: `moveLeft()`, `rotate()`, `hardDrop()`, `pause()`
  - PAUSED: `moveLeft()`, `moveDown()`, `rotate()`, then 5 seconds pass and `update()` is called, then `start()`
  - GAME_OVER: `pause()`, `moveLeft()`
- **Steps:** Bring the game to each state and fire the events.
- **Expected result:** `moveLeft`, `moveDown` and `rotate` return `false`; `hardDrop` does nothing; no exception. The state does not change (MENU stays MENU, PAUSED stays PAUSED, GAME_OVER stays GAME_OVER). In PAUSED, the piece position is unchanged even after 5 s.
- **Actual result (2026-12-08, Jest 29.7):** All movement calls returned false; states unchanged; piece position unchanged after 5 s while paused. **Status:** ✅ Pass
- **Explanation:** Valid paths alone do not show that the model is enforced. "Sneak paths" (an event in the wrong state) are a typical source of defects, for example moving a piece while paused.
- **Defect if:** Any state change, any piece movement, or an exception.

### TC-18 — Game over when a new piece cannot be placed
- **Requirement:** REQ-15, REQ-13
- **Method:** Model-based (transition PLAYING → GAME_OVER), Functional
- **Objective:** Check the game-over condition and that the high score is saved at that moment.
- **Preconditions:** Game started; `localStorage` cleared; score 40 (one single-line clear).
- **Input data:** Rows 0 and 1 filled in columns 0–8 (the spawn area is blocked; the rows are not full, so they are not cleared).
- **Steps:** 1. Fill the rows. 2. Spawn the next piece (`spawnNextPiece()`, the function that the lock step calls).
- **Expected result:** State `GAME_OVER`; high score 40; stored value `'40'`.
- **Actual result (2026-12-08, Jest 29.7):** State GAME_OVER; high score 40; stored '40'. **Status:** ✅ Pass
- **Explanation:** Game over is the only way a game ends. If it is missed, pieces would overlap at the top; if it is too early, the player loses unfairly.
- **Defect if:** The state is not GAME_OVER, or the high score is not saved.

### TC-19 — Integration: hard drop completes two rows and updates score, lines and board
- **Requirement:** REQ-05, REQ-10, REQ-11
- **Method:** Integration testing (Game → Board → ScoreManager)
- **Objective:** Check one complete player action across all core modules.
- **Preconditions:** Game started (score 0, level 1). Rows 18 and 19 are filled except columns 4 and 5. The current piece is an O piece at (4, 0).
- **Input data:** `hardDrop()`.
- **Steps:** 1. Prepare the board and the piece. 2. `hardDrop()`. 3. Read the state.
- **Expected result:** Score = 18 cells × 2 (hard drop) + 100 × 1 (double) = **136**. Lines 2, level 1. Board completely empty. State PLAYING. A new current piece (not the O object).
- **Actual result (2026-12-08, Jest 29.7):** Score 136, lines 2, level 1, empty board, state PLAYING, new current piece. **Status:** ✅ Pass
- **Explanation:** Unit tests can pass while the modules are combined wrongly (wrong order, wrong level used, piece not locked). This test checks the whole chain with values that can be calculated by hand.
- **Defect if:** Any of the values differs.

### TC-20 — Automatic gravity moves the piece but does not give soft-drop points
- **Requirement:** REQ-11, A-06
- **Method:** Integration, Functional (time-based, fake timers)
- **Objective:** Separate gravity (automatic fall) from soft drop (player action).
- **Preconditions:** Fake timers; game started at time 0; score 0.
- **Input data:** No key input; the time moves forward by `dropTime + 1` ms; `update()`.
- **Steps:** 1. Record the piece `y` and the score. 2. Advance the time. 3. `update()`.
- **Expected result:** The piece moved down by 1 row (gravity works). Score is still **0**.
- **Actual result (2026-12-08, Jest 29.7):** Piece moved down 1 row (gravity works), but the score is **1**. **Status:** ❌ **Fail → defect D-01**
- **Explanation:** HOW-TO-PLAY defines soft drop as the ↓ key. If gravity also gives points, a player who does nothing still gains points, and the score no longer measures skill. The expected result relies on assumption A-06, which the report will state openly.
- **Defect if:** The score increases without player input.
