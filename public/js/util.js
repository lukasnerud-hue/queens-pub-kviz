// Sdílené pomocné funkce pro všechny obrazovky (hráč, moderátor, TV).

const LETTERS = ["A", "B", "C", "D"];

function roundIntroLines(state) {
  const seconds = Math.round(state.questionDurationMs / 1000);
  const limit = seconds % 60 === 0 ? `${seconds / 60} min` : `${seconds} s`;
  const lines = [];
  if (state.roundSubtitle) lines.push(state.roundSubtitle);
  lines.push(`${state.totalQuestions} otázek · ${limit} na každou`);
  return lines;
}

function pauseLines(state) {
  const lines = [];
  lines.push(
    state.nextRoundTitle
      ? `Za chvíli začne kolo ${state.round + 1}: ${state.nextRoundTitle}`
      : "Za chvíli pokračujeme."
  );
  return lines;
}

function questionLabel(state) {
  return `Kolo ${state.round} / ${state.totalRounds} · Otázka ${state.questionIndex + 1} / ${state.totalQuestions}`;
}

function nextStepLabel(state) {
  const isLastOfRound = state.questionIndex + 1 >= state.totalQuestions;
  if (!isLastOfRound) return "Další otázka";
  return state.round >= state.totalRounds ? "Výsledky hry" : "Konec kola";
}

// Odpočet do automatického posunu po vyhodnocení otázky. Vrací funkci pro zastavení.
function startRevealCountdown(state, el) {
  if (!state.revealEndsAt) return () => {};
  const label = nextStepLabel(state);
  return startCountdown(state.revealEndsAt, state.revealDurationMs, (remaining) => {
    el.textContent = `${label} za ${Math.max(0, Math.ceil(remaining / 1000))} s`;
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function fmtPts(n) {
  return Number(n).toLocaleString("cs-CZ");
}

// teamId -> body získané za právě vyhodnocenou otázku (jen ve fázi REVEAL)
function gainsFromState(state) {
  if (!state.lastResults) return null;
  return Object.fromEntries(state.lastResults.map((r) => [r.teamId, r.points]));
}

function statsText(t) {
  return `${t.correct} správně · ${t.wrong} špatně · ${t.skipped} bez odpovědi · ${t.percent} %`;
}

// Jeden řádek pořadí. opts: { gains, stats, highlight }
function teamRowEl(t, i, opts = {}) {
  const li = document.createElement("li");
  li.className = "team-row" + (i < 3 ? ` rank-${i + 1}` : "") + (t.connected ? "" : " offline");
  const gain = opts.gains ? opts.gains[t.id] : undefined;
  li.innerHTML = `
    <div class="rank">${i + 1}</div>
    <div class="dot"></div>
    <div class="name">
      <span class="name-text">${escapeHtml(t.name)}${t.id === opts.highlight ? " (ty)" : ""}</span>
      ${opts.stats ? `<span class="meta">${statsText(t)}</span>` : ""}
    </div>
    ${gain === undefined ? "" : `<div class="gain${gain > 0 ? "" : " zero"}">+${fmtPts(gain)}</div>`}
    <div class="score">${fmtPts(t.score)}</div>
  `;
  return li;
}

function teamListEl(teams, opts = {}) {
  const ul = document.createElement("ul");
  ul.className = "team-list" + (opts.stats ? " with-stats" : "");
  teams.forEach((t, i) => ul.appendChild(teamRowEl(t, i, opts)));
  return ul;
}

// Stupně vítězů: 2. – 1. – 3. místo
function podiumEl(teams) {
  const wrap = document.createElement("div");
  wrap.className = "podium";
  [1, 0, 2].forEach((idx) => {
    const t = teams[idx];
    if (!t) return;
    const card = document.createElement("div");
    card.className = `podium-card place-${idx + 1}`;
    card.innerHTML = `
      <div class="podium-place">${idx + 1}.</div>
      <div class="podium-name">${escapeHtml(t.name)}</div>
      <div class="podium-points">${fmtPts(t.score)} b.</div>
      <div class="podium-meta">${t.correct} správně · ${t.percent} %</div>
    `;
    wrap.appendChild(card);
  });
  return wrap;
}

function fmtClock(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function logoBadge() {
  const div = document.createElement("div");
  div.className = "logo-badge";
  div.innerHTML = `<img src="/img/logo.png" alt="Queen's Pub logo" />`;
  return div;
}

// Odpočet napojený na server-authoritative `endsAt` timestamp (ms epoch).
// onTick(remainingMs, fractionRemaining), onDone() volané jednou při doběhnutí.
function startCountdown(endsAt, durationMs, onTick, onDone) {
  let doneFired = false;
  const tick = () => {
    const remaining = endsAt - Date.now();
    const fraction = Math.min(1, Math.max(0, remaining / durationMs));
    onTick(remaining, fraction);
    if (remaining <= 0 && !doneFired) {
      doneFired = true;
      onDone && onDone();
    }
  };
  tick();
  const interval = setInterval(tick, 200);
  return () => clearInterval(interval);
}

function renderQr(canvasEl, text) {
  if (typeof qrcode === "undefined") return;
  const qr = qrcode(0, "M");
  qr.addData(text);
  qr.make();
  const size = qr.getModuleCount();
  const cell = Math.floor(canvasEl.width / size);
  const offset = Math.floor((canvasEl.width - cell * size) / 2);
  const ctx = canvasEl.getContext("2d");
  ctx.fillStyle = "#f5f1e6";
  ctx.fillRect(0, 0, canvasEl.width, canvasEl.height);
  ctx.fillStyle = "#121210";
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (qr.isDark(row, col)) {
        ctx.fillRect(offset + col * cell, offset + row * cell, cell, cell);
      }
    }
  }
}
