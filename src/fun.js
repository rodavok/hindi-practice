/* ---- the game layer: XP, a daily goal, a streak of practice days, levels, combos, badges, sound effects
   and confetti. State lives in app (src/engine.js): xpDays {day number: XP that day}, badges {id: time
   earned}, goal and sfx. Streak and level are worked out from xpDays, never stored, so two devices that
   sync (per-day max, badge union: mergeFun) always agree. Nothing here times, limits or hides a question,
   the Why panel or the check bar: it only adds rewards after an answer. ---- */
const XP = {right:10, combo:5, matchClean:10, matchErr:5, done:10, perfect:20, test:50};
const GOALS = [{xp:50, name:"Casual"}, {xp:100, name:"Regular"}, {xp:200, name:"Serious"}, {xp:400, name:"Intense"}]; // a 14-question lesson is about 150-200 XP
const fxCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* sync and restore: keep the higher XP for each day and every badge either copy has (earliest time) */
function mergeFun(out, other){
  if (!other) return out;
  const xa = out.xpDays || {}, xb = other.xpDays || {}, ba = out.badges || {}, bb = other.badges || {};
  out.xpDays = Object.assign({}, xb, xa);
  for (const d in xb) out.xpDays[d] = Math.max(xa[d] || 0, xb[d] || 0);
  // keys in a fixed order, so two devices that earned badges in different orders store the same text
  const ids = [...new Set([...Object.keys(ba), ...Object.keys(bb)])].sort();
  out.badges = Object.fromEntries(ids.map(id => [id, Math.min(ba[id] || Infinity, bb[id] || Infinity)]));
  const ga = out.gloss || {}, gb = other.gloss || {}; // glossary unlocks (src/gloss.js), the same way
  out.gloss = Object.fromEntries([...new Set([...Object.keys(ga), ...Object.keys(gb)])].sort().map(id => [id, Math.min(ga[id] || Infinity, gb[id] || Infinity)]));
  return out;
}

const xpOn = d => app.xpDays[d] || 0;
const xpTotal = () => Object.values(app.xpDays).reduce((a, b) => a + b, 0);
const goalXP = () => app.goal || 100;
function addXP(n){ if (n > 0){ const d = today(); app.xpDays[d] = xpOn(d) + n; } }
/* days in a row with some XP, ending today, or yesterday while today has none yet (the streak is still alive) */
function streak(){ let d = today(), n = 0; if (!xpOn(d)) d--; while (xpOn(d) > 0){ n++; d--; } return n; }
/* level L needs 100 + 50(L-1) XP to reach the next */
function levelOf(total){ let L = 1, need = 100; while (total >= need){ total -= need; L++; need = 100 + 50 * (L - 1); } return {L, into:total, need}; }
const funSnapshot = () => ({total:xpTotal(), today:xpOn(today()), streak:streak(), level:levelOf(xpTotal()).L});

