"use strict";
/* 4-laboratoriya: Kompleks birikmalar. Suvning qattiqligini aniqlash */
const r2 = (a, b) => +(a + Math.random() * (b - a)).toFixed(2);
const TAP = "rgba(205,228,238,.5)";
const YEL = "rgba(240,200,60,.72)", ORP = "rgba(236,110,70,.78)";
const WINE = "rgba(150,30,70,.8)", BLUE = "rgba(40,80,190,.8)";
const tube = (id, label, sub) => ({ id, type: "tube", label, sub });
let baseK = r2(.85, 1.25);
let baseT = +(baseK * 2 * r2(1.15, 1.35)).toFixed(2);
const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
const klass = q => q < 4 ? "yumshoq" : q <= 8 ? "oʻrtacha qattiq" : q <= 12 ? "qattiq" : "juda qattiq";

TK.start({
  id: 4,
  short: "Suvning qattiqligi",
  title: "Kompleks birikmalarning hosil boʻlishini oʻrganish. Suvning qattiqligini kompleksonometrik titrlash usuli bilan aniqlash",
  goal: "Suvning qattiqligini standart usullar bilan aniqlash va suvni ion almashish usuli bilan yumshatishni oʻrganish.",
  equip: ["0,1 N HCl standart eritmasi", "metiloranj", "erioxrom qora T indikatori", "ammoniyli bufer eritma", "0,05 N EDTA (trilon B)", "kationit KU-4", "8–10% osh tuzi eritmasi", "AgNO₃", "3 ta 50 ml konussimon kolba", "kranli kolonka (byuretka)", "turli suv namunalari"],
  theory: `<p><b>Suvning qattiqligi</b> — undagi Ca²⁺ va Mg²⁺ ionlarining miqdori (mmol-ekv/l). Meʼyorlar: &lt; 4 — yumshoq, 4–8 — oʻrtacha, 8–12 — qattiq, &gt; 12 — juda qattiq.</p>
    <ul><li><b>Vaqtinchalik (karbonatli)</b> — Ca(HCO₃)₂, Mg(HCO₃)₂; qaynatganda yoʻqoladi. HCl bilan metiloranj ishtirokida titrlanadi.</li>
    <li><b>Doimiy (karbonatsiz)</b> — CaSO₄, CaCl₂, MgCl₂.</li>
    <li><b>Umumiy</b> — ikkalasining yigʻindisi; EDTA (trilon B) bilan kompleksonometrik titrlanadi.</li></ul>
    <p><b>Kompleksonometriya</b>: EDTA Ca²⁺ va Mg²⁺ bilan barqaror xelat komplekslar hosil qiladi (1:1). Erioxrom qora T metall bilan <b>vino-qizil</b>, erkin holda (pH 10) <b>koʻk</b> rangda.</p>
    <div class="eq">Ca²⁺ + H₂Y²⁻ → CaY²⁻ + 2H⁺   (pH ≈ 10, ammiakli bufer)</div>
    <p><b>Ion almashinish</b>: 2R–Na + Ca²⁺ → R₂Ca + 2Na⁺ — kationit Ca²⁺ va Mg²⁺ ni ushlab, oʻrniga Na⁺ beradi.</p>`,
  conclusion: "Vodoprovod suvining vaqtinchalik qattiqligi HCl bilan, umumiy qattiqligi EDTA bilan kompleksonometrik titrlash orqali aniqlandi; doimiy qattiqlik ular farqidan topildi. Na⁺-kationitdan oʻtkazilgan suvda erioxrom qora T koʻk rang berdi — Ca²⁺ va Mg²⁺ ionlari kationitda ushlanib, suv yumshatildi.",
  stages: [
    {
      type: "titr",
      tab: "Vaqtinchalik",
      title: "Vaqtinchalik (karbonatli) qattiqlikni aniqlash",
      intro: "Kolbaga 20 ml vodoprovod suvi va 1–2 tomchi metiloranj soling, sariq rang toʻq sariq-qizgʻishga oʻtguncha 0,1 N HCl bilan titrlang. 3 ta parallel.",
      caption: "Alkalimetrik titrlash · metiloranj",
      reagents: [
        { id: "tap", name: "Vodoprovod suvi", tag: "H₂O", c: TAP },
        { id: "mo", name: "Metiloranj", tag: "M/O", c: "rgba(236,120,40,.75)", cap: "#a8551c" }
      ],
      vessels: [{ id: "f", type: "flask", label: "Konussimon kolba", sub: "20 ml suv" }],
      steps: [
        { t: "Kolbaga vodoprovod suvidan soling", amt: "20 ml", r: "tap", v: "f", pour: true, fx: { f: { c: TAP, lvl: .35 } } },
        { t: "Metiloranj tomizing", amt: "1–2 tomchi", r: "mo", v: "f", fx: { f: { c: YEL } }, obs: "Metiloranj neytral-kuchsiz ishqoriy muhitda sariq" }
      ],
      afterPrep: { c: YEL, lvl: .35 },
      burette: { name: "0,1 N HCl", c: "rgba(225,238,245,.75)" },
      maxV: 5, flaskLvl: .35, tol: .06, reps: 3,
      gen() { return [+(baseK + (Math.random() - .5) * .06).toFixed(2)]; },
      colorAt(V, T) { const m = TK.api.mix; if (V < T[0] - .15) return YEL; if (V < T[0]) return m(YEL, ORP, (V - (T[0] - .15)) / .15 * .6); return ORP; },
      marks: [{ id: "e", name: "sariq → toʻq sariq-qizgʻish", short: "V(HCl)" }],
      tip: "Oxirgi 0,2 ml ni tomchilab qoʻshing. 3 ta parallel natija yaqin boʻlishi kerak.",
      calc(rec) {
        const f1 = TK.api.f1, V = avg(rec.map(r => r.e)), K = V * .1 * 1000 / 20;
        return `<div class="eq">Ca(HCO₃)₂ + 2HCl → CaCl₂ + 2CO₂↑ + 2H₂O</div>
          <div class="eq">K<sub>vaqt</sub> = V<sub>HCl</sub>·N<sub>HCl</sub>·1000 / 20 = ${f1(V, 2)}·0,1·1000/20 = ${f1(K, 2)} mmol-ekv/l</div>
          <div class="kv"><span>Oʻrtacha V(HCl)</span><b>${f1(V, 2)} ml</b></div>`;
      },
      q: [
        { q: "Vaqtinchalik qattiqlikni qaysi tuzlar hosil qiladi?", o: ["Ca(HCO₃)₂ va Mg(HCO₃)₂", "CaSO₄ va MgCl₂", "NaCl va KCl", "CaCO₃ va MgCO₃ choʻkmasi"] },
        { q: "Vaqtinchalik qattiqlikni qanday yoʻqotish mumkin?", o: ["Qaynatish orqali", "NaCl qoʻshib", "Muzlatib", "Filtrlab"] }
      ]
    },
    {
      type: "titr",
      tab: "Umumiy (EDTA)",
      title: "Umumiy qattiqlikni kompleksonometrik titrlash",
      intro: "20 ml suvga ammiakli bufer va erioxrom qora T qoʻshing (vino-qizil rang), keyin koʻk rang paydo boʻlguncha 0,05 N EDTA bilan titrlang. 2 ta parallel.",
      caption: "Kompleksonometriya · EDTA (trilon B)",
      reagents: [
        { id: "tap", name: "Vodoprovod suvi", tag: "H₂O", c: TAP },
        { id: "buf", name: "Ammiakli bufer", tag: "pH 10", c: "rgba(220,238,245,.6)" },
        { id: "eri", name: "Erioxrom qora T", tag: "ErT", c: "rgba(60,40,60,.8)", cap: "#2b1d2b" }
      ],
      vessels: [{ id: "f", type: "flask", label: "Konussimon kolba", sub: "20 ml suv" }],
      steps: [
        { t: "Kolbaga vodoprovod suvidan soling", amt: "20 ml", r: "tap", v: "f", pour: true, fx: { f: { c: TAP, lvl: .35 } } },
        { t: "Ammiakli bufer qoʻshing", amt: "1 ml (pH ≈ 10)", r: "buf", v: "f", fx: { f: { dLvl: .02 } } },
        { t: "Erioxrom qora T qoʻshing", amt: "bir chimdim", r: "eri", v: "f", fx: { f: { c: WINE } }, obs: "Ca²⁺/Mg²⁺ — indikator kompleksi: vino-qizil rang", eq: "Mg²⁺ + HInd²⁻ → MgInd⁻ (vino-qizil) + H⁺" }
      ],
      afterPrep: { c: WINE, lvl: .37 },
      burette: { name: "0,05 N EDTA", c: "rgba(225,238,245,.75)" },
      maxV: 5, flaskLvl: .37, tol: .06, reps: 2,
      gen() { return [+(baseT + (Math.random() - .5) * .06).toFixed(2)]; },
      colorAt(V, T) { const m = TK.api.mix; if (V < T[0] - .25) return WINE; if (V < T[0]) return m(WINE, BLUE, (V - (T[0] - .25)) / .25 * .55); return BLUE; },
      marks: [{ id: "e", name: "vino-qizil → koʻk", short: "V(EDTA)" }],
      tip: "Oxirida rang binafshaga oʻtadi — sof koʻk boʻlganda qayd eting.",
      calc(rec, s0) {
        const f1 = TK.api.f1, V = avg(rec.map(r => r.e)), Q = V * .05 * 1000 / 20;
        const st0 = TK.api.S.st[0], K = st0.rec.length ? avg(st0.rec.map(r => r.e)) * 5 : baseK * 5;
        return `<div class="eq">Ca²⁺ + H₂Y²⁻ → CaY²⁻ + 2H⁺ ;  MgInd⁻ + H₂Y²⁻ → MgY²⁻ + HInd²⁻ (koʻk) + H⁺</div>
          <div class="eq">Q<sub>um</sub> = V<sub>EDTA</sub>·N·1000 / 20 = ${f1(V, 2)}·0,05·1000/20 = ${f1(Q, 2)} mmol-ekv/l</div>
          <div class="kv"><span>Vaqtinchalik qattiqlik</span><b>${f1(K, 2)} mmol-ekv/l</b></div>
          <div class="kv"><span>Doimiy qattiqlik = Q<sub>um</sub> − K<sub>vaqt</sub></span><b>${f1(Math.max(0, Q - K), 2)} mmol-ekv/l</b></div>
          <div class="kv"><span>Suv turi</span><b>${klass(Q)}</b></div>`;
      },
      q: [
        { q: "EDTA metall ionlari bilan qanday nisbatda kompleks hosil qiladi?", o: ["1 : 1", "1 : 2", "2 : 1", "1 : 6"] },
        { q: "Titrlash oxirida eritma nima uchun koʻk rangga oʻtadi?", o: ["EDTA metallni indikatordan tortib oladi, erkin indikator koʻk", "Bufer parchalanadi", "Indikator oksidlanadi", "Ca(OH)₂ choʻkadi"] }
      ]
    },
    {
      tab: "Yumshatish",
      title: "Suvni ion almashinish usuli bilan yumshatish",
      intro: "Kationitni Na⁺ shakliga oʻtkazing, Cl⁻ qolmaguncha yuving, soʻng vodoprovod suvini kolonkadan oʻtkazib, erioxrom qora T bilan sinang.",
      caption: "Kationit KU-4 · ion almashinish kolonkasi",
      reagents: [
        { id: "nacl", name: "NaCl 8–10%", tag: "NaCl", c: "rgba(225,238,245,.6)" },
        { id: "dw", name: "Dist. suv", tag: "H₂O", c: "rgba(210,232,245,.45)" },
        { id: "ag", name: "AgNO₃", tag: "AgNO₃", c: "rgba(225,238,245,.6)", glass: "rgba(120,90,60,.55)" },
        { id: "tap", name: "Vodoprovod suvi", tag: "H₂O", c: TAP },
        { id: "eri", name: "Bufer + ErT", tag: "ErT", c: "rgba(60,40,60,.8)", cap: "#2b1d2b" }
      ],
      vessels: [{ id: "k", type: "column", label: "Kolonka", sub: "KU-4" }, tube("s1", "1-yuvindi", "namuna"), tube("s2", "2-yuvindi", "namuna"), { id: "f", type: "flask", label: "Yumshatilgan", sub: "suv" }, tube("w", "Nazorat", "vodoprovod")],
      steps: [
        { t: "Kolonkadan NaCl eritmasini oʻtkazing", amt: "600–700 ml", r: "nacl", v: "k", pour: true, fx: { k: { c: "rgba(225,238,245,.5)", lvl: .9, flow: true } }, obs: "Kationit Na⁺ ionlariga toʻyinadi", eq: "R₂Ca + 2Na⁺ → 2R–Na + Ca²⁺" },
        { t: "Kolonkani distillangan suv bilan yuving", amt: "1 l", r: "dw", v: "k", pour: true, fx: { k: { c: "rgba(210,232,245,.45)", flow: true } } },
        { t: "Yuvindidan namuna oling (1-probirka)", tool: "sample", v: "s1", fx: { s1: { c: "rgba(210,232,245,.45)", lvl: .25 } } },
        { t: "1-namunaga AgNO₃ tomizing", amt: "2 tomchi", r: "ag", v: "s1", fx: { s1: { turb: .8, tc: "#d9d9d6" } }, obs: "Oq loyqa — yuvindida hali Cl⁻ bor, yuvishni davom ettirish kerak", eq: "Ag⁺ + Cl⁻ → AgCl↓" },
        { t: "Yana distillangan suv bilan yuving", amt: "1 l", r: "dw", v: "k", pour: true, fx: { k: { flow: true } } },
        { t: "Yuvindidan yana namuna oling (2-probirka)", tool: "sample", v: "s2", fx: { s2: { c: "rgba(210,232,245,.45)", lvl: .25 } } },
        { t: "2-namunaga AgNO₃ tomizing", amt: "2 tomchi", r: "ag", v: "s2", fx: { s2: { dLvl: .02 } }, obs: "Loyqa yoʻq — Cl⁻ ionlari toʻliq yuvildi" },
        { t: "Kolonkadan vodoprovod suvini oʻtkazing (birinchi 50–100 ml tashlanadi)", amt: "200–250 ml", r: "tap", v: "k", pour: true, fx: { k: { c: TAP, flow: true } } },
        { t: "Yumshatilgan suvni kolbaga yigʻing", tool: "flow", v: "f", fx: { f: { c: TAP, lvl: .35 } }, fxOther: { k: { flow: false } } },
        { t: "Nazorat probirkasiga vodoprovod suvi soling", amt: "5 ml", r: "tap", v: "w", fx: { w: { c: TAP, lvl: .3 } } },
        { t: "Nazorat probirkasiga bufer + erioxrom qora T qoʻshing", r: "eri", v: "w", fx: { w: { c: WINE } }, obs: "Vodoprovod suvi: vino-qizil — Ca²⁺, Mg²⁺ bor" },
        { t: "Yumshatilgan suvga bufer + erioxrom qora T qoʻshing", r: "eri", v: "f", fx: { f: { c: BLUE } }, obs: "Yumshatilgan suv: darhol koʻk — Ca²⁺ va Mg²⁺ kationitda ushlangan", eq: "2R–Na + Ca²⁺ → R₂Ca + 2Na⁺" }
      ],
      q: [
        { q: "Kationit suvni qanday yumshatadi?", o: ["Ca²⁺ va Mg²⁺ ni ushlab, oʻrniga Na⁺ beradi", "Cl⁻ va SO₄²⁻ ni ushlaydi", "Suvni qaynatadi", "Ca²⁺ ni oksidlaydi"] },
        { q: "Yuvindida Cl⁻ qolmaganini qanday bilamiz?", o: ["AgNO₃ qoʻshilganda oq loyqa hosil boʻlmaydi", "Eritma koʻk rangga kiradi", "pH 7 dan katta boʻladi", "Hid yoʻqoladi"] }
      ]
    }
  ],
  quiz: [
    { q: "Suvning umumiy qattiqligi nima bilan aniqlanadi?", o: ["EDTA (trilon B) bilan kompleksonometrik titrlash", "KMnO₄ bilan", "NaOH bilan", "AgNO₃ bilan"] },
    { q: "Erioxrom qora T erkin holda pH 10 da qanday rangda?", o: ["Koʻk", "Vino-qizil", "Sariq", "Rangsiz"] },
    { q: "Doimiy qattiqlik qanday topiladi?", o: ["Umumiy − vaqtinchalik", "Umumiy + vaqtinchalik", "Vaqtinchalik × 2", "Faqat HCl bilan titrlab"] },
    { q: "Qattiqlik birligi:", o: ["mmol-ekv/l", "mol/kg", "g/sm³", "%"] },
    { q: "Qattiq suvni uzoq isteʼmol qilish qaysi kasallikka moyillikni oshiradi?", o: ["Buyrak-tosh kasalligi", "Kamqonlik", "Qandli diabet", "Raxit"] }
  ]
});
