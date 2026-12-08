# Software Requirements (derived for V&V)

The repository has no formal requirements specification. The requirements below were **derived from the project's own user documentation** (README.md, HOW-TO-PLAY.md) and, where the documentation is silent, from **explicitly stated assumptions** about standard Tetris behaviour.

Expected test results are derived from these requirements, **not** from the source code. Where a requirement relies on an assumption, the test case says so.

## 1. Sources

| ID | Source | Location |
|---|---|---|
| S1 | README.md — "Game Rules & Scoring", "Features" | repository root |
| S2 | HOW-TO-PLAY.md — "Controls", "Piece Rotation System", "Line Clearing", "Scoring", "Level Progression", "Visual Aids", "Game States" | repository root |
| S3 | `src/constants/gameConstants.js` — **only** for the board size (10 × 20), because no document states it | `gameConstants.js:1-2` |

## 2. Functional requirements

| Req. ID | Requirement | Source |
|---|---|---|
| REQ-01 | The playfield is 10 columns wide and 20 rows high. | S3, A-01 |
| REQ-02 | No block of the active piece may be outside the left wall, right wall or floor. | S2 "geometric shapes", A-02 |
| REQ-03 | No block of the active piece may overlap a block that is already locked. | S2, A-02 |
| REQ-04 | A piece may be partly above the visible top of the playfield (spawn area). | A-03 |
| REQ-05 | A completely filled row is cleared, rows above it move down, and partly filled rows stay. | S2 overview (line 6) |
| REQ-06 | Up to 4 rows can be cleared at the same time ("Tetris"). | S2 "Line Clearing" |
| REQ-07 | The ghost piece shows the row where the current piece would land, without moving the piece. | S1 "Visual Aids", S2 "Ghost Piece" |
| REQ-08 | Each piece has 4 orientations; rotating 4 times returns it to the original orientation. | S2 "Piece Rotation System" |
| REQ-09 | Every piece consists of exactly 4 blocks in every orientation, including after it is locked on the board. | S2 overview ("made of 4 blocks") |
| REQ-10 | Line-clear score = base × current level, base 40 / 100 / 300 / 1200 for 1 / 2 / 3 / 4 lines. | S1, S2 "Scoring" |
| REQ-11 | Soft drop gives 1 point per cell; hard drop gives 2 points per cell. | S1, S2 "Scoring" |
| REQ-12 | The game starts at level 1, and the level increases by one every 10 cleared lines. | S1, S2 "Level Progression" |
| REQ-13 | The high score is stored persistently and is replaced only by a higher score. | S1 "Persistent Storage", S2 |
| REQ-14 | The game can be started from the menu, paused and resumed, and it is frozen while paused. | S2 "Controls", "Paused State" |
| REQ-15 | The game ends when a new piece cannot be placed at the top. | S1 "Game Over", S2 overview |
| REQ-16 | Starting a new game after game over resets score, lines, level and playfield. | A-04 |
| REQ-17 | Invalid score inputs (not 1–4 lines, unknown drop types) must not change the score. | A-05 |

## 3. Assumptions

| ID | Assumption | Why it is needed |
|---|---|---|
| A-01 | Board size 10 × 20 is the intended specification. | No document states the size; it is taken from the constants and matches the common Tetris playfield. |
| A-02 | Walls and floor apply to the **blocks** of a piece, not to its surrounding matrix (bounding box). | The documents describe pieces as "4 blocks"; empty matrix cells are not part of the piece. |
| A-03 | Rows above the top are allowed while the piece is moving. | Usual Tetris behaviour; the documents do not cover it. |
| A-04 | "Start new game" means a fresh game state. | The documents say Enter starts a new game, but do not list what is reset. |
| A-05 | Invalid input should be ignored rather than cause an error. | The documents do not define error handling. |
| A-06 | "Soft drop" is the **player** action (↓ key), not automatic gravity. | S2 lists soft drop as a control: "make piece fall faster". This is an interpretation, and the report will state it as such. |

## 4. Out of scope

Rendering (Renderer.js), sound (SoundManager.js), DOM wiring (main.js), the standalone `game.html`, and the T-Spin / combo / Perfect Clear bonuses promised in HOW-TO-PLAY.md (these are **not implemented** and are reported as a validation finding, not tested).
