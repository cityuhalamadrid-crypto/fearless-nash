// FearlessNash: Intertemporal Best-of-5 Fearless Draft Game-Theory Solver (v4 — Converged L-BFGS-B + Hall's Theorem).
// Powered by 1,697 official Cloud9 x JetBrains GRID pro LoL games (SciPy L-BFGS-B Bradley-Terry MLE, max|grad| < 1e-6),
// Exact 1:1 Python/JS Probability Parity, Hall's Marriage Theorem 31-Subset Bottleneck Index,
// Exact Bipartite Matching for flex roles, Dynamic Shannon Entropy Pool-Cliff Index,
// Riot 2026 First Selection support, and Sequence-Aware 2-Ply Series-Value Search.

import {
  ALL_TEAM_RATINGS,
  buildDraftSequence,
  CHAMPIONS,
  CHAMPION_BY_ID,
  GRID_META,
  ROLES,
  TEAM_BY_ID,
} from "./lol-meta-data.js";

const TOTAL_ROLE_COUNT = Object.fromEntries(
  ROLES.map((r) => [r, CHAMPIONS.filter((c) => c.roles.includes(r)).length]),
);

export function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

export function getTeamMastery(teamId, champId, allowedRoles = null) {
  const team = TEAM_BY_ID[teamId];
  const champ = CHAMPION_BY_ID[champId];
  if (!team || !champ) return 0;
  const rolesToCheck = allowedRoles
    ? champ.roles.filter((r) => allowedRoles.includes(r))
    : champ.roles;
  let best = 0;
  for (const role of rolesToCheck) {
    const val = team.signaturePools?.[role]?.[champId] || 0;
    if (val > best) best = val;
  }
  return best;
}

/**
 * Exact Bipartite Matching (Augmenting-Path DFS) for flex-role feasibility.
 */
export function canAssignRoles(picks, forbiddenRoles = null) {
  if (picks.length > 5) return false;
  if (new Set(picks).size !== picks.length) return false;
  const roleOwner = new Map();

  function dfs(champId, visited) {
    const champ = CHAMPION_BY_ID[champId];
    if (!champ) return false;
    for (const role of champ.roles) {
      if (forbiddenRoles && forbiddenRoles.has(role)) continue;
      if (visited.has(role)) continue;
      visited.add(role);
      if (!roleOwner.has(role) || dfs(roleOwner.get(role), visited)) {
        roleOwner.set(role, champId);
        return true;
      }
    }
    return false;
  }

  for (const id of picks) {
    if (!dfs(id, new Set())) return false;
  }
  return true;
}

/**
 * Exact set of roles that `champId` can legally occupy alongside `existingPicks`
 * in a valid bipartite role assignment (e.g. if Ezreal occupies ADC, Ziggs only has MID).
 */
export function getFeasibleRolesForPick(existingPicks, champId) {
  const champ = CHAMPION_BY_ID[champId];
  if (!champ || existingPicks.includes(champId)) return [];
  return champ.roles.filter((role) => canAssignRoles(existingPicks, new Set([role])));
}

/**
 * Hall's Marriage Theorem 31-Subset Bottleneck & Flex-Resilience Index.
 * Evaluates all 2^5 - 1 = 31 non-empty subsets S of {TOP, JGL, MID, ADC, SUP}
 * to compute delta(S) = |N(S)| - |S| where N(S) is the union of available
 * signature-comfort champions across roles in S (counting flex champions once).
 */
