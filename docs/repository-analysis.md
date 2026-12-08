# Phase 1 — Repository Analysis and Baseline Verification

**Course:** SEN4013 Software Verification and Validation
**Project:** Verification and Validation of a Web-Based Tetris Game (JavaScript)
**Analysis date:** 2026-12-08
**Status:** Phase 1 completed. No production code was changed. No new project tests were written.

> Legend: **[VERIFIED]** = confirmed by running a command or reading the actual source code.
> **[ASSUMPTION]** = not yet verified; needs a reference or a decision.

---

## 1. Repository identity

| Item | Value | Status |
|---|---|---|
| Repository submitted to the university | https://github.com/sefamehmetyildiz/SEN4013_TETRIS | [VERIFIED] topic form PDF |
| Original (upstream) repository | https://github.com/az9713/tetris | [VERIFIED] |
| Relationship | The fork is **identical** to upstream: same two commits (`c654a36`, `287211f`), clean working tree | [VERIFIED] `git log` on both |
| License | MIT | [VERIFIED] `LICENSE` |
| Local path | `C:\Users\ysefa\Desktop\SEN4013\SEN4013_TETRIS` | [VERIFIED] |

**Note:** The report and presentation should name the fork (the submitted link) as the project and cite `az9713/tetris` as the original source.

## 2. Environment (actually used)

| Tool | Version | Source |
|---|---|---|
| OS | Windows 11 Pro | system |
| Node.js | v24.14.1 | `node --version` |
| npm | 11.12.1 | `npm --version` |
| Jest | 29.7.0 | `npx jest --version` |
| jest-environment-jsdom | 29.7.0 | `npm ls --depth=0` |
| babel-jest / @babel/core | 29.7.0 / 7.28.3 | `npm ls` |
| ESLint | 8.57.1 | `npm ls` |
| Git | 2.47.0.windows.1 | `git --version` |

`node_modules` was already present; `npm ls --depth=0` reported no missing or invalid packages.

## 3. Actual architecture [VERIFIED]

There are **two separate implementations** in the repository:

1. **Modular version** — `index.html` → `src/main.js` → ES6 classes under `src/classes/`. This is the tested version.
2. **Standalone version** — `game.html` (≈23 KB), with all game logic inline in a separate `FinalTetris` class. **It does not share code with `src/`.** For example, its drop speed formula is `max(100, 600 − (level−1)·50)` ms (`game.html:409`), while `Game.js` uses `1000 · 0.9^(level−1)` ms. Tests on `src/` therefore do **not** verify `game.html`.

```
index.html
  └─ src/main.js (TetrisApp: game loop, DOM UI, decorates Game methods with sounds)
       ├─ Game.js ............ controller + state machine (MENU/PLAYING/PAUSED/GAME_OVER)
       │    ├─ Board.js ...... 20×10 grid, collision, placement, line clear, ghost
       │    ├─ TetrominoFactory.js ... 7-bag randomizer, spawn position
       │    │    └─ Tetromino.js ...... shape, rotation (matrix), move, clone, bounds
       │    └─ ScoreManager.js ....... score, lines, level, high score (localStorage)
       ├─ Renderer.js ........ Canvas 2D drawing (UI)
       ├─ InputHandler.js .... keyboard → Game calls, key repeat
       └─ SoundManager.js .... Web Audio API sounds
  constants/gameConstants.js ... BOARD 10×20, SHAPES, SCORING, GAME_STATES, DROP_TIME, LEVEL_MULTIPLIER
```

Dependency direction: the game logic (`Game`, `Board`, `Tetromino`, `TetrominoFactory`, `ScoreManager`) does **not** depend on Canvas or Audio. Only `ScoreManager` uses `localStorage`, and `Game.update()` uses `Date.now()`. This separation makes the core logic **highly testable**.

### 3.1 Game state machine (from `Game.js`)

