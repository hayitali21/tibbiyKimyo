"use strict";
/* Tibbiy Kimyo — bosh sahifa: 10 laboratoriya menyusi, qidiruv, progress va pH shkalasi */

const LABS = [
  { id: 1, file: "labs/01-ionlar.html", group: "anorg", groupLabel: "Bioanorganik", accent: "#2a7b6f",
    title: "Biogen s-, p- va d-elementlar ionlarining analitik reaksiyalari",
    desc: "Ca²⁺, Cr³⁺, Mn²⁺, Fe³⁺/Fe²⁺, Zn²⁺ va Co²⁺ ionlariga xos choʻkma va rang reaksiyalari: oksalat, gidroksidlar, berlin lazuri, turnbul koʻki.",
    tags: ["Ca²⁺ · Mn²⁺", "Fe³⁺ / Fe²⁺", "Zn²⁺ · Co²⁺"], stages: "3 bosqich · hisobot" },
  { id: 2, file: "labs/02-bufer.html", group: "anorg", groupLabel: "Bioanorganik", accent: "#216e96",
    title: "Bufer eritmalarni tayyorlash. HCl va NaOH ning pH ga taʼsiri",
    desc: "Atsetat bufer seriyasini tayyorlash, Genderson–Hasselbalx tenglamasi boʻyicha pH ni hisoblash, pH-metr bilan oʻlchash va bufer sigʻimini topish.",
    tags: ["CH₃COOH / CH₃COONa", "pH = pKa + lg", "Bufer sigʻimi"], stages: "2 bosqich · grafik" },
  { id: 3, file: "labs/03-oshqozon.html", group: "anorg", groupLabel: "Bioanorganik", accent: "#b5741d",
    title: "Alkalimetriya. Oshqozon shirasidagi HCl miqdorini aniqlash",
    desc: "Oshqozon shirasini NaOH bilan titrlash: erkin HCl (dimetilaminoazobenzol) va umumiy kislotalik (fenolftalein), titr birliklari va klinik meʼyor.",
    tags: ["Titrlash", "Erkin / umumiy HCl", "Pepsin"], stages: "2 bosqich · hisoblash" },
  { id: 4, file: "labs/04-qattiqlik.html", group: "anorg", groupLabel: "Bioanorganik", accent: "#1f6a73",
    title: "Kompleks birikmalar. Suvning qattiqligini aniqlash",
    desc: "Karbonatli qattiqlikni HCl bilan, umumiy qattiqlikni trilon B (EDTA) bilan titrlash va ion almashinuvchi kolonkada suvni yumshatish.",
    tags: ["Trilon B", "Erioxrom qora", "Kationit"], stages: "3 bosqich · hisoblash" },
  { id: 5, file: "labs/05-kolloid.html", group: "anorg", groupLabel: "Bioanorganik", accent: "#a85632",
    title: "Kolloid eritmalarning olinishi va xossalari",
    desc: "Oltingugurt, kanifol va Fe(OH)₃ zollarini olish, Tindal effekti, AgI mitsellasining zaryadi va dializ orqali zolni tozalash.",
    tags: ["Tindal effekti", "AgI mitsella", "Dializ"], stages: "4 bosqich · hisobot" },
  { id: 6, file: "labs/06-spirtlar.html", group: "org", groupLabel: "Bioorganik", accent: "#7b3d6e",
    title: "Aldegid va ketonlarning oksidlanishi. Sirka kislota va etil spirt",
    desc: "Natriy alkogolyat, spirtdagi suvni CuSO₄ bilan aniqlash, xloroformdan chumoli kislota olish (kumush koʻzgu) va sirka kislotaning hidi.",
    tags: ["Alkogolyat", "HCOOH", "Kumush koʻzgu"], stages: "4 bosqich · hisobot" },
  { id: 7, file: "labs/07-vino.html", group: "org", groupLabel: "Bioorganik", accent: "#9e3b2b",
    title: "Vino kislotada COOH va OH guruhlarini isbotlash",
    desc: "Kaliy gidrotartrat choʻkmasi va uning ortiqcha ishqorda erishi, mis(II) gidroksid bilan kompleks hamda FeCl₃ bilan salitsil kislota reaksiyasi.",
    tags: ["KHC₄H₄O₆", "Cu(OH)₂ kompleks", "FeCl₃ + fenol"], stages: "3 bosqich · hisobot" },
  { id: 8, file: "labs/08-oqsillar.html", group: "org", groupLabel: "Bioorganik", accent: "#c48420",
    title: "Aminokislota va oqsillarning rangli reaksiyalari",
    desc: "Biuret, Fol (oltingugurt), ksantoprotein va ningidrin reaksiyalari; sutdan kazeinni izoelektrik nuqtada choʻktirish.",
    tags: ["Biuret", "Ningidrin", "Kazein"], stages: "5 bosqich · hisobot" },
  { id: 9, file: "labs/09-glyukoza.html", group: "org", groupLabel: "Bioorganik", accent: "#2d6e57",
    title: "D-glyukozadagi OH va aldegid guruhlarini aniqlash",
    desc: "Glyukoza + Cu(OH)₂ (koʻk kompleks → gʻisht rang Cu₂O), Feling va Tollens reaksiyalari, ishqor bilan qizdirilganda karamellanish.",
    tags: ["Cu(OH)₂", "Feling", "Tollens"], stages: "4 bosqich · hisobot" },
  { id: 10, file: "labs/10-sovun.html", group: "org", groupLabel: "Bioorganik", accent: "#1d8c9e",
    title: "Sovun olish va xossalarini tekshirish",
    desc: "Yogʻni ishqor bilan sovunlash, sovundan erkin yogʻ kislotalarini ajratish, Ca²⁺ bilan erimaydigan sovun va bromli suv bilan toʻyinmaganlik.",
    tags: ["Sovunlanish", "Kalsiy sovun", "Br₂ suv"], stages: "4 bosqich · hisobot" }
];

