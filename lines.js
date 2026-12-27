// Drawing how a setting moves through the song, dragging effects into order, and the reverb and echo that tracks share. motion.js holds the data.

// ---------- automation: points of [frame, value] on a track. The volume line is t.auto, everything else is in t.curves.
let lineKey = "vol";
const lineList = (t, k = lineKey) => (k === "vol" ? t.auto : t.curves?.[k]) || [];
function putLine(t, k, list) { if (k === "vol") { if (list.length) t.auto = list; else delete t.auto; return; } const c = { ...t.curves }; if (list.length) c[k] = list; else delete c[k]; if (Object.keys(c).length) t.curves = c; else delete t.curves; }
const OWN_FMT = { pan: v => Math.abs(v) < .03 ? "Center" : (v < 0 ? "L" : "R") + Math.round(Math.abs(v) * 100), sendRev: pct, sendDly: pct };
const effectOf = k => OWN_FMT[k] ? null : FX.find(f => [...f.knobs, ...(f.pro || [])].some(q => q.k === k || k === "airHigh" && q.k === "~shine"));
// The same limits and units as the setting's own control, so the line and the control always agree.
function lineDef(k = lineKey) {
  if (k === "vol") return { name: "Volume", short: "Volume", rest: () => 1, fmt: v => v < .001 ? "Off" : dB(20 * Math.log10(v)), y: gy, v: yg, home: 1 };
  const [, name, a, b, log] = CURVE_BY[k], f = effectOf(k), own = f && [...f.knobs, ...(f.pro || [])], q = own?.find(q => q.k === k), lab = (q || own?.find(q => q.k === "~shine"))?.label, lo = q ? Math.max(a, Math.min(q.min, q.max)) : a, hi = q ? Math.min(b, Math.max(q.min, q.max)) : b, H = () => LH - 14;
  return { name: lab ? f.tab + " " + lab.toLowerCase() : name, short: lab || name, fx: f, fmt: OWN_FMT[k] || q?.fmt || pct, rest: t => clamp(val(t, k), lo, hi), home: lo < 0 && hi > 0 ? 0 : null,
    y: v => 7 + H() * (1 - (log ? Math.log(clamp(v, lo, hi) / lo) / Math.log(hi / lo) : (clamp(v, lo, hi) - lo) / (hi - lo))), v: y => { const x = clamp(1 - (y - 7) / H(), 0, 1); return log ? lo * (hi / lo) ** x : lo + x * (hi - lo); } };
}
const linePath = (a, d, t, px, w) => a.length ? `M0 ${d.y(a[0][1]).toFixed(1)}` + a.map(p => `L${(p[0] * px).toFixed(1)} ${d.y(p[1]).toFixed(1)}`).join("") + `L${w} ${d.y(a.at(-1)[1]).toFixed(1)}` : `M0 ${d.y(d.rest(t)).toFixed(1)}L${w} ${d.y(d.rest(t)).toFixed(1)}`;
function autoLine(t, W, px) {
  const on = lineOn === t.id, k = on ? lineKey : "vol", a = lineList(t, k); if (!a.length && !on) return ""; const w = Math.min(W, 20000), d = lineDef(k);
  return `<div class="vl${on ? " on" : ""}" style="width:${w}px;left:${org}px${on && d.fx ? `;--lc:${d.fx.c}` : ""}"><svg width="${w}" height="${LH}" aria-hidden="true">${on && d.home !== null ? `<path class="mid" d="M0 ${d.y(d.home)}H${w}"/>` : ""}<path class="ln" d="${linePath(a, d, t, px, w)}"/></svg>${on ? a.map((p, i) => `<i data-p="${i}" style="left:${p[0] * px}px;top:${d.y(p[1])}px"><b>${d.fmt(p[1])}</b></i>`).join("") : ""}</div>`;
}
function lineDown(e, vl) {
  const t = song.tracks.find(t => t.id === lineOn), k = lineKey, d = lineDef(), px = z / spb(), r = vl.getBoundingClientRect(), dot = e.target.closest("[data-p]"), x0 = e.clientX, y0 = e.clientY, step = hold(); if (!t) return;
  if (!dot) { vl.onpointerup = v => { vl.onpointerup = null; if (Math.hypot(v.clientX - x0, v.clientY - y0) > 8) return; const f = Math.max(0, Math.round(snapTo((v.clientX - r.left) / px))), a = lineList(t); if (a.length >= POINTS) return toast(`${POINTS} points is the limit on one line`); step();
    const list = [...a.filter(p => p[0] !== f), [f, d.v(v.clientY - r.top)]].sort((p, q) => p[0] - q[0]); if (d.fx && !val(t, d.fx.on)) { setP(t, { [d.fx.on]: 1 }); toast(`${d.fx.type} is on`); } putLine(t, k, list); commit(); }; return; }
  const i = +dot.dataset.p, a = lineList(t).map(p => [...p]), o = [...a[i]]; let moved = false; dot.setPointerCapture(e.pointerId); dot.classList.add("mv");
  dot.onpointermove = v => { if (!moved && Math.hypot(v.clientX - x0, v.clientY - y0) < 5) return; moved = true; step(); const lo = i ? a[i - 1][0] + 480 : 0, hi = i < a.length - 1 ? a[i + 1][0] - 480 : 1e10, f = Math.abs(v.clientX - x0) < 8 ? o[0] : clamp(Math.round(snapTo(o[0] + (v.clientX - x0) / px)), lo, hi); let g = d.v(d.y(o[1]) + v.clientY - y0); if (d.home !== null && Math.abs(d.y(g) - d.y(d.home)) < 3) g = d.home;
    a[i] = [f, g]; putLine(t, k, a); sync(); dot.style.left = f * px + "px"; dot.style.top = d.y(g) + "px"; $("b", dot).textContent = d.fmt(g); $(".ln", vl).setAttribute("d", linePath(a, d, t, px, vl.offsetWidth)); };
  dot.onpointerup = dot.onpointercancel = () => { dot.onpointermove = null; tlDown.moved = Date.now(); if (!moved) { step(); putLine(t, k, a.filter((_, q) => q !== i)); } commit(); };
}
function lineTools(t) {
  const has = lineList(t).length, L = ["vol", "pan", ...(["vol", "pan"].includes(lineKey) ? [] : [lineKey])];
  return `<div class="lnb"><div class="lnk">${L.map(k => `<button data-line="${k}" class="${k === lineKey ? "on" : ""}" aria-pressed="${k === lineKey}">${lineDef(k).name}</button>`).join("")}<button data-a="curves">More${ic.down}</button></div>${has ? `<button data-a="lineclear">Clear</button>` : ""}<button class="dn" data-a="linedone">Done</button></div>${has ? "" : `<p class="vlp">Tap to add points and drag them. Tap a point to remove it.</p>`}`;
}
// Opens the line of one setting on a track, with that track in view.
function openLine(t, k) { lineOn = t.id; lineKey = k; sel = t.id; selClip = null; if (sheet) closeSheet(); else draw(); const tl = $(".tl"); if (tl) tl.scrollTop = song.tracks.indexOf(t) * LH; }
// Which setting to draw: what the track has on comes first.
const lineKeys = t => { const own = fxFor(t); return CURVES.map(c => c[0]).filter(k => OWN_FMT[k] || own.includes(effectOf(k))); };
let curveTab = "Track";
SHEETS.curves = (el, only) => { const t = tr(); if (!t) return; const K = lineKeys(t), groups = [["Track", null, ["vol", "pan", "sendRev", "sendDly"]], ...fxFor(t).map(f => [f.type, f, K.filter(k => effectOf(k) === f)])].filter(g => g[2].length).sort((a, b) => (b[1] ? +!!val(t, b[1].on) : 2) - (a[1] ? +!!val(t, a[1].on) : 2)); if (only) curveTab = groups.find(g => g[1]?.id === only)?.[0] || curveTab; const G = groups.find(g => g[0] === curveTab) || groups[0], used = g => g[2].some(k => lineList(t, k).length);
  return { title: "Automation", html: `<p class="note">Pick a setting on ${esc(t.name)}, then draw how it moves through the song.</p><div class="cvt">${groups.map(g => `<button data-cv="${g[1]?.id || ""}" class="${g === G ? "on" : ""}${used(g) ? " has" : ""}">${g[0]}</button>`).join("")}</div><div class="cvg" style="--c:${G[1]?.c || "#fff"}"><div>${G[2].map(k => `<button data-line="${k}" class="${lineList(t, k).length ? "has" : ""}">${lineDef(k).short}</button>`).join("")}</div></div>${G[1] && !val(t, G[1].on) ? `<p class="note">${G[0]} is off. Drawing a line turns it on.</p>` : ""}`,
    on(b) { const r = $(".cvt", b), o = $(".cvt .on", b); r.scrollLeft = curves.x || 0; if (o.offsetLeft + o.offsetWidth > r.scrollLeft + r.clientWidth) r.scrollLeft = o.offsetLeft - 60; r.onclick = e => { const q = e.target.closest("[data-cv]"); if (!q) return; curves.x = r.scrollLeft; curveTab = q.textContent; openSheet("curves"); }; } }; };
