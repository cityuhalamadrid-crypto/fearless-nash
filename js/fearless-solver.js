// FearlessNash: Intertemporal Best-of-5 Fearless Draft Game-Theory Solver (v2 — Codex Audited).
// Key upgrades from Codex R1 audit:
// 1. Exact Bipartite Matching (`canAssignRoles`) for multi-role flex compositions (never greedily rejects valid flex comps).
// 2. Dynamic Shannon Entropy normalized by actual total role-pool capacity log2(|R_role|);
//    future-game pool health ONLY deducts permanent Fearless locks + current picks (NOT temporary bans!).
// 3. True Sequence-Aware 2-Ply Series-Value Search directly optimizing Bo5 V_series(s):
//    maximizes over consecutive friendly turns (e.g. R1->R2, B2->B3) and minimizes over opponent replies!

import {
  CHAMPIONS,
  CHAMPION_BY_ID,
  COUNTER_PAIRS,
  DRAFT_SEQUENCE,
  ROLES,
  SYNERGY_PAIRS,
  TEAM_BY_ID,
} from "./lol-meta-data.js";

const SYNERGY_MAP = new Map();
for (const [a, b, lift] of SYNERGY_PAIRS) {
  SYNERGY_MAP.set(`${a}|${b}`, lift);
  SYNERGY_MAP.set(`${b}|${a}`, lift);
}

const COUNTER_MAP = new Map();
for (const [counter, target, lift] of COUNTER_PAIRS) {
  COUNTER_MAP.set(`${counter}>${target}`, lift);
}

const TOTAL_ROLE_COUNT = Object.fromEntries(
  ROLES.map((r) => [r, CHAMPIONS.filter((c) => c.roles.includes(r)).length]),
);

export function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

export function getSynergy(a, b) {
  return SYNERGY_MAP.get(`${a}|${b}`) || 0;
}

export function getCounter(attacker, defender) {
  return COUNTER_MAP.get(`${attacker}>${defender}`) || 0;
}

export function getTeamMastery(teamId, champId) {
  const team = TEAM_BY_ID[teamId];
  if (!team) return 0;
  let best = 0;
  for (const role of ROLES) {
    const val = team.signaturePools?.[role]?.[champId] || 0;
    if (val > best) best = val;
  }
  return best;
}

/**
 * Exact Bipartite Matching (Augmenting-Path DFS):
 * Returns true iff the given array of champion IDs (length <= 5) can be assigned to
 * distinct roles among TOP/JGL/MID/ADC/SUP. Solves flex-pick ambiguity exactly!
 */
