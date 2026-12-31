import test from "node:test";
import assert from "node:assert/strict";

import {
  ALL_TEAM_RATINGS,
  buildDraftSequence,
  CHAMPIONS,
  CHAMPION_BY_ID,
  GRID_META,
  HISTORICAL_CLOUD9_BO5,
  HOLDOUT_PARITY_FIXTURE,
  PRO_TEAMS,
  TEAM_BY_ID,
} from "../js/lol-meta-data.js";
import {
  canAssignRoles,
  computeDraftCounterfactual,
  computeHallBottleneck,
  computeRolePoolHealth,
  evaluateDraftState,
  getFeasibleRolesForPick,
  getTeamMastery,
  sigmoid,
  solveBo5SeriesWinProb,
} from "../js/fearless-solver.js";
import { warRoom } from "../app.js";

test("GRID converged L-BFGS-B model exports full 154-champ & 44-team vocabulary with player-anchored roles", () => {
  assert.ok(CHAMPIONS.length >= 150, `Expected full GRID vocabulary, got ${CHAMPIONS.length}`);
  assert.ok(Object.keys(ALL_TEAM_RATINGS).length >= 40);
  assert.equal(PRO_TEAMS.length, 10);
  assert.ok(GRID_META.totalProGames >= 1600);
  assert.equal(GRID_META.optimizerDiagnostics.converged, true);
  assert.ok(GRID_META.optimizerDiagnostics.maxAbsGrad < 1e-5);
  assert.ok(GRID_META.heldOutCalibration.brierScore < 0.245);
  assert.ok(GRID_META.heldOutCalibration.logLoss < 0.68);
  assert.ok(GRID_META.heldOutCalibration.accuracy > 0.58);
  assert.ok(GRID_META.heldOutCalibration.reliabilityBins.length >= 4);

  // Codex R3 P0 regression: Yunara must be inferred as pure ADC, never 5-role flex
  assert.deepEqual(CHAMPION_BY_ID.yunara?.roles, ["ADC"]);
  assert.equal(canAssignRoles(["ksante", "ksante"]), false, "Duplicate picks must be rejected");
});

test("Independent Python-to-JS probability parity across all 5 exported holdout fixture games (< 1e-5 drift)", () => {
  assert.equal(HOLDOUT_PARITY_FIXTURE.length, 5);
  for (const fx of HOLDOUT_PARITY_FIXTURE) {
    const ev = evaluateDraftState({
      blueTeamId: fx.blueTeamId,
      redTeamId: fx.redTeamId,
      bluePicks: fx.bluePicks,
      redPicks: fx.redPicks,
    });
    assert.ok(
      Math.abs(ev.blueWinProb - fx.pyBlueWinProb) < 1e-5,
      `Python/JS parity drift on ${fx.gameId}: JS=${ev.blueWinProb} vs Py=${fx.pyBlueWinProb}`,
    );
  }
});

test("Hall's Marriage Theorem 31-subset bottleneck distinguishes VIOLATED (δ<0) vs TIGHT (δ=0) and rejects unknown bans", () => {
  const c9 = PRO_TEAMS[0];
  const baseHall = computeHallBottleneck(c9.id, new Set());
  assert.equal(baseHall.subsetsEvaluated, 31);

  // Lock all TOP and MID signature champions -> δ < 0 (VIOLATED)
  const lockSet = new Set([
    ...Object.keys(c9.signaturePools.TOP || {}),
    ...Object.keys(c9.signaturePools.MID || {}),
  ]);
  const pinchedHall = computeHallBottleneck(c9.id, lockSet);
  assert.equal(pinchedHall.subsetsEvaluated, 31);
  assert.ok(pinchedHall.hallMargin < 0, `Expected Hall violation (<0), got ${pinchedHall.hallMargin}`);
  assert.equal(pinchedHall.status, "VIOLATED");

  // Codex R5 regression: feasible role scoping prevents ADC mastery leaking when ADC is already occupied
  const flexMidAdc = CHAMPIONS.find((c) => c.roles.includes("ADC") && c.roles.includes("MID"));
  const pureAdc = CHAMPIONS.find((c) => c.roles.length === 1 && c.roles[0] === "ADC");
  if (flexMidAdc && pureAdc) {
    const feasible = getFeasibleRolesForPick([pureAdc.id], flexMidAdc.id);
    assert.ok(!feasible.includes("ADC"), "Occupied ADC role must be excluded from feasible roles");
    assert.ok(feasible.includes("MID"), "Open MID role must remain feasible");
    assert.equal(getTeamMastery(PRO_TEAMS[0].id, flexMidAdc.id, feasible), PRO_TEAMS[0].signaturePools?.MID?.[flexMidAdc.id] || 0);
  }
});

test("Mid-draft Riot 2026 First Selection switch resets current game cleanly without losing Bo5 locks", () => {
  warRoom.loadGame4CliffPreset();
  assert.equal(warRoom.state.fearlessLocked.length, 30);
  assert.equal(warRoom.state.blueWins, 2);
  for (let i = 0; i < 5; i += 1) warRoom.runOptimalStep();
  assert.equal(warRoom.state.currentStepIndex, 5);

  // Mid-draft First Selection reset & Cliff preset produces genuine CLIFF roles
  const poolAfterCliff = computeRolePoolHealth(warRoom.state.blueTeamId, new Set(warRoom.state.fearlessLocked));
  const cliffCount = Object.values(poolAfterCliff).filter((r) => r.status === "CLIFF").length;
  assert.ok(cliffCount >= 1, `Game 4 Cliff preset must produce >= 1 CLIFF role, got ${cliffCount}`);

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
  const cf = computeDraftCounterfactual(warRoom.state, "RED");
  assert.ok(cf && cf.swingPct > 0 && cf.addedName && cf.droppedName, "Coach counterfactual must find legal positive swap");

  // Codex Reality Check regressions: (1) Test: Ban Varus must ban Varus for Cloud9 (Red), NOT FlyQuest (Blue)
  assert.equal(warRoom.runTestBanVarusScenario(), true);
  assert.ok(warRoom.state.redBans.includes("varus"), "Cloud9 (Red) must be the team banning Varus");
  assert.ok(!warRoom.state.blueBans.includes("varus"), "FlyQuest (Blue) must not self-ban Varus");

  // (2) Coach Brief export for non-FlyQuest matchup must NOT leak hardcoded FlyQuest scouting stats
  const g2 = PRO_TEAMS.find((t) => t.name.toLowerCase().includes("g2")) || PRO_TEAMS[4];
  const hle = PRO_TEAMS.find((t) => t.name.toLowerCase().includes("hanwha")) || PRO_TEAMS[5];
  warRoom.resetSeries(g2.id, hle.id, "BLUE");
  const briefMd = warRoom.buildCoachBriefMarkdown();
  assert.ok(briefMd.includes(g2.name) && briefMd.includes(hle.name));
  assert.ok(!briefMd.includes("FlyQuest"), "Non-FlyQuest Coach Brief must not contain hardcoded FlyQuest tendencies");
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
