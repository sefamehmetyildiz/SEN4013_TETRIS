# Test Plan

## 1. Objective
Verify the core gameplay logic of the Tetris game (`src/classes/`) against the derived requirements in `software-requirements.md`, measure how much of the code the tests exercise, and record every deviation as a defect with evidence.

## 2. Scope

**In scope:** `Board`, `Tetromino`, `ScoreManager`, `Game` (state machine, movement, scoring integration).
**Out of scope:** `Renderer`, `SoundManager`, `InputHandler`, `main.js`, `game.html` (UI or separate implementation, see `repository-analysis.md` §11). The Phase 1 findings D-03, D-04, D-05 and D-06 are documented from the probes but are **not** among the 20 test cases because of the limit of 20.

## 3. Test items and size
**20 new test cases** (TC-01 … TC-20). The 18 existing tests stay unchanged in `tests/Board.test.js` and `tests/Tetromino.test.js`.

## 4. Test design techniques and justification

| Technique | Used in | Why it fits this software |
|---|---|---|
| **Boundary Value Analysis (BVA)** | TC-01, TC-06, TC-11 | Collision and levels are defined by numeric limits (column 0/9, row 19, 10 lines). Off-by-one errors happen most often at these limits. |
| **Equivalence Partitioning (EP)** | TC-02, TC-12 | Inputs fall into clear classes (free cell / occupied cell; valid 1–4 lines / invalid values). One representative per class gives good coverage with few tests. |
| **Decision table** | TC-10 | Score depends on two inputs (lines × level). A table lists every combination explicitly. |
| **Property / invariant testing** | TC-07, TC-08 | Rotation has mathematical properties (4 × CW = identity, CW then CCW = identity, always 4 blocks). These are checked for **all 7 pieces**, not just one example. |
| **Model-based (state-transition) testing** | TC-16, TC-17, TC-18 | `Game` is a state machine (MENU, PLAYING, PAUSED, GAME_OVER). Tests cover valid transitions **and** invalid events from the model in `repository-analysis.md` §3.1. |
| **Functional (black-box) testing** | TC-03 to TC-05, TC-09, TC-13, TC-14 | Behaviour that is described directly in the documentation. |
| **Integration testing** | TC-06, TC-19, TC-20 | Defects can appear between modules (Game → Board → ScoreManager), as Phase 1 showed (D-01, D-07). |
| **Structural (white-box) coverage** | whole suite | Jest/Istanbul statement, branch, function and line coverage, compared with the baseline (16.35% statements). |
| **Regression testing** | whole suite | The 18 existing tests + 20 new tests are run together after every change. All new tests are **re-runnable** with one command. |

## 5. Approach and rules
- **Framework:** Jest 29.7 with jsdom (already in the repository). No new dependencies.
- **Location:** `tests/vv/*.vv.test.js` — kept apart from the original tests and picked up by the existing `testMatch`.
- **Structure:** Arrange–Act–Assert. One Jest `test` per test case, named with its ID (e.g. `TC-04 …`).
- **Determinism:** `localStorage.clear()` in `beforeEach` (because of T-01). `jest.useFakeTimers()` / `jest.setSystemTime()` for gravity. The test fixes the piece type itself instead of using the random bag.
- **Production code is not changed.** Tests that detect a defect are **allowed to fail**. A failing test is the evidence for the defect and is reported as **Fail**, not hidden or skipped.
- **Expected results** come from `software-requirements.md`, never from running the code.

## 6. Traceability matrix

| Req. | Test cases |
|---|---|
| REQ-01 | TC-01, TC-04 |
| REQ-02 | TC-01, TC-06 |
| REQ-03 | TC-02 |
| REQ-04 | TC-01 |
| REQ-05 | TC-03, TC-19 |
| REQ-06 | TC-04 |
| REQ-07 | TC-05 |
| REQ-08 | TC-07, TC-08 |
| REQ-09 | TC-06, TC-07, TC-09 |
| REQ-10 | TC-10, TC-19 |
| REQ-11 | TC-13, TC-19, TC-20 |
| REQ-12 | TC-11 |
| REQ-13 | TC-14, TC-15, TC-18 |
| REQ-14 | TC-16, TC-17 |
| REQ-15 | TC-18 |
| REQ-16 | TC-16 |
| REQ-17 | TC-12 |

Every requirement is covered by at least one test case.

## 7. Entry and exit criteria
- **Entry:** Baseline recorded (18/18 pass, 16.35% statements). Environment as in `repository-analysis.md` §2.
- **Exit:** All 38 tests (18 existing + 20 new) have been run. Every failure is either traced to a defect in `defect-report.md` or fixed in the **test** (if the test itself was wrong). Coverage has been measured and analysed.

## 8. Expected failures (predicted from Phase 1, not yet executed)
TC-06 (D-07), TC-15 (D-02), TC-20 (D-01). Results are only recorded after execution in `test-results.md`.

## 9. Risks
| Risk | Mitigation |
|---|---|
| Expected result accidentally copied from the code | Every expected result names its REQ/assumption; reviewed against the documents. |
| Shared `localStorage` between tests (T-01) | `localStorage.clear()` in `beforeEach`. |
| Randomness / time | Fixed piece types and fake timers. |
| Little time before the deadline | Scope limited to 20 tests and 4 modules. |
