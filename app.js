// FearlessNash v4 Championship Broadcast UI Controller.
// Powered by 120 GRID-empirical champions (SciPy L-BFGS-B converged MLE),
// Hall's Marriage Theorem 31-Subset Bottleneck Radar, Real Cloud9 Bo5 Replay,
// Riot 2026 First Selection (clean mid-draft reset), Undo stack, and Counterfactual comparison.

import {
  buildDraftSequence,
  CHAMPIONS,
  CHAMPION_BY_ID,
  CLOUD9_SCOUTING_BRIEF,
  getChampionIconUrl,
  GRID_META,
  HISTORICAL_CLOUD9_BO5,
  PRO_TEAMS,
  ROLES,
  TEAM_BY_ID,
} from "./js/lol-meta-data.js";
import {
  canAssignRoles,
  computeDraftCounterfactual,
  computeHallBottleneck,
  computeRolePoolHealth,
  evaluateDraftState,
  recommendDraftActions,
  solveBo5SeriesWinProb,
} from "./js/fearless-solver.js";

function escapeHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function champImg(champ, cls = "champ-ico") {
  const url = getChampionIconUrl(champ);
  if (!url) return "";
  return `<img class="${cls}" src="${url}" alt="${escapeHtml(champ.name)}" loading="lazy" onerror="this.style.display='none'" />`;
}

class FearlessWarRoom {
  constructor() {
    this.roleFilter = "ALL";
    this.searchQuery = "";
    this.historyStack = [];
    this.replayCursor = -1;
    this.replayNote = "";
    const defaultBlue = PRO_TEAMS[0]?.id || "grid_47351";
    const defaultRed = PRO_TEAMS[1]?.id || "grid_47494";
    this.resetSeries(defaultBlue, defaultRed, "BLUE");
  }

  resetSeries(
    blueTeamId = this.state?.blueTeamId || PRO_TEAMS[0]?.id,
    redTeamId = this.state?.redTeamId || PRO_TEAMS[1]?.id,
    firstPickSide = this.state?.firstPickSide || "BLUE",
  ) {
    this.historyStack = [];
    this.replayCursor = -1;
    this.replayNote = "";
    this.state = {
      blueTeamId,
      redTeamId,
      firstPickSide,
      gameNumber: 1,
      blueWins: 0,
      redWins: 0,
      fearlessLocked: [],
      blueBans: [],
      redBans: [],
      bluePicks: [],
      redPicks: [],
      currentStepIndex: 0,
      seriesWinner: null,
    };
    this.render();
  }

  /**
   * Switch Riot 2026 First Selection cleanly: resets the current game draft
   * while preserving Bo5 score and cumulative Fearless locks (zero deadlock).
   */
  setFirstPickSide(side) {
    const nextSide = side === "RED" ? "RED" : "BLUE";
    if (this.state.firstPickSide === nextSide) return false;
    this.pushHistory();
    this.replayNote = "";
    this.state.firstPickSide = nextSide;
    if (this.state.currentStepIndex > 0) {
      this.state.blueBans = [];
      this.state.redBans = [];
      this.state.bluePicks = [];
      this.state.redPicks = [];
      this.state.currentStepIndex = 0;
    }
    this.render();
    return true;
  }

  pushHistory() {
    this.historyStack.push(structuredClone(this.state));
    if (this.historyStack.length > 250) this.historyStack.shift();
  }

  undoLastStep() {
    if (this.historyStack.length === 0) return false;
    this.replayNote = "";
    this.state = this.historyStack.pop();
    this.render();
    return true;
  }

  applyChampion(champId) {
    if (this.state.seriesWinner) return false;
    if (!CHAMPION_BY_ID[champId]) return false;
    const sequence = buildDraftSequence(this.state.firstPickSide);
    const step = sequence[this.state.currentStepIndex];
    if (!step) return false;

    const unavailable = new Set([
      ...this.state.fearlessLocked,
      ...this.state.blueBans,
      ...this.state.redBans,
      ...this.state.bluePicks,
      ...this.state.redPicks,
    ]);
    if (unavailable.has(champId)) return false;

    if (step.type === "PICK") {
      const picks = step.side === "BLUE" ? this.state.bluePicks : this.state.redPicks;
      if (!canAssignRoles([...picks, champId])) return false;
    }

    this.pushHistory();
    this.replayNote = "";
    if (step.type === "BAN") {
      if (step.side === "BLUE") this.state.blueBans.push(champId);
      else this.state.redBans.push(champId);
    } else {
      if (step.side === "BLUE") this.state.bluePicks.push(champId);
      else this.state.redPicks.push(champId);
    }
    this.state.currentStepIndex += 1;
    this.render();
    return true;
  }

  runOptimalStep() {
    const rec = recommendDraftActions(this.state, 1);
    if (rec.done || rec.recommendations.length === 0) return false;
    return this.applyChampion(rec.recommendations[0].championId);
  }

