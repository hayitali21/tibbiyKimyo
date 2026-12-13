"use strict";
/* 1-laboratoriya: Biogen s-, p- va d-elementlar ionlarining analitik reaksiyalari */
const C = {
  aq: "rgba(214,234,242,.5)", fe3: "rgba(206,150,50,.62)", fe2: "rgba(186,222,180,.55)", cr: "rgba(70,135,95,.72)",
  mn: "rgba(240,215,220,.45)", co: "rgba(232,130,165,.62)", k4: "rgba(240,222,120,.6)", k3: "rgba(226,160,48,.7)"
};
const tube = (id, label, sub) => ({ id, type: "tube", label, sub });

TK.start({
  id: 1,
  short: "Biogen ionlarga sifat reaksiyalari",
  title: "Biogen s-, p- va d-elementlar ionlarining analitik reaksiyalari. Noorganogen elementlar ionlariga sifat reaksiyalari",
  goal: "Talabalarni biogen va noorganogen elementlar kimyosi hamda sifat analizi asoslari bilan tanishtirish.",
  equip: ["stakan", "shisha tayoqcha", "voronka", "filtr qogʻoz", "probirkalar", "gaz gorelkasi", "kolbalar", "elektr isitgich", "Ca²⁺, Cr³⁺, Fe³⁺, Fe²⁺, Mn²⁺, Co²⁺, Zn²⁺, Ba²⁺, Hg²⁺, Pb²⁺ tuzlari va ularga xos reagentlar"],
  theory: `<p><b>Biogen elementlar</b> — tirik organizm tarkibiga kiruvchi va hayotiy jarayonlarda ishtirok etuvchi elementlar (C, H, O, N, P, S — organogenlar; Ca, K, Na, Mg, Fe, Zn, Co, Mn, Cu va b.).</p>
    <p><b>Sifat reaksiyasi</b> — ionni oʻziga xos tashqi belgi (choʻkma tushishi, rang paydo boʻlishi, gaz ajralishi) orqali aniqlash.</p>
    <ul><li><b>Ca²⁺</b> — suyak va tish, qon ivishi; oksalat bilan oq CaC₂O₄↓.</li>
    <li><b>Fe²⁺/Fe³⁺</b> — gemoglobin, mioglobin, sitoxromlar; «berlin zangorisi», «turnbul koʻki», tiotsianat bilan qon-qizil rang.</li>
    <li><b>Zn²⁺</b> — 300 dan ortiq fermentlar (karboangidraza, insulin); K₄[Fe(CN)₆] bilan oq choʻkma.</li>
    <li><b>Co²⁺</b> — vitamin B₁₂ (kobalamin) markazi; karbonat bilan pushti choʻkma.</li>
    <li><b>Mn²⁺</b> — fermentlar faollovchisi; Mn(OH)₂ havoda qoʻngʻirlashadi.</li>
    <li><b>Cr³⁺</b> — glyukozaga tolerantlik omili; kulrang-yashil Cr(OH)₃↓.</li></ul>`,
  conclusion: "Biogen d-elementlarning ionlari oʻziga xos reagentlar bilan xarakterli choʻkma yoki rang hosil qiladi: Ca²⁺ — oq CaC₂O₄↓, Cr³⁺ — kulrang-yashil Cr(OH)₃↓, Mn²⁺ — oq, havoda qoʻngʻirlashuvchi Mn(OH)₂↓, Fe³⁺ — qon-qizil Fe(SCN)₃ va «berlin zangorisi», Fe²⁺ — «turnbul koʻki», Zn²⁺ — oq Zn₂[Fe(CN)₆]↓, Co²⁺ — pushti choʻkma. Bu reaksiyalar biologik suyuqliklarda ionlarni sifat jihatdan aniqlashda qoʻllaniladi.",
  stages: [
    {
      tab: "Ca²⁺ · Cr³⁺ · Mn²⁺",
      title: "1–2–5-tajribalar: Ca²⁺, Cr³⁺ va Mn²⁺ ionlari",
      intro: "Uchta probirkaga tuzlar eritmasini solib, har biriga xos reagent qoʻshing. Choʻkma rangiga eʼtibor bering.",
      caption: "Ca²⁺ · Cr³⁺ · Mn²⁺ — choʻktirish reaksiyalari",
      reagents: [
        { id: "ca", name: "CaCl₂", tag: "CaCl₂", c: C.aq },
        { id: "cr", name: "CrCl₃", tag: "CrCl₃", c: C.cr },
        { id: "mn", name: "Mn(NO₃)₂", tag: "Mn²⁺", c: C.mn },
        { id: "ox", name: "Na₂C₂O₄", tag: "OKSALAT", c: C.aq },
        { id: "naoh", name: "NaOH", tag: "NaOH", c: C.aq, cap: "#7a2a2a" }
      ],
      vessels: [tube("t1", "1-probirka", "Ca²⁺"), tube("t2", "2-probirka", "Cr³⁺"), tube("t3", "3-probirka", "Mn²⁺")],
      steps: [
        { t: "1-probirkaga CaCl₂ eritmasidan soling", amt: "5–6 tomchi", r: "ca", v: "t1", fx: { t1: { c: C.aq, lvl: .22 } } },
        { t: "1-probirkaga Na₂C₂O₄ reaktivini qoʻshing", amt: "5–6 tomchi", r: "ox", v: "t1", fx: { t1: { dLvl: .18, ppt: { c: "#f7f7f2", amt: 1 }, turb: .35 } },
          obs: "Ca²⁺: oq kristall choʻkma — kalsiy oksalat CaC₂O₄↓", eq: "CaCl₂ + Na₂C₂O₄ → CaC₂O₄↓ + 2NaCl" },
        { t: "2-probirkaga CrCl₃ eritmasidan soling", amt: "5–6 tomchi", r: "cr", v: "t2", fx: { t2: { c: C.cr, lvl: .22 } } },
        { t: "2-probirkaga choʻkma hosil boʻlguncha NaOH qoʻshing", amt: "2–3 tomchi", r: "naoh", v: "t2", fx: { t2: { dLvl: .1, c: "rgba(140,170,150,.45)", ppt: { c: "#6d8b68", amt: 1 }, turb: .25, tc: "#9bb397" } },
          obs: "Cr³⁺: kulrang-yashil iviqsimon choʻkma — Cr(OH)₃↓", eq: "CrCl₃ + 3NaOH → Cr(OH)₃↓ + 3NaCl" },
        { t: "3-probirkaga Mn(NO₃)₂ eritmasidan soling", amt: "4–5 tomchi", r: "mn", v: "t3", fx: { t3: { c: C.mn, lvl: .2 } } },
        { t: "3-probirkaga NaOH qoʻshing", amt: "4–5 tomchi", r: "naoh", v: "t3", fx: { t3: { dLvl: .16, ppt: { c: "#efeadf", amt: 1 }, turb: .3, tc: "#f3efe6" } },
          obs: "Mn²⁺: oq choʻkma — Mn(OH)₂↓", eq: "Mn(NO₃)₂ + 2NaOH → Mn(OH)₂↓ + 2NaNO₃" },
        { t: "3-probirkani havoda biroz qoldiring (kuzating)", amt: "2–3 daqiqa", tool: "wait", v: "t3", speed: 3, fx: { t3: { ppt: { c: "#7b4a28", amt: 1.1 }, tc: "#a77955", turb: .25 } },
          obs: "Oq Mn(OH)₂ havo kislorodi taʼsirida qoʻngʻir MnO(OH)₂ ga oksidlanadi", eq: "2Mn(OH)₂ + O₂ → 2MnO(OH)₂↓" }
      ],
      q: [
        { q: "Ca²⁺ ioni oksalat bilan qanday choʻkma beradi?", o: ["Oq kristall CaC₂O₄↓", "Koʻk CaC₂O₄↓", "Qizil-qoʻngʻir Ca(OH)₂↓", "Choʻkma bermaydi"], e: "Kalsiy oksalat suvda deyarli erimaydi — siydikdagi oksalat toshlarining asosi ham shu." },
        { q: "Oq Mn(OH)₂ choʻkmasi havoda nima uchun qoʻngʻirlashadi?", o: ["O₂ taʼsirida MnO(OH)₂ ga oksidlanadi", "Suvni yoʻqotib MnO ga aylanadi", "CO₂ bilan MnCO₃ hosil qiladi", "Yorugʻlikda parchalanadi"] }
      ]
    },
    {
      tab: "Fe³⁺ · Fe²⁺",
      title: "3–4-tajribalar: temir ionlariga sifat reaksiyalari",
      intro: "Fe³⁺ ni tiotsianat va sariq qon tuzi K₄[Fe(CN)₆], Fe²⁺ ni qizil qon tuzi K₃[Fe(CN)₆] bilan aniqlang.",
      caption: "Fe³⁺ va Fe²⁺ — kompleks hosil qilish reaksiyalari",
      reagents: [
        { id: "fe3", name: "FeCl₃", tag: "FeCl₃", c: C.fe3 },
        { id: "fe2", name: "FeSO₄", tag: "FeSO₄", c: C.fe2 },
        { id: "scn", name: "NH₄CNS", tag: "NH₄SCN", c: C.aq },
        { id: "k4", name: "K₄[Fe(CN)₆]", tag: "SARIQ QT", c: C.k4, cap: "#9a7b1c" },
        { id: "k3", name: "K₃[Fe(CN)₆]", tag: "QIZIL QT", c: C.k3, cap: "#9a3b1c" }
      ],
      vessels: [tube("t1", "1-probirka", "Fe³⁺ + CNS⁻"), tube("t2", "2-probirka", "Fe³⁺ + K₄[Fe(CN)₆]"), tube("t3", "3-probirka", "Fe²⁺ + K₃[Fe(CN)₆]")],
      steps: [
        { t: "1-probirkaga FeCl₃ eritmasidan soling", amt: "4–5 tomchi", r: "fe3", v: "t1", fx: { t1: { c: C.fe3, lvl: .2 } } },
        { t: "1-probirkaga NH₄CNS qoʻshing", amt: "4–5 tomchi", r: "scn", v: "t1", fx: { t1: { dLvl: .16, c: "rgba(150,8,18,.93)" } },
          obs: "Fe³⁺ + CNS⁻: qonga oʻxshash toʻq qizil rang — Fe(SCN)₃", eq: "FeCl₃ + 3NH₄CNS → Fe(CNS)₃ + 3NH₄Cl" },
        { t: "2-probirkaga FeCl₃ eritmasidan soling", amt: "4–5 tomchi", r: "fe3", v: "t2", fx: { t2: { c: C.fe3, lvl: .2 } } },
        { t: "2-probirkaga K₄[Fe(CN)₆] qoʻshing", amt: "4–5 tomchi", r: "k4", v: "t2", fx: { t2: { dLvl: .16, c: "rgba(30,62,150,.85)", ppt: { c: "#1b3a8f", amt: 1.1 } } },
          obs: "Fe³⁺: toʻq koʻk choʻkma — «berlin zangorisi»", eq: "4FeCl₃ + 3K₄[Fe(CN)₆] → Fe₄[Fe(CN)₆]₃↓ + 12KCl" },
        { t: "3-probirkaga FeSO₄ eritmasidan soling", amt: "4–5 tomchi", r: "fe2", v: "t3", fx: { t3: { c: C.fe2, lvl: .2 } } },
        { t: "3-probirkaga K₃[Fe(CN)₆] qoʻshing", amt: "4–5 tomchi", r: "k3", v: "t3", fx: { t3: { dLvl: .16, c: "rgba(28,56,140,.85)", ppt: { c: "#1a347f", amt: 1.1 } } },
          obs: "Fe²⁺: toʻq koʻk choʻkma — «turnbul koʻki»", eq: "3FeSO₄ + 2K₃[Fe(CN)₆] → Fe₃[Fe(CN)₆]₂↓ + 3K₂SO₄" }
      ],
      q: [
        { q: "Fe³⁺ ionini aniqlash uchun qaysi reaktiv qon-qizil rang beradi?", o: ["NH₄CNS (ammoniy tiotsianat)", "K₃[Fe(CN)₆]", "Na₂C₂O₄", "NaOH"] },
        { q: "«Turnbul koʻki» qaysi ion uchun xos reaksiya mahsuloti?", o: ["Fe²⁺ — K₃[Fe(CN)₆] bilan", "Fe³⁺ — K₄[Fe(CN)₆] bilan", "Co²⁺ — Na₂CO₃ bilan", "Zn²⁺ — K₄[Fe(CN)₆] bilan"] }
      ]
    },
    {
      tab: "Zn²⁺ · Co²⁺",
      title: "6–7-tajribalar: Zn²⁺ va Co²⁺ ionlari",
      intro: "Rux ionini sariq qon tuzi bilan, kobalt ionini natriy karbonat bilan aniqlang.",
      caption: "Zn²⁺ va Co²⁺ — choʻktirish reaksiyalari",
      reagents: [
        { id: "zn", name: "ZnCl₂", tag: "ZnCl₂", c: C.aq },
        { id: "co", name: "CoCl₂", tag: "CoCl₂", c: C.co },
        { id: "k4", name: "K₄[Fe(CN)₆]", tag: "SARIQ QT", c: C.k4, cap: "#9a7b1c" },
        { id: "soda", name: "Na₂CO₃", tag: "SODA", c: C.aq }
      ],
      vessels: [tube("t1", "1-probirka", "Zn²⁺"), tube("t2", "2-probirka", "Co²⁺")],
      steps: [
        { t: "1-probirkaga ZnCl₂ eritmasidan soling", amt: "4–5 tomchi", r: "zn", v: "t1", fx: { t1: { c: C.aq, lvl: .2 } } },
        { t: "1-probirkaga K₄[Fe(CN)₆] qoʻshing", amt: "4–5 tomchi", r: "k4", v: "t1", fx: { t1: { dLvl: .16, c: "rgba(240,236,205,.55)", ppt: { c: "#f5f4ec", amt: 1 }, turb: .4 } },
          obs: "Zn²⁺: oq choʻkma — Zn₂[Fe(CN)₆]↓", eq: "2ZnCl₂ + K₄[Fe(CN)₆] → Zn₂[Fe(CN)₆]↓ + 4KCl" },
        { t: "2-probirkaga CoCl₂ eritmasidan soling", amt: "4–5 tomchi", r: "co", v: "t2", fx: { t2: { c: C.co, lvl: .2 } } },
        { t: "2-probirkaga Na₂CO₃ qoʻshing", amt: "4–5 tomchi", r: "soda", v: "t2", fx: { t2: { dLvl: .16, c: "rgba(235,170,195,.45)", ppt: { c: "#d77ea0", amt: 1 }, turb: .2, tc: "#e9a9c1" } },
          obs: "Co²⁺: pushti rangli choʻkma — CoCO₃↓ (asosli tuz)", eq: "CoCl₂ + Na₂CO₃ → CoCO₃↓ + 2NaCl" }
      ],
      q: [
        { q: "Vitamin B₁₂ (kobalamin) markazida qaysi biogen element joylashgan?", o: ["Kobalt (Co)", "Temir (Fe)", "Rux (Zn)", "Marganets (Mn)"] },
        { q: "Zn²⁺ ioni K₄[Fe(CN)₆] bilan qanday choʻkma hosil qiladi?", o: ["Oq Zn₂[Fe(CN)₆]↓", "Koʻk Zn₂[Fe(CN)₆]↓", "Qizil ZnCO₃↓", "Choʻkma hosil boʻlmaydi"] }
      ]
    }
  ],
  quiz: [
    { q: "Quyidagilardan qaysi biri organogen element emas?", o: ["Fe", "C", "N", "P"], e: "Organogenlar: C, H, O, N, P, S. Temir — biogen mikroelement." },
    { q: "Berlin zangorisining formulasi:", o: ["Fe₄[Fe(CN)₆]₃", "Fe₃[Fe(CN)₆]₂", "Fe(SCN)₃", "K₄[Fe(CN)₆]"] },
    { q: "Cr³⁺ ioniga NaOH qoʻshilganda qanday choʻkma tushadi?", o: ["Kulrang-yashil Cr(OH)₃", "Oq Cr(OH)₃", "Sariq Na₂CrO₄", "Qora Cr₂O₃"] },
    { q: "Gemoglobin tarkibidagi temir qaysi oksidlanish darajasida kislorodni bogʻlaydi?", o: ["+2", "+3", "0", "+6"] },
    { q: "Sifat reaksiyasining tashqi belgisi boʻlmagan javobni toping:", o: ["Eritma massasining oʻzgarishi", "Choʻkma tushishi", "Rang paydo boʻlishi", "Gaz ajralishi"] }
  ]
});