export function computeHallBottleneck(teamId, unavailableSet) {
  const team = TEAM_BY_ID[teamId];
  const roleSigSets = ROLES.map((role) => {
    const set = new Set();
    for (const c of CHAMPIONS) {
      if (unavailableSet.has(c.id)) continue;
      if (!c.roles.includes(role)) continue;
      if ((team?.signaturePools?.[role]?.[c.id] || 0) >= 0.12) {
        set.add(c.id);
      }
    }
    return set;
  });

  const roleAllSets = ROLES.map((role) => {
    const set = new Set();
    for (const c of CHAMPIONS) {
      if (unavailableSet.has(c.id)) continue;
      if (c.roles.includes(role)) set.add(c.id);
    }
    return set;
  });

  let minSigMargin = Infinity;
  let tightestSigSubset = [];
  let tightestSigUnionSize = 0;

  let minAllMargin = Infinity;
  let tightestAllSubset = [];

  for (let mask = 1; mask < 32; mask += 1) {
    const subsetRoles = [];
    const sigUnion = new Set();
    const allUnion = new Set();
    for (let i = 0; i < 5; i += 1) {
      if ((mask & (1 << i)) === 0) continue;
      subsetRoles.push(ROLES[i]);
      for (const id of roleSigSets[i]) sigUnion.add(id);
      for (const id of roleAllSets[i]) allUnion.add(id);
    }
    const sigMargin = sigUnion.size - subsetRoles.length;
    if (
      sigMargin < minSigMargin ||
      (sigMargin === minSigMargin && subsetRoles.length > tightestSigSubset.length)
    ) {
      minSigMargin = sigMargin;
      tightestSigSubset = subsetRoles;
      tightestSigUnionSize = sigUnion.size;
    }

    const allMargin = allUnion.size - subsetRoles.length;
    if (
      allMargin < minAllMargin ||
      (allMargin === minAllMargin && subsetRoles.length > tightestAllSubset.length)
    ) {
      minAllMargin = allMargin;
      tightestAllSubset = subsetRoles;
    }
  }

  let status = "RESILIENT";
  if (minSigMargin < 0) status = "VIOLATED";
  else if (minSigMargin === 0) status = "TIGHT";
  else if (minSigMargin <= 2) status = "PINCHED";

  return {
    subsetsEvaluated: 31,
    hallMargin: minSigMargin,
    tightestSubset: tightestSigSubset,
    tightestUnionSize: tightestSigUnionSize,
    viableHallMargin: minAllMargin,
    tightestViableSubset: tightestAllSubset,
    status,
    summary:
      minSigMargin < 0
        ? `Hall Violated (δ=${minSigMargin}) on {${tightestSigSubset.join(",")}}: only ${tightestSigUnionSize} signature picks for ${tightestSigSubset.length} role(s)`
        : minSigMargin === 0
          ? `Zero-slack Hall boundary (δ=0) on {${tightestSigSubset.join(",")}}: exactly ${tightestSigUnionSize} signature picks for ${tightestSigSubset.length} role(s)`
          : `Tightest S*={${tightestSigSubset.join(",")}} · δ(S*)=+${minSigMargin} (${tightestSigUnionSize} sig picks for ${tightestSigSubset.length} role${tightestSigSubset.length > 1 ? "s" : ""})`,
  };
}

/**
 * Dynamic Shannon Entropy Role-Pool Health normalized by actual GRID role capacity.
 */
export function computeRolePoolHealth(teamId, permanentUnavailableSet) {
  const team = TEAM_BY_ID[teamId];
  const result = {};

  for (const role of ROLES) {
    const roleChamps = CHAMPIONS.filter(
      (c) => c.roles.includes(role) && !permanentUnavailableSet.has(c.id),
    );
    const weights = roleChamps.map((c) => {
      const mastery = team?.signaturePools?.[role]?.[c.id] || 0;
      return Math.exp(2.2 * (c.theta + mastery));
    });
    const totalW = weights.reduce((s, w) => s + w, 0);

    let entropy = 0;
    if (totalW > 0) {
      for (const w of weights) {
        const p = w / totalW;
        if (p > 1e-12) entropy -= p * Math.log2(p);
      }
    }

    const signatureRemaining = roleChamps.filter(
      (c) => (team?.signaturePools?.[role]?.[c.id] || 0) >= 0.12,
    ).length;

    const maxEntropy = Math.log2(Math.max(2, TOTAL_ROLE_COUNT[role]));
    const healthScore = Math.min(100, Math.round((entropy / maxEntropy) * 100));
    let status = "DEEP";
    if (signatureRemaining <= 1 || roleChamps.length <= 5) status = "CLIFF";
    else if (signatureRemaining <= 2 || healthScore < 82) status = "PINCHED";

    result[role] = {
      role,
      availableCount: roleChamps.length,
      signatureRemaining,
      entropyBits: Number(entropy.toFixed(2)),
      healthScore,
      status,
    };
  }
  return result;
}