  autoCompleteDraft() {
    while (this.state.currentStepIndex < 20 && !this.state.seriesWinner) {
      if (!this.runOptimalStep()) break;
    }
  }

  recordGameWinner(side) {
    if (this.state.seriesWinner) return;
    if (this.state.currentStepIndex < 20) return;
    this.pushHistory();
    this.replayNote = "";

    if (side === "BLUE") this.state.blueWins += 1;
    else this.state.redWins += 1;

    const nextLocked = new Set([
      ...this.state.fearlessLocked,
      ...this.state.bluePicks,
      ...this.state.redPicks,
    ]);
    this.state.fearlessLocked = [...nextLocked];

    if (this.state.blueWins >= 3) {
      this.state.seriesWinner = TEAM_BY_ID[this.state.blueTeamId]?.name || "Blue";
    } else if (this.state.redWins >= 3) {
      this.state.seriesWinner = TEAM_BY_ID[this.state.redTeamId]?.name || "Red";
    } else {
      this.state.gameNumber += 1;
      this.state.blueBans = [];
      this.state.redBans = [];
      this.state.bluePicks = [];
      this.state.redPicks = [];
      this.state.currentStepIndex = 0;
    }
    this.render();
  }

  loadGame4CliffPreset() {
    this.historyStack = [];
    this.replayCursor = -1;
    this.replayNote = "";
    const blueTeam = PRO_TEAMS[0];
    const redTeam = PRO_TEAMS[1];
    // Construct a realistic Game 4 Fearless lock pool (30 champs) that depletes
    // both teams' primary JGL/SUP signature pools so genuine CLIFF alerts trigger
    const lockedSet = new Set();
    for (const role of ["JGL", "SUP", "ADC"]) {
      for (const team of [blueTeam, redTeam]) {
        const sigs = Object.keys(team.signaturePools?.[role] || {});
        for (const id of sigs) {
          if (lockedSet.size < 24) lockedSet.add(id);
        }
      }
    }
    for (const c of CHAMPIONS) {
      if (lockedSet.size >= 30) break;
      lockedSet.add(c.id);
    }
    const locked30 = [...lockedSet];
    this.state = {
      blueTeamId: PRO_TEAMS[0].id,
      redTeamId: PRO_TEAMS[1].id,
      firstPickSide: this.state.firstPickSide || "BLUE",
      gameNumber: 4,
      blueWins: 2,
      redWins: 1,
      fearlessLocked: locked30,
      blueBans: [],
      redBans: [],
      bluePicks: [],
      redPicks: [],
      currentStepIndex: 0,
      seriesWinner: null,
    };
    this.syncSelectors();
    this.render();
  }

  /**
   * Step through the real historical 5-game Cloud9 Kia GRID Bo5 series (Series #2796218).
   */
  loadHistoricalCloud9Game(gameIndex = null) {
    const bo5 = HISTORICAL_CLOUD9_BO5;
    if (!bo5 || !bo5.games?.length) return false;

    const idx =
      gameIndex === null
        ? (this.replayCursor + 1) % bo5.games.length
        : Math.max(0, Math.min(bo5.games.length - 1, gameIndex));
    this.replayCursor = idx;

    const game = bo5.games[idx];
    const priorLocked = new Set();
    let blueWins = 0;
    let redWins = 0;
    for (let i = 0; i < idx; i += 1) {
      const prev = bo5.games[i];
      for (const c of prev.bluePicks) priorLocked.add(c);
      for (const c of prev.redPicks) priorLocked.add(c);
      const winnerTeamId = prev.winnerSide === "BLUE" ? prev.blueTeamId : prev.redTeamId;
      if (winnerTeamId === game.blueTeamId) blueWins += 1;
      else if (winnerTeamId === game.redTeamId) redWins += 1;
    }

    this.pushHistory();
    this.state = {
      blueTeamId: TEAM_BY_ID[game.blueTeamId] ? game.blueTeamId : PRO_TEAMS[0].id,
      redTeamId: TEAM_BY_ID[game.redTeamId] ? game.redTeamId : PRO_TEAMS[1].id,
      firstPickSide: "BLUE",
      gameNumber: game.gameNumber,
      blueWins,
      redWins,
      fearlessLocked: [...priorLocked],
      blueBans: [],
      redBans: [],
      bluePicks: game.bluePicks.filter((id) => Boolean(CHAMPION_BY_ID[id])).slice(0, 5),
      redPicks: game.redPicks.filter((id) => Boolean(CHAMPION_BY_ID[id])).slice(0, 5),
      currentStepIndex: 20,
      seriesWinner: null,
    };

    const actualWinner = game.winnerSide === "BLUE" ? game.blueTeamName : game.redTeamName;
    this.replayNote = `Real GRID Bo5 Replay · Series #${bo5.seriesId} (${bo5.date}, Patch ${bo5.patch}) · Game ${game.gameNumber}/5 · Actual Winner: ${actualWinner} (${game.winnerSide}). Click "Replay C9 Bo5" again for next game.`;
    this.syncSelectors();
    this.render();
    return true;
  }

