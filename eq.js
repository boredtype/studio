// The EQ screen: one picture you work with your thumb. Pull a side in to cut the lows or the top, hold what is cut to hear it, tap a point to let it move with the voice.
const EQP = [["Low", "eqLow", "eqLowF"], ["Low mid", "eqMid", "eqMidF", "eqMidQ"], ["High mid", "eqPres", "eqPresF", "eqPresQ"], ["High", "eqAir", "eqAirF"], ["Point 5", "eqX1", "eqX1F", "eqX1Q"], ["Point 6", "eqX2", "eqX2F", "eqX2Q"]].map(([n, g, f, q], i) => ({ n, g, f, q, r: "eqR" + (i + 1), t: "eqT" + (i + 1) }));
const STEEP = [[1, "12", "Gentle"], [0, "24", "Normal"], [2, "48", "Steep"]], EQK = { lo: { n: "Low cut", f: "eqHpf", s: "eqHpSteep", hear: 1 }, hi: { n: "High cut", f: "eqLpf", s: "eqLpSteep", hear: 2 } };
let eqSel = "lo", eqHeld = null;   // what is picked: a point 0 to 5, or a cut. And what a finger holds to hear by itself: { t, k }
const cutOn = (t, k) => k === "lo" ? val(t, "eqHpf") > 20.5 : val(t, "eqLpf") < 19000, eqUsed = (t, i) => i < 4 || eqSel === i || val(t, EQP[i].g) !== 0 || val(t, EQP[i].r) !== 0;
const EQ_Q = [[.541, 1.307], [.7071], [.5098, .6013, .9, 2.5629]];   // the stages of each slope, as in the engine
// What the EQ does to each pitch, in dB, from the same filters the engine runs. `move` is how far each point has moved.
function eqShape(t, move) {
  const v = k => val(t, k), Q = [...EQ_Q[v("eqHpSteep")].map(q => bq.hp(Math.max(20, v("eqHpf")), q)), bq.sh(v("eqLowF"), v("eqLow"), false), bq.pk(v("eqMidF"), v("eqMidQ"), v("eqMid")), bq.pk(v("eqPresF"), v("eqPresQ"), v("eqPres")), bq.sh(v("eqAirF"), v("eqAir"), true), bq.pk(v("eqX1F"), v("eqX1Q"), v("eqX1")), bq.pk(v("eqX2F"), v("eqX2Q"), v("eqX2"))];
  if (cutOn(t, "hi")) Q.push(...EQ_Q[v("eqLpSteep")].map(q => bq.lp(v("eqLpf"), q)));
  const M = move ? EQP.map((p, i) => [i, v(p.f), p.q ? v(p.q) : 1, 10 ** ((move[i] || 0) / 20) - 1]).filter(m => m[3]) : [];
  return f => Q.reduce((a, b) => a + mag(b, f), 0) + M.reduce((a, [i, c, q, k]) => a + partMag(i, c, q, k, f), 0);
}
// Forward and Air are part of the EQ screen too. They lift quiet sound most and loud sound less, so the engine tells how loud the voice is there (m, h). Same sums as in the engine.
function airShape(t, m = 0, h = 0) {
  const F = val(t, "airOn") ? 2.1 * val(t, "airMid") * .05 / (.05 + m) : 0, H = val(t, "airOn") ? 5 * val(t, "airHigh") * .035 / (.035 + h) : 0; if (F + H < .001) return () => 0;
  const w0 = TAU * 4300 / SR, al = Math.sin(w0) / 1.1, c0 = Math.cos(w0), k = 1 - Math.exp(-TAU * 9500 / SR), over = (a, b, c, d) => { const n = c * c + d * d; return [(a * c + b * d) / n, (b * c - a * d) / n]; };
  return f => { const w = TAU * f / SR, c = Math.cos(w), s = Math.sin(w), c2 = Math.cos(2 * w), s2 = Math.sin(2 * w), b = over(al * (1 - c2), al * s2, 1 + al - 2 * c0 * c + (1 - al) * c2, 2 * c0 * s - (1 - al) * s2), l = over(k, 0, 1 - (1 - k) * c, (1 - k) * s); return 10 * Math.log10((1 + b[0] * F + (1 - l[0]) * H) ** 2 + (b[1] * F - l[1] * H) ** 2 + 1e-9); };
}
// A point that moves adds its own part of the sound back, louder or upside down. In analog terms, close enough to draw.
function partMag(i, c, q, k, f) { let re, im; if (i === 0) { const x = f / c, d = 1 + x * x; re = 1 / d; im = -x / d; } else if (i === 3) { const x = c / f, d = 1 + x * x; re = 1 / d; im = x / d; } else { const x = q * (f / c - c / f), d = 1 + x * x; re = 1 / d; im = -x / d; } return 10 * Math.log10((1 + k * re) ** 2 + (k * im) ** 2 + 1e-9); }
// Where a point starts to move: so the louder notes move it and the softer ones leave it alone. First a guess from the level, then from what this voice is really like.
const eqOver = (T, f) => { let i = 0; while (i < T.length - 2 && T[i + 1][0] < f) i++; const [a, b] = [T[i], T[i + 1]]; return a[1] + (b[1] - a[1]) * clamp(Math.log(f / a[0]) / Math.log(b[0] / a[0]), 0, 1); };
function eqStart(t, f) {
  const y = eqOver([[80, -21], [400, -21], [700, -23], [2000, -30], [3600, -33], [9500, -39], [14000, -43]], f); if (val(t, "fitOn")) return Math.round(y);
  const L = []; for (const c of t.clips) { const p = peaks[c.src]; if (!p) continue; for (let i = c.off >> 9; i < Math.min(p.length / 2, (c.off + c.len) >> 9); i += 4) { const m = Math.max(p[2 * i + 1], -p[2 * i]) * (c.gain ?? 1); if (m > .004) L.push(m); } } if (L.length < 20) return Math.round(y);
  L.sort((a, b) => a - b); return Math.round(clamp(y + 20 * Math.log10(L[Math.floor(L.length * .9)]) + 9.4, -60, 0));
}
const eqHeard = new Map(), eqSet = new Map();   // recording -> what its voice is like; track and point -> the start this set, so one set by hand is left alone
async function eqLearn(t, i) {
  const p = EQP[i], key = t.id + "." + i; if (eqSet.has(key) && eqSet.get(key) !== val(t, p.t)) return; const first = eqStart(t, val(t, p.f)); setP(t, { [p.t]: first }); eqSet.set(key, first);
  const c = t.clips.filter(c => !c.mute && !c.pat && !c.loop).sort((a, b) => b.len - a.len)[0]; if (!c || !Host.voice) return; const id = c.src + ":" + c.off; if (!eqHeard.has(id)) eqHeard.set(id, await Host.voice(c.src, c.off, Math.min(c.len, SR * 40)).catch(() => null));
  const q = eqHeard.get(id), f = val(t, p.f); if (!q || !song.tracks.includes(t) || val(t, p.t) !== first || !val(t, p.r)) return;
  const B = q.slice(2, 9), all = 10 * Math.log10(B.reduce((a, b) => a + 10 ** (b / 10), 0)), T = B.map((b, i) => [177 * 2 ** i, q[0] + b - all + [8, 10, 9, 10, 11, 12, 12][i]]), v = k => val(t, k);
  const fit = v("fitOn") ? v("fitGain") + [bq.sh(260, v("fitLow"), false), bq.pk(330, .8, v("fitMud")), bq.pk(3200, .7, v("fitClear")), bq.sh(7000, v("fitShine"), true)].reduce((a, b) => a + mag(b, f), 0) : 0, y = Math.round(clamp(eqOver(T, f) + 20 * Math.log10(c.gain || 1) + fit + eqShape(t)(f), -60, 0));
  setP(t, { [p.t]: y }); eqSet.set(key, y);
}
// The voice right before and right after the EQ, as the engine measured it, on the same scale as the line: three more dB at 8 kHz lifts both by the same height.
// The picture is set by the loudest part of what goes in, so turning the EQ never moves it, and tilted 3 dB an octave like the ear hears a voice.
const eqBand = Array.from({ length: 32 }, (_, i) => 40 * 450 ** ((i + .5) / 32)), eqLive = { a: new Float32Array(32).fill(-100), b: new Float32Array(32).fill(-100), out: new Float32Array(32).fill(-100), top: -100, o: -100 };
function eqHear(live) {
  const L = eqLive, tilt = i => 3 * Math.log2(eqBand[i] / 1000); let m = -200, n = -200;
  for (const [A, at] of [[L.a, 296], [L.b, 328], [L.out, 88]]) for (let i = 0; i < 32; i++) { const v = live ? st[at + i] ?? -100 : -100; A[i] += (v - A[i]) * (v > A[i] ? .5 : .14); }
  for (let i = 0; i < 32; i++) { m = Math.max(m, L.a[i] + tilt(i)); n = Math.max(n, L.out[i] + tilt(i)); } L.top += (m - L.top) * (m > L.top ? .3 : .006); L.o += (n - L.o) * (n > L.o ? .3 : .006); L.top = Math.max(L.top, -70); L.o = Math.max(L.o, -70);   // silence stays at the bottom
}
// Heights in pixels: the loudest part of what goes in stands 26 dB up.
const eqTall = (A, top, px, V) => A.map((v, i) => Math.max(0, (v + (V ? V(eqBand[i]) : 0) + 3 * Math.log2(eqBand[i] / 1000) - top + 26) * px));
function eqArea(g, w, B, H, col, fill, dash) {
  if (Math.max(...H) < 2) return; const P = new Path2D(); for (let x = 0; x <= w + 3; x += 3) { const y = Math.max(-4, B - bandAt(H, x / w)); x ? P.lineTo(x, y) : P.moveTo(x, y); }
  if (fill) { const F = new Path2D(P), q = g.createLinearGradient(0, 0, 0, B); F.lineTo(w, B); F.lineTo(0, B); q.addColorStop(0, col + "70"); q.addColorStop(1, col + "0a"); g.fillStyle = q; g.fill(F); } g.strokeStyle = col; g.lineWidth = 1.5; if (dash) g.setLineDash([2, 4]); g.stroke(P); g.setLineDash([]);
}
// What the EQ really does to the voice at one pitch right now, measured, not worked out. Null while there is nothing to measure.
const eqReal = (f, V) => { const x = LOGX(f), a = bandAt(eqLive.a.map(v => v + 200), x), b = bandAt(eqLive.b.map(v => v + 200), x); return !st[1] || a < 122 ? null : b - a + (V ? V(f) : 0); };
// The words above the finger: what you set, and under it what the whole EQ measures there while it plays. The two outer points work on everything below or above them.
const eqWhere = (i, f) => `${["below", "at", "at", "above", "at", "at"][i]} ${hz(f)}`; let eqSay = null;
function eqTold(t, e, i, far) {
  const p = EQP[i]; if (!p) return [`${EQK[e].n} ${cutOn(t, e) ? hz(val(t, EQK[e].f)) : "off"}`]; const f = val(t, p.f), g = val(t, p.g), r = eqReal(clamp(i === 0 ? f / 2 : i === 3 ? f * 2 : f, 60, 15000), airShape(t, st[83], st[198]));
  return [(far ? `${dB(g)} to ${dB(g + val(t, p.r))}` : dB(g)) + " " + eqWhere(i, f), r === null ? "" : `Whole EQ there, measured: ${dB(r)}`];
}
const eqMoves = t => val(t, "eqOn") && st[1] ? EQP.map((p, i) => st[154 + i] || 0) : null;
function eqPic(g, w, h, t, col, on, live, c) {
  const B = h - 14, top = h * .3, y0 = d => clamp(h / 2 - d * h / 44, 2, h + 6), lo = cutOn(t, "lo") ? LOGX(val(t, "eqHpf")) * w : 0, hi = cutOn(t, "hi") ? LOGX(val(t, "eqLpf")) * w : w, held = eqHeld?.t === t.id ? eqHeld.k : 0;
  hear(live); eqHear(live); eqSay?.(); const px = h / 44, AV = airShape(t, st[83], st[198]);
  if (!held) { g.globalAlpha = .5; eqArea(g, w, B, eqTall(OTHER.map((v, i) => v > .001 ? v * (78 + i * .6) - 78 - i * .6 : -200), eqLive.o, px), "#8a8a92"); g.globalAlpha = 1; } eqArea(g, w, B, eqTall(eqLive.b, eqLive.top, px, AV), col, true); g.globalAlpha = .6; if (on) eqArea(g, w, B, eqTall(eqLive.a, eqLive.top, px), "#ffffff", false, true); g.globalAlpha = 1; if (!held) clash(g, w, B, top, c); grid(g, w, h); for (const d of [12, 6, -6, -12]) LB(g, (d > 0 ? "+" : "") + d, w / 2, h / 2 - d * h / 44 + 4, "center", "#6f6e78");
  if (on) for (const [a, b, k] of [[0, lo, 1], [hi, w, 2]]) if (b - a > 1) { g.fillStyle = held === k ? col + "38" : "#000000b8"; g.fillRect(a, 0, b - a, h); g.save(); g.beginPath(); g.rect(a, 0, b - a, h); g.clip(); g.strokeStyle = held === k ? "#ffffff30" : "#ffffff12"; g.lineWidth = 1; g.beginPath(); for (let x = a - h; x < b; x += 9) { g.moveTo(x, h); g.lineTo(x + h, 0); } g.stroke(); g.restore(); g.fillStyle = held === k ? "#fff" : col; g.fillRect((k === 1 ? b : a) - 1, 0, 2, h); }
  if (held) { const p = EQP[held - 3]; if (p) { const x = LOGX(val(t, p.f)) * w, G = g.createLinearGradient(x - w * .16, 0, x + w * .16, 0); G.addColorStop(0, col + "00"); G.addColorStop(.5, col + "55"); G.addColorStop(1, col + "00"); g.fillStyle = G; g.fillRect(x - w * .16, 0, w * .32, h); } g.font = "600 13px Hanken Grotesk,sans-serif"; const T = held < 3 ? "Only what you cut" : "Only this part", n = g.measureText(T).width; g.fillStyle = "#fff"; g.beginPath(); g.roundRect(w / 2 - n / 2 - 12, 10, n + 24, 28, 14); g.fill(); g.fillStyle = "#17171a"; g.textAlign = "center"; g.fillText(T, w / 2, 28.5); g.textAlign = "left"; }
  const far = EQP.map(p => val(t, p.r)), E = eqShape(t, eqMoves(t)), V = AV, F = f => E(f) + V(f), Q = airShape(t);
  if (on && far.some(Boolean)) { const S0 = eqShape(t), X0 = eqShape(t, far), S = f => S0(f) + Q(f), X = f => X0(f) + Q(f); g.beginPath(); for (let x = 0; x <= w + 3; x += 3) { const y = y0(S(20 * 1000 ** (x / w))); x ? g.lineTo(x, y) : g.moveTo(x, y); } for (let x = Math.ceil(w / 3) * 3; x >= 0; x -= 3) g.lineTo(x, y0(X(20 * 1000 ** (x / w)))); g.closePath(); g.fillStyle = col + "2e"; g.fill(); g.setLineDash([4, 5]); g.beginPath(); for (let x = 0; x <= w + 3; x += 3) { const y = y0(X(20 * 1000 ** (x / w))); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = col; g.lineWidth = 1.5; g.stroke(); g.setLineDash([]); }
  g.shadowColor = col; g.shadowBlur = thin ? 0 : 14; curve(g, w, h, F, on ? "#fff" : "#8a8a92"); g.shadowBlur = 0;
  if (on) EQP.forEach((p, i) => { if (!far[i]) return; const x = clamp(LOGX(val(t, p.f)), .03, .97) * w, a = y0(val(t, p.g)), b = y0(val(t, p.g) + far[i]), m = y0(val(t, p.g) + (st[1] ? st[154 + i] || 0 : 0)); g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.moveTo(x, a); g.lineTo(x, b); g.stroke(); if (Math.abs(m - a) > 1) { g.strokeStyle = "#fff"; g.lineWidth = 4; g.beginPath(); g.moveTo(x, a); g.lineTo(x, m); g.stroke(); } });
}
// ---------- the handles, and the line under the picture that says what is picked
const eqHandles = () => EQP.map((_, i) => `<i class="hdl" data-e="${i}">${i + 1}</i><i class="hdl far" data-e="f${i}"></i>`).join("") + ["lo", "hi"].map(k => `<i class="hdl edge ${k}" data-e="${k}">${ic.next}</i>`).join("");
const eqSays = t => { const v = k => val(t, k), k = EQK[eqSel]; if (k) return [k.n, cutOn(t, eqSel) ? hz(v(k.f)) : "Off, pull it in"]; const p = EQP[eqSel], r = v(p.r); return [p.n, r ? `${hz(v(p.f))}, ${dB(Math.round(v(p.g))).replace(".0", "").replace(" dB", "")} to ${dB(Math.round(v(p.g) + r)).replace(".0", "")}` : `${hz(v(p.f))}, ${dB(v(p.g))}`]; };
const eqLine = t => { const k = EQK[eqSel], [n, s] = eqSays(t), free = !eqUsed(t, 4) || !eqUsed(t, 5); return `<button class="eqn" data-eqx aria-expanded="${!!pro.eq}" aria-label="${n}, exact numbers"><b>${n}${ic.down}</b><span>${s}</span></button>${k ? `<div class="seg eqs" role="group" aria-label="How steep">${STEEP.map(([v, d, name]) => `<button data-eqs="${v}" class="${val(t, k.s) === v ? "on" : ""}" aria-pressed="${val(t, k.s) === v}" aria-label="${name}, ${d} dB per octave">${name}</button>`).join("")}</div>` : `<button class="eqm" role="switch" data-eqm aria-checked="${val(t, EQP[eqSel].r) !== 0}">Moves with voice</button>`}${free ? `<button class="eqa" data-eqa aria-label="Add a point">${ic.plus}</button>` : ""}`; };
// Settings of the picked thing, for exact numbers.
const eqIs = i => () => eqSel === i, eqDyn = i => t => eqSel === i && val(t, "eqR" + (i + 1)) !== 0;
const EQ_PRO = () => [KN("eqHpf", "Low cut", 20, 800, v => v < 20.5 ? "Off" : hz(v), { curve: 2, when: eqIs("lo") }), KN("eqLpf", "High cut", 1000, 20000, v => v >= 19000 ? "Off" : hz(v), { log: 1, when: eqIs("hi") }),
  ...EQP.flatMap((p, i) => { const [a, b] = [[40, 600], [150, 2500], [800, 12000], [4000, 16000], [20, 20000], [20, 20000]][i]; return [KN(p.f, "Frequency", a, b, hz, { log: 1, when: eqIs(i) }), KN(p.g, "Gain", -18, 18, dB, { mid: 1, when: eqIs(i) }), ...(p.q ? [KN(p.q, "Width (Q)", .2, i > 3 ? 24 : 8, v => v.toFixed(1), { log: 1, when: eqIs(i) })] : []), KN(p.r, "Moves up to", -18, 18, dB, { mid: 1, when: eqDyn(i) }), KN(p.t, "Reacts above", -60, 0, dB, { when: eqDyn(i), tip: "Lower reacts to more of the voice" })]; }), KN("~forward", "Presence", 0, 1, pct)];
// What each handle turns, left to right and up and down.
const eqTurns = e => { if (EQK[e]) return { x: e === "lo" ? HZ("eqHpf", 20, 800) : HZ("eqLpf", 1000, 20000) }; const far = e[0] === "f", i = +e.replace("f", ""), R = [[40, 600], [150, 2500], [800, 12000], [4000, 16000], [20, 20000], [20, 20000]][i], p = EQP[i]; return far ? { far: p } : { x: HZ(p.f, ...R), y: DB(p.g) }; };
function eqMarks(t, el) {
  el.querySelectorAll(".hdl").forEach(h => { const e = h.dataset.e, k = EQK[e]; if (k) { const on = cutOn(t, e), x = LOGX(val(t, k.f)); h.style.left = `clamp(24px,${on ? x * 100 : e === "lo" ? 0 : 100}%,calc(100% - 24px))`; h.classList.toggle("off", !on); h.classList.toggle("cur", eqSel === e); return; }
    const far = e[0] === "f", i = +e.replace("f", ""), p = EQP[i], r = val(t, p.r); h.hidden = far ? !r : !eqUsed(t, i); if (h.hidden) return; h.style.left = clamp(LOGX(val(t, p.f)), .03, .97) * 100 + "%"; h.style.top = clamp(.5 - (val(t, p.g) + (far ? r : 0)) / 44, .05, .95) * 100 + "%"; h.classList.toggle("cur", eqSel === i && !far); });
  const s = eqSays(t), n = $(".eqn span", el); if (n && n.textContent !== s[1]) n.textContent = s[1];
}
function eqHold(t, k) { const was = eqHeld?.k || 0; if (was === (k || 0)) return; eqHeld = k ? { t: t.id, k } : null; sync(); }
// api: own() the sound is theirs now, wake() switches the EQ on, all() repaints, re() rebuilds, dock() after a change.
function eqWire(t, el, pic, api) {
  const line = $(".eqr", el), pick = e => { if (eqSel === e) return; eqSel = e; if (pro.eq) return api.re(); line.innerHTML = eqLine(t); eqMarks(t, el); };
  pic.onpointerdown = e => {
    if (e.target.closest("button")) return; e.stopPropagation(); const r = pic.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
    let best = null, d = 44; for (const h of pic.querySelectorAll(".hdl")) { if (h.hidden) continue; const q = Math.hypot(px - h.offsetLeft, py - h.offsetTop) * (h.classList.contains("cur") ? .8 : 1); if (q < d) { d = q; best = h.dataset.e; } }
    if (!best) { const x = px / r.width; if (cutOn(t, "lo") && x < LOGX(val(t, "eqHpf"))) best = "lo"; else if (cutOn(t, "hi") && x > LOGX(val(t, "eqLpf"))) best = "hi"; else return; }
    pic.setPointerCapture(e.pointerId); const h = pic.querySelector(`[data-e="${best}"]`), id = EQK[best] ? best : +best.replace("f", ""), q = eqTurns(best), step = hold(), y0 = q.far ? val(t, q.far.g) + val(t, q.far.r) : q.y?.f(val(t, q.y.k)), x0 = q.x?.f(val(t, q.x.k)); let on = false, mine = false; h.classList.add("mv"); const moved = eqSel !== id; if (!pro.eq) pick(id);
    const wait = setTimeout(() => { if (EQK[best] && !cutOn(t, best)) return; if (!val(t, "eqOn")) return; unRaw(); eqHold(t, EQK[best]?.hear || 3 + id); if (!st[1] && t.clips.length) { mine = true; const c = t.clips.filter(c => !c.mute).sort((a, b) => a.start - b.start), at = c.find(c => st[0] < c.start + c.len) || c[0]; if (at && !(st[0] >= at.start && st[0] < at.start + at.len)) seek(at.start); play(); } }, 280);
    pic.onpointermove = v => { const dx = v.clientX - e.clientX, dy = v.clientY - e.clientY; if (!on && Math.hypot(dx, dy) < 5) return; if (!on) { on = true; if (!eqHeld) clearTimeout(wait); step(); api.own(); api.wake(); }
      if (q.far) { const g = val(t, q.far.g), to = clamp(y0 - dy / r.height * 44, -18, 18) - g; setP(t, { [q.far.r]: Math.abs(to) < .5 ? .5 * Math.sign(to || -1) : clamp(to, -18, 18) }); } else { const o = { [q.x.k]: q.x.i(clamp(x0 + dx / r.width, 0, 1)) }; if (best === "lo" && o.eqHpf < 24) o.eqHpf = 20; if (best === "hi" && o.eqLpf > 18500) o.eqLpf = 20000; if (q.y) o[q.y.k] = q.y.i(clamp(y0 + dy / r.height, 0, 1)); setP(t, o); } api.all(); eqSay = () => sayAt(v.clientX, v.clientY, ...eqTold(t, best, id, q.far)); eqSay(); };
    pic.onpointerup = pic.onpointercancel = () => { clearTimeout(wait); eqSay = null; pic.onpointermove = pic.onpointerup = pic.onpointercancel = null; h.classList.remove("mv"); const held = !!eqHeld; eqHold(t, 0); if (mine) stop(); if (on && EQP[id] && !q.far && val(t, EQP[id].r) && Math.abs(q.x.f(val(t, q.x.k)) - x0) > .02) eqLearn(t, id); if (on) api.dock(); if (moved || !on && !held) pick(id); };
  };
  line.onclick = e => { const b = e.target.closest("button"); if (!b) return; e.stopPropagation(); const d = b.dataset, put = o => { snap(); api.own(); api.wake(); setP(t, o); };
    if ("eqx" in d) { pro.eq = !pro.eq; return api.re(); } if ("eqs" in d) put({ [EQK[eqSel].s]: +d.eqs }); if ("eqm" in d) { const p = EQP[eqSel], on = val(t, p.r) !== 0, g = val(t, p.g); put(on ? { [p.r]: 0 } : { [p.r]: g <= -12 ? 6 : -6 }); if (!on) { eqSet.delete(t.id + "." + eqSel); eqLearn(t, eqSel).then(() => el.isConnected && api.all()); } }
    if ("eqa" in d) { const i = eqUsed(t, 4) ? 5 : 4; put({ [EQP[i].g]: 0, [EQP[i].f]: i === 4 ? 700 : 2000 }); eqSel = i; } if (pro.eq) return api.re(); line.innerHTML = eqLine(t); api.all(); };
  eqMarks(t, el);
}
// The tube EQ and the desk channel, worked out as in engine/tone.h.
function tubeShape(t) {
  const v = k => val(t, k), F = [], c = 2 * SR, q = c * c, hill = (f, a, w, s = 1) => { if (a < .001) return; const [d, N] = tubHill(a, w); F.push(bell(f, clamp(10 ** (d / 40) * 3160 / Math.max(N, 1), .25, 4), s * d)); };
  { const b = v("tubLow"), u = v("tubCut"), B = 8200 * b * b, A = 110000 * u ** 3, t2 = B * 28e-6 / v("tubLowF"), t1 = A * 1e-6 / v("tubLowF"), n0 = (1000 + B) * 11, n1 = (1000 * t2 + (1000 + B) * t1) * 11, n2 = 1000 * t1 * t2 * 11, d0 = 11000 + A + B, d1 = 11000 * (t1 + t2) + A * t2 + B * t1, d2 = 11000 * t1 * t2; F.push(bq.nz(n0 + n1 * c + n2 * q, 2 * n0 - 2 * n2 * q, n0 - n1 * c + n2 * q, d0 + d1 * c + d2 * q, 2 * d0 - 2 * d2 * q, d0 - d1 * c + d2 * q)); }
  hill(v("tubHiF"), v("tubHi"), v("tubWide")); hill(v("tubBodyF"), v("tubBody"), .75); hill(v("tubDipF"), v("tubDip"), .75, -1); hill(v("tubBiteF"), v("tubBite") * .9, .75);
  const T = 6.2 * v("tubTop") ** 2 / (TAU * v("tubTopF")); if (T > 0) { const a = Math.exp(-1 / (T * SR)), m = 1 / Math.sqrt(1 + (Math.PI * SR * T) ** 2), p = 1 - a, r = m * (1 + a); F.push([(p + r) / 2, (p - r) / 2, 0, -a, 0]); }
  return f => F.reduce((a, b) => a + mag(b, f), 0);
}
function deskShape(t) {
  const v = k => val(t, k), F = [], tight = d => .55 + .075 * Math.abs(d), hp = v("conHpf"); if (hp > 16.5) { const a = Math.exp(-TAU * hp / SR); F.push(bq.hp(hp, 1), [(1 + a) / 2, -(1 + a) / 2, 0, -a, 0]); }
  F.push(shelf(v("conLowF"), v("conLow"), false), bell(v("conLowF") * 2.3, .9, -.13 * v("conLow")), bell(v("conMudF"), tight(v("conMud")), v("conMud")), bell(v("conBiteF"), tight(v("conBite")), v("conBite")), shelf(v("conAirF"), v("conAir"), true), bell(v("conAirF") / 2.3, .9, -.13 * v("conAir")));
  return f => F.reduce((a, b) => a + mag(b, f), 0);
}