const curves = { x: 0 };

// A control whose setting is drawn as a line moves by itself while the song plays.
const curved = (t, k) => { k = k === "~shine" ? "airHigh" : k === "~comp" ? "compThr" : k; return t.curves?.[k]?.length ? k : null; };
const ride = (t, k, def) => { const c = curved(t, k); if (!c || k === "~comp") return def(); return curveAt(t.curves[c], Math.max(0, st[0]), CURVE_BY[c][4]); };

// ---------- effects in the order the sound goes through them
const FIXED = ["gate", "studio", "fit", "mic", "tune", "harm"];
const rank = (t, id) => { const i = FIXED.indexOf(id); return i >= 0 ? i - 100 : ORDERED.includes(id) ? fxOrder(t).indexOf(id) : 100; };
const inOrder = (t, L) => [...L].sort((a, b) => rank(t, a.id) - rank(t, b.id));
const canMove = id => ORDERED.includes(id);
function wireOrder(t, box, done) {
  const put = (id, L) => { const i = L.indexOf(id), a = fxOrder(t).filter(k => k !== id); edit(() => moveFx(t, id, i ? a.indexOf(L[i - 1]) + 1 : a.indexOf(L[1]))); done(); }, rows = () => [...box.querySelectorAll("[data-mv]")];
  box.querySelectorAll(".grip").forEach(g => { const row = g.closest("[data-mv]");
    g.onkeydown = e => { const d = { ArrowUp: -1, ArrowDown: 1 }[e.key], L = rows().map(r => r.dataset.mv), i = L.indexOf(row.dataset.mv); if (!d || !L[i + d]) return; e.preventDefault(); [L[i], L[i + d]] = [L[i + d], L[i]]; put(row.dataset.mv, L); };
    g.onpointerdown = e => { e.preventDefault(); g.setPointerCapture(e.pointerId); const R = rows(), from = R.indexOf(row), H = row.offsetHeight, y0 = e.clientY; let to = from; row.classList.add("up");
      g.onpointermove = v => { const dy = clamp(v.clientY - y0, -from * H, (R.length - 1 - from) * H); to = from + Math.round(dy / H); row.style.transform = `translateY(${dy}px)`; R.forEach((q, i) => { if (q !== row) q.style.transform = i > from && i <= to ? `translateY(${-H}px)` : i < from && i >= to ? `translateY(${H}px)` : ""; }); };
      g.onpointerup = g.onpointercancel = v => { g.onpointermove = g.onpointerup = g.onpointercancel = null; row.classList.remove("up"); if (to === from || v.type === "pointercancel") return R.forEach(q => (q.style.transform = "")); const L = R.map(q => q.dataset.mv); L.splice(to, 0, ...L.splice(from, 1)); put(row.dataset.mv, L); }; }; });
}

