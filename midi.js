// Drums and notes as a standard MIDI file, so a beat can go on in any other studio app. One track for each of the song's, laid out as they play.
const PADNOTE = [36, 38, 39, 42, 46, 37, 63, 45, 35, 40, 75, 44, 49, 70, 64, 55];   // our sixteen pads on the drum notes everyone agrees on
const midiTracks = () => song.tracks.map(t => [t, t.clips.filter(c => !c.mute && c.pat && song.pats?.[c.pat] && !song.pats[c.pat].chop)]).filter(x => x[1].length);
function midiFile() {
  const PPQ = 480, tick = f => Math.round(f / spb() * PPQ), bar = spb() * 4, L = midiTracks(), first = Math.min(...L.flatMap(x => x[1].map(c => c.start))), zero = song.grid - Math.max(0, Math.ceil((song.grid - first) / bar - 1e-6)) * bar;   // a bar line, never after the first clip
  const big = (n, k) => Array.from({ length: k }, (_, i) => (n >>> 8 * (k - 1 - i)) & 255), len = n => { const o = [n & 127]; while (n >>= 7) o.unshift((n & 127) | 128); return o; }, text = (k, s) => { const b = [...new TextEncoder().encode(s)]; return [255, k, ...len(b.length), ...b]; };
  // Events are [tick, order, bytes]. At the same moment a note ends before the next begins.
  const chunk = E => { let at = 0; const o = E.sort((a, b) => a[0] - b[0] || a[1] - b[1]).flatMap(([t, , b]) => { const d = len(t - at); at = t; return [...d, ...b]; }); o.push(0, 255, 47, 0); return [77, 84, 114, 107, ...big(o.length, 4), ...o]; };
  const S = SCALES[song.scale][1], minor = !S.includes(4), sharps = ((song.key + (minor ? 3 : 0)) * 7 + 5) % 12 - 5, head = [[0, 0, text(3, song.name)], [0, 0, [255, 81, 3, ...big(Math.round(6e7 / song.bpm), 3)]], [0, 0, [255, 88, 4, 4, 2, 24, 8]]]; if (S.length < 12) head.push([0, 0, [255, 89, 2, sharps & 255, minor ? 1 : 0]]);
  let ch = -1; const parts = L.map(([t, clips]) => {
    const drums = clips.every(c => [0, 9].includes(song.pats[c.pat].inst)); if (!drums) { ch = (ch + 1) % 16; if (ch === 9) ch++; } const N = [];
    for (const c of clips) { const q = song.pats[c.pat], beat = q.inst === 0 || q.inst === 9, T = Math.round(q.bars * bar), E = patEvents(q); for (let k = Math.floor(c.off / T); k === 0 || c.loop; k++) { const from = c.start - c.off + k * T; if (from >= c.start + c.len) break; for (const [n, s, l, v] of E) { const a = from + s, b = Math.min(a + l, c.start + c.len); if (a >= c.start - 1 && a < c.start + c.len - 1) N.push([Math.max(0, tick(a - zero)), tick(b - zero), beat ? PADNOTE[q.inst === 0 ? n % 8 : n % 16] : n, clamp(Math.round(v * 127), 1, 127)]); } if (!c.loop) break; } }
    N.sort((a, b) => a[0] - b[0]); const on = new Map(), out = []; for (const n of N) { const p = on.get(n[2]); if (p && p[0] === n[0]) { p[1] = Math.max(p[1], n[1]); p[3] = Math.max(p[3], n[3]); continue; } if (p && p[1] > n[0]) p[1] = n[0]; on.set(n[2], n); out.push(n); }   // the same key can't be down twice
    const C = drums ? 9 : ch; return chunk([[0, 0, text(3, t.name)], ...out.flatMap(([a, b, n, v]) => [[a, 2, [144 | C, n, v]], [Math.max(a + 1, b), 1, [128 | C, n, 0]]])]);
  });
  return new Uint8Array([77, 84, 104, 100, ...big(6, 4), ...big(1, 2), ...big(parts.length + 1, 2), ...big(PPQ, 2), ...chunk(head), ...parts.flat()]);
}
// ---------- the other way: a MIDI file from another app becomes tracks here. Our patterns hold up to eight bars, so a part is cut into pieces; pieces that repeat share one pattern.
const isMidi = f => /\.(midi?|kar)$/i.test(f?.name || ""), MOST = 40;   // each pattern's sound is held in memory, so a very long file stops at this many
function readMidi(b) {
  const S = "That MIDI file couldn't be read", D = new DataView(b.buffer, b.byteOffset, b.length), word = i => String.fromCharCode(...b.subarray(i, i + 4)); if (b.length < 14 || word(0) !== "MThd") throw Error(S); const ppq = D.getUint16(12); if (!ppq || ppq & 32768) throw Error(S);
  const out = { parts: [], bpm: 0, key: null }, by = new Map(); let at = 8 + D.getUint32(4), no = 0;
  while (at + 8 <= b.length) {
    const kind = word(at), end = Math.min(b.length, at + 8 + D.getUint32(at + 4)); let i = at + 8, t = 0, run = 0, name = ""; at = end; if (kind !== "MTrk") continue; const T = no++, down = new Map(), here = [];
    const len = () => { let v = 0, c; do { c = b[i++] ?? 0; v = v * 128 + (c & 127); } while (c & 128 && i < end); return v; };
    const part = ch => { const k = T + "." + ch; if (!by.has(k)) { const p = { ch, prog: -1, notes: [] }; by.set(k, p); here.push(p); out.parts.push(p); } return by.get(k); };
    const off = (ch, n) => { const q = down.get(ch * 128 + n)?.shift(); if (q) q[2] = Math.max(1e-3, t / ppq * 4 - q[1]); };
    while (i < end) {
      t += len(); let s = b[i]; if (s & 128) i++; else s = run; if (s === 255) { const k = b[i++], n = len(), d = b.subarray(i, i + n); i += n; if (k === 3 && !name) name = new TextDecoder().decode(d).replace(/[\u0000-\u001f]/g, "").trim(); else if (k === 81 && !out.bpm && n === 3) out.bpm = 6e7 / (d[0] << 16 | d[1] << 8 | d[2]); else if (k === 89 && !out.key && n === 2) out.key = [d[0] << 24 >> 24, d[1]]; else if (k === 47) break; continue; }
      if (s === 240 || s === 247) { const n = len(); i += n; continue; } if (!(s & 128) || s > 240) throw Error(S); run = s; const ch = s & 15, k = s >> 4, x = b[i++] & 127, y = k === 12 || k === 13 ? 0 : b[i++] & 127;
      if (k === 12) { const p = part(ch); if (p.prog < 0) p.prog = x; } else if (k === 9 && y) { const q = [x, t / ppq * 4, 0, y / 127], K = ch * 128 + x; part(ch).notes.push(q); if (!down.has(K)) down.set(K, []); down.get(K).push(q); } else if (k === 8 || k === 9) off(ch, x);
    }
    for (const L of down.values()) for (const q of L) if (!q[2]) q[2] = Math.max(.25, t / ppq * 4 - q[1]); here.forEach(p => (p.name = name));
  }
  out.parts = out.parts.filter(p => p.notes.length); if (!out.parts.length) throw Error("There are no notes in that MIDI file"); return out;
}
// Drum notes by the numbers everyone agrees on. What we have no pad for goes to the nearest one.
const DRUMAT = { 27: 15, 28: 15, 31: 5, 33: 5, 34: 5, 35: 8, 36: 0, 37: 5, 38: 1, 39: 2, 40: 9, 41: 7, 42: 3, 43: 7, 44: 11, 45: 7, 46: 4, 47: 7, 48: 7, 49: 12, 50: 7, 51: 12, 52: 12, 53: 12, 54: 13, 55: 15, 56: 14, 57: 12, 58: 14, 59: 12, 69: 13, 70: 13, 75: 10, 82: 13 };
// One of our sounds for the instrument the file asks for, in families of eight, or judged by how it plays.
const FAMILY = ["grand", "bells", "soft-organ", "nylon", "finger-bass", "strings", "choir", "brass", "sax", "flute", "siren-song", "velvet", "lost-satellite", "koto", "kalimba", "static-sea"], EXACT = { 4: "night-keys", 5: "glass-keys", 6: "harpsichord", 7: "funk-keys", 10: "music-box", 11: "vibes", 12: "marimba", 26: "archtop", 27: "clean-electric", 28: "muted-guitar", 30: "distorted-guitar", 32: "upright-bass", 38: "old-faithful", 39: "butter", 42: "cello", 40: "solo-violin", 45: "pizz", 46: "harp", 56: "trumpet", 62: "brass-knuckles", 80: "one-up", 81: "red-eye", 105: "banjo", 114: "steel-drum" };
function soundFor(p) { const N = [...p.notes].sort((a, b) => a[0] - b[0]), mid = N[N.length >> 1][0]; if (/808/.test(p.name) || p.prog < 0 && mid < 45) return "low-tide"; if (p.prog < 0) return /pad/i.test(p.name) ? "velvet" : /bell/i.test(p.name) ? "moonstone" : /lead/i.test(p.name) ? "siren-song" : /pluck/i.test(p.name) ? "dew" : "grand"; return EXACT[p.prog] || FAMILY[p.prog >> 3]; }
async function midiIn(files) {
  const empty = !song.tracks.some(t => t.clips.length), M = []; for (const f of files) { if (f.size > 4e6) throw Error("That MIDI file is too big"); M.push([readMidi(await Host.bytes(f)), f.name.replace(/\.\w+$/, "").slice(0, 40)]); }
  toast("Turning the notes into tracks…", 60000); await loadLib().catch(() => {}); snap(); song.pats ??= {}; const first = M[0][0]; if (empty) { if (first.bpm) song.bpm = clamp(Math.round(first.bpm * 100) / 100, 40, 240); if (first.key) { const [s, m] = first.key; setKey((((s * 7 + (m ? 9 : 0)) % 12) + 12) % 12, m ? 1 : 0, "beat"); } if (song.name === "New song") song.name = M[0][1] || song.name; }
  let left = MOST, cut = 0, bars = 0, lost = 0; const bar = spb() * 4, tag = Date.now().toString(36), made = [], room = MAX - song.tracks.length, P = M.flatMap(([m]) => m.parts).sort((a, b) => b.notes.length - a.notes.length); lost = Math.max(0, P.length - room); const use = new Set(P.slice(0, room));
  if (!use.size) throw Error(`${MAX} tracks is the limit`); const L = M.flatMap(([m]) => m.parts).filter(p => use.has(p)).map(p => {
    const drums = p.ch === 9, id = drums ? null : soundFor(p), t = addTrack(drums ? "drums" : "keys", (p.name || (drums ? "Drums" : soundBy(id)?.name) || "Notes").slice(0, 24)), q0 = drums ? { inst: 9, kit: DRUMKITS[0].id } : { inst: 7, snd: { id } }, boxes = []; t.p.pocket = .5;
    // What rings past the end of a piece goes on in the next one.
    for (const [n, s, l, v] of p.notes) for (let k = Math.floor((s + 1e-6) / 128), a = s, z = s + l; ; k++) { const e = Math.min(z, (k + 1) * 128), d = e - a; (boxes[k] ??= []).push([drums ? DRUMAT[n] ?? 6 : n, +Math.max(0, a - k * 128).toFixed(3), +Math.max(.05, drums ? 1 : d).toFixed(3), +v.toFixed(2)]); a = e; if (drums || z - e < 2) break; }
    return { t, q0, boxes: boxes.map(b => { b.sort((x, y) => x[1] - y[1] || x[0] - y[0]); let n = 8; const half = () => { const h = n * 8, A = b.filter(x => x[1] < h), B = b.filter(x => x[1] >= h && x[1] < h * 2); return A.length === B.length && A.every((x, i) => x[0] === B[i][0] && Math.abs(x[1] + h - B[i][1]) < .02 && Math.abs(x[2] - B[i][2]) < .05 && Math.abs(x[3] - B[i][3]) < .06); }; while (n > 1 && half()) { n /= 2; b = b.filter(x => x[1] < n * 16); } return { bars: n, notes: b }; }), had: new Map() };
  });
  // Time goes forward for all tracks together, so a file that is too long ends at the same bar everywhere.
  for (let k = 0, most = Math.max(...L.map(x => x.boxes.length)); k < most && !cut; k++) {
    const now = L.map(x => x.boxes[k] && [x, x.boxes[k], JSON.stringify(x.boxes[k])]).filter(Boolean), fresh = now.filter(([x, , key]) => !x.had.has(key)).length; if (fresh > left && k) { cut = k * 8; break; } left -= fresh;
    for (const [x, b, key] of now) { let pid = x.had.get(key); if (!pid) { pid = `m${tag}${made.length}`; made.push(pid); song.pats[pid] = { ...clone(x.q0), bars: b.bars, notes: b.notes }; x.had.set(key, pid); } const start = Math.round(song.grid + k * 8 * bar), last = x.t.clips.at(-1), end = Math.round(song.grid + (k + 1) * 8 * bar); bars = Math.max(bars, k * 8 + 8); if (last?.pat === pid && last.start + last.len === start) last.len = end - last.start; else x.t.clips.push({ id: newClip(), src: 0, start, off: 0, len: end - start, gain: 1, loop: true, pat: pid, name: x.t.name }); }
  }
  let done = 0; for (const x of L) { let id; for (const pid of x.had.values()) { if (made.length > 6) toast(`Making the sound, ${++done} of ${made.length}…`, 60000); try { id = await renderPat(pid); } catch { for (const p of x.had.values()) song.pats[p].snd = { id: "eighty-four" }; id = await renderPat(pid); } x.t.clips.forEach(c => { if (c.pat === pid) c.src = id; }); } const q = song.pats[[...x.had.values()][0]]; if (q) Object.assign(x.t.p, (q.inst === 9 ? DRUMKITS[0].fx : soundOf(q.snd).sound.fx) || {}, { gain: q.inst === 9 ? .8 : .6 }); }
  // mend: a recording that couldn't be fetched changed its track's sound on the way, so the earlier pieces are made again.
  song.tracks = song.tracks.filter(t => t.clips.length || !L.some(x => x.t === t)); sel = L.find(x => x.t.clips.length)?.t.id ?? sel; selClip = null; commit(); studio(); fitZoom(); mend();
  toast(cut ? `It's a long one, so I brought in the first ${cut} bars` : lost ? `Added. ${lost} quiet track${lost === 1 ? "" : "s"} didn't fit` : `Added ${L.length} track${L.length === 1 ? "" : "s"}. Tap one to change its sound`, 5000);
}
