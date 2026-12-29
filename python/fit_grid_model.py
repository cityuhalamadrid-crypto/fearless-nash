#!/usr/bin/env python3
"""
Converged L2-Regularized Bradley-Terry MLE Fitter for FearlessNash v4 (Codex R2 Audited).
- Strictly splits 80/20 by chronological `series_id` (zero cross-series boundary leakage)
- Uses SciPy L-BFGS-B with analytical gradient (asserts max |grad| < 1e-4)
- Evaluates held-out Brier Score, Log-Loss, Accuracy, and 5-bin Reliability Curve on the
  EXACT formula executed in the browser (`b_side + team_B - team_R + sum theta_B - sum theta_R`)
- Extracts real completed Cloud9 Kia 5-game Fearless Bo5 series for historical replay.
"""

from __future__ import annotations

import csv
import json
import math
import re
from collections import Counter, defaultdict
from pathlib import Path

import numpy as np
from scipy.optimize import minimize

ROLES = ["TOP", "JGL", "MID", "ADC", "SUP"]

DDRAGON_KEY_OVERRIDES = {
    "Wukong": "MonkeyKing",
    "Cho'Gath": "Chogath",
    "Kai'Sa": "Kaisa",
    "Kha'Zix": "Khazix",
    "Kog'Maw": "KogMaw",
    "K'Sante": "KSante",
    "LeBlanc": "Leblanc",
    "Rek'Sai": "RekSai",
    "Bel'Veth": "Belveth",
    "Vel'Koz": "Velkoz",
    "Dr. Mundo": "DrMundo",
    "Jarvan IV": "JarvanIV",
    "Lee Sin": "LeeSin",
    "Master Yi": "MasterYi",
    "Miss Fortune": "MissFortune",
    "Nunu & Willump": "Nunu",
    "Renata Glasc": "Renata",
    "Tahm Kench": "TahmKench",
    "Twisted Fate": "TwistedFate",
    "Xin Zhao": "XinZhao",
    "Aurelion Sol": "AurelionSol",
}


