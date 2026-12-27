// Themes: a background of our own, or a photo from this phone, with one family of track colors to match. Effect screens and the mixer stay plain, so the work always reads.
// [key, name, how dark the picture is made (0 to 1), accent, eight track colors in the order of COLORS]
const THEMES = [
  ["", "Studio gray", 0, "#b8ff1f", null],
  ["velvet", "Velvet", .34, "#ff5a62", ["#ff5a62", "#ff8f6b", "#ff6fa3", "#e8b7b0", "#ffb27a", "#ff9aa0", "#d98cc0", "#ff3f4f"]],
  ["chrome", "Chrome", .52, "#ffffff", ["#f2f4f8", "#c3cad6", "#dfe6f2", "#9fb2cc", "#d8d2c8", "#b4c9d6", "#c9c3e0", "#e6cfcf"]],
  ["nova", "Nova", .3, "#c78bff", ["#c78bff", "#8f9bff", "#ff8be8", "#6fb6ff", "#e3a8ff", "#7fe0ff", "#a58cff", "#ff9ac4"]],
  ["toxic", "Toxic", .5, "#b4ff2e", ["#b4ff2e", "#e6ff5a", "#6cf06a", "#3fe0a0", "#f2f08a", "#8dffb0", "#c8e88a", "#ffe04a"]],
  ["ice", "Ice", .42, "#6fdcff", ["#6fdcff", "#9ab8ff", "#b9f0ff", "#5fa8ff", "#a8ffe9", "#5ff0e0", "#c0c8ff", "#e4f6ff"]],
  ["gold", "Gold", .5, "#ffcf5a", ["#ffcf5a", "#ffa85a", "#ffe6a0", "#d8c39a", "#ffb934", "#f0dc7a", "#e8a878", "#ffc48a"]],
  ["black", "Black", 0, "#b8ff1f", null]
];
const FAM0 = FAM.map(f => [...f]), PHOTO = "th.photo";
const saved = () => { try { return JSON.parse(localStorage.getItem(PHOTO)); } catch { return null; } };
const themeNow = () => { const k = me?.theme; if (k === "photo") { const p = saved(); if (p) return ["photo", "Your photo", p.dim, p.c[0], p.c, p.pic]; } return THEMES.find(t => t[0] === k) || THEMES[0]; };
const themePic = t => t[5] || `themes/${t[0]}.jpg`;
function wearTheme() {
  const t = themeNow(), gray = !t[0], on = !gray && t[0] !== "black", S = app.style; FAM.forEach((f, i) => { const c = t[4]?.[i]; FAM[i] = c ? [mix(c, "#000000", .84), mix(c, "#000000", .22), c, mix(c, "#ffffff", .65)] : [...FAM0[i]]; });
  app.classList.toggle("themed", on); app.classList.toggle("gray", gray); $("meta[name=theme-color]")?.setAttribute("content", gray ? "#24252a" : "#000000"); document.documentElement.style.setProperty("--back", gray ? "#24252a" : "#000"); if (on) { S.setProperty("--pic", `url("${themePic(t)}")`); S.setProperty("--dim0", t[2]); S.setProperty("--song", t[3]); } else ["--pic", "--dim0", "--song"].forEach(k => S.removeProperty(k)); inks.clear(); if (song) draw();
}
// A photo is cut to the shape of a phone and saved again, small, which also drops the place and time a camera hides in it. It never leaves the phone.
const pickPhoto = () => new Promise(done => { const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.oncancel = () => done(null); i.onchange = async () => { try { done(i.files[0] ? await readPhoto(i.files[0]) : null); } catch { done(null); toast("That picture couldn't be opened"); } }; i.click(); });
async function readPhoto(file) {
  const m = await createImageBitmap(file), W = 720, H = 1560, k = Math.max(W / m.width, H / m.height), c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(m, (W - m.width * k) / 2, (H - m.height * k) / 2, m.width * k, m.height * k); m.close?.();
  const s = document.createElement("canvas"); s.width = 36; s.height = 78; const q = s.getContext("2d"); q.drawImage(c, 0, 0, 36, 78); const look = readColors(q.getImageData(0, 0, 36, 78).data); return { pic: c.toDataURL("image/jpeg", .8), soft: 0, ...look };
}
const hsl = (h, s, l) => { const f = n => { const k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0"); }; return "#" + f(0) + f(8) + f(4); };
// The photo's strongest color leads and the tracks spread out around it. A photo with no color gets silvers. A bright photo is made darker, so words on it always read.
function readColors(d) {
  const bins = new Float32Array(24); let sum = 0, n = d.length / 4, high = []; for (let i = 0; i < d.length; i += 4) { const r = d[i], g = d[i + 1], b = d[i + 2], M = Math.max(r, g, b), c = M - Math.min(r, g, b), l = (.2126 * r + .7152 * g + .0722 * b) / 255; sum += l; high.push(l); if (c > 24) { const h = 60 * (M === r ? ((g - b) / c + 6) % 6 : M === g ? (b - r) / c + 2 : (r - g) / c + 4); bins[Math.floor(h / 15) % 24] += (c / 255) ** 1.500 * (M / 255); } }
  high.sort((a, b) => a - b); const top = high[Math.floor(n * .9)], dim = Math.round(clamp(1 - .34 / Math.max(top, .01), .25, .78) * 100) / 100; let best = 0; bins.forEach((v, i) => { if (v > bins[best]) best = i; }); if (bins[best] < n * .004) return { dim, c: THEMES[2][4] };
  const h = best * 15 + 7; return { dim, c: [[0, .95, .7], [24, .9, .74], [-26, .85, .74], [44, .7, .76], [-10, .55, .84], [14, .75, .8], [-46, .7, .76], [6, .98, .62]].map(([a, s, l]) => hsl((h + a + 360) % 360, s, l)) };
}
const swatch = t => `<span class="tp"${!t[0] ? ` style="background:linear-gradient(#4a4b50,#2a2b2f)"` : t[0] !== "black" ? ` style="background-image:linear-gradient(#000${"0123456789abcdef"[Math.round(t[2] * 11)]},#000${"0123456789abcdef"[Math.round(t[2] * 11)]}),url('${themePic(t)}')"` : ""}>${(t[4] || FAM0.map(f => f[2])).slice(0, 4).map((c, i) => `<i style="background:${c};width:${[72, 50, 84, 62][i]}%"></i>`).join("")}</span>`;
function themeSheet() {
  const cur = themeNow()[0], p = saved(), P = p && ["photo", "Your photo", p.dim, p.c[0], p.c, p.pic];
  const list = () => `<div class="ths">${THEMES.map(t => `<button data-th="${t[0]}" class="${t[0] === cur ? "on" : ""}" aria-pressed="${t[0] === cur}">${swatch(t)}<b>${t[1]}</b></button>`).join("")}<button data-ph class="${cur === "photo" ? "on" : ""}" aria-pressed="${cur === "photo"}">${P ? swatch(P) : `<span class="tp add">${ic.plus}</span>`}<b>Your photo</b></button></div>${cur === "photo" ? `<div class="knobs"></div><button class="big alt" style="width:100%" data-new>Choose another photo</button>` : ""}<p class="note">A photo stays on this phone. We darken it so everything on top stays easy to read.</p>`;
  over("Themes", list(), async (b, el) => { const d = b.dataset; if ("ph" in d && !(P && cur !== "photo") || "new" in d) { const n = await pickPhoto(); if (!n) return; try { localStorage.setItem(PHOTO, JSON.stringify(n)); } catch { return toast("There's no room left on this phone for the photo"); } setMe({ theme: "photo" }); } else if ("ph" in d) setMe({ theme: "photo" }); else if ("th" in d) setMe({ theme: d.th }); else return; wearTheme(); el.remove(); if (!song) await home(); themeSheet(); });
  const k = $(".over .knobs"); if (k && p) { k.innerHTML = knobHTML(KN("dim", "Darken", .1, .85)); let t; wireKnob($(".kn", k), KN("dim", "Darken", .1, .85, pct), () => p.dim, v => { p.dim = Math.round(v * 100) / 100; app.style.setProperty("--dim0", p.dim); clearTimeout(t); t = setTimeout(() => { try { localStorage.setItem(PHOTO, JSON.stringify(p)); } catch {} }, 300); }); }
}
wearTheme();
