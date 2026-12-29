import json
import tempfile
import unittest
from pathlib import Path

from python.grid_ingestor import compile_fearless_stats, parse_grid_series


class GridIngestorTest(unittest.TestCase):
    def test_parses_picks_bans_reversals_and_winners(self) -> None:
        envelopes = [
            {
                "sequenceNumber": 1,
                "gameId": "g1",
                "events": [
                    {"type": "team-banned-character", "actor": {"id": "cloud9"}, "target": {"id": "g1", "state": {"name": "Azir"}}},
                    {"type": "team-picked-character", "actor": {"id": "cloud9"}, "target": {"id": "g1", "state": {"name": "Vi"}}},
                    {"type": "team-picked-character", "actor": {"id": "cloud9"}, "target": {"id": "g1", "state": {"name": "Ahri"}}},
                    {"type": "team-!-picked-character", "actor": {"id": "cloud9"}, "target": {"id": "g1", "state": {"name": "Ahri"}}},
                    {"type": "team-picked-character", "actor": {"id": "cloud9"}, "target": {"id": "g1", "state": {"name": "Orianna"}}},
                    {"type": "team-picked-character", "actor": {"id": "t1"}, "target": {"id": "g1", "state": {"name": "Skarner"}}},
                    {"type": "team-won-game", "actor": {"id": "cloud9"}, "target": {"id": "g1"}},
                ],
            }
        ]
        with tempfile.TemporaryDirectory() as tmp:
            fp = Path(tmp) / "series_001.jsonl"
            fp.write_text("\n".join(json.dumps(e) for e in envelopes), encoding="utf-8")
            games = parse_grid_series(fp)
            self.assertEqual(len(games), 1)
            self.assertEqual(games[0]["picks"]["cloud9"], ["Vi", "Orianna"])
            self.assertEqual(games[0]["bans"]["cloud9"], ["Azir"])
            self.assertEqual(games[0]["winner"], "cloud9")

            compiled = compile_fearless_stats([fp])
            self.assertEqual(compiled["gamesParsed"], 1)
            self.assertGreater(compiled["champions"]["Vi"]["theta"], compiled["champions"]["Skarner"]["theta"])


if __name__ == "__main__":
    unittest.main()
