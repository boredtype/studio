// Sounds people make, sent to each other. There is no server: the whole sound sits inside the link, after the "#", which a browser never sends anywhere.
// A link holds settings, a name and who made it. Never a recording, and nothing about the singer (see PERSONAL in app.js).
const SHARE_AT = "https://boredtype.github.io/studio/";   // where a link opens. Links already sent keep pointing here, so this address has to stay alive

// Version 1 of the format: every setting's number is its line here, with the value it had when nothing was sent, and the lowest and highest a link may ask for.
// Links in old messages depend on this list. Never move, rename or change a line; add new settings at the end.
const SOUND1 = `gateOn 0 0 1|gateThr -50 -80 -20|tuneOn 0 0 1|tuneSpeed 25 0 200|tuneAmount 1 0 1|tuneHuman .3 0 1|tuneFormant 0 -8 8|tuneNatural 0 0 1|eqOn 0 0 1|eqHpf 90 20 800|eqLow 0 -18 18|eqMidF 400 150 2500|eqMid 0 -18 18|eqPres 0 -18 18|eqAir 0 -18 18|deessOn 0 0 1|deess .5 0 1|compOn 0 0 1|compThr -20 -50 0|compRatio 3 1 20|compAtt 5 .02 60|compRel 90 10 1100|compMakeup 0 0 24|driveOn 0 0 1|drive .2 0 1|wideOn 0 0 1|wide .3 0 1|dlyOn 0 0 1|dlyBeats 1 .125 2|dlyFb .35 0 .9|dlyMix .2 0 .7|dlyTone .5 0 1|dlyPing 1 0 1|dlyDuck .5 0 1|revOn 0 0 1|revSize .45 0 1|revMix .15 0 .7|revTone .5 0 1|revPre 15 0 120|compMode 0 0 6|driveMode 0 0 3|dlyMode 0 0 2|revDecay 1.8 .2 12|revDiff .75 0 1|revMod .4 0 1|revBass 1 .3 2|revLowcut 180 20 800|revEr .3 0 1|harmOn 0 0 1|harmType 0 0 7|harmMix .4 0 1|airOn 0 0 1|airMid .3 0 1|airHigh .5 0 1|scnOn 0 0 1|scnLo 30 20 1500|scnHi 700 200 9000|scnRes .35 0 1|scnMove .5 0 1|scnGrit 0 0 1|scnMix 1 0 1|deqOn 0 0 1|deqF1 300 60 14000|deqT1 -26 -60 -6|deqR1 0 -18 12|deqF2 1000 60 14000|deqT2 -28 -60 -6|deqR2 0 -18 12|deqF3 3200 60 14000|deqT3 -32 -60 -6|deqR3 0 -18 12|deqF4 7500 60 14000|deqT4 -36 -60 -6|deqR4 0 -18 12|mbOn 0 0 1|mbAmt .7 0 1|mbT1 -24 -60 0|mbT2 -24 -60 0|mbT3 -28 -60 0|mbT4 -34 -60 0|mbG1 0 -12 12|mbG2 0 -12 12|mbG3 0 -12 12|mbG4 0 -12 12|mbX1 130 40 400|mbX2 900 200 3000|mbX3 5000 1500 12000|driveTone 0 -1 1|wideTime 1 .5 3|wideMove 1 0 2|deessF 5500 3000 10000|gateRel 90 20 600|gateFloor -24 -60 -6|harmForm .4 -4 4|harmSpread 1 0 1|tuneDetune 0 -50 50|tuneSteady 0 0 80|compGrab .5 0 1|gateAuto 1 0 1|gateClean .6 0 1|gateSense .3 0 2|revDuck 0 0 1|revHicut 20000 1000 20000|dlySmear 0 0 1|compColor .5 0 2|eqLowF 180 40 600|eqMidQ 1.1 .2 8|eqPresF 3600 800 12000|eqPresQ .9 .2 8|eqAirF 9500 4000 16000|eqLpf 20000 1000 20000|modOn 0 0 1|modType 0 0 3|modRate .5 .05 8|modDepth .5 0 1|modMix .5 0 1|tuneShift 0 -12 12|revType 0 0 6|wideMore 0 0 1|imgOn 0 0 1|imgAmt .5 0 1|imgSize .5 0 1|imgLow 150 20 600|flgOn 0 0 1|flgMix .5 0 1|flgRate .2 .02 5|flgBeats 8 0 64|flgDelay .5 0 20|flgDepth 3 0 20|flgPhase 60 0 360|flgDamp .2 0 1|flgShape 0 0 1|flgFb .5 -.97 .97|flgCross 0 0 1|flgInv 0 0 1|flgJet 0 0 1|irOn 0 0 1|irType 0 0 6|irMix .5 0 1|irLen 1 .05 1|irTone .5 0 1|tuneFlex 0 0 1|tuneVib 0 0 200|tuneVibRate 5.5 .5 12|compMix 1 0 1|compHpf 20 20 500|gateAtt 2 .05 50|gateHold 80 0 1000|eqX1F 700 20 20000|eqX1 0 -18 18|eqX1Q 1.4 .2 24|eqX2F 2000 20 20000|eqX2 0 -18 18|eqX2Q 1.4 .2 24|deessAhead 0 0 1|tuneOwnVib 0 -1 1|micOn 0 0 1|micType 0 0 4|micWarm .5 0 1|micAir .5 0 1|micPres .5 0 1|micNear .5 0 1|micAmt 1 0 1|harmDry 1 0 1|dubAmt 0 0 1|driveEven 0 0 3|wideEven 0 0 1|eqHpSteep 0 0 2|eqLpSteep 0 0 2|eqR1 0 -18 18|eqR2 0 -18 18|eqR3 0 -18 18|eqR4 0 -18 18|eqR5 0 -18 18|eqR6 0 -18 18|eqT1 -26 -60 0|eqT2 -28 -60 0|eqT3 -32 -60 0|eqT4 -38 -60 0|eqT5 -28 -60 0|eqT6 -30 -60 0|compEss 0 0 1|flgVoices 1 1 6|flgSpread .5 0 1|mbKind 0 0 1|mbR1 -6 -18 10|mbR2 -6 -18 10|mbR3 -6 -18 10|mbR4 -6 -18 10|mbSpeed 1 .25 4|deqQ1 1.1 .4 6|deqQ2 1.1 .4 6|deqQ3 1.1 .4 6|deqQ4 1.1 .4 6|deqSpeed 1 .25 4|revWide 1 0 2|tubOn 0 0 1|tubLowF 60 20 200|tubLow 0 0 1|tubCut 0 0 1|tubHiF 10000 3000 16000|tubHi 0 0 1|tubWide .5 0 1|tubTopF 10000 5000 20000|tubTop 0 0 1|tubBodyF 300 200 1000|tubBody 0 0 1|tubDipF 700 200 7000|tubDip 0 0 1|tubBiteF 3000 1500 5000|tubBite 0 0 1|tubTone .3 0 1|conOn 0 0 1|conHpf 16 16 350|conLowF 100 30 450|conLow 0 -17 17|conMudF 350 200 2500|conMud 0 -18 18|conBiteF 3500 600 7000|conBite 0 -18 18|conAirF 8000 1500 16000|conAir 0 -17 17|conComp 0 0 1|conRatio 4 1.5 20|conRel .25 .05 2|conFast 0 0 1|conDrive .3 0 1|tuneTrue 1 0 1`
  .split("|").map(l => { const [k, d, a, b] = l.split(" "); return { k, d: +d, a: +a, b: +b, whole: /(On|Mode|Type|Ping|Natural|Auto|Shift|More|Inv|Jet|Steep|Even)$|^eqT\d$/.test(k) }; });
