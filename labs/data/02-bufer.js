"use strict";
/* 2-laboratoriya: Bufer eritmalar. HCl va NaOH qoʻshilganda pH ning oʻzgarishi */
const PKA = 4.74;
const MIX = [[10, 10], [15, 5], [12, 8], [8, 12], [5, 15]];
const pHth = (a, s) => +(PKA - Math.log10(a / s)).toFixed(2);
const lerpC = (a, b, t) => TK.api.mix(a, b, Math.max(0, Math.min(1, t)));
/* metiloranj: pH 3,1 — qizil, 4,4 — sariq */
function metilOranj(pH) {
  const red = "rgba(214,50,48,.78)", or = "rgba(236,120,40,.78)", yel = "rgba(240,196,48,.75)";
  if (pH <= 3.1) return red;
  if (pH <= 3.8) return lerpC(red, or, (pH - 3.1) / .7);
  if (pH <= 4.6) return lerpC(or, yel, (pH - 3.8) / .8);
  return yel;
}
/* universal indikator */
function univ(pH) {
  const st = [[1, "rgba(200,30,40,.8)"], [3, "rgba(232,80,40,.8)"], [4.5, "rgba(240,140,40,.8)"], [6, "rgba(232,205,50,.8)"], [7, "rgba(110,180,70,.8)"], [8.5, "rgba(40,150,130,.8)"], [10, "rgba(40,90,190,.8)"], [12, "rgba(100,50,160,.85)"]];
  if (pH <= st[0][0]) return st[0][1];
  for (let i = 1; i < st.length; i++) if (pH <= st[i][0]) return lerpC(st[i - 1][1], st[i][1], (pH - st[i - 1][0]) / (st[i][0] - st[i - 1][0]));
  return st[st.length - 1][1];
}
function pHmeter(x, y, val, label) {
  return `<g filter="url(#sh)"><rect x="${x - 70}" y="${y}" width="140" height="96" rx="12" fill="#1d3337"/>
    <rect x="${x - 58}" y="${y + 12}" width="116" height="44" rx="6" fill="#0c1d20"/>
    <text x="${x}" y="${y + 45}" text-anchor="middle" font-size="27" font-weight="800" font-family="JetBrains Mono,monospace" fill="#7dffd0">${val == null ? "—.——" : val.toFixed(2).replace(".", ",")}</text>
    <text x="${x}" y="${y + 76}" text-anchor="middle" font-size="12" font-weight="700" fill="#cfe3e0">pH-metr ${label || ""}</text></g>`;
}
function electrode(x1, y1, x2, y2) {
  return `<path d="M${x1} ${y1} C ${x1} ${y1 - 80}, ${x2} ${y2 - 160}, ${x2} ${y2 - 60}" fill="none" stroke="#2b2b2b" stroke-width="3"/>
    <rect x="${x2 - 6}" y="${y2 - 62}" width="12" height="74" rx="5" fill="rgba(230,240,242,.9)" stroke="#55737a" stroke-width="2"/><circle cx="${x2}" cy="${y2 + 12}" r="7" fill="rgba(200,225,235,.9)" stroke="#55737a" stroke-width="2"/>`;
}

