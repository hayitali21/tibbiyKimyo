"use strict";
/* Tibbiy Kimyo — virtual laboratoriya dvijogi
   Probirka/kolba sahnasi, reaktiv tomizish, choʻkma, rang oʻzgarishi, qizdirish,
   titrlash moduli, nazorat savollari, ball va hisobot. */

const TK = (() => {
  const { el, clamp, f1, shuf, toast, modal, closeModal } = LabUI;
  let L, S, sceneEl, panelEl, raf = 0, lastT = 0;

  /* ================= RANG YORDAMCHILARI ================= */
  const CN = {
    clear: "rgba(225,240,245,.35)", water: "rgba(200,228,240,.45)", white: "rgba(250,250,250,.95)"
  };
  function pc(c) {
    if (c == null || c === "none") return [255, 255, 255, 0];
    if (CN[c]) c = CN[c];
    c = String(c).trim();
    if (c[0] === "#") {
      let h = c.slice(1);
      if (h.length === 3 || h.length === 4) h = h.split("").map(x => x + x).join("");
      const n = parseInt(h.slice(0, 6), 16);
      return [n >> 16 & 255, n >> 8 & 255, n & 255, h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1];
    }
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (m) { const p = m[1].split(",").map(Number); return [p[0], p[1], p[2], p[3] ?? 1]; }
    return [255, 255, 255, 1];
  }
  const cs = a => `rgba(${a[0] | 0},${a[1] | 0},${a[2] | 0},${(+a[3]).toFixed(3)})`;
  function mix(a, b, t) { a = pc(a); b = pc(b); return cs(a.map((v, i) => v + (b[i] - v) * t)); }
  function near(a, b) { a = pc(a); b = pc(b); return a.every((v, i) => Math.abs(v - b[i]) < (i === 3 ? .004 : .6)); }
  function seeded(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
  function hash(str) { let h = 7; for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) % 99991; return h; }

  /* ================= HOLAT ================= */
  function freshVessel(v) {
    const base = { c: "rgba(255,255,255,0)", lvl: 0, turb: 0, tc: "#f4f4f2", ppt: null, pptA: 0, layer: null, layerH: 0,
      mirror: 0, bubbles: false, heat: false, temp: null, beam: false, bath: null, foam: 0, bag: null, smell: false };
    const o = Object.assign(base, v.init || {});
    if (o.ppt && typeof o.ppt === "string") o.ppt = { c: o.ppt, amt: 1 };
    o.pptA = o.ppt ? o.ppt.amt : 0;
    o.settle = o.ppt ? 1 : 0;
    const d = Object.assign({}, o);
    return { id: v.id, type: v.type || "tube", label: v.label || "", sub: v.sub || "", t: o, d, speed: 1.2 };
  }
  function stageState(st, i) {
    const s = { i, step: 0, pen: 0, done: false, obs: [], vessels: {}, sel: null, hint: false, extra: {} };
    (st.vessels || []).forEach(v => { s.vessels[v.id] = freshVessel(v); });
    if (st.type === "titr") {
      s.truth = st.gen ? st.gen() : [];
      s.V = 0; s.rep = 0; s.rec = []; s.recCur = {}; s.marksDone = 0; s.titrPts = 0;
    }
    if (st.custom && st.custom.init) st.custom.init(s, api);
    return s;
  }

  /* ================= GEOMETRIYA ================= */
  const BENCH = 470;
  const GEO = {
    tube:     { w: 52,  h: 235, gap: 118 },
    flask:    { w: 132, h: 175, gap: 175 },
    beaker:   { w: 124, h: 150, gap: 170 },
    dialyzer: { w: 176, h: 175, gap: 225 },
    dish:     { w: 170, h: 42,  gap: 210 },
    column:   { w: 40,  h: 230, gap: 140 }
  };
  function layout(st) {
    let vs = st.vessels || [];
    const pos = {};
    if (st.type === "titr") { const fid = st.flaskId || "f"; pos[fid] = 380; vs = vs.filter(v => v.id !== fid); }
    let total = 0;
    vs.forEach(v => { total += (GEO[v.type || "tube"] || GEO.tube).gap; });
    const xMin = st.type === "titr" ? 590 : 70, xMax = 940;
    let x = (xMin + xMax) / 2 - total / 2;
    vs.forEach(v => { const g = GEO[v.type || "tube"] || GEO.tube; pos[v.id] = x + g.gap / 2; x += g.gap; });
    return pos;
  }
  function shape(type, x, lift) {
    const g = GEO[type] || GEO.tube;
    const b = BENCH - 12 - lift;
    if (type === "tube") {
      const w = g.w, top = b - g.h, r = w / 2;
      const out = `M${x - r} ${top} L${x - r} ${b - r} A${r} ${r} 0 0 0 ${x + r} ${b - r} L${x + r} ${top}`;
      const ri = r - 3.5;
      const inn = `M${x - ri} ${top + 4} L${x - ri} ${b - r} A${ri} ${ri} 0 0 0 ${x + ri} ${b - r} L${x + ri} ${top + 4} Z`;
      return { out, inn, top: top + 6, bot: b - 3.5, l: x - ri, r: x + ri, rim: `M${x - r - 4} ${top} L${x + r + 4} ${top}`, cx: x, base: b };
    }
    if (type === "flask") {
      const W = g.w / 2, top = b - g.h, nw = 17, sh = b - 88;
      const out = `M${x - nw} ${top} L${x - nw} ${sh} L${x - W} ${b - 8} Q${x - W} ${b} ${x - W + 9} ${b} L${x + W - 9} ${b} Q${x + W} ${b} ${x + W} ${b - 8} L${x + nw} ${sh} L${x + nw} ${top}`;
      const i = 4;
      const inn = `M${x - nw + i} ${top + 4} L${x - nw + i} ${sh + 2} L${x - W + i + 2} ${b - 9} Q${x - W + i + 2} ${b - i} ${x - W + 12} ${b - i} L${x + W - 12} ${b - i} Q${x + W - i - 2} ${b - i} ${x + W - i - 2} ${b - 9} L${x + nw - i} ${sh + 2} L${x + nw - i} ${top + 4} Z`;
      return { out, inn, top: top + 30, bot: b - i, l: x - W, r: x + W, rim: `M${x - nw - 5} ${top} L${x + nw + 5} ${top}`, cx: x, base: b, fillTop: sh - 10 };
    }
    if (type === "beaker" || type === "dialyzer") {
      const W = g.w / 2, top = b - g.h;
      const out = `M${x - W} ${top} L${x - W} ${b - 6} Q${x - W} ${b} ${x - W + 6} ${b} L${x + W - 6} ${b} Q${x + W} ${b} ${x + W} ${b - 6} L${x + W} ${top}`;
      const inn = `M${x - W + 4} ${top + 4} L${x - W + 4} ${b - 6} Q${x - W + 4} ${b - 4} ${x - W + 9} ${b - 4} L${x + W - 9} ${b - 4} Q${x + W - 4} ${b - 4} ${x + W - 4} ${b - 6} L${x + W - 4} ${top + 4} Z`;
      return { out, inn, top: top + 14, bot: b - 4, l: x - W, r: x + W, rim: `M${x - W - 6} ${top} L${x + W + 2} ${top}`, cx: x, base: b };
    }
    if (type === "dish") {
      const W = g.w / 2, top = b - g.h;
      const out = `M${x - W} ${top} Q${x - W + 10} ${b} ${x} ${b} Q${x + W - 10} ${b} ${x + W} ${top}`;
      const inn = `M${x - W + 5} ${top + 2} Q${x - W + 14} ${b - 4} ${x} ${b - 4} Q${x + W - 14} ${b - 4} ${x + W - 5} ${top + 2} Z`;
      return { out, inn, top: top + 4, bot: b - 4, l: x - W, r: x + W, rim: `M${x - W - 3} ${top} L${x + W + 3} ${top}`, cx: x, base: b };
    }
    if (type === "column") {
      const r = g.w / 2, top = b - g.h - 40, bot = b - 70;
      const out = `M${x - r} ${top} L${x - r} ${bot} L${x - 5} ${bot + 22} L${x + 5} ${bot + 22} L${x + r} ${bot} L${x + r} ${top}`;
      const inn = `M${x - r + 4} ${top + 4} L${x - r + 4} ${bot} L${x - 3} ${bot + 18} L${x + 3} ${bot + 18} L${x + r - 4} ${bot} L${x + r - 4} ${top + 4} Z`;
      return { out, inn, top: top + 6, bot: bot + 2, l: x - r, r: x + r, rim: `M${x - r - 5} ${top} L${x + r + 5} ${top}`, cx: x, base: b, colBot: bot };
    }
  }

  /* ================= IDISH CHIZISH ================= */
  function vesselSVG(V, x, time, opts = {}) {
    const d = V.d;
    const lift = d.heat ? 34 : 0;
    const g = shape(V.type, x, lift);
    const id = V.id, cid = "cl_" + id;
    const H = g.bot - g.top;
    const ly = g.bot - clamp(d.lvl, 0, 1) * H;
    let s = `<g class="clk vessel${S.hintV && S.hintV.includes(id) ? " glow" : ""}" data-v="${id}">`;
    s += `<clipPath id="${cid}"><path d="${g.inn}"/></clipPath>`;
    // suv hammomi / muz
    if (d.bath) {
      const hot = d.bath === "hot", w = Math.max(90, (g.r - g.l) + 46);
      s += `<rect x="${x - w / 2}" y="${g.base - 110}" width="${w}" height="${110}" rx="8" fill="${hot ? "rgba(255,170,120,.28)" : "rgba(170,220,255,.38)"}" stroke="${hot ? "#d9825b" : "#79b6d9"}" stroke-width="2"/>`;
      if (!hot) for (let k = 0; k < 4; k++) s += `<rect x="${x - w / 2 + 8 + k * (w - 20) / 4}" y="${g.base - 30 - (k % 2) * 34}" width="16" height="16" rx="3" fill="rgba(235,248,255,.9)" stroke="#a7d0e8" transform="rotate(${k * 17} ${x} ${g.base - 40})"/>`;
      s += `<text x="${x + w / 2 - 6}" y="${g.base - 96}" text-anchor="end" font-size="13" font-weight="700" fill="${hot ? "#a44d25" : "#2f6f98"}">${hot ? (d.temp || 37) + " °C" : "0 °C"}</text>`;
    }
    s += `<path d="${g.inn}" fill="rgba(255,255,255,.18)"/>`;
    s += `<g clip-path="url(#${cid})">`;
    if (d.lvl > 0.003) {
      const lc = pc(d.c);
      s += `<rect x="${g.l - 4}" y="${ly}" width="${g.r - g.l + 8}" height="${g.bot - ly + 6}" fill="${d.c}"/>`;
      if (lc[3] > .05) s += `<rect x="${g.l - 4}" y="${ly}" width="${g.r - g.l + 8}" height="3" fill="rgba(255,255,255,.35)"/>`;
      if (d.turb > .01) s += `<rect x="${g.l - 4}" y="${ly}" width="${g.r - g.l + 8}" height="${g.bot - ly + 6}" fill="${d.tc}" opacity="${(d.turb * .85).toFixed(3)}"/>`;
      if (d.layerH > .002 && d.layer) s += `<rect x="${g.l - 4}" y="${ly}" width="${g.r - g.l + 8}" height="${d.layerH * H}" fill="${d.layer}"/>`;
      if (d.foam > .01) {
        for (let k = 0; k < 9; k++) s += `<circle cx="${g.l + (k + .5) * (g.r - g.l) / 9}" cy="${ly - 2 - (k % 3) * 3}" r="${4 + (k % 3)}" fill="rgba(255,255,255,${(.8 * d.foam).toFixed(2)})"/>`;
      }
      // choʻkma
      if (d.ppt && d.pptA > .01) {
        const rnd = seeded(hash(id) + 11), n = 34, st = d.settle;
        const heap = clamp(d.pptA, 0, 1.4) * Math.min(28, H * .22) * st;
        for (let k = 0; k < n; k++) {
          const px = g.l + 4 + rnd() * (g.r - g.l - 8);
          const py0 = ly + 6 + rnd() * Math.max(4, g.bot - ly - 10);
          const py1 = g.bot - 2 - rnd() * Math.max(3, heap);
          const py = py0 + (py1 - py0) * st;
          s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(1.6 + rnd() * 2.2).toFixed(1)}" fill="${d.ppt.c}" opacity="${(.9 * Math.min(1, d.pptA)).toFixed(2)}"/>`;
        }
        if (heap > 1) s += `<path d="M${g.l} ${g.bot + 4} L${g.l} ${g.bot - heap * .55} Q${(g.l + g.r) / 2} ${g.bot - heap * 1.25} ${g.r} ${g.bot - heap * .55} L${g.r} ${g.bot + 4} Z" fill="${d.ppt.c}" opacity="${Math.min(1, d.pptA).toFixed(2)}"/>`;
      }
      // pufakchalar
      if (d.bubbles) {
        const rnd = seeded(hash(id) + 5);
        for (let k = 0; k < 9; k++) {
          const sp = 30 + rnd() * 40, ph = rnd() * 1000;
          const yy = g.bot - ((time / 1000 * sp + ph) % Math.max(10, g.bot - ly));
          s += `<circle cx="${(g.l + 5 + rnd() * (g.r - g.l - 10)).toFixed(1)}" cy="${yy.toFixed(1)}" r="${(1.5 + rnd() * 2).toFixed(1)}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1"/>`;
        }
      }
      // Tindal nuri
      if (S.laser && d.beam) {
        const by = clamp(BENCH - 80, ly + 10, g.bot - 8);
        s += `<linearGradient id="tg_${id}" x1="0" x2="1"><stop offset="0" stop-color="#ff6b3d"/><stop offset=".5" stop-color="#ffb627"/><stop offset="1" stop-color="#ffe36e"/></linearGradient>`;
        s += `<polygon points="${g.l - 4},${by - 2} ${g.r + 4},${by - 11} ${g.r + 4},${by + 11} ${g.l - 4},${by + 2}" fill="url(#tg_${id})" opacity="${(.78 + .12 * Math.sin(time / 180)).toFixed(2)}"/>`;
      }
    }
    // kumush koʻzgu
    if (d.mirror > .01) {
      s += `<linearGradient id="mg_${id}" x1="0" x2="1"><stop offset="0" stop-color="#8d949b"/><stop offset=".35" stop-color="#f4f7fa"/><stop offset=".55" stop-color="#aeb6bd"/><stop offset="1" stop-color="#e9eef2"/></linearGradient>`;
      s += `<rect x="${g.l - 4}" y="${ly - 8}" width="${g.r - g.l + 8}" height="${g.bot - ly + 14}" fill="url(#mg_${id})" opacity="${(d.mirror * .92).toFixed(2)}"/>`;
    }
    s += `</g>`;
    // dializ xaltachasi
    if (V.type === "dialyzer" && d.bag) {
      const bx = x, bt = g.top - 40, bb = g.bot - 30;
      s += `<line x1="${bx - 60}" y1="${bt - 6}" x2="${bx + 60}" y2="${bt - 6}" stroke="#7b6a52" stroke-width="5" stroke-linecap="round"/>`;
      s += `<path d="M${bx - 22} ${bt} L${bx - 30} ${bb - 18} Q${bx} ${bb + 8} ${bx + 30} ${bb - 18} L${bx + 22} ${bt} Z" fill="${d.bag}" stroke="rgba(120,140,150,.9)" stroke-width="2"/>`;
      if (d.bagTurb) s += `<path d="M${bx - 22} ${bt} L${bx - 30} ${bb - 18} Q${bx} ${bb + 8} ${bx + 30} ${bb - 18} L${bx + 22} ${bt} Z" fill="${d.tcBag || "#fff"}" opacity="${(d.bagTurb * .7).toFixed(2)}"/>`;
      s += `<path d="M${bx - 22} ${bt} Q${bx} ${bt - 10} ${bx + 22} ${bt}" fill="none" stroke="rgba(120,140,150,.9)" stroke-width="2"/>`;
    }
    // kolonka (kationit)
    if (V.type === "column") {
      const resTop = g.top + (g.colBot - g.top) * .32;
      const rnd = seeded(hash(id));
      s += `<g clip-path="url(#${cid})">`;
      for (let k = 0; k < 160; k++) s += `<circle cx="${(g.l + 2 + rnd() * (g.r - g.l - 4)).toFixed(1)}" cy="${(resTop + rnd() * (g.colBot - resTop)).toFixed(1)}" r="3" fill="${d.resin || "#b9772d"}" opacity=".9"/>`;
      s += `</g>`;
      s += `<rect x="${x - 14}" y="${g.colBot + 24}" width="28" height="9" rx="3" fill="#2e4d53"/>`;
      s += `<line x1="${x}" y1="${g.colBot + 33}" x2="${x}" y2="${g.colBot + 48}" stroke="rgba(140,170,180,.9)" stroke-width="4"/>`;
      if (d.flow) for (let k = 0; k < 3; k++) { const yy = g.colBot + 50 + ((time / 9 + k * 12) % 34); s += `<circle cx="${x}" cy="${yy}" r="2.6" fill="rgba(160,210,240,.9)"/>`; }
      // ushlagich
      s += `<rect x="${x + 40}" y="${g.top - 50}" width="8" height="${BENCH - g.top + 40}" fill="#5b6b70"/><rect x="${x + 4}" y="${g.top + 30}" width="44" height="7" fill="#5b6b70"/>`;
    }
    s += `<path d="${g.out}" fill="none" stroke="rgba(110,140,150,.95)" stroke-width="2.4" stroke-linejoin="round"/>`;
    s += `<path d="${g.rim}" stroke="rgba(110,140,150,.95)" stroke-width="3" stroke-linecap="round"/>`;
    s += `<path d="M${g.l + 7} ${g.top + 6} L${g.l + 7} ${g.bot - 16}" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-linecap="round"/>`;
    // bugʻ
    if (d.temp >= 85 && !d.bath) {
      for (let k = 0; k < 3; k++) {
        const t = ((time / 1400) + k / 3) % 1;
        s += `<path d="M${x - 8 + k * 8} ${g.top - 8 - t * 50} q 6 -10 0 -20 q -6 -10 0 -20" fill="none" stroke="rgba(255,255,255,${(.7 * (1 - t)).toFixed(2)})" stroke-width="3" stroke-linecap="round"/>`;
      }
    }
    // spirt lampa
    if (d.heat) {
      const fy = g.base + 4;
      s += `<path d="M${x - 26} ${BENCH - 2} L${x - 22} ${BENCH - 40} L${x + 22} ${BENCH - 40} L${x + 26} ${BENCH - 2} Z" fill="#7aa7b5" stroke="#3e6570" stroke-width="2"/>`;
      s += `<rect x="${x - 5}" y="${BENCH - 50}" width="10" height="11" fill="#c9b27a"/>`;
      const f = 1 + .12 * Math.sin(time / 70) + .06 * Math.sin(time / 31);
      s += `<path d="M${x} ${fy - 4 - 6 * f} Q${x + 10} ${BENCH - 56} ${x} ${BENCH - 52} Q${x - 10} ${BENCH - 56} ${x} ${fy - 4 - 6 * f}" fill="#ffb347" opacity=".9" transform="translate(0 ${-(f - 1) * 4})"/>`;
      s += `<path d="M${x} ${fy + 4} Q${x + 5} ${BENCH - 56} ${x} ${BENCH - 53} Q${x - 5} ${BENCH - 56} ${x} ${fy + 4}" fill="#5fb3ff" opacity=".8"/>`;
    }
    // termometr yozuvi
    if (d.temp != null && !d.bath) s += `<text x="${x}" y="${g.top - (d.temp >= 85 ? 70 : 14)}" text-anchor="middle" font-size="13" font-weight="800" fill="#a33d1f">${Math.round(d.temp)} °C</text>`;
    if (d.smell) s += `<text x="${x + (g.r - g.l) / 2 + 6}" y="${g.top + 4}" font-size="22">👃</text>`;
    // yorliq
    if (!opts.noLabel) {
      s += `<text x="${x}" y="${BENCH + 26}" text-anchor="middle" font-size="14.5" font-weight="800" fill="#132629">${V.label}</text>`;
      if (V.sub) s += `<text x="${x}" y="${BENCH + 44}" text-anchor="middle" font-size="12" fill="#3d575b">${V.sub}</text>`;
    }
    s += `</g>`;
    return s;
  }

  /* ================= SAHNA ================= */
  function bgSVG() {
    let s = `<defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8e6e3"/><stop offset="1" stop-color="#b9cecb"/></linearGradient>
      <linearGradient id="bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#36565c"/><stop offset="1" stop-color="#1d3337"/></linearGradient>
      <filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity=".25"/></filter>
    </defs>
    <rect width="1000" height="600" fill="url(#wall)"/>`;
    for (let x = 0; x < 1000; x += 50) s += `<line x1="${x}" y1="0" x2="${x}" y2="${BENCH}" stroke="rgba(255,255,255,.22)"/>`;
    for (let y = 0; y < BENCH; y += 50) s += `<line x1="0" y1="${y}" x2="1000" y2="${y}" stroke="rgba(255,255,255,.22)"/>`;
    s += `<rect x="0" y="${BENCH}" width="1000" height="${600 - BENCH}" fill="url(#bench)"/>`;
    s += `<rect x="0" y="${BENCH}" width="1000" height="6" fill="#5d8187"/>`;
    s += `<rect x="0" y="${BENCH + 6}" width="1000" height="70" fill="rgba(255,255,255,.88)"/>`;
    return s;
  }
  function shelfGeo(st) { return st.type === "titr" ? [760, 420] : [500, 900]; }
  function shelfSVG(st, s0) {
    const R = st.reagents || [];
    if (!R.length) return "";
    const [cx, span] = shelfGeo(st), n = R.length, w = Math.min(108, span / n), x0 = cx - (n * w) / 2;
    let s = `<rect x="${x0 - 14}" y="126" width="${n * w + 28}" height="10" rx="3" fill="#6b5a44"/><rect x="${x0 - 14}" y="136" width="${n * w + 28}" height="5" fill="#4f402f"/>`;
    const need = curNeed();
    R.forEach((r, i) => {
      const x = x0 + w * i + w / 2, sel = s0.sel === r.id;
      const glow = S.hintR === r.id;
      s += `<g class="clk bottle${glow ? " glow" : ""}" data-r="${r.id}" transform="translate(${x} ${sel ? -12 : 0})">`;
      s += `<rect x="-17" y="62" width="34" height="64" rx="7" fill="${r.glass || "rgba(235,245,248,.75)"}" stroke="${sel ? "#e89b3c" : "#5f7d84"}" stroke-width="${sel ? 3.5 : 2}"/>`;
      s += `<rect x="-14" y="${126 - 40}" width="28" height="37" rx="5" fill="${r.c || "rgba(210,232,240,.6)"}"/>`;
      s += `<rect x="-8" y="48" width="16" height="16" rx="3" fill="${r.cap || "#2d4f56"}"/>`;
      s += `<rect x="-15" y="76" width="30" height="15" rx="2" fill="#fff" opacity=".92"/>`;
      s += `<text x="0" y="87.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#132629">${r.tag || ""}</text>`;
      s += `<text x="0" y="158" text-anchor="middle" font-size="${r.name.length > 14 ? 10.5 : 12}" font-weight="700" fill="#16353a">${r.name}</text>`;
      if (r.conc) s += `<text x="0" y="173" text-anchor="middle" font-size="10.5" fill="#3d575b">${r.conc}</text>`;
      s += `</g>`;
    });
    return s;
  }
  function rackSVG(st, pos) {
    const tubes = (st.vessels || []).filter(v => (v.type || "tube") === "tube");
    if (!tubes.length) return "";
    const xs = tubes.map(v => pos[v.id]);
    const a = Math.min(...xs) - 50, b = Math.max(...xs) + 50;
    return `<rect x="${a}" y="${BENCH - 150}" width="${b - a}" height="12" rx="3" fill="#a77b4f" filter="url(#sh)"/>
      <rect x="${a}" y="${BENCH - 38}" width="${b - a}" height="10" rx="3" fill="#8e6640"/>
      <rect x="${a}" y="${BENCH - 150}" width="10" height="150" fill="#8e6640"/><rect x="${b - 10}" y="${BENCH - 150}" width="10" height="150" fill="#8e6640"/>`;
  }
  function laserSVG(st) {
    if (!S.laser) return "";
    return `<rect x="18" y="${BENCH - 93}" width="46" height="26" rx="5" fill="#1f2f33"/><circle cx="64" cy="${BENCH - 80}" r="4" fill="#ff5252"/>
      <line x1="66" y1="${BENCH - 80}" x2="990" y2="${BENCH - 80}" stroke="#ff4d4d" stroke-width="1.3" opacity=".55"/>`;
  }


  /* Telefonda sahnani tarkibga moslab yaqinlashtirish (viewBox) */
  let VB = { x: 0, y: 0, w: 1000, h: 600 };
  function fitView(st) {
    const full = { x: 0, y: 0, w: 1000, h: 600 };
    const r = sceneEl.getBoundingClientRect();
    if (!st || st.custom || r.width >= 700 || r.width < 50 || r.height < 50) return full;
    let a = 1000, b = 0;
    const R = st.reagents || [];
    if (R.length) {
      const [cx, span] = shelfGeo(st), w = Math.min(108, span / R.length);
      a = Math.min(a, cx - R.length * w / 2 - 16); b = Math.max(b, cx + R.length * w / 2 + 16);
    }
    const pos = layout(st);
    (st.vessels || []).forEach(v => {
      const g = GEO[v.type || "tube"] || GEO.tube, half = Math.max(g.w / 2 + 12, (v.type || "tube") === "tube" ? 52 : 0, 50);
      a = Math.min(a, pos[v.id] - half); b = Math.max(b, pos[v.id] + half);
    });
    if (st.type === "titr") { a = Math.min(a, 380 - 180); b = Math.max(b, 380 + 70); }
    if (st.laser) a = Math.min(a, 14);
    const y0 = 42, y1 = BENCH + 58;
    const H = y1 - y0, asp = r.width / r.height;
    let W = Math.max(b - a + 40, H * asp);
    W = Math.min(1000, W);
    let h = W / asp; if (h < H) h = H; if (h > 600) h = 600;
    let x = (a + b) / 2 - W / 2; x = clamp(x, 0, 1000 - W);
    let y = (y0 + y1) / 2 - h / 2; y = clamp(y, 0, 600 - h);
    return { x, y, w: W, h };
  }
  function sceneSVG(time) {
    const st = L.stages[S.cur];
    if (!st) return reportScene();
    const s0 = S.st[S.cur];
    let s = bgSVG();
    if (st.custom && st.custom.scene) return s + st.custom.scene(s0, api, time) + animSVG(time);
    s += shelfSVG(st, s0);
    const pos = layout(st);
    if (st.type === "titr") s += buretteSVG(st, s0, time);
    s += rackSVG(st, pos);
    (st.vessels || []).forEach(v => { s += vesselSVG(s0.vessels[v.id], pos[v.id], time); });
    if (st.laser) s += laserSVG(st);
    s += animSVG(time);
    if (st.caption && VB.w >= 1000) s += `<rect x="${VB.x + 12}" y="${VB.y + 10}" width="${Math.min(VB.w - 24, 34 + st.caption.length * 8.9)}" height="30" rx="8" fill="rgba(15,46,51,.82)"/><text x="${VB.x + 26}" y="${VB.y + 30}" font-size="14" font-weight="700" fill="#fff">${st.caption}</text>`;
    return s;
  }
  function reportScene() {
    let s = bgSVG();
    const g = grade();
    s += `<text x="500" y="200" text-anchor="middle" font-size="40" font-weight="800" fill="#132629">${L.short || "Laboratoriya"} yakuni</text>`;
    s += `<text x="500" y="270" text-anchor="middle" font-size="76" font-weight="800" fill="${g.total >= 86 ? "#1f9d6b" : g.total >= 71 ? "#e89b3c" : "#d64545"}">${g.total} ball</text>`;
    s += `<text x="500" y="320" text-anchor="middle" font-size="18" fill="#3d575b">Tajriba ${g.proc}/45 · Savollar ${g.qs}/30 · Test ${g.qz}/25</text>`;
    return s;
  }

  /* ================= TITRLASH ================= */
  function buretteSVG(st, s0, time) {
    const x = 380, top = 40, bot = 360, max = st.maxV || 25;
    const frac = clamp(1 - s0.V / max, 0, 1);
    let s = `<rect x="${x + 50}" y="20" width="9" height="${BENCH - 20}" fill="#5b6b70"/><rect x="${x + 8}" y="70" width="52" height="8" fill="#5b6b70"/><rect x="${x + 8}" y="300" width="52" height="8" fill="#5b6b70"/>`;
    s += `<rect x="${x - 9}" y="${top}" width="18" height="${bot - top}" rx="3" fill="rgba(240,248,250,.55)" stroke="#6f8d94" stroke-width="2"/>`;
    const lt = top + 6 + (1 - frac) * (bot - top - 12);
    s += `<rect x="${x - 6}" y="${lt}" width="12" height="${bot - 3 - lt}" fill="${st.burette.c}"/>`;
    for (let k = 0; k <= 10; k++) { const yy = top + 6 + k * (bot - top - 12) / 10; s += `<line x1="${x - 9}" y1="${yy}" x2="${x - 1}" y2="${yy}" stroke="#36565c" stroke-width="1"/><text x="${x - 13}" y="${yy + 3.5}" text-anchor="end" font-size="9.5" fill="#36565c">${f1(max * k / 10, max < 10 ? 1 : 0)}</text>`; }
    s += `<path d="M${x - 9} ${bot} L${x - 3} ${bot + 22} L${x + 3} ${bot + 22} L${x + 9} ${bot}" fill="rgba(240,248,250,.6)" stroke="#6f8d94" stroke-width="2"/>`;
    s += `<rect x="${x - 15}" y="${bot + 4}" width="30" height="8" rx="3" fill="#2d4f56"/>`;
    s += `<line x1="${x}" y1="${bot + 22}" x2="${x}" y2="${bot + 34}" stroke="#6f8d94" stroke-width="3"/>`;
    if (S.dripUntil > time) { const t = ((time / 260) % 1); s += `<circle cx="${x}" cy="${bot + 36 + t * 36}" r="3.2" fill="${st.burette.c}" stroke="rgba(0,0,0,.2)"/>`; }
    s += `<text x="${x}" y="${top - 10}" text-anchor="middle" font-size="13" font-weight="800" fill="#132629">${st.burette.name}</text>`;
    s += `<rect x="${x - 170}" y="${bot - 70}" width="74" height="40" rx="8" fill="#10292d"/><text x="${x - 133}" y="${bot - 44}" text-anchor="middle" font-size="18" font-weight="800" font-family="JetBrains Mono,monospace" fill="#7dffd0">${s0.V.toFixed(2).replace(".", ",")}</text><text x="${x - 133}" y="${bot - 76}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#36565c">V, ml</text>`;
    return s;
  }
  function titrFlaskColor(st, s0) { return st.colorAt(s0.V, s0.truth, s0); }
  function titrAdd(dv) {
    const st = L.stages[S.cur], s0 = S.st[S.cur];
    if (s0.step < (st.steps || []).length) { toast("Avval tayyorgarlik qadamlarini bajaring", "warn"); SFX.play("warn"); return; }
    if (allMarksDone(st, s0)) { toast("Bu parallel tugadi — «Keyingi parallel» tugmasini bosing", "warn"); return; }
    const max = st.maxV || 25;
    s0.V = clamp(+(s0.V + dv).toFixed(2), 0, max);
    const fv = s0.vessels[st.flaskId || "f"];
    fv.t.c = titrFlaskColor(st, s0);
    fv.t.lvl = clamp((st.flaskLvl || .3) + s0.V / max * .25, 0, .9);
    fv.speed = 3;
    S.dripUntil = performance.now() + Math.min(1600, 300 + dv * 600);
    SFX.play(dv >= .5 ? "pour" : "drip");
    kick(); renderPanel();
  }
  function allMarksDone(st, s0) { return (st.marks || []).every(m => s0.recCur[m.id] != null); }
  function titrMark(mid) {
    const st = L.stages[S.cur], s0 = S.st[S.cur];
    if (s0.recCur[mid] != null) return;
    const mi = st.marks.findIndex(m => m.id === mid);
    // oldingi belgi qayd etilmagan boʻlsa
    if (mi > 0 && s0.recCur[st.marks[mi - 1].id] == null) { toast("Avval oldingi oʻtish nuqtasini qayd eting", "warn"); return; }
    const truth = s0.truth[mi], err = Math.abs(s0.V - truth), tol = st.tol || .15;
    s0.recCur[mid] = s0.V;
    let p = 0;
    if (err <= tol) { p = 1; toast(`✓ Aniq! ${f1(s0.V, 2)} ml — rang oʻtish nuqtasi toʻgʻri topildi`, "ok"); SFX.play("ok"); }
    else if (s0.V < truth) { p = 0; toast(`Erta qayd etildi: rang hali toʻliq oʻzgarmagan edi (≈${f1(truth, 2)} ml boʻlishi kerak edi)`, "err"); SFX.play("err"); }
    else if (err <= tol * 3) { p = .5; toast(`Biroz oʻtib ketdi (${f1(s0.V, 2)} ml). Oxirida tomchilab qoʻshing`, "warn"); SFX.play("warn"); }
    else { p = 0; toast(`Titrlash ancha oʻtib ketdi (≈${f1(truth, 2)} ml edi)`, "err"); SFX.play("err"); }
    s0.titrPts += p;
    if (allMarksDone(st, s0)) {
      s0.rec.push(Object.assign({}, s0.recCur));
      if (s0.rec.length >= (st.reps || 1)) finishStage(s0);
    }
    renderPanel();
  }
  function titrNextRep() {
    const st = L.stages[S.cur], s0 = S.st[S.cur];
    s0.recCur = {}; s0.V = 0; s0.rep++;
    s0.truth = st.gen ? st.gen(s0.truth) : s0.truth;
    (st.vessels || []).forEach(v => { s0.vessels[v.id] = freshVessel(v); });
    const fv = s0.vessels[st.flaskId || "f"];
    if (st.afterPrep) Object.assign(fv.t, st.afterPrep); Object.assign(fv.d, fv.t);
    SFX.play("splash"); toast(`${s0.rec.length + 1}-parallel: kolba yangidan tayyorlandi, byuretka 0 ga keltirildi`, "ok");
    kick(); renderPanel();
  }

  /* ================= AMALLAR ================= */
  const TOOLS = {
    heat: { n: "🔥 Qizdirish", sfx: "heat" }, shake: { n: "🫨 Chayqatish", sfx: "shake" }, stir: { n: "🥄 Aralashtirish", sfx: "stir" },
    wait: { n: "⏱ Kutish", sfx: "tick" }, bath: { n: "♨️ Suv hammomi", sfx: "heat" }, ice: { n: "🧊 Muzga qoʻyish", sfx: "splash" },
    cool: { n: "🚰 Sovutish", sfx: "splash" }, laser: { n: "🔦 Lazer", sfx: "beep" }, sample: { n: "🧫 Namuna olish", sfx: "pipette" },
    filter: { n: "🧻 Filtrlash", sfx: "pour" }, smell: { n: "👃 Hidlash", sfx: "whoosh" }, boil: { n: "♨️ Qaynatish", sfx: "boil" },
    flow: { n: "🚿 Kolonkadan oʻtkazish", sfx: "pour" }, burn: { n: "🔥 Yondirish", sfx: "heat" }
  };
  function curNeed() {
    const st = L.stages[S.cur]; if (!st || !st.steps) return null;
    const s0 = S.st[S.cur]; return st.steps[s0.step] || null;
  }
  function stepTargets(step) { return Array.isArray(step.v) ? step.v : [step.v]; }
  function select(kind, id) {
    const st = L.stages[S.cur], s0 = S.st[S.cur];
    if (S.busy) return;
    if (kind === "tool" && id === "laser") { S.laser = !S.laser; SFX.play("beep"); }
    s0.sel = s0.sel === id && kind !== "tool" ? null : id;
    s0.selKind = kind;
    SFX.play("click");
    const need = curNeed();
    if (kind === "tool" && id === "laser" && need && need.tool === "laser") { act(stepTargets(need)[0]); return; }
    renderPanel(); kick();
  }
  function act(vid) {
    const st = L.stages[S.cur], s0 = S.st[S.cur];
    if (S.busy || s0.done && st.type !== "titr") return;
    const need = curNeed();
    if (!s0.sel) { toast("Avval reaktiv yoki amalni tanlang, soʻng idishni bosing", "warn"); SFX.play("warn"); return; }
    if (!need) { toast("Bu tajribaning barcha qadamlari bajarildi", ""); return; }
    const okSel = (need.r && need.r === s0.sel) || (need.tool && need.tool === s0.sel);
    const okV = stepTargets(need).includes(vid);
    if (!okSel || !okV) {
      s0.pen++; SFX.play("err");
      const what = need.r ? (st.reagents.find(r => r.id === need.r) || {}).name : (TOOLS[need.tool] || {}).n;
      toast(!okSel ? `Notoʻgʻri tanlov. Hozir kerak: <b>${what}</b>` : `Bu idish emas. Qadamni oʻqing: «${need.t}»`, "err");
      renderPanel(); return;
    }
    S.hintV = null; S.hintR = null;
    const targets = stepTargets(need);
    const run = () => {
      targets.forEach(t => applyFx(s0, t, (need.fx && (need.fx[t] || need.fx["*"])) || {}, need));
      if (need.fxOther) Object.keys(need.fxOther).forEach(t => applyFx(s0, t, need.fxOther[t], need));
      s0.step++; s0.sel = need.keepSel ? s0.sel : null;
      if (need.obs || need.eq) { s0.obs.push({ t: need.obs || "", eq: need.eq || "" }); S.log.push({ st: S.cur, t: need.obs || need.t, eq: need.eq || "" }); }
      if (need.obs) toast("👁 " + need.obs, "ok", 4200);
      SFX.play(need.sfx2 || (need.obs ? "ok" : "click"));
      if (s0.step >= st.steps.length && st.type !== "titr") finishStage(s0);
      renderPanel(); kick();
    };
    if (need.r) pipetteAnim(need.r, targets[0], run, need);
    else { SFX.play(TOOLS[need.tool] ? TOOLS[need.tool].sfx : "click"); toolAnim(need, targets, run); }
  }
  function applyFx(s0, vid, fx, step) {
    const V = s0.vessels[vid]; if (!V) return;
    const t = V.t;
    V.speed = step.speed || 1.2;
    for (const k in fx) {
      if (k === "ppt") {
        if (fx.ppt === null) { t.ppt = null; t.pptA = 0; continue; }
        const p = typeof fx.ppt === "string" ? { c: fx.ppt, amt: 1 } : fx.ppt;
        if (!t.ppt) { V.d.settle = 0; V.d.ppt = { c: p.c }; V.d.pptA = 0; }
        t.ppt = { c: p.c, amt: p.amt ?? 1 }; t.pptA = p.amt ?? 1; t.settle = 1;
        V.d.ppt = { c: p.c };
      } else if (k === "dLvl") t.lvl = clamp(t.lvl + fx.dLvl, 0, 1);
      else t[k] = fx[k];
    }
    if (fx.layer) { t.layer = fx.layer; if (!V.d.layer) V.d.layer = fx.layer; }
    if (fx.heat === undefined && t.heat && !step.keepHeat) { t.heat = false; V.d.heat = false; }
    if (fx.label) V.label = fx.label;
    if (fx.sub) V.sub = fx.sub;
    // mantiqiy xossalar darhol
    ["bubbles", "beam", "bath", "smell", "bag", "flow", "resin"].forEach(k => { if (k in fx) V.d[k] = fx[k]; });
    if ("heat" in fx) V.d.heat = fx.heat;
  }

  /* ================= ANIMATSIYALAR ================= */
  function bottlePos(rid) {
    const st = L.stages[S.cur], R = st.reagents || [];
    const [cx, span] = shelfGeo(st), n = R.length, w = Math.min(108, span / n), x0 = cx - (n * w) / 2, i = R.findIndex(r => r.id === rid);
    return { x: x0 + w * i + w / 2, y: 70 };
  }
  function vesselTop(vid) {
    const st = L.stages[S.cur], pos = layout(st), V = S.st[S.cur].vessels[vid];
    const g = shape(V.type, pos[vid], V.d.heat ? 34 : 0);
    return { x: pos[vid], y: g.top - 18 };
  }
  function pipetteAnim(rid, vid, done, step) {
    S.busy = true;
    const a = bottlePos(rid), b = vesselTop(vid), r = (L.stages[S.cur].reagents || []).find(x => x.id === rid) || {};
    const pour = step.pour;
    S.anim = { kind: pour ? "pour" : "pip", a, b, c: r.c || "rgba(200,228,240,.8)", t0: performance.now(), dur: 1500 };
    SFX.play(pour ? "pour" : "pipette");
    setTimeout(() => { if (!pour) SFX.play("drip"); }, 750);
    setTimeout(() => { S.anim = null; S.busy = false; done(); }, 1500);
    kick();
  }
  function toolAnim(step, targets, done) {
    S.busy = true;
    const p = vesselTop(targets[0]);
    S.anim = { kind: "tool", tool: step.tool, b: p, t0: performance.now(), dur: step.tool === "wait" ? 1300 : 900, targets };
    setTimeout(() => { S.anim = null; S.busy = false; done(); }, S.anim.dur);
    kick();
  }
  function animSVG(time) {
    const A = S.anim; if (!A) return "";
    const t = clamp((time - A.t0) / A.dur, 0, 1);
    if (A.kind === "pip" || A.kind === "pour") {
      const m = t < .35 ? t / .35 : t < .8 ? 1 : 1 - (t - .8) / .2;
      const x = A.a.x + (A.b.x - A.a.x) * Math.min(1, m), y = A.a.y + (A.b.y - 60 - A.a.y) * Math.min(1, m);
      let s = "";
      if (A.kind === "pip") {
        s += `<g transform="translate(${x} ${y})" filter="url(#sh)"><rect x="-5" y="-62" width="10" height="20" rx="4" fill="#d9534f"/><rect x="-3.5" y="-44" width="7" height="52" rx="2" fill="rgba(240,250,252,.9)" stroke="#6f8d94"/><rect x="-2.2" y="-10" width="4.4" height="16" fill="${A.c}"/><path d="M-3.5 8 L0 22 L3.5 8 Z" fill="rgba(240,250,252,.9)" stroke="#6f8d94"/></g>`;
        if (t > .38 && t < .8) for (let k = 0; k < 3; k++) { const dt = ((t - .38) / .42 * 3 + k / 3) % 1; s += `<circle cx="${A.b.x}" cy="${A.b.y - 34 + dt * 46}" r="3.2" fill="${A.c}" stroke="rgba(0,0,0,.25)"/>`; }
      } else {
        const ang = t > .3 && t < .8 ? -62 : -10;
        s += `<g transform="translate(${x + 26} ${y - 10}) rotate(${ang})" filter="url(#sh)"><rect x="-14" y="-40" width="28" height="56" rx="5" fill="rgba(235,245,248,.85)" stroke="#5f7d84" stroke-width="2"/><rect x="-11" y="-6" width="22" height="20" rx="3" fill="${A.c}"/></g>`;
        if (t > .38 && t < .8) s += `<path d="M${A.b.x + 6} ${A.b.y - 52} Q${A.b.x} ${A.b.y - 30} ${A.b.x} ${A.b.y + 10}" stroke="${A.c}" stroke-width="5" fill="none" opacity=".85"/>`;
      }
      return s;
    }
    if (A.kind === "tool") {
      const ic = { heat: "🔥", shake: "🫨", stir: "🥄", wait: "⏱", bath: "♨️", ice: "🧊", cool: "🚰", sample: "🧫", filter: "🧻", smell: "👃", boil: "♨️", flow: "🚿", burn: "🔥", laser: "🔦" }[A.tool] || "✋";
      let s = `<text x="${A.b.x}" y="${A.b.y - 30 - Math.sin(t * Math.PI) * 18}" text-anchor="middle" font-size="44">${ic}</text>`;
      if (A.tool === "wait") s += `<rect x="${A.b.x - 50}" y="${A.b.y - 18}" width="100" height="8" rx="4" fill="rgba(0,0,0,.2)"/><rect x="${A.b.x - 50}" y="${A.b.y - 18}" width="${100 * t}" height="8" rx="4" fill="#e89b3c"/>`;
      return s;
    }
    return "";
  }
  /* displey qiymatlarini maqsadga yaqinlashtirish */
  function step(dt, time) {
    let moving = false;
    const st = L.stages[S.cur];
    const s0 = S.st[S.cur];
    if (s0 && st) {
      for (const id in s0.vessels) {
        const V = s0.vessels[id], d = V.d, t = V.t;
        const k = 1 - Math.exp(-dt / (380 * V.speed));
        ["c", "tc"].forEach(p => { if (!near(d[p], t[p])) { d[p] = mix(d[p], t[p], k); moving = true; } else d[p] = t[p]; });
        if (t.layer) { d.layer = d.layer ? mix(d.layer, t.layer, k) : t.layer; }
        ["lvl", "turb", "layerH", "mirror", "foam", "pptA", "bagTurb"].forEach(p => {
          const a = +d[p] || 0, b = +t[p] || 0;
          if (Math.abs(a - b) > .002) { d[p] = a + (b - a) * k; moving = true; } else d[p] = b;
        });
        if (t.bag) { d.bag = d.bag ? mix(d.bag, t.bag, k) : t.bag; if (!near(d.bag, t.bag)) moving = true; }
        if (d.temp !== t.temp) {
          if (t.temp == null) d.temp = null; else if (d.temp == null) { d.temp = t.temp > 30 ? 22 : t.temp; moving = true; }
          else { d.temp += (t.temp - d.temp) * k; if (Math.abs(d.temp - t.temp) < .5) d.temp = t.temp; else moving = true; }
        }
        if (t.ppt) { d.ppt = d.ppt || { c: t.ppt.c }; d.ppt.c = mix(d.ppt.c, t.ppt.c, k); if ((d.settle || 0) < 1) { d.settle = Math.min(1, (d.settle || 0) + dt / (2600 * V.speed)); moving = true; } }
        else if (d.pptA < .01) d.ppt = null;
        if (d.bubbles || d.heat || (d.temp >= 85) || d.flow || (S.laser && d.beam)) moving = true;
      }
    }
    if (S.anim || S.dripUntil > time) moving = true;
    if (st && st.custom && st.custom.animating && st.custom.animating(s0, time)) moving = true;
    return moving;
  }
  function frame(time) {
    const dt = Math.min(80, time - (lastT || time)); lastT = time;
    const moving = step(dt, time);
    const nv = fitView(L.stages[S.cur]);
    if (nv.x !== VB.x || nv.y !== VB.y || nv.w !== VB.w || nv.h !== VB.h) { VB = nv; sceneEl.setAttribute("viewBox", `${VB.x.toFixed(1)} ${VB.y.toFixed(1)} ${VB.w.toFixed(1)} ${VB.h.toFixed(1)}`); }
    sceneEl.innerHTML = sceneSVG(time);
    raf = moving ? requestAnimationFrame(frame) : 0;
    if (!moving) lastT = 0;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  /* ================= BALL ================= */
  function grade() {
    let units = 0, got = 0;
    L.stages.forEach((st, i) => {
      const s0 = S.st[i];
      let u, g;
      if (st.custom) { u = st.custom.units || 1; g = Math.min(u, s0.extra.pts || 0); }
      else if (st.type === "titr") { u = (st.steps || []).length + st.marks.length * (st.reps || 1); g = Math.min(s0.step, (st.steps || []).length) + s0.titrPts; }
      else { u = st.steps.length; g = s0.step; }
      g = Math.max(0, g - s0.pen * .5);
      units += u; got += Math.min(u, g);
    });
    const proc = Math.round(45 * got / (units || 1));
    const allQ = []; L.stages.forEach((st, i) => (st.q || []).forEach((q, k) => allQ.push(S.q[i + "_" + k])));
    const qs = Math.round(30 * allQ.filter(x => x && x.ok).length / (allQ.length || 1));
    const qz = Math.round(25 * Object.values(S.quiz).filter(x => x && x.ok).length / ((L.quiz || []).length || 1));
    const hp = Math.min(15, S.hints * 2);
    const total = clamp(proc + qs + qz - hp, 0, 100);
    return { proc, qs, qz, hp, total };
  }
  function updateChip() {
    const g = grade();
    el("chip").textContent = g.total + " ball";
    if (S.finished) LabProgress.save(L.id, g.total, true);
  }

  /* ================= PANEL ================= */
  function qBlock(Q, key, seed) {
    const ans = S.q[key] || (key.startsWith("z") ? S.quiz[key] : null);
    const order = shuf(Q.o.length, seed);
    return `<div class="q"><p>${Q.q}</p>${order.map(oi => {
      let cls = "";
      if (ans) { if (oi === 0) cls = "right"; else if (ans.pick === oi) cls = "wrong"; }
      return `<button class="${cls}" ${ans ? "disabled" : ""} onclick="TK.answer('${key}',${oi})">${Q.o[oi]}</button>`;
    }).join("")}${ans && Q.e ? `<div class="note" style="margin-top:6px">${Q.e}</div>` : ""}</div>`;
  }
  function answer(key, oi) {
    const ok = oi === 0;
    if (key.startsWith("z")) { if (S.quiz[key]) return; S.quiz[key] = { ok, pick: oi }; }
    else { if (S.q[key]) return; S.q[key] = { ok, pick: oi }; }
    SFX.play(ok ? "ok" : "err");
    toast(ok ? "✓ Toʻgʻri!" : "✗ Notoʻgʻri — toʻgʻri javob yashil bilan belgilandi", ok ? "ok" : "err");
    if (key.startsWith("z") && Object.keys(S.quiz).length === (L.quiz || []).length) { S.finished = true; SFX.play("fanfare"); }
    updateChip(); renderPanel(); renderTabs();
  }
  function tasksHTML(st, s0) {
    return `<ul class="tasks">${st.steps.map((t, k) => `<li class="${k < s0.step ? "done" : k === s0.step ? "cur" : ""}"><span class="b">${k < s0.step ? "✓" : k + 1}</span><span>${t.t}${t.amt ? ` <b style="color:var(--accent2)">(${t.amt})</b>` : ""}</span></li>`).join("")}</ul>`;
  }
  function selectorHTML(st, s0) {
    const need = curNeed();
    let h = "";
    if (st.reagents && st.reagents.length) {
      h += `<div class="box"><h4>Reaktivlar (javon)</h4><div class="chips">${st.reagents.map(r =>
        `<button class="${s0.sel === r.id ? "on" : ""}" onclick="TK.select('r','${r.id}')">${r.name}${r.conc ? ` <small style="opacity:.75">${r.conc}</small>` : ""}</button>`).join("")}</div></div>`;
    }
    const tools = [...new Set(st.steps.filter(x => x.tool).map(x => x.tool))];
    if (tools.length) h += `<div class="box"><h4>Amallar</h4><div class="chips">${tools.map(t => `<button class="${s0.sel === t ? "on" : ""}" onclick="TK.select('tool','${t}')">${TOOLS[t].n}</button>`).join("")}</div></div>`;
    h += `<div class="box"><h4>Idishlar</h4><div class="chips">${st.vessels.map(v => `<button onclick="TK.act('${v.id}')">${s0.vessels[v.id].label}</button>`).join("")}</div>
      <div class="hint" style="margin-top:8px">${s0.sel ? `Tanlandi: <b>${selName(st, s0.sel)}</b> → endi sahnadagi idishni (yoki yuqoridagi tugmani) bosing` : "1) Reaktiv yoki amalni tanlang → 2) idishni bosing"}</div></div>`;
    return h;
  }
  function selName(st, id) { const r = (st.reagents || []).find(x => x.id === id); return r ? r.name : (TOOLS[id] || {}).n || id; }
  function obsHTML(s0) {
    if (!s0.obs.length) return "";
    return `<div class="box"><h4>Kuzatishlar</h4>${s0.obs.map(o => `${o.t ? `<div class="kv"><span>👁 ${o.t}</span></div>` : ""}${o.eq ? `<div class="eq">${o.eq}</div>` : ""}`).join("")}</div>`;
  }
  function questionsHTML(st, i) {
    if (!st.q || !st.q.length) return "";
    return st.q.map((q, k) => `<div class="box"><h4>Nazorat savoli ${k + 1}</h4>${qBlock(q, i + "_" + k, 7 + i * 13 + k * 5)}</div>`).join("");
  }
  function nextHTML(i) {
    const last = i === L.stages.length - 1;
    return `<button class="pri next" style="width:100%;margin-top:6px" onclick="TK.go(${i + 1})">${last ? "Hisobot va yakuniy test →" : "Keyingi tajriba →"}</button>`;
  }
  function renderPanel() {
    const i = S.cur, st = L.stages[i];
    let h = "";
    if (!st) { panelEl.innerHTML = reportPanel(); updateChip(); return; }
    const s0 = S.st[i];
    h += `<h2>${st.title}</h2>${st.intro ? `<div class="sub">${st.intro}</div>` : ""}`;
    if (st.custom) {
      h += st.custom.panel(s0, api);
      if (s0.done) h += questionsHTML(st, i) + nextHTML(i);
    } else if (st.type === "titr") {
      if (st.steps && st.steps.length) h += tasksHTML(st, s0);
      if (s0.step < (st.steps || []).length) h += selectorHTML(st, s0);
      else h += titrPanel(st, s0);
      h += obsHTML(s0);
      if (s0.done) h += questionsHTML(st, i) + nextHTML(i);
    } else {
      h += tasksHTML(st, s0);
      if (!s0.done) h += selectorHTML(st, s0);
      h += obsHTML(s0);
      if (s0.done) {
        if (st.result) h += `<div class="box"><h4>Natija</h4>${st.result}</div>`;
        h += questionsHTML(st, i) + nextHTML(i);
      }
    }
    panelEl.innerHTML = h;
    updateChip(); renderTabs();
  }
  function titrPanel(st, s0) {
    const fin = s0.done;
    let h = `<div class="box"><h4>Byuretka · ${st.burette.name}</h4>
      <div class="kv"><span>Sarflangan hajm</span><b class="big" style="font-size:22px">${f1(s0.V, 2)} ml</b></div>
      <div class="kv"><span>Parallel</span><b>${Math.min(s0.rec.length + 1, st.reps || 1)} / ${st.reps || 1}</b></div>
      ${fin ? "" : `<div class="grid4" style="margin-top:8px">
        <button onclick="TK.titr(1)">+1 ml</button><button onclick="TK.titr(.5)">+0,5 ml</button>
        <button onclick="TK.titr(.1)">+0,1 ml</button><button onclick="TK.titr(.05)">💧 tomchi</button></div>
      <div class="hint" style="margin-top:8px">${st.tip || "Rang oʻzgarishiga yaqinlashganda tomchilab qoʻshing."}</div>
      <div style="display:grid;gap:6px;margin-top:8px">${st.marks.map(m => `<button class="${s0.recCur[m.id] != null ? "on" : "dark"}" ${s0.recCur[m.id] != null ? "disabled" : ""} onclick="TK.mark('${m.id}')">${s0.recCur[m.id] != null ? "✓ " + f1(s0.recCur[m.id], 2) + " ml · " : "📍 Qayd etish: "}${m.name}</button>`).join("")}</div>
      ${allMarksDone(st, s0) && s0.rec.length < (st.reps || 1) ? `<button class="pri" style="width:100%;margin-top:8px" onclick="TK.nextRep()">Keyingi parallel →</button>` : ""}`}
    </div>`;
    if (s0.rec.length) {
      h += `<div class="box"><h4>Oʻlchov jadvali</h4><table class="j"><tr><th>№</th>${st.marks.map(m => `<th>${m.short || m.name}, ml</th>`).join("")}</tr>
        ${s0.rec.map((r, k) => `<tr><td>${k + 1}</td>${st.marks.map(m => `<td>${f1(r[m.id], 2)}</td>`).join("")}</tr>`).join("")}</table></div>`;
    }
    if (fin && st.calc) h += `<div class="box"><h4>Hisoblash</h4>${st.calc(s0.rec, s0)}</div>`;
    return h;
  }
  function finishStage(s0) {
    if (s0.done) return;
    s0.done = true;
    S.unlocked = Math.max(S.unlocked, s0.i + 1);
    SFX.play("bell");
    toast("🎉 Tajriba bajarildi! Endi nazorat savollariga javob bering", "ok", 3800);
    renderTabs();
  }
  function renderTabs() {
    const T = el("tabs"); if (!T) return;
    T.innerHTML = L.stages.map((st, i) => `<button class="${i === S.cur ? "cur" : ""} ${S.st[i].done ? "done" : ""}" ${i > S.unlocked ? "disabled" : ""} onclick="TK.go(${i})">${i + 1} · ${st.tab}</button>`).join("")
      + `<button class="${S.cur === L.stages.length ? "cur" : ""} ${S.finished ? "done" : ""}" ${S.unlocked < L.stages.length ? "disabled" : ""} onclick="TK.go(${L.stages.length})">${L.stages.length + 1} · Hisobot</button>`;
  }
  function go(i) {
    if (i > S.unlocked) { toast("Avval oldingi tajribani yakunlang", "warn"); return; }
    S.cur = i; S.laser = false; S.hintV = null; S.hintR = null;
    const st = L.stages[i];
    if (st && st.laser === "on") S.laser = true;
    SFX.play("whoosh");
    renderPanel(); kick();
    const sw = el("stageWrap"); if (sw && innerWidth < 900) sw.scrollIntoView({ behavior: "smooth" });
  }

  /* ================= HISOBOT ================= */
  function reportPanel() {
    const g = grade();
    let h = `<h2>Hisobot va yakuniy test</h2><div class="sub">${L.title}</div>`;
    h += `<div class="box"><h4>Ball tarkibi</h4>
      <div class="kv"><span>Amaliy tajriba texnikasi</span><b>${g.proc}/45</b></div>
      <div class="kv"><span>Tajriba nazorat savollari</span><b>${g.qs}/30</b></div>
      <div class="kv"><span>Yakuniy test (${(L.quiz || []).length} ta)</span><b>${g.qz}/25</b></div>
      ${g.hp ? `<div class="kv"><span>Maslahat jarimasi (${S.hints} marta)</span><b>−${g.hp}</b></div>` : ""}
      <div class="kv" style="border-top:1px solid var(--line);margin-top:4px;padding-top:6px"><span><b>Jami</b></span><b class="big">${g.total}</b></div></div>`;
    h += `<div class="box"><h4>Yakuniy nazorat testi</h4>${(L.quiz || []).map((q, k) => qBlock({ q: (k + 1) + ". " + q.q, o: q.o, e: q.e }, "z" + k, 91 + k * 17)).join("")}</div>`;
    h += `<button class="pri" style="width:100%" onclick="TK.printReport()">🖨 Hisobotni koʻrish / chop etish</button>`;
    return h;
  }
  function journalHTML() {
    const rows = S.log.map(x => `<tr><td>${x.st + 1}</td><td style="text-align:left">${x.t}${x.eq ? `<div class="eq" style="margin:4px 0 0">${x.eq}</div>` : ""}</td></tr>`).join("");
    return rows ? `<table class="j"><tr><th>Tajriba</th><th>Kuzatish va reaksiya tenglamasi</th></tr>${rows}</table>` : `<p>Hali kuzatish yozilmadi.</p>`;
  }
  function printReport() {
    const g = grade();
    const extra = L.stages.map((st, i) => st.type === "titr" && S.st[i].done && st.calc ? `<h3>${st.title}</h3>${st.calc(S.st[i].rec, S.st[i])}` : (st.custom && st.custom.report ? st.custom.report(S.st[i], api) : "")).join("");
    modal(`<div class="rep"><h1>🧪 ${L.title}</h1>
      <p><b>Fan:</b> Tibbiy kimyo · <b>Yoʻnalish:</b> Pedyatriya ishi · <b>Sana:</b> ${new Date().toLocaleDateString("uz-UZ")}</p>
      <div class="score"><span class="n">${g.total}</span> ball <span class="badge-pill ${g.total >= 71 ? "ok" : "warn"}">${g.total >= 86 ? "aʼlo" : g.total >= 71 ? "yaxshi" : g.total >= 56 ? "qoniqarli" : "qayta bajaring"}</span></div>
      <h3>Ishning maqsadi</h3><p>${L.goal}</p>
      <h3>Jihozlar va reaktivlar</h3><p>${L.equip.join(", ")}.</p>
      <h3>Kuzatishlar jurnali</h3>${journalHTML()}
      ${extra}
      <h3>Xulosa</h3><p>${L.conclusion}</p>
      ${LabUI.refsHTML()}
      <p style="margin-top:12px;font-size:12px;color:var(--muted)">Virtual laboratoriya · muallif: Hayitali (@hayitali1612)</p>
      <div style="display:flex;gap:8px;margin-top:12px"><button class="pri" onclick="window.print()">🖨 Chop etish</button><button onclick="LabUI.closeModal()">Yopish</button></div></div>`);
  }

  /* ================= SAHNA HODISALARI ================= */
  function onScene(e) {
    const g = e.target.closest("[data-r],[data-v],[data-act]");
    if (!g) return;
    if (g.dataset.r) select("r", g.dataset.r);
    else if (g.dataset.v) {
      const st = L.stages[S.cur];
      if (st && st.custom && st.custom.click) st.custom.click(g.dataset.v, S.st[S.cur], api);
      else act(g.dataset.v);
    } else if (g.dataset.act) { const st = L.stages[S.cur]; st.custom && st.custom.click && st.custom.click(g.dataset.act, S.st[S.cur], api); }
  }
  function hint() {
    const st = L.stages[S.cur]; if (!st) return;
    const s0 = S.st[S.cur];
    let msg = st.hint || "";
    if (st.custom && st.custom.hint) msg = st.custom.hint(s0, api);
    else {
      const need = curNeed();
      if (need) {
        msg = `Keyingi qadam: <b>${need.t}</b>${need.tip ? "<br>" + need.tip : ""}`;
        if (need.r) S.hintR = need.r; else s0.sel = need.tool;
        S.hintV = stepTargets(need);
      } else if (st.type === "titr" && !s0.done) msg = st.tip || "Rang oʻzgarishiga yaqinlashganda tomchilab qoʻshing va darhol qayd eting.";
      else msg = "Bu tajriba bajarildi — nazorat savollariga javob bering.";
    }
    S.hints++; SFX.play("warn");
    toast("💡 " + msg + " <small>(−2 ball)</small>", "warn", 5200);
    renderPanel(); kick();
  }

  /* ================= API (maxsus bosqichlar uchun) ================= */
  const api = {
    get S() { return S; }, get L() { return L; },
    render() { renderPanel(); kick(); }, kick,
    finish(s0) { finishStage(s0); renderPanel(); },
    log(t, eq) { S.log.push({ st: S.cur, t, eq: eq || "" }); },
    pen(s0) { s0.pen++; SFX.play("err"); }, f1, mix, clamp, toast,
    vesselSVG(V, x, time, o) { return vesselSVG(V, x, time, o); }, freshVessel, qBlock
  };

  /* ================= ISHGA TUSHIRISH ================= */
  function start(lab) {
    L = lab;
    S = { cur: 0, unlocked: 0, st: L.stages.map((st, i) => stageState(st, i)), q: {}, quiz: {}, log: [], hints: 0, finished: false, laser: false, busy: false, anim: null, dripUntil: 0 };
    sceneEl = el("scene"); panelEl = el("panel");
    LabUI.initShell(L.id);
    sceneEl.addEventListener("pointerdown", onScene);
    window.addEventListener("resize", () => kick());
    if (window.ResizeObserver) new ResizeObserver(() => kick()).observe(sceneEl);
    el("btnTable").onclick = () => modal(`<h1>📋 Kuzatishlar jurnali</h1>${journalHTML()}<div style="margin-top:12px"><button onclick="LabUI.closeModal()">Yopish</button></div>`);
    el("btnHint").onclick = hint;
    el("btnTheory").onclick = () => modal(`<h1>📘 Nazariya</h1>${L.theory}${LabUI.refsHTML()}<div style="margin-top:12px"><button onclick="LabUI.closeModal()">Yopish</button></div>`);
    renderTabs(); renderPanel(); kick();
    modal(`<h1>🧪 ${L.id}-laboratoriya: ${L.short}</h1><p style="color:var(--muted)">${L.title}</p>
      <h3>Ishdan maqsad</h3><p>${L.goal}</p>
      <h3>${L.stages.length} ta amaliy bosqich</h3><ul>${L.stages.map((s, i) => `<li><b>${i + 1}-tajriba:</b> ${s.title}</li>`).join("")}</ul>
      <h3>Qanday ishlaydi?</h3><p>Javondan <b>reaktivni</b> yoki pastdagi paneldan <b>amalni</b> tanlang, soʻng sahnadagi <b>idishni</b> bosing. Har bir tajribadan soʻng nazorat savollari, oxirida yakuniy test va chop etiladigan hisobot bor.</p>
      <div style="margin-top:14px"><button class="pri" onclick="LabUI.closeModal();SFX.play('ok')">Laboratoriyani boshlash →</button></div>`);
  }

  return { start, select, act, answer, go, titr: titrAdd, mark: titrMark, nextRep: titrNextRep, printReport, api };
})();
