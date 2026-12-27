// The library, continued: people's own loop files, and what suits a voice that is already recorded.
// An own loop is kept on the phone as a small record next to the songs: { id: "L…", shelf: 1, name, kind, src, frames, bars, bpm, key, scale, tuned, gain, pic, tracks: [], saved }. Its audio is stored under that id, so a backup carries it like a song.
// In a song it is a `chop` pattern with `whole`: the file plays through once per loop, always made from the original at the song's key and tempo. The song keeps its own copy, so taking a loop off the shelf never touches a song.
let ownLoops = [];
const ownSay = { lead: "melodies", chords: "chords", bass: "808s", drums: "drums" }, ownBy = id => ownLoops.find(l => l.id === id), ownIn = q => q?.from?.startsWith("own.") ? q.from.slice(4) : "";
async function ownRead() { ownLoops = (await Host.loops().catch(() => [])).filter(l => ownSay[l.kind] && l.bars > 0 && l.bpm > 0); }

// One out of a backup: only numbers and names that make sense.
function ownClean(raw) {
  const l = clean(raw), n = (v, d, a, z) => typeof v === "number" ? clamp(v, a, z) : d; if (!l || !/^L\w{1,39}$/.test(l.id) || !ownSay[l.kind] || !Number.isInteger(l.src) || l.src < 0 || l.src > 511 || !(l.frames >= 960) || !(l.bpm >= 20 && l.bpm <= 400)) return null;
  return { id: l.id, shelf: 1, name: String(l.name || "My loop").slice(0, 60), kind: l.kind, src: l.src, frames: Math.round(l.frames), bars: Math.round(n(l.bars, 1, 1, 64)), bpm: l.bpm, key: Math.round(n(l.key, 0, 0, 11)), scale: Math.round(n(l.scale, 1, 0, SCALES.length - 1)), tuned: !!l.tuned, gain: n(l.gain, 1, .05, 10), pic: Array.isArray(l.pic) ? l.pic.slice(0, 30).map(v => Math.round(n(v, 0, 0, 99))) : [], tracks: [], saved: n(l.saved, Date.now(), 0, Date.now()) };
}

