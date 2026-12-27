// Things that move while a song plays, the order of a track's effects, and the reverb and echo that tracks share.
// t.curves = { setting: [[frame, value], ...] }. song.curves.gain is the whole song. t.auto is still the volume line of a track.
// t.order = [effect ids]; none: the built-in order. song.buses = { rev: { p }, dly: { p } }, fed by t.p.sendRev and t.p.sendDly.

// What may move: [setting, name, lowest, highest, 1 when it runs evenly by ratio, like pitch].
const CURVES = [["pan", "Pan", -1, 1], ["sendRev", "Shared reverb", 0, 1], ["sendDly", "Shared delay", 0, 1], ["revMix", "Reverb", 0, 1], ["revDecay", "Reverb length", .2, 12], ["dlyMix", "Echo", 0, 1], ["dlyFb", "Echo repeats", 0, .92], ["dlyTone", "Echo tone", 0, 1],
  ["eqLpf", "Low-pass sweep", 300, 18900, 1], ["eqHpf", "High-pass sweep", 20, 4000, 1], ["eqLow", "Lows", -12, 12], ["eqMid", "Mids", -12, 12], ["eqPres", "Clarity", -12, 12], ["eqAir", "Highs", -12, 12], ["airHigh", "Shine", 0, 1],
  ["tuneAmount", "Tuning amount", 0, 1], ["tuneSpeed", "Tuning speed", 0, 200], ["tuneFlex", "Tuning freedom", 0, 1], ["tuneVib", "Added vibrato", 0, 100], ["tuneFormant", "Voice size", -8, 8], ["harmMix", "Harmonies", 0, 1], ["compThr", "Compressor", -50, 0], ["compMix", "Compressor mix", 0, 1], ["mbAmt", "Multiband", 0, 1], ["deess", "De-esser", 0, 1], ["drive", "Drive", 0, 1], ["driveTone", "Drive tone", -1, 1],
  ["scnMix", "Muffle or radio", 0, 1], ["scnHi", "Muffle top", 200, 18000, 1], ["scnLo", "Radio bottom", 20, 1500, 1], ["wide", "Doubler", 0, 1], ["imgAmt", "Width", 0, 1], ["modMix", "Chorus", 0, 1], ["modRate", "Chorus speed", .02, 12], ["modDepth", "Chorus depth", 0, 1], ["flgMix", "Flanger", 0, 1], ["flgFb", "Flanger feedback", -.97, .97], ["irMix", "Place", 0, 1], ["pocket", "Ducking", 0, 1]];
const CURVE_BY = Object.fromEntries(CURVES.map(c => [c[0], c])), POINTS = 64, LINES = 64;
// The engine's numbers for the effects that can move, and the order they're built in.
const UNIT = { eq: 1, deq: 2, dees: 3, comp: 4, mb: 5, drive: 6, scn: 7, wide: 8, mod: 9, flg: 10, img: 11, dly: 12, rev: 13, ir: 14 };
const ORDERED = ["eq", "deq", "dees", "comp", "mb", "drive", "scn", "ir", "wide", "mod", "flg", "img", "dly", "rev"];
const fxOrder = t => t?.order || ORDERED;
// Every effect once: unknown ones dropped, missing ones back where they usually stand.
function cleanOrder(o) { if (!Array.isArray(o)) return null; const a = [...new Set(o.filter(k => Object.hasOwn(UNIT, k)))]; ORDERED.forEach((k, i) => { if (!a.includes(k)) a.splice(i ? a.indexOf(ORDERED[i - 1]) + 1 : 0, 0, k); }); return a.join() === ORDERED.join() ? null : a; }
const orderCode = o => { o = cleanOrder(o); return o ? [o.slice(0, 6), o.slice(6)].map(a => a.reduce((n, k, i) => n + UNIT[k] * 32 ** i, 0)) : [0, 0]; };
function moveFx(t, id, to) { const a = fxOrder(t).filter(k => k !== id); a.splice(to, 0, id); const o = cleanOrder(a); if (o) t.order = o; else delete t.order; }

// The shared effects as they start out. Only what differs from this is kept in the song.
const BUS = { rev: { revOn: 1, revMix: .7 }, dly: { dlyOn: 1, dlyMix: .7, sendRev: .2 } }, BUS_KEYS = /^(gain|pan|mute|eq|dly|rev|sendRev$)/;
const busP = (s, k) => ({ ...DEFAULTS, ...BUS[k], ...s.buses?.[k]?.p });

function curvePoints(list, lo, hi) { if (!Array.isArray(list)) return []; const at = new Map(); for (const p of list) if (Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1])) at.set(Math.max(0, Math.round(p[0])), Math.min(hi, Math.max(lo, p[1]))); return [...at].sort((a, b) => a[0] - b[0]).slice(0, POINTS); }
function cleanCurves(c, whole) { const o = {}; if (c && typeof c === "object") for (const k of Object.keys(c)) { const d = whole ? k === "gain" && [k, "", 0, 2] : Object.hasOwn(CURVE_BY, k) && CURVE_BY[k]; if (!d) continue; const l = curvePoints(c[k], d[2], d[3]); if (l.length) o[k] = l; } return Object.keys(o).length ? o : null; }
// A song from a file or an older version: keeps what makes sense.
function cleanMotion(s) {
  const put = (o, k, v) => { if (v) o[k] = v; else delete o[k]; }; put(s, "curves", cleanCurves(s.curves, true));
  for (const t of s.tracks) { put(t, "curves", cleanCurves(t.curves)); put(t, "order", cleanOrder(t.order)); }
  if (s.buses) { const b = {}; for (const k of ["rev", "dly"]) { const p = Object.fromEntries(Object.entries(s.buses?.[k]?.p || {}).filter(([q, v]) => PARAMS.includes(q) && BUS_KEYS.test(q) && Number.isFinite(v))); if (Object.keys(p).length) b[k] = { p }; } put(s, "buses", Object.keys(b).length ? b : null); }
}
// The value of a curve at a moment, as the engine works it out.
function curveAt(list, f, ratio) { if (!list?.length) return null; if (f <= list[0][0]) return list[0][1]; for (let i = 1; i < list.length; i++) if (f < list[i][0]) { const [a, x] = list[i - 1], [b, y] = list[i], k = (f - a) / (b - a); return ratio ? x * (y / x) ** k : x + (y - x) * k; } return list.at(-1)[1]; }
const everyCurve = s => [s, ...s.tracks].flatMap(o => Object.values(o.curves || {}));
// Everything here, as engine commands. `blend` scales an effect amount the way a track's Blend does.
function motionCmds(s, m, blend) {
  let n = 0; const line = (track, k, list) => { if (n >= LINES || !list.length) return; list.slice(0, POINTS).forEach(([f, v], i, a) => m.set(`k${n}.${i}`, [OP.CURVE, n, track, P[k], i, f, v, a.length])); n++; };
  if (s.curves?.gain) line(MAX + 2, "gain", s.curves.gain);
  for (const t of s.tracks) { for (const [k, list] of Object.entries(t.curves || {})) line(t.id, k, blend(t, k, list)); m.set("o" + t.id, [OP.ORDER, t.id, ...orderCode(t.order)]); }
  for (const [b, k] of ["rev", "dly"].entries()) { const p = busP(s, k); PARAMS.forEach((q, i) => { if (BUS_KEYS.test(q)) m.set(`p${MAX + b}.${i}`, [OP.TP, MAX + b, i, p[q]]); }); }
}
const motionKey = s => s.curves || s.buses || s.tracks.some(t => t.curves || t.order) ? [s.curves, s.buses, s.tracks.map(t => [t.curves, t.order])] : null;