/* ---- badges ---- */
const BADGES = [
  {id:"first", icon:"🌱", name:"First steps", desc:"Finish a lesson"},
  {id:"combo10", icon:"🔥", name:"On fire", desc:"10 right in a row"},
  {id:"combo25", icon:"⚡", name:"Unstoppable", desc:"25 right in a row"},
  {id:"flawless", icon:"💎", name:"Flawless", desc:"100% on a lesson of 10 or more"},
  {id:"goal", icon:"🎯", name:"Goal getter", desc:"Reach your daily goal"},
  {id:"streak3", icon:"📅", name:"Three days", desc:"A 3-day streak"},
  {id:"streak7", icon:"🗓️", name:"A whole week", desc:"A 7-day streak"},
  {id:"streak30", icon:"🏆", name:"Month of Hindi", desc:"A 30-day streak"},
  {id:"test", icon:"🏅", name:"Unit cleared", desc:"Pass a unit test"},
  {id:"review", icon:"🔁", name:"Fresh memory", desc:"Finish a daily review"},
  {id:"half", icon:"🧭", name:"Halfway", desc:`Pass ${Math.ceil(UNITS.length / 2)} unit tests`},
  {id:"book", icon:"📚", name:"Book finished", desc:"Pass every unit test"},
  {id:"xp1k", icon:"⭐", name:"1,000 XP", desc:"Earn 1,000 XP"},
  {id:"xp5k", icon:"🌟", name:"5,000 XP", desc:"Earn 5,000 XP"},
  {id:"xp20k", icon:"👑", name:"20,000 XP", desc:"Earn 20,000 XP"},
  {id:"lv10", icon:"🚀", name:"Level 10", desc:"Reach level 10"},
  {id:"early", icon:"🌅", name:"Early bird", desc:"Practise before 7 in the morning"},
  {id:"owl", icon:"🦉", name:"Night owl", desc:"Practise after 11 at night"}
];
/* award every badge whose condition now holds; ctx carries what only the current run knows */
function checkBadges(ctx){
  const has = id => app.badges[id], got = [], tot = xpTotal(), st = streak(), h = new Date().getHours(), np = UNITS.filter(passed).length;
  const cond = {
    first: ctx.finished, combo10: run && run.bestCombo >= 10, combo25: run && run.bestCombo >= 25,
    flawless: ctx.finished && ctx.pct === 100 && ctx.n >= 10, goal: xpOn(today()) >= goalXP(),
    streak3: st >= 3, streak7: st >= 7, streak30: st >= 30, test: np >= 1, review: ctx.review,
    half: np >= Math.ceil(UNITS.length / 2), book: np === UNITS.length,
    xp1k: tot >= 1000, xp5k: tot >= 5000, xp20k: tot >= 20000, lv10: levelOf(tot).L >= 10,
    early: ctx.answered && h < 7 && h >= 4, owl: ctx.answered && (h >= 23 || h < 4)
  };
  BADGES.forEach(b => { if (cond[b.id] && !has(b.id)){ app.badges[b.id] = Date.now(); got.push(b); } });
  if (got.length) app.badges = Object.fromEntries(Object.entries(app.badges).sort((x, y) => x[0] < y[0] ? -1 : 1)); // same order as mergeFun
  if (run) run.newBadges.push(...got);
  got.forEach((b, i) => setTimeout(() => { toast(`<span class="ti">${b.icon}</span><span><b>Badge: ${esc(b.name)}</b><small>${esc(b.desc)}</small></span>`); sfx("badge"); }, 700 + i * 900));
  return got;
}
function badgesHTML(){
  const n = BADGES.filter(b => app.badges[b.id]).length;
  return `<details class="badges"><summary>Badges <span class="bcount">${n} of ${BADGES.length}</span></summary><div class="bgrid">${BADGES.map(b => {
    const t = app.badges[b.id];
    return `<div class="badge${t ? " got" : ""}" title="${esc(b.desc)}"><span class="bi">${b.icon}</span><b>${esc(b.name)}</b><small>${t ? `Earned ${new Date(t).toLocaleDateString()}` : esc(b.desc)}</small></div>`; }).join("")}</div></details>`;
}

