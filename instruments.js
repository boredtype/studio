// The instruments: synth sounds and recordings, and how a pattern's sound turns into engine settings. Load after presets.js. See docs/sounds.md.
// Same order as SP_ in engine/takehouse.h (tests/instruments.js checks it). Only ever add at the end.
const SYN = ["aLev", "aTab", "aPos", "aSemi", "aFine", "aUni", "aDet", "aSpread", "bLev", "bTab", "bPos", "bSemi", "bFine", "bUni", "bDet", "bSpread", "phase", "fm", "subLev", "subShape", "subSemi", "noiseLev", "noiseTone", "noiseDec", "click",
  "fltType", "fltCut", "fltRes", "fltDrive", "fltKey", "fltEnv", "fltVel", "e1A", "e1D", "e1S", "e1R", "e2A", "e2D", "e2S", "e2R", "l1Shape", "l1Rate", "l1Fade", "l2Shape", "l2Rate", "l2Fade",
  "m1Src", "m1Dst", "m1Amt", "m2Src", "m2Dst", "m2Amt", "m3Src", "m3Dst", "m3Amt", "m4Src", "m4Dst", "m4Amt", "m5Src", "m5Dst", "m5Amt", "m6Src", "m6Dst", "m6Amt",
  "drop", "dropTime", "mono", "glide", "drvType", "drv", "drvMix", "tone", "gain", "vel", "drift", "smpInst", "smpLev", "smpSemi", "smpStart"];
const SYN0 = { ...Object.fromEntries(SYN.map(k => [k, 0])), aLev: .8, aTab: 1, aPos: .7, aUni: 1, bUni: 1, aDet: .25, bDet: .25, aSpread: .7, bSpread: .7, phase: 1, noiseTone: .6, fltType: 2, fltCut: 12000, e1A: .003, e1D: .6, e1S: .7, e1R: .25, e2A: .001, e2D: .4, e2R: .3, l1Rate: 5, l2Rate: .3, dropTime: .05, drvMix: 1, tone: 20000, vel: .6 };
const WAVES = ["Basic shapes", "Saw, dark to bright", "Pulse", "Vowels", "Sync", "Glass", "Organ", "Soft bell", "Hard bell", "Folded", "Digital", "Growl", "Voices", "Two saws", "Climbing peak", "Bowed"], FILTERS = ["Off", "Soft low-pass", "Steep low-pass", "Middle only", "High-pass", "Notch", "Mouth"], LFOS = ["Round", "Straight", "Falling", "On and off", "Random"], DIRTS = ["Soft", "Warm tube", "Hard clip", "Fold", "Crush"];
const MOD_SRC = ["Nothing", "Movement shape", "Wobble 1", "Wobble 2", "How hard you play", "How high you play", "Chance"], MOD_DST = ["Nothing", "Brightness", "Wave 1 spot", "Wave 2 spot", "Pitch", "Metal", "Volume", "Left and right", "Spread", "Ring", "Noise", "Deep layer", "Wave 1 to wave 2"];
const SOUND_CATS = ["808s", "Basses", "Pianos", "Electric pianos", "Retro keys", "Leads", "Plucks", "Bells", "Pads", "Strings", "Choirs", "Guitars", "Brass and winds", "Mallets", "Organs", "Textures"];