const SOUND1_BY = Object.fromEntries(SOUND1.map((q, i) => [q.k, i]));
const fitSound = (q, v) => { v = clamp(v, q.a, q.b); return q.whole ? Math.round(v) : v; };
// Letters, numbers, signs and emoji. No line breaks, and none of the invisible characters that flip or hide text.
const cleanName = (s, n = 20) => [...String(s ?? "").replace(/[\p{Cc}\p{Zl}\p{Zp}\u200b\u200e\u200f\u202a-\u202e\u2060-\u206f\ufeff]/gu, " ").replace(/\s+/g, " ").trim()].slice(0, n).join("").trim();
// Any sound from outside (a link or a backup) goes through here. What comes out has only settings we know, each within its limits.
function cleanSound(m) {
  const p = {}; for (const [k, v] of Object.entries(m?.p && typeof m.p === "object" ? m.p : {})) { const i = Object.hasOwn(SOUND1_BY, k) ? SOUND1_BY[k] : -1; if (i >= 0 && Number.isFinite(v)) p[k] = fitSound(SOUND1[i], v); }
  if (m?.p?.irType > 6) p.irOn = 0;   // their own recording stays with them
  const by = cleanName(m?.by, 24); return { name: cleanName(m?.name) || "New sound", color: /^#[0-9a-f]{6}$/i.test(m?.color) ? m.color.toLowerCase() : COLORS[0], ...(by ? { by } : {}), p: { ...Object.fromEntries(SOUND1.map(q => [q.k, q.d])), ...p } };
}

// ---------- the link. Bytes: color (3), name and maker (length, then UTF-8), then a number and a value for each setting that isn't at its resting place, then a check (2).
// A value is a whole number with 0 to 3 decimals, seven bits to a byte.
const crc = b => { let c = 0xffff; for (const x of b) { c ^= x << 8; for (let i = 0; i < 8; i++) c = (c & 0x8000 ? c << 1 ^ 0x1021 : c << 1) & 0xffff; } return c; };
function packSound(m) {
  const s = cleanSound(m), out = [1, 3, 5].map(i => parseInt(s.color.slice(i, i + 2), 16)); for (const t of [s.name, s.by || ""]) { const b = new TextEncoder().encode(t); out.push(b.length, ...b); }
  SOUND1.forEach((q, i) => { const v = Math.round(s.p[q.k] * 1000); if (v === Math.round(q.d * 1000)) return; let d = 3, n = v; while (d && n % 10 === 0) { n /= 10; d--; } let z = (n < 0 ? -n * 2 - 1 : n * 2) * 4 + d; out.push(i); while (z > 127) { out.push(z & 127 | 128); z = Math.floor(z / 128); } out.push(z); });
  const c = crc(out); return "1." + btoa(String.fromCharCode(...out, c >> 8, c & 255)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function unpackSound(code) {
  const [ver, body = ""] = code.split("."); if (+ver > 1) throw Error("This sound was made with a newer version of the app. Update, then open it again."); const cut = () => Error("That link is broken or cut off. Ask for it again."); if (ver !== "1" || body.length > 2000) throw cut();
  let b; try { b = Uint8Array.from(atob(body.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)); } catch { throw cut(); } if (b.length < 7 || crc(b.subarray(0, -2)) !== b.at(-2) * 256 + b.at(-1)) throw cut();
  const end = b.length - 2; let at = 3; const text = () => { const n = b[at++]; if (at + n > end) throw cut(); at += n; return new TextDecoder().decode(b.subarray(at - n, at)); }, color = "#" + [...b.subarray(0, 3)].map(x => x.toString(16).padStart(2, "0")).join(""), name = text(), by = text(), p = {};
  while (at < end) { const q = SOUND1[b[at++]]; let z = 0, k = 1, x; do { if (at >= end || k > 2 ** 35) throw cut(); x = b[at++]; z += (x & 127) * k; k *= 128; } while (x > 127); const d = z % 4, n = (z - d) / 4; if (q) p[q.k] = (n % 2 ? -(n + 1) / 2 : n / 2) / 10 ** d; }   // a setting from a newer app is passed over
  return cleanSound({ name, by, color, p });
}
const soundLink = m => SHARE_AT + "#s=" + packSound(m);
// Every sound in a piece of text: one link, or a whole group chat's worth.
function findSounds(text) { const got = [], bad = [], seen = new Set(); for (const [, code] of String(text).slice(0, 200000).matchAll(/#s=(\d+\.[\w-]+)/g)) { if (seen.has(code) || seen.size >= 60) continue; seen.add(code); try { got.push(unpackSound(code)); } catch (x) { bad.push(x); } } return { got, bad }; }
const alike = (a, b) => a.name === b.name && SOUND1.every(q => Math.abs((a.p[q.k] ?? q.d) - (b.p[q.k] ?? q.d)) < .0011);
function keepSound(s) { const old = mine.find(m => alike(m, s)); if (old) return old; if (mine.length >= 300) throw Error("You have 300 saved sounds. Delete a few first."); const m = { id: "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), ...s }; mine.push(m); keepMine(); return m; }

// ---------- a code to scan. Standard QR, byte mode, the lightest error correction, sizes 1 to 27.
function qr(text) {
  const data = new TextEncoder().encode(text), EC = [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30], BL = [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12];
  const aligns = v => { if (v < 2) return []; const n = Math.floor(v / 7) + 2, step = Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, out = [6]; for (let p = v * 4 + 10; out.length < n; p -= step) out.splice(1, 0, p); return out; };
  const room = v => { const a = aligns(v).length; let n = (16 * v + 128) * v + 64; if (a) { n -= (25 * a - 10) * a - 55; if (v >= 7) n -= 36; } return n >> 3; };
  let v = 1; while (v <= 27 && room(v) - EC[v - 1] * BL[v - 1] < data.length + (v < 10 ? 2 : 3)) v++; if (v > 27) throw Error("That sound is too big for a code");
  const total = room(v), ec = EC[v - 1], nb = BL[v - 1], cap = total - ec * nb, bits = [], put = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push(x >> i & 1); };
  put(4, 4); put(data.length, v < 10 ? 8 : 16); data.forEach(x => put(x, 8)); put(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0); const bytes = []; for (let i = 0; i < bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8).join(""), 2)); for (let i = 0; bytes.length < cap; i++) bytes.push(i % 2 ? 17 : 236);
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = z << 1 ^ (z >> 7) * 285; z ^= (y >> i & 1) * x; } return z; }, gen = Array(ec).fill(0); gen[ec - 1] = 1; for (let i = 0, r = 1; i < ec; i++, r = mul(r, 2)) for (let j = 0; j < ec; j++) gen[j] = mul(gen[j], r) ^ (gen[j + 1] || 0);
  const short = nb - total % nb, len = Math.floor(total / nb), blocks = []; for (let i = 0, k = 0; i < nb; i++) { const d = bytes.slice(k, k += len - ec + (i < short ? 0 : 1)), e = Array(ec).fill(0); for (const x of d) { const f = x ^ e.shift(); e.push(0); gen.forEach((g, j) => (e[j] ^= mul(g, f))); } blocks.push([d, e]); }
  const words = []; for (let i = 0; i <= len - ec; i++) blocks.forEach(([d]) => i < d.length && words.push(d[i])); for (let i = 0; i < ec; i++) blocks.forEach(([, e]) => words.push(e[i]));
  const N = v * 4 + 17, M = Array.from({ length: N }, () => Array(N).fill(0)), F = Array.from({ length: N }, () => Array(N).fill(false)), set = (x, y, on) => { M[y][x] = on ? 1 : 0; F[y][x] = true; };
  for (let i = 0; i < N; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); } for (const [cx, cy] of [[3, 3], [N - 4, 3], [3, N - 4]]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.max(Math.abs(x), Math.abs(y)), X = cx + x, Y = cy + y; if (X >= 0 && X < N && Y >= 0 && Y < N) set(X, Y, d !== 2 && d !== 4); }
  const A = aligns(v); A.forEach((ax, i) => A.forEach((ay, j) => { if (!i && !j || !i && j === A.length - 1 || i === A.length - 1 && !j) return; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(ax + x, ay + y, Math.max(Math.abs(x), Math.abs(y)) !== 1); }));
  const format = m => { let r = 8 | m, d = r; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 0x537; const b = (d << 10 | r) ^ 0x5412, g = i => b >> i & 1; for (let i = 0; i < 6; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, g(i)); for (let i = 0; i < 8; i++) set(N - 1 - i, 8, g(i)); for (let i = 8; i < 15; i++) set(8, N - 15 + i, g(i)); set(8, N - 8, 1); };
  format(0); if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >> 11) * 0x1f25; const b = v << 12 | r; for (let i = 0; i < 18; i++) { const x = N - 11 + i % 3, y = Math.floor(i / 3); set(x, y, b >> i & 1); set(y, x, b >> i & 1); } }
  let k = 0; for (let right = N - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (let q = 0; q < N; q++) for (let j = 0; j < 2; j++) { const x = right - j, y = (right + 1 & 2) === 0 ? N - 1 - q : q; if (!F[y][x] && k < words.length * 8) { M[y][x] = words[k >> 3] >> 7 - (k & 7) & 1; k++; } } }
  const MASK = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2], flip = m => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!F[y][x] && MASK[m](x, y) === 0) M[y][x] ^= 1; };
  const score = () => { let s = 0, dark = 0; for (const G of [M, M[0].map((_, x) => M.map(r => r[x]))]) for (const r of G) { const t = r.join(""); for (const [q] of t.matchAll(/0{5,}|1{5,}/g)) s += q.length - 2; for (const p of ["10111010000", "00001011101"]) for (let i = t.indexOf(p); i >= 0; i = t.indexOf(p, i + 1)) s += 40; } for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { dark += M[y][x]; if (x && y && M[y][x] === M[y - 1][x] && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x - 1]) s += 3; } return s + Math.floor(Math.abs(dark * 20 / (N * N) - 10)) * 10; };
  let best = 0, low = Infinity; for (let m = 0; m < 8; m++) { flip(m); format(m); const s = score(); if (s < low) { low = s; best = m; } flip(m); } flip(best); format(best); return M;
}

