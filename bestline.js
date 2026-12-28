// Best lines: every take of the same part, cut into lines at the breaths. A tap puts one line from one take into the song, a swipe takes several.
// The clips are joined with short crossfades, so nobody has to split anything first.
const XF = 576, LINE = { min: SR * .35, long: SR * 6, row: SR * 9 };   // 12 ms, and how short and long a line and a row may be
// The takes sung over the same stretch as this one, moved along if its clip was moved.
function samePart(home, k0, shift = 0) {
  const part = new Set([k0]); for (let grew = true; grew;) { grew = false; for (const k of home.takes) if (!part.has(k) && [...part].some(q => Math.min(q.start + q.len, k.start + k.len) - Math.max(q.start, k.start) > SR * .5)) { part.add(k); grew = true; } }
  const L = home.takes.filter(k => part.has(k) && peaks[k.src]).map(k => ({ ...k, start: k.start + shift })); return { L, from: Math.min(...L.map(k => k.start)), to: Math.max(...L.map(k => k.start + k.len)) };
}
// How loud a take is around one moment of the song, against its own loudest.
function takeLoud(k) { const P = peaks[k.src], a = Math.floor(k.off / 512), n = Math.ceil(k.len / 512), v = new Float32Array(n); let top = 1e-4; for (let i = 0; i < n; i++) { v[i] = Math.max(P[2 * (a + i) + 1] || 0, -(P[2 * (a + i)] || 0)); top = Math.max(top, v[i]); } return f => { const i = Math.floor((f - k.start) / 512); return i < 0 || i >= n ? 0 : v[i] / top; }; }
// Where one line ends and the next begins: the quietest moment of every breath, in all takes at once. A line without a breath is cut at its softest spot.
function linesOf({ L, from, to }) {
  const at = L.map(takeLoud), n = Math.ceil((to - from) / 512), E = Float32Array.from({ length: n }, (_, i) => at.reduce((m, f) => m + f(from + i * 512), 0) / L.length), S = E.map((_, i) => { let s = 0, c = 0; for (let j = Math.max(0, i - 4); j <= Math.min(n - 1, i + 4); j++) { s += E[j]; c++; } return s / c; }), cuts = [];
  for (let i = 0; i < n;) { if (S[i] >= .1) { i++; continue; } let j = i; while (j < n && S[j] < .1) j++; if ((j - i) * 512 > SR * .12 && i && j < n) { let b = i; for (let q = i; q < j; q++) if (S[q] < S[b] - 1e-6 || S[q] < S[b] + 1e-6 && Math.abs(q - (i + j) / 2) < Math.abs(b - (i + j) / 2)) b = q; cuts.push(b); } i = j; }
  const all = [0]; for (const c of [...cuts, n]) { const far = c - all.at(-1); if (far * 512 < LINE.min && c !== n) continue; if (far * 512 < LINE.min && all.length > 1) all.pop(); while ((c - all.at(-1)) * 512 > LINE.long) { const a = all.at(-1), lo = a + Math.round(SR * 1.5 / 512), hi = Math.min(c - Math.round(SR * 1.5 / 512), a + Math.round(LINE.long / 512)); let b = lo; for (let q = lo; q <= hi; q++) if (S[q] < S[b]) b = q; all.push(b); } all.push(c); }
  return all.map((c, i) => i === all.length - 1 ? to : from + c * 512);
}
// Which take is heard over most of a stretch. `null` where nothing plays.
function heardIn2(t, a, b, L) { let best = null, most = 0; for (const k of L) { let s = 0; for (const c of t.clips) if (!c.mute && isTake(c, k)) s += Math.max(0, Math.min(b, c.start + c.len) - Math.max(a, c.start)); if (s > most) { most = s; best = k; } } return most > (b - a) * .4 ? best : null; }
// Puts take k into the song from a to b.
function pickLine(t, k, a, b) {
  a = Math.max(a, k.start); b = Math.min(b, k.start + k.len); if (b - a < SR * .05) return false; const id = newClip(), near = (x, y) => Math.abs(x - y) <= XF + 2;
  const L = t.clips.flatMap(c => cutOut(c, a, b, id)).filter(c => c.len > XF * 1.5 || !(near(c.start, b) || near(c.start + c.len, a))), left = L.find(c => c.start + c.len === a), right = L.find(c => c.start === b), room = c => (peaks[c.src]?.length || 0) * 256 - c.off - c.len;
  const n = { id, src: k.src, start: a, off: a - k.start + k.off, len: b - a, gain: k.gain, name: "Take " + k.n, tk: k.n, fi: XF >> 1, fo: XF >> 1 };
  if (left) { if (!flipped(left) && room(left) > XF) { left.len += XF; left.fo = XF; n.fi = XF; } else left.fo = XF >> 1; }
  if (right) { right.fi = XF; if (k.off + k.len - n.off - n.len > XF) { n.len += XF; n.fo = XF; } }
  // Two neighbors from the same take become one clip again.
  const out = []; for (const c of [...L, n].sort((p, q) => p.start - q.start)) { const p = out.at(-1), whole = p && p.src === c.src && p.tk === c.tk && p.gain === c.gain && !flipped(p) && !flipped(c) && !p.mute === !c.mute && !p.loop && !c.loop && p.start - p.off === c.start - c.off && c.start <= p.start + p.len; if (whole) { p.len = Math.max(p.start + p.len, c.start + c.len) - p.start; p.fo = c.fo; if (c.fx) p.fx = [...new Map([...(p.fx || []), ...c.fx].map(f => [JSON.stringify(f), f])).values()]; if (c.notes) p.notes = [...new Map([...(p.notes || []), ...c.notes].map(f => [JSON.stringify(f), f])).values()]; } else out.push(c); }
  for (const c of out) delete c.reg; t.clips = out; return true;
}
const canBest = (home, k, shift) => !!home && !!k && samePart(home, k, shift).L.length > 1;
SHEETS.lines = (el, arg) => {
  const home = song.tracks.find(t => t.id === arg?.t) || tr(), k0 = home?.takes?.find(k => k.n === arg?.k) || home?.takes?.at(-1); if (!k0) return; const part = samePart(home, k0, arg?.shift || 0), { L, from, to } = part, cuts = linesOf(part), rows = [], list = L.slice().sort((p, q) => p.n - q.n);
  for (let i = 0; i + 1 < cuts.length; i++) { const r = rows.at(-1); if (r && cuts[i + 1] - cuts[r[0]] <= LINE.row) r.push(i); else rows.push([i]); }
  return { title: "Best lines", full: 1, play: 1, foot: `<button class="big" data-a="done">${ic.chk} Done</button>`, html: `<p class="note">Tap a line to use it from that take. Swipe to use several. They are blended together for you.</p>${rows.map(r => `<div class="bl"><span class="blt">${clock(cuts[r[0]] / SR)}</span>${list.map(k => `<div class="blr" data-n="${k.n}"><button class="bln" data-row="${r[0]}.${r.at(-1)}" aria-label="Use take ${k.n} for this whole row">${k.n}</button><div class="blc">${r.map(i => { const a = Math.max(cuts[i], k.start), b = Math.min(cuts[i + 1], k.start + k.len), none = b - a < SR * .1; return `<button data-i="${i}" style="flex:${cuts[i + 1] - cuts[i]}" ${none ? "disabled" : ""} aria-label="Take ${k.n}, line ${i + 1}"><canvas></canvas></button>`; }).join("")}</div></div>`).join("")}</div>`).join("")}`,
    on(b) {
      b.style.setProperty("--c", hue(home.color)); b.style.setProperty("--bh", clamp((b.clientHeight - 80 - rows.length * 42) / (rows.length * list.length) - 4, 44, 64) + "px"); const cell = (n, i) => $(`.blr[data-n="${n}"] [data-i="${i}"]`, b);
      const paint = () => { for (const k of list) { const P = peaks[k.src]; for (let i = 0; i + 1 < cuts.length; i++) { const q = cell(k.n, i), on = heardIn2(home, cuts[i], cuts[i + 1], L)?.n === k.n; q.classList.toggle("on", on); q.setAttribute("aria-pressed", on); const c = q.firstChild, w = c.width = Math.max(8, Math.round(q.clientWidth * 2)), h = c.height = 76, g = c.getContext("2d"); g.fillStyle = getComputedStyle(q).color; const f0 = cuts[i], per = (cuts[i + 1] - f0) / w; for (let x = 0; x < w; x += 5) { let m = 0; const s = (f0 + x * per - k.start + k.off) / 512, e = s + Math.max(1, 5 * per / 512); if (s * 512 >= k.off && s * 512 < k.off + k.len) for (let y = Math.floor(s); y < e; y++) m = Math.max(m, P[2 * y + 1] || 0, -(P[2 * y] || 0)); m = tallOf(m); g.fillRect(x, h / 2 - m * 34, 3, Math.max(2, m * 68)); } } } }; paint();
      const use = (n, i, j) => { const k = L.find(q => q.n === n), was = clone(song); let done = false; [i, j] = [Math.min(i, j), Math.max(i, j)]; done = pickLine(home, k, cuts[i], cuts[j + 1]); if (!done) return; keepUndo(was); commit(); paint(); seek(Math.max(0, cuts[i] - SR * .6)); play(); };
      let drag = null; const under = e => document.elementFromPoint(e.clientX, e.clientY)?.closest?.("[data-i]"), show = () => b.querySelectorAll("[data-i]").forEach(q => q.classList.toggle("pick2", !!drag && q.closest(".blr").dataset.n === String(drag.n) && +q.dataset.i >= Math.min(drag.i, drag.j) && +q.dataset.i <= Math.max(drag.i, drag.j)));
      b.addEventListener("pointerdown", e => { const q = e.target.closest("[data-i]"); if (!q || q.disabled) return; drag = { n: +q.closest(".blr").dataset.n, i: +q.dataset.i, j: +q.dataset.i }; q.releasePointerCapture?.(e.pointerId); show(); });
      b.addEventListener("pointermove", e => { if (!drag) return; const q = under(e); if (q && q.closest(".blr").dataset.n === String(drag.n) && !q.disabled && +q.dataset.i !== drag.j) { drag.j = +q.dataset.i; show(); } });
      b.addEventListener("pointerup", () => { if (!drag) return; const d = drag; drag = null; show(); use.at = performance.now(); use(d.n, d.i, d.j); }); b.addEventListener("pointercancel", () => { drag = null; show(); });
      b.addEventListener("click", e => { const r = e.target.closest("[data-row]"), q = e.target.closest("[data-i]"); if (r) { const [i, j] = r.dataset.row.split(".").map(Number); return use(+r.parentNode.dataset.n, i, j); } if (q && !q.disabled && performance.now() - (use.at || -1e9) > 400) use(+q.closest(".blr").dataset.n, +q.dataset.i, +q.dataset.i); });
      const roll = () => { if (!b.isConnected) return; const p = st[1] ? st[0] : -1, i = p < 0 ? -1 : cuts.findIndex((c, j) => p >= c && p < cuts[j + 1]); if (i !== roll.i) { roll.i = i; b.querySelectorAll("[data-i]").forEach(q => q.classList.toggle("now", +q.dataset.i === i && q.classList.contains("on"))); } requestAnimationFrame(roll); }; roll();
    } };
};
