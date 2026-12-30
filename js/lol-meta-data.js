// FearlessNash Data Module — Powered directly by the Official Cloud9 x JetBrains GRID Dataset
// (1,697 real pro LoL games from stl-hackathon-2026-grid-starter, 120 champions, 10 pro teams).

import { GRID_EMPIRICAL_MODEL } from "./grid-empirical-model.js";

export const ROLES = ["TOP", "JGL", "MID", "ADC", "SUP"];
export const GRID_META = {
  source: GRID_EMPIRICAL_MODEL.source,
  ddragonVersion: GRID_EMPIRICAL_MODEL.ddragonVersion,
  totalProGames: GRID_EMPIRICAL_MODEL.totalProGames,
  trainGames: GRID_EMPIRICAL_MODEL.trainGames,
  blueSideBias: GRID_EMPIRICAL_MODEL.blueSideBias,
  optimizerDiagnostics: GRID_EMPIRICAL_MODEL.optimizerDiagnostics,
  heldOutCalibration: GRID_EMPIRICAL_MODEL.heldOutCalibration,
};
export const HISTORICAL_CLOUD9_BO5 = GRID_EMPIRICAL_MODEL.historicalCloud9Bo5;
export const CLOUD9_SCOUTING_BRIEF = GRID_EMPIRICAL_MODEL.cloud9ScoutingBrief || null;
export const ALL_TEAM_RATINGS = GRID_EMPIRICAL_MODEL.allTeamRatings || {};
export const HOLDOUT_PARITY_FIXTURE = GRID_EMPIRICAL_MODEL.holdoutParityFixture || [];

/**
 * Generate the official 20-step Pro Tournament Draft sequence supporting
 * Riot's 2026 First Selection rule (either BLUE or RED can hold First Pick priority).
 */
export function buildDraftSequence(firstPickSide = "BLUE") {
  const A = firstPickSide === "RED" ? "RED" : "BLUE";
  const B = A === "BLUE" ? "RED" : "BLUE";
  return [
    { step: 1, side: A, type: "BAN", phase: "Ban Phase 1" },
    { step: 2, side: B, type: "BAN", phase: "Ban Phase 1" },
    { step: 3, side: A, type: "BAN", phase: "Ban Phase 1" },
    { step: 4, side: B, type: "BAN", phase: "Ban Phase 1" },
    { step: 5, side: A, type: "BAN", phase: "Ban Phase 1" },
    { step: 6, side: B, type: "BAN", phase: "Ban Phase 1" },
    { step: 7, side: A, type: "PICK", phase: "Pick Phase 1" },
    { step: 8, side: B, type: "PICK", phase: "Pick Phase 1" },
    { step: 9, side: B, type: "PICK", phase: "Pick Phase 1" },
    { step: 10, side: A, type: "PICK", phase: "Pick Phase 1" },
    { step: 11, side: A, type: "PICK", phase: "Pick Phase 1" },
    { step: 12, side: B, type: "PICK", phase: "Pick Phase 1" },
    { step: 13, side: B, type: "BAN", phase: "Ban Phase 2" },
    { step: 14, side: A, type: "BAN", phase: "Ban Phase 2" },
    { step: 15, side: B, type: "BAN", phase: "Ban Phase 2" },
    { step: 16, side: A, type: "BAN", phase: "Ban Phase 2" },
    { step: 17, side: B, type: "PICK", phase: "Pick Phase 2" },
    { step: 18, side: A, type: "PICK", phase: "Pick Phase 2" },
    { step: 19, side: A, type: "PICK", phase: "Pick Phase 2" },
    { step: 20, side: B, type: "PICK", phase: "Pick Phase 2" },
  ];
}

export const DRAFT_SEQUENCE = buildDraftSequence("BLUE");

export function getChampionIconUrl(champ) {
  if (!champ?.ddKey) return "";
  return `https://ddragon.leagueoflegends.com/cdn/${GRID_EMPIRICAL_MODEL.ddragonVersion}/img/champion/${champ.ddKey}.png`;
}

export const CHAMPIONS = GRID_EMPIRICAL_MODEL.champions;
export const CHAMPION_BY_ID = Object.fromEntries(CHAMPIONS.map((c) => [c.id, c]));
export const SYNERGY_PAIRS = GRID_EMPIRICAL_MODEL.synergies;
export const COUNTER_PAIRS = GRID_EMPIRICAL_MODEL.counters;
export const PRO_TEAMS = GRID_EMPIRICAL_MODEL.teams;
export const TEAM_BY_ID = Object.fromEntries(PRO_TEAMS.map((t) => [t.id, t]));