/**
 * Evaluate single-game Blue win probability from converged SciPy L-BFGS-B Bradley-Terry MLE.
 * Exact 1:1 parity with python/fit_grid_model.py evaluate_calibration():
 *   logit = b_side + team_B - team_R + sum(theta_B) - sum(theta_R)
 *   p_blue = clip(sigmoid(logit), 0.005, 0.995)
 */
export function evaluateDraftState(state) {
  const { blueTeamId, redTeamId, bluePicks, redPicks } = state;
  const blueRating = ALL_TEAM_RATINGS[blueTeamId] ?? TEAM_BY_ID[blueTeamId]?.teamRating ?? 0;
  const redRating = ALL_TEAM_RATINGS[redTeamId] ?? TEAM_BY_ID[redTeamId]?.teamRating ?? 0;

  const teamRatingDiff = blueRating - redRating;
  let baseBlue = 0;
  let baseRed = 0;

  for (const cId of bluePicks) {
    const c = CHAMPION_BY_ID[cId];
    if (c) baseBlue += c.theta;
  }
  for (const cId of redPicks) {
    const c = CHAMPION_BY_ID[cId];
    if (c) baseRed += c.theta;
  }

  const sideBias = GRID_META.blueSideBias;
  const logOdds = sideBias + teamRatingDiff + (baseBlue - baseRed);
  const rawProb = sigmoid(logOdds);
  const blueWinProb = Math.min(0.995, Math.max(0.005, rawProb));

  return {
    blueWinProb: Number(blueWinProb.toFixed(6)),
    redWinProb: Number((1 - blueWinProb).toFixed(6)),
    logOdds: Number(logOdds.toFixed(5)),
    breakdown: {
      sideBias: Number(sideBias.toFixed(4)),
      teamRatingDiff: Number(teamRatingDiff.toFixed(4)),
      baseStrengthDiff: Number((baseBlue - baseRed).toFixed(4)),
    },
  };
}

/**
 * Exact Bo5 Backward Dynamic Programming V(w_B, w_R) combining
 * converged GRID team rating, Shannon entropy pool health, and Hall's Theorem bottleneck margin.
 */
export function solveBo5SeriesWinProb(
  blueWins,
  redWins,
  currentGameBlueWinProb,
  futurePoolB,
  futurePoolR,
  blueTeamId = null,
  redTeamId = null,
  hallB = null,
  hallR = null,
) {
  const avgHealthB = ROLES.reduce((s, r) => s + futurePoolB[r].healthScore, 0) / 5;
  const avgHealthR = ROLES.reduce((s, r) => s + futurePoolR[r].healthScore, 0) / 5;
  const teamDiff =
    blueTeamId && redTeamId
      ? (ALL_TEAM_RATINGS[blueTeamId] ?? TEAM_BY_ID[blueTeamId]?.teamRating ?? 0) -
        (ALL_TEAM_RATINGS[redTeamId] ?? TEAM_BY_ID[redTeamId]?.teamRating ?? 0)
      : 0;
  const hallEdge =
    hallB && hallR
      ? Math.max(-0.35, Math.min(0.35, (hallB.hallMargin - hallR.hallMargin) * 0.045))
      : 0;

  const pFuture = sigmoid(teamDiff + ((avgHealthB - avgHealthR) / 100) * 1.15 + hallEdge);

  const memo = new Map();
  function dp(b, r, isCurrent) {
    if (b >= 3) return 1.0;
    if (r >= 3) return 0.0;
    const key = `${b},${r},${isCurrent ? 1 : 0}`;
    if (memo.has(key)) return memo.get(key);
    const p = isCurrent ? currentGameBlueWinProb : pFuture;
    const val = p * dp(b + 1, r, false) + (1 - p) * dp(b, r + 1, false);
    memo.set(key, val);
    return val;
  }

  return {
    blueSeriesWinProb: Number(dp(blueWins, redWins, true).toFixed(4)),
    redSeriesWinProb: Number((1 - dp(blueWins, redWins, true)).toFixed(4)),
    futureGameBlueEdgeProb: Number(pFuture.toFixed(4)),
    avgPoolHealthBlue: Number(avgHealthB.toFixed(1)),
    avgPoolHealthRed: Number(avgHealthR.toFixed(1)),
    hallEdgeLogOdds: Number(hallEdge.toFixed(4)),
  };
}