const PROG_KEY = "tibbiyKimyo_progress_v1";
const N = LABS.length;
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(PROG_KEY) || "{}"); }
  catch { return {}; }
}

let activeGroup = "all";
let searchQuery = "";

function norm(s) {
  return String(s).toLowerCase()
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]/g, c => "0123456789"["⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉".indexOf(c) % 10])
    .replace(/⁺/g, "+").replace(/[⁻−]/g, "-").replace(/[ʻʼ'`‘’]/g, "");
}

function renderSummary() {
  const prog = loadProgress();
  let done = 0, sum = 0, cnt = 0;
  LABS.forEach(l => {
    const p = prog[l.id];
    if (p && p.done) done++;
    if (p && p.score > 0) { sum += p.score; cnt++; }
  });
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set("navProgTxt", `${done}/${N}`);
  const bar = document.getElementById("navProgBar");
  if (bar) bar.style.width = Math.round(done / N * 100) + "%";
  set("metricDone", `${done} / ${N}`);
  set("metricAvg", cnt ? `${Math.round(sum / cnt)} ball` : "—");
}

function renderCards() {
  const grid = document.getElementById("labsGrid");
  if (!grid) return;
  const prog = loadProgress();
  const q = norm(searchQuery.trim());
  const list = LABS.filter(l => {
    if (activeGroup !== "all" && l.group !== activeGroup) return false;
    if (!q) return true;
    return norm(`${l.id} ${l.title} ${l.desc} ${l.groupLabel} ${l.tags.join(" ")}`).includes(q);
  });
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state"><strong>Mos laboratoriya topilmadi.</strong><br>Boshqa kalit soʻz bilan qidirib koʻring yoki filtrni «Barchasi» ga qaytaring.</div>`;
    return;
  }
  grid.innerHTML = list.map(l => {
    const p = prog[l.id];
    let st = `<span class="card-status">Boshlanmagan</span>`;
    if (p && p.done) st = `<span class="card-status done">✓ ${p.score} ball</span>`;
    else if (p && p.score > 0) st = `<span class="card-status inprog">${p.score} ball</span>`;
    return `
      <a class="lab-card" href="${l.file}" style="--card-accent:${l.accent}">
        <div class="card-top">
          <div class="card-num-wrap">
            <span class="card-num">${String(l.id).padStart(2, "0")}</span>
            <span class="card-group">${l.groupLabel}</span>
          </div>
          ${st}
        </div>
        <h3>${l.title}</h3>
        <p>${l.desc}</p>
        <div class="card-tags">${l.tags.map(t => `<span>${t}</span>`).join("")}</div>
        <div class="card-foot">
          <span class="meta">${l.stages}</span>
          <span>Boshlash <span class="arrow">→</span></span>
        </div>
      </a>`;
  }).join("");
}