/* ---- one answer: XP, combo, sound ---- */
function funAnswer(it, ok){
  if (it.t === "match"){ ok = run.m.errs === 0; }
  let xp = 0, bonus = 0;
  if (ok){ run.combo++; run.bestCombo = Math.max(run.bestCombo, run.combo); xp = it.t === "match" ? XP.matchClean : XP.right; if (run.combo >= 3) bonus = XP.combo; }
  else { if (it.t === "match") xp = XP.matchErr; run.combo = 0; }
  const goalBefore = xpOn(today()) >= goalXP();
  addXP(xp + bonus); run.xp += xp + bonus;
  const milestone = ok && run.combo >= 5 && run.combo % 5 === 0;
  sfx(milestone ? "combo" : ok ? "right" : "wrong");
  const chip = document.getElementById("combo");
  if (chip){ chip.outerHTML = comboChip(true); }
  const firstGoal = !app.badges.goal; // the Goal getter badge says it the first time
  checkBadges({answered:true});
  if (!firstGoal && !goalBefore && xpOn(today()) >= goalXP()) setTimeout(() => { toast(`<span class="ti">${motiSVG("wow", {h:50})}</span><span><b>Daily goal reached!</b><small>${goalXP()} XP today. Every extra answer still counts.</small></span>`); sfx("badge"); }, 450);
  return {ok, xp, bonus, combo:run.combo, milestone};
}
function comboChip(bump){
  const c = run ? run.combo : 0;
  return `<span id="combo" class="combo-chip${c >= 2 ? "" : " off"}${bump && c >= 2 ? " bump" : ""}" aria-label="${c} right in a row">🔥 ${c}</span>`;
}
const PRAISE = [["Correct!"], ["Nice!"], ["Great!"], ["Yes!"], ["शाबाश!", "śābāś", "well done"], ["बहुत अच्छा!", "bahut acchā", "very good"], ["वाह!", "vāh", "wow"]];
function praiseHTML(g){
  if (g.milestone) return `${g.combo} in a row!`;
  const p = PRAISE[Math.floor(Math.random() * PRAISE.length)];
  return p[1] ? `<span class="hi" lang="hi">${p[0]}</span> <span class="tr">${p[1]}</span> <span class="pgloss">${p[2]}</span>` : p[0];
}
function gainHTML(g){
  const n = g.xp + g.bonus;
  return n ? ` <span class="xpgain">+${n} XP</span>${g.combo >= 3 && !g.milestone ? ` <span class="combo-note">🔥 ${g.combo} in a row</span>` : ""}` : "";
}

