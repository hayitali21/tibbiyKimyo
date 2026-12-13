"use strict";
/* 8-laboratoriya: Aminokislota va oqsillarning rangli reaksiyalari */
const W = "rgba(210,232,245,.42)", EGG = "rgba(240,238,215,.55)", SER = "rgba(245,225,170,.55)", GEL = "rgba(238,232,210,.5)";
const tube = (id, label, sub) => ({ id, type: "tube", label, sub });
const PROT = [
  { id: "egg", name: "Tuxum oqsili 1%", tag: "OQSIL", c: EGG },
  { id: "ser", name: "Qon zardobi", tag: "ZARDOB", c: SER },
  { id: "gel", name: "Jelatina 1%", tag: "JELATIN", c: GEL }
];

TK.start({
  id: 8,
  short: "Aminokislota va oqsillar",
  title: "Glisinning ningidrin bilan reaksiyasi. Tirozinga ksantoprotein reaksiyasi. Tsisteinga rangli reaksiya. Peptid bogʻiga biuret reaksiyasi",
  goal: "Aminokislotalar va oqsillarga xos reaksiyalarni amalda bajarishni oʻrganish.",
  equip: ["1% tuxum oqsili", "1% jelatina", "qon zardobi", "10% va 30% NaOH", "1% CuSO₄", "5% qoʻrgʻoshin atsetat", "Fol reaktivi", "konsentrlangan HNO₃", "NH₃ eritmasi", "25% HNO₃", "ammoniy molibdat", "2% gidroxinon", "sulfit-karbonat eritmasi", "0,1% glitsin", "0,1% ningidrin", "kazein", "suv hammomi"],
  theory: `<p><b>Oqsillar</b> — α-aminokislotalarning peptid bogʻlari (–CO–NH–) orqali bogʻlangan biopolimerlari. Rangli reaksiyalar oqsil borligini va uning tarkibidagi aminokislotalarni aniqlashga imkon beradi:</p>
    <ul><li><b>Biuret</b> — peptid bogʻiga (kamida 2 ta): ishqoriy muhitda Cu²⁺ bilan binafsha kompleks.</li>
    <li><b>Ksantoprotein</b> — aromatik halqaga (tirozin, triptofan, fenilalanin): HNO₃ bilan sariq, ammiak bilan toʻq sariq.</li>
    <li><b>Fol</b> — oltingugurtli aminokislotalarga (sistein, sistin): ishqorda S²⁻ ajraladi → qora PbS↓.</li>
    <li><b>Ningidrin</b> — barcha α-aminokislotalarga: koʻk-binafsha (Ruemann binafshasi).</li></ul>
    <p><b>Kazein</b> — sut fosfoproteini; gidrolizda oqsil qismi va fosfat kislota ajraladi. Fosfat molibden reaktivi bilan aniqlanadi (molibden koʻki).</p>`,
  conclusion: "Biuret reaksiyasi barcha uchala namunada peptid bogʻlari borligini koʻrsatdi. Fol reaksiyasida tuxum oqsili va qon zardobida qora PbS choʻkmasi tushdi, jelatinada esa tushmadi — jelatinada oltingugurtli aminokislotalar deyarli yoʻq. Ksantoprotein reaksiyasi aromatik aminokislotalar borligini, ningidrin reaksiyasi α-amino guruhni isbotladi. Kazein gidrolizatida oqsil (biuret) va fosfat kislota (molibden koʻki) aniqlandi.",
  stages: [
    {
      tab: "Biuret",
      title: "1-tajriba: biuret reaksiyasi (peptid bogʻi)",
      intro: "Uch probirkaga oqsil eritmalarini solib, 10% NaOH va 1 tomchi 1% CuSO₄ qoʻshing.",
      caption: "–CO–NH– + Cu²⁺ (OH⁻) → binafsha kompleks",
      reagents: PROT.concat([{ id: "naoh", name: "NaOH 10%", tag: "NaOH", c: W, cap: "#7a2a2a" }, { id: "cu", name: "CuSO₄ 1%", tag: "CuSO₄", c: "rgba(90,150,230,.6)" }]),
      vessels: [tube("t1", "1", "tuxum oqsili"), tube("t2", "2", "qon zardobi"), tube("t3", "3", "jelatina")],
      steps: [
        { t: "1-probirkaga tuxum oqsili eritmasidan soling", amt: "5–10 tomchi", r: "egg", v: "t1", fx: { t1: { c: EGG, lvl: .2 } } },
        { t: "2-probirkaga qon zardobidan soling", amt: "5–10 tomchi", r: "ser", v: "t2", fx: { t2: { c: SER, lvl: .2 } } },
        { t: "3-probirkaga jelatina eritmasidan soling", amt: "5–10 tomchi", r: "gel", v: "t3", fx: { t3: { c: GEL, lvl: .2 } } },
        { t: "Barcha probirkalarga 10% NaOH qoʻshing", amt: "10 tomchidan", r: "naoh", v: ["t1", "t2", "t3"], fx: { "*": { dLvl: .14 } } },
        { t: "Barcha probirkalarga 1% CuSO₄ tomizib aralashtiring", amt: "1 tomchidan", r: "cu", v: ["t1", "t2", "t3"], speed: 1.8,
          fx: { t1: { c: "rgba(140,60,180,.8)" }, t2: { c: "rgba(120,60,190,.8)" }, t3: { c: "rgba(175,70,170,.75)" } },
          obs: "Uchala probirkada qizil-binafsha / koʻk-binafsha rang — peptid bogʻlari bor", eq: "Polipeptid + Cu(OH)₂ (ishqorda) → mis-biuret kompleksi (binafsha)" }
      ],
      q: [
        { q: "Biuret reaksiyasini bermaydigan birikma:", o: ["Glitsin (bitta aminokislota)", "Albumin", "Pepton", "Tripeptid"], e: "Kamida ikkita peptid bogʻi kerak — erkin aminokislota bermaydi." },
        { q: "Rangning toʻqligi nimaga bogʻliq?", o: ["Peptid zanjiri uzunligiga (bogʻlar soniga)", "Haroratga", "Probirka hajmiga", "Indikatorga"] }
      ]
    },
    {
      tab: "Fol",
      title: "2- va 5-tajribalar: Fol reaksiyasi (oltingugurtli aminokislotalar)",
      intro: "Oqsil eritmalariga 30% NaOH qoʻshib qizdiring, sovutib qoʻrgʻoshin atsetat tomizing.",
      caption: "Sistein → Na₂S → PbS↓ (qora)",
      reagents: PROT.concat([{ id: "naoh", name: "NaOH 30%", tag: "NaOH", c: W, cap: "#7a2a2a" }, { id: "pb", name: "Pb(CH₃COO)₂ 5%", tag: "Pb²⁺", c: W }]),
      vessels: [tube("t1", "1", "tuxum oqsili"), tube("t2", "2", "qon zardobi"), tube("t3", "3", "jelatina")],
      steps: [
        { t: "1-probirkaga tuxum oqsilidan soling", amt: "1 ml", r: "egg", v: "t1", fx: { t1: { c: EGG, lvl: .2 } } },
        { t: "2-probirkaga qon zardobidan soling", amt: "1 ml", r: "ser", v: "t2", fx: { t2: { c: SER, lvl: .2 } } },
        { t: "3-probirkaga jelatina eritmasidan soling", amt: "1 ml", r: "gel", v: "t3", fx: { t3: { c: GEL, lvl: .2 } } },
        { t: "Barcha probirkalarga 30% NaOH qoʻshing", amt: "1 ml dan", r: "naoh", v: ["t1", "t2", "t3"], fx: { "*": { dLvl: .18 } } },
        { t: "2–5 daqiqa qizdiring", tool: "heat", v: ["t1", "t2", "t3"], speed: 2, fx: { "*": { heat: true, temp: 95 } }, eq: "HS–CH₂–CH(NH₂)–COOH + 2NaOH → HO–CH₂–CH(NH₂)–COOH + Na₂S + H₂O" },
        { t: "Probirkalarni sovuting", tool: "cool", v: ["t1", "t2", "t3"], fx: { "*": { heat: false, temp: null } } },
        { t: "Har biriga 5% qoʻrgʻoshin atsetat qoʻshing", amt: "0,5 ml", r: "pb", v: ["t1", "t2", "t3"], speed: 2,
          fx: { t1: { dLvl: .08, c: "rgba(90,70,55,.6)", ppt: { c: "#1e1a18", amt: 1 } }, t2: { dLvl: .08, c: "rgba(90,70,55,.6)", ppt: { c: "#221d1a", amt: 1 } }, t3: { dLvl: .08, c: "rgba(235,230,215,.55)" } },
          obs: "1- va 2-probirkada qora PbS choʻkmasi; jelatinada choʻkma yoʻq — oltingugurtli aminokislotalar deyarli yoʻq", eq: "Na₂S + Pb(CH₃COO)₂ → PbS↓ + 2CH₃COONa" }
      ],
      q: [
        { q: "Fol reaksiyasi qaysi aminokislotalarni aniqlaydi?", o: ["Sistein, sistin (oltingugurtli)", "Tirozin, triptofan", "Glitsin, alanin", "Lizin, arginin"] },
        { q: "Nima uchun jelatina qora choʻkma bermadi?", o: ["Tarkibida oltingugurtli aminokislotalar juda kam", "Jelatina oqsil emas", "Qizdirish yetarli boʻlmadi", "Pb²⁺ jelatina bilan reaksiyaga kirmaydi"] }
      ]
    },
    {
      tab: "Ksantoprotein",
      title: "Ksantoprotein reaksiyasi (tirozin, aromatik halqa)",
      intro: "Oqsil eritmasiga konsentrlangan HNO₃ qoʻshib ehtiyotlik bilan qizdiring, sovutib ammiak qoʻshing.",
      caption: "Aromatik halqaning nitrolanishi",
      reagents: [PROT[0], { id: "hno3", name: "HNO₃ (konts.)", tag: "HNO₃", c: "rgba(240,235,200,.6)", cap: "#7a2a2a" }, { id: "nh3", name: "NH₃ (ammiak)", tag: "NH₃", c: W }],
      vessels: [tube("t", "Probirka", "tuxum oqsili")],
      steps: [
        { t: "Probirkaga tuxum oqsili eritmasidan soling", amt: "1 ml", r: "egg", v: "t", fx: { t: { c: EGG, lvl: .2 } } },
        { t: "Konsentrlangan HNO₃ qoʻshing", amt: "5–6 tomchi", r: "hno3", v: "t", fx: { t: { dLvl: .06, ppt: { c: "#f5f3ea", amt: .7 }, turb: .3 } }, obs: "Oq choʻkma — oqsil kislota taʼsirida denaturatsiyalandi" },
        { t: "Ehtiyotlik bilan qizdiring", tool: "heat", v: "t", speed: 2, fx: { t: { heat: true, temp: 90, c: "rgba(240,210,60,.7)", ppt: { c: "#f0cf3c", amt: .7 }, tc: "#f1d45a" } },
          obs: "Choʻkma va eritma sariq rangga kirdi — aromatik halqa nitrolandi", eq: "Tirozin (fenol halqa) + HNO₃ → nitrotirozin (sariq) + H₂O" },
        { t: "Sovuting va ammiak qoʻshing", amt: "bir necha tomchi", r: "nh3", v: "t", speed: 1.8, fx: { t: { heat: false, temp: null, c: "rgba(240,140,30,.8)", ppt: { c: "#e8862a", amt: .7 }, tc: "#ee9a3a" } },
          obs: "Rang toʻq sariqqa oʻtdi (nitrofenolat anioni)" }
      ],
      result: `<p class="note">Bu tajriba mavzu nomida bor, qoʻllanmada tartibi berilmagan — umumiy darslik boʻyicha qoʻshildi.</p>`,
      q: [
        { q: "Ksantoprotein reaksiyasi qaysi aminokislotalarga xos?", o: ["Aromatik (tirozin, triptofan, fenilalanin)", "Oltingugurtli", "Asosli (lizin)", "Barcha α-aminokislotalar"] },
        { q: "Konsentrlangan HNO₃ teriga tushsa, teri sargʻayishiga sabab:", o: ["Teri oqsillarida ksantoprotein reaksiyasi", "Kuyish", "Pigment parchalanishi", "Oksidlanish"] }
      ]
    },
    {
      tab: "Ningidrin",
      title: "4-tajriba: aminokislotalarning ningidrin bilan reaksiyasi",
      intro: "1 ml 0,1% glitsinga bir necha tomchi 0,1% ningidrin qoʻshib, qaynaguncha qizdiring.",
      caption: "α-aminokislota + ningidrin → koʻk-binafsha",
      reagents: [{ id: "gly", name: "Glitsin 0,1%", tag: "GLITSIN", c: W }, { id: "nin", name: "Ningidrin 0,1%", tag: "NINGIDRIN", c: "rgba(240,235,210,.6)" }],
      vessels: [tube("t", "Probirka", "glitsin")],
      steps: [
        { t: "Probirkaga glitsin eritmasidan soling", amt: "1 ml", r: "gly", v: "t", fx: { t: { c: W, lvl: .25 } } },
        { t: "Ningidrin eritmasidan qoʻshib aralashtiring", amt: "bir necha tomchi", r: "nin", v: "t", fx: { t: { dLvl: .06 } } },
        { t: "Qaynaguncha qizdiring", tool: "heat", v: "t", speed: 4, fx: { t: { heat: true, temp: 100, c: "rgba(225,120,170,.6)" } }, obs: "Avval pushti, soʻng qizil rang paydo boʻldi" },
        { t: "Qizdirishni toʻxtatib, biroz kuting", tool: "wait", v: "t", speed: 3, fx: { t: { heat: false, temp: null, c: "rgba(70,50,170,.85)" } },
          obs: "Koʻk-binafsha rang (Ruemann binafshasi) kuchaydi", eq: "H₂N–CH₂–COOH + ningidrin → HCHO + CO₂ + NH₃ + koʻk-binafsha kompleks" }
      ],
      q: [
        { q: "Ningidrin reaksiyasida aminokislota qanday oʻzgaradi?", o: ["Oksidlanib dezaminlanadi va dekarboksillanadi (NH₃, CO₂, aldegid)", "Polimerlanadi", "Gidrolizlanadi", "Oʻzgarmaydi"] },
        { q: "Ningidrin reaksiyasi qayerda keng qoʻllanadi?", o: ["Xromatografiyada aminokislotalarni aniqlashda", "Qon guruhini aniqlashda", "Glyukozani aniqlashda", "Yogʻlarni aniqlashda"] }
      ]
    },
    {
      tab: "Kazein",
      title: "3-tajriba: kazeinni gidrolizlash, oqsil va fosfat kislotani aniqlash",
      intro: "Kazeinni ishqorda gidrolizlang. Gidrolizatda oqsilni biuret, fosfatni molibden reaktivi bilan aniqlang.",
      caption: "Fosfoprotein gidrolizi",
      reagents: [
        { id: "kaz", name: "Kazein 100 mg", tag: "KAZEIN", c: "#f4f1e6" },
        { id: "naoh", name: "NaOH 10%", tag: "NaOH", c: W, cap: "#7a2a2a" },
        { id: "cu", name: "CuSO₄ 1%", tag: "CuSO₄", c: "rgba(90,150,230,.6)" },
        { id: "hno3", name: "HNO₃ 25%", tag: "HNO₃", c: W, cap: "#7a2a2a" },
        { id: "mo", name: "(NH₄)₂MoO₄", tag: "MOLIBDAT", c: W },
        { id: "hq", name: "Gidroxinon 2%", tag: "GX", c: "rgba(240,235,215,.6)" },
        { id: "sul", name: "Sulfit-karbonat", tag: "Na₂SO₃", c: W }
      ],
      vessels: [tube("h", "Gidrolizat", "kazein + NaOH"), tube("b", "A", "biuret"), tube("p", "B", "fosfat")],
      steps: [
        { t: "Probirkaga maydalangan kazein soling", amt: "100 mg", r: "kaz", v: "h", fx: { h: { ppt: { c: "#f2efe3", amt: .8 } } } },
        { t: "10% NaOH qoʻshing", amt: "5 ml", r: "naoh", v: "h", fx: { h: { c: W, lvl: .4 } } },
        { t: "Qaynab turgan suv hammomida gidrolizlang", amt: "30 daqiqa", tool: "bath", v: "h", speed: 3, fx: { h: { bath: "hot", temp: 100, ppt: null, pptA: 0, c: "rgba(240,230,190,.55)" } }, obs: "Kazein erib, gidrolizat hosil boʻldi" },
        { t: "Gidrolizatni olib sovuting", tool: "cool", v: "h", fx: { h: { bath: null, temp: null } } },
        { t: "A-probirkaga gidrolizatdan namuna oling", amt: "10 tomchi", tool: "sample", v: "b", fx: { b: { c: "rgba(240,230,190,.55)", lvl: .2 } } },
        { t: "A ga NaOH va tomchilab 1% CuSO₄ qoʻshing", r: "cu", v: "b", fx: { b: { dLvl: .08, c: "rgba(150,60,180,.8)" } }, obs: "Qizil-binafsha rang — kazeinda oqsil bor (biuret +)" },
        { t: "B-probirkaga gidrolizatdan namuna oling", amt: "20 tomchi", tool: "sample", v: "p", fx: { p: { c: "rgba(240,230,190,.55)", lvl: .25 } } },
        { t: "B ga 25% HNO₃ qoʻshing", amt: "10 tomchi", r: "hno3", v: "p", fx: { p: { dLvl: .06 } } },
        { t: "B ga ammoniy molibdat qoʻshing, 5 daqiqa qoldiring", amt: "10 tomchi", r: "mo", v: "p", fx: { p: { dLvl: .06, ppt: { c: "#e9d34b", amt: .8 }, c: "rgba(245,225,120,.55)" } }, obs: "Sariq ammoniy fosfomolibdat choʻkmasi" },
        { t: "Choʻkmani filtrlang", tool: "filter", v: "p", fx: { p: { ppt: null, pptA: 0, c: "rgba(245,235,170,.5)" } } },
        { t: "Filtratga 2% gidroxinon qoʻshing", amt: "10 tomchi", r: "hq", v: "p", fx: { p: { dLvl: .05 } } },
        { t: "Sulfit-karbonat eritmasini asta-sekin qoʻshing", amt: "20 tomchi", r: "sul", v: "p", speed: 2, fx: { p: { dLvl: .08, c: "rgba(30,70,180,.82)" } },
          obs: "Koʻk rang (molibden koʻki) — kazein tarkibida fosfat kislota bor", eq: "PO₄³⁻ + 12MoO₄²⁻ + 3NH₄⁺ + 24H⁺ → (NH₄)₃PO₄·12MoO₃↓ + 12H₂O" }
      ],
      q: [
        { q: "Kazein qaysi murakkab oqsillar guruhiga kiradi?", o: ["Fosfoproteinlar", "Glikoproteinlar", "Lipoproteinlar", "Xromoproteinlar"] },
        { q: "Fosfat ioni qaysi reaktiv bilan aniqlandi?", o: ["Ammoniy molibdat (molibden probasi)", "CuSO₄", "Ningidrin", "Pb(CH₃COO)₂"] }
      ]
    }
  ],
  quiz: [
    { q: "Peptid bogʻining formulasi:", o: ["–CO–NH–", "–CO–O–", "–S–S–", "–O–"] },
    { q: "Tirozinni aniqlash uchun qaysi reaksiya qoʻllanadi?", o: ["Ksantoprotein", "Fol", "Biuret", "Feling"] },
    { q: "Fol reaksiyasida hosil boʻladigan qora choʻkma:", o: ["PbS", "CuS", "Ag₂S", "FeS"] },
    { q: "Ningidrin bilan sariq rang beradigan aminokislota:", o: ["Prolin", "Glitsin", "Alanin", "Valin"], e: "Prolin iminokislota boʻlgani uchun sariq rang beradi, qolgan α-aminokislotalar — koʻk-binafsha." },
    { q: "Oqsillarning birlamchi strukturasi nimani bildiradi?", o: ["Aminokislotalarning ketma-ketligi", "α-spiral", "Globula shakli", "Subbirliklar soni"] }
  ]
});
