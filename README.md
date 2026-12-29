# FearlessNash — Intertemporal Bo5 Fearless Draft Game-Theory War Room

**Cloud9 × JetBrains: Sky's The Limit Hackathon 2026 — Category 2 (League of Legends)**

**FearlessNash** models Best-of-5 **Fearless Draft** as an **intertemporal multi-stage stochastic game** rather than a greedy single-game recommender. In Fearless Draft, every champion played in Games 1..k is permanently removed for both teams in Games k+1..5, creating strategic **champion-pool cliffs** in Games 3–5.

## Mathematical & Operations Research Core

1. **Bradley-Terry + Pairwise Synergy/Counter Win-Probability Model (`js/fearless-solver.js`)**:
   $$\text{logit}(P(\text{Blue Win})) = \beta_{\text{side}} + \sum_{i \in B} (\theta_i + m_{B,i}) - \sum_{j \in R} (\theta_j + m_{R,j}) + \sum S_{ij} + \sum C_{ik} + \Delta_{\text{dmg}}$$
2. **Shannon Entropy Role-Pool Cliff Index**: Computes remaining role entropy $H_r(\text{Team}, \text{Locked}_t)$ in bits per role (`TOP/JGL/MID/ADC/SUP`), flagging `PINCHED` and `CLIFF` states before Game 4–5 collapses occur.
3. **Exact Bo5 Backward Dynamic Programming (`solveBo5SeriesWinProb`)**: Propagates current-game win probability and future-game pool-entropy edge through exact Bo5 series states $V(w_B, w_R)$.
4. **2-Ply Intertemporal Recommendation Engine (`recommendDraftActions`)**: Combines immediate $\Delta\text{WP}$, 2-ply counter-exposure penalty (halved for flex picks), **Fearless Pinch-Attack bonus**, and early-game **signature conservation cost**.
5. **Official GRID `.jsonl.zst` Ingestion Pipeline (`python/grid_ingestor.py`)**: Parses `cloud9esports/stl-hackathon-2026-grid-starter` event feeds (`team-picked-character`, `team-banned-character`, `!` reversals, `team-won-game`) into empirical Laplace-smoothed Bradley-Terry parameters.

## Quickstart & Verification

```bash
# Run JS game-theory & 20-step Fearless draft tests
node --test "tests/*.test.mjs"

# Run Python GRID event-feed ingestor tests
python3 -m unittest discover -s tests -p "test_*.py"

# Launch local coach war room
python3 -m http.server 8090
# Open http://127.0.0.1:8090
```

## License

MIT License — see [LICENSE](LICENSE).
