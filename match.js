// Mastering that sounds like a song somebody picks. The song is measured on the device and let go: only these numbers and its name are kept, in song.master.ref:
// { name, b: how loud each octave from 30 Hz is against the whole (dB), l: loudness (LUFS), w: side against middle above 250 Hz (dB) }.
// What gets our song there is song.master.eq (nine octaves, dB) and song.master.wide (extra width).
const SMARTM = MASTERS.findIndex(m => m.smart), MATCH = MASTERS.findIndex(m => m.match), EAR = 12, OCT = 9;
// As far as it may go, so a badly chosen song can't wreck a mix. Lows are lifted least: they eat the loudness.
// Louder than about -8 LUFS, the files streaming services make from it start to clip. A song that is mostly sub stops a little earlier: a meter hardly hears sub, so holding that level would flatten the drums.
const LIFT = [4, 5, 5, 5, 5, 5, 5, 5, 4.5], DROP = -6, QUIETEST = -14, LOUDEST = -8.2, WIDEST = .8, NARROWEST = -.7;
const matchOn = m => !!MASTERS[m.style].match && !!m.ref, matchLoud = r => clamp(r.l, QUIETEST, LOUDEST - clamp((r.b[0] + 6) * .25, 0, 1.2)), matchHard = r => clamp(.65 + (matchLoud(r) + 9) * (matchLoud(r) > -9 ? .14 : .13), 0, 1);
// What the engine tells about a stretch of sound, in two goes, or only the five lowest octaves in one. `run` measures it with the extra commands it is given.
async function hearTone(run, lows) {
  let a = await run([OP.MP, EAR, 1]), c = lows ? 0 : await run([OP.MP, EAR, 2]); const next = () => { const v = a % 256; a = Math.floor(a / 256); return v / 4 - 63.75; }, b = [next(), next(), next(), next(), next()], l = a / 20 - 100; a = c; b.push(next(), next(), next(), next()); return { b, l, w: a / 5 - 40 };
}
// Measures a picked file and forgets it.
async function readSong(file) {
  const id = newSrc(); reserved.add(id);
  try {
    const a = await Host.importFile(id, file).catch(() => { throw Error("That song couldn't be opened. Try MP3, M4A or WAV."); }); if (a.frames < SR * 5) throw Error("That's too short. Pick a whole song.");
    const bits = 10, bit = SR * 3, all = a.frames <= bits * bit, skip = all ? 0 : Math.floor(a.frames / bits) - bit, len = all ? a.frames : bits * bit, s = blank(); s.master.style = 0; s.master.gain = 1;
    s.tracks = [{ id: 0, name: "", type: "beat", p: { gain: .25 }, clips: [{ id: 0, src: id, start: 0, off: 0, len: a.frames, gain: 1 }] }];   // turned down, so nothing holds its peaks
    const cmds = [...desired(s).values(), ...(all ? [] : [[OP.SAMPLE, bit, skip]])], r = await hearTone(m => Host.loudness(skip >> 1, len, [...cmds, m])); r.l = Math.round((r.l - 20 * Math.log10(.25)) * 20) / 20;
    if (r.l < -50) throw Error("That song is almost silent. Pick another one."); return { name: String(file.name || "Your song").replace(/\.\w+$/, "").slice(0, 40), ...r };
  } finally { Host.free(id); Host.forgetMix?.(); reserved.delete(id); }
}
// Finds the curve and the width that bring a copy of the song close to the reference. It listens to its own result and corrects, so the rest of the mastering is counted in.
async function matchTone(s, loud, push) {
  const m = s.master, r = m.ref, k = Math.min(1, m.amt * .85), T = clone(s); Object.assign(T.master, { x: {}, eq: Array(OCT).fill(0), wide: 0, tone: 0, push }); let aim = null, aimW = 0;
  for (let i = 0; i < 3; i++) {
    const h = await hearTone(q => loud(T, q)), M = T.master; if (h.l < -60) return null; if (!aim) { aim = h.b.map((v, j) => v + (r.b[j] - v) * k); aimW = h.w + (r.w - h.w) * k; } M.push = clamp(M.push + (matchLoud(r) - h.l) * 1.1, 0, 30);
    const e = M.eq.map((g, j) => g + (aim[j] - h.b[j]) * .85), mid = e.slice(2, 8).reduce((x, y) => x + y) / 6; M.eq = e.map((g, j) => Math.round(clamp(g - mid, DROP, LIFT[j]) * 100) / 100);
    if (h.w > -35) M.wide = Math.round(clamp((1 + M.wide) * 10 ** ((aimW - h.w) / 20) - 1, NARROWEST, WIDEST) * 1000) / 1000;   // one voice in the middle has no sides to widen
  }
  const l = await loud(T); T.master.push = clamp(T.master.push + (matchLoud(r) - l) * 1.2, 0, 30); return { eq: T.master.eq, wide: T.master.wide, push: T.master.push };
}
// From a file or an older version: numbers only.
function cleanMatch(m) {
  const n = (v, a, b) => Number.isFinite(v) && v >= a && v <= b, r = m.ref; if (r && typeof r === "object" && Array.isArray(r.b) && r.b.length === OCT && r.b.every(v => n(v, -64, 1)) && n(r.l, -60, 10) && n(r.w, -41, 12)) m.ref = { name: String(r.name || "Your song").slice(0, 40), b: r.b, l: r.l, w: r.w }; else delete m.ref;
  if (!m.ref || !Array.isArray(m.eq) || m.eq.length !== OCT || !m.eq.every(v => n(v, -9, 9))) { delete m.eq; delete m.fit; } if (!n(m.wide, -1, 1)) delete m.wide; if (MASTERS[m.style].match && !m.ref) m.style = 1;
}
// Picks a song and turns the mastering toward it.
async function soundLike(file) {
  file ??= (await Host.pick())?.[0]; if (!file) return false; const s = song; toast("Listening to that song…", 60000); let r; try { r = await readSong(file); } finally { $("#toast").classList.remove("on"); } if (song !== s) return false;
  snap(); const m = song.master; m.ref = r; m.style = MATCH; m.set = 1; for (const k of ["lufs", "dry", "fit", "eq", "wide", "push"]) delete m[k]; sync(); queueSave(); return true;
}
