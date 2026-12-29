import test from "node:test";
import assert from "node:assert/strict";

import { CHAMPIONS, DRAFT_SEQUENCE } from "../js/lol-meta-data.js";
import {
  canAssignRoles,
  computeRolePoolHealth,
  evaluateDraftState,
  recommendDraftActions,
  solveBo5SeriesWinProb,
} from "../js/fearless-solver.js";
import { warRoom } from "../app.js";

test("Exact bipartite matching allows Rumble (TOP/MID) + Gnar (TOP) and rejects 2 pure TOPs", () => {
  assert.equal(canAssignRoles(["rumble", "gnar"]), true, "Rumble flexes MID so Gnar takes TOP");
  assert.equal(canAssignRoles(["ksante", "gnar"]), false, "Two pure TOPs cannot occupy distinct roles");
  assert.equal(CHAMPIONS.length >= 65, true, "Roster must support full 5-game Bo5 (60+ unique champs)");
});

test("Bradley-Terry + Synergy/Counter model produces calibrated probabilities and rewards synergy", () => {
  const base = evaluateDraftState({
    blueTeamId: "cloud9",
    redTeamId: "t1",
    bluePicks: ["kalista"],
    redPicks: ["varus"],
  });
  const withSynergy = evaluateDraftState({
    blueTeamId: "cloud9",
    redTeamId: "t1",
    bluePicks: ["kalista", "renata"],
    redPicks: ["varus", "alistar"],
  });
  assert.ok(base.blueWinProb > 0 && base.blueWinProb < 1);
  assert.ok(withSynergy.breakdown.synergyDiff > base.breakdown.synergyDiff);
});

test("Shannon Entropy Role Pool Cliff detects pool collapse as Fearless locks accumulate", () => {
  const fresh = computeRolePoolHealth("cloud9", new Set());
  const pinched = computeRolePoolHealth(
    "cloud9",
    new Set(["rell", "nautilus", "rakan", "poppy", "alistar", "braum", "leona", "lulu", "bard", "nami", "thresh", "milio"]),
  );
  assert.ok(pinched.SUP.entropyBits < fresh.SUP.entropyBits);
  assert.equal(pinched.SUP.status, "CLIFF");
});

test("Full 5-Game Bo5 (2-2 -> Game 5 Step 20) completes cleanly with 0 deadlocks, 0 duplicates, and valid roles", () => {
  warRoom.resetSeries("cloud9", "t1");
  const winners = ["BLUE", "RED", "BLUE", "RED", "BLUE"];
  for (let g = 0; g < 5; g += 1) {
    warRoom.autoCompleteDraft();
    assert.equal(warRoom.state.currentStepIndex, 20, `Game ${g + 1} must reach step 20`);
    assert.equal(warRoom.state.bluePicks.length, 5);
    assert.equal(warRoom.state.redPicks.length, 5);
    assert.equal(canAssignRoles(warRoom.state.bluePicks), true, `Game ${g + 1} Blue roles valid`);
    assert.equal(canAssignRoles(warRoom.state.redPicks), true, `Game ${g + 1} Red roles valid`);
    const used = [
      ...warRoom.state.fearlessLocked,
      ...warRoom.state.blueBans,
      ...warRoom.state.redBans,
      ...warRoom.state.bluePicks,
      ...warRoom.state.redPicks,
    ];
    assert.equal(new Set(used).size, used.length, `Game ${g + 1} zero duplicate champions`);
    warRoom.recordGameWinner(winners[g]);
  }
  assert.equal(warRoom.state.blueWins, 3);
  assert.equal(warRoom.state.redWins, 2);
  assert.equal(warRoom.state.fearlessLocked.length, 50);

  // Terminal guard: recording another win after series ends must be a no-op (never 4-2)
  warRoom.recordGameWinner("BLUE");
  assert.equal(warRoom.state.blueWins, 3);
});

test("Exact Bo5 Backward DP satisfies boundary conditions and monotonicity", () => {
  const pool = computeRolePoolHealth("cloud9", new Set());
  assert.equal(solveBo5SeriesWinProb(3, 1, 0.5, pool, pool).blueSeriesWinProb, 1);
  assert.equal(solveBo5SeriesWinProb(1, 3, 0.5, pool, pool).blueSeriesWinProb, 0);
  assert.ok(
    solveBo5SeriesWinProb(2, 0, 0.55, pool, pool).blueSeriesWinProb >
      solveBo5SeriesWinProb(0, 0, 0.55, pool, pool).blueSeriesWinProb,
  );
});
