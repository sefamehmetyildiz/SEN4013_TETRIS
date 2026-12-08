# Coverage Analysis

**Tool:** Jest 29.7 built-in coverage (Istanbul). **Date:** 2026-12-08.
**Evidence:** `docs/evidence/baseline-coverage.txt`, `baseline-coverage-in-scope.txt`, `phase3-coverage.txt`, `phase3-coverage-in-scope.txt`, `phase3-coverage-vv-only.txt`.

## 1. In-scope modules (Board, Tetromino, ScoreManager, Game)

| Metric | Baseline (18 existing tests) | After (38 tests) | Change |
|---|---|---|---|
| Statements | 35.98% | **89.95%** | +53.97 pp |
| Branches | 21.73% | **82.60%** | +60.87 pp |
| Functions | 37.03% | **94.44%** | +57.41 pp |
| Lines | 33.33% | **90.27%** | +56.94 pp |

| File | Stmts before → after | Branch before → after | Uncovered lines after |
|---|---|---|---|
| Board.js | 90.47 → **100** | 90 → **100** | — |
| Tetromino.js | 97.95 → **100** | 66.66 → 66.66 | 15 (default parameter) |
| ScoreManager.js | 0 → **100** | 0 → **100** | — |
| Game.js | 0 → **77.35** | 0 → **72.22** | 87-88, 114-125, 147-148, 177-213 |

## 2. Whole project (all files in `collectCoverageFrom`)

| Metric | Baseline | After |
|---|---|---|
| Statements | 16.35% | 41.30% |
| Branches | 10.69% | 41.17% |
| Functions | 17.54% | 49.12% |
| Lines | 15.19% | 41.08% |

The whole-project number stays low because `Renderer.js`, `SoundManager.js` and `InputHandler.js` (0%) are out of scope (UI, see the test plan). `TetrominoFactory.js` reaches 53.33% only indirectly, through `Game`.

**Excluded from measurement:** `src/main.js` (excluded by `jest.config.js`) and `game.html` (inline script, not instrumented).

## 3. Analysis of the uncovered code in Game.js

| Lines | Code | Why it is not covered | Meaning |
|---|---|---|---|
| 87-88 | `moveDown()` → `lockPiece()` when the piece cannot fall | No test makes a soft drop land; TC-19 locks through `hardDrop`. | **Test gap.** Reachable in normal play. Recommended additional test. |
| 114-125 | Wall-kick loop and rollback in `rotate()` | The first validity check in `rotate()` always succeeds (see below). | **Unreachable in practice — a consequence of D-07.** |
| 177-213 | `getWallKicks`, `getStandardKicks`, `getIKicks` | Only called from lines 114-125. | Same as above. |
| 147-148 | Game over when the piece is locked with `y < 0` | `y` can only become negative through a wall kick with `y: -2`. | Same as above. |

### Why the wall-kick code cannot run (data-flow reasoning)
1. Every position of the active piece is accepted by `isValidPosition(piece, x, y)`. That function always uses **rotation 0** (default parameter, `Board.js:14`), because `Game` never passes the rotation (D-07).
2. `rotate()` changes only `piece.rotation`, then checks `isValidPosition(piece, x, y)` again. That check uses **rotation 0** and the **same** x and y, which were already accepted in step 1.
3. So the check in `Game.js:110` is always `true`, and the code after it (wall kicks, rollback, `return false`) is never reached.

**Empirical support (probe P9):** 300 random games, 46,410 rotation attempts → **0** failed rotations, **0** calls to `getWallKicks`, **0** pieces with `y < 0` (`docs/evidence/phase1-probes-output.txt`).
This is strong evidence, but not a formal proof. The reasoning above is the argument; the simulation supports it.

**Consequence:** Coverage below 100% here is **not** a missing-test problem. These lines can only be covered by fixing D-07. Writing tests that call `getWallKicks` directly would raise the number but would not verify anything a player can experience. That is why such tests were not written.

## 4. Other uncovered items
- **Tetromino.js line 15 (branch 66.66%):** the default value `rotation = this.rotation` of `getShape` is never used, because every caller passes the rotation explicitly. Not a risk.
- **TetrominoFactory.js lines 24, 39-56:** bag refill after 7 pieces, and `peek()` (unused by the game). Defects D-03 and D-05 are documented from probes, not from these 20 tests.

## 5. Coverage is not correctness
- `Board.js` had 90% coverage **before** this work and now has 100%, but the most serious defect (D-07) is in how `Board.isValidPosition` is called. The existing test `should return false for occupied position` executed the same lines without noticing the problem, because it only used an unrotated piece.
- `ScoreManager.js` has 100% statement and branch coverage, and TC-15 still fails. Coverage shows that the code was **executed**, not that its **result was right**. The defects were found by deriving the expected results from the requirements.