// ---------- shared reverb and echo: one of each for the whole song. Every track decides how much of itself goes in.
const BUSES = { rev: { name: "Reverb", fx: "rev", send: "sendRev", mix: "revMix", c: "#6d93ff" }, dly: { name: "Delay", fx: "dly", send: "sendDly", mix: "dlyMix", c: "#ff4db8" } };
const setBus = (k, o) => { song.buses = { ...song.buses, [k]: { p: { ...song.buses?.[k]?.p, ...o } } }; sync(); queueSave(); };
const busUsed = () => song.buses || song.tracks.some(t => val(t, "sendRev") > 0 || val(t, "sendDly") > 0 || t.curves?.sendRev || t.curves?.sendDly);
SHEETS.bus = (el, k) => { const B = BUSES[k]; if (!B) return; const f = FX.find(q => q.id === B.fx), get = q => busP(song, k)[q], skip = q => q.k !== B.mix, K = f.knobs.filter(skip), M = (f.pro || []).filter(skip), S = STYLES[B.fx], on = () => S.findIndex(([, p]) => Object.entries(p).every(([q, v]) => q === B.mix || Math.abs(get(q) - v) < .001)), users = song.tracks.filter(t => val(t, B.send) > 0);
  return { title: `Shared ${B.name.toLowerCase()}`, full: 1, cls: "pnl", bar: `<div class="pre"><button class="pn" data-a="mixer">Mixer</button></div><span class="ib"></span>`, foot: `<button class="play2" data-a="play" aria-label="Play or stop">${ic.play}</button><button class="big alt" data-a="mixer">Done</button>`,
    html: `<div class="fx" style="--p:${B.c};--c:${B.c}"><div class="fh"><h1 class="ttl">Shared ${B.name.toLowerCase()}</h1></div><div class="prs line">${S.map(([n], i) => `<button data-st="${i}" class="${i === on() ? "on" : ""}">${esc(n)}</button>`).join("")}</div><p class="hint">${users.length ? `Used by ${esc(users.map(t => t.name).join(", "))}` : `One ${B.name.toLowerCase()} for the whole song. Turn it up on a track to use it.`}</p><div class="bd"><div class="dials n${Math.min(4, K.length)}">${K.map(q => knobHTML(q, 0, 1)).join("")}</div>${k === "dly" ? `<div class="seg">${[["1/8", .5], ["1/8 dot", .75], ["1/4", 1], ["1/2", 2]].map(([n, v]) => `<button data-bt="${v}" class="${Math.abs(v - get("dlyBeats")) < .01 ? "on" : ""}">${n}</button>`).join("")}</div>` : ""}<h3>How much each track sends</h3><div class="knobs">${song.tracks.map(t => knobHTML(KN("s" + t.id, esc(t.name), 0, 1, pct))).join("")}</div>${M.length ? `<details class="mo"><summary>More settings</summary><div class="knobs">${M.map(q => knobHTML(q)).join("")}</div></details>` : ""}</div></div>`,
    on(b) { const lit = () => b.querySelectorAll("[data-st]").forEach((q, i) => q.classList.toggle("on", i === on())), P = [...K, ...M].map(q => wireKnob($(`[data-k="${q.k}"]`, b), q, () => get(q.k), v => { setBus(k, { [q.k]: v }); lit(); }, B.c)); song.tracks.forEach(t => wireKnob($(`[data-k="s${t.id}"]`, b), KN("s", t.name, 0, 1, pct, { def: 0 }), () => val(t, B.send), v => setP(t, { [B.send]: v }), B.c));
      b.addEventListener("click", e => { const d = e.target.closest("button")?.dataset || {}; if (d.st) { const p = { ...S[+d.st][1] }; delete p[B.mix]; snap(); setBus(k, p); openSheet("bus", k); } if (d.bt) { snap(); setBus(k, { dlyBeats: +d.bt }); openSheet("bus", k); } }); } }; };
const BK = ["rev", "dly"]; let sendView = false;
const busName = k => { const P = busP(song, k), S = STYLES[BUSES[k].fx].find(([, p]) => Object.entries(p).every(([q, v]) => q === BUSES[k].mix || Math.abs(P[q] - v) < .001)); return S ? S[0] : BUSES[k].name; };
// Inside an effect: the settings that follow a line, or a way to draw one.
function lineRow(t, f) {
  const K = lineKeys(t).filter(k => effectOf(k) === f), on = K.filter(k => lineList(t, k).length); if (!K.length) return "";
  if (on.length) return `<div class="lnr">${on.map(k => `<button data-line="${k}">${ic.auto}<span>${lineDef(k).name} follows a line</span><b>Edit</b></button>`).join("")}</div>`;
  return pro[f.id] || !f.pro ? `<div class="lnr"><button ${K.length === 1 ? `data-line="${K[0]}"` : `data-a="curves" data-only="${f.id}"`}>${ic.auto}<span>Automation</span></button></div>` : "";
}
const usesBus = (t, id) => { const B = BUSES[id]; return B && val(t, B.send) > 0 ? `Uses the shared ${B.name.toLowerCase()}` : ""; };