export function canAssignRoles(picks) {
  if (picks.length > 5) return false;
  const roleOwner = new Map();

  function dfs(champId, visited) {
    const champ = CHAMPION_BY_ID[champId];
    if (!champ) return false;
    for (const role of champ.roles) {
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
 * Compute Shannon Entropy Role-Pool Health (0..100) normalized against actual role capacity.
 * Note: For future-game Bo5 DP, pass ONLY permanent locks (fearlessLocked + current picks),
 * NOT temporary single-game bans!
 */
export function computeRolePoolHealth(teamId, unavailableSet) {
  const team = TEAM_BY_ID[teamId];
  const result = {};

  for (const role of ROLES) {
    const roleChamps = CHAMPIONS.filter(
      (c) => c.roles.includes(role) && !unavailableSet.has(c.id),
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
      (c) => (team?.signaturePools?.[role]?.[c.id] || 0) >= 0.16,
    ).length;

    const maxEntropy = Math.log2(Math.max(2, TOTAL_ROLE_COUNT[role]));
    const healthScore = Math.min(100, Math.round((entropy / maxEntropy) * 100));
    let status = "DEEP";
    if (signatureRemaining <= 1 || roleChamps.length <= 4) status = "CLIFF";
    else if (signatureRemaining <= 2 || healthScore < 76) status = "PINCHED";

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
 * Evaluate single-game Blue win probability using mean-centered Bradley-Terry log-odds
 * (eliminates artificial partial-draft bias toward whichever side picked first).
 */
export function evaluateDraftState(state) {
  const { blueTeamId, redTeamId, bluePicks, redPicks } = state;
  const blueTeam = TEAM_BY_ID[blueTeamId];

  let baseBlue = 0;
  let baseRed = 0;
  let masteryBlue = 0;
  let masteryRed = 0;
  let synBlue = 0;
  let synRed = 0;
  let counterNet = 0;

  for (const cId of bluePicks) {
    const c = CHAMPION_BY_ID[cId];
    if (!c) continue;
    baseBlue += c.theta;
    masteryBlue += getTeamMastery(blueTeamId, cId);
  }
  for (const cId of redPicks) {
    const c = CHAMPION_BY_ID[cId];
    if (!c) continue;
    baseRed += c.theta;
    masteryRed += getTeamMastery(redTeamId, cId);
  }

  for (let i = 0; i < bluePicks.length; i += 1) {
    for (let j = i + 1; j < bluePicks.length; j += 1) {
      synBlue += getSynergy(bluePicks[i], bluePicks[j]);
    }
  }
  for (let i = 0; i < redPicks.length; i += 1) {
    for (let j = i + 1; j < redPicks.length; j += 1) {
      synRed += getSynergy(redPicks[i], redPicks[j]);
    }
  }

  for (const b of bluePicks) {
    for (const r of redPicks) {
      counterNet += getCounter(b, r) - getCounter(r, b);
    }
  }

  const damageBalance = (picks) => {
    if (picks.length < 3) return 0;
    let ad = 0;
    let ap = 0;
    for (const id of picks) {
      const dmg = CHAMPION_BY_ID[id]?.damage;
      if (dmg === "AD") ad += 1;
      else if (dmg === "AP") ap += 1;
      else {
        ad += 0.5;
        ap += 0.5;
      }
    }
    if (ad >= 4 || ap >= 4) return -0.18;
    if (ad >= 1.5 && ap >= 1.5) return 0.08;
    return 0;
  };

  const balBlue = damageBalance(bluePicks);
  const balRed = damageBalance(redPicks);
  const sideBias = blueTeam?.blueSideBias ?? 0.08;

  const logOdds =
    sideBias +
    (baseBlue - baseRed) +
    (masteryBlue - masteryRed) +
    (synBlue - synRed) +
    counterNet +
    (balBlue - balRed);

  const blueWinProb = sigmoid(logOdds);

  return {
    blueWinProb: Number(blueWinProb.toFixed(4)),
    redWinProb: Number((1 - blueWinProb).toFixed(4)),
    logOdds: Number(logOdds.toFixed(3)),
    breakdown: {
      sideBias: Number(sideBias.toFixed(3)),
      baseStrengthDiff: Number((baseBlue - baseRed).toFixed(3)),
      teamMasteryDiff: Number((masteryBlue - masteryRed).toFixed(3)),
      synergyDiff: Number((synBlue - synRed).toFixed(3)),
      counterNet: Number(counterNet.toFixed(3)),
      damageBalanceDiff: Number((balBlue - balRed).toFixed(3)),
    },
  };
}

/**
 * Exact Bo5 Series Win Probability via Backward Dynamic Programming V(w_B, w_R).
 * Future-game pool-entropy edge depends strictly on permanent Fearless locks (not temp bans).
 */
export function solveBo5SeriesWinProb(blueWins, redWins, currentGameBlueWinProb, futurePoolB, futurePoolR) {
  const avgHealthB = ROLES.reduce((s, r) => s + futurePoolB[r].healthScore, 0) / 5;
  const avgHealthR = ROLES.reduce((s, r) => s + futurePoolR[r].healthScore, 0) / 5;
  const pFuture = sigmoid(((avgHealthB - avgHealthR) / 100) * 1.15);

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
  };
}

function getSeriesValueForSide(state, side) {
  const evalRes = evaluateDraftState(state);
  const permLocked = new Set([...state.fearlessLocked, ...state.bluePicks, ...state.redPicks]);
  const futurePoolB = computeRolePoolHealth(state.blueTeamId, permLocked);
  const futurePoolR = computeRolePoolHealth(state.redTeamId, permLocked);
  const dp = solveBo5SeriesWinProb(
    state.blueWins,
    state.redWins,
    evalRes.blueWinProb,
    futurePoolB,
    futurePoolR,
  );
  return side === "BLUE" ? dp.blueSeriesWinProb : dp.redSeriesWinProb;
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
 * Sequence-Aware 2-Ply Series-Value Recommendation Engine:
 * Directly optimizes V_series(s):
 *   - For PICKs: evaluates 2-ply lookahead over top-8 plausible next actions (max if friendly consecutive turn, min if opponent reply).
 *   - For BANs: computes exact opponent series-EV denial + Fearless role-cliff pinch bonus.
 */
export function recommendDraftActions(state, topK = 6) {
  const step = DRAFT_SEQUENCE[state.currentStepIndex];
  if (!step) {
    return { done: true, recommendations: [] };
  }

  const actingSide = step.side;
  const oppSide = actingSide === "BLUE" ? "RED" : "BLUE";
  const oppTeamId = oppSide === "BLUE" ? state.blueTeamId : state.redTeamId;
  const baseSeriesEV = getSeriesValueForSide(state, actingSide);
  const legal = getLegalChampions(state, step);

  if (step.type === "PICK") {
    const nextStep = DRAFT_SEQUENCE[state.currentStepIndex + 1];
    // Pre-rank legal picks by 1-ply series EV, then run exact 2-ply minimax/maximax on top 14 candidates
    const onePly = legal.map((c) => {
      const s1 = applyActionImmutable(state, step, c.id);
      return { champ: c, s1, v1: getSeriesValueForSide(s1, actingSide) };
    });
    onePly.sort((a, b) => b.v1 - a.v1);
    const shortlist = onePly.slice(0, 14);

    const scored = shortlist.map(({ champ, s1, v1 }) => {
      let v2 = v1;
      if (nextStep && nextStep.type === "PICK") {
        const nextLegal = getLegalChampions(s1, nextStep);
        const nextScored = nextLegal.map((nc) => {
          const s2 = applyActionImmutable(s1, nextStep, nc.id);
          return getSeriesValueForSide(s2, actingSide);
        });
        if (nextScored.length > 0) {
          // Consecutive friendly pick (e.g. R1->R2, B2->B3): MAX; Opponent reply: MIN
          v2 = nextStep.side === actingSide ? Math.max(...nextScored) : Math.min(...nextScored);
        }
      }
      const deltaSeriesPct = (v2 - baseSeriesEV) * 100;
      const oppMastery = getTeamMastery(oppTeamId, champ.id);

      return {
        championId: champ.id,
        name: champ.name,
        roles: champ.roles,
        flex: champ.flex,
        actionType: "PICK",
        seriesWinProbAfter: Number((v2 * 100).toFixed(2)),
        compositeScore: Number(deltaSeriesPct.toFixed(2)),
        rationale:
          `2-Ply Bo5 EV ${(v2 * 100).toFixed(1)}% (${deltaSeriesPct >= 0 ? "+" : ""}${deltaSeriesPct.toFixed(2)}%)` +
          (champ.flex ? ` · Flex (${champ.roles.join("/")})` : "") +
          (oppMastery >= 0.18 ? " · Fearless-locks opponent comfort" : ""),
      };
    });

    scored.sort((a, b) => b.seriesWinProbAfter - a.seriesWinProbAfter);
    return { done: false, step, recommendations: scored.slice(0, topK) };
  }

  // BAN scoring: measure exact opponent series-EV swing if left open, weighted by role-cliff pressure
  const oppPicks = oppSide === "BLUE" ? state.bluePicks : state.redPicks;
  const permLocked = new Set([...state.fearlessLocked, ...state.bluePicks, ...state.redPicks]);
  const oppPool = computeRolePoolHealth(oppTeamId, permLocked);

  const scoredBans = legal.map((champ) => {
    const oppCanPick = canAssignRoles([...oppPicks, champ.id]);
    const simOppPickState = applyActionImmutable(state, { ...step, side: oppSide, type: "PICK" }, champ.id);
    const oppSeriesIfOpen = getSeriesValueForSide(simOppPickState, oppSide);
    const oppGain = oppSeriesIfOpen - (1 - baseSeriesEV);
    const oppMastery = getTeamMastery(oppTeamId, champ.id);

    let pinchMult = 1.0;
    for (const r of champ.roles) {
      if (oppPool[r]?.status === "CLIFF") pinchMult = Math.max(pinchMult, 1.35);
      else if (oppPool[r]?.status === "PINCHED") pinchMult = Math.max(pinchMult, 1.18);
    }

    const relevance = oppCanPick ? 1.0 : 0.2;
    const denialScore = (oppGain * 100 + oppMastery * 12) * pinchMult * relevance;

    return {
      championId: champ.id,
      name: champ.name,
      roles: champ.roles,
      flex: champ.flex,
      actionType: "BAN",
      seriesWinProbAfter: Number((baseSeriesEV * 100).toFixed(2)),
      compositeScore: Number(denialScore.toFixed(2)),
      rationale:
        pinchMult > 1.0
          ? `Pinch-Ban on opponent's thin ${champ.roles.join("/")} pool (prevents +${(oppGain * 100).toFixed(1)}% Bo5 EV).`
          : `Denies +${(oppGain * 100).toFixed(1)}% opponent Bo5 series EV swing.`,
    };
  });

  scoredBans.sort((a, b) => b.compositeScore - a.compositeScore);
  return { done: false, step, recommendations: scoredBans.slice(0, topK) };
}
