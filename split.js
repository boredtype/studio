// Splits a song into its vocals and its beat, on the phone. The two always add up to the song exactly, so nothing is lost.
const canUnmix = (t, c) => !!Host.split && !c.pat && !c.loop && !flipped(c);
let unmixing = null;   // the one being worked on: { song, src, name, v } where v is how far it is, 0 to 1
async function unmix(src, name) {
  if (unmixing) return; if (song.tracks.length >= MAX) throw Error(`Splitting needs one more track, and ${MAX} is the limit`);
  const s = song, job = unmixing = { song: s, src, name, v: 0 }, a = newSrc(), b = newSrc(), hold = () => { reserved.add(a); reserved.add(b); }, show = () => { if (sheet?.kind === "unmix" && sheet.show) sheet.show(); }; show();
  try {
    const got = await Host.split(src, a, b, v => { job.v = v; hold(); show(); }); if (!got) return;
    const drop = () => { Host.free(a); Host.free(b); }; if (song?.id !== s.id || !song.tracks.some(t => t.clips.some(c => c.src === src && !c.pat))) return drop();
    const top = p => { let m = 0; for (let i = 0; i < p.length; i++) m = Math.max(m, Math.abs(p[i])); return m; }; if (top(got.voice.peaks) < top(peaks[src]) * .03) { drop(); throw Error("I couldn't hear anyone singing in that one, so nothing changed"); }
    const from = song.tracks.filter(t => t.clips.some(c => c.src === src && !c.pat)); if (song.tracks.length + from.length > MAX) { drop(); throw Error("There was no track left for the split. Delete one and try again."); }
    peaks[a] = got.voice.peaks; peaks[b] = got.beat.peaks; let first; edit(() => { for (const t of from) { const n = part(t, src, a, b); first ??= n; } }); sel = first.id; selClip = null; if (sheet?.kind === "unmix") closeSheet(); draw(); toast("Split. The vocals and the beat are on their own tracks now.", 4500);
  } finally { reserved.delete(a); reserved.delete(b); if (unmixing === job) unmixing = null; if (sheet?.kind === "unmix") closeSheet(); }
}
// The track keeps what it was for, and the other half moves to a new one beside it, at the level it had in the song. Returns the track with the vocals.
function part(t, src, voice, beat) {
  const sung = t.type === "vocal", at = song.tracks.indexOf(t), n = addTrack(sung ? "beat" : "vocal", sung ? "Beat" : "Vocals"), keep = { gain: val(t, "gain"), pan: val(t, "pan") }; if (t.p.mute) keep.mute = 1; if (t.p.solo) keep.solo = 1;
  if (sung) Object.assign(n.p, keep); else { n.vibe = null; delete n.fresh; n.p = keep; } if (t.auto) n.auto = clone(t.auto); song.tracks.splice(song.tracks.indexOf(n), 1); song.tracks.splice(sung ? at + 1 : at, 0, n);
  const clean = c => { for (const k of ["org", "semi", "tk", "reg"]) delete c[k]; return c; };
  for (const c of t.clips) if (c.src === src && !c.pat) { n.clips.push(clean({ ...clone(c), id: newClip(), src: sung ? beat : voice, name: sung ? "Beat" : "Vocals" })); if (sung) { delete n.clips.at(-1).notes; delete n.clips.at(-1).fx; } clean(c).src = sung ? voice : beat; } return sung ? t : n;
}
SHEETS.unmix = (el, arg) => {
  const job = unmixing, src = arg?.src ?? clipById(selClip ?? -1)?.[1].src ?? job?.src; if (src === undefined) return; const secs = (peaks[src]?.length || 0) / 2 * 512 / SR;
  return { title: "Vocals and beat", html: `<p class="note umn"></p><div class="prog" hidden><i></i></div><button class="big" style="width:100%" data-um="go">${ic.mic} Split it</button><button class="big alt" style="width:100%" data-um="stop" hidden>Stop</button>`,
    on(b) {
      const say = $(".umn", b), bar = $(".prog", b), go = $('[data-um="go"]', b), end = $('[data-um="stop"]', b), t0 = Date.now(), v0 = unmixing?.v || 0;
      const show = sheet.show = () => { const on = !!unmixing, v = unmixing?.v || 0; bar.hidden = end.hidden = !on; go.hidden = on; $("i", bar).style.width = v * 100 + "%"; const past = (Date.now() - t0) / 1000, left = v - v0 > .08 && past > 8 ? past / (v - v0) * (1 - v) : 0;
        say.textContent = on ? `Pulling the vocals out of the beat… ${Math.round(v * 100)}%${left ? `, about ${Math.ceil(left / 60)} min left` : ""}. You can close this and carry on, just keep Voxade open.` : `Takes the vocals out of this song, so you can sing over the beat or keep only the voice. It all happens on your phone. Only use music you have the right to use.${secs > 330 ? " This one is long, so it will take a while." : ""}`; }; show();
      go.onclick = () => { unmix(src).catch(fail); show(); }; end.onclick = () => { Host.splitStop(); };
    } };
};