  syncSelectors() {
    if (typeof document === "undefined") return;
    const blueSel = document.getElementById("select-blue-team");
    const redSel = document.getElementById("select-red-team");
    const fpSel = document.getElementById("select-first-pick");
    if (blueSel) blueSel.value = this.state.blueTeamId;
    if (redSel) redSel.value = this.state.redTeamId;
    if (fpSel) fpSel.value = this.state.firstPickSide;
  }

  runTestBanVarusScenario() {
    const fly = PRO_TEAMS.find((t) => t.name.toLowerCase().includes("flyquest")) || PRO_TEAMS[1];
    const c9 = PRO_TEAMS.find((t) => t.name.toLowerCase().includes("cloud9")) || PRO_TEAMS[0];
    this.resetSeries(fly.id, c9.id, "BLUE");
    this.syncSelectors();
    // Step 1: FlyQuest (Blue) takes its top legal ban EXCLUDING Varus (leaving Varus open as they historically did)
    const step1Recs = recommendDraftActions(this.state, 6).recommendations;
    const flyBan = step1Recs.find((r) => r.championId !== "varus")?.championId;
    if (flyBan) this.applyChampion(flyBan);
    // Step 2: Cloud9 Kia (Red) specifically bans Varus
    return this.applyChampion("varus");
  }

  buildCoachBriefMarkdown() {
    const blueTeam = TEAM_BY_ID[this.state.blueTeamId];
    const redTeam = TEAM_BY_ID[this.state.redTeamId];
    const permLocked = new Set([...this.state.fearlessLocked, ...this.state.bluePicks, ...this.state.redPicks]);
    const evalRes = evaluateDraftState(this.state);
    const hallB = computeHallBottleneck(this.state.blueTeamId, permLocked);
    const hallR = computeHallBottleneck(this.state.redTeamId, permLocked);

    const involvesFlyQuest =
      (blueTeam?.name || "").toLowerCase().includes("flyquest") ||
      (redTeam?.name || "").toLowerCase().includes("flyquest");
    const involvesCloud9 =
      (blueTeam?.name || "").toLowerCase().includes("cloud9") ||
      (redTeam?.name || "").toLowerCase().includes("cloud9");

    let scoutingSection;
    if (involvesFlyQuest && involvesCloud9 && CLOUD9_SCOUTING_BRIEF?.topGame1Threats) {
      const threats = CLOUD9_SCOUTING_BRIEF.topGame1Threats
        .map((t) => `- **${CHAMPION_BY_ID[t.champId]?.name || t.champId}**: ${t.picks}/${t.total} Game 1s (${Math.round((t.picks / Math.max(1, t.total)) * 100)}%)`)
        .join("\n");
      scoutingSection = [
        `## 1. Pre-Series FlyQuest Game 1 Tendencies (Cutoff ${CLOUD9_SCOUTING_BRIEF.cutoffDate})`,
        threats,
      ].join("\n");
    } else {
      const formatTopSigs = (team) =>
        ROLES.map((r) => {
          const topIds = Object.entries(team?.signaturePools?.[r] || {})
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([id]) => CHAMPION_BY_ID[id]?.name || id);
          return `  - **${r}**: ${topIds.join(", ") || "None"}`;
        }).join("\n");
      scoutingSection = [
        `## 1. Active Matchup GRID Signature Comfort Pools`,
        `- **${blueTeam?.name || "Blue"}** (${blueTeam?.gamesPlayed || 0} GRID games):`,
        formatTopSigs(blueTeam),
        `- **${redTeam?.name || "Red"}** (${redTeam?.gamesPlayed || 0} GRID games):`,
        formatTopSigs(redTeam),
      ].join("\n");
    }

