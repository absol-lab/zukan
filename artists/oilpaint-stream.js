/*
 * oilpaint-stream.js — modified from oilpaint.js by Daniel Price (oil-paint-agents),
 * MIT License, Copyright (c) 2026 Daniel Price. Full license text in LICENSE beside this file.
 * Modifications (2026-12-22, Arcanum paint trial): continuous begin/move/end stroke API
 * retaining bristle load / pickup colour / residue while a stroke is drawn incrementally;
 * path-step option and dirty-rect rendering carried over from the speed trial.
 * Special techniques (2026-12-22): palette knife lay/scrape/edge, drip,
 * fork grooves, stencil dabbing, turpentine flick — all volume-accounted
 * (canvas + paint held on tools - palette input is conserved).
 *
 * oilpaint.js — a small physical-ish oil paint simulator for <canvas>.
 *
 * Ideas borrowed from IMPaSTo (Baxter, Wendt & Lin, NPAR 2004): paint as a height
 * field moved by the brush, and Kubelka-Munk pigment mixing.
 *
 * Nothing here is an image filter. The only way to put paint on the canvas
 * is stroke(): a brush made of bristle clumps is dragged along a path. Each
 * bristle carries its own paint reservoir, deposits paint as it moves, runs
 * dry, picks up wet paint already on the canvas (wet-on-wet mixing), skips
 * across the canvas weave when it is low on paint (dry brush / scumble), and
 * leaves a ridged paint surface that is lit as impasto when rendered.
 *
 * Works in browsers (window.OilPaint) and Node (module.exports).
 *
 * v5 adds: brush:'soft' (a dry badger/mop blender that melts wet colour without striations),
 * taper:[start,end] (feathered stroke ends, with a gentle default for short touches), and
 * edge:0..1 (sides of the stroke feather into the paint below). v4 is kept as oilpaint_v4.js.
 *
 * v6 is about what a single stroke looks like up close (v5 is kept as oilpaint_v5.js):
 *  - dirty brushes: each brush (type + size) keeps a residue of the colours it carried and picked
 *    up, which streaks the start of its next stroke and fades as fresh paint takes over.
 *    clean:true on a stroke, or wipe(), cleans it. dirty:0..3 scales it (default 1, modest).
 *  - load over the stroke: a buttery blob where the brush lands, a thinning body, and a dry-brush
 *    tail that catches only the peaks of the weave / the relief below; capacity grows with brush
 *    size, so long strokes run out. Paint piles into ragged peaks where a loaded brush lifts off.
 *  - palette mixes are marbled: streaks of the component pigments that wander along the stroke.
 *    stir:0..1 (1 = fully mixed). color2 double loading has a wandering, interleaved boundary.
 *  - scumble:true: broken, opaque-ish paint dragged over the peaks only. Low-opacity strokes are
 *    glazes: transparent pigments multiply over what is below and pool in its texture.
 *  - relief: ridged stroke edges, landing blobs, lift-off tails, flat sharp-lipped knife planes,
 *    and a gloss map (knife and glaze shiny, scumble and dry-brush matte) so light catches ridges.
 */
