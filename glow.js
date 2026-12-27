// The drawing kit behind the look: neon lines, the strands a voice is made of, and the symbols folded from them.
const still = matchMedia("(prefers-reduced-motion:reduce)").matches, TAU = Math.PI * 2, INK = "#121014", GREY = "#b4aebf";
const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
// Dark surfaces drawn on a canvas take the tint of the chosen look, like the ones in the stylesheet.
const tones = new Map(), tone = c => { const l = document.documentElement.dataset.look; if (l === "0") return c; let v = tones.get(l + c); if (!v) tones.set(l + c, v = l === "1" ? mix(c, "#8a8aa0", .06) : mix(c, "#7a3fd6", .22)); return v; };
// Sizes a canvas to its box and hands back a clean context in CSS pixels.
let thin = false; const lite = on => { thin = on; };   // for phones that can't keep up: fewer pixels, no widest glow
function fit(c) { const d = Math.min(thin ? 1.5 : 2.5, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight, g = c.getContext("2d"), W = Math.round(w * d), H = Math.round(h * d); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return [g, w, h]; }
// Strokes the current path as light: a wide soft pass, a closer one, then the bright core.
function neon(g, c, lw, a = 1) {
  const op = g.globalCompositeOperation; g.globalCompositeOperation = "lighter"; g.lineJoin = g.lineCap = "round"; g.strokeStyle = c;
  for (const [w, o] of thin ? [[5, .2], [1, .9]] : [[10, .08], [4, .2], [1, .9]]) { g.lineWidth = lw * w; g.globalAlpha = o * a; g.stroke(); }
  g.strokeStyle = mix(c, "#ffffff", .5); g.lineWidth = lw * .35; g.globalAlpha = .6 * a; g.stroke(); g.globalAlpha = 1; g.globalCompositeOperation = op;
}
function halo(g, x, y, r, c, o = .28) { const q = g.createRadialGradient(x, y, 3, x, y, r), a = Math.round(o * 255).toString(16).padStart(2, "0"); q.addColorStop(0, c + a); q.addColorStop(1, c + "00"); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }

// ---------- strands: one voice drawn as many lines. They follow the note, fan out with loudness, scatter when raw and run together when tuned.
// o.at(x) gives [height in px, loudness 0 to 1, seconds]. o.ink draws them flat, for use on a coloured clip.
function strands(g, o) {
  const X = [], Y = [], L = [], T = [], D = [], n = o.n || 11, h = o.h; for (let x = o.x0; x <= o.x1 + 2; x += o.step || 3) { const a = o.at(x); X.push(x); Y.push(a[0]); L.push(a[1]); T.push(a[2]); D.push(a[3] ?? 1); }
  g.beginPath(); for (let k = 0; k < n; k++) { const u = n > 1 ? k / (n - 1) * 2 - 1 : 0; for (let i = 0; i < X.length; i++) {
    const t = T[i], l = L[i], r = (o.rough || 0) * D[i]; let y = Y[i] + u * h * .5 * l * (o.flat ? .8 : .36 + .64 * Math.abs(Math.cos(t * 1.7)));
    if (r > .01) y += (Math.sin(t * (7 + k * .9) + k * 2.1) + .6 * Math.sin(t * (15 + k * 1.3) + k * 4.3) + .3 * Math.sin(t * (31 + k * 1.7) + k)) * .44 * r * h * (.12 + .88 * l);
    if (o.mod) y = o.mod(y, X[i], u, l); i ? g.lineTo(X[i], y) : g.moveTo(X[i], y); } }
  if (o.ink) { g.strokeStyle = o.color; g.lineJoin = g.lineCap = "round"; g.lineWidth = o.lw; g.stroke(); } else neon(g, o.color, o.lw || 1.6, o.alpha ?? 1);
}
// A made-up melody for places with no recording yet: seconds in, [note, loudness] out, both 0 to 1.
const HUM = (() => { const N = [2, 3, 5, 3, 2, 1, 3, 4, 2, 4, 5, 3], D = [.8, .8, 1.3, .7, .8, 1.2, .6, 1.3, .9, .7, 1.4, .9], E = []; let q = 0; for (const d of D) { E.push(q); q += d; } return t => { t = (t % q + q) % q; let i = E.length - 1; while (E[i] > t) i--; const u = (t - E[i]) / D[i]; return [(N[i] + (N[(i + 1) % N.length] - N[i]) * smooth(.7, 1, u)) / 5.5, .4 + .6 * Math.sin(Math.PI * Math.min(1, u * .8 + .15)) ** .7]; }; })();

// ---------- symbols: a bundle of strands folded into a shape. u is the strand (-1 to 1), s runs along it (0 to 1), t is time.
const poly = (m, a) => { const w = TAU / m; return Math.cos(w / 2) / Math.cos((((a % w) + w) % w) - w / 2); }, pol = (r, a) => [r * Math.cos(a), r * Math.sin(a)], half = u => (u + 1) / 2;
const SYM = {
  free: (u, s, t) => { const a = s * TAU; return pol(.66 + u * .2 * Math.sin(3 * a + t * .7) + .06 * Math.sin(5 * a - t), a); },
  silk: (u, s, t) => { const a = s * TAU; return pol(.68 + u * .24 * Math.sin(a + t * .5), a); },
  iris: (u, s, t) => { const a = s * TAU; return pol((.6 + u * .3) * poly(3, a + u * .9 + t * .12) * .8 + .12, a); },
  lock: (u, s) => { const a = s * TAU - TAU / 12; return pol((.62 + u * .26) * poly(6, a), a); },
  twist: (u, s, t) => { const a = s * TAU; return pol((.62 + u * .32) * poly(4, a + u * .55 + t * .15), a); },
  waist: (u, s, t) => { const x = s * 2 - 1; return [x * .95, u * (.1 + .62 * x * x) * (1 + .05 * Math.sin(t * 2 + x * 4))]; },
  lens: (u, s) => { const x = s * 2 - 1; return [x * .95, u * .78 * (1 - Math.abs(x) ** 1.5)]; },
  rope: (u, s, t) => { const x = s * 2 - 1; return [x * .95, .46 * Math.sin(x * 3.7 + half(u) * 3.7 + t * .5)]; },
  slab: (u, s) => { const x = s * 2 - 1; return [x * .9, u * .5 * (1 - Math.abs(x) ** 14)]; },
  coil: (u, s, t) => { const x = s * 2 - 1; return [x * .95, u * .62 * Math.cos(x * 5.5 + t * .6) * (1 - x * x * .75)]; },
  hop: (u, s) => [s * 1.9 - .95, .62 - Math.abs(Math.cos(s * 3.5 * Math.PI)) * (1.35 - s * 1.05) * (.5 + .5 * half(u))],
  loop: (u, s) => { const a = s * TAU, q = 1 + u * .24; return [.8 * q * Math.cos(a), .44 * q * Math.sin(2 * a)]; },
  trail: (u, s) => { const k = half(u), a = s * TAU, r = .58 - .4 * k; return [-.36 + 1.02 * k + r * Math.cos(a), r * Math.sin(a)]; },
  haze: (u, s, t) => { const a = s * TAU; return pol((.24 + .62 * half(u)) * (1 + .09 * Math.sin(5 * a + t + u * 4)), a); },
  fan: (u, s, t) => [s * 1.8 - .9, u * .85 * s ** 1.4 * (1 + .04 * Math.sin(t * 2 + s * 8))],
  saw: (u, s, t) => { const x = s * 2 - 1, w = Math.abs((((s * 4 + t * .05) % 1) * 2) - 1) * 2 - 1; return [x * .95, u * .34 + w * .34]; },
  room: (u, s) => { const a = s * TAU; return pol((.24 + .66 * half(u)) * poly(4, a + TAU / 4), a); },
  hall: (u, s) => { const w = .14 + .62 * half(u), H = .72, l = 2 * (H + .05) + Math.PI * w, d = s * l; return d < H + .05 ? [-w, H - d] : d > l - H - .05 ? [w, H - (l - d)] : [-w * Math.cos((d - H - .05) / w), -.05 - w * Math.sin((d - H - .05) / w)]; },
  pond: (u, s, t) => { const k = (half(u) + t * .08) % 1, a = s * TAU; return [(.12 + .86 * k) * Math.cos(a), .12 + (.12 + .86 * k) * .36 * Math.sin(a) - .22 * (1 - k)]; },
  pit: (u, s, t) => { const k = half(u), a = s * TAU, w = k * 1.9 + t * .12, x = (.14 + .78 * k) * Math.cos(a), y = (.14 + .78 * k) * .62 * Math.sin(a); return [x * Math.cos(w) - y * Math.sin(w), x * Math.sin(w) + y * Math.cos(w)]; },
  petal: (u, s, t) => { const a = s * TAU; return pol((.3 + .3 * half(u)) + (.12 + .18 * half(u)) * Math.cos(5 * a + u * .5 + t * .2), a); },
  calm: (u, s, t) => { const x = s * 2 - 1, q = 1 - smooth(-.5, .35, x); return [x * .95, u * .5 * (.12 + .5 * q) + q * .34 * Math.sin(x * 17 + u * 5 + t * 2)]; },
  star: (u, s, t) => { const a = s * TAU; return pol(.26 + .66 * half(u) * (.35 + .65 * Math.abs(Math.cos(4 * a + t * .1)) ** 5), a); },
  burn: (u, s, t) => { const x = s * 2 - 1, e = 1 - x * x, w = Math.abs(((s * 5 + u * .08 + 1) % 1) * 2 - 1); return [x * .9, .55 - e * (.3 + .9 * w * half(u)) - .04 * Math.sin(t * 3 + s * 9)]; },
  choir: (u, s, t) => { const x = s * 2 - 1; return [x * .95, u * .6 + .15 * Math.sin(x * 5 + t * .8) * (1 - x * x)]; },
  hill: (u, s, t) => { const x = s * 2 - 1; return [x * .95, .5 - half(u) * (.95 * Math.exp(-(((x - .1) / .34) ** 2)) + .35 * Math.exp(-(((x + .6) / .2) ** 2)) + .02 * Math.sin(t + x * 6)) - half(u) * .08]; },
  peaks: (u, s) => { const x = s * 2 - 1; return [x * .95, .5 - half(u) * 1.05 * Math.abs(Math.sin(s * Math.PI * 4)) ** 1.5 * (.55 + .45 * Math.cos(s * 9))]; }
};
// "trail@90" is the trail turned a quarter.
const shapes = {}, shape = n => shapes[n] ??= (() => { const [k, r] = n.split("@"), f = SYM[k] || SYM.silk; if (!r) return f; const c = Math.cos(r / 360 * TAU), q = Math.sin(r / 360 * TAU); return (u, s, t) => { const [x, y] = f(u, s, t); return [x * c - y * q, x * q + y * c]; }; })();
// Draws a symbol. from and m let one shape turn into the next; shake makes it tremble like a voice that is off the note.
function sym(g, x, y, r, name, c, o = {}) {
  const a = shape(o.from || name), b = shape(name), m = o.from ? smooth(0, 1, o.m ?? 1) : 1, t = o.t || 0, lv = o.lv || 0, n = o.n || 7, K = r * (1 + .07 * lv), M = n > 5 ? 92 : 56, sh = o.shake || 0; g.beginPath();
  for (let k = 0; k < n; k++) { const u = k / (n - 1) * 2 - 1; for (let i = 0; i <= M; i++) { const s = i / M; let [p, q] = b(u, s, t); if (m < 1) { const [v, w] = a(u, s, t); p = v + (p - v) * m; q = w + (q - w) * m; } if (sh) { const z = 1 + sh * (Math.sin(s * TAU * 7 + t * 6 + k * 1.3) * .5 + Math.sin(s * TAU * 13 - t * 9 + k * 2.1) * .35 + Math.sin(s * TAU * 3 + t * 4 + k) * .5); p *= z; q *= z; } i ? g.lineTo(x + p * K, y + q * K) : g.moveTo(x + p * K, y + q * K); } }
  neon(g, c, o.lw || 1.6, (o.a ?? 1) * (.8 + .2 * lv));
}
// The same symbols as still pictures, in a few plain lines, for effect buttons.
const svgs = {}, symSVG = name => svgs[name] ??= (() => { const f = shape(name), d = [-1, 0, 1].map(u => "M" + Array.from({ length: 45 }, (_, i) => f(u, i / 44, 1).map(v => (v * 20).toFixed(1)).join(" ")).join("L")).join(""); return `<svg class="gl" viewBox="-23 -23 46 46" aria-hidden="true"><path d="${d}"/></svg>`; })();
// Every song, beat and sound keeps one plain solid shape, picked by its name.
const MARKS = ["M-16 0a16 16 0 1 0 32 0a16 16 0 1 0-32 0", "M6-16A16 16 0 1 0 16 6A13 13 0 0 1 6-16", "M0-18L18 0L0 18L-18 0Z", "M-15-15H15V15A30 30 0 0 1-15-15", "M-16-2A16 16 0 0 1 16-2ZM-16 3H16A16 16 0 0 1-16 3", "M-16-16H-2V16H-16ZM3-16H9A7 7 0 0 1 16-9V9A7 7 0 0 1 9 16H3Z", "M-17 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0M1 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0", "M0-17L17 14H-17Z", "M0-18C3-5 5-3 18 0C5 3 3 5 0 18C-3 5-5 3-18 0C-5-3-3-5 0-18", "M-16 4a5 12 0 0 1 9 0v12h-9ZM-4-8a4 8 0 0 1 8 0v24h-8ZM7-1a4 8 0 0 1 9 0v17h-9Z"];
const markOf = n => { let h = 7; for (const k of n) h = h * 31 + k.charCodeAt(0) >>> 0; return MARKS[((h ^ h >>> 9) >>> 0) % MARKS.length]; }, glyph = n => `<svg class="gl mk" viewBox="-23 -23 46 46" aria-hidden="true"><path d="${markOf(n)}"/></svg>`;

// The ring around a round control: one clean arc.
function ring(c, v, col, o = {}) {
  const [g, s] = fit(c), q = s / 2, big = s > 90, a0 = Math.PI * .75, sw = Math.PI * 1.5, r = q * .8, z = o.from || 0, a = Math.min(z, v), b = Math.max(z, v), w = a0 + sw * v; g.lineCap = "round"; g.lineWidth = big ? 7 : 4;
  g.beginPath(); g.arc(q, q, r, a0, a0 + sw); g.strokeStyle = "#ffffff17"; g.stroke(); if (b - a > .004) { g.beginPath(); g.arc(q, q, r, a0 + sw * a, a0 + sw * b); g.strokeStyle = col; g.stroke(); }
  g.fillStyle = "#fff"; g.beginPath(); g.arc(q + Math.cos(w) * r, q + Math.sin(w) * r, big ? 5.5 : 3.5, 0, TAU); g.fill();
}
// Presets and beats have a cover picture of their own, made for this app. Anything a person names themselves gets its plain shape.
const PICS = new Set("raw midnight silk redline broken-halo zero-gravity up-close ghost-choir chrome demon main-stage burnt-tape ad-lib phone-call clean-rap clean-voice underwater radio knuckles late-texts black-ice dusty-booth low-whisper orbit rain-on-glass 3-am-voicemail velvet-smoke lost-signal night-bus empty-room weightless sorry-again overtime cold-block crooked-smile soft-launch slow-drive turnstile sunday-heat corner-store".split(" "));
const cover = (n, other = n) => { const k = (n || "").toLowerCase().replace(/ /g, "-"); return PICS.has(k) ? `<i class="cov" style="background-image:url(pics/${k}.webp)"></i>` : glyph(other); };