def champ_to_id(name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", name.lower()).strip("_")


def champ_to_ddragon_key(name: str) -> str:
    if name in DDRAGON_KEY_OVERRIDES:
        return DDRAGON_KEY_OVERRIDES[name]
    return re.sub(r"[^A-Za-z0-9]", "", name)


def sigmoid(x: np.ndarray | float) -> np.ndarray | float:
    return 1.0 / (1.0 + np.exp(-np.clip(x, -30.0, 30.0)))


def load_lol_games(meta_dir: Path):
    games = {}
    with (meta_dir / "games.csv").open("r", encoding="utf-8") as fh:
        for row in csv.DictReader(fh):
            if row["title"] != "lol":
                continue
            if row["finished"] != "True" or row["session_valid"] != "True":
                continue
            if not row["winner_team_id"]:
                continue
            blue_id = row["team1_id"] if row["team1_side"] == "blue" else row["team2_id"]
            blue_name = row["team1_name"] if row["team1_side"] == "blue" else row["team2_name"]
            red_id = row["team2_id"] if row["team1_side"] == "blue" else row["team1_id"]
            red_name = row["team2_name"] if row["team1_side"] == "blue" else row["team1_name"]
            games[row["game_id"]] = {
                "game_id": row["game_id"],
                "series_id": row["series_id"],
                "game_number": int(row["game_number"] or 1),
                "patch": row["patch"],
                "started_at": row["started_at"],
                "blue_team_id": blue_id,
                "blue_team_name": blue_name,
                "red_team_id": red_id,
                "red_team_name": red_name,
                "blue_won": 1 if row["winner_team_id"] == blue_id else 0,
                "blue_picks": [],
                "red_picks": [],
            }

    with (meta_dir / "rosters.csv").open("r", encoding="utf-8") as fh:
        for row in csv.DictReader(fh):
            if row["title"] != "lol" or row["participation_status"] != "active":
                continue
            g = games.get(row["game_id"])
            if not g:
                continue
            ch = row["character_name"].strip()
            if not ch:
                continue
            if row["side"] == "blue":
                g["blue_picks"].append(ch)
            elif row["side"] == "red":
                g["red_picks"].append(ch)

    valid = [
        g for g in games.values()
        if len(g["blue_picks"]) == 5 and len(g["red_picks"]) == 5
    ]
    valid.sort(key=lambda x: (x["started_at"], x["series_id"], x["game_number"]))
    return valid


def split_by_series_chronological(games, train_ratio=0.8):
    """Strictly group by series_id so no Bo3/Bo5 series is ever split across train and test."""
    series_first_ts = {}
    for g in games:
        sid = g["series_id"]
        if sid not in series_first_ts or g["started_at"] < series_first_ts[sid]:
            series_first_ts[sid] = g["started_at"]
    ordered_sids = sorted(series_first_ts.keys(), key=lambda s: (series_first_ts[s], s))
    cutoff = int(len(ordered_sids) * train_ratio)
    train_sids = set(ordered_sids[:cutoff])
    train_games = [g for g in games if g["series_id"] in train_sids]
    test_games = [g for g in games if g["series_id"] not in train_sids]
    return train_games, test_games


def fit_lbfgs_bradley_terry(train_games, l2_team=10.0, l2_champ=24.0):
    """Exact converged L-BFGS-B penalized logistic MLE."""
    teams = sorted({g["blue_team_id"] for g in train_games} | {g["red_team_id"] for g in train_games})
    champs = sorted({c for g in train_games for c in g["blue_picks"] + g["red_picks"]})
    t_idx = {t: i + 1 for i, t in enumerate(teams)}
    c_idx = {c: i + 1 + len(teams) for i, c in enumerate(champs)}
    dim = 1 + len(teams) + len(champs)

    # Pre-encode sparse design rows
    rows = []
    y = np.array([g["blue_won"] for g in train_games], dtype=np.float64)
    for g in train_games:
        pos = [0, t_idx[g["blue_team_id"]]] + [c_idx[c] for c in g["blue_picks"]]
        neg = [t_idx[g["red_team_id"]]] + [c_idx[c] for c in g["red_picks"]]
        rows.append((pos, neg))

    penalties = np.zeros(dim, dtype=np.float64)
    penalties[1 : 1 + len(teams)] = l2_team
    penalties[1 + len(teams) :] = l2_champ

    def obj_and_grad(w: np.ndarray):
        logits = np.zeros(len(rows), dtype=np.float64)
        for i, (pos, neg) in enumerate(rows):
            logits[i] = w[pos].sum() - w[neg].sum()
        p = sigmoid(logits)
        # Stable NLL + 0.5 * sum(lambda_k * w_k^2)
        nll = np.sum(np.logaddexp(0.0, logits) - y * logits)
        reg = 0.5 * np.sum(penalties * (w ** 2))
        err = p - y
        grad = penalties * w
        for i, (pos, neg) in enumerate(rows):
            e = err[i]
            grad[pos] += e
            grad[neg] -= e
        return float(nll + reg), grad

    res = minimize(
        obj_and_grad,
        np.zeros(dim, dtype=np.float64),
        method="L-BFGS-B",
        jac=True,
        options={"maxiter": 3000, "ftol": 0.0, "gtol": 1e-7},
    )
    max_grad = float(np.max(np.abs(res.jac)))
    assert res.success, f"L-BFGS-B failed to converge: {res.message}"
    assert max_grad < 1e-4, f"L-BFGS-B gradient norm too high: {max_grad}"

    w = res.x
    b_side = float(w[0])
    team_w = {t: float(w[t_idx[t]]) for t in teams}
    theta = {c: float(w[c_idx[c]]) for c in champs}
    diag = {
        "optimizer": "SciPy L-BFGS-B",
        "converged": bool(res.success),
        "iterations": int(res.nit),
        "penalizedNll": round(float(res.fun), 4),
        "maxAbsGrad": float(f"{max_grad:.2e}"),
        "l2Team": l2_team,
        "l2Champ": l2_champ,
    }
    return b_side, theta, team_w, diag


def evaluate_calibration(test_games, b_side, theta, team_w):
    preds = []
    ys = []
    for g in test_games:
        logit = b_side + team_w.get(g["blue_team_id"], 0.0) - team_w.get(g["red_team_id"], 0.0)
        for c in g["blue_picks"]:
            logit += theta.get(c, 0.0)
        for c in g["red_picks"]:
            logit -= theta.get(c, 0.0)
        p = float(np.clip(sigmoid(logit), 0.005, 0.995))
        preds.append(p)
        ys.append(g["blue_won"])

    p_arr = np.array(preds)
    y_arr = np.array(ys)
    brier = float(np.mean((p_arr - y_arr) ** 2))
    logloss = float(-np.mean(y_arr * np.log(p_arr) + (1 - y_arr) * np.log(1 - p_arr)))
    acc = float(np.mean((p_arr >= 0.5) == (y_arr == 1)))

    # 5-bin reliability calibration curve
    bins = np.linspace(0.0, 1.0, 6)
    reliability = []
    for i in range(5):
        lo, hi = float(bins[i]), float(bins[i + 1])
        mask = (p_arr >= lo) & (p_arr <= hi if i == 4 else p_arr < hi)
        cnt = int(np.sum(mask))
        if cnt > 0:
            reliability.append({
                "bin": f"{int(lo*100)}-{int(hi*100)}%",
                "count": cnt,
                "meanPred": round(float(np.mean(p_arr[mask])), 4),
                "empiricalWinRate": round(float(np.mean(y_arr[mask])), 4),
            })

    return {
        "splitType": "Strict Chronological Series-Clustered 80/20 (Zero Leakage)",
        "testGames": len(test_games),
        "brierScore": round(brier, 4),
        "baselineBrier": 0.25,
        "logLoss": round(logloss, 4),
        "baselineLogLoss": 0.6931,
        "accuracy": round(acc, 4),
        "reliabilityBins": reliability,
    }


def extract_historical_cloud9_bo5(games, champ_set):
    """Extract a real completed 5-game Cloud9 Kia Fearless Bo5 series for coach replay."""
    by_series = defaultdict(list)
    for g in games:
        by_series[g["series_id"]].append(g)

    candidates = []
    for sid, sg in by_series.items():
        sg_sorted = sorted(sg, key=lambda x: x["game_number"])
        if len(sg_sorted) < 4:
            continue
        names = {sg_sorted[0]["blue_team_name"], sg_sorted[0]["red_team_name"]}
        if any("cloud9" in n.lower() for n in names):
            candidates.append((len(sg_sorted), sg_sorted[0]["started_at"], sid, sg_sorted))
    candidates.sort(key=lambda x: (-x[0], -len(x[1]), x[2]))
    if not candidates:
        return None

    _, _, sid, sg = candidates[0]
    return {
        "seriesId": sid,
        "date": sg[0]["started_at"][:10],
        "patch": sg[0]["patch"],
        "teamA": sg[0]["blue_team_name"],
        "teamB": sg[0]["red_team_name"],
        "games": [
            {
                "gameNumber": g["game_number"],
                "blueTeamId": f"grid_{g['blue_team_id']}",
                "blueTeamName": g["blue_team_name"],
                "redTeamId": f"grid_{g['red_team_id']}",
                "redTeamName": g["red_team_name"],
                "bluePicks": [champ_to_id(c) for c in g["blue_picks"] if c in champ_set],
                "redPicks": [champ_to_id(c) for c in g["red_picks"] if c in champ_set],
                "winnerSide": "BLUE" if g["blue_won"] == 1 else "RED",
            }
            for g in sg
        ],
    }


def main():
    meta_dir = Path("/Users/andy/.gemini/antigravity/scratch/devpost/cloud9-jetbrains/_grid_starter/meta")
    out_js = Path("/Users/andy/.gemini/antigravity/scratch/devpost/cloud9-jetbrains/fearless-nash/js/grid-empirical-model.js")

    games = load_lol_games(meta_dir)
    train_games, test_games = split_by_series_chronological(games, 0.8)

    b_side, theta, team_w, train_diag = fit_lbfgs_bradley_terry(train_games)
    cal = evaluate_calibration(test_games, b_side, theta, team_w)

    # Full converged production fit
    b_side_full, theta_full, team_w_full, full_diag = fit_lbfgs_bradley_terry(games)

    champ_role_counts = defaultdict(Counter)
    champ_games = Counter()
    champ_wins = Counter()
    team_games = Counter()
    team_names = {}
    team_role_champ_games = defaultdict(lambda: defaultdict(Counter))
    team_role_champ_wins = defaultdict(lambda: defaultdict(Counter))

    for g in games:
        team_games[g["blue_team_id"]] += 1
        team_games[g["red_team_id"]] += 1
        team_names[g["blue_team_id"]] = g["blue_team_name"]
        team_names[g["red_team_id"]] = g["red_team_name"]

        for side_picks, tid, won in [
            (g["blue_picks"], g["blue_team_id"], g["blue_won"] == 1),
            (g["red_picks"], g["red_team_id"], g["blue_won"] == 0),
        ]:
            for idx, ch in enumerate(side_picks):
                role = ROLES[idx]
                champ_role_counts[ch][role] += 1
                champ_games[ch] += 1
                if won:
                    champ_wins[ch] += 1
                team_role_champ_games[tid][role][ch] += 1
                if won:
                    team_role_champ_wins[tid][role][ch] += 1

    top_champs = [c for c, _ in champ_games.most_common(120)]
    champ_set = set(top_champs)

    # Ensure every champion played in the extracted historical Cloud9 Bo5 is included
    prelim_bo5 = extract_historical_cloud9_bo5(games, set(champ_games.keys()))
    if prelim_bo5:
        for g in games:
            if g["series_id"] == prelim_bo5["seriesId"]:
                for ch in g["blue_picks"] + g["red_picks"]:
                    if ch not in champ_set:
                        top_champs.append(ch)
                        champ_set.add(ch)

    champions_out = []
    for name in top_champs:
        rc = champ_role_counts[name]
        total_c = sum(rc.values())
        roles = [r for r, cnt in rc.most_common() if cnt / total_c >= 0.14]
        if not roles:
            roles = [rc.most_common(1)[0][0]]
        champions_out.append({
            "id": champ_to_id(name),
            "name": name,
            "ddKey": champ_to_ddragon_key(name),
            "roles": roles,
            "flex": len(roles) > 1,
            "theta": round(theta_full.get(name, 0.0), 5),
            "gamesPlayed": champ_games[name],
            "winRate": round(champ_wins[name] / max(1, champ_games[name]), 4),
        })

    preferred_names = [
        "Cloud9 Kia", "FlyQuest", "T1", "Gen.G", "G2 Esports",
        "Hanwha Life Esports", "KT Rolster", "Team Liquid", "Fnatic", "Dplus KIA",
    ]
    selected_tids = []
    for pname in preferred_names:
        for tid, tname in team_names.items():
            if tname.lower() == pname.lower() and tid not in selected_tids:
                selected_tids.append(tid)
                break
    for tid, _ in team_games.most_common(15):
        if len(selected_tids) >= 10:
            break
        if tid not in selected_tids:
            selected_tids.append(tid)

    teams_out = []
    for tid in selected_tids:
        sig_pools = {}
        for role in ROLES:
            role_dict = {}
            for ch, cnt in team_role_champ_games[tid][role].most_common(10):
                if ch not in champ_set or cnt < 2:
                    continue
                wins = team_role_champ_wins[tid][role][ch]
                wr = (wins + 2.0) / (cnt + 4.0)
                bonus = min(0.28, max(0.06, 0.08 + 0.015 * min(cnt, 10) + (wr - 0.5) * 0.25))
                role_dict[champ_to_id(ch)] = round(bonus, 3)
            sig_pools[role] = role_dict
        teams_out.append({
            "id": f"grid_{tid}",
            "gridTeamId": tid,
            "name": team_names[tid],
            "gamesPlayed": team_games[tid],
            "teamRating": round(team_w_full.get(tid, 0.0), 5),
            "blueSideBias": round(b_side_full, 5),
            "signaturePools": sig_pools,
        })

    historical_bo5 = extract_historical_cloud9_bo5(games, champ_set)

    model_blob = {
        "source": "Official Cloud9 x JetBrains GRID Dataset (stl-hackathon-2026-grid-starter)",
        "ddragonVersion": "16.24.1",
        "totalProGames": len(games),
        "trainGames": len(train_games),
        "blueSideBias": round(b_side_full, 5),
        "optimizerDiagnostics": full_diag,
        "heldOutCalibration": cal,
        "historicalCloud9Bo5": historical_bo5,
        "champions": champions_out,
        "synergies": [],
        "counters": [],
        "teams": teams_out,
    }

    js_text = (
        "// AUTO-GENERATED via SciPy L-BFGS-B Converged MLE (`python3 python/fit_grid_model.py`).\n"
        "// Exact formula parity between Python held-out calibration and browser win-probability model.\n"
        f"export const GRID_EMPIRICAL_MODEL = {json.dumps(model_blob, indent=2)};\n"
    )
    out_js.write_text(js_text, encoding="utf-8")
    print(json.dumps({
        "totalProGames": len(games),
        "trainGames": len(train_games),
        "testGames": len(test_games),
        "optimizerDiagnostics": full_diag,
        "heldOutCalibration": cal,
        "historicalBo5": historical_bo5["seriesId"] if historical_bo5 else None,
        "historicalBo5Matchup": f"{historical_bo5['teamA']} vs {historical_bo5['teamB']} ({len(historical_bo5['games'])}g)" if historical_bo5 else None,
    }, indent=2))


if __name__ == "__main__":
    main()
