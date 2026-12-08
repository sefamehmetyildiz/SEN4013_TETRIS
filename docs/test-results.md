# Test Results

**Execution date:** 2026-12-08
**Environment:** Windows 11 Pro, Node.js v24.14.1, npm 11.12.1, Jest 29.7.0 (jsdom)
**Command:** `npx jest --verbose` (repository root)
**Raw output:** `docs/evidence/phase3-test-run.txt`
**Production code changed:** No

## 1. Summary

| Suite | Tests | Passed | Failed | Skipped |
|---|---|---|---|---|
| Existing — `tests/Board.test.js` | 9 | 9 | 0 | 0 |
| Existing — `tests/Tetromino.test.js` | 9 | 9 | 0 | 0 |
| New V&V — `tests/vv/board.vv.test.js` | 6 | 5 | **1** | 0 |
| New V&V — `tests/vv/tetromino.vv.test.js` | 3 | 3 | 0 | 0 |
| New V&V — `tests/vv/score.vv.test.js` | 6 | 5 | **1** | 0 |
| New V&V — `tests/vv/game.vv.test.js` | 5 | 4 | **1** | 0 |
| **Total** | **38** | **35** | **3** | **0** |

Jest summary line: `Tests: 3 failed, 35 passed, 38 total`.

**The 3 failures are intended evidence of defects in the software, not errors in the tests.** Each one checks a documented requirement, and its failure is traced to a defect in `defect-report.md`. The same 3 tests were predicted to fail in Phase 2, based on the Phase 1 probes, before any test code was written.

## 2. Results per test case

| ID | Title | Method | Status | Defect |
|---|---|---|---|---|
| TC-01 | Playfield boundary values | BVA | ✅ Pass | — |
| TC-02 | Collision with a locked block | EP | ✅ Pass | — |
| TC-03 | Non-adjacent rows cleared and shifted | Functional | ✅ Pass | — |
| TC-04 | Four rows at once (Tetris) | Functional / BVA | ✅ Pass | — |
| TC-05 | Ghost piece landing row | Functional | ✅ Pass | — |
| TC-06 | Rotated piece reaches walls, keeps 4 blocks | Integration / BVA | ❌ **Fail** | **D-07** |
| TC-07 | Shape invariants for all 7 pieces | Property | ✅ Pass | — |
| TC-08 | CCW is the inverse of CW | Property / Structural | ✅ Pass | — |
| TC-09 | Clone independence | Functional | ✅ Pass | — |
| TC-10 | Line-clear decision table | Decision table | ✅ Pass | — |
| TC-11 | Level boundaries 10 / 20 | BVA | ✅ Pass | — |
| TC-12 | Invalid scoring inputs ignored | EP | ✅ Pass | — |
| TC-13 | Hard/soft drop points | Functional / BVA | ✅ Pass | — |
| TC-14 | High score life cycle | Functional | ✅ Pass | — |
| TC-15 | Corrupted stored high score | EP / Robustness | ❌ **Fail** | **D-02** |
| TC-16 | Valid state transitions + restart | Model-based | ✅ Pass | — |
| TC-17 | Invalid events, frozen while paused | Model-based | ✅ Pass | — |
| TC-18 | Game over when spawn is blocked | Model-based | ✅ Pass | — |
| TC-19 | Hard drop → 2 rows → score 136 | Integration | ✅ Pass | — |
| TC-20 | Gravity gives no soft-drop points | Integration | ❌ **Fail** | **D-01** |

New test cases: **17 passed, 3 failed** (85% pass rate).

## 3. Failure details (copied from the Jest output)

**TC-06** — `tests/vv/board.vv.test.js:122`
```
- "blocksOnBoard": 4,     + "blocksOnBoard": 2,
- "leftmostColumn": 0,    + "leftmostColumn": 2,
- "rightmostColumn": 9,   + "rightmostColumn": 8,
```

**TC-15** — `tests/vv/score.vv.test.js:121`
```
- "highScore": 1200,      + "highScore": NaN,
- "stored": "1200",       + "stored": "abc",
```

**TC-20** — `tests/vv/game.vv.test.js:129`
```
Expected: 0
Received: 1
```
(The assertion before it, `currentPiece.y === y0 + 1`, passed, so gravity itself works.)

## 4. Regression check
The 18 original tests still pass after the new tests were added, and the new tests do not change any production file. Running `npx jest` again gives the same result. All tests are deterministic: piece types are set by the test, time is faked, and `localStorage` is cleared before each test.

## 5. How to reproduce
```
npm install
npx jest --verbose            # all 38 tests
npx jest tests/vv --verbose   # only the 20 V&V tests
npx jest --coverage           # with coverage
```