    return [
      `# FearlessNash Coach Preparation Brief`,
      ``,
      `- **Matchup**: ${blueTeam?.name || "Blue"} (Blue) vs. ${redTeam?.name || "Red"} (Red) · Game ${this.state.gameNumber} (Bo5 ${this.state.blueWins}-${this.state.redWins})`,
      `- **Modeled Current Game WP**: Blue ${(evalRes.blueWinProb * 100).toFixed(1)}% vs. Red ${(evalRes.redWinProb * 100).toFixed(1)}% (Converged GRID SciPy L-BFGS-B MLE, 1,697 games)`,
      `- **Cumulative Fearless Locked Pool**: ${this.state.fearlessLocked.length} champions`,
      ``,
      scoutingSection,
      ``,
      `## 2. Hall's Marriage Theorem 31-Subset Pool Bottlenecks`,
      `- **${blueTeam?.name || "Blue"} (${hallB.status})**: ${hallB.summary}`,
      `- **${redTeam?.name || "Red"} (${hallR.status})**: ${hallR.summary}`,
      ``,
      `## 3. Current Draft State`,
      `- **Blue Picks**: ${this.state.bluePicks.map((id) => CHAMPION_BY_ID[id]?.name || id).join(", ") || "None"}`,
      `- **Red Picks**: ${this.state.redPicks.map((id) => CHAMPION_BY_ID[id]?.name || id).join(", ") || "None"}`,
      `- **Blue Bans**: ${this.state.blueBans.map((id) => CHAMPION_BY_ID[id]?.name || id).join(", ") || "None"}`,
      `- **Red Bans**: ${this.state.redBans.map((id) => CHAMPION_BY_ID[id]?.name || id).join(", ") || "None"}`,
      ``,
      `_Generated by FearlessNash v11 (MIT) · Cloud9 × JetBrains Sky's The Limit 2026_`,
    ].join("\n");
  }

  exportCoachBriefMarkdown() {
    const md = this.buildCoachBriefMarkdown();
    if (typeof document === "undefined" || typeof Blob === "undefined") return md;
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fearlessnash-coach-brief-g${this.state.gameNumber}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return md;
  }

  mount() {
    if (typeof document === "undefined") return;
    const blueSel = document.getElementById("select-blue-team");
    const redSel = document.getElementById("select-red-team");
    const fpSel = document.getElementById("select-first-pick");
    const opts = PRO_TEAMS.map((t) => `<option value="${t.id}">${escapeHtml(t.name)} (${t.gamesPlayed}g)</option>`).join("");
    if (blueSel) {
      blueSel.innerHTML = opts;
      blueSel.value = this.state.blueTeamId;
      blueSel.addEventListener("change", () => this.resetSeries(blueSel.value, redSel.value, fpSel?.value || "BLUE"));
    }
    if (redSel) {
      redSel.innerHTML = opts;
      redSel.value = this.state.redTeamId;
      redSel.addEventListener("change", () => this.resetSeries(blueSel.value, redSel.value, fpSel?.value || "BLUE"));
    }
    if (fpSel) {
      fpSel.value = this.state.firstPickSide;
      fpSel.addEventListener("change", () => this.setFirstPickSide(fpSel.value));
    }

    document.getElementById("btn-auto-step")?.addEventListener("click", () => this.runOptimalStep());
    document.getElementById("btn-auto-game")?.addEventListener("click", () => this.autoCompleteDraft());
    document.getElementById("btn-undo")?.addEventListener("click", () => this.undoLastStep());
    document.getElementById("btn-game4-cliff")?.addEventListener("click", () => this.loadGame4CliffPreset());
    document.getElementById("btn-replay-c9")?.addEventListener("click", () => this.loadHistoricalCloud9Game());
    document.getElementById("btn-hero-replay")?.addEventListener("click", () => this.loadHistoricalCloud9Game());
    document.getElementById("btn-export-brief")?.addEventListener("click", () => this.exportCoachBriefMarkdown());
    document.getElementById("btn-test-ban-varus")?.addEventListener("click", () => this.runTestBanVarusScenario());
    document.getElementById("btn-reset-series")?.addEventListener("click", () => this.resetSeries());
    document.getElementById("btn-blue-won")?.addEventListener("click", () => this.recordGameWinner("BLUE"));
    document.getElementById("btn-red-won")?.addEventListener("click", () => this.recordGameWinner("RED"));

    document.getElementById("role-filter")?.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-role]");
      if (!btn) return;
      this.roleFilter = btn.dataset.role;
      document.querySelectorAll("#role-filter button").forEach((b) => b.classList.toggle("active", b === btn));
      this.render();
    });

    document.getElementById("champ-search")?.addEventListener("input", (e) => {
      this.searchQuery = String(e.target.value || "").trim().toLowerCase();
      this.render();
    });

    // Populate live calibration banner from GRID_META
    const cal = GRID_META.heldOutCalibration;
    const opt = GRID_META.optimizerDiagnostics;
    const setText = (id, t) => {
      const el = document.getElementById(id);
      if (el) el.textContent = t;
    };
    setText("cal-games", `${GRID_META.totalProGames.toLocaleString()} GRID Games (${cal.testGames} Held-Out)`);
    setText("cal-brier", `${cal.brierScore} vs ${cal.baselineBrier}`);
    setText("cal-logloss", `${cal.logLoss} vs ${cal.baselineLogLoss}`);
    setText("cal-acc", `${(cal.accuracy * 100).toFixed(1)}%`);
    setText("cal-opt", `${opt.optimizer} · ${opt.iterations} iters · |∇|=${opt.maxAbsGrad}`);

    const scoutEl = document.getElementById("scout-threats");
    if (scoutEl && CLOUD9_SCOUTING_BRIEF?.topGame1Threats) {
      scoutEl.innerHTML = CLOUD9_SCOUTING_BRIEF.topGame1Threats
        .map((t) => {
          const nm = CHAMPION_BY_ID[t.champId]?.name || t.champId;
          return `<span class="threat-pill"><strong>${escapeHtml(nm)}</strong>: ${t.picks}/${t.total} Game 1s (${Math.round((t.picks / Math.max(1, t.total)) * 100)}%)</span>`;
        })
        .join("");
    }

    const ablEl = document.getElementById("ablation-strip");
    if (ablEl && cal.ablationTable) {
      ablEl.innerHTML = cal.ablationTable
        .map(
          (row) =>
            `<span class="ablation-chip"><strong>${escapeHtml(row.model)}</strong>: Brier ${row.brier} · LogLoss ${row.logLoss} · Acc ${(row.accuracy * 100).toFixed(1)}%</span>`,
        )
        .join("");
    }

    const relEl = document.getElementById("reliability-bins");
    if (relEl && cal.reliabilityBins) {
      relEl.innerHTML = cal.reliabilityBins
        .map(
          (b) =>
            `<span class="rel-chip">${escapeHtml(b.bin)} (n=${b.count}): pred ${(b.meanPred * 100).toFixed(0)}% → emp ${(b.empiricalWinRate * 100).toFixed(0)}%</span>`,
        )
        .join("");
    }

    this.render();
  }

  render() {
    if (typeof document === "undefined") return;
    const byId = (id) => document.getElementById(id);
    const blueTeam = TEAM_BY_ID[this.state.blueTeamId];
    const redTeam = TEAM_BY_ID[this.state.redTeamId];
    const sequence = buildDraftSequence(this.state.firstPickSide);

    const unavailable = new Set([
      ...this.state.fearlessLocked,
      ...this.state.blueBans,
      ...this.state.redBans,
      ...this.state.bluePicks,
      ...this.state.redPicks,
    ]);
    const permanentLocked = new Set([
      ...this.state.fearlessLocked,
      ...this.state.bluePicks,
      ...this.state.redPicks,
    ]);

    const evalRes = evaluateDraftState(this.state);
    const poolB = computeRolePoolHealth(this.state.blueTeamId, permanentLocked);
    const poolR = computeRolePoolHealth(this.state.redTeamId, permanentLocked);
    const hallB = computeHallBottleneck(this.state.blueTeamId, permanentLocked);
    const hallR = computeHallBottleneck(this.state.redTeamId, permanentLocked);
    const seriesDP = solveBo5SeriesWinProb(
      this.state.blueWins,
      this.state.redWins,
      evalRes.blueWinProb,
      poolB,
      poolR,
      this.state.blueTeamId,
      this.state.redTeamId,
      hallB,
      hallR,
    );
    const recRes = recommendDraftActions(this.state, 5);

    const bPct = (evalRes.blueWinProb * 100).toFixed(1);
    const rPct = (evalRes.redWinProb * 100).toFixed(1);
    const sbPct = (seriesDP.blueSeriesWinProb * 100).toFixed(1);
    const srPct = (seriesDP.redSeriesWinProb * 100).toFixed(1);

    byId("blue-title").textContent = `${blueTeam.name} (Blue)`;
    byId("red-title").textContent = `${redTeam.name} (Red)`;
    byId("blue-priority-tag").textContent = this.state.firstPickSide === "BLUE" ? "FIRST PICK" : "COUNTER PICK";
    byId("red-priority-tag").textContent = this.state.firstPickSide === "RED" ? "FIRST PICK (2026)" : "COUNTER PICK";
    byId("score-pill").textContent = this.state.seriesWinner
      ? `FINAL: ${this.state.seriesWinner} (${this.state.blueWins} - ${this.state.redWins})`
      : `Game ${this.state.gameNumber} · Bo5 (${this.state.blueWins} - ${this.state.redWins})`;

    const replayBanner = byId("replay-banner");
    if (replayBanner) {
      replayBanner.hidden = !this.replayNote;
      replayBanner.textContent = this.replayNote;
    }

    const wpB = byId("wp-blue-bar");
    const wpR = byId("wp-red-bar");
    wpB.style.width = `${bPct}%`;
    wpB.textContent = `${bPct}%`;
    wpR.style.width = `${rPct}%`;
    wpR.textContent = `${rPct}%`;

    const bd = evalRes.breakdown;
    byId("wp-breakdown").textContent =
      `Exact L-BFGS-B Log-Odds (1:1 Python Parity): Side ${bd.sideBias >= 0 ? "+" : ""}${bd.sideBias} · Team ${bd.teamRatingDiff >= 0 ? "+" : ""}${bd.teamRatingDiff} · Draft θ ${bd.baseStrengthDiff >= 0 ? "+" : ""}${bd.baseStrengthDiff}`;

    const sB = byId("series-blue-bar");
    const sR = byId("series-red-bar");
    sB.style.width = `${sbPct}%`;
    sB.textContent = `${sbPct}%`;
    sR.style.width = `${srPct}%`;
    sR.textContent = `${srPct}%`;
    byId("series-breakdown").textContent =
      `Future-game edge: Blue ${(seriesDP.futureGameBlueEdgeProb * 100).toFixed(1)}% (Health B:${seriesDP.avgPoolHealthBlue} vs R:${seriesDP.avgPoolHealthRed} · Hall Δ:${seriesDP.hallEdgeLogOdds >= 0 ? "+" : ""}${seriesDP.hallEdgeLogOdds})`;

    const step = sequence[this.state.currentStepIndex];
    byId("turn-banner").textContent = this.state.seriesWinner
      ? `Series Finished`
      : step
        ? `Step ${step.step}/20 · ${step.side} ${step.type} (${step.phase})`
        : `Game ${this.state.gameNumber} Draft Complete`;
    byId("fearless-count").textContent = `Fearless Locked Pool: ${this.state.fearlessLocked.length} champions`;

    byId("blue-bans").innerHTML = this.state.blueBans
      .map((id) => `<span class="ban-pill">${escapeHtml(CHAMPION_BY_ID[id]?.name || id)}</span>`)
      .join("") || `<span class="kpi-sub">None yet</span>`;
    byId("red-bans").innerHTML = this.state.redBans
      .map((id) => `<span class="ban-pill">${escapeHtml(CHAMPION_BY_ID[id]?.name || id)}</span>`)
      .join("") || `<span class="kpi-sub">None yet</span>`;

    const renderPicks = (picks) =>
      Array.from({ length: 5 }, (_, idx) => {
        const id = picks[idx];
        if (!id) return `<div class="pick-slot empty"><span>Pick ${idx + 1}</span><span>Open</span></div>`;
        const c = CHAMPION_BY_ID[id];
        return `<div class="pick-slot"><div class="pick-left">${champImg(c)}<strong>${escapeHtml(c.name)}</strong></div><span class="role-chip">${c.roles.join("/")}</span></div>`;
      }).join("");
    byId("blue-picks").innerHTML = renderPicks(this.state.bluePicks);
    byId("red-picks").innerHTML = renderPicks(this.state.redPicks);

    const renderHall = (hall) => {
      const cls =
        hall.status === "VIOLATED" ? "critical" : hall.status === "TIGHT" || hall.status === "PINCHED" ? "pinched" : "resilient";
      return `<div class="hall-box ${cls}"><strong>Hall 31-Subset Bottleneck (${hall.status}):</strong> ${escapeHtml(hall.summary)}</div>`;
    };
    const bh = byId("blue-hall");
    const rh = byId("red-hall");
    if (bh) bh.innerHTML = renderHall(hallB);
    if (rh) rh.innerHTML = renderHall(hallR);

    const renderEntropy = (pool) =>
      ROLES.map((r) => {
        const info = pool[r];
        const cls = info.status === "CLIFF" ? "cliff" : info.status === "PINCHED" ? "pinched" : "";
        return `
          <div class="ent-row">
            <div class="ent-top">
              <span><strong>${r}</strong> · ${info.status} (${info.signatureRemaining} sig)</span>
              <span>${info.entropyBits} bits</span>
            </div>
            <div class="ent-bar"><div class="ent-fill ${cls}" style="width:${info.healthScore}%"></div></div>
          </div>`;
      }).join("");
    byId("blue-entropy").innerHTML = renderEntropy(poolB);
    byId("red-entropy").innerHTML = renderEntropy(poolR);

    const recEl = byId("recommendations");
    const cfEl = byId("counterfactual-box");
    if (recRes.done || this.state.seriesWinner) {
      recEl.innerHTML = `<p class="kpi-sub">${this.state.seriesWinner ? "Series complete. Click Reset to run a new matchup." : "All 20 draft steps complete. Record the game winner below to lock these 10 champions into the Fearless pool."}</p>`;
      if (cfEl) cfEl.hidden = true;
    } else {
      recEl.innerHTML = recRes.recommendations
        .map((r, i) => {
          const c = CHAMPION_BY_ID[r.championId];
          return `
          <div class="rec-card ${i === 0 ? "rank-1" : ""}" data-champ="${r.championId}" role="button" tabindex="0">
            <div class="pick-left">
              ${champImg(c)}
              <div>
                <div class="rec-title">#${i + 1} ${escapeHtml(r.name)} <span class="role-chip">${r.roles.join("/")}</span></div>
                <div class="rec-sub">${escapeHtml(r.rationale)}</div>
              </div>
            </div>
            <div class="rec-score">${r.actionType === "BAN" ? `Denial ${r.compositeScore}` : `${r.compositeScore >= 0 ? "+" : ""}${r.compositeScore} EV`}</div>
          </div>`;
        })
        .join("");
      recEl.querySelectorAll(".rec-card").forEach((card) => {
        card.addEventListener("click", () => this.applyChampion(card.dataset.champ));
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.applyChampion(card.dataset.champ);
          }
        });
      });

      if (cfEl && recRes.recommendations.length >= 2) {
        const top1 = recRes.recommendations[0];
        const top2 = recRes.recommendations[1];
        const gap = (top1.compositeScore - top2.compositeScore).toFixed(2);
        cfEl.hidden = false;
        cfEl.innerHTML =
          top1.actionType === "PICK"
            ? `<strong>Counterfactual Branch (#1 vs #2):</strong> Picking <strong>${escapeHtml(top1.name)}</strong> over <strong>${escapeHtml(top2.name)}</strong> yields <strong>+${gap} pts</strong> higher Bo5 intertemporal EV (Game ΔWP ${top1.gameDeltaWP}% vs ${top2.gameDeltaWP}%).`
            : `<strong>Ban Priority Comparison (#1 vs #2):</strong> Banning <strong>${escapeHtml(top1.name)}</strong> over <strong>${escapeHtml(top2.name)}</strong> scores <strong>+${gap} pts</strong> higher opponent-denial index (${top1.compositeScore} vs ${top2.compositeScore}; current Bo5 EV stays ${top1.seriesWinProbAfter}% until next pick).`;
      }
    }

    const finBar = byId("finish-game-bar");
    if (finBar) finBar.hidden = !recRes.done || Boolean(this.state.seriesWinner);

    const grid = byId("champ-grid");
    const visible = CHAMPIONS.filter((c) => {
      const roleOk = this.roleFilter === "ALL" || c.roles.includes(this.roleFilter);
      const searchOk = !this.searchQuery || c.name.toLowerCase().includes(this.searchQuery);
      return roleOk && searchOk;
    });
    grid.innerHTML = visible
      .map((c) => {
        const disabled = unavailable.has(c.id) || recRes.done || Boolean(this.state.seriesWinner);
        return `
          <button type="button" class="champ-btn" data-champ="${c.id}" ${disabled ? "disabled" : ""}>
            <div class="champ-btn-top">${champImg(c, "champ-ico sm")}<span class="champ-name">${escapeHtml(c.name)}</span></div>
            <span class="champ-meta">${c.roles.join("/")} · ${c.gamesPlayed}g · ${(c.winRate * 100).toFixed(0)}%</span>
          </button>`;
      })
      .join("");
    grid.querySelectorAll(".champ-btn:not(:disabled)").forEach((btn) => {
      btn.addEventListener("click", () => this.applyChampion(btn.dataset.champ));
    });

    const fp = byId("fearless-pool");
    fp.innerHTML =
      this.state.fearlessLocked.length === 0
        ? `<span class="kpi-sub">No champions permanently locked yet (complete Game 1 to trigger Fearless locks).</span>`
        : this.state.fearlessLocked
            .map((id) => `<span class="locked-chip">${escapeHtml(CHAMPION_BY_ID[id]?.name || id)}</span>`)
            .join("");

    this.renderTrajectoryAndPostMortem(evalRes, blueTeam, redTeam);
  }

  renderTrajectoryAndPostMortem(evalRes, blueTeam, redTeam) {
    const svgWrap = document.getElementById("wp-trajectory-svg");
    const pmBox = document.getElementById("coach-postmortem");
    const titleEl = document.getElementById("traj-title");
    if (!svgWrap || !pmBox) return;

    const points = [];
    if (this.replayNote && HISTORICAL_CLOUD9_BO5?.games?.length) {
      if (titleEl) titleEl.textContent = `Cloud9 Kia Win-Probability Trajectory Across All 5 Games (Series #${HISTORICAL_CLOUD9_BO5.seriesId} · Side-Consistent)`;
      for (const g of HISTORICAL_CLOUD9_BO5.games) {
        const ev = evaluateDraftState({
          blueTeamId: g.blueTeamId,
          redTeamId: g.redTeamId,
          bluePicks: g.bluePicks,
          redPicks: g.redPicks,
        });
        const c9IsBlue = g.blueTeamName.toLowerCase().includes("cloud9");
        const c9Wp = (c9IsBlue ? ev.blueWinProb : ev.redWinProb) * 100;
        const c9Won = (c9IsBlue && g.winnerSide === "BLUE") || (!c9IsBlue && g.winnerSide === "RED");
        points.push({
          label: `G${g.gameNumber} (${c9IsBlue ? "B" : "R"}·${c9Won ? "W" : "L"})`,
          wp: c9Wp,
          active: g.gameNumber === this.state.gameNumber,
        });
      }
    } else {
      if (titleEl) titleEl.textContent = `Live Draft Win-Probability Trajectory (${blueTeam.name} Blue WP%)`;
      const baseEv = evaluateDraftState({ ...this.state, bluePicks: [], redPicks: [] });
      points.push({ label: "Pre", wp: baseEv.blueWinProb * 100, active: this.state.bluePicks.length + this.state.redPicks.length === 0 });
      const totalPicks = Math.max(this.state.bluePicks.length, this.state.redPicks.length);
      for (let i = 1; i <= totalPicks; i += 1) {
        const ev = evaluateDraftState({
          ...this.state,
          bluePicks: this.state.bluePicks.slice(0, i),
          redPicks: this.state.redPicks.slice(0, i),
        });
        points.push({ label: `P${i}`, wp: ev.blueWinProb * 100, active: i === totalPicks });
      }
    }

    const W = 540;
    const H = 132;
    const padX = 36;
    const padY = 18;
    const innerW = W - padX * 2;
    const innerH = H - padY * 2;
    const xAt = (idx) => (points.length <= 1 ? padX + innerW / 2 : padX + (idx / (points.length - 1)) * innerW);
    const yAt = (wp) => padY + ((100 - Math.max(15, Math.min(85, wp))) / 70) * innerH;
    const y50 = yAt(50);
    const poly = points.map((p, i) => `${xAt(i).toFixed(1)},${yAt(p.wp).toFixed(1)}`).join(" ");

    svgWrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Win Probability Trajectory Chart">
        <line x1="${padX}" y1="${y50}" x2="${W - padX}" y2="${y50}" stroke="#334155" stroke-dasharray="4 4" stroke-width="1" />
        <text x="6" y="${y50 + 4}" fill="#64748b" font-size="10">50%</text>
        <text x="6" y="${padY + 4}" fill="#38bdf8" font-size="10">85%</text>
        <text x="6" y="${H - padY + 4}" fill="#fb7185" font-size="10">15%</text>
        ${points.length > 1 ? `<polyline fill="none" stroke="#38bdf8" stroke-width="2.5" points="${poly}" />` : ""}
        ${points
          .map((p, i) => {
            const cx = xAt(i).toFixed(1);
            const cy = yAt(p.wp).toFixed(1);
            const fill = p.wp >= 50 ? "#00aeff" : "#fb7185";
            return `
              <circle cx="${cx}" cy="${cy}" r="${p.active ? 5.5 : 3.8}" fill="${fill}" stroke="#070d19" stroke-width="1.5" />
              <text x="${cx}" y="${(Number(cy) - 8).toFixed(1)}" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="700">${p.wp.toFixed(1)}%</text>
              <text x="${cx}" y="${H - 3}" text-anchor="middle" fill="#94a3b8" font-size="10">${escapeHtml(p.label)}</text>`;
          })
          .join("")}
      </svg>`;

    if (this.state.bluePicks.length === 5 && this.state.redPicks.length === 5) {
      const underdogSide = evalRes.blueWinProb < 0.5 ? "BLUE" : "RED";
      const underdogTeam = underdogSide === "BLUE" ? blueTeam : redTeam;
      const priorCounts =
        this.replayNote && CLOUD9_SCOUTING_BRIEF
          ? underdogTeam.name.toLowerCase().includes("cloud9")
            ? CLOUD9_SCOUTING_BRIEF.c9PriorPickCounts
            : CLOUD9_SCOUTING_BRIEF.oppPriorPickCounts
          : null;
      const cf = computeDraftCounterfactual(this.state, underdogSide, priorCounts);
      if (cf && cf.comfortSwap && cf.comfortSwap.swingPct > 0.1) {
        const cs = cf.comfortSwap;
        const expNote =
          cf.experimentalSwap && cf.experimentalSwap.swingPct > cs.swingPct + 0.5
            ? `<br/><span style="color:#94a3b8;font-size:0.74rem">Experimental / Unobserved (0 prior team games): ${escapeHtml(cf.experimentalSwap.addedName)} (+${cf.experimentalSwap.swingPct}% modeled estimate; not recommended without scrim proof).</span>`
            : "";
        pmBox.innerHTML = `<strong>Coach Counterfactual Post-Mortem (${escapeHtml(underdogTeam.name)} · Comfort Pick):</strong><br/>Modeled draft WP is <strong>${cs.baseWP}%</strong>. Best observed-history swap: replace <strong>${escapeHtml(cs.droppedName)}</strong> with <strong>${escapeHtml(cs.addedName)}</strong> (${cs.addedRoles.join("/")}${cs.priorGames !== null ? ` · ${cs.priorGames} prior GRID games` : ""}) for a modeled <strong>${cs.altWP}% (+${cs.swingPct}%)</strong> estimate.${expNote}`;
      } else {
        pmBox.innerHTML = `<strong>Coach Post-Mortem:</strong> Current ${escapeHtml(underdogTeam.name)} 5-champion draft is locally optimal across observed team comfort picks.`;
      }
    } else {
      pmBox.innerHTML = `<strong>Live Coach Mode:</strong> Complete all 5 picks per side (click <strong>Auto-Draft</strong>) or click <strong>Replay C9 Bo5</strong> to run an exact 1-for-1 GRID Counterfactual Post-Mortem.`;
    }
  }
}

export const warRoom = new FearlessWarRoom();

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => warRoom.mount());
  } else {
    warRoom.mount();
  }
}