/* ===== 1-bosqich: bufer seriyasi ===== */
const stageSeries = {
  units: 15,
  init(s0, api) {
    s0.extra = { rows: MIX.map(() => ({ prep: false, meas: null, calc: null, ok: false, tries: 0 })), pts: 0, meter: null };
    MIX.forEach((m, k) => { s0.vessels["r" + k] = api.freshVessel({ id: "r" + k, type: "tube", label: (k + 1) + "-probirka", sub: m[0] + " : " + m[1] + " ml" }); });
  },
  scene(s0, api, time) {
    let s = `<rect x="40" y="70" width="190" height="40" rx="8" fill="rgba(15,46,51,.82)"/><text x="135" y="95" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">CH₃COOH 0,1 M</text>
      <rect x="40" y="120" width="190" height="40" rx="8" fill="rgba(15,46,51,.82)"/><text x="135" y="145" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">CH₃COONa 0,1 M</text>
      <rect x="40" y="170" width="190" height="40" rx="8" fill="rgba(214,90,40,.85)"/><text x="135" y="195" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">metiloranj · 3 tomchi</text>`;
    const xs = MIX.map((m, k) => 290 + k * 105);
    s += `<rect x="${xs[0] - 50}" y="320" width="${xs[4] - xs[0] + 100}" height="12" rx="3" fill="#a77b4f"/><rect x="${xs[0] - 50}" y="432" width="${xs[4] - xs[0] + 100}" height="10" rx="3" fill="#8e6640"/>`;
    MIX.forEach((m, k) => { s += api.vesselSVG(s0.vessels["r" + k], xs[k], time); });
    const mk = s0.extra.meter;
    s += pHmeter(870, 150, mk == null ? null : s0.extra.rows[mk].meas, "");
    if (mk != null) s += electrode(870, 246, xs[mk] + 8, 380);
    return s;
  },
  panel(s0, api) {
    const R = s0.extra.rows, f1 = api.f1;
    let h = `<ul class="tasks"><li class="cur"><span class="b">1</span><span>Har bir probirkaga jadvaldagi hajmlarda CH₃COOH va CH₃COONa soling (+3 tomchi metiloranj) — <b>Tayyorlash</b></span></li>
      <li class="cur"><span class="b">2</span><span>pH-metr bilan pH ni oʻlchang — <b>Oʻlchash</b></span></li>
      <li class="cur"><span class="b">3</span><span>Genderson–Gasselbax tenglamasi boʻyicha nazariy pH ni hisoblab kiriting (2 xona aniqlikda)</span></li></ul>
      <div class="eq">pH = pK − lg (V<sub>kislota</sub> / V<sub>tuz</sub>) ; pK(CH₃COOH) = 4,74</div>
      <div class="box"><h4>Bufer aralashmalar jadvali</h4><table class="j"><tr><th>№</th><th>CH₃COOH : CH₃COONa, ml</th><th>Amal</th><th>pH (amaliy)</th><th>pH (nazariy)</th><th>Xatolik</th></tr>`;
    R.forEach((r, k) => {
      const th = pHth(MIX[k][0], MIX[k][1]);
      h += `<tr${s0.extra.meter === k ? ` class="hl"` : ""}><td>${k + 1}</td><td>${MIX[k][0]} : ${MIX[k][1]}</td>
        <td>${!r.prep ? `<button class="dark" onclick="BUF.prep(${k})">Tayyorlash</button>` : r.meas == null ? `<button class="pri" onclick="BUF.meas(${k})">Oʻlchash</button>` : "✓"}</td>
        <td>${r.meas == null ? "—" : f1(r.meas, 2)}</td>
        <td>${r.ok ? `<b style="color:var(--ok)">${f1(th, 2)}</b>` : r.meas == null ? "—" : `<input class="tk-inp ${r.tries ? "bad" : ""}" inputmode="decimal" placeholder="4,__" onchange="BUF.calc(${k},this.value)">`}</td>
        <td>${r.ok ? f1(Math.abs(th - r.meas) / th * 100, 1) + " %" : "—"}</td></tr>`;
    });
    h += `</table><div class="hint" style="margin-top:6px">Xatolik = |pH<sub>naz</sub> − pH<sub>amal</sub>| / pH<sub>naz</sub> · 100%</div></div>`;
    return h;
  },
  report(s0, api) {
    return `<h3>Bufer seriyasi</h3><table class="j"><tr><th>№</th><th>CH₃COOH : CH₃COONa</th><th>pH amaliy</th><th>pH nazariy</th></tr>${s0.extra.rows.map((r, k) => `<tr><td>${k + 1}</td><td>${MIX[k][0]} : ${MIX[k][1]}</td><td>${r.meas == null ? "—" : api.f1(r.meas, 2)}</td><td>${api.f1(pHth(MIX[k][0], MIX[k][1]), 2)}</td></tr>`).join("")}</table>`;
  },
  hint(s0) {
    const k = s0.extra.rows.findIndex(r => !r.ok);
    if (k < 0) return "Jadval toʻldirildi.";
    const r = s0.extra.rows[k];
    if (!r.prep) return `${k + 1}-qatorda «Tayyorlash» tugmasini bosing.`;
    if (r.meas == null) return `${k + 1}-probirkada pH ni oʻlchang.`;
    return `pH = 4,74 − lg(${MIX[k][0]}/${MIX[k][1]}) = ${pHth(MIX[k][0], MIX[k][1]).toFixed(2).replace(".", ",")}`;
  }
};

