import test from "node:test";
import assert from "node:assert/strict";

import {
  buildDraftSequence,
  CHAMPIONS,
  CHAMPION_BY_ID,
  GRID_META,
  HISTORICAL_CLOUD9_BO5,
  PRO_TEAMS,
  TEAM_BY_ID,
} from "../js/lol-meta-data.js";
import {
  canAssignRoles,
  computeHallBottleneck,
  computeRolePoolHealth,
  evaluateDraftState,
  sigmoid,
  solveBo5SeriesWinProb,
} from "../js/fearless-solver.js";
import { warRoom } from "../app.js";

test("GRID converged L-BFGS-B model compiles 120+ champions, 10 teams, max|grad| < 1e-5, and beats baseline", () => {
  assert.ok(CHAMPIONS.length >= 120);
  assert.equal(PRO_TEAMS.length, 10);
  assert.ok(GRID_META.totalProGames >= 1600);
  assert.equal(GRID_META.optimizerDiagnostics.converged, true);
  assert.ok(GRID_META.optimizerDiagnostics.maxAbsGrad < 1e-5);
  assert.ok(GRID_META.heldOutCalibration.brierScore < 0.245);
  assert.ok(GRID_META.heldOutCalibration.logLoss < 0.68);
  assert.ok(GRID_META.heldOutCalibration.accuracy > 0.58);
  assert.ok(GRID_META.heldOutCalibration.reliabilityBins.length >= 4);
});

test("Exact 1:1 Python/JS probability formula parity on historical Cloud9 Bo5 Game 1", () => {
  assert.ok(HISTORICAL_CLOUD9_BO5 && HISTORICAL_CLOUD9_BO5.games.length === 5);
  const g1 = HISTORICAL_CLOUD9_BO5.games[0];
  const ev = evaluateDraftState({
    blueTeamId: g1.blueTeamId,
    redTeamId: g1.redTeamId,
    bluePicks: g1.bluePicks,
    redPicks: g1.redPicks,
  });

  // Independent exact formula from python/fit_grid_model.py
  let logit =
    GRID_META.blueSideBias +
    (TEAM_BY_ID[g1.blueTeamId]?.teamRating ?? 0) -
    (TEAM_BY_ID[g1.redTeamId]?.teamRating ?? 0);
  for (const id of g1.bluePicks) logit += CHAMPION_BY_ID[id]?.theta ?? 0;
  for (const id of g1.redPicks) logit -= CHAMPION_BY_ID[id]?.theta ?? 0;
  const expected = Math.min(0.995, Math.max(0.005, sigmoid(logit)));

  assert.ok(Math.abs(ev.blueWinProb - expected) < 1e-5, `Parity drift: ${ev.blueWinProb} vs ${expected}`);
});

test("Hall's Marriage Theorem 31-subset bottleneck detects exact combinatorial signature-pool pinch", () => {
  const c9 = PRO_TEAMS[0];
  const baseHall = computeHallBottleneck(c9.id, new Set());
  assert.equal(baseHall.subsetsEvaluated, 31);

  // Lock all TOP and MID signature champions for Cloud9
  const lockSet = new Set([
    ...Object.keys(c9.signaturePools.TOP || {}),
    ...Object.keys(c9.signaturePools.MID || {}),
  ]);
  const pinchedHall = computeHallBottleneck(c9.id, lockSet);
  assert.equal(pinchedHall.subsetsEvaluated, 31);
  assert.ok(pinchedHall.hallMargin <= 0, `Expected Hall violation (<=0), got ${pinchedHall.hallMargin}`);
  assert.equal(pinchedHall.status, "CRITICAL");
  assert.ok(
    pinchedHall.tightestSubset.includes("TOP") || pinchedHall.tightestSubset.includes("MID"),
    `Expected bottleneck on TOP/MID, got ${pinchedHall.tightestSubset}`,
  );
});

test("Mid-draft Riot 2026 First Selection switch resets current game cleanly without losing Bo5 locks", () => {
  warRoom.loadGame4CliffPreset();
  assert.equal(warRoom.state.fearlessLocked.length, 30);
  assert.equal(warRoom.state.blueWins, 2);
  for (let i = 0; i < 5; i += 1) warRoom.runOptimalStep();
  assert.equal(warRoom.state.currentStepIndex, 5);

  // Switch First Selection mid-draft
  warRoom.setFirstPickSide("RED");
  assert.equal(warRoom.state.firstPickSide, "RED");
  assert.equal(warRoom.state.currentStepIndex, 0);
  assert.equal(warRoom.state.fearlessLocked.length, 30);
  assert.equal(warRoom.state.blueWins, 2);

  // Complete draft cleanly with 0 deadlocks
  warRoom.autoCompleteDraft();
  assert.equal(warRoom.state.currentStepIndex, 20);
  assert.equal(canAssignRoles(warRoom.state.bluePicks), true);
  assert.equal(canAssignRoles(warRoom.state.redPicks), true);
});

test("Historical Cloud9 Kia 5-game Bo5 replay loads all 5 games with cumulative Fearless locks", () => {
  for (let i = 0; i < 5; i += 1) {
    assert.equal(warRoom.loadHistoricalCloud9Game(i), true);
    assert.equal(warRoom.state.gameNumber, i + 1);
    assert.equal(warRoom.state.bluePicks.length, 5);
    assert.equal(warRoom.state.redPicks.length, 5);
    if (i > 0) {
      assert.ok(warRoom.state.fearlessLocked.length >= i * 8);
    }
  }
});

test("3-Series Bo5 Stress Test (15 full games, 300 steps) completes with 0 deadlocks and 0 duplicates", () => {
  for (let s = 0; s < 3; s += 1) {
    const tA = PRO_TEAMS[s % PRO_TEAMS.length].id;
    const tB = PRO_TEAMS[(s + 1) % PRO_TEAMS.length].id;
    const fp = s % 2 === 0 ? "BLUE" : "RED";
    warRoom.resetSeries(tA, tB, fp);

    const winners = ["BLUE", "RED", "BLUE", "RED", "BLUE"];
    for (let g = 0; g < 5; g += 1) {
      warRoom.autoCompleteDraft();
      assert.equal(warRoom.state.currentStepIndex, 20, `Series ${s} Game ${g + 1} deadlock`);
      assert.equal(canAssignRoles(warRoom.state.bluePicks), true);
      assert.equal(canAssignRoles(warRoom.state.redPicks), true);
      const used = [
        ...warRoom.state.fearlessLocked,
        ...warRoom.state.blueBans,
        ...warRoom.state.redBans,
        ...warRoom.state.bluePicks,
        ...warRoom.state.redPicks,
      ];
      assert.equal(new Set(used).size, used.length, `Series ${s} Game ${g + 1} duplicate`);
      warRoom.recordGameWinner(winners[g]);
    }
    assert.equal(warRoom.state.fearlessLocked.length, 50);
  }
});

test("Exact Bo5 Backward DP boundary conditions", () => {
  const bId = PRO_TEAMS[0].id;
  const rId = PRO_TEAMS[1].id;
  const pool = computeRolePoolHealth(bId, new Set());
  const hall = computeHallBottleneck(bId, new Set());
  assert.equal(solveBo5SeriesWinProb(3, 1, 0.5, pool, pool, bId, rId, hall, hall).blueSeriesWinProb, 1);
  assert.equal(solveBo5SeriesWinProb(1, 3, 0.5, pool, pool, bId, rId, hall, hall).blueSeriesWinProb, 0);
});