| Current state | Event | Next state | Source line |
|---|---|---|---|
| MENU | `start()` | PLAYING | `Game.js:25-38` |
| not MENU | `start()` | unchanged (ignored) | `Game.js:26` |
| PLAYING | `pause()` | PAUSED | `Game.js:41-42` |
| PAUSED | `pause()` | PLAYING (and `lastDrop` reset) | `Game.js:43-45` |
| MENU / GAME_OVER | `pause()` | unchanged | — |
| any | `gameOver()` | GAME_OVER (+ high score saved) | `Game.js:49-52` |
| any | `restart()` | MENU → PLAYING | `Game.js:54-58` |
| PLAYING | `lockPiece()` with `y < 0`, or spawn collides | GAME_OVER | `Game.js:146, 166` |

This table is a direct input for **model-based (state-transition) testing**.

## 4. Testable units [VERIFIED]

| Module | Public functions | Lines | Branching logic | Testability |
|---|---|---|---|---|
| `Board` | `createEmptyGrid`, `isValidPosition`, `placeTetromino`, `clearLines`, `getGhostPosition`, `reset`, `getGrid` | 86 | 4-part boundary condition (`Board.js:23-25`), row check | High |
| `Tetromino` | `getShape`, `getCurrentShape`, `rotateMatrix`, `rotateMatrixOnce`, `rotate`, `rotateReverse`, `move`, `setPosition`, `clone`, `getBounds` | 93 | rotation normalization `((r%4)+4)%4` | High |
| `TetrominoFactory` | `refillBag`, `shuffleBag`, `getNext`, `peek`, `shuffleArray`, `reset` | 63 | uses `Math.random` → needs a mock | Medium |
| `ScoreManager` | `reset`, `addScore`, `clearLines`, getters, `saveHighScore`, `loadHighScore`, `isNewHighScore`, `getStats` | 103 | two `switch`es, level formula, `localStorage` | High |
| `Game` | `start`, `pause`, `gameOver`, `restart`, `update`, `moveLeft/Right/Down`, `hardDrop`, `rotate`, `movePiece`, `lockPiece`, `spawnNextPiece`, `updateDropTime`, `getWallKicks`, `getStandardKicks`, `getIKicks`, `getState` | 227 | state guards, wall kicks, game over | High (with fake timers) |
| `InputHandler` | key → Game mapping | 118 | `switch`, key repeat | Medium (jsdom) |
| `Renderer`, `SoundManager`, `main.js` | Canvas/Audio/DOM | 718 | mostly UI | Low → **out of scope** |

## 5. Existing test infrastructure [VERIFIED]

- **Config:** `jest.config.js` (jsdom environment, babel-jest, `testMatch: **/tests/**/*.test.js`, `main.js` excluded from coverage).
- **Setup file:** `tests/setup.js` mocks Canvas, Audio, `requestAnimationFrame`, `Blob` and *tries to* mock `localStorage`.
- **Existing tests:** 18 tests in 2 files:
  - `tests/Board.test.js` — 9 tests (empty grid, valid/invalid position, occupied cell, 1 and 2 line clears, partial line, place O, reset)
  - `tests/Tetromino.test.js` — 9 tests (type, I and O shapes, one CW rotation, wrap after 4, move, clone, I and O bounds)
- **No tests exist** for `Game`, `ScoreManager`, `TetrominoFactory`, `InputHandler`, `getGhostPosition`, or `rotateReverse`.

## 6. Commands and baseline results [VERIFIED]

| Command | Result | Evidence |
|---|---|---|
| `npm test` | **PASS — 2 suites, 18/18 tests passed, 0 failed, 0 skipped** | `docs/evidence/baseline-test-run.txt` |
| `npx jest --coverage` | runs (see §7) | `docs/evidence/baseline-coverage.txt` |
| `npm run lint` | **FAIL — 1725 problems** (most are CRLF line endings on Windows) | — |
| `npx eslint --rule "linebreak-style: off" "src/**/*.js"` | **FAIL — 245 problems (241 errors, 4 warnings)** independent of line endings | `docs/evidence/baseline-lint.txt` |
| `npm run build` | will fail because it runs `lint` first (`package.json`) | inferred from the line above |
| `npm start` (`npx serve .`) | **Works.** Game loads in the browser with no console errors; a piece can be started and hard-dropped | manual check in the browser, 2026-12-08 |
| `npm run test:watch`, `lint:fix`, `typecheck`, `deploy`, `preview` | **`Missing script`** — mentioned in README/CLAUDE.md but not defined | terminal output |

