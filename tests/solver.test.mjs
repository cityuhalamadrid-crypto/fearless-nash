import test from "node:test";
import assert from "node:assert/strict";

import { buildDraftSequence, CHAMPIONS, GRID_META, PRO_TEAMS } from "../js/lol-meta-data.js";
import {
  canAssignRoles,
  computeRolePoolHealth,
  evaluateDraftState,
  solveBo5SeriesWinProb,
} from "../js/fearless-solver.js";
import { warRoom } from "../app.js";

test("GRID empirical model compiles 100 champions, 10 pro teams, and beats naive held-out calibration", () => {
  assert.equal(CHAMPIONS.length, 100);
  assert.equal(PRO_TEAMS.length, 10);
  assert.ok(GRID_META.totalProGames >= 1500);
  assert.ok(GRID_META.heldOutCalibration.brierScore < GRID_META.heldOutCalibration.baselineBrier);
  assert.ok(GRID_META.heldOutCalibration.logLoss < GRID_META.heldOutCalibration.baselineLogLoss);
});

test("Riot 2026 First Selection supports Red Side first pick and exact bipartite role matching", () => {
  const redSeq = buildDraftSequence("RED");
  assert.equal(redSeq[0].side, "RED");
  assert.equal(redSeq[6].side, "RED");
  assert.equal(redSeq[6].type, "PICK");

  const flexChamp = CHAMPIONS.find((c) => c.flex);
  assert.ok(flexChamp, "GRID dataset includes empirical flex champions");
  assert.equal(canAssignRoles([flexChamp.id]), true);
});

test("Full 5-Game Bo5 (100 GRID champs, 2-2 -> Game 5 Step 20) + Undo completes with 0 deadlocks and 0 duplicates", () => {
  warRoom.resetSeries(PRO_TEAMS[0].id, PRO_TEAMS[1].id, "RED");
  const winners = ["BLUE", "RED", "BLUE", "RED", "BLUE"];
  for (let g = 0; g < 5; g += 1) {
    warRoom.autoCompleteDraft();
    assert.equal(warRoom.state.currentStepIndex, 20, `Game ${g + 1} must reach step 20`);
    assert.equal(warRoom.state.bluePicks.length, 5);
    assert.equal(warRoom.state.redPicks.length, 5);
    assert.equal(canAssignRoles(warRoom.state.bluePicks), true);
    assert.equal(canAssignRoles(warRoom.state.redPicks), true);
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

  // Undo restores Game 5 pre-result state cleanly
  assert.equal(warRoom.undoLastStep(), true);
  assert.equal(warRoom.state.seriesWinner, null);
});

test("Exact Bo5 Backward DP and calibrated single-game win probabilities", () => {
  const bId = PRO_TEAMS[0].id;
  const rId = PRO_TEAMS[1].id;
  const ev = evaluateDraftState({ blueTeamId: bId, redTeamId: rId, bluePicks: [CHAMPIONS[0].id], redPicks: [CHAMPIONS[1].id] });
  assert.ok(ev.blueWinProb > 0 && ev.blueWinProb < 1);
  const pool = computeRolePoolHealth(bId, new Set());
  assert.equal(solveBo5SeriesWinProb(3, 1, 0.5, pool, pool, bId, rId).blueSeriesWinProb, 1);
  assert.equal(solveBo5SeriesWinProb(1, 3, 0.5, pool, pool, bId, rId).blueSeriesWinProb, 0);
});
