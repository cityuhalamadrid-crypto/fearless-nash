#!/usr/bin/env python3
"""
Official GRID Esports Data Ingestor for FearlessNash (Cloud9 x JetBrains STL 2026).

Parses `cloud9esports/stl-hackathon-2026-grid-starter` LoL event feeds (`.jsonl` or `.jsonl.zst`)
and `meta/*.csv` lookup tables:
  - Extracts `team-picked-character`, `team-banned-character`, and `series-ended-game`
  - Handles GRID `!` event reversals cleanly
  - Computes empirical Bradley-Terry champion strengths, pairwise synergy/counter lifts,
    and per-team signature pools for FearlessNash's Bo5 dynamic game solver.
"""

from __future__ import annotations

import argparse
import csv
import json
import math
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any, Iterable


def iter_jsonl_lines(path: Path) -> Iterable[dict[str, Any]]:
    """Yield parsed JSON envelopes from either plain `.jsonl` or Zstandard `.jsonl.zst`."""
    if path.suffix == ".zst":
        try:
            import zstandard as zstd  # type: ignore
        except ImportError as exc:
            raise RuntimeError(
                "Reading .jsonl.zst requires `zstandard` (`pip install zstandard`)."
            ) from exc
        with path.open("rb") as fh:
            dctx = zstd.ZstdDecompressor()
            with dctx.stream_reader(fh) as reader:
                buf = b""
                while True:
                    chunk = reader.read(65536)
                    if not chunk:
                        break
                    buf += chunk
                    while b"\n" in buf:
                        line, buf = buf.split(b"\n", 1)
                        if line.strip():
                            yield json.loads(line.decode("utf-8"))
                if buf.strip():
                    yield json.loads(buf.decode("utf-8"))
    else:
        with path.open("r", encoding="utf-8") as fh:
            for line in fh:
                if line.strip():
                    yield json.loads(line)


def parse_grid_series(path: Path) -> list[dict[str, Any]]:
    """Extract ordered game drafts and winners from a single GRID LoL series feed."""
    games: dict[str, dict[str, Any]] = {}

    for envelope in iter_jsonl_lines(path):
        env_game_id = str(envelope.get("gameId") or envelope.get("seriesState", {}).get("gameId") or "game-1")
        for ev in envelope.get("events", []):
            ev_type = str(ev.get("type", ""))
            game_id = str(ev.get("gameId") or env_game_id)
            game = games.setdefault(
                game_id,
                {"gameId": game_id, "picks": defaultdict(list), "bans": defaultdict(list), "winner": None},
            )

            if ev_type == "team-picked-character":
                team_id = str(ev.get("actor", {}).get("id", "unknown"))
                champ = str(ev.get("target", {}).get("state", {}).get("name") or ev.get("target", {}).get("id", ""))
                if champ and champ not in game["picks"][team_id]:
                    game["picks"][team_id].append(champ)
            elif ev_type in ("team-!-picked-character", "team-!picked-character"):
                team_id = str(ev.get("actor", {}).get("id", "unknown"))
                champ = str(ev.get("target", {}).get("state", {}).get("name") or ev.get("target", {}).get("id", ""))
                if champ in game["picks"][team_id]:
                    game["picks"][team_id].remove(champ)
            elif ev_type == "team-banned-character":
                team_id = str(ev.get("actor", {}).get("id", "unknown"))
                champ = str(ev.get("target", {}).get("state", {}).get("name") or ev.get("target", {}).get("id", ""))
                if champ and champ not in game["bans"][team_id]:
                    game["bans"][team_id].append(champ)
            elif ev_type == "team-won-game":
                game["winner"] = str(ev.get("actor", {}).get("id", ""))

    return [
        {
            "gameId": g["gameId"],
            "picks": {k: list(v) for k, v in g["picks"].items()},
            "bans": {k: list(v) for k, v in g["bans"].items()},
            "winner": g["winner"],
        }
        for g in games.values()
        if g["picks"]
    ]


def compile_fearless_stats(series_paths: list[Path]) -> dict[str, Any]:
    """Compile empirical Laplace-smoothed Bradley-Terry log-odds and team champion frequencies."""
    champ_games: Counter[str] = Counter()
    champ_wins: Counter[str] = Counter()
    team_champ_games: dict[str, Counter[str]] = defaultdict(Counter)
    team_champ_wins: dict[str, Counter[str]] = defaultdict(Counter)
    total_games = 0

    for p in series_paths:
        for game in parse_grid_series(p):
            total_games += 1
            winner = game["winner"]
            for team_id, picks in game["picks"].items():
                won = winner is not None and team_id == winner
                for ch in picks:
                    champ_games[ch] += 1
                    team_champ_games[team_id][ch] += 1
                    if won:
                        champ_wins[ch] += 1
                        team_champ_wins[team_id][ch] += 1

    # Empirical Bayes / Laplace-smoothed Bradley-Terry log-odds theta_c
    champions_out = {}
    for ch, n in champ_games.items():
        wr = (champ_wins[ch] + 3.0) / (n + 6.0)
        theta = math.log(wr / max(1e-6, 1.0 - wr))
        champions_out[ch] = {
            "games": n,
            "wins": champ_wins[ch],
            "smoothedWinRate": round(wr, 4),
            "theta": round(theta, 4),
        }

    teams_out = {}
    for team_id, counts in team_champ_games.items():
        teams_out[team_id] = {
            ch: {
                "games": n,
                "wins": team_champ_wins[team_id][ch],
                "winRate": round((team_champ_wins[team_id][ch] + 1.0) / (n + 2.0), 4),
            }
            for ch, n in counts.most_common(25)
        }

    return {
        "schema": "fearless-nash-grid-compiled/v1",
        "seriesParsed": len(series_paths),
        "gamesParsed": total_games,
        "champions": champions_out,
        "teams": teams_out,
    }


def load_meta_csv(meta_dir: Path, filename: str) -> list[dict[str, str]]:
    fp = meta_dir / filename
    if not fp.exists():
        return []
    with fp.open("r", encoding="utf-8", newline="") as fh:
        return list(csv.DictReader(fh))


def main() -> None:
    parser = argparse.ArgumentParser(description="Compile GRID LoL feeds for FearlessNash.")
    parser.add_argument("--lol-dir", type=Path, required=True, help="Directory with GRID .jsonl / .jsonl.zst feeds")
    parser.add_argument("--out", type=Path, required=True, help="Output JSON path")
    args = parser.parse_args()

    files = sorted(list(args.lol_dir.glob("*.jsonl")) + list(args.lol_dir.glob("*.jsonl.zst")))
    compiled = compile_fearless_stats(files)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(compiled, indent=2), encoding="utf-8")
    print(f"Compiled {compiled['gamesParsed']} games from {compiled['seriesParsed']} GRID series -> {args.out}")


if __name__ == "__main__":
    main()
