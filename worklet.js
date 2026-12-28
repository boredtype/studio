
const imports = m => { const o = {}; for (const i of WebAssembly.Module.imports(m)) (o[i.module] ??= {})[i.name] = () => 0; return o; };
registerProcessor("takehouse", class extends AudioWorkletProcessor {
  constructor(o) {
    super(); const m = new WebAssembly.Module(o.processorOptions.wasm), x = this.x = new WebAssembly.Instance(m, imports(m)).exports;
    x._initialize && x._initialize(); x.th_sound_init(); this.t = x.th_create(sampleRate); this.i = x.malloc(4096); this.l = x.malloc(4096); this.r = x.malloc(4096); this.s = x.malloc(364 * 8); this.n = 0;
    this.port.onmessage = e => this.msg(e.data); this.port.postMessage({ t: "ready" });
  }
  msg(d) {
    const x = this.x, t = this.t;
    if (d.t === "c") for (const a of d.a) x.th_cmd(t, a[0], a[1] || 0, a[2] || 0, a[3] || 0, a[4] || 0, a[5] || 0, a[6] || 0, a[7] || 0);
    else if (d.t === "open") x.th_src_open(t, d.id, d.frames, d.ch, 1);
    else if (d.t === "put") { const p = this.q ||= x.malloc(262144); new Float32Array(x.memory.buffer, p, d.x.length).set(d.x); x.th_src_put(t, d.id, d.c, d.at, p, d.n); this.port.postMessage({ t: "back", x: d.x }, [d.x.buffer]); }
    else if (d.t === "place") { const p = x.malloc(d.data.length * 4); new Float32Array(x.memory.buffer, p, d.data.length).set(d.data); x.th_place_put(d.k, p, d.data.length / 2); x.free(p); }
    else if (d.t === "free") x.th_src_free(t, d.id);
    else if (d.t === "pcm") { const p = x.th_pcm_alloc(d.id, d.data.length / d.ch, d.ch, d.rate); if (p) { new Int16Array(x.memory.buffer, p, d.data.length).set(d.data); if (d.rows) { const q = x.malloc(d.rows.length * 8); new Float64Array(x.memory.buffer, q, d.rows.length).set(d.rows); x.th_inst_zones(d.slot, q, d.rows.length / 13, d.gain, d.one); x.free(q); } else x.th_pcm_ready(d.id); } }
    else if (d.t === "drop") { x.th_pcm_drop(d.id); x.th_pcm_free(d.id); }
    else if (d.t === "prep") { x.th_rec_prepare(t, d.n); this.at = 0; this.live = true; this.port.postMessage({ t: "prepped" }); }
    else if (d.t === "take") { this.tape(); this.live = false; this.port.postMessage({ t: "take", k: d.k }); }
  }
  tape() {   // hands over what was recorded since last time, so the page always holds the take so far
    const x = this.x, n = x.th_rec_frames(this.t) - this.at; if (n <= 0) return; const p = x.malloc(n * 4), got = x.th_rec_copy(this.t, this.at, n, p), c = new Float32Array(x.memory.buffer, p, got).slice(); x.free(p); this.at += got; this.port.postMessage({ t: "tape", c }, [c.buffer]);
  }
  process(inp, out) {
    const x = this.x, o = out[0], n = o[0].length, a = inp[0] && inp[0][0];
    if (a) new Float32Array(x.memory.buffer, this.i, n).set(a);
    x.th_process(this.t, a ? this.i : 0, this.l, this.r, n); const b = x.memory.buffer;
    o[0].set(new Float32Array(b, this.l, n)); (o[1] || o[0]).set(new Float32Array(b, this.r, n));
    if (++this.n % 8 === 0) { x.th_state(this.t, this.s); this.port.postMessage({ t: "s", s: new Float64Array(x.memory.buffer, this.s, 364).slice() }); }
    if (this.live && this.n % 96 === 0) { x.th_rec_grow(this.t); this.tape(); }
    return true;
  }
});