function getSeriesValueForSide(state, side) {
  const evalRes = evaluateDraftState(state);
  const permLocked = new Set([...state.fearlessLocked, ...state.bluePicks, ...state.redPicks]);
  const futurePoolB = computeRolePoolHealth(state.blueTeamId, permLocked);
  const futurePoolR = computeRolePoolHealth(state.redTeamId, permLocked);
  const hallB = computeHallBottleneck(state.blueTeamId, permLocked);
  const hallR = computeHallBottleneck(state.redTeamId, permLocked);
  const dp = solveBo5SeriesWinProb(
    state.blueWins,
    state.redWins,
    evalRes.blueWinProb,
    futurePoolB,
    futurePoolR,
    state.blueTeamId,
    state.redTeamId,
    hallB,
    hallR,
  );
  return {
    seriesEV: side === "BLUE" ? dp.blueSeriesWinProb : dp.redSeriesWinProb,
    gameWP: side === "BLUE" ? evalRes.blueWinProb : evalRes.redWinProb,
  };
}

function applyActionImmutable(state, step, champId) {
  return {
    ...state,
    blueBans: step.type === "BAN" && step.side === "BLUE" ? [...state.blueBans, champId] : state.blueBans,
    redBans: step.type === "BAN" && step.side === "RED" ? [...state.redBans, champId] : state.redBans,
    bluePicks: step.type === "PICK" && step.side === "BLUE" ? [...state.bluePicks, champId] : state.bluePicks,
    redPicks: step.type === "PICK" && step.side === "RED" ? [...state.redPicks, champId] : state.redPicks,
    currentStepIndex: state.currentStepIndex + 1,
  };
}

function getLegalChampions(state, step) {
  const unavailable = new Set([
    ...state.fearlessLocked,
    ...state.blueBans,
    ...state.redBans,
    ...state.bluePicks,
    ...state.redPicks,
  ]);
  const actingPicks = step.side === "BLUE" ? state.bluePicks : state.redPicks;
  return CHAMPIONS.filter((c) => {
    if (unavailable.has(c.id)) return false;
    if (step.type === "PICK") {
      return canAssignRoles([...actingPicks, c.id]);
    }
    return true;
  });
}

/**
 * Sequence-Aware 2-Ply Series-Value Search supporting Riot 2026 First Selection.
 */
