
const imports = m => { const o = {}; for (const i of WebAssembly.Module.imports(m)) (o[i.module] ??= {})[i.name] = () => 0; return o; };
registerProcessor("takehouse", class extends AudioWorkletProcessor {
  constructor(o) {
    super(); const m = new WebAssembly.Module(o.processorOptions.wasm), x = this.x = new WebAssembly.Instance(m, imports(m)).exports;
    x._initialize && x._initialize(); this.t = x.th_create(sampleRate); this.i = x.malloc(4096); this.l = x.malloc(4096); this.r = x.malloc(4096); this.s = x.malloc(1024); this.n = 0;
    this.port.onmessage = e => this.msg(e.data); this.port.postMessage({ t: "ready" });
  }
  msg(d) {
    const x = this.x, t = this.t;
    if (d.t === "c") for (const a of d.a) x.th_cmd(t, a[0], a[1] || 0, a[2] || 0, a[3] || 0, a[4] || 0, a[5] || 0, a[6] || 0, a[7] || 0);
    else if (d.t === "src") { const p = x.th_src_alloc(t, d.id, d.data.length / d.ch, d.ch); if (p) new Float32Array(x.memory.buffer, p, d.data.length).set(d.data); }
    else if (d.t === "free") x.th_src_free(t, d.id);
    else if (d.t === "prep") { x.th_rec_prepare(t, d.n); this.port.postMessage({ t: "prepped" }); }
    else if (d.t === "take") { const n = x.th_rec_frames(t), p = x.th_rec_data(t), c = new Float32Array(x.memory.buffer, p, n).slice(); this.port.postMessage({ t: "take", c }, [c.buffer]); }
  }
  process(inp, out) {
    const x = this.x, o = out[0], n = o[0].length, a = inp[0] && inp[0][0];
    if (a) new Float32Array(x.memory.buffer, this.i, n).set(a);
    x.th_process(this.t, a ? this.i : 0, this.l, this.r, n); const b = x.memory.buffer;
    o[0].set(new Float32Array(b, this.l, n)); (o[1] || o[0]).set(new Float32Array(b, this.r, n));
    if (++this.n % 8 === 0) { x.th_state(this.t, this.s); this.port.postMessage({ t: "s", s: new Float64Array(x.memory.buffer, this.s, 128).slice() }); }
    return true;
  }
});