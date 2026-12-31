# FearlessNash — GRID-Calibrated Bo5 Fearless Draft Game-Theory War Room

**Live War Room**: `https://cityuhalamadrid-crypto.github.io/fearless-nash/`  
**Cloud9 × JetBrains: Sky's The Limit Hackathon 2026 — Category 2 (League of Legends)**

**FearlessNash** models Best-of-5 **Fearless Draft** as an intertemporal multi-stage game where every champion played in Games $1 \dots k$ is permanently locked out for both teams in Games $k+1 \dots 5$, creating combinatorial **champion-pool cliffs** in Games 3–5.

## Coaching & Operations Research Core (100% Aligned with Code)

1. **Zero-Hindsight Pre-Series Opponent Scouting Briefing**: Extracts pre-series opponent tendencies strictly prior to the target match date (e.g. Cloud9 Kia vs. FlyQuest Series `#2796218`, cutoff `2025-06-07`: FlyQuest picked **Varus in 8/18 Game 1s** and **Xin Zhao in 6/18**), with one-click playable ban branches and 1-page **Export Coach Brief (.md)**.
2. **Converged SciPy L-BFGS-B Bradley-Terry MLE (`python/fit_grid_model.py` -> `js/fearless-solver.js`)**:
   - Fitted on **1,697 official GRID pro LoL games** (`39 iterations`, `max|∇| = 4.9e-7`) across the **full 154-champion and 44-team vocabulary** (`378/378` holdout drafts 100% representable).
   - **Exact 1:1 Python/JS Formula Parity (`< 1e-5` drift)**:
     $$\text{logit}(P(\text{Blue Win})) = b_{\text{side}} + w_{\text{Blue}} - w_{\text{Red}} + \sum_{i \in B} \theta_i - \sum_{j \in R} \theta_j$$
   - **Honest 4-Model Chronological Series-Clustered Ablation (1,319 Train / 378 Holdout, 0 Shared Series)**:
     | Model | Held-Out Brier ↓ | Held-Out Log-Loss ↓ | Pre-Game Accuracy ↑ |
     |---|---:|---:|---:|
     | 50/50 Coin Flip | 0.2500 | 0.6931 | 50.0% |
     | Blue-Side Bias Only | 0.2482 | 0.6896 | 56.1% |
     | Team Strength + Side | **0.2405** | **0.6739** | 57.9% |
     | Full Draft (Team + Side + 154 Champs) | 0.2409 | 0.6745 | **59.0%** |
   - Full paired series-level bootstrap reproduction is provided in [`python/FearlessNash_GRID_Ablation_Bootstrap.ipynb`](python/FearlessNash_GRID_Ablation_Bootstrap.ipynb).
3. **Player-Anchored Role Inference + Exact Bipartite Matching (`getFeasibleRolesForPick`)**: Infers true champion roles from pro player anchor histories rather than arbitrary CSV order, and scopes ban threat & mastery strictly to remaining feasible open roles.
4. **Hall's Marriage Theorem 31-Subset Bottleneck Index (`computeHallBottleneck`)**: Enumerates all $2^5 - 1 = 31$ non-empty subsets $S \subseteq \{\text{TOP, JGL, MID, ADC, SUP}\}$ to compute $\delta(S) = |N(S)| - |S|$, cleanly distinguishing `VIOLATED` ($\delta < 0$), `TIGHT` ($\delta = 0$), `PINCHED`, and `RESILIENT`.
5. **Bo5 Backward Dynamic Programming & Comfort-vs-Experimental Counterfactuals**: Propagates single-game win probability and future-game pool health through Bo5 states $V(w_B, w_R)$, supports Riot's **2026 First Selection** rule, replays Cloud9 Kia vs. FlyQuest Series `#2796218` with a side-consistent Cloud9 trajectory chart, and separates observed-history **Comfort Swaps** from unobserved **Experimental Swaps**.

> **Dataset Notice**: Official GRID data files from `cloud9esports/stl-hackathon-2026-grid-starter` are NOT redistributed in this repository; only derived aggregate model parameters are exported by `python/fit_grid_model.py`.

## Verification

```bash
python3 python/fit_grid_model.py
node --test "tests/*.test.mjs"
python3 -m unittest discover -s tests -p "test_*.py"
```

## License

MIT License — see [LICENSE](LICENSE).
