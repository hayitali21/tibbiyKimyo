"use strict";
/* Tibbiy Kimyo — bosh sahifa: 10 laboratoriya menyusi, qidiruv va progress */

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

document.addEventListener("DOMContentLoaded", () => {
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
