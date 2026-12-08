# Project Progress Log

| Date | Phase | Work | Result / Evidence |
|---|---|---|---|
| 2026-12-08 | Phase 1 | Read the official documents (SEN4013-Project.docx, topic form PDF) | Fork `sefamehmetyildiz/SEN4013_TETRIS` was submitted; it is identical to upstream `az9713/tetris` |
| 2026-12-08 | Phase 1 | Architecture and source analysis | `docs/repository-analysis.md` §3–4 |
| 2026-12-08 | Phase 1 | Baseline `npm test` | 18/18 passed — `docs/evidence/baseline-test-run.txt` |
| 2026-12-08 | Phase 1 | Baseline coverage | 16.35% stmts / 10.69% branch — `docs/evidence/baseline-coverage.txt` |
| 2026-12-08 | Phase 1 | Lint (static analysis) | 241 errors excluding CRLF — `docs/evidence/baseline-lint.txt` |
| 2026-12-08 | Phase 1 | Run in the browser (`npx serve .`) | Game starts; no console errors |
| 2026-12-08 | Phase 1 | Exploratory probes for suspected defects | 6 candidate defects + 1 test-infrastructure issue confirmed — `docs/evidence/phase1-probes-output.txt` |
| 2026-12-08 | Phase 2 | Scope reduced to 20 test cases (student decision) | `docs/test-plan.md` |
| 2026-12-08 | Phase 2 | New defect D-07 (collision ignores rotation) found during test design and confirmed by probe P8 | `docs/evidence/phase1-probes-output.txt` |
| 2026-12-08 | Phase 2 | Requirements (17 REQ, 6 assumptions), test plan with traceability, 20 test cases | `docs/software-requirements.md`, `docs/test-plan.md`, `docs/test-cases.md` |
| 2026-12-08 | Phase 3 | 20 V&V tests implemented in `tests/vv/` (lint clean); defect tests left as normal failing tests (student decision) | `tests/vv/*.vv.test.js` |
| 2026-12-08 | Phase 3 | Full run: 38 tests, 35 passed, 3 failed (TC-06 → D-07, TC-15 → D-02, TC-20 → D-01), 0 skipped | `docs/test-results.md`, `docs/evidence/phase3-test-run.txt` |
| 2026-12-08 | Phase 3 | Coverage of in-scope modules 35.98% → 89.95% statements, 21.73% → 82.60% branches; wall-kick code shown unreachable (probe P9) | `docs/coverage-analysis.md` |
| 2026-12-08 | Phase 3 | Defect report: 7 defects + 1 test-infrastructure issue + 6 other findings | `docs/defect-report.md` |
| 2026-12-08 | Part 3 | Project Report PDF generated (17 pages, A4) from `docs/report/project-report.html` with headless Edge; includes AI Declaration draft (Appendix C) | `docs/report/SEN4013_Project_Report_Sefa_Mehmet_Yildiz.pdf` |

## Next steps
- Phase 3 (done): Implement and run the tests, `test-results.md`, `coverage-analysis.md`, `defect-report.md`
- Deliverables: Tools Review PDF, Project Report PDF, AI Declaration, English video (≤ 5 min)
- **Deadline:** 11 December 2026, 17:30 (project document) / 23:59 (Teams assignment page) — use the earlier time as the target.
