"use strict";
/* 3-laboratoriya: Alkalimetriya. Oshqozon shirasidagi HCl miqdorini aniqlash */
const r2 = (a, b) => +(a + Math.random() * (b - a)).toFixed(2);
const RED = "rgba(214,40,52,.78)", ORANGE = "rgba(238,160,40,.78)", RASP = "rgba(208,40,110,.82)";
const JUICE = "rgba(236,232,200,.55)";
const tube = (id, label, sub) => ({ id, type: "tube", label, sub });
const FIB = { c: "#e8c7b5", amt: .9 };

TK.start({
  id: 3,
  short: "Oshqozon shirasidagi HCl",
  title: "Alkalimetriya usuli. Oshqozon shirasidagi HCl ning miqdorini aniqlash",
  goal: "Oshqozon shirasidagi xlorid kislotani aniqlash va uning miqdorini topish; oshqozon shirasining hazm qilish qobiliyatini aniqlash.",
  equip: ["oshqozon shirasi", "0,5% HCl", "0,1 N NaOH", "1% CuSO₄", "lakmus qogʻozi", "fenolftalein", "dimetilaminoazobenzol", "distillangan suv", "fibrin", "shtativli probirkalar", "suv hammomi", "termometr", "spirt lampa", "muzli stakan", "50 ml kolbachalar", "pipetka", "byuretka"],
  theory: `<p><b>Alkalimetriya</b> — kislotalarni ishqorning standart eritmasi bilan titrlash usuli: HCl + NaOH → NaCl + H₂O.</p>
    <p>Oshqozon shirasida <b>erkin HCl</b>, oqsillar bilan <b>bogʻlangan HCl</b> va kislotali tuzlar/organik kislotalar boʻladi. Ularning yigʻindisi — <b>umumiy kislotalik</b>.</p>
    <ul><li><b>Dimetilaminoazobenzol</b> (pH 2,9–4,0 da qizildan sariqqa oʻtadi) — erkin HCl ni koʻrsatadi.</li>
    <li><b>Fenolftalein</b> (pH 8,2–10 da rangsizdan qizgʻish-pushtiga) — umumiy kislotalikni koʻrsatadi.</li></ul>
    <p>Klinik amaliyotda 5 ml shira 0,1 N NaOH bilan titrlanadi va natija <b>titr birliklarida</b> (100 ml shiraga sarflangan 0,1 N NaOH ml lari: T = V·20) ifodalanadi. Meʼyor (och qoringa): erkin HCl 20–40 t.b., umumiy kislotalik 40–60 t.b.</p>
    <p><b>Pepsin</b> faqat kislotali muhitda (pH 1,5–2,0) va 37–38 °C da faol; qaynatilganda denaturatsiyalanadi, neytrallanganda va sovuqda faolligini yoʻqotadi.</p>`,
  conclusion: "Oshqozon shirasini ikki indikator ishtirokida 0,1 N NaOH bilan titrlab, erkin HCl va umumiy kislotalik topildi va meʼyor bilan solishtirildi. Hazm qilish tajribasi pepsin fibrinni faqat kislotali muhitda va tana haroratida parchalashini (biuret reaksiyasida peptonlar qizil-binafsha rang beradi), qaynatish, neytrallash va sovutish esa fermentni nofaol qilishini koʻrsatdi.",
  stages: [
    {
      type: "titr",
      tab: "Titrlash",
      title: "Erkin HCl va umumiy kislotalikni titrlash",
      intro: "Kolbaga 5 ml oshqozon shirasi, fenolftalein va dimetilaminoazobenzol qoʻshib, 0,1 N NaOH bilan titrlang. Ikki oʻtish nuqtasini qayd eting.",
      caption: "Alkalimetrik titrlash · 0,1 N NaOH",
      reagents: [
        { id: "juice", name: "Oshqozon shirasi", tag: "SHIRA", c: JUICE },
        { id: "ff", name: "Fenolftalein", tag: "F/F", c: "rgba(240,240,240,.6)" },
        { id: "dmab", name: "Dimetilamino-azobenzol", tag: "DMAAB", c: "rgba(230,160,40,.7)", cap: "#a8551c" }
      ],
      vessels: [{ id: "f", type: "flask", label: "Titrlash kolbasi", sub: "5 ml shira" }],
      steps: [
        { t: "Kolbaga oshqozon shirasidan soling", amt: "5 ml", r: "juice", v: "f", pour: true, fx: { f: { c: JUICE, lvl: .3 } } },
        { t: "Fenolftalein tomizing", amt: "1–2 tomchi", r: "ff", v: "f", fx: { f: { c: JUICE } }, obs: "Fenolftalein kislotali muhitda rangsiz" },
        { t: "Dimetilaminoazobenzol tomizing", amt: "1–2 tomchi", r: "dmab", v: "f", fx: { f: { c: RED } }, obs: "Dimetilaminoazobenzol erkin HCl borligida qizil rang beradi (pH < 2,9)" }
      ],
      afterPrep: { c: RED, lvl: .3 },
      burette: { name: "0,1 N NaOH", c: "rgba(225,238,245,.75)" },
      maxV: 10, flaskLvl: .3, tol: .15, reps: 1,
      gen() { const a = r2(1.2, 2.0); return [a, +(a + r2(.9, 1.5)).toFixed(2)]; },
      colorAt(V, T) {
        const mix = TK.api.mix;
        if (V < T[0] - .35) return RED;
        if (V < T[0]) return mix(RED, ORANGE, (V - (T[0] - .35)) / .35 * .7);
        if (V < T[1] - .3) return ORANGE;
        if (V < T[1]) return mix(ORANGE, RASP, (V - (T[1] - .3)) / .3 * .6);
        return RASP;
      },
      marks: [
        { id: "free", name: "qizil → toʻq sariq (erkin HCl)", short: "V₁ erkin" },
        { id: "tot", name: "sariq → qizgʻish-pushti (umumiy)", short: "V₂ umumiy" }
      ],
      tip: "Rang butunlay oʻzgargan zahoti qayd eting. Oxiriga yaqin «💧 tomchi» bilan qoʻshing.",
      calc(rec) {
        const r = rec[0], f1 = TK.api.f1;
        const T1 = r.free * 20, T2 = r.tot * 20;
        const c1 = .1 * r.free / 5, c2 = .1 * r.tot / 5;
        const st = (v, a, b) => v < a ? "gipoatsid (kam)" : v > b ? "giperatsid (koʻp)" : "meʼyorda";
        return `<div class="eq">Erkin HCl = V₁·20 = ${f1(r.free, 2)}·20 = ${f1(T1, 0)} t.b. → C = 0,1·${f1(r.free, 2)}/5 = ${f1(c1, 3)} mol/l</div>
          <div class="eq">Umumiy kislotalik = V₂·20 = ${f1(r.tot, 2)}·20 = ${f1(T2, 0)} t.b.</div>
          <div class="kv"><span>Erkin HCl (meʼyor 20–40)</span><b>${st(T1, 20, 40)}</b></div>
          <div class="kv"><span>Umumiy kislotalik (meʼyor 40–60)</span><b>${st(T2, 40, 60)}</b></div>
          <div class="kv"><span>Bogʻlangan HCl + boshqa kislotalar</span><b>${f1(T2 - T1, 0)} t.b.</b></div>`;
      },
      q: [
        { q: "Qaysi indikator erkin HCl ni koʻrsatadi?", o: ["Dimetilaminoazobenzol", "Fenolftalein", "Lakmus", "Metilenkoʻk"] },
        { q: "Erkin HCl 15 t.b. chiqsa, bu qanday holat?", o: ["Gipoatsid holat (kislotalik pasaygan)", "Giperatsid holat", "Meʼyor", "Axiliya emas, alkaloz"] }
      ]
    },
    {
      tab: "Hazm qilish",
      title: "Oshqozon shirasining hazm qilish qobiliyatini aniqlash",
      intro: "6 ta probirkaga fibrin solib, turli sharoitda oshqozon shirasi taʼsirini kuzating. Natijani biuret reaksiyasi bilan tekshiring.",
      caption: "Pepsin taʼsiri: 37 °C, kislotali muhit",
      reagents: [
        { id: "fib", name: "Fibrin", tag: "FIBRIN", c: "#e8c7b5" },
        { id: "j", name: "Shira", tag: "SHIRA", c: JUICE },
        { id: "jb", name: "Qaynatilgan shira", tag: "QAYN.", c: JUICE },
        { id: "jn", name: "Neytrallangan shira", tag: "NEYTR.", c: JUICE },
        { id: "hcl", name: "0,5% HCl", tag: "HCl", c: "rgba(220,238,245,.5)" },
        { id: "w", name: "Dist. suv", tag: "H₂O", c: "rgba(210,232,245,.45)" },
        { id: "biu", name: "Biuret reaktivi", tag: "NaOH+CuSO₄", c: "rgba(90,140,220,.6)", cap: "#2a4f9a" }
      ],
      vessels: [tube("t1", "1", "shira"), tube("t2", "2", "qaynatilgan"), tube("t3", "3", "neytral"), tube("t4", "4", "0,5% HCl"), tube("t5", "5", "suv"), tube("t6", "6", "shira, muz")],
      steps: [
        { t: "Barcha probirkalarga bir xil miqdorda fibrin soling", amt: "6 ta", r: "fib", v: ["t1", "t2", "t3", "t4", "t5", "t6"], fx: { "*": { ppt: FIB } }, tip: "Fibrin tanlab, istalgan probirkani bosing — hammasiga solinadi." },
        { t: "1- va 6-probirkaga oshqozon shirasi soling", amt: "2 ml", r: "j", v: ["t1", "t6"], fx: { t1: { c: JUICE, lvl: .32 }, t6: { c: JUICE, lvl: .32 } } },
        { t: "2-probirkaga qaynatilgan shira soling", amt: "2 ml", r: "jb", v: "t2", fx: { t2: { c: JUICE, lvl: .32 } } },
        { t: "3-probirkaga neytrallangan shira soling", amt: "2 ml", r: "jn", v: "t3", fx: { t3: { c: JUICE, lvl: .32 } } },
        { t: "4-probirkaga 0,5% HCl soling", amt: "2 ml", r: "hcl", v: "t4", fx: { t4: { c: "rgba(220,238,245,.5)", lvl: .32 } } },
        { t: "5-probirkaga distillangan suv soling", amt: "2 ml", r: "w", v: "t5", fx: { t5: { c: "rgba(210,232,245,.45)", lvl: .32 } } },
        { t: "1–5-probirkalarni 37–38 °C suv hammomiga qoʻying", r: null, tool: "bath", v: ["t1", "t2", "t3", "t4", "t5"], fx: { "*": { bath: "hot", temp: 38 } } },
        { t: "6-probirkani muzli stakanga qoʻying", tool: "ice", v: "t6", fx: { t6: { bath: "cold", temp: 0 } } },
        { t: "10 daqiqa kuting", tool: "wait", v: ["t1", "t2", "t3", "t4", "t5", "t6"], speed: 3, fx: { t1: { pptA: .12, ppt: { c: "#e8c7b5", amt: .12 }, turb: .15 }, t4: { ppt: { c: "#efd8cb", amt: 1.1 } } },
          obs: "1-probirkada fibrin deyarli erib ketdi; 4-probirkada fibrin faqat boʻkdi; qolganlarida oʻzgarmadi" },
        { t: "Probirkalarni olib, vodoprovod suvida sovuting", tool: "cool", v: ["t1", "t2", "t3", "t4", "t5", "t6"], fx: { "*": { bath: null, temp: null } } },
        { t: "Barcha probirkalarda biuret reaksiyasini oʻtkazing", amt: "NaOH + 1 tomchi CuSO₄", r: "biu", v: ["t1", "t2", "t3", "t4", "t5", "t6"],
          fx: { t1: { c: "rgba(200,70,160,.75)", dLvl: .06 }, t2: { c: "rgba(110,95,205,.6)", dLvl: .06 }, t3: { c: "rgba(110,95,205,.6)", dLvl: .06 }, t4: { c: "rgba(118,100,205,.62)", dLvl: .06 }, t5: { c: "rgba(110,95,205,.55)", dLvl: .06 }, t6: { c: "rgba(140,90,195,.6)", dLvl: .06 } },
          obs: "1-probirka qizil-binafsha (peptonlar — fibrin hazm boʻlgan); 2–5 zangori-binafsha (oqsil oʻzgarmagan); 6 — juda sust hazm",
          eq: "Fibrin (oqsil) —(pepsin, HCl, 37 °C)→ peptonlar + polipeptidlar" }
      ],
      result: `<table class="j"><tr><th>№</th><th>Sharoit</th><th>Hazm</th></tr>
        <tr><td>1</td><td>shira, 37 °C</td><td><b style="color:var(--ok)">+++</b></td></tr><tr><td>2</td><td>qaynatilgan shira</td><td>−</td></tr>
        <tr><td>3</td><td>neytrallangan shira</td><td>−</td></tr><tr><td>4</td><td>0,5% HCl (pepsinsiz)</td><td>− (boʻkish)</td></tr>
        <tr><td>5</td><td>suv</td><td>−</td></tr><tr><td>6</td><td>shira, 0 °C</td><td>± (juda sust)</td></tr></table>`,
      q: [
        { q: "Nima uchun 2-probirkada (qaynatilgan shira) fibrin hazm boʻlmadi?", o: ["Pepsin (oqsil-ferment) qaynatilganda denaturatsiyalanadi", "HCl bugʻlanib ketadi", "Fibrin qaynatilganda eriydi", "Harorat juda past"] },
        { q: "Biuret reaksiyasida peptonlar qanday rang beradi?", o: ["Qizil-binafsha", "Zangori-binafsha", "Sariq", "Qora"] }
      ]
    }
  ],
  quiz: [
    { q: "Alkalimetriyada titrant sifatida nima ishlatiladi?", o: ["Ishqorning standart eritmasi (NaOH)", "Kislotaning standart eritmasi", "KMnO₄", "EDTA"] },
    { q: "Pepsinning optimal pH i:", o: ["1,5–2,0", "7,0–7,4", "8,5–9,0", "5,5–6,0"] },
    { q: "Umumiy kislotalik qaysi indikator rangi oʻzgarganda aniqlanadi?", o: ["Fenolftalein", "Dimetilaminoazobenzol", "Metiloranj", "Lakmus"] },
    { q: "Titr birligi (t.b.) nimani bildiradi?", o: ["100 ml shirani neytrallashga sarflangan 0,1 N NaOH ml lari", "1 l shiradagi HCl grammlari", "Shiraning pH i", "Pepsin faolligi"] },
    { q: "Oshqozon shirasida HCl ning vazifasi emas:", o: ["Glyukozani parchalash", "Pepsinogenni faollashtirish", "Bakteritsid taʼsir", "Oqsillarni denaturatsiyalash"] }
  ]
});
