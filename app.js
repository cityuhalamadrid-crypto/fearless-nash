// FearlessNash Interactive Coach War-Room UI Controller.

import {
  CHAMPIONS,
  CHAMPION_BY_ID,
  DRAFT_SEQUENCE,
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

class FearlessWarRoom {
  constructor() {
    this.roleFilter = "ALL";
    this.resetSeries("cloud9", "t1");
  }

  resetSeries(blueTeamId = this.state?.blueTeamId || "cloud9", redTeamId = this.state?.redTeamId || "t1") {
    this.state = {
      blueTeamId,
      redTeamId,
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

  applyChampion(champId) {
    if (this.state.seriesWinner) return false;
    const step = DRAFT_SEQUENCE[this.state.currentStepIndex];
    if (!step) return false;

    const unavailable = new Set([
      ...this.state.fearlessLocked,
      ...this.state.blueBans,
      ...this.state.redBans,
      ...this.state.bluePicks,
      ...this.state.redPicks,
    ]);
    if (unavailable.has(champId)) return false;

    if (step.type === "BAN") {
      if (step.side === "BLUE") this.state.blueBans.push(champId);
      else this.state.redBans.push(champId);
    } else {
      const picks = step.side === "BLUE" ? this.state.bluePicks : this.state.redPicks;
      if (!canAssignRoles([...picks, champId])) return false;
      picks.push(champId);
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
    while (this.state.currentStepIndex < DRAFT_SEQUENCE.length && !this.state.seriesWinner) {
      if (!this.runOptimalStep()) break;
    }
  }

  recordGameWinner(side) {
    if (this.state.seriesWinner) return;
    if (this.state.currentStepIndex < DRAFT_SEQUENCE.length) return;
    if (side === "BLUE") this.state.blueWins += 1;
    else this.state.redWins += 1;

    // Permanently lock all 10 picked champions into Fearless pool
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
    this.state = {
      blueTeamId: "cloud9",
      redTeamId: "t1",
      gameNumber: 4,
      blueWins: 2,
      redWins: 1,
      // 30 champions already permanently locked across Games 1..3
      fearlessLocked: [
        "ksante", "vi", "azir", "kalista", "rell",
        "rumble", "skarner", "orianna", "varus", "renata",
        "gnar", "xin_zhao", "ahri", "kaisa", "nautilus",
        "ambessa", "lee_sin", "sylas", "caitlyn", "poppy",
        "jax", "sejuani", "taliyah", "xayah", "rakan",
        "jayce", "maokai", "aurora", "ezreal", "alistar",
      ],
      blueBans: [],
      redBans: [],
      bluePicks: [],
      redPicks: [],
      currentStepIndex: 0,
      seriesWinner: null,
    };
    const blueSel = document.getElementById("select-blue-team");
    const redSel = document.getElementById("select-red-team");
    if (blueSel) blueSel.value = "cloud9";
    if (redSel) redSel.value = "t1";
    this.render();
  }

  mount() {
    if (typeof document === "undefined") return;
    const blueSel = document.getElementById("select-blue-team");
    const redSel = document.getElementById("select-red-team");
    const opts = PRO_TEAMS.map((t) => `<option value="${t.id}">${escapeHtml(t.name)} (${t.league})</option>`).join("");
    if (blueSel) {
      blueSel.innerHTML = opts;
      blueSel.value = this.state.blueTeamId;
      blueSel.addEventListener("change", () => this.resetSeries(blueSel.value, redSel.value));
    }
    if (redSel) {
      redSel.innerHTML = opts;
      redSel.value = this.state.redTeamId;
      redSel.addEventListener("change", () => this.resetSeries(blueSel.value, redSel.value));
    }

    document.getElementById("btn-auto-step")?.addEventListener("click", () => this.runOptimalStep());
    document.getElementById("btn-auto-game")?.addEventListener("click", () => this.autoCompleteDraft());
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

    this.render();
  }

  render() {
    if (typeof document === "undefined") return;
    const byId = (id) => document.getElementById(id);
    const blueTeam = TEAM_BY_ID[this.state.blueTeamId];
    const redTeam = TEAM_BY_ID[this.state.redTeamId];

    const unavailable = new Set([
      ...this.state.fearlessLocked,
      ...this.state.blueBans,
      ...this.state.redBans,
      ...this.state.bluePicks,
      ...this.state.redPicks,
    ]);

    const evalRes = evaluateDraftState(this.state);
    // Future-game pool health uses ONLY permanent Fearless locks + current picks (NOT temporary bans!)
    const permanentLocked = new Set([
      ...this.state.fearlessLocked,
      ...this.state.bluePicks,
      ...this.state.redPicks,
    ]);
    const poolB = computeRolePoolHealth(this.state.blueTeamId, permanentLocked);
    const poolR = computeRolePoolHealth(this.state.redTeamId, permanentLocked);
    const seriesDP = solveBo5SeriesWinProb(
      this.state.blueWins,
      this.state.redWins,
      evalRes.blueWinProb,
      poolB,
      poolR,
    );
    const recRes = recommendDraftActions(this.state, 5);

    const bPct = (evalRes.blueWinProb * 100).toFixed(1);
    const rPct = (evalRes.redWinProb * 100).toFixed(1);
    const sbPct = (seriesDP.blueSeriesWinProb * 100).toFixed(1);
    const srPct = (seriesDP.redSeriesWinProb * 100).toFixed(1);

    byId("blue-title").textContent = `${blueTeam.name} (Blue)`;
    byId("red-title").textContent = `${redTeam.name} (Red)`;
    byId("score-pill").textContent = this.state.seriesWinner
      ? `FINAL: ${this.state.seriesWinner} Wins (${this.state.blueWins} - ${this.state.redWins})`
      : `Game ${this.state.gameNumber} · Bo5 (${this.state.blueWins} - ${this.state.redWins})`;

    const wpB = byId("wp-blue-bar");
    const wpR = byId("wp-red-bar");
    wpB.style.width = `${bPct}%`;
    wpB.textContent = `${bPct}%`;
    wpR.style.width = `${rPct}%`;
    wpR.textContent = `${rPct}%`;

    const bd = evalRes.breakdown;
    byId("wp-breakdown").textContent =
      `Log-odds: Base ${bd.baseStrengthDiff >= 0 ? "+" : ""}${bd.baseStrengthDiff} · Mastery ${bd.teamMasteryDiff >= 0 ? "+" : ""}${bd.teamMasteryDiff} · Synergy ${bd.synergyDiff >= 0 ? "+" : ""}${bd.synergyDiff} · Counter ${bd.counterNet >= 0 ? "+" : ""}${bd.counterNet}`;

    const sB = byId("series-blue-bar");
    const sR = byId("series-red-bar");
    sB.style.width = `${sbPct}%`;
    sB.textContent = `${sbPct}%`;
    sR.style.width = `${srPct}%`;
    sR.textContent = `${srPct}%`;
    byId("series-breakdown").textContent =
      `Future-game pool-entropy edge: Blue ${(seriesDP.futureGameBlueEdgeProb * 100).toFixed(1)}% (Avg Health B:${seriesDP.avgPoolHealthBlue} vs R:${seriesDP.avgPoolHealthRed})`;

    const step = DRAFT_SEQUENCE[this.state.currentStepIndex];
    byId("turn-banner").textContent = this.state.seriesWinner
      ? `Series Finished`
      : step
        ? `Step ${step.step}/20 · ${step.side} ${step.type} (${step.phase})`
        : `Game ${this.state.gameNumber} Draft Complete`;
    byId("fearless-count").textContent = `Fearless Locked Pool: ${this.state.fearlessLocked.length} champions`;

    // Bans & Picks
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
        return `<div class="pick-slot"><strong>${escapeHtml(c.name)}</strong><span class="role-chip">${c.roles.join("/")} · ${c.damage}</span></div>`;
      }).join("");
    byId("blue-picks").innerHTML = renderPicks(this.state.bluePicks);
    byId("red-picks").innerHTML = renderPicks(this.state.redPicks);

    // Entropy radars
    const renderEntropy = (pool) =>
      ROLES.map((r) => {
        const info = pool[r];
        const cls = info.status === "CLIFF" ? "cliff" : info.status === "PINCHED" ? "pinched" : "";
        return `
          <div class="ent-row">
            <div class="ent-top">
              <span><strong>${r}</strong> · ${info.status} (${info.signatureRemaining} sig left)</span>
              <span>${info.entropyBits} bits</span>
            </div>
            <div class="ent-bar"><div class="ent-fill ${cls}" style="width:${info.healthScore}%"></div></div>
          </div>`;
      }).join("");
    byId("blue-entropy").innerHTML = renderEntropy(poolB);
    byId("red-entropy").innerHTML = renderEntropy(poolR);

    // Recommendations
    const recEl = byId("recommendations");
    if (recRes.done || this.state.seriesWinner) {
      recEl.innerHTML = `<p class="kpi-sub">${this.state.seriesWinner ? "Series complete. Click Reset Bo5 to run a new matchup." : "All 20 draft steps complete. Record the game winner below to lock these 10 champions into the Fearless pool."}</p>`;
    } else {
      recEl.innerHTML = recRes.recommendations
        .map(
          (r, i) => `
          <div class="rec-card ${i === 0 ? "rank-1" : ""}" data-champ="${r.championId}">
            <div>
              <div class="rec-title">#${i + 1} ${escapeHtml(r.name)} <span class="role-chip">${r.roles.join("/")}</span></div>
              <div class="rec-sub">${escapeHtml(r.rationale)}</div>
            </div>
            <div class="rec-score">${r.compositeScore >= 0 ? "+" : ""}${r.compositeScore} EV</div>
          </div>`,
        )
        .join("");
      recEl.querySelectorAll(".rec-card").forEach((card) => {
        card.addEventListener("click", () => this.applyChampion(card.dataset.champ));
      });
    }

    const finBar = byId("finish-game-bar");
    if (finBar) finBar.hidden = !recRes.done || Boolean(this.state.seriesWinner);

    // Champion Picker Grid
    const grid = byId("champ-grid");
    const visible = CHAMPIONS.filter(
      (c) => this.roleFilter === "ALL" || c.roles.includes(this.roleFilter),
    );
    grid.innerHTML = visible
      .map((c) => {
        const disabled = unavailable.has(c.id) || recRes.done || Boolean(this.state.seriesWinner);
        return `
          <button type="button" class="champ-btn" data-champ="${c.id}" ${disabled ? "disabled" : ""}>
            <span class="champ-name">${escapeHtml(c.name)}</span>
            <span class="champ-meta">${c.roles.join("/")} · θ ${c.theta.toFixed(2)}</span>
          </button>`;
      })
      .join("");
    grid.querySelectorAll(".champ-btn:not(:disabled)").forEach((btn) => {
      btn.addEventListener("click", () => this.applyChampion(btn.dataset.champ));
    });

    // Fearless Pool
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