export function recommendDraftActions(state, topK = 6) {
  const sequence = buildDraftSequence(state.firstPickSide || "BLUE");
  const step = sequence[state.currentStepIndex];
  if (!step) {
    return { done: true, recommendations: [] };
  }

  const actingSide = step.side;
  const oppSide = actingSide === "BLUE" ? "RED" : "BLUE";
  const oppTeamId = oppSide === "BLUE" ? state.blueTeamId : state.redTeamId;
  const baseVal = getSeriesValueForSide(state, actingSide);
  const legal = getLegalChampions(state, step);

  if (step.type === "PICK") {
    const nextStep = sequence[state.currentStepIndex + 1];
    const onePly = legal.map((c) => {
      const s1 = applyActionImmutable(state, step, c.id);
      const val1 = getSeriesValueForSide(s1, actingSide);
      return { champ: c, s1, v1: val1.seriesEV, g1: val1.gameWP };
    });
    onePly.sort((a, b) => b.v1 - a.v1);
    const shortlist = onePly.slice(0, 12);

    const scored = shortlist.map(({ champ, s1, v1, g1 }) => {
      let v2 = v1;
      if (nextStep && nextStep.type === "PICK") {
        const nextLegal = getLegalChampions(s1, nextStep);
        // Rank opponent/ally responses by empirical theta (never raw popularity truncation)
        nextLegal.sort((a, b) => b.theta - a.theta);
        const nextScored = nextLegal.slice(0, 20).map((nc) => {
          const s2 = applyActionImmutable(s1, nextStep, nc.id);
          return getSeriesValueForSide(s2, actingSide).seriesEV;
        });
        if (nextScored.length > 0) {
          v2 = nextStep.side === actingSide ? Math.max(...nextScored) : Math.min(...nextScored);
        }
      }
      const deltaSeriesPct = (v2 - baseVal.seriesEV) * 100;
      const deltaGamePct = (g1 - baseVal.gameWP) * 100;
      const oppMastery = getTeamMastery(oppTeamId, champ.id);

      return {
        championId: champ.id,
        name: champ.name,
        roles: champ.roles,
        flex: champ.flex,
        gamesPlayed: champ.gamesPlayed,
        actionType: "PICK",
        gameDeltaWP: Number(deltaGamePct.toFixed(2)),
        seriesWinProbAfter: Number((v2 * 100).toFixed(2)),
        compositeScore: Number(deltaSeriesPct.toFixed(2)),
        rationale:
          `Bo5 EV ${(v2 * 100).toFixed(1)}% (${deltaSeriesPct >= 0 ? "+" : ""}${deltaSeriesPct.toFixed(2)}%) · Game ΔWP ${deltaGamePct >= 0 ? "+" : ""}${deltaGamePct.toFixed(1)}%` +
          (champ.flex ? ` · Flex (${champ.roles.join("/")})` : "") +
          (oppMastery >= 0.14 ? " · Fearless-denies opp comfort" : ""),
      };
    });

    scored.sort((a, b) => b.seriesWinProbAfter - a.seriesWinProbAfter);
    return { done: false, step, recommendations: scored.slice(0, topK) };
  }

  // BAN scoring (combines Bo5 EV denial + Hall's Theorem bottleneck pinch pressure)
  const oppPicks = oppSide === "BLUE" ? state.bluePicks : state.redPicks;
  const permLocked = new Set([...state.fearlessLocked, ...state.bluePicks, ...state.redPicks]);
  const oppPool = computeRolePoolHealth(oppTeamId, permLocked);
  const oppHall = computeHallBottleneck(oppTeamId, permLocked);
  const tightestSet = new Set(oppHall.tightestSubset);

  const scoredBans = legal.map((champ) => {
    const feasibleOppRoles = getFeasibleRolesForPick(oppPicks, champ.id);
    const oppCanPick = feasibleOppRoles.length > 0;
    if (!oppCanPick) {
      return {
        championId: champ.id,
        name: champ.name,
        roles: champ.roles,
        flex: champ.flex,
        gamesPlayed: champ.gamesPlayed,
        actionType: "BAN",
        scoreLabel: "Denial",
        gameDeltaWP: 0,
        seriesWinProbAfter: Number((baseVal.seriesEV * 100).toFixed(2)),
        compositeScore: 0,
        rationale: `Infeasible for opponent's remaining open roles (0 threat).`,
      };
    }

    const simOppPickState = applyActionImmutable(state, { ...step, side: oppSide, type: "PICK" }, champ.id);
    const oppIfOpen = getSeriesValueForSide(simOppPickState, oppSide);
    const oppGain = oppIfOpen.seriesEV - (1 - baseVal.seriesEV);
    const oppMastery = getTeamMastery(oppTeamId, champ.id, feasibleOppRoles);

    let pinchMult = 1.0;
    const hitsHallBottleneck = feasibleOppRoles.some((r) => tightestSet.has(r)) && oppMastery >= 0.12;
    if (hitsHallBottleneck && oppHall.hallMargin <= 2) {
      pinchMult = 1.4;
    } else {
      for (const r of feasibleOppRoles) {
        if (oppPool[r]?.status === "CLIFF") pinchMult = Math.max(pinchMult, 1.35);
        else if (oppPool[r]?.status === "PINCHED") pinchMult = Math.max(pinchMult, 1.18);
      }
    }

    const denialScore = Math.max(0, (oppGain * 100 + oppMastery * 12) * pinchMult);

    return {
      championId: champ.id,
      name: champ.name,
      roles: champ.roles,
      flex: champ.flex,
      gamesPlayed: champ.gamesPlayed,
      actionType: "BAN",
      scoreLabel: "Denial",
      gameDeltaWP: Number(((oppIfOpen.gameWP - (1 - baseVal.gameWP)) * 100).toFixed(2)),
      seriesWinProbAfter: Number((baseVal.seriesEV * 100).toFixed(2)),
      compositeScore: Number(denialScore.toFixed(2)),
      rationale: hitsHallBottleneck
        ? `Hall Bottleneck Pinch on opp {${oppHall.tightestSubset.join(",")}} (δ=${oppHall.hallMargin}; threat index ${denialScore.toFixed(1)}).`
        : pinchMult > 1.0
          ? `Pinch-Ban on opp thin ${champ.roles.join("/")} pool (threat index ${denialScore.toFixed(1)}).`
          : `Single-pick threat index ${denialScore.toFixed(1)} (blocks opp next-pick swing; ${champ.gamesPlayed} GRID games).`,
    };
  });

  scoredBans.sort((a, b) => b.compositeScore - a.compositeScore);
  return { done: false, step, recommendations: scoredBans.slice(0, topK) };
}