/* ===== 2-bosqich: bufer sigʻimi ===== */
const VES = [
  { id: "B1", label: "Bufer", sub: "10:10 ml + HCl", buf: true, acid: true },
  { id: "W1", label: "Suv", sub: "20 ml + HCl", buf: false, acid: true },
  { id: "B2", label: "Bufer", sub: "10:10 ml + NaOH", buf: true, acid: false },
  { id: "W2", label: "Suv", sub: "20 ml + NaOH", buf: false, acid: false }
];
function pHafter(v, V) {
  const n = .1 * V; // mmol
  if (v.buf) return v.acid ? PKA + Math.log10((1 - n) / (1 + n)) : PKA + Math.log10((1 + n) / (1 - n));
  if (V === 0) return 7;
  const c = n / (20 + V);
  return v.acid ? -Math.log10(c) : 14 + Math.log10(c);
}
const stageCap = {
  units: 4,
  init(s0, api) {
    s0.extra = { V: { B1: 0, W1: 0, B2: 0, W2: 0 }, pts: 0, last: null };
    VES.forEach(v => { const o = api.freshVessel({ id: v.id, type: "beaker", label: v.label, sub: v.sub, init: { c: univ(pHafter(v, 0)), lvl: .45 } }); s0.vessels[v.id] = o; });
  },
  scene(s0, api, time) {
    let s = "";
    const xs = [150, 345, 560, 755];
    VES.forEach((v, k) => { s += api.vesselSVG(s0.vessels[v.id], xs[k], time); });
    s += `<text x="248" y="92" text-anchor="middle" font-size="16" font-weight="800" fill="#132629">+ 0,1 M HCl</text><text x="658" y="92" text-anchor="middle" font-size="16" font-weight="800" fill="#132629">+ 0,1 M NaOH</text>`;
    s += `<line x1="452" y1="70" x2="452" y2="460" stroke="rgba(19,38,41,.25)" stroke-dasharray="6 6"/>`;
    const L = s0.extra.last;
    const v = L ? VES.find(x => x.id === L) : null;
    s += pHmeter(910, 120, v ? pHafter(v, s0.extra.V[L]) : null, v ? "· " + v.label : "");
    if (v) s += electrode(910, 216, xs[VES.indexOf(v)] + 30, 380);
    VES.forEach((vv, k) => { s += `<text x="${xs[k]}" y="${300 - 12}" text-anchor="middle" font-size="13" font-weight="800" fill="#132629">${api.f1(s0.extra.V[vv.id], 0)} ml</text>`; });
    return s;
  },
  panel(s0, api) {
    const f1 = api.f1, E = s0.extra;
    let h = `<div class="sub">Bufer (1-aralashma) va distillangan suvga 1 ml dan 0,1 M HCl yoki NaOH qoʻshib boring (5 ml gacha). Eritmalarga universal indikator tomizilgan.</div>
      <div class="box"><h4>Qoʻshish</h4><div class="grid2">${VES.map(v => `<button class="${E.V[v.id] >= 5 ? "on" : ""}" ${E.V[v.id] >= 5 ? "disabled" : ""} onclick="BUF.add('${v.id}')">${v.label}: +1 ml ${v.acid ? "HCl" : "NaOH"}</button>`).join("")}</div></div>`;
    h += `<div class="box"><h4>pH ning oʻzgarishi</h4><table class="j"><tr><th>Idish</th><th>V, ml</th><th>pH</th><th>ΔpH</th></tr>${VES.map(v => {
      const p0 = pHafter(v, 0), p = pHafter(v, E.V[v.id]);
      return `<tr><td>${v.label} + ${v.acid ? "HCl" : "NaOH"}</td><td>${E.V[v.id]}</td><td>${f1(p, 2)}</td><td>${f1(Math.abs(p - p0), 2)}</td></tr>`;
    }).join("")}</table>`;
    const ser = VES.map((v, k) => ({ color: ["#1b484f", "#d64545", "#2a7b6f", "#e89b3c"][k], dot: ["#1b484f", "#d64545", "#2a7b6f", "#e89b3c"][k], pts: Array.from({ length: E.V[v.id] + 1 }, (_, i) => ({ x: i, y: pHafter(v, i) })) }));
    h += `<div style="margin-top:8px">${LabUI.svgChart({ x0: 0, xm: 5, y0: 1, ym: 13, sx: 1, sy: 2, xl: "V, ml", yl: "pH", series: ser })}</div>
      <div class="hint" style="margin-top:4px">🟦 bufer+HCl · 🟥 suv+HCl · 🟩 bufer+NaOH · 🟧 suv+NaOH</div></div>`;
    if (s0.done) {
      const dB = Math.abs(pHafter(VES[0], 5) - pHafter(VES[0], 0));
      const B = .1 * .005 / (dB * .02);
      h += `<div class="box"><h4>Bufer sigʻimi (kislota boʻyicha)</h4><div class="eq">B = C·V(HCl) / (ΔpH · V(bufer)) = 0,1·0,005 / (${f1(dB, 2)} · 0,020) = ${f1(B, 3)} mol/l</div>
        <div class="note">Suvda 5 ml HCl pH ni ${f1(7 - pHafter(VES[1], 5), 1)} birlikka, buferda esa atigi ${f1(dB, 2)} birlikka oʻzgartirdi.</div></div>`;
    }
    return h;
  },
  report(s0, api) {
    const E = s0.extra;
    return `<h3>Bufer sigʻimi</h3><table class="j"><tr><th>Idish</th><th>pH₀</th><th>pH (5 ml)</th></tr>${VES.map(v => `<tr><td>${v.label} + ${v.acid ? "HCl" : "NaOH"}</td><td>${api.f1(pHafter(v, 0), 2)}</td><td>${api.f1(pHafter(v, E.V[v.id]), 2)}</td></tr>`).join("")}</table>`;
  },
  hint(s0) { const v = VES.find(x => s0.extra.V[x.id] < 5); return v ? `${v.label} (${v.acid ? "HCl" : "NaOH"}) idishiga yana qoʻshing — 5 ml gacha.` : "Barcha idishlar 5 ml ga yetdi."; }
};

