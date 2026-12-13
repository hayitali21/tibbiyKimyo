"use strict";
/* 10-laboratoriya: Sovun olish va xossalari */
const W = "rgba(210,232,245,.42)", OIL = "rgba(238,200,70,.75)", SOAP = "rgba(240,230,195,.6)";
const tube = (id, label, sub) => ({ id, type: "tube", label, sub });

TK.start({
  id: 10,
  short: "Sovun va yogʻ kislotalari",
  title: "Sovun olish va xossalarini tekshirish. Sovundan erkin yogʻ kislotalarini ajratish. Yogʻ kislotalarining toʻyinmaganligini isbotlash",
  goal: "Sovunni laboratoriya sharoitida olish usulini va uning xossalarini oʻrganish.",
  equip: ["oʻsimlik yogʻi yoki hayvon yogʻi", "KOH ning 30% li spirtli eritmasi", "15% HCl", "10% CaCl₂", "bromli suv", "distillangan suv", "shisha nayli rezina tiqinli keng probirka", "sinov naychalari", "suv hammomi", "mo'rili shkaf"],
  theory: `<p><b>Yogʻlar</b> — glitserin va yuqori yogʻ kislotalarining murakkab efirlari (triatsilglitserinlar). Ishqoriy gidrolizi — <b>sovunlanish</b>:</p>
    <div class="eq">Triglitserid + 3KOH → C₃H₅(OH)₃ + 3R–COOK (kaliyli — suyuq sovun)</div>
    <p>Natriyli sovunlar qattiq, kaliyli sovunlar suyuq. Sovun molekulasi <b>difil</b>: gidrofob uglevodorod «dum» va gidrofil –COO⁻ «bosh» — shu sababli yuvuvchi taʼsirga ega (mitsellalar hosil qiladi).</p>
    <ul><li>Kuchli kislota sovundan erkin yogʻ kislotalarini siqib chiqaradi: R–COOK + HCl → R–COOH + KCl.</li>
    <li>Qattiq suvdagi Ca²⁺, Mg²⁺ bilan <b>erimaydigan sovunlar</b> hosil boʻladi — sovun koʻpiklanmaydi.</li>
    <li><b>Toʻyinmagan</b> yogʻ kislotalari (olein, linol, linolen) bromli suvni rangsizlantiradi — qoʻsh bogʻ (C=C) bor.</li></ul>`,
  conclusion: "Oʻsimlik yogʻi KOH ning spirtli eritmasi bilan qizdirilganda sovunlanib, kaliyli sovun va glitserin hosil qildi. Sovun eritmasiga HCl qoʻshilganda suyuqlik yuzasiga erkin yogʻ kislotalari ajraldi, CaCl₂ qoʻshilganda erimaydigan kalsiyli sovun choʻkdi (qattiq suvda sovunning yomon koʻpiklanish sababi). Bromli suvning rangsizlanishi yogʻ kislotalari tarkibida qoʻsh bogʻlar borligini isbotladi.",
  stages: [
    {
      tab: "Sovunlash",
      title: "1-topshiriq: yogʻlarni sovunlash",
      intro: "Keng probirkaga yogʻ va KOH ning spirtli eritmasini solib, tiqin bilan berkitib qaynoq suv hammomida qizdiring. Ishning bu qismi moʻrili shkafda bajariladi!",
      caption: "Ishqoriy gidroliz (sovunlanish)",
      reagents: [
        { id: "oil", name: "Oʻsimlik yogʻi", tag: "YOGʻ", c: OIL },
        { id: "koh", name: "KOH 30% (spirtda)", tag: "KOH", c: W, cap: "#7a2a2a" },
        { id: "hw", name: "Issiq suv", tag: "H₂O", c: W }
      ],
      vessels: [tube("t", "Keng probirka", "yogʻ + KOH")],
      steps: [
        { t: "Probirkaga oʻsimlik yogʻidan soling", amt: "1 sm³", r: "oil", v: "t", fx: { t: { c: OIL, lvl: .08 } } },
        { t: "KOH ning spirtli eritmasidan qoʻshing", amt: "10 sm³", r: "koh", v: "t", pour: true, fx: { t: { c: "rgba(225,238,240,.45)", lvl: .5, layer: OIL, layerH: .05 } }, obs: "Ikki qatlam: yogʻ yuzada suzib turibdi" },
        { t: "Qaynoq suv hammomida qizdiring", amt: "25–30 daqiqa", tool: "bath", v: "t", speed: 4, fx: { t: { bath: "hot", temp: 95, layerH: 0, c: "rgba(240,225,170,.6)" } },
          obs: "Yogʻ qatlami yoʻqoldi — bir jinsli eritma (sovunlanish tugadi)", eq: "(C₁₇H₃₃COO)₃C₃H₅ + 3KOH → C₃H₅(OH)₃ + 3C₁₇H₃₃COOK" },
        { t: "Suv hammomidan olib, issiq suv quying", amt: "10 sm³", r: "hw", v: "t", pour: true, fx: { t: { bath: null, temp: null, lvl: .82, c: SOAP } } },
        { t: "Chayqating", tool: "shake", v: "t", fx: { t: { foam: 1 } }, obs: "Koʻp koʻpik — kaliyli sovun eritmasi hosil boʻldi" }
      ],
      result: `<p class="note">⚠️ Bu preparat bilan qoʻl, yuz yuvish va boshqa maishiy maqsadlarda foydalanish qatʼiyan man etiladi!</p>`,
      q: [
        { q: "Sovunlanish reaksiyasining mahsulotlari:", o: ["Glitserin va yogʻ kislotalarining tuzlari", "Etanol va sirka kislota", "Glyukoza va CO₂", "Aminokislotalar"] },
        { q: "Kaliyli sovunlar qanday boʻladi?", o: ["Suyuq (yumshoq)", "Qattiq", "Suvda erimaydigan", "Gaz holida"] }
      ]
    },
    {
      tab: "Yogʻ kislotalar",
      title: "2-topshiriq: erkin yogʻ kislotalarini ajratib olish",
      intro: "Sovun eritmasining 3 sm³ iga, suyuqlik yuzasiga suzuvchi erkin yogʻ kislotalari ajralguncha, 15% HCl ni ehtiyotkorlik bilan qismlab qoʻshing.",
      caption: "R–COOK + HCl → R–COOH + KCl",
      reagents: [{ id: "soap", name: "Sovun eritmasi", tag: "SOVUN", c: SOAP }, { id: "hcl", name: "HCl 15%", tag: "HCl", c: W, cap: "#7a2a2a" }],
      vessels: [tube("t", "Probirka", "3 sm³ sovun")],
      steps: [
        { t: "Probirkaga sovun eritmasidan soling", amt: "3 sm³", r: "soap", v: "t", fx: { t: { c: SOAP, lvl: .35 } } },
        { t: "HCl ni qismlab qoʻshing", amt: "1–2 sm³", r: "hcl", v: "t", speed: 2.5, fx: { t: { dLvl: .12, c: "rgba(225,238,240,.45)", turb: .35, tc: "#f3f0e2", layer: "rgba(240,215,120,.9)", layerH: .07 } },
          obs: "Suyuqlik yuzasida moysimon qatlam — erkin yogʻ kislotalari ajraldi", eq: "C₁₇H₃₃COOK + HCl → C₁₇H₃₃COOH + KCl" }
      ],
      q: [
        { q: "Nima uchun yogʻ kislotalari suyuqlik yuzasiga chiqadi?", o: ["Suvda erimaydi va suvdan yengil", "Gaz holida", "Suvdan ogʻir", "Kristallanadi"] },
        { q: "Bu reaksiya qaysi qoidaga asoslangan?", o: ["Kuchli kislota kuchsiz kislotani tuzidan siqib chiqaradi", "Oksidlanish", "Polimerlanish", "Gidrogenlash"] }
      ]
    },
    {
      tab: "Erimaydigan sovun",
      title: "3-topshiriq: erimaydigan sovun hosil boʻlishi",
      intro: "Sovun eritmasining 2 sm³ iga 1 sm³ 10% li CaCl₂ eritmasidan qoʻshing.",
      caption: "Qattiq suvda sovun nima uchun koʻpiklanmaydi?",
      reagents: [{ id: "soap", name: "Sovun eritmasi", tag: "SOVUN", c: SOAP }, { id: "ca", name: "CaCl₂ 10%", tag: "CaCl₂", c: W }],
      vessels: [tube("t", "Probirka", "2 sm³ sovun")],
      steps: [
        { t: "Probirkaga sovun eritmasidan soling", amt: "2 sm³", r: "soap", v: "t", fx: { t: { c: SOAP, lvl: .28 } } },
        { t: "CaCl₂ eritmasini qoʻshing", amt: "1 sm³", r: "ca", v: "t", speed: 2, fx: { t: { dLvl: .14, c: "rgba(225,235,238,.4)", ppt: { c: "#f5f3ea", amt: 1.2 }, turb: .4, tc: "#f1eee2" } },
          obs: "Oq parchasimon choʻkma — kalsiyli (erimaydigan) sovun", eq: "2C₁₇H₃₅COOK + CaCl₂ → (C₁₇H₃₅COO)₂Ca↓ + 2KCl" },
        { t: "Chayqatib koʻring", tool: "shake", v: "t", fx: { t: { foam: .12 } }, obs: "Koʻpik deyarli hosil boʻlmadi" }
      ],
      q: [
        { q: "Qattiq suvda sovun nima uchun yomon koʻpiklanadi?", o: ["Ca²⁺, Mg²⁺ bilan erimaydigan sovun hosil boʻladi", "Suv juda sovuq", "Sovun parchalanadi", "Suvda NaCl koʻp"] },
        { q: "Kalsiyli sovun formulasi:", o: ["(C₁₇H₃₅COO)₂Ca", "C₁₇H₃₅COOCa", "Ca(OH)₂", "CaCO₃"] }
      ]
    },
    {
      tab: "Toʻyinmaganlik",
      title: "Yogʻ kislotalarining toʻyinmaganligini isbotlash",
      intro: "Oʻsimlik yogʻi (olein kislota qoldiqlari) bromli suvni rangsizlantiradimi? Taqqoslash uchun parafin moyi oling.",
      caption: "–CH=CH– + Br₂ → –CHBr–CHBr–",
      reagents: [{ id: "oil", name: "Oʻsimlik yogʻi", tag: "YOGʻ", c: OIL }, { id: "par", name: "Parafin moyi", tag: "PARAFIN", c: "rgba(240,240,235,.6)" }, { id: "br", name: "Bromli suv", tag: "Br₂/H₂O", c: "rgba(205,120,30,.75)", cap: "#7a3a10" }],
      vessels: [tube("t1", "1-probirka", "oʻsimlik yogʻi"), tube("t2", "2-probirka", "parafin (nazorat)")],
      steps: [
        { t: "1-probirkaga oʻsimlik yogʻidan soling", amt: "5 tomchi", r: "oil", v: "t1", fx: { t1: { c: OIL, lvl: .08 } } },
        { t: "2-probirkaga parafin moyi soling", amt: "5 tomchi", r: "par", v: "t2", fx: { t2: { c: "rgba(240,240,235,.6)", lvl: .08 } } },
        { t: "Ikkala probirkaga bromli suv qoʻshing", amt: "1 ml dan", r: "br", v: ["t1", "t2"], fx: { "*": { dLvl: .2, c: "rgba(205,120,30,.7)" } } },
        { t: "Chayqating", tool: "shake", v: ["t1", "t2"], speed: 2.5, fx: { t1: { c: "rgba(240,235,200,.45)", turb: .3, tc: "#f4efd8" }, t2: { c: "rgba(205,120,30,.68)" } },
          obs: "Yogʻli probirkada bromli suv rangsizlandi (C=C bor), parafinda rang saqlandi", eq: "C₁₇H₃₃COOH + Br₂ → C₁₇H₃₃Br₂COOH" }
      ],
      result: `<p class="note">Bu topshiriq mavzu nomida bor, qoʻllanmada tartibi berilmagan — umumiy darslik boʻyicha qoʻshildi.</p>`,
      q: [
        { q: "Bromli suvning rangsizlanishi nimani isbotlaydi?", o: ["Qoʻsh bogʻ (C=C) borligini", "Karboksil guruhini", "Gidroksil guruhini", "Aromatik halqani"] },
        { q: "Toʻyinmagan yogʻ kislotasi:", o: ["Olein kislota", "Stearin kislota", "Palmitin kislota", "Sirka kislota"] }
      ]
    }
  ],
  quiz: [
    { q: "Yogʻlar kimyoviy jihatdan:", o: ["Glitserin va yuqori yogʻ kislotalarining murakkab efirlari", "Uglevodlar", "Oqsillar", "Spirtlar"] },
    { q: "Natriyli sovun qanday boʻladi?", o: ["Qattiq", "Suyuq", "Gazsimon", "Suvda erimaydi"] },
    { q: "Organizmda yogʻlarni gidrolizlovchi ferment:", o: ["Lipaza", "Amilaza", "Pepsin", "Ureaza"] },
    { q: "Omega-3 yogʻ kislotalariga misol:", o: ["Linolen kislota", "Stearin kislota", "Palmitin kislota", "Moy kislota"] },
    { q: "Sovunning yuvuvchi taʼsiri nimaga asoslangan?", o: ["Difil molekulalar ifloslikni mitsellaga oʻraydi", "Kislotaligiga", "Oksidlovchiligiga", "Rangiga"] }
  ]
});