// Shorthand for the links: from, to, how much.
const LK = (...a) => Object.assign({}, ...a.map(([s, d, v], i) => ({ [`m${i + 1}Src`]: s, [`m${i + 1}Dst`]: d, [`m${i + 1}Amt`]: v }))), E2 = 1, W1 = 2, W2 = 3, HARD = 4, HIGH = 5, LUCK = 6;
const toCut = 1, toA = 2, toB = 3, toPitch = 4, toFm = 5, toVol = 6, toPan = 7, toSpread = 8, toRing = 9, toNoise = 10, toSub = 11, toBlend = 12;
// Rooms and echoes a sound starts with.
const ROOMS = {
  dry: {}, low: {}, close: { eqOn: 1, eqHpf: 120, revOn: 1, ...R.room, revMix: .1 }, plate: { eqOn: 1, eqHpf: 160, revOn: 1, ...R.plate, revDuck: .2, revMix: .18 }, hall: { eqOn: 1, eqHpf: 170, revOn: 1, ...R.hall, revDuck: .2, revMix: .24 },
  dark: { eqOn: 1, eqHpf: 180, revOn: 1, ...R.dark, revDuck: .2, revMix: .3 }, cloud: { eqOn: 1, eqHpf: 170, eqMidF: 350, eqMid: -2, revOn: 1, ...R.cloud, revDecay: 5, revDuck: .1, revMix: .28 },
  echo: { eqOn: 1, eqHpf: 180, dlyOn: 1, dlyMode: 1, dlyBeats: .75, dlyFb: .4, dlyMix: .22, dlyTone: .5, dlySmear: .2, dlyDuck: .3, revOn: 1, ...R.dark, revDuck: .2, revMix: .22 },
  ping: { eqOn: 1, eqHpf: 200, dlyOn: 1, dlyBeats: .5, dlyFb: .35, dlyMix: .16, dlyTone: .55, dlyPing: 1, dlyDuck: .4, revOn: 1, ...R.plate, revDuck: .3, revMix: .12 }
};
// Quick controls. Each is [name, what it moves and between which values, where it stands when the sound is untouched].
const Q = {
  bright: (at = .5, a = .12, b = 6) => p => ["Bright", [["fltCut", Math.max(60, p.fltCut * a), Math.min(20000, p.fltCut * b)]], at], length: (at = .5, a = .15, b = 3) => p => ["Length", [[p.e1S > .15 ? "e1R" : "e1D", (p.e1S > .15 ? p.e1R : p.e1D) * a, (p.e1S > .15 ? p.e1R : p.e1D) * b]], at],
  dirt: (b = .9) => p => ["Dirt", [["drv", 0, Math.max(b, p.drv)]], p.drv ? p.drv / Math.max(b, p.drv) : 0], punch: () => p => ["Punch", [["drop", 0, 48], ["click", 0, .9]], .5], soft: (b = .6) => p => ["Soft start", [["e1A", .002, b]], Math.min(.8, p.e1A / b)],
  wide: () => p => ["Wide", [["aDet", 0, .7], ["aSpread", 0, 1], ["bSpread", 0, 1]], .5], tone: () => p => ["Bright", [["tone", 250, 20000]], .6], slide: () => p => ["Slide", [["glide", 0, .5]], p.glide / .5],
  spot: (n = "Color", k = "aPos") => p => [n, [[k, 0, 1]], p[k]], move: (n, k, b) => p => [n, [[k, 0, b]], Math.abs(p[k] / b)], ring: () => p => ["Ring", [["fltRes", 0, .92]], p.fltRes / .92], sub: () => p => ["Deep", [["subLev", 0, .9]], p.subLev / .9], air: () => p => ["Air", [["noiseLev", 0, 1]], p.noiseLev], old: () => p => ["Old tape", [["drift", 0, 1]], p.drift]
};
// Volume in dB that makes every sound equally loud. Written by `node tests/instruments.js fit`.
const FIT = {"low-tide": 0.3, "door-knock": -0.7, "blown-out": -1.4, "short-fuse": 3.9, "tube-heart": 1.3, "shredder": -6.6, "beast": -1.8, "glider": -0.9, "two-floors": -0.8, "log-roller": 2.8, "butter": -2.3, "black-water": -2, "acid-rain": 0.2, "rubber-band": 8.1, "chainsaw": -3.8, "coin-op": 1.7, "red-eye": -10.2, "siren-song": -5.8, "laser-cut": -3.3, "talk-to-me": -7.3, "one-up": -1.3, "overheat": -8.1, "night-whistle": -2.9, "dew": -0.1, "zero-g": -5.5, "neon-sign": 0.6, "quick-stab": -0.9, "raindrop": 3, "circuit": 3.9, "pogo": -0.5, "moonstone": -4.4, "ice-palace": -7.6, "haunted-toy": -1.3, "iron-gate": -9.4, "velvet": -9.7, "skyline": -8.9, "machine-angels": -8.7, "first-frost": -9.7, "deep-end": -13.3, "sunrise": -10.1, "paper-strings": -9.3, "dead-planet": -12.4, "breathe": -5.4, "chapel-club": -7.4, "vhs": -7.2, "funk-box": -0.9, "eighty-four": -5.5, "static-sea": -1, "lost-satellite": -14.6, "engine-room": -15};
const SOUNDS = [];
{
const add = (id, name, cat, tags, p, fx, macros) => { p.gain = FIT[id] || 0;
  // Played harder, a sound gets brighter, not only louder: through its filter, or its metal where it rings without one.
  const type = p.fltType ?? SYN0.fltType, much = /Pad|Text/.test(cat) ? .5 : 1; if (p.fltVel == null && (type === 1 || type === 2)) p.fltVel = much;
  if (!type && p.fm > .1) { let n = 1; while (p[`m${n}Src`]) n++; if (n < 7) { p[`m${n}Src`] = HARD; p[`m${n}Dst`] = toFm; p[`m${n}Amt`] = .3 * p.fm; p.fm *= .76; } }
  const full = { ...SYN0, ...p }; SOUNDS.push({ id, name, cat, tags: tags.split(" "), p, fx: { ...ROOMS[fx] || fx }, macros: macros.map(m => m(full)) }); };
// ---- 808s: one note at a time, made for slides
const B8 = { aTab: 0, aPos: 0, phase: 0, mono: 1, fltType: 0, vel: .3, e1S: 0, e1R: .09, e1A: .001 }, q8 = [Q.punch(), Q.length(), Q.dirt(), Q.tone()];
add("low-tide", "Low tide", "808s", "clean deep long start", { ...B8, e1D: 5.5, drop: 14, dropTime: .05, click: .12, drvType: 1, drv: .16 }, "low", q8);
add("door-knock", "Door knock", "808s", "knock drill slides start", { ...B8, e1D: 3, drop: 34, dropTime: .034, click: .55, drvType: 0, drv: .32, tone: 6000 }, "low", q8);
add("blown-out", "Blown out", "808s", "dirty rage loud start", { ...B8, e1D: 5, drop: 24, dropTime: .04, click: .3, drvType: 2, drv: .8, tone: 5200 }, "low", q8);
add("short-fuse", "Short fuse", "808s", "short punchy clean", { ...B8, e1D: .55, drop: 40, dropTime: .05, click: .4, drvType: 0, drv: .2 }, "low", q8);
add("tube-heart", "Tube heart", "808s", "warm thick long", { ...B8, aPos: .22, e1D: 4, drop: 10, dropTime: .03, drvType: 1, drv: .75, tone: 2600 }, "low", q8);
add("shredder", "Shredder", "808s", "dirty moving hard", { ...B8, e1D: 3.6, e2D: 1.4, drop: 20, dropTime: .05, drvType: 3, drv: .85, tone: 3800, ...LK([E2, toVol, .8]) }, "low", [Q.punch(), Q.length(), Q.dirt(1), Q.tone()]);
add("beast", "Beast", "808s", "growl dark hard", { ...B8, e1D: 3.2, drop: 12, dropTime: .04, bLev: .34, bTab: 11, bPos: .7, bSemi: 12, e2D: .9, ...LK([E2, toB, -.6]), drvType: 0, drv: .4, tone: 7000 }, "low", [Q.punch(), Q.length(), Q.move("Growl", "bLev", 1), Q.tone()]);
add("glider", "Glider", "808s", "slides smooth melodic", { ...B8, aPos: .08, e1D: 3, e1S: .75, e1R: .16, glide: .16, drop: 0, drvType: 1, drv: .35, tone: 5000, l1Rate: 4.6, l1Fade: .7, ...LK([W1, toPitch, .006]) }, "low", [Q.slide(), Q.length(), Q.dirt(), Q.tone()]);
add("two-floors", "Two floors", "808s", "phone bright octave", { ...B8, e1D: 3.4, drop: 18, dropTime: .04, click: .25, bLev: .3, bTab: 0, bPos: .75, bSemi: 12, drvType: 0, drv: .25, tone: 2400 }, "low", [Q.punch(), Q.length(), Q.move("Upper floor", "bLev", 1), Q.tone()]);
// ---- basses
const BS = { phase: 0, mono: 1, vel: .4 };
add("log-roller", "Log roller", "Basses", "afro round bouncy start", { ...BS, aTab: 7, aPos: .34, e1D: .5, e1S: 0, e1R: .1, e2D: .1, ...LK([E2, toA, .5]), drop: 9, dropTime: .05, click: .2, fltCut: 1700, fltEnv: 1.6, drvType: 1, drv: .3 }, "low", [Q.bright(), Q.length(), Q.spot("Knock"), Q.dirt()]);
add("butter", "Butter", "Basses", "warm round smooth", { ...BS, aTab: 1, aPos: .8, aLev: .5, subLev: .6, fltCut: 330, fltRes: .12, fltEnv: 1.1, e2D: .3, e1S: .8, e1R: .09, glide: .035 }, "low", [Q.bright(), Q.sub(), Q.slide(), Q.dirt()]);
add("black-water", "Black water", "Basses", "dark wide moving start", { ...BS, phase: 1, aTab: 1, aPos: .9, aUni: 2, aDet: .32, aSpread: 1, bLev: .5, bTab: 13, bPos: .3, subLev: .45, subSemi: -12, fltCut: 700, fltRes: .2, l1Rate: .17, ...LK([W1, toCut, .12], [W1, toB, .3]), e1S: 1, e1R: .15, drvType: 1, drv: .35, glide: .05 }, "low", [Q.bright(), Q.sub(), Q.wide(), Q.dirt()]);
add("acid-rain", "Acid rain", "Basses", "squelch rave hard", { ...BS, aTab: 1, aPos: 1, fltType: 2, fltCut: 260, fltRes: .84, fltEnv: 3.6, fltDrive: .3, e2D: .24, e1D: .4, e1S: .5, e1R: .05, glide: .05, fltVel: 1.4, drvType: 0, drv: .35 }, "low", [Q.bright(.5, .3, 5), Q.ring(), Q.slide(), Q.dirt()]);
add("rubber-band", "Rubber band", "Basses", "short funky plucky", { ...BS, aTab: 2, aPos: .3, aLev: .7, subLev: .35, fltCut: 420, fltRes: .45, fltEnv: 3, e2D: .11, e1D: .32, e1S: 0, e1R: .06, fltVel: 1 }, "low", [Q.bright(), Q.length(), Q.ring(), Q.dirt()]);
add("chainsaw", "Chainsaw", "Basses", "wobble dubstep hard", { ...BS, aTab: 11, aPos: .35, subLev: .4, subSemi: -12, l1Rate: 4.7, l1Shape: 0, ...LK([W1, toA, .42], [W1, toCut, .16]), fltCut: 2300, fltRes: .3, e1S: 1, e1R: .08, drvType: 2, drv: .4, tone: 9000 }, "low", [Q.bright(), ["Wobble", "l1Rate"], Q.sub(), Q.dirt()].map(m => Array.isArray(m) ? p => ["Wobble speed", [["l1Rate", .4, 14]], .5] : m));
add("coin-op", "Coin op", "Basses", "digital metallic short", { ...BS, aTab: 0, aPos: 0, bLev: 0, bTab: 0, bPos: 0, bSemi: 24, fm: .75, e2D: .2, ...LK([E2, toFm, .4]), e1D: .6, e1S: .2, e1R: .07, fltCut: 6000, subLev: .25 }, "low", [Q.move("Metal", "fm", 1), Q.length(), Q.bright(), Q.dirt()]);
// ---- leads
add("red-eye", "Red eye", "Leads", "rage wide loud start", { aTab: 1, aPos: 1, aUni: 7, aDet: .42, aSpread: .9, bLev: .35, bTab: 1, bPos: 1, bSemi: 12, bUni: 5, bDet: .5, fltCut: 7500, fltEnv: 1, e2D: .3, e1S: .85, e1R: .14, drvType: 0, drv: .3 }, "ping", [Q.wide(), Q.bright(.6), Q.dirt(), Q.length()]);
add("siren-song", "Siren song", "Leads", "slides emotional smooth start", { mono: 1, glide: .11, aTab: 0, aPos: .13, aLev: .75, noiseLev: .02, l1Rate: 5.3, l1Fade: .45, ...LK([W1, toPitch, .013]), e1A: .03, e1S: 1, e1R: .2, fltCut: 5000, drvType: 1, drv: .22 }, "echo", [Q.slide(), Q.move("Shake", "m1Amt", .04), Q.bright(), Q.dirt()]);
add("laser-cut", "Laser cut", "Leads", "sharp hard digital", { mono: 1, glide: .04, aTab: 4, aPos: .25, e2D: .7, ...LK([E2, toA, .6]), e1S: .7, e1R: .12, fltCut: 11000, bLev: .25, bTab: 4, bPos: .15, bFine: 9, bSpread: .8 }, "ping", [Q.spot("Edge"), Q.bright(), Q.slide(), Q.dirt()]);
add("talk-to-me", "Talk to me", "Leads", "voice slides funky", { mono: 1, glide: .07, aTab: 1, aPos: 1, aLev: .8, fltType: 6, fltCut: 520, fltRes: .7, fltKey: .15, l1Rate: 1.6, l1Shape: 0, ...LK([W1, toCut, .15], [W2, toPitch, .008]), l2Rate: 5.2, l2Fade: .4, e1S: 1, e1R: .1, drvType: 0, drv: .3 }, "plate", [p => ["Mouth", [["fltCut", 260, 1300]], .5], p => ["Talk speed", [["l1Rate", .2, 9]], .4], Q.slide(), Q.dirt()]);
add("one-up", "One up", "Leads", "game retro bright", { aTab: 2, aPos: .55, aLev: .7, fltType: 1, fltCut: 14000, fltVel: 1.4, e1D: .35, e1S: .45, e1R: .05, l1Rate: 6.5, l1Shape: 1, l1Fade: .3, phase: 0, ...LK([W1, toPitch, .009]), drvType: 4, drv: .3 }, "close", [Q.spot("Thin"), Q.length(), p => ["Crunch", [["drv", 0, .8]], .375], Q.move("Shake", "m1Amt", .03)]);
add("overheat", "Overheat", "Leads", "distorted guitar hard", { mono: 1, glide: .06, aTab: 9, aPos: .32, aLev: .7, bLev: .4, bTab: 9, bPos: .2, bSemi: 7, l1Rate: 5.6, l1Fade: .5, ...LK([W1, toPitch, .01], [E2, toA, .25]), e2D: .5, e1S: 1, e1R: .16, drvType: 2, drv: .55, fltCut: 9000, tone: 4600 }, "ping", [Q.dirt(1), Q.spot("Heat"), Q.slide(), Q.tone()]);
add("night-whistle", "Night whistle", "Leads", "soft lonely airy", { mono: 1, glide: .05, aTab: 0, aPos: 0, aLev: .8, noiseLev: .12, noiseTone: .75, fltType: 1, fltCut: 6000, l1Rate: 5, l1Fade: .35, ...LK([W1, toPitch, .009], [W1, toVol, .1]), e1A: .05, e1S: .9, e1R: .22 }, "dark", [Q.air(), Q.slide(), Q.move("Shake", "m1Amt", .03), Q.soft()]);
// ---- plucks
const PL = { e1S: 0, e1R: .3 };
add("dew", "Dew", "Plucks", "soft short clean start", { ...PL, aTab: 0, aPos: .22, aLev: .85, fltCut: 1300, fltEnv: 1.6, e2D: .1, e1D: .4, e1R: .14, click: .06, fltVel: 1 }, "close", [Q.bright(), Q.length(), Q.soft(.2), Q.wide()]);
add("zero-g", "Zero G", "Plucks", "space glassy long start", { ...PL, aTab: 5, aPos: .45, aLev: .7, bLev: .28, bTab: 8, bPos: .35, bSemi: 12, bFine: 6, bSpread: 1, e2D: .9, ...LK([E2, toB, .4], [W2, toPan, .3]), l2Rate: .4, e1D: 2.4, e1R: 1.6, fltCut: 8000 }, { ...ROOMS.echo, dlyFb: .5, dlyMix: .28, ...R.cloud, revDecay: 5, revMix: .32 }, [Q.length(), Q.spot("Glass"), Q.bright(), Q.move("Shine", "bLev", .8)]);
add("neon-sign", "Neon sign", "Plucks", "bright synthwave sharp", { ...PL, aTab: 1, aPos: 1, aUni: 3, aDet: .2, fltCut: 480, fltRes: .5, fltEnv: 4, e2D: .2, e1D: .7, subLev: .2 }, "ping", [Q.bright(.5, .3, 5), Q.ring(), Q.length(), Q.wide()]);
add("quick-stab", "Quick stab", "Plucks", "chords house short", { ...PL, aTab: 13, aPos: .12, aUni: 5, aDet: .3, bLev: .4, bTab: 1, bPos: .9, bSemi: -12, fltCut: 1500, fltEnv: 2.4, e2D: .15, e1D: .28, e1R: .1, drvType: 0, drv: .3 }, "plate", [Q.bright(), Q.length(), Q.wide(), Q.dirt()]);
add("raindrop", "Raindrop", "Plucks", "water tiny playful", { ...PL, aTab: 0, aPos: 0, drop: -9, dropTime: .09, e1D: .22, e1R: .1, fltType: 1, fltCut: 9000, fltVel: 1.6, phase: 0, bLev: .15, bTab: 0, bPos: 0, bSemi: 19 }, "echo", [p => ["Drip", [["drop", 0, -30]], .3], Q.length(), p => ["Drip speed", [["dropTime", .02, .4]], .4], Q.dirt(.6)]);
add("circuit", "Circuit", "Plucks", "digital glitchy dirty", { ...PL, aTab: 10, aPos: .75, aLev: .7, e2D: .3, ...LK([E2, toA, -.6], [LUCK, toPan, .5], [LUCK, toCut, .15]), e1D: .45, fltType: 1, fltCut: 5200, drvType: 4, drv: .4 }, "ping", [Q.spot("Broken"), Q.length(), Q.bright(), p => ["Crunch", [["drv", 0, .95]], .42]]);
add("pogo", "Pogo", "Plucks", "bouncy vowel funny", { ...PL, aTab: 3, aPos: .1, e2D: .18, ...LK([E2, toA, .8]), e1D: .38, e1R: .12, fltCut: 4500, fltEnv: 1 }, "close", [Q.spot("Mouth"), Q.length(), Q.bright(), Q.wide()]);
// ---- bells
const BL = { e1S: 0, e1R: 1.4, fltType: 0, vel: .7 };
add("moonstone", "Moonstone", "Bells", "soft dark trap start", { ...BL, aTab: 0, aPos: 0, bLev: .1, bTab: 0, bPos: 0, bSemi: 24, fm: .34, e2D: .7, ...LK([E2, toFm, .22]), e1D: 2.6, aUni: 2, aDet: .1, aSpread: .8, click: .04 }, "dark", [Q.move("Metal", "fm", .9), Q.length(), Q.wide(), Q.dirt(.6)]);
add("ice-palace", "Ice palace", "Bells", "bright cold sharp", { ...BL, aTab: 0, aPos: 0, bLev: .22, bTab: 0, bPos: 0, bSemi: 21.73, fm: .72, e2D: 1.1, ...LK([E2, toFm, .3], [E2, toB, .2]), e1D: 3, aUni: 2, aDet: .12 }, "hall", [Q.move("Metal", "fm", 1), Q.length(), Q.wide(), Q.move("Shine", "bLev", .8)]);
add("haunted-toy", "Haunted toy", "Bells", "creepy lofi detuned", { ...BL, aTab: 8, aPos: .3, aSemi: 12, aLev: .7, bLev: .3, bTab: 0, bPos: .24, bFine: -22, drift: 1, l1Rate: 3.1, l1Shape: 0, ...LK([W1, toPitch, .012]), e1D: 1.1, e1R: .6, fltType: 1, fltCut: 3200, drvType: 4, drv: .32 }, "dark", [Q.old(), Q.move("Wobble", "m1Amt", .05), Q.length(), Q.bright()]);
add("iron-gate", "Iron gate", "Bells", "huge metal drill", { ...BL, aTab: 0, aPos: 0, aSemi: -12, bLev: .35, bTab: 0, bPos: 0, bSemi: 4.9, fm: .82, e2D: 2, ...LK([E2, toFm, .12]), e1D: 5, e1R: 2.6, noiseLev: .12, noiseDec: .08 }, "cloud", [Q.move("Metal", "fm", 1), Q.length(), Q.move("Weight", "bLev", 1), Q.dirt(.8)]);
// ---- pads
const PD = { e1A: .7, e1S: 1, e1R: 1.6, vel: .5 };
add("velvet", "Velvet", "Pads", "warm dark slow start", { ...PD, aTab: 1, aPos: .75, aUni: 5, aDet: .22, bLev: .5, bTab: 0, bPos: .25, bSemi: -12, fltCut: 620, fltRes: .1, fltKey: .3, l2Rate: .12, ...LK([W2, toCut, .1]), e1A: 1.1, e1R: 2.2 }, "cloud", [Q.bright(), Q.soft(3), Q.length(), Q.wide()]);
add("skyline", "Skyline", "Pads", "wide saw rage start", { ...PD, aTab: 1, aPos: 1, aUni: 7, aDet: .4, aSpread: 1, bLev: .5, bTab: 1, bPos: 1, bSemi: 12, bUni: 5, bDet: .4, bSpread: 1, fltCut: 2600, fltRes: .12, e1A: .12, e1R: .7 }, "hall", [Q.bright(), Q.wide(), Q.soft(2), Q.dirt(.7)]);
add("machine-angels", "Machine angels", "Pads", "choir cold heavenly", { ...PD, aTab: 12, aPos: .15, aUni: 4, aDet: .26, aSpread: 1, bLev: .4, bTab: 12, bPos: .6, bSemi: 12, bUni: 3, l2Rate: .09, noiseLev: .03, noiseTone: .8, ...LK([W2, toA, .25], [W2, toB, .3]), fltType: 1, fltCut: 6500, e1A: .5 }, "cloud", [Q.spot("Vowel"), Q.air(), Q.soft(3), Q.wide()]);
add("first-frost", "First frost", "Pads", "glassy shimmer high", { ...PD, aTab: 5, aPos: .7, aSemi: 12, aUni: 3, aDet: .14, bLev: .5, bTab: 14, bPos: .5, l1Rate: .23, l2Rate: 5.5, l2Shape: 4, ...LK([W1, toB, .35], [W2, toVol, .18], [W2, toPan, .3]), fltType: 4, fltCut: 420, e1A: .9, e1R: 2.6 }, "cloud", [Q.spot("Glass"), Q.move("Twinkle", "m2Amt", .8), Q.soft(3), Q.length()]);
add("deep-end", "Deep end", "Pads", "underwater moving dark", { ...PD, aTab: 13, aPos: .4, aUni: 3, aDet: .3, subLev: .4, l1Rate: .35, ...LK([W1, toCut, .28], [W1, toA, .3], [W2, toPitch, .004]), l2Rate: 3.1, fltType: 2, fltCut: 520, fltRes: .62, e1A: .6 }, "dark", [Q.bright(), Q.ring(), p => ["Current", [["l1Rate", .05, 3]], .5], Q.sub()]);
add("sunrise", "Sunrise", "Pads", "rising bright hopeful", { ...PD, aTab: 1, aPos: 1, aUni: 6, aDet: .3, bLev: .5, bTab: 2, bPos: .3, bFine: 8, fltCut: 240, fltEnv: 4.6, e2A: 3.2, e2D: 2, e2S: .6, e1A: .4, e1R: 1.8, fltRes: .3 }, "hall", [p => ["Rise time", [["e2A", .2, 9]], .5], Q.bright(), Q.ring(), Q.wide()]);
add("paper-strings", "Paper strings", "Pads", "strings retro disco", { ...PD, aTab: 15, aPos: .7, aUni: 6, aDet: .3, aSpread: 1, bLev: .5, bTab: 15, bPos: .9, bSemi: 12, bUni: 4, bDet: .3, l1Rate: 5.8, ...LK([W1, toPitch, .004], [W2, toSpread, .4]), l2Rate: .5, fltType: 1, fltCut: 5500, e1A: .16, e1R: .6 }, { ...ROOMS.hall, wideOn: 1, wide: .6 }, [Q.bright(), Q.wide(), Q.soft(1.5), Q.old()]);
add("dead-planet", "Dead planet", "Pads", "scary dark film", { ...PD, aTab: 11, aPos: .2, aSemi: -12, aUni: 3, aDet: .35, bLev: .4, bTab: 14, bPos: .3, bSemi: 7, noiseLev: .08, noiseTone: .3, l1Rate: .07, l2Rate: .31, ...LK([W1, toA, .5], [W2, toB, .35], [W1, toCut, .15]), fltCut: 1500, fltRes: .25, e1A: 1.6, e1R: 3, drvType: 0, drv: .3 }, "cloud", [Q.spot("Danger"), Q.bright(), Q.air(), Q.dirt()]);
add("breathe", "Breathe", "Pads", "airy human soft", { ...PD, aTab: 3, aPos: .55, aLev: .3, aUni: 3, aDet: .2, noiseLev: .55, noiseTone: .85, fltType: 6, fltCut: 700, fltRes: .5, fltKey: .5, l1Rate: .2, ...LK([W1, toCut, .12], [W1, toVol, .25]), e1A: .8 }, "cloud", [Q.air(), p => ["Mouth", [["fltCut", 300, 1700]], .5], p => ["Breath speed", [["l1Rate", .05, 2.5]], .4], Q.soft(3)]);
// ---- retro keys
add("chapel-club", "Chapel club", "Retro keys", "organ house bouncy", { aTab: 6, aPos: .25, aLev: .8, phase: 0, click: .12, bLev: .3, bTab: 0, bPos: 0, bSemi: 19, e1D: .3, e1S: .55, e1R: .06, fltType: 1, fltCut: 3200, fltEnv: 1, e2D: .1, drvType: 1, drv: .25 }, "plate", [Q.spot("Stops"), Q.bright(), Q.length(), Q.dirt()]);
add("vhs", "VHS", "Retro keys", "lofi nostalgic wobbly start", { aTab: 7, aPos: .22, aUni: 2, aDet: .22, aSpread: .9, bLev: .3, bTab: 0, bPos: .25, bSemi: 12, drift: 1, l1Rate: .9, l2Rate: 6.1, ...LK([W1, toPitch, .009], [W2, toPitch, .0025]), e1D: 2.2, e1S: .25, e1R: .5, fltType: 1, fltCut: 2600, noiseLev: .012, drvType: 1, drv: .3 }, "plate", [Q.old(), Q.move("Wobble", "m1Amt", .04), Q.bright(), Q.dirt()]);
add("funk-box", "Funk box", "Retro keys", "tight funky sharp", { aTab: 2, aPos: .82, phase: 0, bLev: .45, bTab: 2, bPos: .6, bFine: 7, fltType: 3, fltKey: 1, fltCut: 1500, fltRes: .35, fltEnv: 1.3, e2D: .12, e1D: .7, e1S: 0, e1R: .05, fltVel: 1.6, click: .2, drvType: 0, drv: .35 }, "close", [Q.bright(), Q.length(), Q.ring(), Q.dirt()]);
add("eighty-four", "Eighty-four", "Retro keys", "brassy big synthwave", { aTab: 1, aPos: 1, aLev: .6, aUni: 2, aDet: .18, bLev: .6, bTab: 2, bPos: .1, bFine: -8, drift: .5, fltCut: 700, fltRes: .15, fltEnv: 2.6, e2A: .06, e2D: .6, e2S: .4, e1A: .02, e1S: .8, e1R: .3, fltVel: 1.2 }, "hall", [Q.bright(), Q.soft(.8), Q.wide(), Q.old()]);
// ---- textures
add("static-sea", "Static sea", "Textures", "noise calm background", { aLev: 0, noiseLev: .8, noiseTone: .7, fltType: 3, fltCut: 900, fltRes: .3, fltKey: .4, l1Rate: .11, l2Rate: .19, ...LK([W1, toCut, .25], [W2, toVol, .5], [W2, toPan, .3]), e1A: 1.5, e1S: 1, e1R: 2.5 }, "hall", [Q.bright(), Q.ring(), p => ["Wave speed", [["l1Rate", .03, 1.5]], .4], Q.soft(4)]);
add("lost-satellite", "Lost satellite", "Textures", "random space beeps", { aTab: 0, aPos: 0, aLev: .6, l1Shape: 4, l1Rate: 7, l2Shape: 4, l2Rate: 5.3, ...LK([W1, toPitch, .5], [W2, toPan, .8], [W2, toVol, .7]), bTab: 0, bPos: 0, bSemi: 17, fm: .3, e1A: .2, e1S: 1, e1R: 1, fltType: 0 }, { ...ROOMS.echo, dlyFb: .6, dlyMix: .4 }, [p => ["Speed", [["l1Rate", 1, 20], ["l2Rate", .8, 16]], .4], Q.move("Range", "m1Amt", 1), Q.move("Metal", "fm", 1), Q.soft(2)]);
add("engine-room", "Engine room", "Textures", "machine drone dark", { aTab: 10, aPos: .5, aSemi: -24, aUni: 3, aDet: .12, noiseLev: .25, noiseTone: .35, l1Shape: 2, l1Rate: 7.5, l2Rate: .13, ...LK([W1, toVol, .35], [W1, toCut, .12], [W2, toA, .4]), fltCut: 900, fltRes: .4, e1A: .8, e1S: 1, e1R: 1.5, drvType: 2, drv: .4 }, "dark", [p => ["Engine speed", [["l1Rate", .8, 24]], .5], Q.bright(), Q.air(), Q.dirt()]);
}