/**
 * Historically Defensible Coach Post-Mortem Counterfactual Analyzer:
 * Separates legal 1-for-1 champion swaps into:
 *   1. `comfortSwap`: champions observed in the team's prior GRID history (`priorPickCounts[id] > 0` or signature pool)
 *   2. `experimentalSwap`: highest modeled swap including unobserved champions (explicitly labeled as 0 prior games)
 */
export function computeDraftCounterfactual(state, targetSide = "RED", priorPickCounts = null) {
  const picks = targetSide === "BLUE" ? state.bluePicks : state.redPicks;
  const teamId = targetSide === "BLUE" ? state.blueTeamId : state.redTeamId;
  if (picks.length !== 5) return null;

  const baseEval = evaluateDraftState(state);
  const baseSideWP = targetSide === "BLUE" ? baseEval.blueWinProb : baseEval.redWinProb;
  const unavailable = new Set([
    ...state.fearlessLocked,
    ...state.blueBans,
    ...state.redBans,
    ...state.bluePicks,
    ...state.redPicks,
  ]);
  const pool = CHAMPIONS.filter((c) => !unavailable.has(c.id));

  let bestComfort = null;
  let bestExperimental = null;

  for (let idx = 0; idx < picks.length; idx += 1) {
    const droppedId = picks[idx];
    const remaining4 = picks.filter((_, i) => i !== idx);
    for (const cand of pool) {
      const feasibleRoles = getFeasibleRolesForPick(remaining4, cand.id);
      if (feasibleRoles.length === 0) continue;
      const altPicks = [...remaining4, cand.id];
      const altEval = evaluateDraftState({
        ...state,
        bluePicks: targetSide === "BLUE" ? altPicks : state.bluePicks,
        redPicks: targetSide === "RED" ? altPicks : state.redPicks,
      });
      const altWP = targetSide === "BLUE" ? altEval.blueWinProb : altEval.redWinProb;
      const swingPct = Number(((altWP - baseSideWP) * 100).toFixed(1));
      const priorGames = priorPickCounts ? Number(priorPickCounts[cand.id] || 0) : null;
      const hasRoleComfort =
        priorGames !== null
          ? priorGames > 0
          : getTeamMastery(teamId, cand.id, feasibleRoles) > 0;

      const entry = {
        targetSide,
        droppedId,
        droppedName: CHAMPION_BY_ID[droppedId]?.name || droppedId,
        addedId: cand.id,
        addedName: cand.name,
        addedRoles: feasibleRoles,
        priorGames,
        category: hasRoleComfort ? "COMFORT" : "EXPERIMENTAL",
        baseWP: Number((baseSideWP * 100).toFixed(1)),
        altWP: Number((altWP * 100).toFixed(1)),
        swingPct,
      };

      if (hasRoleComfort) {
        if (!bestComfort || entry.swingPct > bestComfort.swingPct) bestComfort = entry;
      } else {
        if (!bestExperimental || entry.swingPct > bestExperimental.swingPct) bestExperimental = entry;
      }
    }
  }

  const primary = bestComfort || bestExperimental;
  return primary
    ? { ...primary, comfortSwap: bestComfort, experimentalSwap: bestExperimental }
    : null;
}
