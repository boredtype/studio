// Hum or sing a line and it becomes notes: in the song's key, on the grid, for the sound that is open.
// rows: what the engine's ear heard, [from, to, note] in frames, note with cents. pk: the take's lowest and highest per 512 frames. at0: the frame where bar one begins.
// tr: the pitch every 512 frames, 0 where nobody sings.
// Gives [[note, step, length, how hard]], and how far the line was moved to fit the key.
function humNotes(rows, tr, pk, o) {
  const step = o.spb / 4, N = Math.min(tr.length, pk.length / 2), lv = new Float32Array(N), ms = o.sr / 1000; for (let i = 0; i < N; i++) lv[i] = Math.max(pk[2 * i + 1], -pk[2 * i]); const top = [...lv].sort((a, b) => a - b)[Math.floor(N * .98)] || 1e-6, bin = f => clamp(Math.round(f / 512), 0, N - 1);
  const loud = (a, b) => { let m = 0; for (let i = bin(a); i <= bin(b); i++) m = Math.max(m, lv[i]); return m; };
  let L = []; for (let i = 0; i + 2 < rows.length; i += 3) if (rows[i + 2] > 28 && rows[i + 2] < 96 && loud(rows[i], rows[i + 1]) > top * .1) L.push({ a: rows[i], b: rows[i + 1], n: rows[i + 2] });
  if (!L.length) return { notes: [], moved: 0 };
  // Nobody hums at concert pitch. The whole line moves by the least that puts it in the key, so its shape stays.
  const S = o.steps, dist = v => { let d = 9; for (const s of S) { const e = Math.abs(((v - o.key - s) % 12 + 18) % 12 - 6); d = Math.min(d, e); } return d; }, W = L.map(x => Math.min(x.b - x.a, 600 * ms)), sum = W.reduce((a, b) => a + b, 0); let best = [1e9, 0];
  for (let m = o.exact ? -.6 : -6; m <= (o.exact ? .6 : 6.001); m += .05) { let e = 0; L.forEach((x, i) => (e += W[i] * Math.min(1, dist(x.n + m) ** 2 * 4))); const last = dist(L.at(-1).n + m) > .3 ? .02 : 0; e = e / sum + last + Math.abs(m) * .012; if (e < best[0]) best = [e, m]; }
  // Now that the key is known, listen again: which run of its notes explains the pitch best, if changing note costs something.
  const m0 = best[1], V = []; { const lo = Math.floor(Math.min(...L.map(x => x.n)) + m0) - 3, hi = Math.ceil(Math.max(...L.map(x => x.n)) + m0) + 3; for (let k = lo; k <= hi; k++) if (S.includes(((k - o.key) % 12 + 12) % 12)) V.push(k); }
  const K = V.length + 1, cost = new Float64Array(K), back = Array.from({ length: N }, () => new Int16Array(K)), HOP = .7;   // the last state is silence
  for (let i = 0; i < N; i++) { let low = 0; for (let k = 1; k < K; k++) if (cost[k] < cost[low]) low = k; const from = cost[low], on = tr[i] > 0 && lv[i] > top * .06; for (let k = 0; k < K; k++) { let c = cost[k], w = k; const jump = k === K - 1 ? .5 : HOP; if (from + jump < c) { c = from + jump; w = low; } back[i][k] = w; cost[k] = c + (k === K - 1 ? on ? 1 : 0 : on ? Math.min(1.2, Math.abs(tr[i] + m0 - V[k]) ** 1.3) : .45); } }
  L = []; { let k = 0; for (let q = 1; q < K; q++) if (cost[q] < cost[k]) k = q; let end = N; for (let i = N - 1; i >= 0; i--) { const w = back[i][k]; if (w !== k || !i) { if (k < K - 1) L.unshift({ a: i * 512, b: end * 512, v: V[k] }); end = i; k = w; } } }
  // "Da da da" on one pitch: the voice never stops, but it dips between them.
  L = L.flatMap(x => { const out = [], w = Math.max(4, Math.round(75 * ms / 512)), A = bin(x.a), B = bin(x.b); let from = A; for (let i = A + 5; i < B - 5; i++) { if (i - from < 5) continue; let l = 0, r = 0, low = true; for (let k = 1; k <= w; k++) { l = Math.max(l, lv[i - k] || 0); r = Math.max(r, lv[i + k] || 0); if (k <= 3 && (lv[i - k] < lv[i] || lv[i + k] < lv[i])) low = false; } if (low && lv[i] < .55 * Math.min(l, r)) { out.push({ a: from * 512, b: i * 512, v: x.v }); from = i; } } out.push({ a: from * 512, b: x.b, v: x.v }); return out; });
  L = L.filter(x => x.b - x.a > 45 * ms && loud(x.a, x.b) > top * .1); if (!L.length) return { notes: [], moved: 0 }; const Z = L.map(x => Math.min(x.b - x.a, 600 * ms));
  const mid = L.map((x, i) => [x.v, Z[i]]).sort((a, b) => a[0] - b[0]); let half = Z.reduce((a, b) => a + b, 0) / 2, m = mid[0][0]; for (const [v, w] of mid) { m = v; if ((half -= w) <= 0) break; } const oct = Math.round((o.center - m) / 12) * 12;
  // A voice starts a little after it means to, everyone by about the same amount.
  const at = L.map(x => (x.a - o.at0) / step), late = 48 * ms / step; let lag = 0, low = 1e9; for (let g = late - .5; g <= late + .5; g += .05) { let e = (g - late) ** 2 * .35; at.forEach(t => { const u = t - g; e += ((u - Math.round(u)) ** 2 + .12 * (u / 2 - Math.round(u / 2)) ** 2) / at.length; }); if (e < low) { low = e; lag = g; } }
  const out = []; L.forEach((x, i) => { let s = Math.max(0, Math.round(at[i] - lag)), z = Math.max(s + 1, Math.round((x.b - o.at0) / step - lag)), v = clamp(x.v + oct, o.lo, o.hi); while (v !== x.v + oct && (v - x.v - oct) % 12) v += v < x.v + oct ? -1 : 1; const p = out.at(-1); if (p && p[1] >= s) { const q = out.at(-2), back = p[1] - 1; if (at[i] - lag > s - .1 && !(L[i + 1] && Math.round(at[i + 1] - lag) <= p[1] + 1)) s = p[1] + 1, z = Math.max(z, s + 1); else if (back >= 0 && (!q || q[1] < back)) { p[1] = back; if (q) q[2] = Math.min(q[2], back - q[1]); s = Math.max(s, back + 1); } else if (z - s > p[2] + 1) { p[0] = v; p[2] = z - s; return; } else return; } if (p && p[1] + p[2] > s) p[2] = s - p[1]; if (p && s - p[1] - p[2] === 1 && p[2] >= 2) p[2]++; out.push([v, s, z - s, +clamp(.55 + .45 * loud(x.a, x.b) / top, .4, 1).toFixed(2)]); });
  return { notes: out, moved: Math.round(best[1] * 10) / 10 + oct };
}
// Whole empty bars at the front go, and the pattern gets as long as the line needs. The last note may ring to the end, not past it.
function humBars(notes, keep) {
  const skip = keep || !notes.length ? 0 : Math.floor((notes[0][1] + 1) / 16) * 16, L = notes.map(([n, s, ...r]) => [n, Math.max(0, s - skip), ...r]), need = L.length ? L.at(-1)[1] + Math.min(4, L.at(-1)[2]) : 1, bars = [1, 2, 4, 8].find(b => b * 16 >= need) || 8, T = bars * 16;
  return { bars, notes: L.filter(n => n[1] < T).map(([n, s, l, v]) => [n, s, Math.min(l, T - s), v]) };
}
// The mic, for a line and not for the song: nothing is placed on a track. It counts four beats in, then listens.
let humming = null;
async function humStart(from) {   // from: where the song plays along, for people on headphones. Without it nothing plays into the mic.
  if (rec || sampling) throw Error("Stop recording first"); if (st[1]) stop(); try { await Host.micOn(); } catch (e) { throw Error(e.name === "NotFoundError" ? "No microphone found" : Host.kind === "web" ? "The mic isn't available here. Open this page in Safari or Chrome and allow the microphone." : "Turn on the microphone for this app in Settings"); }
  nudge = lags[lagKey()] ?? 0; const bar = barLen(), back = st[0], wait = Math.round(4 * spb()), at = from ?? Math.round(song.grid + Math.ceil((songEnd() + SR * 30 - song.grid) / bar) * bar); await Host.recPrepare(Math.round(9 * bar + SR), null);
  humming = { back, lat: Host.latency + Math.round(nudge * SR / 1000), t: performance.now(), wait: wait / SR, len: 8 * bar / SR, lv: [], along: from != null }; Host.cmd([[OP.MONITOR, -1], [OP.LOOP, 0], [OP.METRO, 0], [OP.SEEK, at], [OP.RECORD, 0, wait, 0]]);
}
async function humEnd(keep, o) {
  const s = humming; if (!s) return null; humming = null; Host.cmd([[OP.STOP]]); const id = newSrc(); let a; try { a = await Host.recTake(id); } finally { if (!monitor) Host.micOff(); else Host.cmd([[OP.MONITOR, sel]]); sent.delete("loop"); if (metro) Host.cmd([[OP.METRO, 1]]); sync(); seek(s.back); }
  try {
    if (!keep) return null; if (!a || a.frames < SR * .3 + s.lat) throw Error("That was too short. Hum after the four counts."); if (peakOf(a.peaks) < .004) throw Error("I couldn't hear anything. Try closer to the mic.");
    const [rows, tr] = await Promise.all([Host.notes(id, 0, a.frames), Host.pitch(id, 0, a.frames)]), r = humNotes(rows, tr, a.peaks, { spb: spb(), sr: SR, at0: s.lat, exact: s.along, ...o }); if (!r.notes.length) throw Error("I couldn't find a tune in that. Hum it a little louder, one note at a time."); return humBars(r.notes, s.along);
  } finally { Host.free(id); reserved.delete(id); }
}