Lint breakdown (with the line-ending rule off): `no-trailing-spaces` 145, `indent` 84, `eol-last` 10, `no-console` 4 (warning), `no-unused-vars` 2 (`COLORS` in `Board.js:1`, `deltaTime` in `main.js:150`). These are **style/static analysis** findings, not functional defects.

## 7. Baseline coverage [VERIFIED]

| File | % Stmts | % Branch | % Funcs | % Lines |
|---|---|---|---|---|
| **All files** | **16.35** | **10.69** | **17.54** | **15.19** |
| Board.js | 90.47 | 90 | 90 | 88.88 (uncovered: 73-77 `getGhostPosition`) |
| Tetromino.js | 97.95 | 66.66 | 91.66 | 97.56 (uncovered: 51 `rotateReverse`) |
| gameConstants.js | 100 | 100 | 100 | 100 |
| Game.js | 0 | 0 | 0 | 0 |
| ScoreManager.js | 0 | 0 | 0 | 0 |
| TetrominoFactory.js | 0 | 0 | 0 | 0 |
| InputHandler.js / Renderer.js / SoundManager.js | 0 | 0 | 0 | 0 |

Excluded from coverage by the config: `src/main.js`. **Not measured at all:** `game.html` (inline script).

## 8. README claims vs. reality (validation of documentation)

| Claim (source) | Reality | Status |
|---|---|---|
| "Jest — Unit testing with 90%+ coverage" (README) | 16.35% statements | **False** [VERIFIED] |
| "Minimum 80% code coverage" (CLAUDE.md) | 16.35% | **Not met** [VERIFIED] |
| `npm test` "Run Jest test suite with coverage" (README) | Script is `npx jest`, no `--coverage` | **False** [VERIFIED] |
| Scripts `test:watch`, `lint:fix`, `typecheck`, `deploy` (README) | Not defined | **False** [VERIFIED] |
| `src/constants/tetrominoShapes.js`, `colors.js`, `docs/` folder (README tree) | Do not exist | **False** [VERIFIED] |
| T-Spin, combo and Perfect Clear "for bonus points" (HOW-TO-PLAY.md:116-118) | No such logic in `ScoreManager` | **Not implemented** [VERIFIED] |
| Scoring table 40/100/300/1200 × level, soft 1/cell, hard 2/cell | Matches `gameConstants.js` and `ScoreManager.js` (except D-01 below) | Consistent [VERIFIED by reading] |
| "Every 10 lines cleared increases your level" | `floor(lines/10)+1` | Consistent [VERIFIED by reading] |
| CI workflow runs lint + test | Lint fails → CI `test` job would fail | [VERIFIED locally, CI not run] |

## 9. Candidate defects found in Phase 1

All items below were confirmed by **actually running** the probe file `docs/evidence/phase1-probes.probe.js` against the real source code (output: `docs/evidence/phase1-probes-output.txt`). These probes are **not** part of the final test suite; in Phase 3 they will be turned into documented test cases.

