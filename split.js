// Pulls a song apart on the phone: vocals and beat, or vocals, drums, bass and melody. The parts always add up to the song exactly, so nothing is lost.
const canUnmix = (t, c) => !!Host.split && !c.pat && !c.loop && !flipped(c), PULLS = { 2: ["Vocals", "Beat"], 4: ["Vocals", "Drums", "Bass", "Melody"] };
let unmixing = null;   // the one being worked on: { song, src, name, many, v } where v is how far it is, 0 to 1
async function unmix(src, name, many = 2) {
  const need = many - 1, holds = s => s.tracks.filter(t => t.clips.some(c => c.src === src && !c.pat)); if (unmixing) return; if (song.tracks.length + need * Math.max(1, holds(song).length) > MAX) throw Error(`This needs ${need > 1 ? need + " more tracks" : "one more track"}, and ${MAX} is the limit`);
  const s = song, job = unmixing = { song: s, src, name, many, v: 0 }, to = PULLS[many].map(() => newSrc()), hold = () => to.forEach(id => reserved.add(id)), show = () => { if (sheet?.kind === "unmix" && sheet.show) sheet.show(); }; let first; show();
  try {
    const got = await Host.split(src, to, v => { job.v = v; hold(); show(); }); if (!got) return;
    const drop = () => got.forEach((a, i) => a && Host.free(to[i])); if (song?.id !== s.id || !holds(song).length) return drop();
    if (!got[0] && (many === 2 || holds(song).some(t => t.type === "vocal"))) { drop(); throw Error("I couldn't hear anyone singing in that one, so nothing changed"); } if (got.filter(Boolean).length < 2) { drop(); throw Error("I only heard one thing in that sound, so nothing changed"); }
    const from = holds(song); if (song.tracks.length + need * from.length > MAX) { drop(); throw Error("There were no tracks left for the parts. Delete one and try again."); }
    const list = got.flatMap((a, i) => a ? [{ src: to[i], name: PULLS[many][i], sung: i === 0 }] : []); list.forEach((q, i) => (peaks[q.src] = got.filter(Boolean)[i].peaks)); edit(() => { for (const t of from) { const n = apart(t, src, list); first ??= n; } }); sel = first[0].id; selClip = null; const idle = !sheet || sheet.kind === "unmix"; draw();
    if (idle && !rec) openSheet("apart", { ids: first.map(t => t.id) }); else toast(many > 2 ? "Done. Every part is on its own track now." : "Split. The vocals and the beat are on their own tracks now.", 4500);
  } finally { to.forEach(id => reserved.delete(id)); if (unmixing === job) unmixing = null; if (sheet?.kind === "unmix") closeSheet(); }
}
// The track keeps what it was for (a vocal track its voice, any other the last part), and the other parts move to new ones beside it, at the level it had in the song.
// The drums and bass of a beat also keep the beat's effects.
// Returns the tracks in the order of the parts.
function apart(t, src, list) {
  const own = t.type === "vocal" ? 0 : list.length - 1, sound = { gain: val(t, "gain"), pan: val(t, "pan") }, clean = c => { for (const k of ["org", "semi", "tk", "reg"]) delete c[k]; return c; }, mine = t.clips.filter(c => c.src === src && !c.pat); if (t.p.mute) sound.mute = 1; if (t.p.solo) sound.solo = 1;
  const L = list.map((q, i) => { if (i === own) return t; const n = addTrack(q.sung ? "vocal" : "beat", q.name); if (q.sung) { n.vibe = null; delete n.fresh; n.p = { ...sound }; } else n.p = own ? clone(t.p) : Object.assign(n.p, sound); if (t.auto) n.auto = clone(t.auto); for (const c of mine) { const k = clean({ ...clone(c), id: newClip(), src: q.src, name: q.name }); if (!q.sung) { delete k.notes; delete k.fx; } n.clips.push(k); } return n; });
  for (const c of mine) clean(c).src = list[own].src; if (own && list.length > 2) { t.name = list[own].name; mine.forEach(c => (c.name = list[own].name)); } song.tracks = song.tracks.filter(q => q === t || !L.includes(q)); song.tracks.splice(song.tracks.indexOf(t), 1, ...L); return L;
}
// What came out, each a tap away from the sampler.
SHEETS.apart = (el, arg) => { const T = arg.ids.map(id => song.tracks.find(t => t.id === id)).filter(Boolean); return { title: T.length > 2 ? "Every part, on its own track" : "Vocals and beat, apart", html: `<p class="note">Turn one up or down in the mixer, or flip one into something new.</p>${T.map(t => `<button class="addt" data-chop="${t.id}" style="--c:${hue(t.color)}"><i>${t.type === "vocal" ? ic.mic : ic.lib}</i><span><b>${esc(t.name)}</b><small>Chop it in the sampler</small></span></button>`).join("")}`,
  on(b) { b.addEventListener("click", async e => { const x = e.target.closest("[data-chop]"), t = x && song.tracks.find(t => t.id === +x.dataset.chop); if (!t || busy) return; busy = true; try { await chopTrack(t); } catch (y) { $("#toast").classList.remove("on"); fail(y); } finally { busy = false; } }); } }; };
SHEETS.unmix = (el, arg) => {
  const job = unmixing, src = arg?.src ?? clipById(selClip ?? -1)?.[1].src ?? job?.src; if (src === undefined) return; const secs = (peaks[src]?.length || 0) / 2 * 512 / SR;
  return { title: "Pull it apart", html: `<p class="note umn"></p><div class="prog" hidden><i></i></div><div class="umg"><button class="addt" data-um="2" style="--c:${hue(COLORS[2])}"><i>${ic.mic}</i><span><b>Vocals and beat</b><small>Sing over the beat, or keep only the voice</small></span></button><button class="addt" data-um="4" style="--c:${hue(COLORS[4])}"><i>${ic.lib}</i><span><b>Vocals, drums, bass and melody</b><small>Four tracks to mix, mute or chop up</small></span></button></div><button class="big alt" style="width:100%" data-um="stop" hidden>Stop</button>`,
    on(b) {
      const say = $(".umn", b), bar = $(".prog", b), go = $(".umg", b), end = $('[data-um="stop"]', b), t0 = Date.now(), v0 = unmixing?.v || 0;
      const show = sheet.show = () => { const on = !!unmixing, v = unmixing?.v || 0; bar.hidden = end.hidden = !on; go.hidden = on; $("i", bar).style.width = v * 100 + "%"; const past = (Date.now() - t0) / 1000, left = v - v0 > .08 && past > 8 ? past / (v - v0) * (1 - v) : 0;
        say.textContent = on ? `${unmixing.many > 2 ? "Pulling every part out" : "Pulling the vocals out of the beat"}… ${Math.round(v * 100)}%${left ? `, about ${Math.ceil(left / 60)} min left` : ""}. You can close this and carry on, just keep RAGE MIX STUDIO open.` : `Takes this song apart into its own tracks. It all happens on your phone. Only use music you have the right to use.${secs > 330 ? " This one is long, so it will take a while." : ""}`; }; show();
      go.onclick = e => { const x = e.target.closest("[data-um]"); if (!x) return; unmix(src, "", +x.dataset.um).catch(fail); show(); }; end.onclick = () => { Host.splitStop(); };
    } };
};