(function (global) {
  'use strict';

  // ---------------------------------------------------------------- pigments
  const PIGMENTS = {
    titanium_white: '#f5f3ec', zinc_white: '#eef0ee', ivory_black: '#1b1a1a',
    lamp_black: '#141516', paynes_grey: '#2c3540',
    cadmium_lemon: '#f4e23a', cadmium_yellow: '#f7c51e', naples_yellow: '#f1d38f',
    yellow_ochre: '#c9962f', raw_sienna: '#b9722a', cadmium_orange: '#ef7a1c',
    cadmium_red: '#d4301e', vermilion: '#e0442a', alizarin_crimson: '#8c1c2e',
    quinacridone_rose: '#c4295e', burnt_sienna: '#8a3c1f', venetian_red: '#9b3b2b',
    burnt_umber: '#4a2f20', raw_umber: '#5b4a33', van_dyke_brown: '#3a2b22',
    ultramarine: '#2a3a9a', cobalt_blue: '#2f5bb0', cerulean: '#3d8fc4',
    prussian_blue: '#1d3550', phthalo_blue: '#123a7a', manganese_blue: '#3fa3c0',
    viridian: '#1f7a5e', phthalo_green: '#0f5a46', sap_green: '#4f6b25',
    chromium_oxide: '#5d7d43', terre_verte: '#7b8c68', cobalt_violet: '#8a4fa0',
    dioxazine_purple: '#45276e', flesh_tint: '#e8b896'
  };

  // Relative scattering power (hiding power) of each pigment. Opaque pigments (white,
  // cadmiums, earths) scatter strongly; transparent ones (alizarin, phthalos) barely
  // scatter, so a little of them stains a lot of white, as with real paint.
  const SCATTER = {
    titanium_white: 1.0, zinc_white: 0.55, ivory_black: 0.45, lamp_black: 0.5, paynes_grey: 0.35,
    cadmium_lemon: 0.8, cadmium_yellow: 0.85, naples_yellow: 0.85, yellow_ochre: 0.7, raw_sienna: 0.35,
    cadmium_orange: 0.85, cadmium_red: 0.85, vermilion: 0.8, alizarin_crimson: 0.12, quinacridone_rose: 0.15,
    burnt_sienna: 0.35, venetian_red: 0.75, burnt_umber: 0.45, raw_umber: 0.5, van_dyke_brown: 0.25,
    ultramarine: 0.22, cobalt_blue: 0.45, cerulean: 0.65, prussian_blue: 0.12, phthalo_blue: 0.1,
    manganese_blue: 0.4, viridian: 0.22, phthalo_green: 0.1, sap_green: 0.15, chromium_oxide: 0.8,
    terre_verte: 0.3, cobalt_violet: 0.45, dioxazine_purple: 0.12, flesh_tint: 0.85
  };

  const EXP_LUT = (() => { const t = new Float32Array(4097); for (let i = 0; i <= 4096; i++) t[i] = Math.exp(-i * 0.004); return t; })();
  function expNeg(x) { return x >= 16.384 ? 0 : EXP_LUT[(x * 250) | 0]; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  const toLin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const toSrgb = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
  // Kubelka-Munk: mix absorption K and scattering S by concentration, then back to reflectance
  function kmMix(items) { // items: [{col:[r,g,b] sRGB, S, w}]
    const out = [0, 0, 0];
    let tw = 0; for (const it of items) tw += it.w;
    if (tw <= 0) return [0.5, 0.5, 0.5];
    for (let k = 0; k < 3; k++) {
      let K = 0, S = 0;
      for (const it of items) {
        const R = clamp(toLin(it.col[k]), 0.002, 0.998);
        const ks = (1 - R) * (1 - R) / (2 * R);
        K += it.w * ks * it.S; S += it.w * it.S;
      }
      const q = K / Math.max(S, 1e-6);
      out[k] = clamp(toSrgb(1 + q - Math.sqrt(q * q + 2 * q)), 0, 1);
    }
    return out;
  }
  function pigmentKey(c) { return typeof c === 'string' ? c.trim().toLowerCase().replace(/[\s-]+/g, '_') : null; }
  function scatterOf(c) {
    const k = pigmentKey(c);
    if (k === 'white') return 1; if (k === 'black') return 0.45;
    return k && SCATTER[k] != null ? SCATTER[k] : 0.6;
  }

  function hexToRgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = parseInt(h, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  function rgbToHex(c) {
    const f = (v) => ('0' + Math.round(clamp(v, 0, 1) * 255).toString(16)).slice(-2);
    return '#' + f(c[0]) + f(c[1]) + f(c[2]);
  }

  // Pigment-like mixing: blend of linear and absorbance (log) space, so
  // blue + yellow goes green and mixes lose chroma/value like real paint.
  function mixRGB(a, b, t) {
    const out = [0, 0, 0];
    for (let k = 0; k < 3; k++) {
      const la = a[k] + (b[k] - a[k]) * t;
      const sa = -Math.log(Math.max(a[k], 0.004)), sb = -Math.log(Math.max(b[k], 0.004));
      const ga = Math.exp(-(sa + (sb - sa) * t));
      out[k] = la * 0.4 + ga * 0.6;
    }
    return out;
  }
  function mixInto(a, b, t) { // in-place on array a, fast path for bristles
    for (let k = 0; k < 3; k++) {
      const la = a[k] + (b[k] - a[k]) * t;
      const sa = -Math.log(a[k] > 0.004 ? a[k] : 0.004), sb = -Math.log(b[k] > 0.004 ? b[k] : 0.004);
      a[k] = la * 0.4 + Math.exp(-(sa + (sb - sa) * t)) * 0.6;
    }
  }

  // color spec: '#hex' | pigment name | [[pigmentOrHex, parts], ...]
  function parseColor(c) {
    if (c == null) return [0.5, 0.5, 0.5];
    if (Array.isArray(c)) {
      if (typeof c[0] === 'number') return c.slice(0, 3);
      const items = [];
      for (const item of c) {
        const [name, w0] = Array.isArray(item) ? item : [item, 1];
        const w = w0 == null ? 1 : w0;
        if (w <= 0) continue;
        items.push({ col: parseColor(name), S: scatterOf(name), w });
      }
      return items.length ? kmMix(items) : [0.5, 0.5, 0.5];
    }
    if (typeof c === 'string') {
      const key = c.trim().toLowerCase().replace(/[\s-]+/g, '_');
      if (PIGMENTS[key]) return hexToRgb(PIGMENTS[key]);
      if (key === 'white') return hexToRgb(PIGMENTS.titanium_white);
      if (key === 'black') return hexToRgb(PIGMENTS.ivory_black);
      if (/^#?[0-9a-f]{3}([0-9a-f]{3})?$/i.test(c.trim())) return hexToRgb(c.trim());
      throw new Error('Unknown color: ' + c);
    }
    throw new Error('Bad color spec');
  }

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash2(a, b) { let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x632be5ab, 0xc2b2ae35); h ^= h >>> 15; return h | 0; }

  // smooth value noise for the canvas weave
  function makeNoise(seed) {
    const r = mulberry32(seed), P = new Float32Array(512);
    for (let i = 0; i < 512; i++) P[i] = r();
    return function (x, y) {
      const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      const h = (i, j) => P[((i * 73856093) ^ (j * 19349663)) & 511];
      const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
  }

  // ----------------------------------------------------------------- canvas
  const CAP = 110;      // paint volume a fully loaded bristle holds, per unit of its contact area
  const DEPK = 0.38;    // thickness laid down per px of contact by a full bristle
  const STIR = 0.65;     // default stir of palette mixes (1 = perfectly mixed)
  const MARBLE = 2.6;   // log-proportion swing of an unstirred mix (stir 0)
  const RESIDUE = 0.34; // default share of the previous colours at the start of a stroke
  const RES_BINS = 12;  // residue is remembered in this many ribbons across the brush

  class OilPainting {
    constructor(width, height, opts) {
      opts = opts || {};
      // scale: render the same painting on a larger canvas. Stroke coordinates and sizes stay
      // in the painting's own units; the simulation runs at scale x the pixels, so bristles,
      // grooves and canvas weave get finer instead of being upscaled.
      this.scale = opts.scale || 1;
      this.w = Math.round(width * this.scale); this.h = Math.round(height * this.scale);
      const N = this.w * this.h;
      this.R = new Float32Array(N); this.G = new Float32Array(N); this.B = new Float32Array(N);
      this.A = new Float32Array(N);   // total paint thickness
      this.W = new Float32Array(N);   // wet (still pickable) thickness
      this.gH = new Float32Array(N);  // canvas weave height 0..1
      this.T = new Float32Array(N);   // surface relief of the top paint layer: bristle grooves, ridges
      this.Gl = new Float32Array(N);  // gloss of the top paint (0 = matte .. ~1.5 = knife-smooth / glaze)
      this.Tn = new Float32Array(N);  // fine irregular tooth of the surface (0..1), for broken colour
      this.residue = new Map();       // dirty brushes: brush type + size bucket -> colours left in it
      this.UR = new Float32Array(N); this.UG = new Float32Array(N); this.UB = new Float32Array(N);
      this.UA = new Float32Array(N);  // underlayer captured before each stroke/tool, revealed by scraping
      this.toolPaint = { knife: { amt: 0, col: [0.5,0.5,0.5] }, fork: { amt: 0, col: [0.5,0.5,0.5] },
        drip: { amt: 0, col: [0.5,0.5,0.5] }, stencil: { amt: 0, col: [0.5,0.5,0.5] },
        turpentine: { amt: 0, col: [0.5,0.5,0.5] }, mash: { amt: 0, col: [0.5,0.5,0.5] } };
      this.paletteIn = 0;             // paint volume taken from the palette by tools
      this.lastToolStats = null;
      this.dirty = opts.dirty == null ? 1 : opts.dirty;
      this.seed = opts.seed == null ? 7 : opts.seed;
      this.groundColor = parseColor(opts.ground || '#e9e2d3');
      this.light = opts.light || [-0.55, -0.65, 0.78];
      this.impasto = opts.impasto == null ? 1 : opts.impasto;
      this.strokeIndex = 0;
      this._step = opts.step || 0.75;
      this._spacingMul = opts.spacingMul || 1;
      this._rateMul = opts.rateMul == null ? this._spacingMul : opts.rateMul;
      this._capDiv = opts.capDiv == null ? this._spacingMul : opts.capDiv;
      this.log = [];
      this._mn = makeNoise((opts.seed == null ? 7 : opts.seed) + 101);   // marbling / pulse noise
      this._buildGround();
    }

    _buildGround() {
      const { w, h } = this, noise = makeNoise(this.seed + 11), noise2 = makeNoise(this.seed + 23), noise3 = makeNoise(this.seed + 37);
      const tf = 0.32 / this.scale;
      const period = 3.6;
      const g = this.groundColor;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const jx = x + (noise(x * 0.02, y * 0.02) - 0.5) * 2.5;
          const jy = y + (noise(x * 0.02 + 40, y * 0.02) - 0.5) * 2.5;
          const tx = jx / period, ty = jy / period;
          const cx = Math.floor(tx), cy = Math.floor(ty);
          const fx = tx - cx, fy = ty - cy;
          const warp = Math.sin(Math.PI * fx), weft = Math.sin(Math.PI * fy);
          const over = ((cx + cy) & 1) === 0;
          let v = over ? warp * 0.75 + weft * 0.25 : weft * 0.75 + warp * 0.25;
          v = v * (0.75 + 0.5 * noise(x * 0.15, y * 0.9)) ; // slub irregularity
          v += (noise2(x * 0.5, y * 0.5) - 0.5) * 0.25;
          const i = y * w + x;
          this.gH[i] = clamp(v, 0, 1);
          this.Tn[i] = clamp(0.5 + (noise3(x * tf, y * tf) - 0.5) * 1.6 + (noise3(x * tf * 2.7 + 50, y * tf * 2.7) - 0.5) * 0.7, 0, 1);
          this.R[i] = g[0]; this.G[i] = g[1]; this.B[i] = g[2];
          this.UR[i] = g[0]; this.UG[i] = g[1]; this.UB[i] = g[2];
        }
      }
    }

    /** Let everything on the canvas dry: later strokes no longer lift or blend into it. */
    dry() { this.W.fill(0); this.log.push({ dry: 1 }); }

    /** The painter cleans all brushes (and the knife): no residue of earlier colours. */
    wipe() { this.residue.clear(); for (const k in this.toolPaint) this.toolPaint[k].amt = 0; this.log.push({ wipe: 1 }); }

    /**
     * stroke(spec)
     *  points:  [[x,y,pressure?], ...]  path in canvas pixels; pressure 0..1 (default tapered 1)
     *  color:   '#hex' | pigment name | [[pigment, parts], ...]
     *  color2:  optional second color loaded on one side of the brush (double loading)
     *  brush:   'flat' | 'round' | 'filbert' | 'fan' | 'knife' | 'soft'   (default 'flat')
     *  size:    brush width in px (default 20)
     *  load:    0..1.5 how much paint is on the brush (default 1). Low = dry brush.
     *  opacity: 0..1 (default 1). Low = transparent glaze over what is below.
     *  angle:   optional fixed brush orientation in radians (flat/knife calligraphy).
     *           Without it the brush face stays perpendicular to the direction of travel.
     *  thin:    0..1 amount of medium; thinner paint is flatter and spreads further (default 0)
     *  taper:   number | [start, end], 0..1: fraction of the stroke over which paint fades in / out
     *           (feathered ends). Omitted: a gentle default that mostly affects short touches.
     *           0 or false: v4-style blunt ends.
     *  edge:    0..1 softness of the stroke's sides: paint thins towards them and they melt into
     *           wet paint below (default 0 = bristle-crisp sides)
     *  soft:    true with load 0 (or brush:'soft'): a soft dry blender, see _softBlend
     *  v6:
     *  clean:   true = the brush was wiped before this stroke (no residue of earlier colours)
     *  dirty:   0..3 scales the residue for this stroke (default 1; 0 = like clean for this stroke)
     *  stir:    0..1 how well a palette mix was stirred (default 0.6; 1 = uniform, 0.2 = marbled)
     *  scumble: true = drag broken, mostly opaque paint over the peaks of the surface only
     */
    stroke(spec) {
      if (spec && spec.tool) return this.applyTool(spec);
      const ctx = this._setupStroke(spec, null);
      if (!ctx) return;
      if (ctx.soft) { ctx.runSoft(); return; }
      ctx.advance(ctx.path, 0);
      ctx.finish();
    }

    // Set up one stroke: bristles, colours, residue. Returns {path, advance(chunk,kStart), finish}
    // so a stroke can be computed in pieces (streaming) with bristle state retained.
    // stream = {expectedLength} for begin/move/end; null for a one-shot stroke(spec).
    _setupStroke(spec, stream) {
      const s = spec;
      const streaming = !!stream;
      if (!streaming) {
        const rec = { ...s };
        if (rec.points) rec.points = rec.points.map((p) => p.map((v) => Math.round(v * 10) / 10));
        this.log.push(rec);
      }
      const rng = mulberry32(hash2(this.seed, this.strokeIndex++));
      if (!streaming && (!s.points || s.points.length === 0)) return null;

      const brush = s.brush || 'flat';
      const sc = this.scale, sqs = Math.sqrt(sc);
      const sizeU = Math.max(1, s.size || 20);
      const size = sizeU * sc;
      const capS = CAP * sc / this._capDiv;
      const load = clamp(s.load == null ? 1 : s.load, 0, 1.5);
      const opacity = clamp(s.opacity == null ? 1 : s.opacity, 0, 1);
      const thin = clamp(s.thin || 0, 0, 1);
      const isKnife = brush === 'knife';
      const scumble = !!s.scumble && load > 0;
      const stir = s.stir == null ? STIR : clamp(+s.stir || 0, 0, 1);
      const base = parseColor(s.color);
      // palette mixes are never perfectly stirred: keep the components so each bristle can carry
      // a different, wandering proportion (marbled streaks of the separate pigments)
      let comps = null;
      if (Array.isArray(s.color) && typeof s.color[0] !== 'number') {
        comps = s.color.map((it) => (Array.isArray(it) ? it : [it, 1]))
          .filter((it) => (it[1] == null ? 1 : it[1]) > 0)
          .map((it) => ({ col: parseColor(it[0]), S: scatterOf(it[0]), w: it[1] == null ? 1 : it[1] }));
        if (comps.length < 2) comps = null;
      }
      const streak = isKnife ? 0.35 : 1;
      const base2 = s.color2 != null ? parseColor(s.color2) : null;
      // how transparent the paint is (for glazes): opaque, scattering pigments veil, transparent ones stain
      // (named pigments from the table; a hex colour of unknown pigments is treated as mostly opaque,
      // a veil as in v5, with only dark hex colours staining a little)
      const hidingOf = (spec, col) => { const k = pigmentKey(spec); return k && (SCATTER[k] != null || k === 'white' || k === 'black') ? scatterOf(spec) : 1 - 0.5 * clamp(1 - 2.2 * (0.3 * col[0] + 0.59 * col[1] + 0.11 * col[2]), 0, 1); };
      let scat;
      const speed = clamp(s.speed == null ? 140 : +s.speed || 140, 12, 900); // px/s, hand speed
      const speedK = clamp(Math.pow(140 / speed, 0.42), 0.42, 2.1); // fast: less paint per distance; slow: paint pools
      if (s.material && s.material.hiding != null) scat = clamp(+s.material.hiding, 0.02, 1);
      else if (comps) { let ws = 0, ss = 0; s.color.forEach((it) => { const sp = Array.isArray(it) ? it[0] : it, wv = Array.isArray(it) && it[1] != null ? it[1] : 1; if (wv > 0) { ws += wv; ss += wv * hidingOf(sp, parseColor(sp)); } }); scat = ss / ws; }
      else scat = hidingOf(s.color, base);
      const stain = clamp(1.1 - scat * 1.15, 0, 1) * clamp((1 - opacity) * 2.5, 0, 1);

      // ---- path
      let pts = streaming ? [[0, 0, null], [(stream.expectedLength || 300) * sc, 0, null]]
        : s.points.map((p) => [p[0] * sc, p[1] * sc, p.length > 2 && p[2] != null ? p[2] : null]);
      if (pts.length === 1) {
        // a touch of the brush: press in, drag a little on a slight curve, lift off
        const a = (s.angle != null ? s.angle + Math.PI / 2 : rng() * Math.PI) + (rng() - 0.5) * 0.5;
        const L = size * (0.55 + 0.7 * rng()), bend = (rng() - 0.5) * 0.35 * L, p0 = pts[0][2] == null ? 0.9 : pts[0][2];
        const ca = Math.cos(a), sa = Math.sin(a), cx = pts[0][0], cy = pts[0][1];
        const at = (t, b, pr) => [cx + ca * (t - 0.5) * L - sa * b, cy + sa * (t - 0.5) * L + ca * b, pr];
        pts = [at(0, 0, p0 * 0.55), at(0.3, bend * 0.8, p0), at(0.65, bend * 0.9, p0 * 0.85), at(1, bend * 0.4, p0 * 0.3)];
      }
      const path = resample(pts, this._step);
      if (path.length < 2) return null;
      const total = path[path.length - 1].d || 1;
      const autoPressure = pts.every((p) => p[2] == null);
      const endExact = streaming && stream.endFade === 'expected';
      const env = streaming && !endExact ? taperEnvelope([Array.isArray(s.taper) ? s.taper[0] : 0.06, 0], total, size)
        : taperEnvelope(s.taper, total, size);
      if (brush === 'soft' || (s.soft && load === 0)) {
        if (streaming) throw new Error('soft brush streaming uses accumulate fallback in beginStroke');
        return { soft: true, runSoft: () => this._softBlend(s, path, total, size, opacity, rng, autoPressure, env) };
      }
      const edgeSoft = clamp(s.edge || 0, 0, 1);

      // ---- dirty brush: what the previous strokes left in this brush
      const rkey = brush + ':' + Math.round(Math.log2(sizeU) * 2);
      if (s.clean) this.residue.delete(rkey);
      const dirtyK = s.dirty == null ? this.dirty : clamp(+s.dirty || 0, 0, 3);
      const resid = load > 0 && dirtyK > 0 ? this.residue.get(rkey) : null;

      // ---- how far the load goes: bigger brushes hold more, medium makes it go further
      const reach = (70 + 15 * sizeU) * (1 + 0.5 * thin);          // painting px a full load lasts
      const capF = clamp(reach / 420, 0.22, 4) * (isKnife ? 2.5 : 1);   // a knife spreads its lump of paint a long way
      const mn = this._mn;
      // knots along the stroke where each bristle's fresh colour is evaluated (marbling, double load)
      const knotD = Math.max(size * 0.45, 4 * sc);
      const nK = Math.min(48, Math.max(2, Math.ceil(total / knotD) + 1));
      const kStep = total / (nK - 1);
      const amp = MARBLE * Math.pow(1 - stir, 1.3) * (isKnife ? 0.75 : 1);
      const uF = clamp(2 + sizeU / 6, 2, 8);                      // marble cells across the brush
      const dS = Math.max(size * (2.5 + 2 * rng()), 10 * sc);     // ...and their length along it
      const crisp = 1 + 1.8 * (1 - stir);                          // unstirred streaks have sharper borders
      const mo = comps ? comps.map(() => [rng() * 400, rng() * 400]) : null;
      const vo = [rng() * 400, rng() * 400], bo = rng() * 400;
      // per-component Kubelka-Munk terms, so marbled mixes are cheap to evaluate
      let ksS = null;
      if (comps) ksS = comps.map((cp) => { const r = []; for (let k = 0; k < 3; k++) { const R = clamp(toLin(cp.col[k]), 0.002, 0.998); r.push((1 - R) * (1 - R) / (2 * R)); } return r; });
      const noiseUD = (ox, oy, u, d) => { const v = (mn(ox + (u + 0.5) * uF + 1.2 * (mn(oy * 1.3, d / (dS * 1.5)) - 0.5), oy + d / dS) - 0.5) * 2.6 * crisp; return v > 1.2 ? 1.2 : v < -1.2 ? -1.2 : v; };

      // ---- bristles (each one is really a clump of hairs)
      const spacing = (isKnife ? 1.1 : brush === 'fan' ? 3.2 : 1.7) * sqs * this._spacingMul;
      const nb = clamp(Math.round(size / spacing), 3, Math.round((isKnife ? 220 : 110) * sqs));
      const bristles = [];
      const br_side = (u) => (Math.abs(u) > 0.38 && !isKnife ? Math.sign(u) : (isKnife && Math.abs(u) > 0.46 ? Math.sign(u) : 0));
      // smooth random functions across the brush width -> coherent colour ribbons
      const knots = 3 + Math.floor(nb / 7);
      const ribbon = () => { const v = []; for (let k = 0; k <= knots; k++) v.push(rng() * 2 - 1);
        return (u) => { const t = (u + 0.5) * knots, k = Math.min(knots - 1, Math.floor(t)), f = t - k, e = f * f * (3 - 2 * f); return v[k] + (v[k + 1] - v[k]) * e; }; };
      const valNoise = ribbon(), warmNoise = ribbon(), loadNoise = ribbon(), endA = ribbon(), endB = ribbon(), resNoise = ribbon(), glossNoise = ribbon();
      const gKnots = 2 + Math.floor(nb / 4);
      const grooveNoise = (() => { const v = []; for (let k = 0; k <= gKnots; k++) v.push(rng() - 0.5);
        return (u) => { const t = (u + 0.5) * gKnots, k = Math.min(gKnots - 1, Math.floor(t)), f = t - k, e = f * f * (3 - 2 * f); return v[k] + (v[k + 1] - v[k]) * e; }; })();
      const ragged = clamp(total / (size * 2.5), 0.35, 1) * clamp(0.7 + speed / 300, 0.75, 1.8); // short touches land almost whole
      // double loading: the boundary between the two colours wanders and blurs as the hairs shuffle
      const c2wob = 0.07 + 0.06 * rng(), c2grow = size * (3 + 3 * rng());
      // gloss of this paint: oil-rich knife paint and glazes shine, scumbles and dry brush are matte
      const gloss0 = (isKnife ? 1.35 : 0.95) * (scumble ? 0.5 : 1) * (1 + 0.15 * thin) * (opacity < 0.999 ? 1 + 0.35 * (1 - opacity) : 1) * (0.9 + 0.2 * rng());
      const tmpK = [0, 0, 0];
      for (let i = 0; i < nb; i++) {
        let u = (i + 0.5) / nb - 0.5;
        if (!isKnife) u += (rng() - 0.5) * 0.7 / nb;
        let prof = 1;
        if (brush === 'round') prof = Math.cos(u * Math.PI * 0.95) ** 0.8;
        else if (brush === 'filbert') prof = Math.sqrt(Math.max(0, 1 - (2 * u) ** 2)) * 0.6 + 0.4;
        else if (brush === 'fan') prof = 0.5 + 0.5 * rng();
        const r = isKnife ? 1.0 : clamp((size / nb) * (brush === 'fan' ? 0.4 : 1.45), 0.6, 4 * sqs) * (0.9 + 0.2 * rng());
        const area = Math.PI * r * r;
        let lv = isKnife ? 0.97 + 0.06 * rng() : clamp(1 + 0.4 * loadNoise(u) + (rng() - 0.5) * 0.45, 0.3, 1.7);
        if (stain > 0) lv = 1 + (lv - 1) * (1 - 0.6 * stain);   // a glaze is brushed out evenly
        // fresh colour of this bristle at each knot along the stroke
        const fk = new Float32Array(nK * 3);
        const jw = comps ? comps.map(() => (rng() - 0.5) * 0.1 * streak) : null;
        const j0 = valNoise(u) * 0.05 * streak + (rng() - 0.5) * 0.015 * streak, wm = warmNoise(u) * 0.025 * streak;
        const c2j = (rng() - 0.5) * 0.12 + (rng() < 0.12 ? (rng() - 0.5) * 0.5 : 0);
        for (let kn = 0; kn < nK; kn++) {
          const d = kn * kStep;
          let c0, c1, c2;
          if (comps) {
            let Ks0 = 0, Ks1 = 0, Ks2 = 0, Ss = 0;
            for (let c = 0; c < comps.length; c++) {
              const cp = comps[c];
              const wgt = cp.w * Math.exp(amp * streak * noiseUD(mo[c][0], mo[c][1], u, d) + jw[c]) * cp.S;
              Ks0 += wgt * ksS[c][0]; Ks1 += wgt * ksS[c][1]; Ks2 += wgt * ksS[c][2]; Ss += wgt;
            }
            const km = (K) => { const q = K / Math.max(Ss, 1e-6); return clamp(toSrgb(1 + q - Math.sqrt(q * q + 2 * q)), 0, 1); };
            c0 = km(Ks0); c1 = km(Ks1); c2 = km(Ks2);
          } else { c0 = base[0]; c1 = base[1]; c2 = base[2]; }
          // uneven pigment dispersion: value and temperature drift in ribbons that wander along the stroke
          const jd = (mn(vo[0] + (u + 0.5) * uF * 1.5, vo[1] + d / (dS * 0.8)) - 0.5) * 0.06 * streak;
          const j = j0 + jd;
          c0 = clamp(c0 * (1 + j + wm), 0, 1); c1 = clamp(c1 * (1 + j), 0, 1); c2 = clamp(c2 * (1 + j - wm), 0, 1);
          if (base2) {
            const bnd = (mn(bo, d / (size * 2)) - 0.5) * 2 * c2wob;
            const wid = 0.07 + 0.3 * Math.min(1, d / c2grow);
            let t = (u - bnd + c2j * Math.min(1, 0.3 + d / c2grow)) / wid + 0.5;
            t = t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
            tmpK[0] = c0; tmpK[1] = c1; tmpK[2] = c2;
            if (t > 0) { const m = mixRGB(tmpK, base2, t); c0 = m[0]; c1 = m[1]; c2 = m[2]; }
          }
          fk[kn * 3] = c0; fk[kn * 3 + 1] = c1; fk[kn * 3 + 2] = c2;
        }
        const edge = Math.abs(u) > 0.4 && !isKnife;
        // edge softness: paint thins towards the sides (smooth, with a little per-bristle jitter)
        let ef = 1;
        if (edgeSoft > 0) {
          const t = clamp((0.5 - Math.abs(u)) / (0.5 * edgeSoft) + (rng() - 0.5) * 0.15 * edgeSoft, 0, 1);
          ef = t * t * (3 - 2 * t);
        }
        let ts0 = 0, ts1 = 0;
        if (env && !isKnife) { const q = (2 * u) * (2 * u); ts0 = env.lenA * 0.5 * q; ts1 = env.lenB * 0.75 * q; }
        const cap = area * capS * capF;
        // residue of earlier strokes in this part of the brush: some ribbons dirtier than others,
        // a big jump in value means the painter would have wiped the brush, so less of it
        let rc = null, rk0 = 0, rfl = 1;
        if (resid) {
          const bi = Math.min(RES_BINS - 1, Math.max(0, Math.floor((u + 0.5) * RES_BINS)));
          rc = [resid.cols[bi * 3], resid.cols[bi * 3 + 1], resid.cols[bi * 3 + 2]];
          const lr = 0.3 * rc[0] + 0.59 * rc[1] + 0.11 * rc[2], lf = 0.3 * fk[0] + 0.59 * fk[1] + 0.11 * fk[2];
          const dL = Math.abs(lr - lf), dC = Math.max(0, Math.hypot(rc[0] - fk[0], rc[1] - fk[1], rc[2] - fk[2]) - dL);
          const rb = 0.5 + 0.5 * resNoise(u);
          rk0 = RESIDUE * dirtyK * resid.amt * (0.08 + 2.6 * rb * rb * rb) / (1 + 0.8 * dL + 1.6 * dC) * (isKnife ? 0.35 : 1);   // a painter wipes before a big jump in value or hue
          if (rk0 > 0.75) rk0 = 0.75;
          rfl = (size * (0.7 + 1.8 * rng() * rng()) + 4 * sc) / (0.6 + 0.4 * Math.min(load, 1.2));
        }
        let er = isKnife ? clamp((Math.abs(u) - 0.38) / 0.12, 0, 1) : clamp((Math.abs(u) - 0.34) / 0.14, 0, 1); er = er * er * (3 - 2 * er);
        bristles.push({
          u, prof, r, area, ef, ts0, ts1, cap, fk, er,
          L: cap * load * lv * (edge ? 0.75 : 1),   // paint amount held
          ecol: [fk[0], fk[1], fk[2]], ecOk: false, pick: [0, 0, 0], pk: 0, rc, rk0, rfl, lnc: [0, 0, 0],
          gl: gloss0 * (0.85 + 0.3 * (0.5 + 0.5 * glossNoise(u))) * (0.85 + 0.3 * rng()),
          tail: isKnife ? 0.9 + 0.2 * rng() : 0.3 + 1.4 * rng() ** 2,
          nick: isKnife && rng() < 0.03 ? -(0.15 + 0.25 * rng()) : 0,
          gph: rng() * 400, gfl: size * (0.4 + 0.8 * rng()) + 3 * sc, gm: -1, lump: 0,   // groove depth wanders along the stroke
          wobA: isKnife ? 0 : (rng() - 0.5) * (edge ? 1.3 : 0.6) * sc, wobF: 0.01 + rng() * 0.04, wobP: rng() * 6.28,
          gv: 0.4 * grooveNoise(u) + 1.0 * (rng() - 0.5),   // groove depth: a few broad furrows plus fine hair marks
          bowV: 0, bowC: [0, 0, 0], side: br_side(u), lx: 0, ly: 0, touched: false,
          s0: (brush === 'filbert' || brush === 'round' ? (1 - Math.sqrt(Math.max(0, 1 - (2 * u) ** 2))) * Math.min(size * 0.3, total * 0.25) : 0) + (isKnife ? 0 : (0.45 * (0.5 + 0.5 * endA(u)) ** 1.5 + 0.55 * rng() ** 2) * size * 0.35 * ragged),   // ragged start
          s1: (brush === 'filbert' || brush === 'round' ? (1 - Math.sqrt(Math.max(0, 1 - (2 * u) ** 2))) * Math.min(size * 0.3, total * 0.25) : 0) + (isKnife ? 0 : (0.45 * (0.5 + 0.5 * endB(u)) ** 1.5 + 0.55 * rng() ** 2) * size * 0.45 * ragged),   // ragged lift-off
        });
        if (ts0 + ts1 > 0) {
          const bb = bristles[bristles.length - 1];
          bb.s0 += ts0; bb.s1 += ts1;
          const over = bb.s0 + bb.s1 - total * 0.85;
          if (over > 0) { const k = (total * 0.85) / (bb.s0 + bb.s1); bb.s0 *= k; bb.s1 *= k; }
        }
      }

      const rate = DEPK * speedK * this._rateMul * (isKnife ? 1.3 : 1) * (1 - thin * 0.4) * (scumble ? 0.55 : 1);
      const pickRate = clamp(speedK,0.55,1.5) * (isKnife ? 0.3 : 0.035 + thin * 0.03) / sc * (scumble ? 0.3 : 1);
      const W = this.W, A = this.A, R = this.R, G = this.G, B = this.B, gH = this.gH, Gl = this.Gl, Tn = this.Tn;
      const w = this.w, h = this.h;
      const fixedN = s.angle != null ? [Math.cos(s.angle), Math.sin(s.angle)] : null;
      const tmp = [0, 0, 0], cur3 = [0, 0, 0];
      const thick = (1 - thin * 0.65);
      // surface relief this stroke combs into the paint
      const T = this.T;
      const gPeriod = isKnife ? 1e9 : (brush === 'fan' ? 3.2 : clamp(size / 14, 2.4, 6 * sqs) * (0.85 + rng() * 0.35));
      const gFreq = 2 * Math.PI / gPeriod, gPh = rng() * 6.28;
      const gAmp = isKnife ? 0 : (load > 0 ? 0.45 + 0.4 * Math.min(load, 1) : 0.4) * (1 - thin * 0.7);
      // viscous transport: how much wet paint a bristle shoves along, and how fast it lets go
      const plow = scumble ? 0 : (isKnife ? 0.16 : 0.045) * (1 - thin * 0.6) * (load > 0 ? 1 : 0.2) / sc;
      const release = (isKnife ? 0.05 : 0.09) / sc;
      // where the brush lands, paint squeezes out in a buttery blob; where a loaded brush lifts off,
      // the paint left on the hairs pulls up into ragged peaks; loaded strokes have ridged sides
      // (short touches don't build a blob and a lift-off ridge of their own: they'd read as pills)
      const shortK = clamp((total / size - 1.2) / 3, 0.25, 1);
      const body = clamp(load - 0.25, 0, 1) * (1 - 0.7 * thin) * (scumble ? 0 : 1) * (opacity < 0.999 ? opacity : 1);
      const blobAmt = (isKnife ? 0.35 : 0.85) * body * shortK, blobLen = size * (0.15 + 0.1 * rng()) + 1.5 * sc;
      const blobT = (isKnife ? 0.5 : 0.75) * body * shortK;
      const liftAmt = (isKnife ? 0.5 : 0.7) * body * shortK, liftLen = size * 0.3 + 2 * sc, tailT = (isKnife ? 0.9 : 0.8) * body;
      const edgeT = (isKnife ? 1.3 : 0.55) * clamp(load, 0, 1.2) * (1 - 0.6 * thin) * (scumble ? 0 : 1) * (opacity < 0.999 ? opacity : 1);
      // the hand never presses evenly: slow pulses in how much paint comes off
      const pulseAmp = isKnife ? 0.08 : clamp(0.22 * (0.65 + speed / 260), 0.1, 0.42), pulseLen = size * (1.2 + rng()), pO = rng() * 400;
      // the body of the paint is lumpy: slow swells in thickness and relief (knife: chatter ridges across)
      const lumpT = (isKnife ? 0.3 : 0.22) * (0.3 + 0.7 * body), lumpD = size * (isKnife ? 0.1 : 0.5) + 3 * sc, lumpU = isKnife ? 0.6 : uF * 1.3, lO = rng() * 400;
      // glaze: transparent film strength per unit of paint laid
      const glazeK = stain > 0 ? 0.5 * stain * clamp(opacity * 2.2, 0.15, 1) : 0;
      let kLev = 0, kSum = 0, kN = 0;
      const depositBow = (br, x, y, amt) => {
        const xi = Math.floor(x), yi = Math.floor(y);
        const rad = Math.max(1, Math.round(br.r));
        let tw = 0;
        for (let yy = yi - rad; yy <= yi + rad; yy++) for (let xx = xi - rad; xx <= xi + rad; xx++) {
          if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const d = Math.hypot(xx + 0.5 - x, yy + 0.5 - y); if (d <= rad + 0.5) tw += rad + 0.5 - d;
        }
        if (tw <= 0) return;
        for (let yy = yi - rad; yy <= yi + rad; yy++) for (let xx = xi - rad; xx <= xi + rad; xx++) {
          if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const d = Math.hypot(xx + 0.5 - x, yy + 0.5 - y); if (d > rad + 0.5) continue;
          const v = amt * (rad + 0.5 - d) / tw, i = yy * w + xx;
          const wetNow = W[i];
          const cover = v / (v + 0.5 * (wetNow < 0.7 ? wetNow : 0.7) + 0.1 * (1 - expNeg(2 * (A[i] - wetNow))) + 1e-4);
          const cur = cur3; cur[0] = R[i]; cur[1] = G[i]; cur[2] = B[i];
          mixInto(cur, br.bowC, cover);
          R[i] = cur[0]; G[i] = cur[1]; B[i] = cur[2];
          A[i] += v; W[i] = wetNow + v;
          // the shoved paint stands up as a little ridge
          T[i] += (0.35 - T[i]) * (cover < 0.5 ? cover : 0.5);
        }
      };

      if (streaming && !endExact) for (const br of bristles) br.s1 = 0;   // lift-off raggedness needs a known end
      const advance = (chunk, kStart) => {
      for (let kk = 0; kk < chunk.length; kk++) {
        const k = kStart + kk;
        const P = chunk[kk];
        let pr = P.p;
        if (pr == null) pr = 1;
        if (autoPressure && P.p == null) {
          const a = clamp(P.d / Math.min(size * 0.8, total * 0.3), 0, 1);
          const b = streaming && !endExact ? 1 : clamp((total - P.d) / Math.min(size * 1.2, total * 0.35), 0, 1);
          pr *= (0.35 + 0.65 * Math.sqrt(a)) * (0.25 + 0.75 * Math.sqrt(b));
        }
        const ev = env ? env(P.d) : 1;   // feathered ends: less paint, lighter touch
        if (ev < 1) pr *= 0.55 + 0.45 * ev;
        let nx, ny;
        if (fixedN) { nx = fixedN[0]; ny = fixedN[1]; } else { nx = -P.ty; ny = P.tx; }
        let width = size;
        if (brush === 'round') width = size * (0.3 + 0.7 * pr);
        else if (brush === 'filbert') width = size * (0.55 + 0.45 * pr);
        else if (brush === 'fan') width = size * (0.8 + 0.2 * pr);
        else width = size * (0.85 + 0.15 * pr);
        const stepLen = P.step;
        const pulse = 1 + pulseAmp * (mn(pO, P.d / pulseLen) - 0.5) * 2;
        // a knife levels the paint to its plane: it lays more in the hollows than on the bumps
        if (isKnife) { kLev = kN > 0 ? kSum / kN : kLev; kSum = 0; kN = 0; }
        let kf = P.d / kStep; if (kf > nK - 1) kf = nK - 1;
        const k0 = kf | 0, k1 = k0 < nK - 1 ? k0 + 1 : k0, kfr = kf - k0;

        for (let bi = 0; bi < nb; bi++) {
          const br = bristles[bi];
          if (P.d < br.s0 || (!(streaming && !endExact) && P.d > total - br.s1)) continue;
          if (br.L <= 1e-5 && load > 0) continue;
          const off = br.u * width + br.wobA * Math.sin(P.d * br.wobF + br.wobP);
          const bx = P.x + nx * off, by = P.y + ny * off;
          br.lx = bx; br.ly = by; br.touched = true;
          // the bow wave rides along: some of it slips out behind, edge bristles squeeze it sideways
          if (br.bowV > 1e-4) {
            const rel = br.bowV * release * stepLen;
            br.bowV -= rel;
            if (br.side !== 0) {
              const o = br.r + 1.2 * sqs;
              depositBow(br, bx + nx * br.side * o, by + ny * br.side * o, rel * 0.5);
              depositBow(br, bx, by, rel * 0.5);
            } else depositBow(br, bx, by, rel);
          }
          const c = pr * br.prof;
          if (c <= 0.01) continue;
          const dk = ev * br.ef;   // deposit factor at this point of the stroke / across its width
          const lfrac = br.L / br.cap;
          const ff = lfrac < 1 ? lfrac : 1;
          // the colour this bristle lays here: fresh (marbled) paint, plus what it picked up,
          // plus residue of earlier strokes near the start
          // (re-evaluated every few steps: it drifts slowly; pick-ups update it in between)
          const ec = br.ecol;
          if ((k & 3) === 0 || !br.ecOk) {
            const fk = br.fk, o0 = k0 * 3, o1 = k1 * 3;
            ec[0] = fk[o0] + (fk[o1] - fk[o0]) * kfr; ec[1] = fk[o0 + 1] + (fk[o1 + 1] - fk[o0 + 1]) * kfr; ec[2] = fk[o0 + 2] + (fk[o1 + 2] - fk[o0 + 2]) * kfr;
            if (br.pk > 0.001) mixInto(ec, br.pick, br.pk);
            if (br.rk0 > 0.002) { const rk = br.rk0 * Math.exp(-(P.d - br.s0) / br.rfl); if (rk > 0.002) mixInto(ec, br.rc, rk); else br.rk0 = 0; }
            br.ecOk = true;
          }
          if (glazeK > 0) { br.lnc[0] = Math.log(ec[0] > 0.004 ? ec[0] : 0.004); br.lnc[1] = Math.log(ec[1] > 0.004 ? ec[1] : 0.004); br.lnc[2] = Math.log(ec[2] > 0.004 ? ec[2] : 0.004); }
          // load over the stroke: landing blob, pulses, lift-off peaks, ridged sides
          const dd = P.d - br.s0;
          const bl = blobAmt > 0 && dd < blobLen * 4 ? Math.exp(-dd / blobLen) : 0;
          const lzr = total - br.s1 - P.d;
          const lz = streaming && !endExact ? 0 : (liftAmt > 0 && lzr < liftLen ? 1 - lzr / liftLen : 0);
          if ((k & 3) === 0 || br.gm < 0) { br.lump = mn(lO + (br.u + 0.5) * lumpU, P.d / lumpD) - 0.5; br.gm = 0.25 + 1.5 * mn(br.gph, P.d / br.gfl); }
          const lump = br.lump;
          const boost = (1 + blobAmt * bl * (0.5 + 0.5 * ff)) * pulse * (1 + liftAmt * lz * ff) * (1 + 0.35 * lump * body) * (isKnife ? 1 + 0.5 * br.er : 1);
          const tvx = blobT * bl + edgeT * br.er * (0.4 + 0.6 * ff) * pr + tailT * lz * br.tail * ff + br.nick + lumpT * lump * 2;
          const gmod = br.gm;
          const glb = br.gl * (0.55 + 0.45 * ff);
          // dry-brush threshold: low paint + light pressure only touches the high points of the surface
          let thr, ramp;
          if (scumble) { thr = 0.93 - 0.3 * pr - 0.1 * ff; ramp = 0.2; }
          else {
            const lf = lfrac < 1.2 ? lfrac : 1.2;
            thr = 1.15 - (pr * 0.35 + (1.6 * lf - 0.5 * lf * lf) * (ev < 1 ? 0.35 + 0.65 * ev : 1));
            ramp = 0.16 + 0.29 * Math.min(1, lfrac * 1.6);
          }
          if (isKnife) thr = thr - 0.85;   // (contact = 0.85 - thr - surf) a knife low on paint scrapes the peaks bare and fills the hollows
          const iramp = 1 / ramp;
          { const _full = br.L / br.cap; br._fullStep = _full;
            br._gFStep = isKnife ? (_full > 0.25 ? 1 : _full * 4) ** 0.3 * (_full > 1 ? _full ** 0.3 : 1)
              : _full > 0.3 ? Math.pow(_full > 1.5 ? 1.5 : _full, 0.6) : 0.4856 * Math.pow(_full / 0.3, 0.25); }
          const rr = br.r, x0 = Math.floor(bx - rr - 0.5), x1 = Math.ceil(bx + rr + 0.5);
          const y0 = Math.floor(by - rr - 0.5), y1 = Math.ceil(by + rr + 0.5);
          for (let yy = y0; yy <= y1; yy++) {
            if (yy < 0 || yy >= h) continue;
            const dy = yy + 0.5 - by;
            for (let xx = x0; xx <= x1; xx++) {
              if (xx < 0 || xx >= w) continue;
              const dx = xx + 0.5 - bx;
              const dist = Math.sqrt(dx * dx + dy * dy);
              let wt = (rr + 0.5 - dist) / (0.45 * rr + 0.5);
              if (wt <= 0) continue;
              if (wt > 1) wt = 1;
              const i = yy * w + xx;
              if (globalThis.__count) globalThis.__visits++;
              const cw = c * wt * stepLen;
              // --- contact: low paint / light pressure only touches the high points of the surface:
              // the weave where the paint is thin, the relief and tooth of the paint where it is thick
              const a0 = A[i];
              const ea = expNeg(2.2 * a0);
              const surf = gH[i] * ea + (1 - ea) * (0.55 + 0.8 * T[i] + 0.16 * (Tn[i] - 0.5) + 0.4 * (gH[i] - 0.5) * ea);
              let f = (isKnife ? -surf - thr : surf - thr) * iramp + 0.5;
              if (f <= 0) continue;
              if (f > 1) f = 1;
              // --- shove wet paint along (bow wave): it leaves this pixel and travels with the bristle
              let wet = W[i];
              if (wet > 0.01 && plow > 0) {
                let pv = wet * plow * cw * f * (0.4 + 0.6 * pr) * (0.3 + 0.7 * dk);
                if (pv > wet * 0.45) pv = wet * 0.45;
                const bt = pv / (br.bowV + pv + 1e-9);
                br.bowC[0] += (R[i] - br.bowC[0]) * bt; br.bowC[1] += (G[i] - br.bowC[1]) * bt; br.bowC[2] += (B[i] - br.bowC[2]) * bt;
                br.bowV += pv; W[i] = wet - pv; A[i] = A[i] - pv > 0 ? A[i] - pv : 0;
                wet = W[i];
              }
              // --- pick up wet paint from the canvas into the bristle
              if (wet > 0.002) {
                let pk = wet * pickRate * cw * f;
                if (pk > wet * 0.5) pk = wet * 0.5;
                tmp[0] = R[i]; tmp[1] = G[i]; tmp[2] = B[i];
                if (br.L < br.cap * 0.01) {
                  br.pick[0] = tmp[0]; br.pick[1] = tmp[1]; br.pick[2] = tmp[2]; br.pk = 1;
                  ec[0] = tmp[0]; ec[1] = tmp[1]; ec[2] = tmp[2];
                } else {
                  const q = pk / (pk + br.area * (1.5 + 2.5 * (lfrac < 1 ? lfrac : 1)) + 1e-6);
                  const npk = br.pk + (1 - br.pk) * q, qq = q / npk;
                  br.pick[0] += (tmp[0] - br.pick[0]) * qq; br.pick[1] += (tmp[1] - br.pick[1]) * qq; br.pick[2] += (tmp[2] - br.pick[2]) * qq;
                  br.pk = npk;
                  mixInto(ec, tmp, q);
                }
                br.L += pk; W[i] = wet - pk; A[i] = A[i] - pk > 0 ? A[i] - pk : 0;
              }
              const a = A[i];
              const full = br._fullStep;
              // a full brush lays a lot; a nearly dry one still lays opaque paint where it touches
              // (dry brush is broken, not faint); a knife lays an even sheet until it is empty
              const gF = br._gFStep;
              let dep = full > 0 ? gF * rate * cw * f * thick * dk * boost : 0;
              if (isKnife) { kSum += a; kN++; if (kLev > 0) { let lv = 1 + 1.5 * (kLev - a); dep *= lv < 0.2 ? 0.2 : lv > 3 ? 3 : lv; } }
              if (dep > br.L) dep = br.L;
              if (dep <= 1e-6) continue;
              const wetNow = W[i], dryA = a - wetNow;
              // only the top film of wet paint competes with the new stroke; the rest of the
              // mixing happens through what the bristles pick up
              const dC = isKnife ? dep * 3 : dep;   // a knife lays a solid sheet, not a film
              let cover = opacity * dC / (dC + 0.5 * (wetNow < 0.7 ? wetNow : 0.7) + 0.14 * (1 - expNeg(2 * dryA)) + 1e-4);
              if (scumble) cover *= 0.85;
              const cur = cur3; cur[0] = R[i]; cur[1] = G[i]; cur[2] = B[i];
              const _oR = R[i], _oG = G[i], _oB = B[i];
              if (glazeK > 0) {
                // transparent paint: a coloured film that filters what is below, thicker (darker)
                // where it pools in the grooves and the weave; opaque pigment in it still veils
                let pool = 1 - 0.9 * T[i] + 0.6 * (0.5 - gH[i]) * ea; if (pool < 0.5) pool = 0.5; else if (pool > 1.7) pool = 1.7;
                const gk = dep * glazeK * pool;
                cur[0] *= Math.exp(gk * br.lnc[0]); cur[1] *= Math.exp(gk * br.lnc[1]); cur[2] *= Math.exp(gk * br.lnc[2]);
                mixInto(cur, ec, cover * (1 - 0.85 * stain));
              } else mixInto(cur, ec, cover);
              R[i] = cur[0]; G[i] = cur[1]; B[i] = cur[2];
              const add = dep * (opacity < 0.999 ? 0.35 + 0.65 * opacity : 1);
              if (add > 0.15 && a > 0.08) { const uf = Math.min(1, add * 1.6);
                this.UR[i] += (_oR - this.UR[i]) * uf; this.UG[i] += (_oG - this.UG[i]) * uf; this.UB[i] += (_oB - this.UB[i]) * uf; this.UA[i] = a; }
              A[i] = a + add; W[i] = wetNow + add;
              // relief: fine bristle grooves along the stroke, ridges at its edges, blob and lift-off
              const tv = gAmp * 0.55 * br.gv * gmod * (1.4 - 0.5 * Math.min(1, full)) + tvx;
              let tk = cover * 1.6 * opacity * wt * wt * (dk < 1 ? dk : 1); if (tk > 1) tk = 1;
              if (scumble) tk *= 0.3; else if (isKnife) { tk *= 2; if (tk > 1) tk = 1; }
              T[i] += (tv - T[i]) * tk;
              let tg = cover * 1.6 * wt * (dk < 1 ? dk : 1); if (tg > 1) tg = 1;
              Gl[i] += (glb - Gl[i]) * tg;
              br.L -= dep;
            }
          }
        }
      }
      };
      const finish = () => {
      // whatever is still in the bow wave stays on the brush when it lifts

      // ---- the brush keeps some of what it carried and picked up for its next stroke
      const old = this.residue.get(rkey);
      const cols = new Float32Array(RES_BINS * 3), cnt = new Float32Array(RES_BINS);
      const fin = [0, 0, 0];
      for (const br of bristles) {
        const bi = Math.min(RES_BINS - 1, Math.max(0, Math.floor((br.u + 0.5) * RES_BINS)));
        const o = (nK - 1) * 3;
        fin[0] = br.fk[o]; fin[1] = br.fk[o + 1]; fin[2] = br.fk[o + 2];
        if (br.pk > 0.001) mixInto(fin, br.pick, br.pk);
        else if (load === 0) continue;   // a blender hair that touched nothing holds nothing
        if (!(fin[0] >= 0 && fin[1] >= 0 && fin[2] >= 0)) continue;
        cols[bi * 3] += fin[0]; cols[bi * 3 + 1] += fin[1]; cols[bi * 3 + 2] += fin[2]; cnt[bi]++;
      }
      let any = false;
      for (let b = 0; b < RES_BINS; b++) if (cnt[b] > 0) { any = true; cols[b * 3] /= cnt[b]; cols[b * 3 + 1] /= cnt[b]; cols[b * 3 + 2] /= cnt[b]; }
      if (any) {
        for (let b = 0; b < RES_BINS; b++) if (cnt[b] === 0) {   // fill gaps from the nearest filled ribbon
          let nbI = -1;
          for (let dlt = 1; dlt < RES_BINS && nbI < 0; dlt++) { if (b - dlt >= 0 && cnt[b - dlt] > 0) nbI = b - dlt; else if (b + dlt < RES_BINS && cnt[b + dlt] > 0) nbI = b + dlt; }
          cols[b * 3] = cols[nbI * 3]; cols[b * 3 + 1] = cols[nbI * 3 + 1]; cols[b * 3 + 2] = cols[nbI * 3 + 2];
        }
        if (old) for (let k = 0; k < RES_BINS * 3; k++) cols[k] = old.cols[k] * 0.3 + cols[k] * 0.7;
        // a blender carries what it picked up; a thin wash leaves little in the brush
        const amt = load > 0 ? clamp(0.55 + 0.45 * Math.min(load, 1), 0, 1) * (1 - 0.4 * thin) : 0.7;
        this.residue.set(rkey, { cols, amt });
      }
      };
      return { path, advance, finish, bristles, total };
    }

    /**
     * Continuous stroke API for finger drawing: bristle load, picked-up colour,
     * bow wave and residue are retained across moveStroke() calls, so the paint
     * behaves as one stroke while computation is spread over the movement.
     *   beginStroke(spec)  spec as stroke() minus points; expectedLength (px) sizes
     *                      marbling/taper estimates, lookahead (px, default 14) is how
     *                      far behind the finger computation trails for tangent smoothing.
     *   moveStroke(points) append [[x,y,pressure?],...]; computes up to lookahead
     *                      behind the newest point. Returns {computedPx, totalPx, lagPx}.
     *   endStroke(points?) flush the remainder, keep residue for the next stroke,
     *                      and record the whole stroke in .log for replay.
     * Soft blender strokes fall back to accumulating points and applying at endStroke.
     */
    beginStroke(spec) {
      if (this._stream) throw new Error('beginStroke while a stroke is already open');
      const soft = spec.brush === 'soft' || (spec.soft && (spec.load == null ? 1 : spec.load) === 0);
      if (soft) { this._stream = { softAccum: true, spec: { ...spec }, points: [] }; return this._stream; }
      const ctx = this._setupStroke(spec, { expectedLength: spec.expectedLength || Math.max(300, (spec.size || 20) * 10), endFade: spec.endFade });
      this._stream = {
        ctx, spec: { ...spec }, points: [], processedD: -1e-9, kGlobal: 0,
        lookahead: spec.lookahead == null ? 14 : spec.lookahead,
      };
      return this._stream;
    }

    moveStroke(points) {
      const st = this._stream;
      if (!st) throw new Error('moveStroke without beginStroke');
      if (points) for (const p of points) st.points.push(p.slice());
      if (st.softAccum) return { computedPx: 0, totalPx: 0, lagPx: 0 };
      return this._advanceStream(st, false);
    }

    endStroke(points) {
      const st = this._stream;
      if (!st) throw new Error('endStroke without beginStroke');
      if (points) for (const p of points) st.points.push(p.slice());
      this._stream = null;
      if (st.softAccum) { this.stroke({ ...st.spec, points: st.points }); return { totalPx: 0 }; }
      const r = this._advanceStream(st, true);
      st.ctx.finish();
      const rec = { ...st.spec, points: st.points.map((p) => p.map((v) => Math.round(v * 10) / 10)) };
      delete rec.expectedLength; delete rec.lookahead; delete rec.endFade;
      this.log.push(rec);
      return r;
    }

    _advanceStream(st, flush) {
      const sc = this.scale;
      if (st.points.length < 2) return { computedPx: 0, totalPx: 0, lagPx: 0 };
      const pts = st.points.map((p) => [p[0] * sc, p[1] * sc, p.length > 2 && p[2] != null ? p[2] : null]);
      const path = resample(pts, this._step);
      const totalD = path.length ? path[path.length - 1].d : 0;
      const cutoff = flush ? Infinity : totalD - st.lookahead * sc;
      const chunk = [];
      for (const P of path) if (P.d > st.processedD + 1e-9 && P.d <= cutoff) chunk.push(P);
      if (chunk.length) {
        st.ctx.advance(chunk, st.kGlobal);
        st.kGlobal += chunk.length;
        st.processedD = chunk[chunk.length - 1].d;
      }
      return {
        computedPx: chunk.length ? chunk[chunk.length - 1].d / sc : 0,
        totalPx: totalD / sc,
        lagPx: Math.max(0, (totalD - Math.max(st.processedD, 0)) / sc),
        samples: chunk.length,
      };
    }

    /**
     * Soft blender (brush:'soft', or soft:true with load:0): a dry badger / mop brush.
     * It carries no paint. Its hairs gather the wet colour under them, carry it a little way
     * along the stroke and share it across the brush, and lay it back down, so colour is
     * averaged and diffused over the footprint: edges and gradients melt without bristle
     * striations or plowed ridges. It gently flattens relief and only acts on wet paint.
     * opacity = strength (default 1). drag (default 1) scales how far colour is carried.
     */
    _softBlend(s, path, total, size, opacity, rng, autoPressure, env) {
      const sc = this.scale;
      const W = this.W, A = this.A, R = this.R, G = this.G, B = this.B, T = this.T;
      const w = this.w, h = this.h;
      const strength = opacity;
      if (strength <= 0) return;
      const drag = clamp(s.drag == null ? 1 : s.drag, 0, 4);
      const fixedN = s.angle != null ? [Math.cos(s.angle), Math.sin(s.angle)] : null;
      const halfW0 = size * 0.5;
      const halfL = clamp(size * 0.1, 1.2 * sc, 5 * sc);       // contact length along the stroke
      const nC = clamp(Math.round(size / (1.6 * Math.sqrt(sc))), 4, 160);
      const cR = new Float32Array(nC), cG = new Float32Array(nC), cB = new Float32Array(nC), cA = new Float32Array(nC), has = new Float32Array(nC);
      const sR = new Float32Array(nC), sG = new Float32Array(nC), sB = new Float32Array(nC), sA = new Float32Array(nC), sW = new Float32Array(nC);
      const tR = new Float32Array(nC), tG = new Float32Array(nC), tB = new Float32Array(nC), tA = new Float32Array(nC);
      // hair density varies gently across the mop: a faint, soft texture rather than an airbrush
      const knots = 3 + Math.floor(nC / 10), kv = [];
      for (let k = 0; k <= knots; k++) kv.push(rng());
      const dens = new Float32Array(nC);
      for (let j = 0; j < nC; j++) {
        const t = (j + 0.5) / nC * knots, k = Math.min(knots - 1, Math.floor(t)), f = t - k, e = f * f * (3 - 2 * f);
        dens[j] = 0.75 + 0.25 * (kv[k] + (kv[k + 1] - kv[k]) * e) + (rng() - 0.5) * 0.22;
      }
      const carryLen = Math.max(2.5 * sc, size * 0.45 * drag);
      const cur = [0, 0, 0], tgt = [0, 0, 0];
      const maxK = 1.3;
      // the touch is never perfectly even along the stroke either
      const f1 = 6.28 / (size * (1.5 + rng())), f2 = 6.28 / (size * (0.6 + 0.5 * rng())), ph1 = rng() * 6.28, ph2 = rng() * 6.28;
      for (let k = 0; k < path.length; k++) {
        const P = path[k];
        let pr = P.p == null ? 1 : P.p;
        if (autoPressure) {
          const a = clamp(P.d / Math.min(size * 0.6, total * 0.3), 0, 1);
          const b = clamp((total - P.d) / Math.min(size * 0.8, total * 0.35), 0, 1);
          pr *= (0.3 + 0.7 * Math.sqrt(a)) * (0.3 + 0.7 * Math.sqrt(b));
        }
        if (env) pr *= env(P.d);
        if (pr <= 0.005) continue;
        const tx = P.tx, ty = P.ty;
        let nx, ny;
        if (fixedN) { nx = fixedN[0]; ny = fixedN[1]; } else { nx = -ty; ny = tx; }
        const halfW = halfW0 * (0.75 + 0.25 * pr);
        const stepLen = P.step;
        // bounding box of the oriented footprint
        const ex = Math.abs(nx) * halfW + Math.abs(tx) * halfL, ey = Math.abs(ny) * halfW + Math.abs(ty) * halfL;
        const x0 = Math.max(0, Math.floor(P.x - ex)), x1 = Math.min(w - 1, Math.ceil(P.x + ex));
        const y0 = Math.max(0, Math.floor(P.y - ey)), y1 = Math.min(h - 1, Math.ceil(P.y + ey));
        if (x0 > x1 || y0 > y1) continue;
        const cs = nC / (2 * halfW);
        // 1. gather the wet colour under each part of the brush
        sR.fill(0); sG.fill(0); sB.fill(0); sA.fill(0); sW.fill(0);
        for (let yy = y0; yy <= y1; yy++) {
          const dy = yy + 0.5 - P.y;
          for (let xx = x0; xx <= x1; xx++) {
            const dx = xx + 0.5 - P.x;
            const al = dx * tx + dy * ty; if (al > halfL || al < -halfL) continue;
            const u = dx * nx + dy * ny; if (u >= halfW || u <= -halfW) continue;
            const i = yy * w + xx, wet = W[i];
            if (wet <= 0.003) continue;
            const g = wet / (wet + 0.06);
            let j = ((u + halfW) * cs) | 0; if (j >= nC) j = nC - 1;
            sR[j] += R[i] * g; sG[j] += G[i] * g; sB[j] += B[i] * g; sA[j] += A[i] * g; sW[j] += g;
          }
        }
        // 2. the hairs take up some of it (colour memory carried along the stroke)
        const pk = 1 - Math.exp(-stepLen / carryLen);
        for (let j = 0; j < nC; j++) {
          if (sW[j] <= 0.05) continue;
          const iw = 1 / sW[j], r = sR[j] * iw, g = sG[j] * iw, b = sB[j] * iw, a = sA[j] * iw;
          if (has[j] < 0.5) { cR[j] = r; cG[j] = g; cB[j] = b; cA[j] = a; has[j] = 1; }
          else {
            const q = pk * (0.5 + 0.5 * Math.min(1, sW[j] / (2 * halfL)));
            cR[j] += (r - cR[j]) * q; cG[j] += (g - cG[j]) * q; cB[j] += (b - cB[j]) * q; cA[j] += (a - cA[j]) * q;
          }
        }
        // 3. ...and share it across the brush (soft hairs splay and mingle)
        const spread = 0.28 * nC, alpha = pk * spread * spread;   // steady-state spread ~ a quarter of the brush
        const iters = Math.ceil(alpha / 0.22), al1 = alpha / Math.max(1, iters);
        if (iters > 12) {
          // big brushes: the explicit diffusion below would need too many steps (and is unstable
          // if capped), so do the same spread as three masked box blurs of matching variance
          const sigma = Math.min(nC, Math.sqrt(2 * alpha));
          const rad = Math.max(1, Math.round((Math.sqrt(4 * sigma * sigma + 1) - 1) / 2));
          for (let pass = 0; pass < 3; pass++) {
            tR.set(cR); tG.set(cG); tB.set(cB); tA.set(cA);
            let sr = 0, sg = 0, sb = 0, sa = 0, sn = 0;
            for (let j = -rad; j <= rad; j++) if (j >= 0 && j < nC && has[j] > 0.5) { sr += tR[j]; sg += tG[j]; sb += tB[j]; sa += tA[j]; sn++; }
            for (let j = 0; j < nC; j++) {
              if (has[j] > 0.5 && sn > 0) { cR[j] = sr / sn; cG[j] = sg / sn; cB[j] = sb / sn; cA[j] = sa / sn; }
              const jo = j - rad, ji = j + rad + 1;
              if (jo >= 0 && has[jo] > 0.5) { sr -= tR[jo]; sg -= tG[jo]; sb -= tB[jo]; sa -= tA[jo]; sn--; }
              if (ji < nC && has[ji] > 0.5) { sr += tR[ji]; sg += tG[ji]; sb += tB[ji]; sa += tA[ji]; sn++; }
            }
          }
        } else for (let it = 0; it < iters; it++) {
          tR.set(cR); tG.set(cG); tB.set(cB); tA.set(cA);
          for (let j = 0; j < nC; j++) {
            if (has[j] < 0.5) continue;
            let lr = 0, lg = 0, lb = 0, la = 0, n = 0;
            if (j > 0 && has[j - 1] > 0.5) { lr += tR[j - 1]; lg += tG[j - 1]; lb += tB[j - 1]; la += tA[j - 1]; n++; }
            if (j < nC - 1 && has[j + 1] > 0.5) { lr += tR[j + 1]; lg += tG[j + 1]; lb += tB[j + 1]; la += tA[j + 1]; n++; }
            if (!n) continue;
            cR[j] += al1 * (lr - n * tR[j]); cG[j] += al1 * (lg - n * tG[j]); cB[j] += al1 * (lb - n * tB[j]); cA[j] += al1 * (la - n * tA[j]);
          }
        }
        // 4. lay the averaged colour back down, softly, where the paint is wet
        const lfo = 0.84 + 0.16 * Math.sin(P.d * f1 + ph1) * Math.sin(P.d * f2 + ph2);
        const kStep = strength * maxK * pr * lfo * Math.min(1, stepLen / (2 * halfL));
        const edgeW = halfW * 0.55;
        for (let yy = y0; yy <= y1; yy++) {
          const dy = yy + 0.5 - P.y;
          for (let xx = x0; xx <= x1; xx++) {
            const dx = xx + 0.5 - P.x;
            const al = dx * tx + dy * ty; if (al > halfL || al < -halfL) continue;
            const u = dx * nx + dy * ny; if (u >= halfW || u <= -halfW) continue;
            const i = yy * w + xx, wet = W[i];
            if (wet <= 0.003) continue;
            // continuous position across the brush, linear between hair groups
            let fj = (u + halfW) * cs - 0.5; if (fj < 0) fj = 0; if (fj > nC - 1) fj = nC - 1;
            const j0 = fj | 0, j1 = j0 < nC - 1 ? j0 + 1 : j0, fr = fj - j0;
            const h0 = has[j0] > 0.5, h1 = has[j1] > 0.5;
            if (!h0 && !h1) continue;
            const wa = h0 ? (h1 ? 1 - fr : 1) : 0, wb = 1 - wa;
            tgt[0] = cR[j0] * wa + cR[j1] * wb; tgt[1] = cG[j0] * wa + cG[j1] * wb; tgt[2] = cB[j0] * wa + cB[j1] * wb;
            const ta = cA[j0] * wa + cA[j1] * wb;
            let e = (halfW - Math.abs(u)) / edgeW; if (e > 1) e = 1; e = e * e * (3 - 2 * e);
            const lk = 1 - Math.abs(al) / (halfL * 1.6);
            let kk = kStep * e * lk * (dens[j0] * wa + dens[j1] * wb) * (wet / (wet + 0.08));
            if (kk <= 1e-4) continue;
            if (kk > 0.9) kk = 0.9;
            cur[0] = R[i]; cur[1] = G[i]; cur[2] = B[i];
            mixInto(cur, tgt, kk);
            R[i] = cur[0]; G[i] = cur[1]; B[i] = cur[2];
            // relief: soften the bristle grooves, ease the thickness towards its local level
            T[i] -= T[i] * kk * 0.45;
            let dA = (ta - A[i]) * kk * 0.3;
            if (dA < -wet * 0.5) dA = -wet * 0.5;
            A[i] += dA; W[i] = wet + dA;
          }
        }
      }
    }

    // ------------------------------------------------- special techniques
    // Knife / drip / fork / stencil / turpentine flick. Paint volume is
    // thickness x pixels (sum of A). Every technique accounts for it:
    // palette paint enters through _loadTool (counted in paletteIn), paint
    // removed from the canvas is held on the tool (toolPaint) or redeposited,
    // so canvas + held - paletteIn is conserved up to float error.
    totalPaint() { let s = 0; for (let i = 0; i < this.A.length; i++) s += this.A[i]; return s; }
    wetPaint() { let s = 0; for (let i = 0; i < this.W.length; i++) s += this.W[i]; return s; }
    heldPaint() { let s = 0; for (const k in this.toolPaint) s += this.toolPaint[k].amt; return s; }

    _captureUnder() {
      this.UR.set(this.R); this.UG.set(this.G); this.UB.set(this.B); this.UA.set(this.A);
    }
    _hold(tool, amt, col) {
      if (amt <= 0) return;
      const t = this.toolPaint[tool] || (this.toolPaint[tool] = { amt: 0, col: [0.5, 0.5, 0.5] });
      const f = amt / (t.amt + amt);
      for (let k = 0; k < 3; k++) t.col[k] += (col[k] - t.col[k]) * f;
      t.amt += amt;
    }
    _loadTool(tool, amt, colorSpec) {
      if (!amt || amt <= 0) return 0;
      const col = parseColor(colorSpec);
      this._hold(tool, amt, col);
      this.paletteIn += amt;
      return amt;
    }
    // deposit amt thickness of col at pixel i; coverK scales hiding
    _depositPx(i, amt, col, gloss, relief, coverK) {
      if (amt <= 0) return 0;
      const cover = 1 - Math.exp(-amt * (coverK == null ? 2.2 : coverK));
      if (amt > 0.18 && this.A[i] > 0.08) { const uf = Math.min(1, amt * 1.4);
        this.UR[i] += (this.R[i] - this.UR[i]) * uf; this.UG[i] += (this.G[i] - this.UG[i]) * uf; this.UB[i] += (this.B[i] - this.UB[i]) * uf; this.UA[i] = this.A[i]; }
      const cur = [this.R[i], this.G[i], this.B[i]];
      mixInto(cur, col, cover);
      this.R[i] = cur[0]; this.G[i] = cur[1]; this.B[i] = cur[2];
      this.A[i] += amt; this.W[i] += amt;
      const tk = Math.min(1, cover * 1.7);
      if (gloss != null) this.Gl[i] += (gloss - this.Gl[i]) * tk;
      if (relief != null) this.T[i] += (relief - this.T[i]) * tk;
      return amt;
    }
    // remove amt thickness at pixel i, revealing the captured underlayer.
    // wetOnly caps removal at the wet film (dry paint resists the knife).
    _removePx(i, amt, wetOnly) {
      const a = this.A[i];
      if (a <= 0 || amt <= 0) return 0;
      let cap = a;
      if (wetOnly) cap = Math.min(a, this.W[i] * 0.97 + a * 0.04);
      const rm = Math.min(amt, cap);
      if (rm <= 0) return 0;
      const f = clamp(rm / a * 1.25, 0, 1);
      const cur = [this.R[i], this.G[i], this.B[i]];
      mixInto(cur, [this.UR[i], this.UG[i], this.UB[i]], f);
      this.R[i] = cur[0]; this.G[i] = cur[1]; this.B[i] = cur[2];
      const wetFrac = a > 0 ? this.W[i] / a : 0;
      this.A[i] = a - rm;
      this.W[i] = Math.max(0, this.W[i] - rm * Math.max(wetFrac, wetOnly ? 1 : wetFrac));
      this.T[i] += (-0.25 - this.T[i]) * Math.min(1, f);
      return rm;
    }
    // rasterise a thick segment into cells {i, u (signed dist to centreline), t}
    _segmentCells(x0, y0, x1, y1, halfW) {
      const cells = new Map();
      const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
      const tx = dx / len, ty = dy / len, nx = -ty, ny = tx;
      const steps = Math.max(1, Math.ceil(len));
      for (let s = 0; s <= steps; s++) {
        const cx = x0 + dx * s / steps, cy = y0 + dy * s / steps;
        const rad = Math.ceil(halfW + 1);
        for (let yy = Math.floor(cy - rad); yy <= cy + rad; yy++) {
          if (yy < 0 || yy >= this.h) continue;
          for (let xx = Math.floor(cx - rad); xx <= cx + rad; xx++) {
            if (xx < 0 || xx >= this.w) continue;
            const px = xx + 0.5 - cx, py = yy + 0.5 - cy;
            const u = px * nx + py * ny, along = px * tx + py * ty;
            if (Math.abs(u) > halfW + 0.5 || Math.abs(along) > 1.2) continue;
            const i = yy * this.w + xx;
            const prev = cells.get(i);
            if (!prev || Math.abs(u) < Math.abs(prev.u)) cells.set(i, { i, u, t: s / steps });
          }
        }
      }
      return [...cells.values()];
    }
    _pathSegments(points) {
      const segs = [];
      for (let k = 0; k + 1 < points.length; k++) segs.push([points[k], points[k + 1]]);
      if (!segs.length && points.length) segs.push([points[0], points[0]]);
      return segs;
    }

    applyTool(spec) {
      const s = { ...spec };
      this.log.push(s);
      const rng = mulberry32(hash2(this.seed, this.strokeIndex++));
      let stats;
      if (s.tool === 'knife') stats = this._knife(s, rng);
      else if (s.tool === 'fork') stats = this._fork(s, rng);
      else if (s.tool === 'drip') stats = this._drip(s, rng);
      else if (s.tool === 'stencil') stats = this._stencil(s, rng);
      else if (s.tool === 'turpentine') stats = this._turpentine(s, rng);
      else if (s.tool === 'mash') stats = this._mash(s, rng);
      else throw new Error('unknown tool ' + s.tool);
      this.lastToolStats = stats;
      return stats;
    }

    // Palette knife. mode lay: flat plane, sharp lip, ridge squeezed out at
    // the sides and the trailing edge. mode scrape: shaves the wet film down
    // toward a plane; removed paint stays on the knife and can be laid next.
    // mode edge: the knife edge draws a narrow raised line.
    _knife(s, rng) {
      const mode = s.mode || 'lay';
      const width = s.width || (mode === 'edge' ? 5 : 26);
      const pressure = s.pressure == null ? 0.7 : clamp(s.pressure, 0, 1);
      if (s.load) this._loadTool('knife', s.load, s.color);
      const held = this.toolPaint.knife;
      let deposited = 0, removed = 0;
      const pts = s.points && s.points.length ? s.points : [[s.at[0], s.at[1]], [s.at[0] + 30, s.at[1]]];
      for (const [p0, p1] of this._pathSegments(pts)) {
        const cells = this._segmentCells(p0[0], p0[1], p1[0], p1[1], width / 2 + 2);
        if (mode === 'scrape') {
          const depth = (s.depth == null ? 1.6 : s.depth) * (0.45 + 0.85 * pressure);
          // plane: the knife rides on the high spots, so peaks come off first
          let mean = 0, n = 0;
          for (const c of cells) if (Math.abs(c.u) <= width / 2) { mean += this.A[c.i]; n++; }
          mean = n ? mean / n : 0;
          const plane = Math.max(0.05, mean - depth * 0.30);
          for (const c of cells) {
            const au = Math.abs(c.u);
            if (au > width / 2) continue;
            const edgeF = au > width / 2 - 1.6 ? 0.55 : 1;   // lip leaves a step
            const want = Math.max(0, this.A[c.i] - plane) * (0.38 + 0.38 * pressure) * edgeF
              + depth * 0.05 * edgeF;
            const colBefore = [this.R[c.i], this.G[c.i], this.B[c.i]];
            const rm = this._removePx(c.i, want, true);
            if (rm > 0) { removed += rm; this._hold('knife', rm, colBefore); this.Gl[c.i] *= 0.75; }
          }
        } else {
          // lay / edge: desired thickness profile, scaled by paint on the knife
          const thick = (s.thickness == null ? (mode === 'edge' ? 1.15 : 0.85) : s.thickness) * (0.6 + 0.6 * pressure);
          const plan = [];
          let desired = 0;
          for (const c of cells) {
            const wob = 0.86 + 0.26 * this._mn(c.t * 7 + width, mode === 'edge' ? 3 : 9);
            const endF = Math.min(1, Math.min(c.t, 1 - c.t) * 9 + 0.25);
            const au = Math.abs(c.u), hw = width / 2 * wob * (0.55 + 0.45 * endF);
            let prof;
            if (mode === 'edge') prof = Math.exp(-(au * au) / (2 * (hw * 0.55) ** 2));
            else if (au <= hw - 1.4) prof = 1;                                  // flat plane
            else if (au <= hw + 0.6) prof = 0.35 + 1.5 * Math.exp(-((au - hw) ** 2) / 1.1); // squeezed ridge
            else prof = 0;
            if (prof <= 0.01) continue;
            // chatter: faint cross ridges as the blade judders
            const chatter = mode === 'edge' ? 1 : 1 + 0.10 * Math.sin(c.t * 90 + rng() * 0.6) * pressure;
            const amt = thick * prof * chatter * (0.92 + 0.16 * this.Tn[c.i]);
            plan.push({ i: c.i, amt, ridge: au > hw - 1.4 });
            desired += amt;
          }
          const scale = desired > 0 ? Math.min(1, held.amt / desired) : 0;
          const col = held.col.slice();
          let segDep = 0;
          for (const pl of plan) {
            const amt = pl.amt * scale;
            const shade = 0.94 + 0.12 * this._mn(pl.i % this.w * 0.045, (pl.i / this.w | 0) * 0.045);
            segDep += this._depositPx(pl.i, amt, [col[0]*shade, col[1]*shade, col[2]*shade], 1.25, pl.ridge ? 0.75 : 0.02, 3.2);
          }
          deposited += segDep;
          held.amt = Math.max(0, held.amt - segDep);
        }
      }
      return { tool: 'knife', mode, deposited, removed, held: held.amt };
    }

    // Fork dragged through wet paint: tines plough parallel grooves, the
    // displaced paint stands up in ridges between them, underlayer shows at
    // the groove bottoms. Wider spacing and deeper than a comb; a toothpick
    // would be a single narrow line. Most paint stays on the canvas.
    _fork(s, rng) {
      const tines = s.tines || 4;
      const spacing = s.spacing || 9;
      const pressure = s.pressure == null ? 0.7 : clamp(s.pressure, 0, 1);
      const depth = (s.depth == null ? 1.5 : s.depth) * (0.4 + 0.9 * pressure);
      const halfW = spacing * (tines - 1) / 2 + spacing * 0.62;
      let removed = 0, redeposited = 0;
      const pts = s.points;
      for (const [p0, p1] of this._pathSegments(pts)) {
        const cells = this._segmentCells(p0[0], p0[1], p1[0], p1[1], halfW + 1);
        const groove = [], ridge = [];
        for (const c of cells) {
          // distance to nearest tine centreline
          let dMin = 1e9;
          for (let tI = 0; tI < tines; tI++) {
            const off = (tI - (tines - 1) / 2) * spacing;
            dMin = Math.min(dMin, Math.abs(c.u - off));
          }
          const wob = 0.85 + 0.3 * this._mn(c.i % this.w * 0.05, (c.i / this.w | 0) * 0.05);
          const g = Math.exp(-(dMin * dMin) / (2 * 1.55 * 1.55)) * wob;
          if (g > 0.06) groove.push({ i: c.i, g });
          const r = Math.exp(-((dMin - spacing / 2) ** 2) / (2 * 1.9 * 1.9));
          if (r > 0.06 && dMin > 2.2) ridge.push({ i: c.i, r });
        }
        let pool = 0; const poolCol = [0, 0, 0];
        for (const gv of groove) {
          const colBefore = [this.R[gv.i], this.G[gv.i], this.B[gv.i]];
          const rm = this._removePx(gv.i, Math.min(depth * gv.g, this.A[gv.i] * 0.62), true);
          if (rm > 0) {
            pool += rm; removed += rm;
            for (let k = 0; k < 3; k++) poolCol[k] += colBefore[k] * rm;
            this.T[gv.i] = -0.4;
          }
        }
        if (pool > 0) {
          for (let k = 0; k < 3; k++) poolCol[k] /= pool;
          let rSum = 0; for (const rd of ridge) rSum += rd.r;
          const toRidges = pool * 0.82;
          if (rSum > 0) for (const rd of ridge) {
            redeposited += this._depositPx(rd.i, toRidges * rd.r / rSum, poolCol, 0.95, 0.8, 2.6);
          }
          this._hold('fork', pool - toRidges, poolCol);   // tines carry the rest
        }
      }
      return { tool: 'fork', removed, redeposited, held: this.toolPaint.fork.amt };
    }

    // Drip / pour: a bead of thinned paint runs under gravity (tilt rotates
    // and strengthens it), steering into hollows, thinning to a string as the
    // volume runs out, pooling in a bead where it stops. Yield stress from
    // viscosity decides how far it gets; a local levelling pass then lets
    // the wet rivulet settle without erasing it.
    _drip(s, rng) {
      const viscosity = s.viscosity == null ? 0.45 : clamp(s.viscosity, 0, 1);
      const tilt = (s.tilt || 0) * Math.PI / 180;
      const amount = s.amount || 240;
      this._loadTool('drip', amount, s.color);
      const held = this.toolPaint.drip;
      const col = held.col.slice();
      let x = s.at[0], y = s.at[1];
      let dir = Math.PI / 2 + tilt;               // gravity direction
      const grav = 0.55 + 0.45 * Math.cos(tilt);
      let remaining = held.amt, deposited = 0, length = 0;
      const thick = 0.34 + 0.55 * viscosity;
      const startW = clamp(2 + Math.sqrt(amount) * 0.16 * (1.25 - viscosity), 2.4, 9);
      const beadShare = 0.16 + 0.14 * viscosity;
      let guard = 0;
      while (remaining > amount * beadShare && guard++ < 900) {
        const frac = remaining / amount;
        const wdt = Math.max(1.1, startW * (0.35 + 0.65 * frac));
        // steer: gravity pulls dir back, surface hollows attract, meander
        const lx = x + Math.cos(dir + Math.PI / 2) * 4, ly = y + Math.sin(dir + Math.PI / 2) * 4;
        const rx = x - Math.cos(dir + Math.PI / 2) * 4, ry = y - Math.sin(dir + Math.PI / 2) * 4;
        const aL = this.A[clamp(Math.round(ly), 0, this.h - 1) * this.w + clamp(Math.round(lx), 0, this.w - 1)];
        const aR = this.A[clamp(Math.round(ry), 0, this.h - 1) * this.w + clamp(Math.round(rx), 0, this.w - 1)];
        dir += clamp((aR - aL) * 0.18, -0.07, 0.07) + (rng() - 0.5) * 0.07 * (1.2 - viscosity);
        dir += ((Math.PI / 2 + tilt) - dir) * 0.30 * grav;
        dir = clamp(dir, Math.PI / 2 + tilt - 0.55, Math.PI / 2 + tilt + 0.55);
        const step = 2;
        x += Math.cos(dir) * step; y += Math.sin(dir) * step; length += step;
        if (x < 2 || y < 2 || x > this.w - 3 || y > this.h - 3) break;
        // deposit a rivulet cross-section: domed centre, thin edges
        const want = wdt * step * thick * (0.75 + 0.5 * frac);
        const use = Math.min(want, remaining - amount * beadShare * 0.5);
        if (use <= 0) break;
        const rad = Math.ceil(wdt / 2 + 1);
        let wSum = 0; const cells = [];
        for (let yy = Math.floor(y - rad); yy <= y + rad; yy++) for (let xx = Math.floor(x - rad); xx <= x + rad; xx++) {
          if (xx < 0 || yy < 0 || xx >= this.w || yy >= this.h) continue;
          const d = Math.hypot(xx + 0.5 - x, yy + 0.5 - y);
          const wgt = Math.max(0, 1 - (d / (wdt / 2 + 0.6)) ** 2);
          if (wgt > 0.02) { cells.push({ i: yy * this.w + xx, wgt }); wSum += wgt; }
        }
        for (const c of cells) deposited += this._depositPx(c.i, use * c.wgt / wSum, col, 1.35, 0.42, 2.8);
        remaining -= use;
        // yield stress: thick, viscous paint stops sooner
        if (rng() < viscosity * viscosity * 0.012 * (1.6 - frac)) break;
      }
      // terminal bead: what is left pools where it stopped
      const bead = Math.min(remaining, amount * (beadShare + 0.1));
      if (bead > 0) {
        const br = clamp(2.2 + Math.sqrt(bead) * 0.34, 2.6, 10);
        let wSum = 0; const cells = [];
        for (let yy = Math.floor(y - br - 1); yy <= y + br + 1; yy++) for (let xx = Math.floor(x - br - 1); xx <= x + br + 1; xx++) {
          if (xx < 0 || yy < 0 || xx >= this.w || yy >= this.h) continue;
          const d = Math.hypot(xx + 0.5 - x, yy + 0.5 - y);
          const wgt = Math.max(0, 1 - (d / br) ** 2) ** 0.7;
          if (wgt > 0.02) { cells.push({ i: yy * this.w + xx, wgt }); wSum += wgt; }
        }
        for (const c of cells) deposited += this._depositPx(c.i, bead * c.wgt / wSum, col, 1.45, 0.65, 3.0);
        remaining -= bead;
      }
      held.amt = Math.max(0, remaining);
      this._levelWet(s.at[0], s.at[1], x, y, viscosity, tilt);
      return { tool: 'drip', deposited, length: Math.round(length), held: held.amt, end: [Math.round(x), Math.round(y)] };
    }
    // local levelling of wet paint along a drip path: volume moves from high
    // to low only where the slope beats the yield stress, so ridges survive.
    _levelWet(x0, y0, x1, y1, viscosity, tilt) {
      const pad = 16;
      const bx0 = clamp(Math.floor(Math.min(x0, x1) - pad), 1, this.w - 2);
      const bx1 = clamp(Math.ceil(Math.max(x0, x1) + pad), 1, this.w - 2);
      const by0 = clamp(Math.floor(Math.min(y0, y1) - pad), 1, this.h - 2);
      const by1 = clamp(Math.ceil(Math.max(y0, y1) + pad), 1, this.h - 2);
      const yieldT = 0.10 + 0.38 * viscosity;
      const gx = Math.sin(tilt || 0) * 0.35, gy = 0.35 * Math.cos(tilt || 0);
      for (let pass = 0; pass < 7; pass++) {
        for (let yy = by0; yy <= by1; yy++) for (let xx = bx0; xx <= bx1; xx++) {
          const i = yy * this.w + xx;
          if (this.W[i] < 0.25) continue;
          // downhill neighbour (gravity-biased)
          const cand = [[xx, yy + 1, gy], [xx + 1, yy, gx], [xx - 1, yy, -gx], [xx, yy - 1, -gy]];
          for (const [cx, cy, bias] of cand) {
            const j = cy * this.w + cx;
            const slope = (this.A[i] - this.A[j]) + bias;
            if (slope <= yieldT) continue;
            const move = Math.min(this.W[i] * 0.16, (slope - yieldT) * 0.22);
            if (move <= 0.002) continue;
            const col = [this.R[i], this.G[i], this.B[i]];
            const rm = this._removePx(i, move, true);
            if (rm > 0) this._depositPx(j, rm, col, this.Gl[i], this.T[i] * 0.8, 2.4);
          }
        }
      }
    }

    // Stencil: paint dabbed through a cut shape. Speckled sponge deposit,
    // paint piles against the stencil edge, a little creeps underneath
    // (bleed, irregular), the step at the edge catches raking light.
    // The load depletes across stamps until refilled, so repeats fade.
    _stencilSdf(shape, x, y) {
      // x,y normalised by size; returns signed distance in same units
      if (shape === 'diamond') return (Math.abs(x) + Math.abs(y) - 0.78) * 0.72;
      if (shape === 'leaf') {
        const taper = 1 - 0.55 * Math.max(0, y);
        return Math.hypot(x / (0.52 * taper), y / 0.95) - 1;
      }
      if (shape === 'star') {
        const r = Math.hypot(x, y), a = Math.atan2(y, x);
        const rr = 0.62 + 0.34 * Math.cos(a * 5);
        return r - rr;
      }
      if (shape === 'arch') {
        const dx = Math.abs(x) - 0.55, dy = y - 0.1;
        const rect = Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0);
        const dome = Math.hypot(x, y + 0.35) - 0.55;
        return y < -0.35 ? dome : Math.min(rect, dome + 0.2);
      }
      return Math.hypot(x, y) - 0.8;   // circle
    }
    _stencil(s, rng) {
      const size = s.size || 34;
      const rot = (s.rotation || 0) * Math.PI / 180;
      const bleed = s.bleed == null ? 0.5 : clamp(s.bleed, 0, 1);
      const pressure = s.pressure == null ? 0.7 : clamp(s.pressure, 0, 1);
      if (s.load) this._loadTool('stencil', s.load, s.color);
      const held = this.toolPaint.stencil;
      const col = held.col.slice();
      const cx = s.at[0], cy = s.at[1];
      const rad = Math.ceil(size * 1.25 + 6);
      const cosR = Math.cos(-rot), sinR = Math.sin(-rot);
      const plan = []; let desired = 0;
      for (let yy = Math.floor(cy - rad); yy <= cy + rad; yy++) {
        if (yy < 0 || yy >= this.h) continue;
        for (let xx = Math.floor(cx - rad); xx <= cx + rad; xx++) {
          if (xx < 0 || xx >= this.w) continue;
          const px = xx + 0.5 - cx, py = yy + 0.5 - cy;
          const lx = (px * cosR - py * sinR) / size, ly = (px * sinR + py * cosR) / size;
          const d = this._stencilSdf(s.shape || 'circle', lx, ly) * size;   // px, <0 inside
          const i = yy * this.w + xx;
          const dab = 0.72 + 0.55 * this._mn(xx * 0.32, yy * 0.32) * (0.6 + 0.7 * this.Tn[i]);
          let amt = 0, relief = 0.16;
          if (d < 0) {
            amt = (s.thickness == null ? 0.5 : s.thickness) * (0.5 + 0.7 * pressure) * dab;
            if (d > -3.2) { amt *= 1.55; relief = 0.55; }        // pile-up at the edge
          } else if (d < 2 + bleed * 7) {
            // creep under the stencil: irregular, thinner, dies out
            const creep = bleed * Math.max(0, 1 - d / (2 + bleed * 7));
            if (this._mn(xx * 0.11 + 40, yy * 0.11) < creep * 1.15) amt = 0.16 * creep * dab;
            relief = 0.02;
          }
          if (amt > 0.004) { plan.push({ i, amt, relief }); desired += amt; }
        }
      }
      const scale = desired > 0 ? Math.min(1, held.amt / desired) : 0;
      // a fading load breaks up: speckle holes appear as scale drops
      let deposited = 0;
      for (const pl of plan) {
        if (scale < 0.85 && rng() > 0.25 + scale) continue;
        deposited += this._depositPx(pl.i, pl.amt * scale, col, 0.72, pl.relief, 2.4);
      }
      held.amt = Math.max(0, held.amt - deposited);
      return { tool: 'stencil', shape: s.shape || 'circle', deposited, desired, scale: +scale.toFixed(3), held: held.amt };
    }

    // Turpentine flicked off a brush: droplets land, dissolve the paint they
    // hit (wet film deeply, dry film only a skin), the dissolved paint runs
    // downhill mixing with what it crosses, rims and terminal beads collect
    // the dissolved colour, and the dissolved trace stays after drying.
    _turpentine(s, rng) {
      const amount = s.amount == null ? 1 : clamp(s.amount, 0.1, 3);
      const dir = (s.direction == null ? 65 : s.direction) * Math.PI / 180;
      const spread = (s.spread == null ? 34 : s.spread) * Math.PI / 180;
      const dist = s.distance || 90;
      const tilt = (s.tilt || 0) * Math.PI / 180;
      const ox = s.at[0], oy = s.at[1];
      const nDrop = Math.round(10 + amount * 13);
      let dissolved = 0, redeposited = 0, wetHit = 0, dryHit = 0;
      for (let dI = 0; dI < nDrop; dI++) {
        const a = dir + (rng() - 0.5) * 2 * spread;
        const dd = dist * (0.25 + 0.85 * Math.pow(rng(), 0.7));
        const lx = ox + Math.cos(a) * dd, ly = oy + Math.sin(a) * dd;
        if (lx < 3 || ly < 3 || lx > this.w - 4 || ly > this.h - 4) continue;
        const solvent = amount * (0.35 + 1.5 * rng() * rng());   // a few big drops, many small
        const rad = 1.6 + Math.sqrt(solvent) * 3.4;
        // dissolve: remove paint in the droplet footprint
        let pool = 0; const poolCol = [0, 0, 0];
        const rI = Math.ceil(rad + 1);
        for (let yy = Math.floor(ly - rI); yy <= ly + rI; yy++) for (let xx = Math.floor(lx - rI); xx <= lx + rI; xx++) {
          if (xx < 0 || yy < 0 || xx >= this.w || yy >= this.h) continue;
          const d = Math.hypot(xx + 0.5 - lx, yy + 0.5 - ly);
          if (d > rad) continue;
          const i = yy * this.w + xx;
          const wetFrac = this.A[i] > 0.01 ? clamp(this.W[i] / this.A[i], 0, 1) : 0;
          if (wetFrac > 0.5) wetHit++; else dryHit++;
          // wet paint dissolves through; dry paint only softens at the skin
          const strength = (0.22 + 0.78 * wetFrac) * (1 - d / rad * 0.55);
          const want = solvent * 0.55 * strength;
          const colBefore = [this.R[i], this.G[i], this.B[i]];
          const rm = this._removePx(i, want, false);
          if (rm > 0) { pool += rm; dissolved += rm; for (let k = 0; k < 3; k++) poolCol[k] += colBefore[k] * rm; }
        }
        if (pool <= 0.01) continue;
        for (let k = 0; k < 3; k++) poolCol[k] /= pool;
        // rim: dissolved paint collects at the droplet edge
        const rimAmt = pool * 0.20;
        let rimW = 0; const rimCells = [];
        for (let yy = Math.floor(ly - rI - 2); yy <= ly + rI + 2; yy++) for (let xx = Math.floor(lx - rI - 2); xx <= lx + rI + 2; xx++) {
          if (xx < 0 || yy < 0 || xx >= this.w || yy >= this.h) continue;
          const d = Math.hypot(xx + 0.5 - lx, yy + 0.5 - ly);
          const wgt = Math.exp(-((d - rad * 1.12) ** 2) / 1.6);
          if (wgt > 0.05) { rimCells.push({ i: yy * this.w + xx, wgt }); rimW += wgt; }
        }
        if (rimW > 0) for (const c of rimCells) redeposited += this._depositPx(c.i, rimAmt * c.wgt / rimW, poolCol, 1.1, 0.4, 1.25);
        // run: the rest flows downhill, thinning, dissolving a little more
        let runPool = pool * 0.72;
        let x = lx, y = ly, runDir = Math.PI / 2 + tilt + (rng() - 0.5) * 0.2;
        let guard = 0;
        while (runPool > 0.02 && guard++ < 160) {
          const step = 1.8;
          x += Math.cos(runDir) * step; y += Math.sin(runDir) * step;
          runDir += ((Math.PI / 2 + tilt) - runDir) * 0.1 + (rng() - 0.5) * 0.1;
          if (x < 2 || y < 2 || x > this.w - 3 || y > this.h - 3) break;
          const wdt = clamp(1.6 + Math.sqrt(runPool) * 0.8, 1.8, 6.5);
          const use = Math.min(runPool * 0.16, runPool);
          const rad2 = Math.ceil(wdt / 2 + 1);
          let wSum = 0; const cells = [];
          for (let yy = Math.floor(y - rad2); yy <= y + rad2; yy++) for (let xx = Math.floor(x - rad2); xx <= x + rad2; xx++) {
            if (xx < 0 || yy < 0 || xx >= this.w || yy >= this.h) continue;
            const d = Math.hypot(xx + 0.5 - x, yy + 0.5 - y);
            const wgt = Math.max(0, 1 - (d / (wdt / 2 + 0.5)) ** 2);
            if (wgt > 0.02) { cells.push({ i: yy * this.w + xx, wgt }); wSum += wgt; }
          }
          // colour shifts as the run crosses and picks up the film below
          const ci = clamp(Math.round(y), 0, this.h - 1) * this.w + clamp(Math.round(x), 0, this.w - 1);
          const cross = [this.R[ci], this.G[ci], this.B[ci]];
          mixInto(poolCol, cross, 0.05);
          for (const c of cells) redeposited += this._depositPx(c.i, use * c.wgt / wSum, poolCol, 1.25, 0.3, 1.15);
          runPool -= use;
          if (rng() < 0.02) break;   // surface tension pins it
        }
        // terminal bead + evaporation residue held off-canvas
        if (runPool > 0.01) {
          const br = clamp(1.4 + Math.sqrt(runPool) * 0.8, 1.8, 6);
          let wSum = 0; const cells = [];
          for (let yy = Math.floor(y - br - 1); yy <= y + br + 1; yy++) for (let xx = Math.floor(x - br - 1); xx <= x + br + 1; xx++) {
            if (xx < 0 || yy < 0 || xx >= this.w || yy >= this.h) continue;
            const d = Math.hypot(xx + 0.5 - x, yy + 0.5 - y);
            const wgt = Math.max(0, 1 - (d / br) ** 2);
            if (wgt > 0.02) { cells.push({ i: yy * this.w + xx, wgt }); wSum += wgt; }
          }
          const beadAmt = runPool * 0.8;
          if (wSum > 0) for (const c of cells) redeposited += this._depositPx(c.i, beadAmt * c.wgt / wSum, poolCol, 1.35, 0.5, 2.2);
          this._hold('turpentine', runPool - beadAmt, poolCol);
        }
        this._hold('turpentine', pool * 0.08, poolCol);   // evaporated / wiped share
      }
      return { tool: 'turpentine', dissolved, redeposited, wetHit, dryHit, held: this.toolPaint.turpentine.amt };
    }



    // Mash / chance: paint pressed, twisted and smeared with knife, cloth or
    // palm. Wet volume is redistributed inside the pressed area (conserved),
    // colours marble toward the local average without fully mixing, relief
    // flattens in the middle and squeezes out as a ring. The accident is
    // seeded: replay reproduces it, a branch with another seedOffset tries
    // a different accident.
    _mash(s, rng) {
      const cx = s.at[0], cy = s.at[1];
      const rad = s.radius || 42;
      const strength = s.strength == null ? 0.7 : clamp(s.strength, 0, 1);
      const twist = (s.twist == null ? 0.6 : s.twist) * (rng() > 0.5 ? 1 : -1);
      const cells = [];
      let totA = 0; const avg = [0, 0, 0];
      for (let yy = Math.floor(cy - rad - 4); yy <= cy + rad + 4; yy++) for (let xx = Math.floor(cx - rad - 4); xx <= cx + rad + 4; xx++) {
        if (xx < 0 || yy < 0 || xx >= this.w || yy >= this.h) continue;
        const d = Math.hypot(xx + 0.5 - cx, yy + 0.5 - cy);
        if (d > rad + 4) continue;
        const i = yy * this.w + xx;
        cells.push({ i, x: xx, y: yy, d });
        if (d <= rad) { totA += this.A[i]; avg[0] += this.R[i] * this.A[i]; avg[1] += this.G[i] * this.A[i]; avg[2] += this.B[i] * this.A[i]; }
      }
      if (totA > 0) for (let k = 0; k < 3; k++) avg[k] /= totA;
      // snapshot, then write back twisted + marbled; volume moved, not created
      const snap = cells.map(c => ({ A: this.A[c.i], W: this.W[c.i], R: this.R[c.i], G: this.G[c.i], B: this.B[c.i], T: this.T[c.i], Gl: this.Gl[c.i] }));
      const byKey = new Map(cells.map((c, idx) => [c.y * this.w + c.x, idx]));
      let moved = 0;
      cells.forEach((c, idx) => {
        if (c.d > rad) return;
        const fall = Math.max(0, 1 - (c.d / rad) ** 2);
        const ang = twist * strength * fall * 1.15;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const sx = cx + (c.x - cx) * ca - (c.y - cy) * sa;
        const sy = cy + (c.x - cx) * sa + (c.y - cy) * ca;
        const srcIdx = byKey.get(clamp(Math.round(sy), 0, this.h - 1) * this.w + clamp(Math.round(sx), 0, this.w - 1));
        const src = srcIdx == null ? snap[idx] : snap[srcIdx];
        const k = strength * (0.35 + 0.65 * fall);
        const marble = 0.25 + 0.75 * this._mn(c.x * 0.06 + (s.seedOffset || 0), c.y * 0.06);
        const mixK = k * 0.55 * marble;
        const wetFrac = snap[idx].A > 0.01 ? clamp(snap[idx].W / snap[idx].A, 0, 1) : 0;
        const eff = k * (0.25 + 0.75 * wetFrac);   // dry paint barely moves
        const newA = snap[idx].A + (src.A - snap[idx].A) * eff;
        moved += Math.abs(newA - snap[idx].A);
        this.A[c.i] = newA;
        this.W[c.i] = Math.max(0, snap[idx].W + (src.W - snap[idx].W) * eff);
        const cur = [snap[idx].R + (src.R - snap[idx].R) * eff,
                     snap[idx].G + (src.G - snap[idx].G) * eff,
                     snap[idx].B + (src.B - snap[idx].B) * eff];
        mixInto(cur, avg, mixK * wetFrac);
        this.R[c.i] = cur[0]; this.G[c.i] = cur[1]; this.B[c.i] = cur[2];
        this.T[c.i] = snap[idx].T * (1 - eff * 0.75) + (c.d > rad * 0.82 ? 0.55 * eff : 0);
        this.Gl[c.i] = snap[idx].Gl + (1.05 - snap[idx].Gl) * eff * 0.5;
      });
      // squeeze-out ring just outside the pressed area, taken from the rim
      let ringPool = 0; const ringCol = [0, 0, 0];
      for (const c of cells) {
        if (c.d < rad * 0.9 || c.d > rad) continue;
        const colBefore = [this.R[c.i], this.G[c.i], this.B[c.i]];
        const rm = this._removePx(c.i, this.A[c.i] * 0.035 * strength, true);
        if (rm > 0) { ringPool += rm; for (let k = 0; k < 3; k++) ringCol[k] += colBefore[k] * rm; }
      }
      let ringDep = 0;
      if (ringPool > 0) {
        for (let k = 0; k < 3; k++) ringCol[k] /= ringPool;
        const outer = cells.filter(c => c.d > rad && c.d <= rad + 4);
        if (outer.length) for (const c of outer) ringDep += this._depositPx(c.i, ringPool / outer.length, ringCol, 1.1, 0.3, 1.4);
        else this._hold('mash', ringPool, ringCol);
      }
      return { tool: 'mash', moved, ring: ringDep, held: this.toolPaint.mash.amt };
    }

    // ------------------------------------------------------------- rendering
    /** Render into an RGBA Uint8ClampedArray (e.g. ImageData.data) with impasto lighting. */
    renderTo(out) {
      const { w, h, A, gH, R, G, B } = this;
      const N = w * h;
      if (!this._H || this._H.length !== N) { this._H = new Float32Array(N); this._H2 = new Float32Array(N); this._Hb = new Float32Array(N); }
      const H = this._H, H2 = this._H2, Hb = this._Hb;
      const sc = this.scale;
      const hs = 0.9 * this.impasto * sc;   // (v6: thick paint has flatter tops, so ridges and edges read)
      // height: paint thickness, with the canvas weave telegraphing through thin and medium paint
      for (let i = 0; i < N; i++) {
        const a = A[i];
        H[i] = hs * a / (1 + 0.3 * a) + gH[i] * (0.45 * Math.exp(-3 * a) + 0.12 * Math.exp(-0.8 * a));
      }
      const blur121 = (src, dst, passes) => {
        for (let pass = 0; pass < passes; pass++) {
          for (let y = 0; y < h; y++) {
            const o = y * w;
            for (let x = 0; x < w; x++) {
              const xm = x > 0 ? x - 1 : x, xp = x < w - 1 ? x + 1 : x;
              H2[o + x] = (src[o + xm] + 2 * src[o + x] + src[o + xp]) * 0.25;
            }
          }
          for (let y = 0; y < h; y++) {
            const ym = (y > 0 ? y - 1 : y) * w, yc = y * w, yp = (y < h - 1 ? y + 1 : y) * w;
            for (let x = 0; x < w; x++) dst[yc + x] = (H2[ym + x] + 2 * H2[yc + x] + H2[yp + x]) * 0.25;
          }
          src = dst;
        }
      };
      // paint is a viscous body: soften it slightly, keep ridges crisp
      blur121(H, H, Math.max(1, Math.round(sc * sc)));
      const T = this.T, ta = 0.25 * this.impasto * Math.pow(sc, 1.6);
      for (let i = 0; i < N; i++) { const a = A[i]; H[i] += T[i] * ta * (a > 0.5 ? 1 : a * 2); }
      // broad local average of the surface, for cavity shading (paint valleys catch less light)
      Hb.set(H);
      boxBlur(Hb, H2, w, h, Math.round(5 * sc));
      boxBlur(Hb, H2, w, h, Math.round(5 * sc));
      let [lx, ly, lz] = this.light;
      const ll = Math.hypot(lx, ly, lz); lx /= ll; ly /= ll; lz /= ll;
      let hx = lx, hy = ly, hz = lz + 1; const hl = Math.hypot(hx, hy, hz); hx /= hl; hy /= hl; hz /= hl;
      const g = this.groundColor;
      const cavK = 0.35 / sc, ridgeK = 1.4 / sc, Gl = this.Gl, Tn = this.Tn;
      for (let y = 0; y < h; y++) {
        const ym = (y > 0 ? y - 1 : y) * w, yc = y * w, yp = (y < h - 1 ? y + 1 : y) * w;
        for (let x = 0; x < w; x++) {
          const i = yc + x;
          const xm = x > 0 ? x - 1 : x, xp = x < w - 1 ? x + 1 : x;
          const dzdx = (H[yc + xp] - H[yc + xm]) * 0.5, dzdy = (H[yp + x] - H[ym + x]) * 0.5;
          let nx = -dzdx, ny = -dzdy, nz = 1; const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
          const diff = nx * lx + ny * ly + nz * lz;
          const shade = Math.max(0.6, 1 + 0.38 * (diff - lz));
          let cav = 1 - (Hb[i] - H[i]) * cavK; if (cav > 1.04) cav = 1.04; if (cav < 0.8) cav = 0.8;
          const a = A[i];
          const alpha = 1 - expNeg(4.5 * a);
          const ndh = Math.max(0, nx * hx + ny * hy + nz * hz);
          // oil gloss: sharp glints on ridges facing the light, a faint broad sheen elsewhere.
          // The gloss map is uneven (knife and glaze shine, scumble and dry brush are matte) and
          // crests of the relief catch the light more than the hollows.
          const gl = Gl[i];
          let rb = 1 + (H[i] - Hb[i]) * ridgeK; if (rb < 0.6) rb = 0.6; else if (rb > 1.6) rb = 1.6;
          // micro-roughness breaks the glints into speckles (smooth knife paint and glazes less so)
          let mr = 0.35 + 1.5 * (Tn[i] - 0.25) + 0.25 * (gl - 0.9); if (mr < 0.15) mr = 0.15; else if (mr > 1.6) mr = 1.6;
          const gloss = Math.min(1, a * 0.9);
          const spec = (Math.pow(ndh, 30 + 40 * gl) * 0.24 * rb * mr + Math.pow(ndh, 10) * 0.025) * gl * gloss;
          const gw = 0.93 + 0.07 * gH[i];
          const m = shade * cav;
          const r = (g[0] * gw * (1 - alpha) + R[i] * alpha) * m + spec;
          const gg = (g[1] * gw * (1 - alpha) + G[i] * alpha) * m + spec;
          const b = (g[2] * gw * (1 - alpha) + B[i] * alpha) * m + spec;
          const o = i * 4;
          out[o] = r * 255; out[o + 1] = gg * 255; out[o + 2] = b * 255; out[o + 3] = 255;
        }
      }
      return out;
    }


    /** Render only a dirty rect into out (full-canvas RGBA). Exact vs renderTo inside rect
        when margin covers blur reach (12px). Returns rect actually written. */
    renderRect(out, rx0, ry0, rx1, ry1) {
      const { w, h, A, gH, R, G, B, T, Gl, Tn } = this;
      rx0 = Math.max(0, rx0 | 0); ry0 = Math.max(0, ry0 | 0);
      rx1 = Math.min(w - 1, rx1 | 0); ry1 = Math.min(h - 1, ry1 | 0);
      if (rx0 > rx1 || ry0 > ry1) return null;
      const M = 14;
      const x0 = Math.max(0, rx0 - M), y0 = Math.max(0, ry0 - M);
      const x1 = Math.min(w - 1, rx1 + M), y1 = Math.min(h - 1, ry1 + M);
      const lw = x1 - x0 + 1, lh = y1 - y0 + 1, N = lw * lh;
      if (!this._rH || this._rH.length < N) { this._rH = new Float32Array(N); this._rH2 = new Float32Array(N); this._rHb = new Float32Array(N); }
      const H = this._rH, H2 = this._rH2, Hb = this._rHb;
      const sc = this.scale, hs = 0.9 * this.impasto * sc;
      for (let y = 0; y < lh; y++) { const gy = (y + y0) * w, ly = y * lw;
        for (let x = 0; x < lw; x++) { const i = gy + x + x0, a = A[i];
          H[ly + x] = hs * a / (1 + 0.3 * a) + gH[i] * (0.45 * expNeg(3 * a) + 0.12 * expNeg(0.8 * a)); } }
      const passes = Math.max(1, Math.round(sc * sc));
      for (let pass = 0; pass < passes; pass++) {
        for (let y = 0; y < lh; y++) { const o = y * lw;
          for (let x = 0; x < lw; x++) { const xm = x > 0 ? x - 1 : x, xp = x < lw - 1 ? x + 1 : x;
            H2[o + x] = (H[o + xm] + 2 * H[o + x] + H[o + xp]) * 0.25; } }
        for (let y = 0; y < lh; y++) { const ym = (y > 0 ? y - 1 : y) * lw, yc = y * lw, yp = (y < lh - 1 ? y + 1 : y) * lw;
          for (let x = 0; x < lw; x++) H[yc + x] = (H2[ym + x] + 2 * H2[yc + x] + H2[yp + x]) * 0.25; }
      }
      const ta = 0.25 * this.impasto * Math.pow(sc, 1.6);
      for (let y = 0; y < lh; y++) { const gy = (y + y0) * w, ly = y * lw;
        for (let x = 0; x < lw; x++) { const i = gy + x + x0, a = A[i];
          H[ly + x] += T[i] * ta * (a > 0.5 ? 1 : a * 2); } }
      Hb.set(H.subarray(0, N));
      boxBlurRegion(Hb, H2, lw, lh, Math.round(5 * sc));
      boxBlurRegion(Hb, H2, lw, lh, Math.round(5 * sc));
      let [lx, ly2, lz] = this.light;
      const ll = Math.hypot(lx, ly2, lz); lx /= ll; ly2 /= ll; lz /= ll;
      let hx = lx, hy = ly2, hz = lz + 1; const hl = Math.hypot(hx, hy, hz); hx /= hl; hy /= hl; hz /= hl;
      const g = this.groundColor, cavK = 0.35 / sc, ridgeK = 1.4 / sc;
      for (let gy = ry0; gy <= ry1; gy++) {
        const y = gy - y0, ym = (y > 0 ? y - 1 : y) * lw, yc = y * lw, yp = (y < lh - 1 ? y + 1 : y) * lw;
        for (let gx = rx0; gx <= rx1; gx++) {
          const x = gx - x0, i = gy * w + gx, li = yc + x;
          const xm = x > 0 ? x - 1 : x, xp = x < lw - 1 ? x + 1 : x;
          const dzdx = (H[yc + xp] - H[yc + xm]) * 0.5, dzdy = (H[yp + x] - H[ym + x]) * 0.5;
          let nx = -dzdx, ny = -dzdy, nz = 1; const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
          const diff = nx * lx + ny * ly2 + nz * lz;
          const shade = Math.max(0.6, 1 + 0.38 * (diff - lz));
          let cav = 1 - (Hb[li] - H[li]) * cavK; if (cav > 1.04) cav = 1.04; if (cav < 0.8) cav = 0.8;
          const a = A[i], alpha = 1 - expNeg(4.5 * a);
          const ndh = Math.max(0, nx * hx + ny * hy + nz * hz);
          const gl = Gl[i];
          let rb = 1 + (H[li] - Hb[li]) * ridgeK; if (rb < 0.6) rb = 0.6; else if (rb > 1.6) rb = 1.6;
          let mr = 0.35 + 1.5 * (Tn[i] - 0.25) + 0.25 * (gl - 0.9); if (mr < 0.15) mr = 0.15; else if (mr > 1.6) mr = 1.6;
          const gloss = Math.min(1, a * 0.9);
          const spec = (Math.pow(ndh, 30 + 40 * gl) * 0.24 * rb * mr + Math.pow(ndh, 10) * 0.025) * gl * gloss;
          const gw = 0.93 + 0.07 * gH[i], m = shade * cav, o = i * 4;
          out[o] = ((g[0] * gw * (1 - alpha) + R[i] * alpha) * m + spec) * 255;
          out[o + 1] = ((g[1] * gw * (1 - alpha) + G[i] * alpha) * m + spec) * 255;
          out[o + 2] = ((g[2] * gw * (1 - alpha) + B[i] * alpha) * m + spec) * 255;
          out[o + 3] = 255;
        }
      }
      return [rx0, ry0, rx1, ry1];
    }

    /** Replay a stroke log (from .log) onto this canvas. */
    replay(log, from, to) {
      for (let k = from || 0; k < (to == null ? log.length : to); k++) {
        const e = log[k];
        if (e.dry) this.dry(); else if (e.wipe) this.wipe(); else if (e.tool) this.applyTool(e); else this.stroke(e);
      }
    }
  }

  // Feathered stroke ends: returns env(d) in 0..1 along the path (or null for none).
  // taper: number | [start, end] = fraction of the stroke length over which paint fades in / out.
  // Omitted: a gentle default scaled to the brush, so short touches lose their blunt, stamped
  // ends while long strokes keep their body (only their last half-brush-width softens a little).
  function taperEnvelope(taper, total, size) {
    if (taper === false || taper === 0) return null;
    let a, b, fa, fb;   // fade lengths and floors
    if (taper == null) {
      const shortK = clamp(1.6 - total / (size * 2), 0, 1);   // 1 for dabs, 0 for strokes > 3 sizes
      a = Math.min(total * (0.12 + 0.1 * shortK), size * 0.3);
      b = Math.min(total * (0.18 + 0.2 * shortK), size * 0.55);
      fa = 0.55 - 0.3 * shortK; fb = 0.5 - 0.42 * shortK;
    } else {
      const t = Array.isArray(taper) ? taper : [taper, taper];
      let t0 = clamp(+t[0] || 0, 0, 1), t1 = clamp(+t[1] || 0, 0, 1);
      if (t0 + t1 > 1) { const k = 1 / (t0 + t1); t0 *= k; t1 *= k; }
      a = t0 * total; b = t1 * total; fa = 0; fb = 0;
    }
    if (a < 0.5 && b < 0.5) return null;
    const sm = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
    const shape = taper == null ? 1.1 * clamp(1.6 - total / (size * 2), 0, 1) : 1;
    const env = (d) => {
      let e = 1;
      if (a >= 0.5 && d < a) e *= fa + (1 - fa) * sm(d / a);
      if (b >= 0.5 && total - d < b) e *= fb + (1 - fb) * sm((total - d) / b);
      return e;
    };
    // the outer bristles leave the canvas earlier / touch down later: a rounded, pointed end
    env.lenA = a * shape; env.lenB = b * shape;
    return env;
  }

  // separable running-sum box blur, in place on src (tmp is scratch of the same size)
  function boxBlur(src, tmp, w, h, r) {
    if (r < 1) return;
    const n = 2 * r + 1;
    for (let y = 0; y < h; y++) {
      const o = y * w; let acc = 0;
      for (let x = -r; x <= r; x++) acc += src[o + clamp(x, 0, w - 1)];
      for (let x = 0; x < w; x++) {
        tmp[o + x] = acc / n;
        acc += src[o + clamp(x + r + 1, 0, w - 1)] - src[o + clamp(x - r, 0, w - 1)];
      }
    }
    for (let x = 0; x < w; x++) {
      let acc = 0;
      for (let y = -r; y <= r; y++) acc += tmp[clamp(y, 0, h - 1) * w + x];
      for (let y = 0; y < h; y++) {
        src[y * w + x] = acc / n;
        acc += tmp[clamp(y + r + 1, 0, h - 1) * w + x] - tmp[clamp(y - r, 0, h - 1) * w + x];
      }
    }
  }

  function boxBlurRegion(src, tmp, w, h, r) { boxBlur(src, tmp, w, h, r); }

  // Catmull-Rom resampling of the control points at ~step px spacing.
  function resample(pts, step) {
    const out = [];
    const n = pts.length;
    const get = (i) => pts[clamp(i, 0, n - 1)];
    let d = 0, prev = null;
    for (let i = 0; i < n - 1; i++) {
      const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
      const segLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      const m = Math.max(1, Math.ceil(segLen / step));
      for (let j = 0; j < m; j++) {
        const t = j / m, t2 = t * t, t3 = t2 * t;
        const cr = (a, b, c, e) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - e) * t2 + (-a + 3 * b - 3 * c + e) * t3);
        const x = cr(p0[0], p1[0], p2[0], p3[0]), y = cr(p0[1], p1[1], p2[1], p3[1]);
        let p = null;
        if (p1[2] != null || p2[2] != null) {
          const a = p1[2] == null ? 1 : p1[2], b = p2[2] == null ? 1 : p2[2];
          p = a + (b - a) * t;
        }
        push(x, y, p);
      }
    }
    const last = pts[n - 1];
    push(last[0], last[1], last[2]);
    // tangents
    for (let k = 0; k < out.length; k++) {
      const a = out[Math.max(0, k - 2)], b = out[Math.min(out.length - 1, k + 2)];
      let tx = b.x - a.x, ty = b.y - a.y; const l = Math.hypot(tx, ty) || 1;
      out[k].tx = tx / l; out[k].ty = ty / l;
    }
    return out;
    function push(x, y, p) {
      if (prev) {
        const sl = Math.hypot(x - prev.x, y - prev.y);
        if (sl < 1e-3 && out.length > 0) return;
        d += sl;
        prev = { x, y, p, d, step: sl };
      } else prev = { x, y, p, d: 0, step: step };
      out.push(prev);
    }
  }

  const api = { OilPainting, PIGMENTS, parseColor, mixRGB, rgbToHex, hexToRgb, mulberry32, VERSION: 'v6-stream' };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.OilPaint = api;
})(typeof window !== 'undefined' ? window : globalThis);