| ID | Module | Description | Evidence | Severity (proposed) |
|---|---|---|---|---|
| **D-01** | `Game.update` → `moveDown` | **Automatic gravity awards soft-drop points.** The spec says soft drop gives 1 point per cell *the player* drops. `update()` calls `moveDown()`, which always calls `addScore('SOFT_DROP')`. A player who presses nothing still gains points. | Probe P1: score 0 → 1 after one gravity tick, no input. Also seen in the browser: score 36 → 37 without a key press. | Medium (scoring rule) |
| **D-02** | `ScoreManager.loadHighScore` | A corrupted stored value (`'abc'`) produces `highScore = NaN`. After that, `score > NaN` is always false, so **a new high score can never be saved again**. | Probe P2: `highScore=NaN`, stored value stays `abc` after `saveHighScore()` with score 500. | Low–Medium (robustness) |
| **D-03** | `Game` constructor + `start()` | **7-bag guarantee broken at game start.** The first piece is taken from the constructor's bag, then `start()` calls `factory.reset()`. The first 7 pieces then repeat a type with probability 6/7 ≈ 85.7%. | Probe P3: 848, 859 and 867 out of 1000 games (three runs) — consistent with 6/7. | Low (fairness/randomizer) |
| **D-04** | `InputHandler.destroy` | `removeEventListener` is called with `this.handleKeyDown`, but the listener that was added was a different arrow function. **The listeners are never removed** (memory leak / keys still active). | Probe P4: `moveLeft` still called after `destroy()`. | Low (resource leak) |
| **D-05** | `TetrominoFactory.peek` | `peek(n)` past the end of the bag shuffles a *different* random bag than `getNext()` will use, so the prediction is wrong. (`peek` is not used by `Game`, so impact is limited.) | Probe P6: 193–199 out of 200 mispredictions. | Low (unused API) |
| **D-06** | `ScoreManager.isNewHighScore` | After `saveHighScore()` the value becomes `false`, so `getStats().isNewHighScore` cannot report a new record at game over. | Probe P5: `true` before save, `false` after save. | Low (design issue) |
| **D-07** | `Board.isValidPosition` ← `Game` | **Collision is always checked with the spawn orientation.** The signature is `isValidPosition(tetromino, x, y, rotation = 0)` and `Game` never passes the piece's rotation (`Game.js:110, 116, 134, 166`; also `getGhostPosition`). A rotated piece is checked with the wrong shape. *Found on 2026-12-08 while designing TC-01 (Phase 2), then confirmed by a probe.* | Probe P8: a vertical I can only reach columns 2–8 (not 0, 1, 9); `isValidPosition` returns `true` for a vertical I that overlaps a locked block; hard-dropping a vertical I on an empty board leaves **2 of 4 blocks** (2 are lost below the floor). | **High** (core rule broken) |
| **T-01** | `tests/setup.js` (test infrastructure) | `global.localStorage = localStorageMock` has **no effect** in jsdom (it is a read-only window property). Tests use the real jsdom `Storage`, and **data leaks between tests**. | Probe P2a: `localStorage` is `[object Storage]`, not a Jest mock. P5a: value `abc` from P2 was visible in P5. | Medium (test isolation) |

### Hypotheses not yet verified [ASSUMPTION]

- **H-01 Wall kick direction:** `getStandardKicks`/`getIKicks` contain the same numbers as the commonly published SRS tables. Those tables are normally written with **y pointing up**, but this board uses **y pointing down**. If so, the vertical part of each kick is reversed. **This needs an authoritative SRS reference before it can be called a defect.** HOW-TO-PLAY only says "authentic Tetris mechanics with wall kicks".
- **H-02 Lock-out branch:** `lockPiece` ends the game when `y < 0`. The piece can only get a negative `y` through a kick with `y: -2`. Whether this branch can be reached in real play still needs to be confirmed.
- **H-03 `game.html`:** It may contain different defects because it is a separate implementation. It is not analyzed in this project (see §11).

## 10. Testing risks and limitations

