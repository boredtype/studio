// Smart mix: listens to the voices and the beat of this song and sets sound, levels, echo and mastering to fit. Everything it sets is an ordinary setting that can be changed afterwards.
// It only returns new settings. The caller puts them in the song, in one undo step.
"use strict";
// The tone was matched to three finished mixes, line by line, and stays within about 1.5 dB from voice to voice once the voice itself is measured (fitVoice).
const SMART = {
  lead: { ...VIBES.find(v => v.name === "Velvet smoke").p, tuneOn: 1, tuneSpeed: 4, tuneHuman: .2, tuneSteady: 40, tuneAmount: 1, tuneNatural: 0, eqLow: 1, eqMidF: 450, eqMid: 3, eqPres: 4.5, eqAir: 8, wideOn: 1, wide: .3, wideTime: .4, dlyOn: 1, dlyMode: 0, dlySmear: 0, dlyBeats: 1, dlyFb: .25, dlyMix: .18, dlyTone: .55, dlyPing: 1, dlyDuck: .3, revOn: 1, revMix: .1 },
  back: { ...VIBES.find(v => v.name === "Ad-lib").p, tuneOn: 1, tuneSpeed: 4, tuneHuman: .2, tuneSteady: 40, tuneAmount: 1, tuneNatural: 0 }
};
// The echo lands on the beat, between a third and two thirds of a second whatever the tempo.
const echoBeats = bpm => bpm < 95 ? .5 : bpm > 180 ? 2 : 1;
const smartSound = (kind, bpm) => fourOnly({ ...SMART[kind], ...(kind === "lead" ? { dlyBeats: echoBeats(bpm) } : {}) });
// Harmonies are something added to a voice, not another sound for it: they are kept, and don't count as a change.
const EXTRA = /^harm|^dub/, sameSound = (a, b) => PARAMS.every(k => PERSONAL.test(k) || EXTRA.test(k) || (a[k] ?? DEFAULTS[k]) === (b[k] ?? DEFAULTS[k]));
// A short mark of a whole sound. A track keeps the mark of what the app put on it, so retuning a preset later never makes that look like somebody's own work.
const soundMark = p => { let h = 5381; for (const k of PARAMS) { const v = p[k] ?? DEFAULTS[k]; if (!PERSONAL.test(k) && !EXTRA.test(k) && v !== DEFAULTS[k]) for (const c of k + v) h = h * 33 + c.charCodeAt(0) >>> 0; } return h.toString(36); };
// "Same space for all vocals" moves a voice's own reverb and echo to the shared ones. That is a place to be, not another sound: `ownSpace` looks past it, `sameSpace` puts a new sound back in it.
const SPACE = [["revOn", "revMix", "sendRev"], ["dlyOn", "dlyMix", "sendDly"]];
const ownSpace = p => { const q = { ...p }; for (const [on, , send] of SPACE) { if (q[send] > 0) q[on] = 1; delete q[send]; } return q; };
const sameSpace = (p, old) => { for (const [on, mix, send] of SPACE) if (old[send] > 0) { if (old[on]) p[send] = old[send]; else { p[send] = p[on] ? p[mix] ?? DEFAULTS[mix] : 0; p[on] = 0; } } return p; };
const FIRST = "ob3shd";   // Late texts as it was on the first day of smart mix, when new tracks carried no mark yet
const isBack = t => !!t.layer || /ad.?lib|back|double|dub|harm|wide|stack/i.test(t.name) || (n => VIBE_TABS.some(([k, L]) => k === "Ad-libs" && L.includes(n)) && !VIBE_TABS.some(([k, L]) => k !== "Ad-libs" && L.includes(n)))(VIBES[t.vibe]?.name);