/* ---- end of a run: bonuses, then a summary card above the score ---- */
function funResults(pct, n){
  const l = run.lesson, b = run.before;
  let bonus = 0;
  const parts = [["Answers", run.xp]];
  if (n >= 3){ bonus += XP.done; parts.push(["Lesson finished", XP.done]); }
  if (pct === 100 && n >= 5){ bonus += XP.perfect; parts.push(["Perfect", XP.perfect]); }
  if (l.test && pct >= PASS){ bonus += XP.test; parts.push(["Test passed", XP.test]); }
  addXP(bonus);
  checkBadges({finished:true, pct, n, review:l.id === "review"});
  const a = funSnapshot(), earned = run.xp + bonus, g = goalXP(), lv = levelOf(a.total);
  const goalHit = b.today < g && a.today >= g, lvUp = a.level > b.level, stUp = a.streak > b.streak;
  const big = pct >= PASS || goalHit || lvUp;
  // Moti's face follows the score alone (the confetti also celebrates a goal or a level)
  const [mood, say] = pct === 100 ? ["wow", "Perfect! Every single one."] : pct >= PASS ? ["right", "Nicely done!"]
    : pct >= 50 ? ["hello", "Getting there. One more go?"] : ["wrong", "That was a tricky one. Look over the misses with me."];
  const html = `<div class="funres${big ? " fbig" : ""}">
    <div class="mhead m-res">${motiSVG(mood, {h:mood === "wow" ? 124 : 100})}<p class="bubble">${esc(say)}</p></div>
    <div class="earned"><span class="xpn" data-to="${earned}">${fxCalm() ? earned : 0}</span><span>XP earned</span></div>
    <div class="fparts">${parts.filter(p => p[1]).map(([k, v]) => `<span>${esc(k)} <b>+${v}</b></span>`).join("")}${run.bestCombo >= 3 ? `<span>Best combo <b>🔥 ${run.bestCombo}</b></span>` : ""}</div>
    <div class="frow">
      ${ringHTML(a.today, g, "XP today")}
      <div class="fstat"><span class="flame${stUp ? " lit" : ""}">🔥</span><b>${a.streak}</b><small>${stUp ? (a.streak === 1 ? "Streak started!" : "Streak extended!") : "day streak"}</small></div>
      <div class="fstat"><b class="lv">Level ${lv.L}</b><div class="bar lvbar"><i style="width:${Math.round(100 * lv.into / lv.need)}%"></i></div><small>${lvUp ? "Level up!" : `${lv.need - lv.into} XP to level ${lv.L + 1}`}</small></div>
    </div>
    ${goalHit ? `<p class="fhi">🎯 Daily goal reached!</p>` : ""}${lvUp ? `<p class="fhi">🚀 You reached level ${lv.L}!</p>` : ""}
    ${run.newBadges.length ? `<div class="fbadges">${run.newBadges.map(x => `<span class="badge got"><span class="bi">${x.icon}</span><b>${esc(x.name)}</b></span>`).join("")}</div>` : ""}
  </div>`;
  return {html, after(){
    const el = root.querySelector(".xpn");
    if (el && !fxCalm()){ const to = +el.dataset.to, t0 = performance.now(), D = 900; const step = t => { const k = Math.min(1, (t - t0) / D); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
    if (big){ sfx("done"); confetti(pct === 100 ? 220 : 140); }
  }};
}

/* ---- the run's progress bar: it moves when an answer is checked (show() then draws the next question at the
   same width, so it never jumps), with a shine as it grows ---- */
function barTo(p){
  const i = root.querySelector(".runbar i"); if (!i) return;
  i.style.width = p + "%";
  if (fxCalm()) return;
  i.classList.remove("grow"); void i.offsetWidth; i.classList.add("grow");
}
/* the last answer is in: the bar flashes, sparkles fly from its end, a chime, then the results.
   The Continue button is spent at once, so a second tap or Enter can't open the results twice. */
function lessonDone(then){
  const r = run, go = document.getElementById("go");
  if (go) go.disabled = true;
  if (fxCalm()) return then();
  const bar = root.querySelector(".runbar");
  foot.hidden = true; root.classList.add("ending");
  sfx("finish");
  if (bar){
    bar.classList.add("done");
    const b = bar.getBoundingClientRect();
    confetti(60, {x:b.right - 6, y:b.top + b.height / 2, spread:7, life:1300});
  }
  root.insertAdjacentHTML("beforeend", `<div class="endflash" aria-live="polite">${motiSVG("right", {h:96})}<b>Lesson complete!</b></div>`);
  setTimeout(() => { root.classList.remove("ending"); if (run === r && view === "run") then(); }, 1300);
}

/* ---- results: this lesson's earlier scores, once there are two or more runs. One series, so no legend;
   the dashed line is the pass mark; each point says its run, date, level and score on hover or tap. ---- */
function histHTML(h){
  if (!h || h.length < 2) return "";
  const W = 440, H = 170, PL = 34, PR = 16, T = 16, B = 26, n = h.length;
  const x = i => PL + i * (W - PL - PR) / (n - 1), y = p => T + (100 - p) * (H - T - B) / 100;
  const pts = h.map(([t, p], i) => [x(i), y(p)]), path = pts.map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)},${b.toFixed(1)}`).join("");
  const last = h[n - 1][1], prev = h[n - 2][1], best = Math.max(...h.slice(0, -1).map(r => r[1])), d = last - prev;
  const trend = d > 0 ? `Up ${d} ${d === 1 ? "point" : "points"} on last time` : d < 0 ? `Down ${-d} ${d === -1 ? "point" : "points"} on last time` : "The same as last time";
  const tip = ([t, p, lv], i) => `Run ${i + 1} · ${new Date(t).toLocaleDateString(undefined, {day:"numeric", month:"short"})} · ${(LEVELS[lv] || L()).name} · ${p}%`;
  const ticks = [0, 50, 100].map(p => `<line x1="${PL}" x2="${W - PR}" y1="${y(p)}" y2="${y(p)}" class="hgrid"/><text x="${PL - 6}" y="${y(p) + 4}" text-anchor="end" class="hax">${p}</text>`).join("");
  const xs = n <= 8 ? h.map((_, i) => i) : [0, Math.floor((n - 1) / 2), n - 1];
  return `<div class="hist"><h3>Your runs of this lesson</h3><p class="note">${esc(trend)}${last > best ? ". A new best!" : `. Best before this: ${best}%.`} The dashed line is the ${PASS}% pass mark.</p>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Scores of your ${n} runs of this lesson, from ${h[0][1]}% to ${last}% now">
      ${ticks}<line x1="${PL}" x2="${W - PR}" y1="${y(PASS)}" y2="${y(PASS)}" class="hpass"/><text x="${PL - 6}" y="${y(PASS) + 4}" text-anchor="end" class="hax hpassl">${PASS}</text>
      <path d="${path}" class="hline" pathLength="1"/>
      ${pts.map(([a, b], i) => `<g class="hpt${i === n - 1 ? " now" : ""}"><title>${esc(tip(h[i], i))}</title><circle cx="${a}" cy="${b}" r="14" class="hhit"/><circle cx="${a}" cy="${b}" r="${i === n - 1 ? 6 : 4}" class="hdot"/></g>`).join("")}
      <text x="${pts[n - 1][0] - 10}" y="${pts[n - 1][1] + (last >= prev && last < 92 || last < 12 ? -12 : 22)}" text-anchor="end" class="hlab">${last}%</text>
      ${xs.map(i => `<text x="${x(i)}" y="${H - 5}" text-anchor="middle" class="hax">${i === n - 1 ? "now" : i + 1}</text>`).join("")}
    </svg></div>`;
}

/* ---- home: streak, today's goal, level, the week, and one button to carry on ---- */
function ringHTML(v, max, label){
  const r = 26, C = 2 * Math.PI * r, k = Math.min(1, v / max);
  return `<div class="ring${k >= 1 ? " full" : ""}"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" class="rbg"/><circle cx="32" cy="32" r="${r}" class="rfg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - k)).toFixed(1)}"/></svg><span><b>${v}</b>/${max}</span><small>${label}</small></div>`;
}
function nextUp(){
  const rp = reviewPool();
  if (rp.done.length && app.reviewDay !== today() && rp.missed.length + rp.due.length) return {label:"Daily review", sub:`${rp.missed.length + rp.due.length} due`, go:startReview};
  const u = UNITS.find(x => unlocked(x) && !passed(x));
  if (u){
    const s = ust(u), l = u._lessons.find(x => !x.test && !(x.needsAudio && !hasAudio()) && (s.best[x.id] || 0) < PASS) || u._lessons.find(x => x.test);
    return {label:l.title, sub:`Unit ${u.n}${l.test ? "" : ` · lesson ${u._lessons.indexOf(l) + 1}`}`, go:() => start(u, l.id)};
  }
  if (rp.done.length) return {label:"Daily review", sub:"a short mixed set", go:startReview};
  return null;
}
function heroHTML(){
  const st = streak(), t = xpOn(today()), g = goalXP(), lv = levelOf(xpTotal()), nx = nextUp(), d0 = today();
  const days = [...Array(7)].map((_, i) => d0 - 6 + i), wd = d => new Date(d * 86400000).toLocaleDateString(undefined, {weekday:"narrow", timeZone:"UTC"});
  const msg = t ? (t >= g ? "Goal done for today. Anything more is a bonus." : `${g - t} XP to today's goal.`)
    : st ? `Practise today to keep your ${st}-day streak.` : "Answer a question to start a streak.";
  // Moti: asleep until today's first answer (awake for someone who has never practised), happy once the goal is met
  const mood = !t && xpTotal() ? "rest" : t >= g ? "right" : "hello";
  return `<section class="hero">
    <div class="mhead">${motiSVG(mood, {h:84})}<p class="bubble">${esc(msg)}</p></div>
    <div class="frow">
      <div class="fstat"><span class="flame${t ? " lit" : ""}">🔥</span><b>${st}</b><small>day streak</small></div>
      ${ringHTML(t, g, "XP today")}
      <div class="fstat"><b class="lv">Level ${lv.L}</b><div class="bar lvbar"><i style="width:${Math.round(100 * lv.into / lv.need)}%"></i></div><small>${lv.into} / ${lv.need} XP</small></div>
    </div>
    <div class="week">${days.map(d => { const x = xpOn(d); return `<span class="day${x ? " on" : ""}${x >= g ? " met" : ""}${d === d0 ? " now" : ""}" title="${x} XP"><i>${x >= g ? "★" : x ? "🔥" : ""}</i><small>${wd(d)}</small></span>`; }).join("")}</div>
    ${nx ? `<button class="go cta" id="cont"><span>Continue</span><small>${nx.label.split(/\s+/).some(isHi) ? `<span class="hi" lang="hi">${esc(nx.label)}</span>` : esc(nx.label)} · ${esc(nx.sub)}</small></button>` : ""}
    <div class="goalrow"><span class="note">Daily goal</span><div class="seg" role="group" aria-label="Daily goal">${GOALS.map(x => `<button data-goal="${x.xp}" aria-pressed="${x.xp === g}" title="${x.name}">${x.xp} XP</button>`).join("")}</div></div>
  </section>`;
}
function wireHero(){
  const nx = nextUp(), c = document.getElementById("cont");
  if (c && nx) c.onclick = nx.go;
  root.querySelectorAll("[data-goal]").forEach(b => b.onclick = () => { app.goal = +b.dataset.goal; save(); home(); });
}