const BUF = {
  st() { return TK.api.S.st[TK.api.S.cur]; },
  prep(k) {
    const s0 = this.st(), r = s0.extra.rows[k];
    if (r.prep) return;
    r.prep = true; s0.extra.pts++;
    const V = s0.vessels["r" + k];
    V.t.c = metilOranj(pHth(MIX[k][0], MIX[k][1])); V.t.lvl = .62; V.speed = 1.4;
    SFX.play("pour"); TK.api.log(`${k + 1}-aralashma: ${MIX[k][0]} ml CH₃COOH + ${MIX[k][1]} ml CH₃COONa + metiloranj`, "");
    TK.api.render();
  },
  meas(k) {
    const s0 = this.st(), r = s0.extra.rows[k];
    const th = pHth(MIX[k][0], MIX[k][1]);
    r.meas = +(th + (Math.random() - .5) * .14).toFixed(2);
    s0.extra.meter = k; s0.extra.pts++;
    SFX.play("beep"); TK.api.toast(`${k + 1}-probirka: pH = ${TK.api.f1(r.meas, 2)}`, "ok");
    TK.api.render();
  },
  calc(k, val) {
    const s0 = this.st(), r = s0.extra.rows[k];
    const v = parseFloat(String(val).replace(",", "."));
    const th = pHth(MIX[k][0], MIX[k][1]);
    if (Math.abs(v - th) <= .02) { r.ok = true; s0.extra.pts++; SFX.play("ok"); TK.api.toast("✓ Nazariy pH toʻgʻri hisoblandi", "ok"); TK.api.log(`${k + 1}-aralashma: pH amaliy ${TK.api.f1(r.meas, 2)}, nazariy ${TK.api.f1(th, 2)}`, `pH = 4,74 − lg(${MIX[k][0]}/${MIX[k][1]}) = ${TK.api.f1(th, 2)}`); }
    else { r.tries++; s0.pen++; SFX.play("err"); TK.api.toast("✗ Notoʻgʻri. lg(V<sub>k</sub>/V<sub>t</sub>) ni hisoblang va 4,74 dan ayiring", "err"); }
    if (s0.extra.rows.every(x => x.ok)) TK.api.finish(s0); else TK.api.render();
  },
  add(id) {
    const s0 = this.st(), E = s0.extra;
    if (E.V[id] >= 5) return;
    E.V[id]++; E.last = id;
    const v = VES.find(x => x.id === id), V = s0.vessels[id];
    V.t.c = univ(pHafter(v, E.V[id])); V.t.lvl = .45 + E.V[id] * .03;
    SFX.play("drip");
    if (E.V[id] === 5) { E.pts++; TK.api.log(`${v.label} + 5 ml ${v.acid ? "HCl" : "NaOH"}: pH ${TK.api.f1(pHafter(v, 0), 2)} → ${TK.api.f1(pHafter(v, 5), 2)}`, ""); }
    if (VES.every(x => E.V[x.id] >= 5)) TK.api.finish(s0); else TK.api.render();
  }
};

