// Best for your voice: listens to a take on the phone itself and puts the three vocal sounds that suit it first, each with a plain reason.
// The numbers in SUITS were set by running every sound on 42 voices (sung, deep, high, breathy, raspy, noisy, and 24 men and women reading) and measuring
// what came out: which sounds bring up S sounds on a sharp voice, get boomy on a deep one, or lift the room between the words.
const inside = (v, a = -1, b = 1) => Math.min(b, Math.max(a, v));

// What a take is like, each from -1 or 0 to 1. `q` is Host.voice, `pitch` the sung note every 512 samples (0 when there is none), `peak` how loud each of those moments is. Null when there is too little voice.
function voiceTraits(q, pitch, peak) {
  if (!q) return null; const n = Math.min(pitch.length, peak.length), mid = L => L.sort((a, b) => a - b)[L.length >> 1], floor = [...peak].slice(0, n).sort((a, b) => b - a)[Math.floor(n * .05)] * .16;
  let voiced = 0, held = 0, run = []; const notes = [], close = () => { if (run.length > 22) held += run.length; run = []; };   // held: on one note for a quarter of a second or more
  for (let i = 0; i < n; i++) { const p = peak[i] > floor ? pitch[i] : 0; if (!p) { close(); continue; } voiced++; notes.push(p); if (run.length && Math.abs(p - mid(run.slice(-24))) > .6) close(); run.push(p); }
  close(); if (voiced < 90) return null; const quiet = q[1] - q[0], [clear = -1, shake = -1] = q.slice(9);
  return { note: mid(notes), sung: inside((held / voiced - .15) / .14), high: inside((mid(notes) - 51.5) / 6), sharp: inside((q[7] + 8) / 8), breath: clear < 0 || quiet > -30 ? 0 : inside((.62 - clear) / .25, 0), rasp: shake < 0 ? 0 : inside((shake - .07) / .12, 0), noise: inside((quiet + 40) / 14, 0) };
}

// name: [kind, sung, high, sharp, breath, rasp, noise, head start]. Minus means it suits the opposite: words over held notes, a deep voice, a dark one. Sounds that only work behind a lead, and Demon, which changes who you are, are not here.
const SUITS = {
  "Late texts": ["tuned", .55, .15, -.3, 0, 0, 0, .35], "Broken halo": ["tuned", .5, .45, .1, -.2, .7, -.3, 0], "Chrome": ["hard", .3, .55, .3, -.5, -.3, 0, 0],
  "Main stage": ["hard", .65, 0, -.8, -.2, .1, -.4, .1], "Whole crew": ["hard", .55, .35, -.5, .1, -.2, -.1, .1], "Silk": ["natural", .7, .35, .15, .3, -.4, .1, .05],
  "Candlelight": ["natural", .7, -.1, -.8, .6, -.2, .2, .05], "Velvet smoke": ["natural", .7, -.55, .2, .45, .1, .2, .05], "Front porch": ["natural", .35, 0, .25, .1, .45, .5, 0], "Garage door": ["grit", .2, .15, 0, -.4, .9, 0, -.1],
  "Big shadow": ["tuned", .55, -.45, -.4, 0, .35, -.6, .15],
  "Up close": ["dry", -.1, .15, .15, .9, -.1, .15, 0], "Clean rap": ["rap", -.65, .15, -.35, -.1, -.1, .4, .15], "Knuckles": ["rap", -.65, -.1, .25, -.4, .6, -.4, .05], "Black ice": ["rap", -.6, -.35, .15, .1, .3, .3, 0],
  "Redline": ["hard", -.3, .3, .2, -.5, .6, -.5, 0], "Afterburner": ["hard", -.25, .5, .3, -.4, .2, -.4, -.1], "3 AM voicemail": ["grit", -.1, -.1, -.6, -.1, .3, .7, -.05],
  "Midnight": ["dark", -.1, -.45, -.4, 0, 0, -.3, .2], "Orbit": ["dark", -.1, .3, .35, -.1, .1, 0, .1], "Zero gravity": ["dark", .5, .3, -.4, .5, -.2, -.7, 0], "Ghost choir": ["dark", .4, -.3, -.9, .2, 0, -.3, 0], "Deep end": ["dark", .5, -.3, .2, .3, 0, -.8, 0]
};
const TRAITS = ["sung", "high", "sharp", "breath", "rasp", "noise"], WHY = { sung: ["Made for long notes", "Keeps fast words clear"], high: ["Fits a high voice", "Fits a deep voice"], sharp: ["Easy on your S sounds", "Opens up a darker voice"], breath: ["Keeps your breath in it"], rasp: ["Shows off your rasp"], noise: ["Keeps the room quiet"] };

// The best three (or `most`) for a voice, as [{ name, why }]. Never two of one kind, so there is a real choice.
function bestSounds(v, most = 3) {
  const all = Object.entries(SUITS).map(([name, [kind, ...w]]) => { const parts = TRAITS.map((k, i) => [k, w[i] * v[k]]); return { name, kind, parts, score: w[6] + parts.reduce((a, [, x]) => a + x, 0) }; }).sort((a, b) => b.score - a.score), out = [], said = new Set();
  for (const s of all) {
    if (out.some(o => o.kind === s.kind)) continue; const L = s.parts.filter(([k, x]) => x > .1 && WHY[k][v[k] < 0 ? 1 : 0]).sort((a, b) => b[1] - a[1]).map(([k]) => WHY[k][v[k] < 0 ? 1 : 0]), why = L.find(x => !said.has(x)) || L[0] || "Fits most voices";
    said.add(why); out.push({ name: s.name, kind: s.kind, why }); if (out.length === most) break;
  }
  return out;
}

// The same for a vocal track in the song, from its longest clip. Null for ad-libs and doubles, or when there is too little voice. Nothing leaves the phone.
const bestHeard = new Map();
async function bestFor(t) {
  if (t?.type !== "vocal" || t.layer || isAdlib(t)) return null; const c = t.clips.filter(c => !c.mute && !c.pat).sort((a, b) => b.len - a.len)[0]; if (!c) return null;
  const own = song.clean?.[c.src], id = val(t, "studioOn") && own in peaks ? own : c.src, len = Math.min(c.len, SR * 30), at = Math.round(c.off + (c.len - len) * .4) & ~511, key = [song.id, id, at, len].join(); if (bestHeard.has(key)) return bestHeard.get(key);
  const [q, pitch] = await Promise.all([Host.voice(id, at, len), Host.pitch(id, at, len)]), P = peaks[id]; if (!P) return null;
  const v = voiceTraits(q, pitch, Array.from(pitch, (_, i) => { const k = 2 * ((at >> 9) + i); return Math.max(Math.abs(P[k] || 0), Math.abs(P[k + 1] || 0)); })), best = v && bestSounds(v); if (bestHeard.size > 40) bestHeard.clear(); bestHeard.set(key, best); return best;
}