/* ============ HERO: SVG laboratoriya sahnasi ============ */
function heroSVG() {
  const tubes = [
    { c: "#2f6fd6", l: "Biuret" },
    { c: "#1d3f9e", l: "Berlin lazuri" },
    { c: "#b34a1c", l: "Feling" },
    { c: "#e05a8c", l: "Fenolftalein" },
    { c: "#e8b23a", l: "Ksantoprotein" }
  ];
  let s = `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rangli reaksiyalar: probirkalarda biuret, berlin lazuri, Feling, fenolftalein va ksantoprotein">
  <defs>
    <linearGradient id="hbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16464b"/><stop offset="1" stop-color="#0c2a2e"/></linearGradient>
    <linearGradient id="hgl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient>
    <radialGradient id="hglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="640" height="400" fill="url(#hbg)"/>
  <g stroke="#ffffff" stroke-opacity=".05">${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="400"/>`).join("")}${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${i * 40}" x2="640" y2="${i * 40}"/>`).join("")}</g>
  <circle cx="320" cy="200" r="230" fill="url(#hglow)"/>
  <rect x="0" y="318" width="640" height="82" fill="#0a2124"/>
  <rect x="0" y="314" width="640" height="6" fill="#3d6b6f"/>
  <rect x="70" y="222" width="500" height="12" rx="3" fill="#8a5a33"/>
  <rect x="84" y="234" width="10" height="80" fill="#6e4526"/><rect x="546" y="234" width="10" height="80" fill="#6e4526"/>`;
  tubes.forEach((t, i) => {
    const x = 110 + i * 100, top = 70, h = 210, w = 40;
    const lvl = 0.42 + (i % 2) * 0.08;
    const ly = top + h - h * lvl;
    s += `<g class="h-tube" style="animation-delay:${i * 0.35}s">
      <path d="M${x - w / 2} ${top} V${top + h - w / 2} a${w / 2} ${w / 2} 0 0 0 ${w} 0 V${top}" fill="#e9f3f4" fill-opacity=".1" stroke="#a9c9cc" stroke-width="2.5"/>
      <path d="M${x - w / 2 + 2} ${ly} V${top + h - w / 2} a${w / 2 - 2} ${w / 2 - 2} 0 0 0 ${w - 4} 0 V${ly} Z" fill="${t.c}" opacity=".9"/>
      <ellipse cx="${x}" cy="${ly}" rx="${w / 2 - 2}" ry="3" fill="#fff" opacity=".25"/>
      <rect x="${x - w / 2 - 4}" y="${top - 6}" width="${w + 8}" height="8" rx="3" fill="#a9c9cc"/>
      <path d="M${x - w / 2 + 4} ${top + 8} V${top + h - 26}" stroke="url(#hgl)" stroke-width="6" stroke-linecap="round"/>
      ${[0, 1, 2].map(k => `<circle class="h-bub" cx="${x - 8 + k * 8}" cy="${top + h - 20}" r="${2 + k % 2}" fill="#fff" opacity=".5" style="animation-delay:${(i * 0.5 + k * 0.7).toFixed(1)}s"/>`).join("")}
      <text x="${x}" y="${top + h + 54}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#cfe3e4">${t.l}</text>
    </g>`;
  });
  s += `<g font-family="ui-monospace,monospace" font-size="13" fill="#ffd27a" opacity=".85">
    <text x="24" y="34">pH 7,36–7,44</text>
    <text x="616" y="34" text-anchor="end">C₆H₁₂O₆</text>
  </g></svg>`;
  return s;
}

/* ============ INTERAKTIV pH SHKALASI ============ */
const UNIV = [
  [0, "#c62828"], [2, "#e5531a"], [4, "#f2a31c"], [6, "#e8d32a"], [7, "#7cbf3a"],
  [8, "#2f9a5a"], [10, "#2369b3"], [12, "#4b3a9e"], [14, "#5b2a7e"]
];
const FLUIDS = [
  { ph: 1.5, n: "Oshqozon shirasi", d: "Erkin HCl hisobiga juda kislotali muhit (pH 0,9–2,0): pepsinni faollashtiradi va mikroblarni yoʻqotadi. 3-laboratoriya ishi." },
  { ph: 4.5, n: "Siydik (kislotali chegara)", d: "Siydik pH i 4,5–8,0 oraligʻida oʻzgaradi — ovqatlanish va kislota-ishqor holatiga bogʻliq." },
  { ph: 6.8, n: "Soʻlak", d: "Soʻlak pH i 6,4–7,4; amilaza fermenti shu muhitda faol, fosfat va gidrokarbonat buferlari ushlab turadi." },
  { ph: 7.4, n: "Qon plazmasi", d: "pH 7,36–7,44 — gidrokarbonat, fosfat, gemoglobin va oqsil buferlari tufayli juda barqaror. 7,0 dan past yoki 7,8 dan yuqori — hayot uchun xavfli." },
  { ph: 8.2, n: "Oʻt suyuqligi / ichak shirasi", d: "Kuchsiz ishqoriy (pH 7,8–8,6): oshqozondan kelgan kislotali massani neytrallaydi, lipaza va tripsin uchun qulay." }
];
function phColor(ph) {
  for (let i = 1; i < UNIV.length; i++) {
    if (ph <= UNIV[i][0]) {
      const [a, ca] = UNIV[i - 1], [b, cb] = UNIV[i];
      const t = (ph - a) / (b - a);
      const p = h => [1, 3, 5].map(k => parseInt(h.substr(k, 2), 16));
      const A = p(ca), B = p(cb);
      return "#" + A.map((v, k) => Math.round(v + (B[k] - v) * t).toString(16).padStart(2, "0")).join("");
    }
  }
  return UNIV[UNIV.length - 1][1];
}
function updatePH(val) {
  const ph = val / 10;
  const svg = document.getElementById("twSvg"), ro = document.getElementById("twReadout"), ds = document.getElementById("twDesc");
  if (!svg || !ro || !ds) return;
  const near = FLUIDS.reduce((a, f) => Math.abs(f.ph - ph) < Math.abs(a.ph - ph) ? f : a);
  const H = Math.pow(10, -ph);
  const muhit = ph < 6.95 ? "kislotali" : ph > 7.05 ? "ishqoriy" : "neytral";
  ro.textContent = `pH ${ph.toFixed(1).replace(".", ",")} · ${muhit}`;
  ds.innerHTML = Math.abs(near.ph - ph) <= 0.6
    ? `<b>${near.n}:</b> ${near.d}`
    : `[H⁺] = ${H.toExponential(1).replace(".", ",").replace("e-", "·10⁻").replace("e+0", "")} mol/l. Shkalada biologik suyuqliklarni topish uchun surgichni suring.`;
  const c = phColor(ph);
  let marks = FLUIDS.map(f => `<line x1="${8 + f.ph / 14 * 134}" y1="44" x2="${8 + f.ph / 14 * 134}" y2="50" stroke="#cfe3e4" stroke-width=".8"/>`).join("");
  let grad = UNIV.map(([p, col]) => `<stop offset="${p / 14}" stop-color="${col}"/>`).join("");
  svg.innerHTML = `
    <defs><linearGradient id="phg">${grad}</linearGradient></defs>
    <rect width="150" height="54" fill="#0c2427"/>
    <rect x="55" y="4" width="40" height="34" rx="4" fill="${c}" opacity=".88" stroke="#7aa4a8" stroke-width="1.2"/>
    <rect x="58" y="6" width="4" height="30" rx="2" fill="#fff" opacity=".22"/>
    <rect x="8" y="44" width="134" height="6" rx="3" fill="url(#phg)"/>
    ${marks}
    <circle cx="${8 + ph / 14 * 134}" cy="47" r="3.6" fill="#fff" stroke="#0c2427" stroke-width="1.2"/>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const hero = document.getElementById("heroArt");
  if (hero) hero.innerHTML = heroSVG();
  renderSummary();
  renderCards();

  document.querySelectorAll(".filter-btn").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeGroup = btn.dataset.group;
    renderCards();
  }));

  const si = document.getElementById("labSearch");
  if (si) si.addEventListener("input", e => { searchQuery = e.target.value; renderCards(); });

  const sl = document.getElementById("twSlider");
  if (sl) { updatePH(+sl.value); sl.addEventListener("input", e => updatePH(+e.target.value)); }

  const rb = document.getElementById("resetProgress");
  if (rb) rb.addEventListener("click", () => {
    if (confirm(`Barcha ${N} ta laboratoriya boʻyicha saqlangan natijalarni tozalaysizmi?`)) {
      localStorage.removeItem(PROG_KEY);
      renderSummary(); renderCards();
    }
  });

  const igs = document.querySelectorAll(".ig-credit");
  if (igs.length) {
    const IG_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>`;
    const prev = Number(sessionStorage.getItem("tk_last_ig_fx"));
    const pool = [0, 1, 2, 3, 4, 5, 6, 7].filter(i => i !== prev);
    const fx = pool[Math.floor(Math.random() * pool.length)];
    try { sessionStorage.setItem("tk_last_ig_fx", String(fx)); } catch {}
    igs.forEach(ig => { ig.innerHTML = `${IG_SVG}<span>@hayitali1612</span>`; ig.classList.add("ig-fx-" + fx); });
  }
});