1. **Non-determinism:** `TetrominoFactory` uses `Math.random`, and `Game.update` uses `Date.now`. Mitigation: `jest.spyOn(Math, 'random')` and `jest.useFakeTimers()` / `setSystemTime`.
2. **Test isolation:** T-01 — the `localStorage` mock does not work. New tests must call `localStorage.clear()` in `beforeEach` or fix the setup **in the test code** (not in production code).
3. **Implicit specification:** There is no formal requirements document. Expected results will be derived from README.md, HOW-TO-PLAY.md and generally known Tetris rules; each derivation will be written down as a requirement (REQ-xx) with its source.
4. **Two implementations:** Testing `src/` does not validate `game.html`.
5. **Environment:** Windows `core.autocrlf=true` creates CRLF line endings and lint noise. CI uses Node 18; local runs use Node 24. `jest.config.js` uses `export default` in a package without `"type": "module"`. It loads under Node 24, but this was **not checked** under Node 18.
6. **Coverage ≠ correctness:** Board.js already has 90% coverage, yet D-01 to D-06 are in other modules and would not be found by coverage numbers alone.
7. **Original material:** The fork is identical to the upstream repository. The originality of this project is in the **V&V work** (requirements, test design, defect analysis), not in the game code.

## 11. Proposed scope (individual project)

**In scope:** `Board`, `Tetromino`, `ScoreManager`, `Game` (state machine, movement, scoring integration), `TetrominoFactory` (with mocked randomness). Optional: 1–2 `InputHandler` tests for D-04.
**Out of scope (with justification):** `Renderer`, `SoundManager`, `main.js` (UI/Canvas/Audio, little logic, require visual or manual checks), `game.html` (separate implementation). Lint results are reported as a **static analysis** finding but will not be "fixed".
**Production code:** will **not** be changed. Defects are documented; any fix is only proposed under "Recommendations".

## 12. Proposed test plan (summary — details in Phase 2: `test-plan.md`)

> **Update 2026-12-08:** The scope was reduced to **20 test cases** at the student's request. The final list is in `test-plan.md` and `test-cases.md`; the table below is the original Phase 1 proposal.

| Group | Count | Testing methods | Example cases |
|---|---|---|---|
| A. Board / collision | 7 | Boundary Value Analysis, Equivalence Partitioning, Structural (branch) | x = −1 / 0 / max / max+1 for the left and right walls; floor y = 19/20; above the top (y < 0) allowed; collision with a block; 3 and 4 line clears (Tetris) where rows above shift down; ghost position on an empty and a filled board |
| B. Tetromino | 5 | Functional, property/invariant | Every piece: 4 CW = identity; CW then CCW = identity; `rotateReverse` from 0 → 3; each orientation always has exactly 4 cells; changing the clone does not change the original |
| C. ScoreManager | 7 | BVA, Equivalence Partitioning, Decision table | 1/2/3/4 lines × level 1 and 2; invalid input (0, 5, −1, `'2'`); 9 → 10 lines level boundary (level 1 → 2), 19 → 20; hard drop = 2 × distance; high score saved/not saved; `reset` keeps the high score; D-02 corrupted value |
| D. Game | 6 | Model-based (state transition), Integration | Valid and invalid transitions (table 3.1); moves ignored in MENU/PAUSED; game over when the spawn position is blocked; restart resets score and board; hard drop + line clear integration; D-01 gravity scoring |
| E. Regression / defect | 2–3 | Regression | D-01, D-03, D-04 written as tests that **document the current behavior**, labelled as known defects |

**Total: about 27 new tests** (above the target of ~20; can be reduced). Existing tests (18) will be kept in separate files, unchanged. Each new test will be documented with the 12-field template.

## 13. Suitability for SEN4013 [VERIFIED for criteria 1–4]

| University criterion (SEN4013-Project.docx) | Met? |
|---|---|
| Real, runnable source code | ✅ Runs in the browser; tests run |
| Non-trivial logic (several classes, branching) | ✅ 5 logic classes, state machine, switch/boundary conditions |
| Not GUI-only / config-only | ✅ Logic is separated from the UI |
| Can be built/run locally | ✅ `npm test`, `npx serve .` |
| Not already submitted in another course | ⚠ Cannot be checked by us; the student should confirm |

**Conclusion:** The repository is **suitable**. The low baseline coverage (16%), the missing tests for the scoring/state logic, and the 7 confirmed candidate defects (one of them high severity, D-07) give a realistic, defensible V&V project.