// ---------- the card: a picture the size of a phone screen, for stories and group chats
async function soundCard(m) {
  await Promise.all([document.fonts?.load("850 100px Hanken Grotesk")]).catch(() => {}); const c = document.createElement("canvas"), W = c.width = 1080, H = c.height = 1920, g = c.getContext("2d"), [, body, col, white] = fam(hue(m.color));
  g.fillStyle = "#000"; g.fillRect(0, 0, W, H); { const G = g.createRadialGradient(W * .7, 200, 40, W / 2, 500, 1150); G.addColorStop(0, white); G.addColorStop(.3, col); G.addColorStop(.75, body); G.addColorStop(1, body); g.save(); g.shadowColor = body; g.shadowBlur = 160; g.fillStyle = G; g.beginPath(); g.roundRect(70, 250, W - 140, 800, 90); g.fill(); g.restore(); } g.textAlign = "center"; g.fillStyle = "#000"; g.fontStretch = "expanded";
  let z = 168; do { g.font = `850 ${z}px Hanken Grotesk,sans-serif`; z -= 6; } while (z > 60 && g.measureText(m.name).width > W - 260); g.fillText(m.name, W / 2, 690); g.fontStretch = "normal"; g.font = "700 46px Hanken Grotesk,sans-serif"; g.fillText(m.by ? `A vocal sound by ${m.by}` : "A vocal sound", W / 2, 790, W - 260);
  const M = qr(soundLink(m)), box = 540, x0 = (W - box) / 2, y0 = 1170, s = Math.floor((box - 44) / M.length), o = (box - s * M.length) / 2; g.fillStyle = "#fff"; g.beginPath(); g.roundRect(x0, y0, box, box, 44); g.fill(); g.fillStyle = "#000"; M.forEach((r, y) => r.forEach((v, x) => v && g.fillRect(Math.round(x0 + o) + x * s, Math.round(y0 + o) + y * s, s, s)));
  g.fillStyle = "#fff"; g.font = "650 44px Hanken Grotesk,sans-serif"; g.fillText("Scan it to hear it on your own voice", W / 2, 1792); g.fillStyle = "#b4adbc"; g.font = "600 36px Hanken Grotesk,sans-serif"; g.fillText(BRAND, W / 2, 1852);
  const blob = await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(Error("The card couldn't be made. Send the link instead.")), "image/png")); return new File([blob], fileName(m.name, "Sound") + ".png", { type: "image/png" });
}