// ---------- key and speed
// Loop files usually have both in their name. A bare number only counts as a tempo if the file is then a whole number of bars.
function ownName(name, secs) {
  const n = name.replace(/_/g, " "), whole = b => { const x = secs * b / 240; return b >= 60 && b <= 200 && Math.abs(x - Math.round(x)) < .02 * x && Math.round(x) > 0; }, said = /(?:^|\D)(\d{2,3}(?:\.\d+)?)\s*bpm/i.exec(n), bpm = said ? +said[1] : +([...n.matchAll(/(?:^|[\s\-([])(\d{2,3})(?=$|[\s\-)\]])/g)].map(m => m[1]).find(b => whole(+b)) || 0);
  const k = /(?:^|[\s\-([])([A-G])\s?(#|♯|b|♭|sharp|flat)?\s?(minor|major|min|maj|m)?(?=$|[\s\-)\].])/.exec(n) || /(?:^|[\s\-([])([a-g])(#|b)?\s?(minor|major|min|maj)(?=$|[\s\-)\].])/i.exec(n); if (!k || !k[2] && !k[3]) return { bpm: bpm >= 40 && bpm <= 260 ? bpm : 0 };
  const sharp = /^[#♯]|^sharp/i.test(k[2] || ""), key = ({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[k[1].toUpperCase()] + (k[2] ? sharp ? 1 : 11 : 0)) % 12; return { bpm: bpm >= 40 && bpm <= 260 ? bpm : 0, key, scale: /^maj/i.test(k[3] || "") ? 0 : 1 };
}
// How many bars a file holds at a tempo. What is left over is its last note ringing out.
const ownBars = (secs, bpm) => { const x = secs * bpm / 240, two = 2 ** Math.floor(Math.log2(Math.max(1, x) + .06)); return x / two < 1.4 ? two : Math.max(1, Math.floor(x + .06)); };
async function ownLearn(id, frames, name, kind) {
  const secs = frames / SR, said = ownName(name, secs), r = frames < SR * 1.2 ? { bpm: 0, tempoConf: 0, conf: 0, key: 0, scale: 1 } : await Host.analyze([id]); let bpm = said.bpm;
  if (!bpm) {   // a loop is a whole number of bars, so its length says more than its sound, unless the beat in it is very clear
    const heard = r.bpm || 120, off = b => { const d = Math.log2(b / heard); return Math.abs(d - Math.round(d)); }, fit = [1, 2, 4, 8, 16, 32].map(b => 240 * b / secs).filter(b => b >= 68 && b <= 190).sort((a, b) => off(a) - off(b) || Math.abs(Math.log2(a / heard)) - Math.abs(Math.log2(b / heard)))[0];
    bpm = fit && (off(fit) < .04 || r.tempoConf < .5) ? fit : r.bpm || fit || 120;
  }
  const bars = ownBars(secs, bpm), tuned = kind !== "drums" && (said.key != null || r.conf > .25); return { bpm, bars, tuned, key: tuned ? said.key ?? r.key : 0, scale: tuned ? said.scale ?? r.scale : 1 };
}
// The front of a file made by an MP3 encoder is a breath of silence, which would push every hit late.
async function ownTrim(id, frames, info) {
  const over = frames - info.bars * 240 / info.bpm * SR; if (over < 200) return [id, frames]; const n = Math.min(4800, frames), w = await Host.wave(id, 0, n, n / 16), top = peakOf(peaks[id]); let i = 0; while (i < w.length / 2 && Math.max(w[2 * i + 1], -w[2 * i]) < top * .01) i++; const cut = Math.min(i * 16 - 16, over); if (!(cut > 200) || i * 2 >= w.length) return [id, frames];
  const to = newSrc(), a = await Host.crop(to, id, Math.round(cut), frames - Math.round(cut)); peaks[to] = a.peaks; ownDrop(id); return [to, a.frames];
}
const ownDrop = id => { Host.free(id); delete peaks[id]; reserved.delete(id); };

// ---------- bringing files in
async function ownAdd(files, kind) {
  await Host.start(); const got = [], bad = []; let why = "";
  for (const [i, f] of files.entries()) {
    toast(files.length > 1 ? `Loading ${i + 1} of ${files.length}…` : "Finding its key and speed…", 60000); let id = newSrc(); try {
      const a = await Host.importFile(id, f), name = (f.name || "My loop").replace(/\.\w+$/, "").slice(0, 60); let n = a.frames; peaks[id] = a.peaks; if (n > SR * 90) throw Error(`${name} is as long as a song. Add it from Beats instead.`); if (n < SR * .3 || peakOf(a.peaks) < .002) throw Error(`${name} is too short or silent.`);
      const info = await ownLearn(id, n, name, kind); [id, n] = await ownTrim(id, n, info); const P = peaks[id], B = P.length / 2, top = peakOf(P), pic = Array.from({ length: 30 }, (_, k) => { let m = 0; for (let j = Math.floor(k * B / 30); j < Math.max(Math.floor((k + 1) * B / 30), Math.floor(k * B / 30) + 1); j++) m = Math.max(m, P[2 * j + 1], -P[2 * j]); return Math.round(m / top * 99); });
      const l = { id: "L" + Date.now().toString(36) + i.toString(36) + Math.random().toString(36).slice(2, 5), shelf: 1, name, kind, src: id, frames: n, ...info, gain: ownLevel(P), pic, tracks: [], saved: Date.now() }; if (!await Host.save(l, [id])) why = "Your phone is nearly full, so this loop may not be here next time."; ownLoops.unshift(l); got.push(l);
    } catch (e) { bad.push(/ is (as long|too short)/.test(e.message) ? e.message : `${f.name || "That file"} couldn't be opened. Try MP3, M4A or WAV.`); } finally { ownDrop(id); }
  }
  $("#toast").classList.remove("on"); if (!got.length) throw Error(bad[0]); if (got.length === 1) await useOwn(kind, got[0].id); toast(bad[0] || why || (got.length > 1 ? `${got.length} loops added. Tap one to hear it.` : ownTold(got[0])), 5000);
}
// Every file comes in at about the level of our own loops, whatever it was exported at.
const ownLevel = p => { const v = []; for (let i = 0; i < p.length; i += 2) v.push(Math.max(p[i + 1], -p[i])); v.sort((a, b) => a - b); const top = v.at(-1) || 1; return +clamp(Math.min(.5 / (v[Math.floor(v.length * .9)] || top), .95 / top), .1, 8).toFixed(3); };
const ownTold = l => [l.tuned ? keyName(l.key, l.scale) : "", Math.round(l.bpm) + " BPM"].filter(Boolean).join(", ");

// ---------- in the song
async function useOwn(kind, id) {
  const l = ownBy(id), first = !song.tracks.some(t => t.clips.length); if (!l) return; await Host.start(); const t = loopTrack(kind); if (!t && song.tracks.length >= MAX) throw Error(`${MAX} tracks is the limit`); snap(); if (ownIn(loopPat(t)) === id) return loopOut(t);
  const src = newSrc(), a = await Host.borrow(l.id, l.src, src); if (!a) throw Error("That loop isn't on this phone any more. Add the file again."); peaks[src] = a.peaks;
  if (first) { let b = l.bpm; while (b > 190) b /= 2; while (b < 68) b *= 2; Object.assign(song, { bpm: Math.round(b * 100) / 100, alt: null }); if (l.tuned) setKey(l.key, l.scale, "beat"); }
  const c = { src, frames: a.frames, name: l.name, gain: l.gain, bpm: l.bpm, key: l.key, scale: l.scale, tuned: l.tuned, match: 1, cut: 1, hold: 0, how: "hits", whole: 1, bars: l.bars, pads: [{ a: 0, b: a.frames, st: 0, sp: 1, rev: 0, tape: 0, g: 1 }] }, made = await libAdd({ inst: 0, bars: [1, 2, 4, 8].reduce((x, y) => Math.abs(y - l.bars) < Math.abs(x - l.bars) ? y : x), notes: [[0, 0, 1, .85]], chop: c, from: "own." + id });
  loopLay(kind, t, made, l.name, { gain: OWN_GAIN[kind] }, l.name.slice(0, 24)); reserved.delete(src); reserved.delete(made.src); commit(); fitZoom(); hearLoop();
}
const OWN_GAIN = { lead: .5, chords: .45, bass: .6, drums: 1 };
// The loop as the timeline plays it: moved to the song, exactly on its bars, with the ring of its last note carried over to the start of the next round.
async function ownRender(pid) {
  const q = song.pats[pid], key = patKey(pid), c = q.chop, R = speedOf(c), K = moveOf(c), bar = 4 * spb(), bars = c.bars * R * song.bpm / c.bpm, unit = c.match ? bars * bar : c.bars * 240 / c.bpm * SR, times = c.match && bars < 1 ? Math.round(1 / bars) : 1, fr = Math.round(unit * times), id = newSrc(); let from = c.src;
  if (Math.abs(R - 1) > 1e-5 || K) { from = newSrc(); await Host.warp(c.src, from, R, K, false); }
  const m = Math.round(c.frames * R), len = Math.min(m, Math.round(unit)), rows = []; for (let i = 0; i < times; i++) { rows.push([0, len, 1e9, Math.round(i * unit), c.gain]); if (m > len) rows.push([len, Math.min(m - len, len), 1e9, Math.round((i + 1) * unit) % fr, c.gain]); }
  const a = await Host.lay(id, from, rows, fr); if (from !== c.src) { Host.free(from); reserved.delete(from); } peaks[id] = a.peaks; madeFrom.set(id, key); return id;
}

// ---------- one loop's own page, from the library or from its clip
function ownSheet(arg) {
  const pid = arg.pid ?? Object.keys(song.pats || {}).find(p => ownIn(song.pats[p]) === arg.id && patTrack(p)), l = ownBy(arg.id), c = pid ? song.pats[pid].chop : l; if (!c) return; const chip = (a, n, on) => `<button ${a} class="${on ? "on" : ""}" aria-pressed="${!!on}">${n}</button>`, bars = [...new Set([1, 2, 4, 8, 16, Math.round(c.bars)])].sort((a, b) => a - b);
  return { title: esc(c.name), in: pid ? 1 : 0, play: pid ? 1 : 0, html: `<p class="note">${c.tuned ? "In " + keyName(c.key, c.scale) : "No key"}, ${Math.round(c.bpm)} BPM. It plays in your song's key and speed. If that sounds wrong, put it right here.</p>${pid ? `<div class="seg ownm">${chip('data-m="1"', "Fit my song", c.match)}${chip('data-m="0"', "As recorded", !c.match)}</div>` : ""}<h4>How long is it?</h4><div class="seg">${bars.map(n => chip(`data-b="${n}"`, n + (n === 1 ? " bar" : ""), n === c.bars)).join("")}</div><h4>What key is it in?</h4><div class="prs lbo">${chip('data-k="-1"', "No key", !c.tuned)}${KEYS.map((_, i) => chip(`data-k="${i}"`, keyRoot(i, c.scale), c.tuned && i === c.key)).join("")}${c.tuned ? chip('data-s="1"', "Minor", c.scale !== 0) + chip('data-s="0"', "Major", c.scale === 0) : ""}</div>`,
    foot: `${pid ? `<button class="big alt" data-cut>Cut it into pads</button>` : ""}${l ? `<button class="big alt" data-del>Remove from library</button>` : ""}`,
    on(b) {
      sheet.el.addEventListener("click", async e => {
        const x = e.target.closest("button"), d = x?.dataset; if (!d || busy) return; const at = b.scrollTop, put = {}; if (d.b) Object.assign(put, { bars: +d.b, bpm: +d.b * 240 * SR / c.frames }); else if (d.k) Object.assign(put, +d.k < 0 ? { tuned: false } : { tuned: true, key: +d.k }); else if (d.s) put.scale = +d.s; else if (!("m" in d || "cut" in d || "del" in d)) return; busy = true; try {
          if ("del" in d) { if (!d.sure) { d.sure = 1; x.textContent = "Tap again"; return; } ownLoops = ownLoops.filter(q => q !== l); await Host.remove(l.id); toast("Gone from your library. Songs that use it keep it."); return openSheet("loops"); }
          if ("cut" in d) { const n = clone(c); delete n.whole; delete n.bars; n.pads = await chopCuts(n, "hits", 16); snap(); const q = song.pats[pid] = { ...clone(song.pats[pid]), chop: n, bars: [1, 2, 4, 8].reduce((a, z) => Math.abs(z - c.bars) < Math.abs(a - c.bars) ? z : a) }; q.notes = chopStraight(q); await rerender(pid); commit(); return openSheet("pattern", pid); }
          if (l && !("m" in d)) { Object.assign(l, put); Host.save(l, []).catch(() => {}); } if (pid) { snap(); song.pats[pid] = clone(song.pats[pid]); Object.assign(song.pats[pid].chop, put, "m" in d ? { match: +d.m } : {}); await rerender(pid); commit(); }
        } catch (z) { fail(z); } finally { busy = false; } if (sheet?.el.contains(x)) { openSheet(sheet.kind, sheet.arg); $(".sheet .sb").scrollTop = at; }
      });
    } };
}
SHEETS.own = (el, id) => ownSheet({ id });

// ---------- the voice that is already there
const voiceClips = () => song.tracks.filter(t => t.type === "vocal" && !t.p.mute).flatMap(t => t.clips).filter(c => !c.pat && !c.mute && !c.loop && c.src in peaks).sort((a, b) => a.start - b.start), sungKey = () => [song.id, song.bpm, song.grid, ...voiceClips().map(c => [c.src, c.start, c.off, c.len])].join();
let heardVoice = { key: "", notes: [] };
// What is sung, in steps from the first bar: [note, step, length]. Up to a minute of it. Spoken or rapped words hardly show up here, which is right: they have no note to clash with.
async function hearVoice() {
  const key = sungKey(), C = voiceClips(); if (heardVoice.key === key) return false; const s = song, out = [], step = spb() / 4; let left = SR * 60; for (const c of C) { const n = Math.round(Math.min(c.len, left)); if (n < SR / 4) break; left -= n; const r = await Host.notes(c.src, c.off, n); for (let i = 0; i + 2 < r.length; i += 3) if (r[i + 1] - r[i] > SR * .1) out.push([Math.round(r[i + 2] - (song.cents || 0) / 100), (c.start + r[i] - song.grid) / step, (r[i + 1] - r[i]) / step]); }
  if (song !== s) return false; heardVoice = { key, notes: out }; return C.length > 0;
}
// How a loop sits under the singing: the share of the time they meet that is a semitone apart, and how much of the singing has the loop on top of it, in the same few notes.
function voiceRub(d) {
  let all = 0, bad = 0, near = 0, time = 0; const T = d.bars * 16; for (const [m, u, k] of heardVoice.notes) { time += k; let on = 0; for (const [n, s, l] of d.notes) for (let at = s + Math.floor((u - s - l) / T) * T; at < u + k; at += T) { const o = Math.min(at + l, u + k) - Math.max(at, u); if (o <= 0) continue; all += o; if ([1, 11].includes(Math.abs(n - m) % 12)) bad += o; if (Math.abs(n - m) < 5) on += o; } near += Math.min(on, k); }
  return { rub: all ? bad / all : 0, near: time ? near / time : 0 };
}
// Starts a loop where the voice is, so the two are heard together.
function hearLoop() {
  if (st[1]) return; const C = voiceClips(), bar = barLen(), on = f => Math.max(song.grid, song.grid + Math.floor((f - song.grid) / bar) * bar), here = C.some(c => st[0] >= c.start && st[0] < c.start + c.len - bar); seek(C.length ? on(here ? st[0] : C[0].start) : song.grid); play();
}
addEventListener("load", ownRead);
