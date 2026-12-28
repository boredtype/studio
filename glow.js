// The drawing kit: glowing lines and canvases that fit the screen.
const still = matchMedia("(prefers-reduced-motion:reduce)").matches, TAU = Math.PI * 2;
const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
// The same color at full strength: gray stays gray.
const vivid = c => { const q = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), M = Math.max(...q), m = Math.min(...q); if (M - m < 32) return c; const s = Math.min(.92, (M - m) / M * 1.7), k = Math.max(M, 226); return "#" + q.map(v => Math.round(k * (1 - s * (M - v) / (M - m))).toString(16).padStart(2, "0")).join(""); };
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