TK.start({
  id: 2,
  short: "Bufer eritmalar va pH",
  title: "Bufer eritmalarni tayyorlash. Oz miqdorda HCl va NaOH qoʻshilganda eritmalarning pH qiymatiga taʼsiri",
  goal: "Turli xil bufer eritmalarni tayyorlash va ularning bufer sigʻimini aniqlash usullarini oʻrganish.",
  equip: ["pH-metr", "indikatorlar (metiloranj, universal)", "oʻlchov kolbalari", "oʻlchov stakanlari", "gaz gorelkasi", "0,1 M sirka kislota (CH₃COOH)", "0,1 M natriy atsetat (CH₃COONa)", "0,1 M HCl va NaOH"],
  theory: `<p>Kuchli kislota yoki ishqor qoʻshilganda yoki suyultirilganda vodorod ionlari konsentratsiyasi maʼlum chegaragacha oʻzgarmaydigan eritmalar <b>bufer eritmalar</b> deyiladi.</p>
    <p>Bufer = <b>kuchsiz kislota + uning kuchli asos bilan hosil qilgan tuzi</b> (CH₃COOH/CH₃COONa) yoki <b>kuchsiz asos + uning tuzi</b> (NH₄OH/NH₄Cl).</p>
    <div class="eq">pH = pK − lg (C<sub>kislota</sub> / C<sub>tuz</sub>)  — Genderson–Gasselbax</div>
    <p>Kislota qoʻshilganda: CH₃COO⁻ + H⁺ → CH₃COOH; ishqor qoʻshilganda: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O.</p>
    <p><b>Bufer sigʻimi</b> — 1 l bufer eritmaning pH ini bir birlikka oʻzgartirish uchun kerak boʻlgan kuchli kislota yoki ishqorning mol-ekvivalentlar soni: B = n / (ΔpH·V).</p>
    <p>Qonning asosiy bufer tizimlari: gidrokarbonat (H₂CO₃/HCO₃⁻), fosfat (H₂PO₄⁻/HPO₄²⁻), oqsil va gemoglobin buferlari. Qon pH i 7,36–7,44.</p>`,
  conclusion: "Atsetatli bufer aralashmalarning pH i kislota va tuz nisbatiga bogʻliq va Genderson–Gasselbax tenglamasi bilan yaxshi mos keladi (pH 4,26–5,22). Bir xil miqdordagi HCl yoki NaOH distillangan suv pH ini bir necha birlikka oʻzgartirgani holda, bufer eritma pH ini atigi ~0,2 birlikka oʻzgartiradi. Bu bufer tizimlarning (jumladan qon buferlarining) pH ni doimiy saqlash xossasini isbotlaydi.",
  stages: [
    { tab: "Bufer seriyasi", title: "Turli pH ga ega atsetatli bufer eritmalarni tayyorlash", intro: "0,1 M CH₃COOH va CH₃COONa eritmalaridan 5 ta bufer aralashma tayyorlang, pH ini oʻlchang va nazariy qiymat bilan solishtiring.", custom: stageSeries,
      q: [
        { q: "Kislota va tuz hajmlari teng boʻlsa (10:10), bufer pH i nimaga teng?", o: ["pK ga, yaʼni 4,74", "7,00 ga", "0 ga", "14 − pK ga"] },
        { q: "Tuz ulushi oshganda (5:15) atsetatli buferning pH i qanday oʻzgaradi?", o: ["Ortadi", "Kamayadi", "Oʻzgarmaydi", "7 ga teng boʻlib qoladi"] }
      ] },
    { tab: "Bufer sigʻimi", title: "Oz miqdorda HCl va NaOH qoʻshilganda pH ning oʻzgarishi", intro: "Bufer va suvning kislota-ishqorga chidamliligini solishtiring.", custom: stageCap,
      q: [
        { q: "Atsetatli buferga HCl qoʻshilganda H⁺ ionlarini qaysi zarracha bogʻlaydi?", o: ["CH₃COO⁻ (atsetat-ion)", "Na⁺", "CH₃COOH", "Cl⁻"] },
        { q: "Qondagi asosiy bufer tizimi qaysi?", o: ["Gidrokarbonat bufer (H₂CO₃/HCO₃⁻)", "Atsetat bufer", "Ammiakli bufer", "Sitrat bufer"] }
      ] }
  ],
  quiz: [
    { q: "Bufer eritma tarkibi:", o: ["Kuchsiz kislota va uning tuzi", "Kuchli kislota va kuchli asos", "Faqat kuchli kislota", "Faqat neytral tuz"] },
    { q: "Genderson–Gasselbax tenglamasi:", o: ["pH = pK − lg(C<sub>kis</sub>/C<sub>tuz</sub>)", "pH = −lg[OH⁻]", "pH = pK + lg(C<sub>kis</sub>·C<sub>tuz</sub>)", "pH = 14 − pK"] },
    { q: "Normal qon plazmasi pH i:", o: ["7,36–7,44", "6,0–6,5", "8,0–8,5", "1,5–2,0"] },
    { q: "Bufer sigʻimi nimaga bogʻliq?", o: ["Kislota va tuz konsentratsiyasiga (qancha yuqori — shuncha katta)", "Faqat haroratga", "Idish hajmiga", "Indikator turiga"] },
    { q: "Atsidoz — bu:", o: ["Qon pH ining kamayishi (kislotali tomonga siljishi)", "Qon pH ining ortishi", "Qonda glyukoza ortishi", "Qonda oqsil kamayishi"] }
  ]
});