// ---------- sending
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch {} const a = document.createElement("textarea"); a.value = t; a.readOnly = true; a.style.cssText = "position:fixed;opacity:0;user-select:text;-webkit-user-select:text"; document.body.append(a); a.focus(); a.setSelectionRange(0, t.length); let ok = false; try { ok = document.execCommand("copy"); } catch {} a.remove(); return ok;
}
const copyLink = async (m, note = "Link copied. Paste it in a message.") => { if (await copyText(soundLink(m))) toast(note); else throw Error("The link couldn't be copied here. Post the card instead."); };
const quit = x => x?.name === "AbortError";   // they closed the phone's share menu, which is fine
function shareSheet(m) {
  const own = !m.by, ask = own && !me?.name, signed = () => own ? { ...m, by: cleanName(ask ? $("#sby")?.value : me.name, 24) } : m; let file = null, url = "", run = 0, wait;
  over("Share this sound", `<div class="shc"><img alt="" hidden><p class="note">Making your card…</p></div>${ask ? `<input type="text" id="sby" maxlength="24" placeholder="Your artist name, if you want credit" aria-label="Your artist name">` : ""}<button class="big lite" data-s="send">${ic.out} Send it to someone</button><div class="row"><button class="big alt" style="flex:1" data-s="card">Post the card</button><button class="big alt" style="flex:1" data-s="copy">Copy link</button></div><p class="note">They tap the link and hear it on their own voice. It only carries the sound's settings, never your recordings.</p>`, async b => {
    const s = signed(), k = b.dataset.s; if (ask && s.by) setMe({ name: s.by }); if (k === "copy") return await copyLink(s);
    if (k === "send") { if (!navigator.share) return await copyLink(s); try { await navigator.share({ title: s.name, text: `${s.name}${s.by ? ` by ${s.by}` : ""}. Try my sound on your voice:`, url: soundLink(s) }); } catch (x) { if (!quit(x)) await copyLink(s); } return; }
    if (k === "card") { if (!file) return toast("One second, the card isn't ready"); if (navigator.maxTouchPoints > 1 && navigator.canShare?.({ files: [file] })) { try { return await navigator.share({ files: [file] }); } catch (x) { if (quit(x)) return; } } const a = document.createElement("a"); a.href = url; a.download = file.name; a.click(); toast("Card saved"); }
  });
  const el = $(".sheet.over"), make = async () => { const n = ++run; file = null; try { const f = await soundCard(signed()); if (n !== run || !el.isConnected) return; file = f; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(f); const i = $("img", el); i.src = url; i.alt = `Card for ${m.name}`; i.hidden = false; $(".shc .note", el).hidden = true; } catch (x) { console.error(x); if (n === run) $(".shc .note", el).textContent = "The card couldn't be made. The link still works."; } };
  make(); const by = $("#sby", el); if (by) by.oninput = () => { clearTimeout(wait); wait = setTimeout(make, 400); };
}

