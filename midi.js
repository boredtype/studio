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
