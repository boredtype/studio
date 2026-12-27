// Stems: every track as its own file, to finish the song in another studio app or send to an engineer. All files start together and are equally long.
let stemRaw = false, stemOff = null;   // stemOff: tracks left out this time. Muted tracks start left out
const stemTracks = raw => song.tracks.filter(t => t.clips.some(c => !c.mute) && (!raw || t.type === "vocal"));
// One track as it sounds in the song, before the mastering. A beat that makes room for the voice still hears the voice, so the stems add up to the mix.
function stemCmds(t, raw) {
  const s = clone(song), key = q => !raw && t.p.pocket > .001 && !(q.p.pocket > .001) && !q.p.mute && q.clips.some(c => !c.pat && !c.mute); s.master.style = 0; s.master.gain = 1;
  s.tracks.forEach(q => { q.p.solo = 0; if (q.id !== t.id) { if (!key(q)) { q.p.mute = 1; q.clips = []; } return; } q.p.mute = 0; if (raw) { q.p = {}; delete q.curves; delete q.order; delete q.auto; q.clips.forEach(c => { delete c.fx; if (c.tk) c.gain = 1; }); } });
  return [...desired(s).values(), [OP.MP, 1, -1], [OP.ONLY, t.id], [OP.PLAY]];   // MP 1, -1: not even the limiter touches it, so a raw vocal is the recording itself
}
async function exportStems(list, raw, name, bar) {
  if (!raw) await cleaned(); const used = {}, parts = list.map(t => { const base = fileName(t.name, "Track"), k = used[base] = (used[base] || 0) + 1; return { name: k > 1 ? `${base} ${k}` : base, cmds: stemCmds(t, raw) }; }), len = Math.ceil(songEnd() + SR * (raw ? 0 : 2.5));
  if (parts.length === 1) return Host.exportMix(len, parts[0].cmds, `${name} - ${parts[0].name}`, bar);
  return Host.exportParts(len, parts, `${name} - ${raw ? "raw vocals" : "stems"}`, bar);
}
SHEETS.stems = () => {
  if (!songEnd()) { toast("Record or add something first"); return; } if (stemRaw && !stemTracks(true).length) stemRaw = false; const T = stemTracks(stemRaw), voices = stemTracks(true).length; stemOff = new Set(T.filter(t => t.p.mute).map(t => t.id));
  return { title: "Export stems", cls: "stm", html: `<p class="note">Each track as its own WAV, 48 kHz 24-bit. They start together, so they line up in any studio app. Mastering is left off.</p>${voices ? `<div class="seg" role="group" aria-label="Sound">${["With effects", "Raw vocals"].map((n, i) => `<button data-raw="${i}" class="${+stemRaw === i ? "on" : ""}" aria-pressed="${+stemRaw === i}">${n}</button>`).join("")}</div>` : ""}<div class="stl">${T.map(t => `<button role="checkbox" data-st="${t.id}" style="--c:${hue(t.color)}">${layerIcon(t)}<span>${esc(t.name)}${t.p.mute ? " <small>Muted</small>" : ""}</span><i>${ic.chk}</i></button>`).join("")}</div>`,
    extra: T.length > 1 ? `<button class="more" data-all></button>` : "", foot: `<div class="prog" hidden><i></i></div><button class="big lite" data-go></button>`,
    on(b) { const el = sheet.el, go = $("[data-go]", el), all = $("[data-all]", el), p = $(".prog", el), picked = () => T.filter(t => !stemOff.has(t.id)); let working = false;
      const show = () => { const n = picked().length; b.querySelectorAll("[data-st]").forEach(q => q.setAttribute("aria-checked", !stemOff.has(+q.dataset.st))); if (all) all.textContent = n === T.length ? "None" : "All"; if (!working) { go.innerHTML = `${ic.out} ${n ? `Export ${n} ${stemRaw ? "vocal" : "stem"}${n > 1 ? "s" : ""}` : "Pick a track"}`; go.disabled = !n; } }; show();
      b.onclick = e => { const q = e.target.closest("button"); if (!q || working) return; if (q.dataset.raw) { stemRaw = q.dataset.raw === "1"; return openSheet("stems"); } if (!q.dataset.st) return; const id = +q.dataset.st; stemOff.has(id) ? stemOff.delete(id) : stemOff.add(id); show(); };
      if (all) all.onclick = () => { if (working) return; stemOff = new Set(picked().length === T.length ? T.map(t => t.id) : []); show(); };
      go.onclick = async () => { const L = picked(); if (!L.length || working) return; working = true; go.disabled = true; stop(); p.hidden = false; const say = v => { $("i", p).style.width = v * 100 + "%"; go.textContent = `${L[Math.min(L.length - 1, Math.floor(v * L.length))].name}, ${Math.min(L.length, Math.floor(v * L.length) + 1)} of ${L.length}`; }; say(0);
        try { await exportStems(L, stemRaw, fileName(song.name), say); if (!handOver(L.length > 1 ? "Your stems are ready" : "Your stem is ready", "Send it anywhere, or save it to Files.")) toast("Saved"); } catch (x) { x?.name === "AbortError" || fail(x?.message ? x : Error("The export wasn't saved. Try again.")); } working = false; p.hidden = true; show(); }; } };
};
