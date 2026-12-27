// Your own drum sounds. A song keeps a list of them, song.own = [{ src, name, pad }], and a pad that plays one says which: pads[i].own = src.
// Each is made ready like the built-in hits: starts the moment it's tapped, one level, up to eight seconds.
const SHOT_MAX = 48, SHOT0 = 460, SHOTLEV = [.95, .9, .9, .35, .28, .5, .4, .8, .85, .8, .6, .35, .3, .35, .4, .5];
const shotOf = src => song.own?.find(o => o.src === src), shotIn = new Map();   // hit number: the sound that is in it. The picture of its wave tells two sounds with the same number apart
async function shotHit(src) {
  const pk = peaks[src]; if (!pk) return null; for (const [h, o] of shotIn) if (o.src === src && o.pk === pk) { shotIn.delete(h); shotIn.set(h, o); await o.ready; return h; }
  let h = SHOT0; while (h < SHOT0 + 52 && shotIn.has(h)) h++; if (h === SHOT0 + 52) { h = shotIn.keys().next().value; shotIn.delete(h); } const o = { src, pk, ready: null }; shotIn.set(h, o); o.ready = Host.own(h, src); try { await o.ready; } catch (e) { if (shotIn.get(h) === o) shotIn.delete(h); throw e; } return h;
}
// What a file is, from its name, or else from the folder it was in. -1 if neither says.
const SHOTWORDS = [[5, /\b(rims?|rim ?shots?|side ?sticks?|rs)\b/], [0, /\b(kicks?|kik|bd|bass ?drums?)\b/], [1, /\b(snares?|snr|sn|sd)\b/], [2, /\b(claps?|clp|cp)\b/], [10, /\b(snaps?|fingers?)\b/], [13, /\b(shakers?|shakes?|maracas?|tamb\w*|cabasa)\b/], [12, /\b(crash\w*|cymbals?|rides?|splash|china|cym)\b/], [4, /\b(open|oh|ohh|hho|ophat)\b/], [3, /\b(hats?|hihats?|hh|hhc|chh?|closed)\b/], [7, /\b(808s?|subs?|toms?|bass|basses)\b/], [6, /\b(perc\w*|congas?|bongos?|cow ?bells?|wood\w*|claves?|triangles?|blocks?|tablas?|djembe|timbal\w*|agogo|bells?)\b/], [15, /\b(fx|sfx|effects?|risers?|sweeps?|impacts?|vox|vocals?|chants?|reverse|noise|lasers?|sirens?|tags?|transitions?|fills?)\b/]];
const shotGuess = path => { for (const part of path.split("/").reverse()) { const w = part.replace(/\.\w{2,4}$/, "").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\b(\d{1,3})(?=[a-z])|([a-z])(?=\d)/g, "$1$2 "); for (const [p, r] of SHOTWORDS) if (r.test(w)) return p; } return -1; };
// The best place for each: its own pad, then the second one of its kind, then any pad nothing asked for. The rest wait in the list.
function shotPlace(L) {
  const at = {}, second = { 0: 8, 1: 9, 2: 10, 3: 11, 6: 14, 14: 6, 7: 15 }; for (const o of L) { const p = o.pad; if (p < 0) continue; if (at[p] === undefined) at[p] = o; } for (const o of L) { const q = second[o.pad]; if (q !== undefined && at[o.pad] !== o && at[q] === undefined) at[q] = o; }
  const free = [6, 14, 15, 5, 13, 10, 9, 8, 7, 2, 12, 11, 4, 3, 1, 0].filter(p => at[p] === undefined); for (const o of L) if (o.pad < 0 && free.length) at[free.shift()] = o; return at;
}
const isAudio = n => /\.(wav|wave|aif|aiff|mp3|m4a|aac|flac|ogg|caf)$/i.test(n) && !/(^|\/)(__MACOSX|\.)/.test(n);
// The sounds inside a zip. Only names are read until a sound is wanted.
async function unzip(file) {
  const b = await Host.bytes(file), v = new DataView(b.buffer, b.byteOffset, b.byteLength), bad = () => Error("That zip couldn't be opened. Unzip it first, then pick the sounds."); let e = b.length - 22; while (e >= 0 && e > b.length - 66000 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0 || v.getUint32(e, true) !== 0x06054b50) throw bad();
  const out = []; let at = v.getUint32(e + 16, true); for (let i = v.getUint16(e + 10, true); i-- && at + 46 <= b.length && v.getUint32(at, true) === 0x02014b50;) {
    const flags = v.getUint16(at + 8, true), how = v.getUint16(at + 10, true), size = v.getUint32(at + 20, true), full = v.getUint32(at + 24, true), n = v.getUint16(at + 28, true), head = v.getUint32(at + 42, true), name = new TextDecoder().decode(b.subarray(at + 46, at + 46 + n)); at += 46 + n + v.getUint16(at + 30, true) + v.getUint16(at + 32, true);
    if (!isAudio(name) || flags & 1 || how !== 0 && how !== 8 || full > 30e6 || head + 30 > b.length) continue;
    out.push({ name, get: async () => { const s = head + 30 + v.getUint16(head + 26, true) + v.getUint16(head + 28, true), raw = b.subarray(s, s + size); if (!how) return new File([raw], name.split("/").pop()); const r = new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader(), parts = []; let got = 0; for (;;) { const { done, value } = await r.read(); if (done) break; if ((got += value.length) > full) { r.cancel().catch(() => {}); throw Error("damaged"); } parts.push(value); } return new File(parts, name.split("/").pop()); } });
  } return out;
}
// Files or zips in, sounds in the song out. Nothing in the song changes until they have all been read.
async function shotLoad(files, most = SHOT_MAX) {
  let L = []; for (const f of files) if (/\.zip$/i.test(f.name || "")) L.push(...await unzip(f)); else if (isAudio(f.name || "") || f.type?.startsWith("audio/")) L.push({ name: f.name || "Sound", get: async () => f }); if (!L.length) throw Error("There are no sounds in there. Pick WAV, MP3 or M4A files, or a zip of them.");
  L.forEach(o => (o.pad = shotGuess(o.name))); const all = L.length, first = new Set(Object.values(shotPlace(L))); L = [...L.filter(o => first.has(o)), ...L.filter(o => !first.has(o))].slice(0, most); const got = []; let bad = 0;
  for (const [i, o] of L.entries()) { if (L.length > 1) toast(`Loading ${i + 1} of ${L.length}…`, 60000); let id = newSrc(); try { let a = await Host.importFile(id, await o.get()); if (a.frames > SR * 8) { const k = newSrc(); a = await Host.crop(k, id, 0, SR * 8); Host.free(id); reserved.delete(id); id = k; } if (peakOf(a.peaks) < .001) throw Error("silent"); peaks[id] = a.peaks; got.push({ src: id, name: o.name.split("/").pop().replace(/\.\w{2,4}$/, "").replace(/_+/g, " ").trim().slice(0, 40) || "Sound", pad: o.pad }); } catch { bad++; Host.free(id); reserved.delete(id); } }
  if (!got.length) throw Error("Those sounds couldn't be opened. Try WAV, MP3 or M4A."); return { got, bad, left: all - L.length };
}
// Sounds that pads play stay. The rest of the list makes room for new ones. `but`: a pattern that is about to get a new kit.
const shotUsed = (s, but) => new Set(Object.entries(s.pats || {}).flatMap(([k, q]) => k === but ? [] : Object.values(q.pads || {}).map(p => p.own)).filter(v => v != null));
function shotRoom(s, but) { const n = SHOT_MAX - shotUsed(s, but).size; if (n < 1) throw Error(`A song holds ${SHOT_MAX} of your own sounds, and pads are using them all`); return n; }
function shotAdd(s, got) { const L = [...(s.own || [])], used = shotUsed(s); while (L.length + got.length > SHOT_MAX) { const i = L.findIndex(o => !used.has(o.src)); if (i < 0) break; L.splice(i, 1); } s.own = [...L, ...got]; got.forEach(o => reserved.delete(o.src)); }
// From a backup, which can come from anyone.
function shotClean(s) { const ok = i => Number.isInteger(i) && i >= 0 && i < 512; s.own = (Array.isArray(s.own) ? s.own : []).filter(o => o && ok(o.src) && typeof o.name === "string").slice(0, SHOT_MAX).map(o => ({ src: o.src, name: o.name.slice(0, 40), pad: Number.isInteger(o.pad) && o.pad >= -1 && o.pad < 16 ? o.pad : -1 })); if (!s.own.length) delete s.own; for (const q of Object.values(s.pats || {})) for (const p of Object.values(q.pads || {})) if ("own" in p && !s.own?.some(o => o.src === p.own)) delete p.own; }