/* ---- effects: a fixed layer outside #app (which every render replaces) for toasts, a canvas for confetti ---- */
function fxLayer(){
  let el = document.getElementById("fx");
  if (!el){ el = document.createElement("div"); el.id = "fx"; el.setAttribute("aria-live", "polite"); document.body.appendChild(el); }
  return el;
}
function toast(html){
  const t = document.createElement("div"); t.className = "toast"; t.innerHTML = html;
  fxLayer().appendChild(t);
  setTimeout(() => t.classList.add("out"), 3200); setTimeout(() => t.remove(), 3700);
}
function confetti(n, o){
  if (fxCalm()) return;
  o = o || {};
  const cv = document.createElement("canvas"); cv.className = "confetti";
  const dpr = window.devicePixelRatio || 1, W = innerWidth, H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr; document.body.appendChild(cv);
  const x = cv.getContext("2d"); x.scale(dpr, dpr);
  const cols = ["#ff9a3c", "#ff3d7f", "#a24bf0", "#5a35b5", "#ffd23f", "#2ec4b6"];
  const sp = o.spread || 13, life = o.life || 2600;
  const ps = [...Array(n)].map(() => ({x:o.x != null ? o.x : W / 2 + (Math.random() - .5) * W * .3, y:o.y != null ? o.y : H * .35, vx:(Math.random() - .5) * sp, vy:-Math.random() * sp - 4, r:Math.random() * Math.PI, vr:(Math.random() - .5) * .4, w:6 + Math.random() * 6, h:4 + Math.random() * 6, c:cols[Math.floor(Math.random() * cols.length)]}));
  const t0 = performance.now();
  const step = t => {
    const age = t - t0; x.clearRect(0, 0, W, H);
    ps.forEach(p => { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.globalAlpha = Math.max(0, 1 - age / life); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
    if (age < life) requestAnimationFrame(step); else cv.remove();
  };
  requestAnimationFrame(step);
}
/* short synthesised blips (no files), kept under ~250 ms so they never talk over the Hindi that follows */
let actx = null;
function sfx(kind){
  if (!app.sfx) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === "suspended") actx.resume();
    const t = actx.currentTime + 0.02;
    const N = {right:[[659.3, 0, .09], [987.8, .07, .16]], wrong:[[233.1, 0, .12], [196, .1, .16]],
      combo:[[784, 0, .07], [1046.5, .06, .07], [1318.5, .12, .16]], badge:[[880, 0, .08], [1174.7, .08, .08], [1760, .16, .22]],
      done:[[523.3, 0, .13], [659.3, .12, .13], [784, .24, .13], [1046.5, .36, .4]],
      finish:[[1046.5, 0, .05], [1318.5, .04, .05], [1568, .08, .05], [2093, .12, .05], [2637, .16, .18]]}[kind];
    N.forEach(([f, at, dur]) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = kind === "wrong" || kind === "finish" ? "triangle" : "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + at); g.gain.linearRampToValueAtTime(kind === "wrong" ? .1 : .16, t + at + .012); g.gain.exponentialRampToValueAtTime(.0001, t + at + dur);
      o.connect(g); g.connect(actx.destination); o.start(t + at); o.stop(t + at + dur + .03);
    });
  } catch (e) {}
}