// s: the song. say: called with a short phrase for each step. Gives { tracks, master, said } or null if the song changed meanwhile.
async function smartMix(s, say = () => {}) {
  const rev = s.rev, c = clone(s), gone = () => song !== s || s.rev !== rev, live = c.tracks.filter(t => t.clips.some(q => !q.mute) && !val(t, "mute")), sung = live.filter(t => t.type === "vocal"), beat = live.filter(t => t.type !== "vocal"), said = [];
  if (!live.length) throw Error("Record your voice or add a beat first");
  const cover = t => t.clips.reduce((n, q) => n + (q.mute ? 0 : q.len), 0), lead = [...sung].sort((a, b) => isBack(a) - isBack(b) || cover(b) - cover(a))[0];

  // Only a sound the app put there by itself is replaced. A sound somebody picked or changed stays.
  const was = new Map(sung.map(t => [t.id, ownSpace(clone(t.p))])), blend = t => (t.blend ?? 1) === 1, own = (t, p = ownSpace(t.p)) => blend(t) && (t.fresh ? t.fresh === soundMark(t.p) || [t.fresh, FIRST, soundMark(VIBES[homeVibe()].p)].includes(soundMark(p)) || t.vibe != null && sameSound(p, VIBES[t.vibe].p) : t.smart ? t.smart === soundMark(p) || ["lead", "back"].some(k => [.5, 1, 2].some(b => sameSound(p, { ...smartSound(k, c.bpm), ...(k === "lead" ? { dlyBeats: b } : {}) }))) : false);
  const base = t => sung.find(q => q.id === t.lead && q !== t), layerOf = t => { const b = base(t); return b && t.layer && t.vibe == null && blend(t) && own(b, was.get(b.id)) ? [0, 1, 2, 3].find(i => sameSound(ownSpace(t.p), layerSound(clone(was.get(b.id)), t.layer, i)) || sameSound(t.p, layerSound(clone(b.p), t.layer, i))) ?? -1 : -1; };
  const plan = sung.map(t => { const n = layerOf(t); return [t, n >= 0 ? "layer" : own(t) ? t === lead ? "lead" : "back" : null, n]; }), mine = plan.filter(([, k]) => k), kept = plan.filter(([, k]) => !k).map(([t]) => t);
  if (sung.length) { for (const t of beat) t.p.pocket ??= .5; say("Listening to your voice"); }   // the beat steps back while the voice is in, unless somebody already decided about that
  for (const [t, kind, n] of mine.sort((a, b) => (a[1] === "layer") - (b[1] === "layer"))) {
    const old = t.p, keep = Object.fromEntries(Object.entries(t.p).filter(([k]) => PERSONAL.test(k) || EXTRA.test(k))); t.p = kind === "layer" ? { ...layerSound(ownSpace(clone(base(t).p)), t.layer, n), ...keep } : { ...keep, ...smartSound(kind, c.bpm) };
    if (kind !== "layer") { t.vibe = null; t.smart = soundMark(t.p); delete t.fresh; delete t.mine; delete t.was; }
    sameSpace(t.p, old);
    if (!t.p.fitOn) await fitVoice(t).catch(() => {}); if (gone()) return null;
  }
  if (mine.length) {
    said.push(`Tuned your voice to ${keyName()}${twinKey() ? `. ${twinKey()} fits about as well, so its notes are allowed too` : ""}`);
    const mud = mine.some(([t]) => (t.p.fitMud || 0) <= -.5); said.push(mud ? "Cut the mud, evened out your voice and softened the S sounds" : "Evened out your voice and softened the S sounds");
    if (beat.length && mine.some(([, k]) => k === "lead")) said.push("Added an echo in time with your beat, and the beat steps back while you sing");
  }

  // Levels: the lead just on top of the beat, everything sung behind it further back and to the sides.
  // Lows are left out while listening, on a copy: an 808 reads far louder than it feels, and would push the voice too high.
  // Voices behind the lead only get one listen, at their loudest eight seconds, so a big stack doesn't take minutes.
  const loudest = (q, len) => {
    const p = peaks[q.src], a = Math.floor(q.off / 512), n = Math.floor(q.len / 512), w = Math.floor(len / 512); if (!p || q.loop || n <= w) return 0; let sum = 0, best = -1, at = 0;
    const e = i => { const v = Math.max(p[(a + i) * 2 + 1] || 0, -(p[(a + i) * 2] || 0)); return v * v; }; for (let i = 0; i < n; i++) { sum += e(i); if (i >= w) sum -= e(i - w); if (i >= w - 1 && sum > best) { best = sum; at = i - w + 1; } } return at / (n - w);
  };
  const level = async (ts, quick) => {
    const on = ts.flatMap(t => t.clips.filter(q => !q.mute)).sort((a, b) => b.len - a.len)[0], len = Math.min(on.len, SR * (quick ? 8 : 16)), q = clone(c); q.master.style = 0; q.master.gain = .25; let best = -70; q.tracks = q.tracks.filter(t => ts.some(u => u.id === t.id));   // the others don't have to run to be left out
    q.tracks.forEach(({ p }) => { p.solo = p.pan = 0; if (!val({ p }, "eqOn")) Object.assign(p, { eqOn: 1, eqHpf: 100, eqLow: 0, eqMid: 0, eqPres: 0, eqAir: 0, eqLpf: DEFAULTS.eqLpf }); else p.eqHpf = Math.max(100, val({ p }, "eqHpf")); });
    for (const k of quick ? [loudest(on, len)] : on.len > SR * 50 ? [.3, .65] : [.5]) best = Math.max(best, await Host.loudness(Math.round(on.start + (on.len - len) * k), len, [...desired(q).values()])); return best;
  };
  if (sung.length && (beat.length || sung.length > 1)) {
    say(beat.length ? "Fitting your voice to the beat" : "Balancing your voices"); const lv = []; if (Host.many) lv.push(...await Promise.all(sung.map(async t => [t, await level([t], t !== lead)]))); else for (const t of sung) { lv.push([t, await level([t], t !== lead)]); if (gone()) return null; } if (gone()) return null; const heard = lv.filter(l => l[1] > -69), first = heard.find(l => l[0] === lead) || heard[0], floor = beat.length ? await level(beat) : first?.[1] ?? -70; if (gone()) return null;
    if (heard.length && floor > -60) {
      const want = new Map(heard.map(([t, l]) => [t, (t.p.gain ?? 1) * 10 ** ((floor + (t === first[0] ? 0 : -7.5) - l) / 20)])), over = beat.length ? Math.max(1, ...[...want.values()].map(g => g / 2)) : 1;   // a voice fader ends at 2: past that, everything else comes down instead
      if (over > 1) for (const t of beat) t.p.gain = Math.max(.02, val(t, "gain") / over);
      let side = 1; for (const [t] of heard) { const main = t === first[0]; t.p.gain = clamp(want.get(t) / over, .05, 2); if (!main && !t.p.pan) { t.p.pan = .25 * side; side = -side; } }
      said.push(beat.length ? heard.length > 1 ? "Set your lead just on top of the beat and the other voices behind it" : "Set your voice just on top of the beat" : "Set your other voices behind the lead");
    }
  }

  const m = c.master, touched = m.set || m.style !== 1 || (m.amt ?? 1) !== 1 || (m.gain ?? 1) !== 1 || Object.values(m.x || {}).some(v => v); if (!touched && beat.length) { m.style = SMARTM; m.cut = 2; delete m.push; }
  if (MASTERS[m.style].shape) { say("Mastering your song"); const got = await fitMaster(c); if (gone()) return null; if (got > -60) said.push(`Mastered it to ${got.toFixed(1)} LUFS`); }
  if (kept.length) { if (said.length > 4) said.splice(4); said.push(kept.length > 1 ? "Kept the sound on your other voices" : `Kept your sound on ${kept[0].name}`); }
  return { tracks: c.tracks, master: c.master, said: said.slice(0, 5) };
}