// ---------- recorded instruments: library/index.json, one folder each
let LIB = [], libP = null; const libFull = new Map();
const REC_CAT = { "Bells and mallets": "Mallets" };
const REC_START = new Set(["grand", "felt", "night-keys", "strings", "choir", "clean-electric", "bells"]);
const loadLib = () => libP ??= Host.lib("index.json").then(L => { LIB = L.filter(i => i.cat !== "drums").map(i => ({ ...i, cat: REC_CAT[i.cat] || i.cat, rec: true, start: REC_START.has(i.id) })); libV = Object.fromEntries(L.map(i => [i.id, i.bytes])); }).catch(e => { libP = null; throw e; });
let libV = {}; const allSounds = () => [...SOUNDS, ...LIB], soundBy = id => SOUNDS.find(s => s.id === id) || LIB.find(s => s.id === id);
// Loaded instruments share 32 slots. Beyond about 45 MB (each is held twice: once to play live, once to make loops), the ones this song doesn't use and that were played longest ago make room.
const slots = new Map(), CAP = 45e6; let slotNo = 0, slotQ = Promise.resolve();
const needInst = id => (slotQ = slotQ.catch(() => {}).then(async () => {
  const had = slots.get(id); if (had) { slots.delete(id); slots.set(id, had); return had.slot; } await loadLib(); const v = libV[id];
  if (!libFull.has(id)) libFull.set(id, await Host.lib(id + "/inst.json", v)); const d = libFull.get(id), used = new Set(Object.values(song?.pats || {}).map(q => q.snd?.id));
  let size = [...slots.values()].reduce((n, s) => n + s.size, 0); for (const pass of [0, 1]) for (const [k, s] of [...slots]) if ((size > CAP * (1 + pass) || slots.size > 24) && (pass || !used.has(k))) { slots.delete(k); Host.instDrop(s.slot); size -= s.size; }
  const busy = new Set([...slots.values()].map(s => s.slot)); do slotNo = (slotNo + 1) % 32; while (busy.has(slotNo)); const slot = slotNo;   // a slot just emptied is the last to be used again, so nothing old can play from it
  const rows = d.zones.flatMap(z => [z.s, z.n, z.root, z.tune || 0, z.lo, z.hi, z.vlo ?? 0, z.vhi ?? 127, z.rr || 0, ...(z.loop || [0, 0]), z.gain || 0, 0]); slots.set(id, { slot, size: await Host.inst(slot, id, v, rows, d.gain || 0, d.oneShot) }); return slot;
}));
// Drum hits are made by the engine, except the recorded ones from LIVE0 on, which are cut from one instrument.
const cutDone = new Set(); async function needHits(ids) { await Host.drums(ids.filter(h => h < LIVE0)); const L = ids.filter(h => h >= LIVE0 && !cutDone.has(h)); if (!L.length) return; await Host.cuts(await needInst("live-percussion"), L.map(h => [h, h - LIVE0])); L.forEach(h => cutDone.add(h)); }
const RECBASE = { aLev: 0, smpLev: 1, fltType: 1, fltCut: 20000, e1D: 1, e1S: 1, vel: 1, phase: 0 };
// A recorded instrument as a sound like any other: quick controls, and the whole synth behind it.
function recSound(i) {
  const d = libFull.get(i.id), env = d?.env || { a: 0, r: .3 }, r = Math.max(.02, env.r);
  return { ...i, fx: d?.fx || {}, p: { ...RECBASE, e1A: Math.max(.001, env.a), e1R: r }, macros: [["Bright", [["fltCut", 300, 20000]], 1], ["Soft start", [["e1A", .001, 1.2]], Math.min(.8, env.a / 1.2)], ["Length", [["e1R", .02, r * 6]], .4], ["Old tape", [["drift", 0, 1], ["drv", 0, .35], ["tone", 20000, 4500]], 0]] };
}
const LOGS = new Set(["fltCut", "tone", "l1Rate", "l2Rate"]);
// Everything a pattern's sound is: its starting point, what the quick controls do to it, and what was changed by hand.
function soundOf(snd) {
  const base = soundBy(snd?.id), sound = base?.rec ? recSound(base) : base || SOUNDS[0], p = { ...SYN0, ...sound.p, ...snd?.p };
  sound.macros.forEach(([, L, at], i) => {
    const m = snd?.m?.[i]; if (m == null || Math.abs(m - at) < 1e-4) return;
    for (const [k, lo, hi] of L) { const f = LOGS.has(k) ? x => Math.log(Math.max(x, 1e-3)) : x => x, u = m < at ? (at - m) / at : (m - at) / (1 - at), y = f(p[k]) + (f(m < at ? lo : hi) - f(p[k])) * u; p[k] = LOGS.has(k) ? Math.exp(y) : y; }
  });
  return { sound, p };
}
const KITPAD = { tune: 0, dec: 1, lev: 1, pan: 0, choke: 0, tone: 1, drive: 0, rev: 0, start: 0 }, PADF = ["h", "tune", "dec", "lev", "pan", "choke", "tone", "drive", "rev", "start"];
// The engine rows a pattern needs. Its drums are made, or its recording loaded, first.
async function soundRows(q) {
  if (q.inst === 9) { const kit = DRUMKITS.find(k => k.id === q.kit) || DRUMKITS[0], L = kit.pads.map((d, i) => ({ ...KITPAD, ...d, ...q.pads?.[i] })); await needHits([...new Set(L.map(d => d.h))]); return L.flatMap((d, i) => PADF.map((k, f) => [1000 + i * 12 + f, +d[k] || 0])); }
  if (q.inst !== 7) return []; const id = q.snd?.id; if (!SOUNDS.some(s => s.id === id)) await loadLib(); const slot = soundBy(id)?.rec ? await needInst(id) : 0, { p } = soundOf(q.snd); return SYN.map((k, i) => [i, k === "smpInst" ? slot : +p[k] || 0]);
}
