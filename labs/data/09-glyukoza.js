"use strict";
/* 9-laboratoriya: D-glyukozadagi OH va aldegid guruhlarini aniqlash */
const W = "rgba(210,232,245,.42)";
const tube = (id, label, sub) => ({ id, type: "tube", label, sub });
const GLU = { id: "glu", name: "Glyukoza 0,5%", tag: "GLYUKOZA", c: W };
const NAOH = { id: "naoh", name: "NaOH 2 N", tag: "NaOH", c: W, cap: "#7a2a2a" };
const SAX = "rgba(40,90,210,.75)", YEL = "rgba(236,180,40,.8)", RED = "#b8321f";

TK.start({
  id: 9,
  short: "Glyukoza reaksiyalari",
  title: "D-glyukozadagi gidroksil guruhlarini aniqlash. Glyukozani mis gliseratining ishqoriy eritmasi — Gaynes reaktivi yordamida ochish",
  goal: "Glyukozada aldegid guruhi va bir nechta OH guruhlari borligini isbotlash.",
  equip: ["0,5% glyukoza", "2 N NaOH", "0,2 N CuSO₄", "Feling reaktivi", "kumush oksidning ammiakli eritmasi", "0,2 N AgNO₃", "NH₃ eritmasi", "40% NaOH", "spirt lampa", "probirka ushlagich"],
  theory: `<p><b>D-glyukoza</b> C₆H₁₂O₆ — aldogeksoza: bitta aldegid (–CHO) va beshta gidroksil (–OH) guruhga ega. Qondagi meʼyori 3,3–5,5 mmol/l.</p>
    <ul><li><b>Qoʻshni OH guruhlar</b>: Cu(OH)₂ ni xonada eritib, toʻq koʻk <b>mis saxarat</b> kompleksini hosil qiladi.</li>
    <li><b>Aldegid guruhi</b>: qizdirilganda Cu²⁺ ni Cu⁺ gacha qaytaradi: koʻk → sariq (CuOH) → qizil (Cu₂O). Shu prinsipda <b>Trommer, Feling, Gaynes</b> (mis gliserati) reaksiyalari siydikda qand (glyukozuriya) ni aniqlashda qoʻllanadi.</li>
    <li><b>Kumush koʻzgu</b> (Tollens): Ag⁺ → Ag⁰.</li>
    <li>Ishqorda qizdirilganda monosaxaridlar qatronlanib jigarrang tusga kiradi (Muur probasi).</li></ul>`,
  conclusion: "Glyukoza Cu(OH)₂ ni xona haroratida eritib toʻq koʻk mis saxaratini hosil qildi — molekulada bir nechta qoʻshni OH guruhlar bor. Qizdirilganda Cu(OH)₂ va Feling reaktivi qizil Cu₂O gacha, Tollens reaktivi esa metall kumushgacha qaytarildi — glyukozada aldegid guruhi bor. Ishqor bilan qizdirilganda glyukoza qatronlanib jigarrang tusga kirdi.",
  stages: [
    {
      tab: "Cu(OH)₂",
      title: "Tajriba I–II: glyukozaning Cu(OH)₂ bilan reaksiyasi",
      intro: "Avval xona haroratida OH guruhlarini, soʻng probirkaning yuqori qismini qizdirib aldegid guruhini isbotlang (pastki qismi nazorat).",
      caption: "Mis saxarat → CuOH → Cu₂O",
      reagents: [GLU, NAOH, { id: "cu", name: "CuSO₄ 0,2 N", tag: "CuSO₄", c: "rgba(90,150,230,.6)" }, { id: "dw", name: "Dist. suv", tag: "H₂O", c: W }],
      vessels: [tube("t", "Probirka", "glyukoza")],
      steps: [
        { t: "Probirkaga glyukoza eritmasidan soling", amt: "1 tomchi", r: "glu", v: "t", fx: { t: { c: W, lvl: .08 } } },
        { t: "NaOH eritmasidan qoʻshing", amt: "5 tomchi", r: "naoh", v: "t", fx: { t: { dLvl: .12 } } },
        { t: "1 tomchi CuSO₄ qoʻshing", r: "cu", v: "t", fx: { t: { ppt: { c: "#6aaee6", amt: .6 }, c: "rgba(140,190,235,.5)" } }, obs: "Avval havorang Cu(OH)₂ choʻkmasi hosil boʻldi" },
        { t: "Chayqating", tool: "shake", v: "t", speed: 1.5, fx: { t: { ppt: null, pptA: 0, c: SAX } },
          obs: "Choʻkma bir zumda erib, shaffof koʻk eritma — mis saxarat (glyukozada bir nechta OH guruh bor)", eq: "C₆H₁₂O₆ + Cu(OH)₂ → mis saxarat (toʻq koʻk kompleks) + 2H₂O" },
        { t: "Suv qoʻshing (suyuqlik balandligi 10–15 mm)", amt: "5–6 tomchi", r: "dw", v: "t", fx: { t: { dLvl: .1 } } },
        { t: "Probirkani burchak ostida ushlab, yuqori qismini qizdiring", tool: "heat", v: "t", speed: 3, fx: { t: { heat: true, temp: 95, c: YEL } },
          obs: "Yuqori qism sariq — CuOH hosil boʻldi (pastki qism koʻk, nazorat)" },
        { t: "Qizdirishni davom ettiring", tool: "heat", v: "t", speed: 3, fx: { t: { heat: true, temp: 100, c: "rgba(200,90,40,.75)", ppt: { c: RED, amt: .9 } } },
          obs: "Qizil Cu₂O choʻkmasi — glyukozada aldegid guruhi bor", eq: "C₆H₁₂O₆ + 2Cu(OH)₂ → C₆H₁₂O₇ (glyukon kislota) + Cu₂O↓ + 2H₂O" }
      ],
      q: [
        { q: "Xona haroratida Cu(OH)₂ ning erib, koʻk eritma hosil qilishi nimani isbotlaydi?", o: ["Bir nechta qoʻshni OH guruhlar borligini", "Aldegid guruhini", "Ketoguruhni", "Karboksil guruhini"] },
        { q: "Qizdirilganda hosil boʻlgan qizil choʻkma:", o: ["Cu₂O", "CuO", "Cu(OH)₂", "CuSO₄"] }
      ]
    },
    {
      tab: "Feling",
      title: "Tajriba III: Feling reaktivi bilan reaksiya",
      intro: "Glyukozaga Feling reaktivi (segnet tuzining mis kompleksi ishqoriy eritmada) qoʻshib, yuqori qismini qizdiring.",
      caption: "Feling (Gaynes) reaksiyasi — siydikda qandni aniqlash",
      reagents: [GLU, { id: "fel", name: "Feling reaktivi", tag: "FELING", c: "rgba(40,90,210,.75)", cap: "#1d3f8f" }],
      vessels: [tube("t", "Probirka", "glyukoza + Feling")],
      steps: [
        { t: "Probirkaga glyukoza eritmasidan soling", amt: "3 tomchi", r: "glu", v: "t", fx: { t: { c: W, lvl: .12 } } },
        { t: "Feling reaktividan qoʻshing", amt: "1 tomchi", r: "fel", v: "t", fx: { t: { c: SAX, dLvl: .06 } } },
        { t: "Yuqori qismini muloyimlik bilan qizdiring", tool: "heat", v: "t", speed: 3, fx: { t: { heat: true, temp: 95, c: YEL } }, obs: "Toʻq sariq — CuOH" },
        { t: "Qizdirishni davom ettiring", tool: "heat", v: "t", speed: 3, fx: { t: { heat: true, temp: 100, c: "rgba(205,95,40,.7)", ppt: { c: RED, amt: 1 } } },
          obs: "Qizil Cu₂O choʻkmasi — Feling reaksiyasi musbat", eq: "R–CHO + 2Cu(OH)₂ → R–COOH + Cu₂O↓ + 2H₂O" },
        { t: "Spirt lampadan oling", tool: "cool", v: "t", fx: { t: { heat: false, temp: null } } }
      ],
      q: [
        { q: "Feling reaktivi tarkibi:", o: ["CuSO₄ + segnet tuzi (K,Na-tartrat) + NaOH", "AgNO₃ + NH₃", "FeCl₃ + HCl", "KMnO₄ + H₂SO₄"] },
        { q: "Klinikada Feling / Gaynes probasi nimani aniqlash uchun ishlatilgan?", o: ["Siydikda glyukoza (glyukozuriya)", "Qonda oqsil", "Siydikda bilirubin", "Oshqozon kislotaligini"] }
      ]
    },
    {
      tab: "Kumush koʻzgu",
      title: "Tajriba IV: kumush koʻzgu reaksiyasi",
      intro: "AgNO₃ va NaOH dan hosil boʻlgan Ag₂O choʻkmasini ammiakda eriting, glyukoza qoʻshib ozgina isiting.",
      caption: "Tollens reaktivi: [Ag(NH₃)₂]OH",
      reagents: [{ id: "ag", name: "AgNO₃ 0,2 N", tag: "AgNO₃", c: W, glass: "rgba(120,90,60,.55)" }, NAOH, { id: "nh3", name: "NH₃ eritmasi", tag: "NH₃", c: W }, GLU],
      vessels: [tube("t", "Probirka", "Tollens reaktivi")],
      steps: [
        { t: "Probirkaga AgNO₃ soling", amt: "1 tomchi", r: "ag", v: "t", fx: { t: { c: W, lvl: .08 } } },
        { t: "NaOH qoʻshing", amt: "2 tomchi", r: "naoh", v: "t", fx: { t: { dLvl: .05, ppt: { c: "#5a4433", amt: .7 }, c: "rgba(150,120,90,.4)" } }, obs: "Qoʻngʻir Ag₂O choʻkmasi", eq: "2AgNO₃ + 2NaOH → Ag₂O↓ + 2NaNO₃ + H₂O" },
        { t: "Choʻkma eriguncha tomchilab ammiak qoʻshing", r: "nh3", v: "t", speed: 1.5, fx: { t: { dLvl: .1, ppt: null, pptA: 0, c: W } }, obs: "Choʻkma erib, rangsiz Tollens reaktivi hosil boʻldi", eq: "Ag₂O + 4NH₃ + H₂O → 2[Ag(NH₃)₂]OH" },
        { t: "1 tomchi glyukoza qoʻshing", r: "glu", v: "t", fx: { t: { dLvl: .04 } } },
        { t: "Ozgina isiting (qaynatmang)", tool: "bath", v: "t", speed: 3, fx: { t: { bath: "hot", temp: 60, mirror: .95, c: "rgba(80,80,80,.4)" } },
          obs: "Probirka devorlarida yorqin kumush koʻzgu qoplamasi", eq: "C₆H₁₂O₆ + 2[Ag(NH₃)₂]OH → C₆H₁₁O₇NH₄ + 2Ag↓ + 3NH₃ + H₂O" },
        { t: "Suv hammomidan oling", tool: "cool", v: "t", fx: { t: { bath: null, temp: null } } }
      ],
      q: [
        { q: "Kumush koʻzgu reaksiyasida glyukoza qanday oʻzgaradi?", o: ["Glyukon kislotaga (tuziga) oksidlanadi", "Sorbitga qaytariladi", "Fruktozaga izomerlanadi", "Spirtga bijgʻiydi"] },
        { q: "Tollens reaktivi:", o: ["[Ag(NH₃)₂]OH", "Cu(OH)₂", "AgCl", "Ag₂S"] }
      ]
    },
    {
      tab: "Ishqor + issiq",
      title: "Tajriba V: glyukozaning ishqor bilan qizdirilishi",
      intro: "4 tomchi glyukozaga 2 tomchi NaOH qoʻshib, 2–3 daqiqa muloyim qaynating.",
      caption: "Monosaxaridlarning ishqorda qatronlanishi",
      reagents: [GLU, { id: "naoh", name: "NaOH 40%", tag: "NaOH", c: W, cap: "#7a2a2a" }],
      vessels: [tube("t", "Probirka", "glyukoza + NaOH")],
      steps: [
        { t: "Probirkaga glyukoza eritmasidan soling", amt: "4 tomchi", r: "glu", v: "t", fx: { t: { c: W, lvl: .14 } } },
        { t: "NaOH qoʻshing", amt: "2 tomchi", r: "naoh", v: "t", fx: { t: { dLvl: .06 } } },
        { t: "Qaynashgacha qizdiring", tool: "heat", v: "t", speed: 3, fx: { t: { heat: true, temp: 100, c: "rgba(235,200,60,.7)" } }, obs: "Eritma sargʻaydi" },
        { t: "2–3 daqiqa muloyim qaynating", tool: "boil", v: "t", speed: 3.5, fx: { t: { heat: true, temp: 100, bubbles: true, c: "rgba(110,55,20,.9)" } },
          obs: "Eritma qora-jigarrang tusga kirdi — glyukoza ishqorda parchalanib, qatronlandi va qisman oksidlandi" },
        { t: "Qizdirishni toʻxtating", tool: "cool", v: "t", fx: { t: { heat: false, temp: null, bubbles: false } } }
      ],
      q: [
        { q: "Ishqorda qizdirilganda glyukoza nima uchun jigarrang tusga kiradi?", o: ["Parchalanib, qatronlanadi va qisman oksidlanadi", "Kumush ajraladi", "Cu₂O hosil boʻladi", "Kristallanadi"] },
        { q: "Bu reaksiya qanday nomlanadi?", o: ["Muur probasi", "Trommer probasi", "Selivanov probasi", "Biuret"] }
      ]
    }
  ],
  quiz: [
    { q: "Glyukoza molekulasida nechta OH guruh bor (ochiq shakl)?", o: ["5", "6", "4", "1"] },
    { q: "Glyukoza qaysi guruhga kiradi?", o: ["Aldogeksoza", "Ketogeksoza", "Aldopentoza", "Disaxarid"] },
    { q: "Qondagi glyukoza meʼyori:", o: ["3,3–5,5 mmol/l", "10–15 mmol/l", "0,5–1 mmol/l", "20–30 mmol/l"] },
    { q: "Glyukozaning aldegid guruhini isbotlaydigan reaksiya:", o: ["Kumush koʻzgu", "Biuret", "Ksantoprotein", "FeCl₃ bilan binafsha rang"] },
    { q: "Glyukoza qaytarilganda hosil boʻladigan olti atomli spirt:", o: ["Sorbit", "Glitserin", "Etanol", "Mannoza"] }
  ]
});
