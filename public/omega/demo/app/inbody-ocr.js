/*
 * InBody 370S in-browser extraction — free, no API.
 *
 * The InBody PDFs are image-only (one full-page raster). Every 370S report
 * shares the same layout, so each field lives at a fixed region of the page.
 * Pipeline per field: crop -> isolate the text line (drop dotted leaders /
 * trend polylines) -> PP-OCRv3 English recognition (ONNX, ~9MB, runs locally
 * via onnxruntime WASM) -> CTC decode -> parse with plausibility ranges.
 *
 * Works in the browser (onnxruntime-web) and in Node (onnxruntime-node) so
 * the exact shipped code is testable: see tests/test_inbody_ocr_js.mjs.
 *
 * Mirrors inbody_parser.py — keep BOXES/RANGES/parse logic in sync.
 */
(function (root) {
  'use strict';

  // Page is processed at this pixel width (= 300dpi for A4); the pixel-based
  // thresholds below (DARK, gaps, column counts) assume it.
  const PAGE_W = 2481;

  const DARK = 128;

  // field: [x1, y1, x2, y2, kind, take] — normalized page coords.
  const BOXES = {
    inbody_id:            [0.035, 0.074, 0.215, 0.100, 'text', 'first'],
    altura_medida:        [0.215, 0.074, 0.330, 0.100, 'num',  'first'],
    scan_date:            [0.445, 0.074, 0.660, 0.100, 'date', 'first'],
    score:                [0.700, 0.148, 0.920, 0.184, 'score', 'first'],

    agua_corporal_total:  [0.165, 0.1560, 0.255, 0.1730, 'num', 'first'],
    proteinas:            [0.165, 0.1835, 0.255, 0.2005, 'num', 'first'],
    minerales:            [0.165, 0.2110, 0.255, 0.2280, 'num', 'first'],
    masa_grasa:           [0.165, 0.2385, 0.255, 0.2555, 'num', 'first'],
    masa_libre_grasa:     [0.435, 0.1830, 0.535, 0.2010, 'num', 'first'],
    peso:                 [0.528, 0.1965, 0.625, 0.2145, 'num', 'first'],

    // Historial de Composición Corporal: rightmost value = current scan
    peso_hist:            [0.155, 0.8280, 0.655, 0.8520, 'num', 'last'],
    mme_hist:             [0.155, 0.8580, 0.655, 0.8810, 'num', 'last'],
    pct_hist:             [0.155, 0.8930, 0.655, 0.9160, 'num', 'last'],

    peso_objetivo:        [0.750, 0.4660, 0.880, 0.4860, 'num',    'first'],
    control_peso:         [0.750, 0.4820, 0.880, 0.5010, 'signed', 'first'],
    control_grasa:        [0.750, 0.4965, 0.880, 0.5155, 'signed', 'first'],
    control_muscular:     [0.750, 0.5110, 0.880, 0.5300, 'signed', 'first'],

    magro_brazo_izq:      [0.050, 0.5890, 0.180, 0.6100, 'num', 'first'],
    magro_brazo_der:      [0.190, 0.5890, 0.320, 0.6100, 'num', 'first'],
    magro_tronco:         [0.115, 0.6450, 0.250, 0.6660, 'num', 'first'],
    magro_pierna_izq:     [0.050, 0.7000, 0.180, 0.7210, 'num', 'first'],
    magro_pierna_der:     [0.190, 0.7000, 0.325, 0.7210, 'num', 'first'],
    grasa_brazo_izq:      [0.350, 0.5890, 0.480, 0.6100, 'num', 'first'],
    grasa_brazo_der:      [0.490, 0.5890, 0.620, 0.6100, 'num', 'first'],
    grasa_tronco:         [0.415, 0.6450, 0.550, 0.6660, 'num', 'first'],
    grasa_pierna_izq:     [0.350, 0.7000, 0.480, 0.7210, 'num', 'first'],
    grasa_pierna_der:     [0.490, 0.7000, 0.620, 0.7210, 'num', 'first'],

    tmb:                  [0.758, 0.6855, 0.960, 0.7040, 'int', 'first'],
    relacion_cintura_cadera: [0.758, 0.7015, 0.850, 0.7190, 'num', 'first'],
    grasa_visceral:       [0.758, 0.7175, 0.860, 0.7350, 'int', 'first'],
    mineral_oseo:         [0.758, 0.7335, 0.850, 0.7510, 'num', 'first'],
    imme:                 [0.758, 0.7495, 0.860, 0.7680, 'num', 'first'],
    calorias_recomendadas: [0.745, 0.7655, 0.865, 0.7850, 'int', 'first'],
  };

  const RANGES = {
    altura_medida: [100, 230], score: [10, 100], peso: [30, 300], peso_hist: [30, 300],
    agua_corporal_total: [15, 90], proteinas: [4, 30], minerales: [1.5, 8],
    masa_grasa: [3, 130], mme_hist: [10, 60], masa_libre_grasa: [20, 120],
    pct_hist: [3, 70],
    peso_objetivo: [30, 200], tmb: [800, 3800], relacion_cintura_cadera: [0.4, 1.8],
    grasa_visceral: [1, 40], mineral_oseo: [1.5, 8], imme: [4, 20],
    calorias_recomendadas: [800, 5200],
    magro_brazo_izq: [0.8, 9], magro_brazo_der: [0.8, 9], magro_tronco: [10, 55],
    magro_pierna_izq: [3, 25], magro_pierna_der: [3, 25],
    grasa_brazo_izq: [0.2, 12], grasa_brazo_der: [0.2, 12], grasa_tronco: [2, 45],
    grasa_pierna_izq: [0.5, 18], grasa_pierna_der: [0.5, 18],
    control_peso: [-90, 90], control_grasa: [-90, 90], control_muscular: [-30, 30],
  };

  // ── Gray image helpers ({data: Uint8Array/ClampedArray (luma), w, h}) ──────

  function grayFromRGBA(rgba, w, h) {
    const g = new Uint8Array(w * h);
    for (let i = 0, p = 0; i < g.length; i++, p += 4) {
      g[i] = (rgba[p] * 299 + rgba[p + 1] * 587 + rgba[p + 2] * 114) / 1000;
    }
    return { data: g, w, h };
  }

  function cropGray(img, x1, y1, x2, y2) {
    const w = x2 - x1, h = y2 - y1;
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) {
      out.set(img.data.subarray((y1 + y) * img.w + x1, (y1 + y) * img.w + x2), y * w);
    }
    return { data: out, w, h };
  }

  function resizeGray(img, W, H) {
    const out = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) {
      const sy = (y + 0.5) * img.h / H - 0.5;
      const y0 = Math.max(0, Math.floor(sy)), y1 = Math.min(img.h - 1, y0 + 1);
      const fy = sy - y0;
      for (let x = 0; x < W; x++) {
        const sx = (x + 0.5) * img.w / W - 0.5;
        const x0 = Math.max(0, Math.floor(sx)), x1 = Math.min(img.w - 1, x0 + 1);
        const fx = sx - x0;
        const p00 = img.data[y0 * img.w + x0], p01 = img.data[y0 * img.w + x1];
        const p10 = img.data[y1 * img.w + x0], p11 = img.data[y1 * img.w + x1];
        out[y * W + x] = p00 * (1 - fx) * (1 - fy) + p01 * fx * (1 - fy) +
                         p10 * (1 - fx) * fy + p11 * fx * fy;
      }
    }
    return { data: out, w: W, h: H };
  }

  function padWhite(img, b) {
    const W = img.w + 2 * b, H = img.h + 2 * b;
    const out = new Uint8Array(W * H).fill(255);
    for (let y = 0; y < img.h; y++) {
      out.set(img.data.subarray(y * img.w, (y + 1) * img.w), (y + b) * W + b);
    }
    return { data: out, w: W, h: H };
  }

  // Isolate the main text line: tallest dark row-band, then trim columns.
  function tightTextCrop(img) {
    const rows = new Array(img.h).fill(0);
    for (let y = 0; y < img.h; y++) {
      for (let x = 0; x < img.w; x++) if (img.data[y * img.w + x] < DARK) rows[y]++;
    }
    const bands = [];
    let start = null;
    for (let y = 0; y <= img.h; y++) {
      const c = y < img.h ? rows[y] : 0;
      if (c >= 2 && start === null) start = y;
      else if (c < 2 && start !== null) { bands.push([start, y]); start = null; }
    }
    if (!bands.length) return null;
    let [y1, y2] = bands.reduce((a, b) => (b[1] - b[0] > a[1] - a[0] ? b : a));
    if (y2 - y1 < 6) return null;
    y1 = Math.max(0, y1 - 2); y2 = Math.min(img.h, y2 + 2);
    let band = cropGray(img, 0, y1, img.w, y2);
    const cols = new Array(band.w).fill(0);
    for (let y = 0; y < band.h; y++) {
      for (let x = 0; x < band.w; x++) if (band.data[y * band.w + x] < DARK) cols[x]++;
    }
    let xa = -1, xb = -1;
    for (let x = 0; x < band.w; x++) if (cols[x] >= 1) { if (xa < 0) xa = x; xb = x; }
    if (xa < 0) return null;
    band = cropGray(band, Math.max(0, xa - 3), 0, Math.min(band.w, xb + 4), band.h);
    return padWhite(band, 8);
  }

  // Historial rows: split by column gaps (ignoring the thin trend polyline)
  // and keep only the rightmost chunk (= the current scan's value).
  function rightmostChunk(img, gap) {
    gap = gap || 24;
    const cols = new Array(img.w).fill(0);
    for (let y = 0; y < img.h; y++) {
      for (let x = 0; x < img.w; x++) if (img.data[y * img.w + x] < DARK) cols[x]++;
    }
    const runs = [];
    let start = null, lastDark = -999;
    for (let x = 0; x <= img.w; x++) {
      const isDark = x < img.w && cols[x] >= 5; // >=5 ignores the polyline
      if (isDark) {
        if (start === null || x - lastDark > gap) {
          if (start !== null) runs.push([start, lastDark]);
          start = x;
        }
        lastDark = x;
      }
    }
    if (start !== null) runs.push([start, lastDark]);
    if (!runs.length) return null;
    let [x1, x2] = runs[runs.length - 1];
    if (x2 - x1 < 10) { // stray dot/marker: merge with the previous run
      if (runs.length >= 2 && x1 - runs[runs.length - 2][1] < 40) x1 = runs[runs.length - 2][0];
      else return null;
    }
    return cropGray(img, Math.max(0, x1 - 3), 0, Math.min(img.w, x2 + 4), img.h);
  }

  // ── PP-OCR recognition ──────────────────────────────────────────────────────

  function buildCharset(dictText) {
    const lines = dictText.split('\n').map(l => l.replace(/\r$/, ''));
    while (lines.length && lines[lines.length - 1] === '') lines.pop();
    return ['blank'].concat(lines, [' ']);
  }

  function toTensorData(img) {
    const H = 48;
    let W = Math.max(16, Math.round(img.w * H / img.h));
    if (W > 1024) W = 1024;
    const r = resizeGray(img, W, H);
    const out = new Float32Array(3 * H * W);
    for (let i = 0; i < H * W; i++) {
      const v = (r.data[i] / 255 - 0.5) / 0.5;
      out[i] = v; out[H * W + i] = v; out[2 * H * W + i] = v;
    }
    return { data: out, dims: [1, 3, H, W] };
  }

  function ctcDecode(logits, dims, charset) {
    const T = dims[1], C = dims[2];
    let text = '', prev = -1;
    for (let t = 0; t < T; t++) {
      let best = 0, bestV = -Infinity;
      for (let c = 0; c < C; c++) {
        const v = logits[t * C + c];
        if (v > bestV) { bestV = v; best = c; }
      }
      if (best !== 0 && best !== prev) text += charset[best] || '';
      prev = best;
    }
    return text;
  }

  // ── Parsing (mirrors inbody_parser.py) ──────────────────────────────────────

  function parseNum(s, lo, hi, signed, take) {
    s = s.replace(/,/g, '.').replace(/[–—]/g, '-').replace(/O/g, '0');
    let nums = s.match(/-?\d+(?:\.\d+)?/g) || [];
    if (take === 'last') nums = nums.slice().reverse();
    for (const n of nums) {
      const v = parseFloat(n);
      if (!signed && v < 0) continue;
      if (lo == null || (v >= lo && v <= hi)) return Math.round(v * 100) / 100;
    }
    return null;
  }

  function parseField(field, raw, kind, take) {
    const [lo, hi] = RANGES[field] || [null, null];
    if (kind === 'text') {
      const v = raw.replace(/\s+/g, ' ').trim();
      return v || null;
    }
    if (kind === 'date') {
      const m = raw.match(/(\d{4})[.\-/]\s?(\d{2})[.\-/]\s?(\d{2})\.?\s*(\d{1,2}):(\d{2})/);
      if (m) return `${m[1]}-${m[2]}-${m[3]}T${m[4].padStart(2, '0')}:${m[5]}:00`;
      return null;
    }
    if (kind === 'score') {
      // The score prints in a large font ("71/100"), whose wide digit spacing the
      // OCR often reads as separate tokens ("7 1 /100 Puntos") — the old regex then
      // captured just the "1" before "/100" and dropped it (< 10). Collapse spaces
      // first so the digits rejoin, then read the number before the slash.
      const c = raw.replace(/\s+/g, '');
      const m = c.match(/(\d{1,3})\/\d{2,3}/) || c.match(/^\D*(\d{2,3})\b/);
      if (m && +m[1] >= 10 && +m[1] <= 100) return +m[1];
      return null;
    }
    if (kind === 'signed') {
      let v = parseNum(raw, lo, hi, true, take);
      if (v !== null && v > 0 && /-\s*\d/.test(raw)) v = -v;
      return v;
    }
    if (kind === 'int') {
      const v = parseNum(raw, lo, hi, false, take);
      return v !== null ? Math.round(v) : null;
    }
    return parseNum(raw, lo, hi, false, take);
  }

  function finalize(out) {
    if (out.peso == null) out.peso = out.peso_hist;
    delete out.peso_hist;
    out.masa_musculoesqueletica = out.mme_hist ?? null;
    delete out.mme_hist;
    out.pct_grasa_corporal = out.pct_hist ?? null;
    delete out.pct_hist;

    const peso = out.peso, mg = out.masa_grasa;
    // % grasa corporal must equal masa_grasa / peso * 100. Fill it when missing AND
    // correct it when present but far off (a clipped read, e.g. 51.7 -> 7). peso and
    // masa_grasa are large, prominent numbers rarely misread, so two that agree beat
    // one value that was truncated in the small historial chart.
    if (peso && mg != null) {
      const derived = Math.round(mg / peso * 1000) / 10;
      const cur = out.pct_grasa_corporal;
      if (derived >= 2 && derived <= 75 && (cur == null || Math.abs(cur - derived) > 5)) {
        out.pct_grasa_corporal = derived;
      }
    }
    if (out.masa_grasa == null && peso && out.pct_grasa_corporal) {
      out.masa_grasa = Math.round(peso * out.pct_grasa_corporal / 10) / 10;
    }
    if (out.masa_libre_grasa == null && peso && out.masa_grasa) {
      out.masa_libre_grasa = Math.round((peso - out.masa_grasa) * 10) / 10;
    }
    if (peso && out.altura_medida) {
      const h = out.altura_medida / 100;
      out.imc = Math.round(peso / (h * h) * 10) / 10;
    } else {
      out.imc = null;
    }
    if (out.control_muscular == null) out.control_muscular = 0.0;
    for (const k of Object.keys(out)) if (out[k] === undefined) out[k] = null;
    return out;
  }

  /**
   * Extract all InBody fields from a rendered page.
   * @param pageGray  {data, w, h} grayscale page (render at ~PAGE_W px wide)
   * @param session   ONNX InferenceSession for the PP-OCR rec model
   * @param charset   from buildCharset()
   * @param makeTensor (data, dims) => ort.Tensor  (runtime-specific ctor)
   */
  async function extractFromGray(pageGray, session, charset, makeTensor, onProgress) {
    const { w: W, h: H } = pageGray;
    const out = {};
    const fields = Object.keys(BOXES);
    for (let i = 0; i < fields.length; i++) {
      const field = fields[i];
      const [x1, y1, x2, y2, kind, take] = BOXES[field];
      let crop = cropGray(pageGray, Math.floor(x1 * W), Math.floor(y1 * H),
                          Math.floor(x2 * W), Math.floor(y2 * H));
      if (take === 'last') {
        const chunk = rightmostChunk(crop);
        if (chunk) crop = chunk;
      }
      if (crop.w < 900) { // bilinear upscale: small crops need >=3x for clean strokes
        const f = Math.min(4, Math.ceil(900 / crop.w));
        crop = resizeGray(crop, crop.w * f, crop.h * f);
      }
      const tight = tightTextCrop(crop) || crop;
      let raw = '';
      try {
        const { data, dims } = toTensorData(tight);
        const feeds = {};
        feeds[session.inputNames[0]] = makeTensor(data, dims);
        const res = await session.run(feeds);
        const t = res[session.outputNames[0]];
        raw = ctcDecode(t.data, t.dims, charset);
      } catch (e) { /* leave raw empty -> field null */ }
      out[field] = parseField(field, raw, kind, take);
      if (onProgress) onProgress(i + 1, fields.length);
    }
    return finalize(out);
  }

  const InBodyOCR = {
    PAGE_W, BOXES, RANGES,
    grayFromRGBA, cropGray, resizeGray, tightTextCrop, rightmostChunk,
    buildCharset, toTensorData, ctcDecode, parseNum, parseField, finalize,
    extractFromGray,
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = InBodyOCR;
  else root.InBodyOCR = InBodyOCR;
})(typeof self !== 'undefined' ? self : globalThis);
