# AI-Powered Workflow Story — Building FearlessNash with JetBrains Tools

> Bonus Prize Entry (*Best AI-Powered Workflow Story* — Cloud9 × JetBrains: Sky's The Limit Hackathon 2026)

## Architecture & JetBrains Tooling Plan
1. **JetBrains IDE (WebStorm / PyCharm)**:
   - Core project structure, dual JS (`js/fearless-solver.js`, `app.js`) + Python (`python/grid_ingestor.py`) workspace, static code inspections, and integrated test runners (`node --test` + `unittest`).
2. **JetBrains Junie / AI Assistant**:
   - Accelerated schema alignment against `cloud9esports/stl-hackathon-2026-grid-starter` (`team-picked-character`, `team-!-picked-character` reversals, `team-banned-character`, `team-won-game`).
   - Verified boundary invariants on the Bo5 Backward Dynamic Programming recurrence $V(w_B, w_R)$ and 20-step Fearless draft uniqueness tests.
3. **Verification Snapshot** *(to be populated with live JetBrains IDE inspection & Junie session screenshots once the JetBrains All Products Pack + AI Ultimate hackathon promo code arrives)*:
   - `[x]` `node --test "tests/*.test.mjs"` — 4/4 PASS
   - `[x]` `python3 -m unittest discover -s tests -p "test_*.py" -v` — 1/1 PASS
   - `[ ]` JetBrains IDE inspection pass & `.idea/` configuration committed
