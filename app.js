// FearlessNash v3 Championship Broadcast UI Controller.
// Supports 100 GRID-empirical champions, Data Dragon 16.24.1 portraits,
// Riot 2026 First Selection, Undo stack, and Side-by-Side Counterfactual comparison.

import {
  buildDraftSequence,
  CHAMPIONS,
  CHAMPION_BY_ID,
  getChampionIconUrl,
  GRID_META,
  PRO_TEAMS,
  ROLES,
  TEAM_BY_ID,
} from "./js/lol-meta-data.js";
import {
  canAssignRoles,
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
    this.historyStack = [];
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

  pushHistory() {
    this.historyStack.push(structuredClone(this.state));
    if (this.historyStack.length > 100) this.historyStack.shift();
  }

  undoLastStep() {
    if (this.historyStack.length === 0) return false;
    this.state = this.historyStack.pop();
    this.render();
    return true;
  }

  applyChampion(champId) {
    if (this.state.seriesWinner) return false;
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
    // Lock top 30 most-played GRID champions across Games 1..3
    const locked30 = CHAMPIONS.slice(0, 30).map((c) => c.id);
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
    const blueSel = document.getElementById("select-blue-team");
    const redSel = document.getElementById("select-red-team");
    if (blueSel) blueSel.value = this.state.blueTeamId;
    if (redSel) redSel.value = this.state.redTeamId;
    this.render();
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
      fpSel.addEventListener("change", () => {
        this.state.firstPickSide = fpSel.value;
        this.render();
      });
    }

    document.getElementById("btn-auto-step")?.addEventListener("click", () => this.runOptimalStep());
    document.getElementById("btn-auto-game")?.addEventListener("click", () => this.autoCompleteDraft());
    document.getElementById("btn-undo")?.addEventListener("click", () => this.undoLastStep());
    document.getElementById("btn-game4-cliff")?.addEventListener("click", () => this.loadGame4CliffPreset());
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

    // Populate live calibration banner from GRID_META
    const cal = GRID_META.heldOutCalibration;
    const setText = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
    setText("cal-games", `${GRID_META.totalProGames.toLocaleString()} GRID Pro Games`);
    setText("cal-brier", `${cal.brierScore} vs ${cal.baselineBrier}`);
    setText("cal-logloss", `${cal.logLoss} vs ${cal.baselineLogLoss}`);
    setText("cal-acc", `${(cal.accuracy * 100).toFixed(1)}%`);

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
    const seriesDP = solveBo5SeriesWinProb(
      this.state.blueWins,
      this.state.redWins,
      evalRes.blueWinProb,
      poolB,
      poolR,
      this.state.blueTeamId,
      this.state.redTeamId,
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

    const wpB = byId("wp-blue-bar");
    const wpR = byId("wp-red-bar");
    wpB.style.width = `${bPct}%`;
    wpB.textContent = `${bPct}%`;
    wpR.style.width = `${rPct}%`;
    wpR.textContent = `${rPct}%`;

    const bd = evalRes.breakdown;
    byId("wp-breakdown").textContent =
      `GRID MLE Log-Odds: Team ${bd.teamRatingDiff >= 0 ? "+" : ""}${bd.teamRatingDiff} · Champ ${bd.baseStrengthDiff >= 0 ? "+" : ""}${bd.baseStrengthDiff} · Mastery ${bd.teamMasteryDiff >= 0 ? "+" : ""}${bd.teamMasteryDiff} · Syn ${bd.synergyDiff >= 0 ? "+" : ""}${bd.synergyDiff} · Ctr ${bd.counterNet >= 0 ? "+" : ""}${bd.counterNet}`;

    const sB = byId("series-blue-bar");
    const sR = byId("series-red-bar");
    sB.style.width = `${sbPct}%`;
    sB.textContent = `${sbPct}%`;
    sR.style.width = `${srPct}%`;
    sR.textContent = `${srPct}%`;
    byId("series-breakdown").textContent =
      `Future-game pool-entropy edge: Blue ${(seriesDP.futureGameBlueEdgeProb * 100).toFixed(1)}% (Avg Health B:${seriesDP.avgPoolHealthBlue} vs R:${seriesDP.avgPoolHealthRed})`;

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

    // Recommendations + Side-by-Side Counterfactual comparison
    const recEl = byId("recommendations");
    const cfEl = byId("counterfactual-box");
    if (recRes.done || this.state.seriesWinner) {
      recEl.innerHTML = `<p class="kpi-sub">${this.state.seriesWinner ? "Series complete. Click Reset to run a new matchup." : "All 20 draft steps complete. Record the game winner below to lock these 10 champions into the Fearless pool."}</p>`;
      if (cfEl) cfEl.hidden = true;
    } else {
      recEl.innerHTML = recRes.recommendations
        .map(
          (r, i) => {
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
            <div class="rec-score">${r.compositeScore >= 0 ? "+" : ""}${r.compositeScore} EV</div>
          </div>`;
          },
        )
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
        cfEl.innerHTML = `<strong>Counterfactual Branch (#1 vs #2):</strong> Choosing <strong>${escapeHtml(top1.name)}</strong> over <strong>${escapeHtml(top2.name)}</strong> yields <strong>+${gap} pts</strong> higher Bo5 intertemporal EV (${top1.actionType === "PICK" ? `Game ΔWP ${top1.gameDeltaWP}% vs ${top2.gameDeltaWP}%` : `Pinch-Ban denial score ${top1.compositeScore} vs ${top2.compositeScore}`}).`;
      }
    }

    const finBar = byId("finish-game-bar");
    if (finBar) finBar.hidden = !recRes.done || Boolean(this.state.seriesWinner);

    const grid = byId("champ-grid");
    const visible = CHAMPIONS.filter(
      (c) => this.roleFilter === "ALL" || c.roles.includes(this.roleFilter),
    );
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
