// Small panels shared by several screens: the song map, the key panel and the quick fixes.
// ---------- the song map: a song's real tracks, clips and notes, drawn small. Home shows it for every song.
function songMap(s, rows, tall) {
  const T = s.tracks.filter(t => t.clips.length), end = Math.max(1, ...T.flatMap(t => t.clips.map(c => c.start + c.len))), L = T.slice(0, rows), W = 1000, R = 100, sp = 60 / s.bpm * SR, X = f => f / end * W, r = v => +v.toFixed(1); if (!L.length) return "";
  return `<svg class="map" viewBox="0 0 ${W} ${L.length * R}" preserveAspectRatio="none" aria-hidden="true">${L.map((t, i) => { const c0 = hue(t.color), y = i * R, G = tall ? 5 : 9; let n = 0;
    return `<g fill="${c0}">${t.clips.map(c => { const x = X(c.start), w = Math.max(4, X(c.len) - 3), box = `<rect x="${r(x)}" y="${y + G}" width="${r(w)}" height="${R - 2 * G}" opacity="${tall ? .24 : .8}"/>`; if (!tall) return box; const q = c.pat && s.pats?.[c.pat]; let d = "";
      if (q?.notes?.length) { const step = sp / 4, len = q.bars * 16 * step, P = q.notes.map(v => v[0]), lo = Math.min(...P), hi = Math.max(...P); for (let o = -((c.off || 0) % len); o < c.len && n < 700; o += len) for (const [p, at, l] of q.notes) { const a = o + at * step; if (a < 0 || a >= c.len || n++ > 700) continue; d += `M${r(x + X(a))} ${r(y + 84 - (hi > lo ? (p - lo) / (hi - lo) : .5) * 58)}h${r(Math.max(3, Math.min(X(l * step), X(c.len - a)) - 2))}`; } return box + `<path d="${d}" stroke="${c0}" stroke-width="9"/>`; }
      const v = s.wave || []; if (v.length) { const k = Math.max(1, Math.floor(w / 7)); for (let j = 0; j < k; j++) { const z = v[Math.min(v.length - 1, Math.floor((c.start + c.len * j / k) / end * v.length))], h = Math.max(3, z * .32); d += `M${r(x + 4 + j * 7)} ${r(y + 50 - h)}v${r(2 * h)}`; } } return box + `<path d="${d}" stroke="${c0}" stroke-width="4"/>`; }).join("")}</g>`; }).join("")}</svg>`;
}
const songFacts = s => [songLen(s) ? clock(songLen(s)) : "Empty", keyName(s.key, s.scale), Math.round(s.bpm) + " BPM"].join("  ·  ");

// ---------- the key panel: the key in big letters, a piano to pick it on, major or minor beside it. The tuning screen and the song's key share it.
const canFindKey = () => song.tracks.some(t => t.type !== "vocal" && t.clips.length);
function keyPanel(sc, all) {
  const on = SCALES[sc][1].map(n => (n + song.key) % 12), W = [0, 2, 4, 5, 7, 9, 11], find = canFindKey() ? `<button class="kpf" data-kfind aria-label="Listen to the beat and find the key">${ic.star}<span>Find key</span></button>` : "";
  return `<div class="kp${all ? " all" : ""}"><div class="kph"><button class="kpn" ${all ? `aria-disabled="true" tabindex="-1"` : "data-kopen"} aria-label="Key, ${keyName(song.key, sc)}${all ? "" : ". More scales"}"><small>Key</small><b>${keyRoot(song.key, sc)}</b><em>${SCALES[sc][0]}</em></button>${all ? "" : `<div class="seg">${[1, 0].map(i => `<button data-ks="${i}" class="${i === sc ? "on" : ""}" aria-pressed="${i === sc}">${SCALES[i][0]}</button>`).join("")}</div>`}${find}</div>
    <div class="kb kbk" role="group" aria-label="Pick the key">${PK.map(([n, , w]) => { const i = W.indexOf(w ? n : n - 1); return `<button data-kk="${n}" class="${w ? "w" : "k"}${on.includes(n) ? " in" : ""}${n === song.key ? " root" : ""}" aria-pressed="${n === song.key}" aria-label="${keyRoot(n, sc)}" style="left:calc(${w ? i / 7 * 100 : (i + 1) / 7 * 100 - 6.2}% + 1.5px);width:calc(${w ? 100 / 7 : 12.4}% - 3px)">${keyRoot(n, sc)}</button>`; }).join("")}</div>${all ? `<div class="kps">${SCALES.map((s, i) => `<button data-ks="${i}" class="${i === sc ? "on" : ""}" aria-pressed="${i === sc}">${s[0]}</button>`).join("")}</div>` : ""}</div>`;
}
// Listens to the beat, or to everything that isn't a vocal when there is no beat file.
async function findKey() {
  const src = L => [...new Set(L.flatMap(t => t.clips.map(c => c.src)).filter(i => i != null))], a = src(song.tracks.filter(t => t.type === "beat" || t.type === "keys")).slice(0, 8), r = await Host.analyze(a.length ? a : src(song.tracks.filter(t => t.type !== "vocal")));
  edit(() => { setKey(r.key, r.scale, "beat"); song.cents = Math.round(r.cents || 0); song.alt = r.conf < .7 ? r.alt || null : null; }); toast(`Sounds like ${keyName(r.key, r.scale)}`);
}
// Returns whether the tap was one of the panel's.
function keyTap(e, sc, again, from) {
  const q = e.target.closest("[data-kk],[data-ks],[data-kfind],[data-kopen]"); if (!q) return false; const d = q.dataset;
  if ("kopen" in d) { openSheet("key", from); return true; }
  if ("kfind" in d) { if (busy) return true; busy = true; q.disabled = true; $("span", q).textContent = "Listening"; findKey().catch(fail).finally(() => { busy = false; again(); }); return true; }
  snap(); setKey(d.kk ? +d.kk : song.key, d.ks ? +d.ks : sc, "me"); song.alt = null; commit(); again(); return true;
}

// ---------- quick fixes: one plain change each, on top of whatever sound the voice has. A second tap puts back what was there.
const fixList = () => typeof FIXES === "undefined" ? [] : FIXES, near = (a, b) => typeof b === "number" ? Math.abs((a ?? 0) - b) < 1e-3 : a === b;
const fixOn = (t, f) => Object.entries(f.p).every(([k, v]) => near(val(t, k), v));
function dropFix(t, f) { const was = t.fixes?.[f.name] || Object.fromEntries(Object.keys(f.p).map(k => [k, null])); for (const [k, v] of Object.entries(was)) v == null ? delete t.p[k] : (t.p[k] = v); if (t.fixes) { delete t.fixes[f.name]; if (!Object.keys(t.fixes).length) delete t.fixes; } }
function tapFix(t, f) {
  if (fixOn(t, f)) return dropFix(t, f); for (const o of fixList()) if (o !== f && f.slot && o.slot === f.slot && fixOn(t, o)) dropFix(t, o);
  (t.fixes ??= {})[f.name] = Object.fromEntries(Object.keys(f.p).map(k => [k, t.p[k] ?? null])); Object.assign(t.p, f.p);
}
const fixTiles = t => `<p class="note fxn2">One change each, on top of your sound. Stack as many as you like.</p><div class="fixs">${fixList().map((f, i) => `<button data-fix="${i}" aria-pressed="${fixOn(t, f)}"><span><b>${esc(f.name)}</b><small>${esc(f.hint)}</small></span><i>${ic.chk}</i></button>`).join("")}</div>`;