// ---------- receiving
const tileOf = (m, attr, cls = "") => `<button class="vb${cls}" ${attr} style="--c:${hue(m.color)}"><b>${esc(m.name)}</b><small>${m.by ? "by " + esc(m.by) : m.hint || "Your sound"}</small></button>`;
const sungTrack = () => { const has = t => t?.type === "vocal" && t.clips.some(c => !c.mute); return has(tr()) ? tr() : song?.tracks.find(has); };
// Finds a voice to try a sound on: the open song, else the latest song with one, else the demo.
async function toVoice() { if (!song || !sungTrack()) { const s = (await Host.list().catch(() => [])).find(s => s.tracks.some(t => t.type === "vocal" && t.clips.length)); setMe({ ready: 1 }); if (s) { if (song) await save(); await openSong(s.id); } else await demo(); } const t = sungTrack(); if (t && sel !== t.id) { sel = t.id; selClip = null; draw(); } return t; }
async function incoming(s) {
  const had = song && sungTrack() || (await Host.list().catch(() => [])).some(q => q.tracks.some(t => t.type === "vocal" && t.clips.length)), on = FX.filter(f => f.id !== "fit" && s.p[f.on]).map(f => f.type);
  over("A sound for you", `<div class="inc" style="--c:${hue(s.color)}"><h1>${esc(s.name)}</h1><p>${s.by ? "by " + esc(s.by) : "A vocal sound"}</p>${on.length ? `<small>${on.join(", ")}</small>` : ""}</div><button class="big lite" data-n="hear">${ic.play} ${had ? "Hear it on my voice" : "Hear it on a demo voice"}</button><button class="big alt" data-n="keep">${ic.plus} Keep it</button>${appleTab ? `<button class="big ghost" data-n="copy">Copy it for the home screen app</button>` : ""}`, async (b, el) => {
    const n = b.dataset.n; if (n === "copy") return await copyLink({ ...s }, "Copied. In the app, open You, then Your sounds, and paste it."); if (n === "keep") { keepSound(s); clearInbox(); el.remove(); if (!me?.ready) { setMe({ ready: 1 }); await home(); } else if (sheet?.kind === "vibes") openSheet("vibes"); return toast("Kept. It's under Mine in every song.", 3500); }
    clearInbox(); el.remove(); const t = await toVoice(); if (t) await startBattle(t, [nowSound(t), s]);
  });
}
// Text that may hold sounds: from a link that opened the app, or pasted.
async function takeIn(text) {
  const { got, bad } = findSounds(text); if (!got.length) throw bad[0] || Error("There's no sound in that. Copy the whole link and try again."); if (got.length === 1) return await incoming(got[0]);
  got.forEach(keepSound); clearInbox(); $(".sheet.over")?.remove(); toast(`${got.length} sounds added to Mine${bad.length ? `. ${bad.length} didn't work` : ""}`, 3500); if (song && tr()?.type === "vocal") { vibeTab = -2; openSheet("vibes"); } else mineSheet();
}
// A new version of the app reloads the page once, so a link waits in session storage until someone has answered it.
const INBOX = "th.in", clearInbox = () => { try { sessionStorage.removeItem(INBOX); } catch {} };
async function inbox() {
  let t = ""; if (/#s=/.test(location.hash)) { t = location.hash; try { sessionStorage.setItem(INBOX, t); } catch {} history.replaceState(null, "", location.pathname + location.search); } else try { t = sessionStorage.getItem(INBOX) || ""; } catch {} if (!t) return;
  if (rec) return toast("You were sent a sound. It opens when you finish recording.", 4000), void (inbox.t = setTimeout(inbox, 4000)); try { await takeIn(t); } catch (x) { clearInbox(); fail(x); }
}
const pasteSheet = () => over("Add a sound", `<p class="note">Paste the link someone sent you. You can paste a whole chat with lots of links in it, too.</p><textarea id="pst" class="pst" aria-label="Link" placeholder="Paste here" spellcheck="false" autocapitalize="off"></textarea><button class="big lite" data-go>Add it</button>`, async () => await takeIn($("#pst").value));
// Everything saved on this phone, reachable without a song open.
const mineSheet = () => over("Your presets", `<div class="row mtop">${MINE_TOP}</div>${mine.length ? `<p class="note">Tap one to share it.</p><div class="vibes">${mine.map(m => tileOf(m, `data-m="${m.id}"`)).join("")}</div>` : `<p class="note">Nothing saved yet. In a song, pick a sound, change it with Effects, then tap Save as mine.</p>`}`, async (b, el) => { const m = mine.find(m => m.id === b.dataset.m); if (m) shareSheet(m); else if ("paste" in b.dataset) pasteSheet(); else if ("battle" in b.dataset) { el.remove(); const t = await toVoice(); if (t) pickBattle(t); } });
const MINE_TOP = `<button class="big alt" data-paste>${ic.plus} Add from a link</button><button class="big alt" data-battle>${ic.bolt} Battle</button>`;

// ---------- a battle: the same take through two to six sounds, at the same loudness, with the names hidden if you like. Nothing in the song changes until one is kept.
const nowSound = t => { const v = t.mine ? mine.find(m => m.id === t.mine) : VIBES[t.vibe]; return { name: v?.name || "Your sound now", hint: "On your voice now", color: v?.color || t.color, now: 1, p: clone(t.p) }; };
function pickBattle(t) {
  const L = [nowSound(t), ...mine.slice().reverse().filter(m => m.id !== t.mine), ...PICKS.map(n => VIBES.find(v => v.name === n)).filter(v => v && v !== VIBES[t.vibe] && Object.keys(v.p).length)], on = new Set(); let blind = true;
  over("Preset battle", `<p class="note">Pick 2 to 6 sounds. Each one plays on your same take, at the same loudness.</p><div class="fnt"><span><b>Hide the names</b><small>You judge with your ears, then see who won</small></span><button class="sw on" role="switch" aria-checked="true" aria-label="Hide the names" data-blind></button></div><div class="vibes">${L.map((m, i) => tileOf(m, `data-i="${i}" aria-pressed="false"`)).join("")}</div><button class="big lite bgo" data-go disabled>Pick 2 to start</button>`, async (b, el) => {
    if ("blind" in b.dataset) { blind = !blind; b.classList.toggle("on", blind); b.setAttribute("aria-checked", blind); return; }
    if (b.dataset.i) { const i = +b.dataset.i; if (!on.delete(i)) { if (on.size >= 6) return toast("Six is the most"); on.add(i); } b.classList.toggle("on", on.has(i)); b.setAttribute("aria-pressed", on.has(i)); const g = $("[data-go]", el); g.disabled = on.size < 2; g.textContent = on.size < 2 ? "Pick 2 to start" : `Start with ${on.size}`; return; }
    el.remove(); await startBattle(t, [...on].map(i => L[i]), blind);
  });
}
async function startBattle(t, list, blind = false) {
  const c = t.clips.filter(c => !c.mute).sort((a, b) => a.start - b.start)[0]; if (!c) throw Error("Record something first, then try sounds on it."); list = list.slice(); if (blind) for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  openSheet("battle", { t: t.id, list: list.map(m => ({ ...m, p: m.now ? m.p : { ...plain(t.p), fitOn: t.p.fitGain || t.p.fitEven ? 1 : 0, ...m.p }, trim: 1 })), blind, at: c.start, cur: -1, win: -1 });
  const A = sheet?.arg, el = sheet?.el; if (!A) return; const note = q => { const n = $(".bnote", sheet?.el || app); if (n && sheet?.arg === A) n.textContent = q; };
  // Louder always sounds better, so every sound is set to the level the voice has now.
  try { note("Setting them all to the same loudness…"); const long = t.clips.filter(c => !c.mute).sort((a, b) => b.len - a.len)[0], len = Math.min(long.len, SR * 10), from = Math.round(long.start + (long.len - len) * .4), level = p => { const s = clone(song); s.tracks = [{ ...clone(t), auto: undefined, p: { ...p, mute: 0, solo: 0 } }]; s.master = { ...s.master, style: 0, gain: .5 }; return Host.loudness(from, len, [...desired(s).values()]); }, want = await level(t.p);
    for (const m of A.list) { if (sheet?.arg !== A) return; const v = m.now ? want : await level(m.p); if (want > -60 && v > -60) m.trim = clamp(10 ** ((want - v) / 20), .1, 4); } A.even = true; } catch (x) { console.error(x); }
  if (sheet?.arg !== A) return; note(blind ? "Tap a letter to hear it. Pick the one you like best." : "Tap one to hear it. They all play at the same loudness."); hearBattle(A, 0);
}
function hearBattle(A, i) { const m = A.list[i], t = song.tracks.find(t => t.id === A.t); if (!m || !t) return; A.cur = i; tryOut(t.id, { ...m.p, gain: clamp((t.p.gain ?? 1) * m.trim, 0, 4) }); sheet.el.querySelectorAll("[data-b]").forEach(b => b.classList.toggle("on", +b.dataset.b === i)); if (!st[1]) { seek(A.at); play(); } }
SHEETS.battle = (el, A) => {
  const t = song.tracks.find(t => t.id === A?.t); if (!t) return; const w = A.list[A.win], hide = A.blind && !w, L = "ABCDEF";
  return { title: w ? `${esc(w.name)} wins` : A.list.length === 2 && !A.blind ? "Which one?" : "Preset battle", in: 1, html: `<p class="note bnote">${w ? w.by ? `Made by ${esc(w.by)}.` : "" : "Tap one to hear it."}</p><div class="vibes btl">${A.list.map((m, i) => hide ? `<button class="vb ltr" data-b="${i}" style="--c:${FAM[i][2]}"><b>${L[i]}</b></button>` : tileOf(m, `data-b="${i}"`, A.win === i ? " won" : "")).join("")}</div>`,
    foot: w ? `<button class="big alt" data-k="again">Go again</button><button class="big" data-k="use">${ic.chk} Use it</button>` : A.blind ? `<button class="big" data-k="win">${ic.star} This one wins</button>` : `<button class="big alt" data-k="no">Not now</button><button class="big" data-k="use">${ic.chk} Use this one</button>`,
    on(b) { if (A.cur >= 0) hearBattle(A, A.cur); b.parentNode.addEventListener("click", async e => { const q = e.target.closest("[data-b]"), k = e.target.closest("[data-k]")?.dataset.k, m = A.list[A.cur]; try {
      if (q) return hearBattle(A, +q.dataset.b); if (!k) return; if (k === "no") return closeSheet(); if (!m) return toast("Listen to them first"); if (k === "win") { A.win = A.cur; return openSheet("battle", A); } if (k === "again") { closeSheet(); return pickBattle(t); }
      const s = A.win >= 0 ? A.list[A.win] : m; if (s.now) { closeSheet(); return toast("Your sound stays as it was"); } const own = VIBES.findIndex(v => v.name === s.name && v.color === s.color && !s.by && !s.id), kept = own < 0 ? s.id ? mine.find(m => m.id === s.id) : keepSound(cleanSound({ ...s, p: Object.fromEntries(Object.entries(s.p).filter(([k]) => !PERSONAL.test(k))) })) : null;
      edit(() => { t.p = { ...s.p, gain: clamp((t.p.gain ?? 1) * s.trim, 0, 2) }; if (kept) { t.vibe = null; t.mine = kept.id; } else { t.vibe = own; delete t.mine; } }); closeSheet(); toast(`${s.name} is on your voice`); } catch (x) { fail(x); } }); }
  };
};
addEventListener("hashchange", () => inbox()); booted.then(inbox);
