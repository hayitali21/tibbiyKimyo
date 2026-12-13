"use strict";
/* 5-laboratoriya: Kolloid eritmalarning olinishi va xossalari */
const W = "rgba(210,232,245,.42)";
const tube = (id, label, sub) => ({ id, type: "tube", label, sub });
const SOL_NEG = { c: "rgba(242,232,175,.5)", turb: .42, tc: "#f4ecbf", beam: true };

TK.start({
  id: 5,
  short: "Kolloid eritmalar va dializ",
  title: "Kolloid eritmalarning olinishi va kolloid eritmalarning xossalarini oʻrganish",
  goal: "Kolloid eritmalarni olish, tozalash va kimyoviy xossalariga oid tajribalarni oʻrganish.",
  equip: ["100 ml oʻlchov silindri", "yassi tagli kolbalar", "kanifolning etil spirtdagi 2% li eritmasi", "oltingugurtning spirtdagi toʻyingan eritmasi", "distillangan suv", "2% FeCl₃", "0,05 N KI", "0,05 N AgNO₃", "1% jelatina", "NaCl", "2% tanin", "kollodiy xaltacha (dializator)", "lazer koʻrsatkich"],
  theory: `<p><b>Kolloid sistemalar</b> — zarracha oʻlchami 1–100 nm boʻlgan dispers sistemalar. Ular yorugʻlikni sochadi (<b>Tindal effekti</b>), membranadan oʻtmaydi va Broun harakati tufayli choʻkmaydi.</p>
    <p><b>Olinish usullari:</b> kondensatsion (erituvchini almashtirish, gidroliz, almashinish reaksiyasi) va dispersion (maydalash, peptizatsiya).</p>
    <p><b>Mitsella tuzilishi</b> (Fe(OH)₃ zoli): <span class="eq" style="display:inline-block">{ [m Fe(OH)₃] · n FeO⁺ · (n−x) Cl⁻ }<sup>x+</sup> · x Cl⁻</span></p>
    <p>[m Fe(OH)₃] — agregat; agregat + potensial aniqlovchi ionlar — yadro; yadro + adsorbsion qavatdagi qarama-qarshi ionlar — granula; granula + diffuz qavat — mitsella. <b>Panet–Fayans qoidasi</b>: agregat sirtiga tarkibida oʻzining elementi boʻlgan, ortiqcha olingan ion adsorbilanadi.</p>
    <p><b>Dializ</b> — kolloid eritmani yarim oʻtkazgich membrana orqali past molekulyar aralashmalardan (ionlardan) tozalash. Sunʼiy buyrak (gemodializ) shu prinsipda ishlaydi.</p>`,
  conclusion: "Erituvchini almashtirish (S, kanifol), gidroliz (Fe(OH)₃) va almashinish reaksiyasi (AgI) usullarida kolloid eritmalar olindi; ular chin eritmadan farqli ravishda Tindal konusini hosil qildi. AgI zolining zaryadi ortiqcha olingan reaktivga bogʻliq: KI ortiqcha — manfiy, AgNO₃ ortiqcha — musbat zol, ekvivalent miqdorda — choʻkma. Dializda Cl⁻ ionlari membranadan oʻtdi, jelatina esa xaltachada qoldi.",
  stages: [
    {
      tab: "S va kanifol",
      title: "1-tajriba: oltingugurt va kanifol gidrozollari. Tindal effekti",
      intro: "Erituvchini almashtirish usuli: spirtda yaxshi, suvda yomon eriydigan modda spirtli eritmasi suvga tomiziladi. Natijani chin eritma (NaCl) bilan solishtiring.",
      caption: "Erituvchini almashtirish · Tindal effekti",
      laser: true,
      reagents: [
        { id: "dw", name: "Dist. suv", tag: "H₂O", c: W },
        { id: "s", name: "S (spirtda)", tag: "S/EtOH", c: "rgba(240,230,150,.6)" },
        { id: "kan", name: "Kanifol 2%", tag: "KANIFOL", c: "rgba(230,190,110,.65)" },
        { id: "nacl", name: "NaCl eritmasi", tag: "NaCl", c: W }
      ],
      vessels: [{ id: "a", type: "flask", label: "1-kolba", sub: "S zoli" }, { id: "b", type: "flask", label: "2-kolba", sub: "kanifol zoli" }, { id: "c", type: "beaker", label: "Stakan", sub: "NaCl (chin)" }],
      steps: [
        { t: "1-kolbaga distillangan suv quying", amt: "100 ml", r: "dw", v: "a", pour: true, fx: { a: { c: W, lvl: .55 } } },
        { t: "Suvni chayqatib turib, oltingugurtning spirtdagi eritmasini tomchilab qoʻshing", amt: "4–8 ml", r: "s", v: "a", fx: { a: { turb: .78, tc: "#fbfaf2", c: "rgba(245,240,200,.5)" } },
          obs: "Sutdek oppoq, shaffof oltingugurt zoli hosil boʻldi" },
        { t: "2-kolbaga distillangan suv quying", amt: "100 ml", r: "dw", v: "b", pour: true, fx: { b: { c: W, lvl: .55 } } },
        { t: "Qattiq chayqatib turib, kanifolning spirtdagi 2% li eritmasini tomchilab qoʻshing", amt: "5–10 ml", r: "kan", v: "b", fx: { b: { turb: .72, tc: "#fbf6ea", c: "rgba(245,232,205,.5)" } },
          obs: "Sutdek oppoq, ancha barqaror kanifol zoli hosil boʻldi" },
        { t: "Stakanga NaCl eritmasini quying (taqqoslash uchun chin eritma)", amt: "100 ml", r: "nacl", v: "c", pour: true, fx: { c: { c: W, lvl: .6 } } },
        { t: "Lazer nurini idishlar orqali oʻtkazing", tool: "laser", v: "a", fx: { a: { beam: true } }, fxOther: { b: { beam: true } },
          obs: "Zollarda yorqin Tindal konusi koʻrinadi, NaCl chin eritmasida nur koʻrinmaydi (optik boʻsh)" }
      ],
      q: [
        { q: "Tindal effekti nimaga asoslangan?", o: ["Kolloid zarrachalar yorugʻlikni sochadi", "Zarrachalar yorugʻlikni toʻliq yutadi", "Eritma lazer nurini kuchaytiradi", "Ionlar yorugʻlik chiqaradi"] },
        { q: "Oltingugurt zoli qaysi usulda olindi?", o: ["Erituvchini almashtirish (kondensatsion)", "Peptizatsiya", "Mexanik maydalash", "Gidroliz"] }
      ]
    },
    {
      tab: "Fe(OH)₃ zoli",
      title: "2-tajriba: gidroliz yoʻli bilan temir (III) gidroksid zolini olish",
      intro: "100 ml distillangan suvni qaynaguncha qizdiring, qaynab turgan suvga 2% li FeCl₃ dan tomchilab 5–10 ml qoʻshing.",
      caption: "Gidroliz · Fe(OH)₃ zoli",
      laser: true,
      reagents: [
        { id: "dw", name: "Dist. suv", tag: "H₂O", c: W },
        { id: "fe", name: "FeCl₃ 2%", tag: "FeCl₃", c: "rgba(206,150,50,.65)" }
      ],
      vessels: [{ id: "h", type: "beaker", label: "Kimyoviy stakan", sub: "100 ml suv" }],
      steps: [
        { t: "Stakanga distillangan suv quying", amt: "100 ml", r: "dw", v: "h", pour: true, fx: { h: { c: W, lvl: .6 } } },
        { t: "Suvni qaynaguncha qizdiring", tool: "heat", v: "h", speed: 2, fx: { h: { heat: true, temp: 100, bubbles: true } } },
        { t: "Qaynab turgan suvga FeCl₃ ni tomchilab qoʻshing", amt: "5–10 ml", r: "fe", v: "h", keepHeat: true, speed: 2.4, fx: { h: { c: "rgba(150,58,18,.8)", dLvl: .05 } },
          obs: "Tiniq qizil-qoʻngʻir rangli Fe(OH)₃ kolloid eritmasi hosil boʻldi", eq: "FeCl₃ + 3H₂O ⇄ Fe(OH)₃ + 3HCl" },
        { t: "Isitishni toʻxtatib, lazer nurini oʻtkazing", tool: "laser", v: "h", fx: { h: { heat: false, bubbles: false, temp: null, beam: true } },
          obs: "Fe(OH)₃ zolida Tindal konusi koʻrindi", eq: "Fe(OH)₃ + HCl → FeOCl + 2H₂O ;  FeOCl ⇄ FeO⁺ + Cl⁻" }
      ],
      result: `<div class="eq">{ [m Fe(OH)₃] · n FeO⁺ · (n−x) Cl⁻ }<sup>x+</sup> · x Cl⁻</div><p style="font-size:13px">Granula musbat zaryadlangan — Fe(OH)₃ zoli <b>musbat zol</b>.</p>`,
      q: [
        { q: "Fe(OH)₃ mitsellasida potensial aniqlovchi ion qaysi?", o: ["FeO⁺", "Cl⁻", "OH⁻", "H⁺"] },
        { q: "Fe(OH)₃ zoli granulasining zaryadi:", o: ["Musbat (x+)", "Manfiy (x−)", "Neytral", "Oʻzgaruvchan"] }
      ]
    },
    {
      tab: "AgI zollari",
      title: "3-tajriba: kumush yodid zollarining olinishi (A va B seriya)",
      intro: "A seriyada KI ortiqcha, B seriyada AgNO₃ ortiqcha olinadi. Ekvivalent nisbatda zol emas, choʻkma hosil boʻladi.",
      caption: "Almashinish reaksiyasi · AgI zollari",
      reagents: [
        { id: "ki", name: "KI 0,05 N", tag: "KI", c: W },
        { id: "ag", name: "AgNO₃ 0,05 N", tag: "AgNO₃", c: W, glass: "rgba(120,90,60,.55)" }
      ],
      vessels: [tube("A1", "A-1", "KI 20 + Ag 16"), tube("A2", "A-2", "KI 20 + Ag 10"), tube("A3", "A-3", "KI 20 + Ag 20"), tube("B1", "B-1", "Ag 20 + KI 16"), tube("B2", "B-2", "Ag 20 + KI 18"), tube("B3", "B-3", "Ag 20 + KI 20")],
      steps: [
        { t: "A seriyaning uchala kolbasiga KI eritmasidan quying", amt: "20 ml dan", r: "ki", v: ["A1", "A2", "A3"], fx: { "*": { c: W, lvl: .32 } } },
        { t: "A-1 ga chayqatib turib AgNO₃ qoʻshing", amt: "16 ml", r: "ag", v: "A1", fx: { A1: Object.assign({ dLvl: .24 }, SOL_NEG) }, obs: "A-1: sargʻish opalessent zol — KI ortiqcha, manfiy zol", eq: "AgNO₃ + KI → AgI + KNO₃ ;  { [m AgI] · n I⁻ · (n−x) K⁺ }<sup>x−</sup> · x K⁺" },
        { t: "A-2 ga AgNO₃ qoʻshing", amt: "10 ml", r: "ag", v: "A2", fx: { A2: { dLvl: .15, c: "rgba(242,235,190,.45)", turb: .28, tc: "#f4ecbf" } }, obs: "A-2: kuchsizroq opalessensiya — manfiy zol (KI koʻp ortiqcha)" },
        { t: "A-3 ga AgNO₃ qoʻshing", amt: "20 ml", r: "ag", v: "A3", fx: { A3: { dLvl: .3, c: "rgba(225,235,240,.35)", ppt: { c: "#e8d775", amt: 1 } } }, obs: "A-3: ekvivalent miqdor — sariq AgI↓ choʻkma, zol hosil boʻlmaydi", eq: "AgNO₃ + KI → AgI↓ + KNO₃" },
        { t: "B seriyaning uchala kolbasiga AgNO₃ quying", amt: "20 ml dan", r: "ag", v: ["B1", "B2", "B3"], fx: { "*": { c: W, lvl: .32 } } },
        { t: "B-1 ga KI qoʻshing", amt: "16 ml", r: "ki", v: "B1", fx: { B1: Object.assign({ dLvl: .24 }, SOL_NEG, { c: "rgba(236,236,215,.5)", tc: "#efefe2" }) }, obs: "B-1: opalessent zol — AgNO₃ ortiqcha, musbat zol", eq: "{ [m AgI] · n Ag⁺ · (n−x) NO₃⁻ }<sup>x+</sup> · x NO₃⁻" },
        { t: "B-2 ga KI qoʻshing", amt: "18 ml", r: "ki", v: "B2", fx: { B2: { dLvl: .27, c: "rgba(236,236,215,.45)", turb: .5, tc: "#efefe2" } }, obs: "B-2: musbat zol (AgNO₃ ozgina ortiqcha)" },
        { t: "B-3 ga KI qoʻshing", amt: "20 ml", r: "ki", v: "B3", fx: { B3: { dLvl: .3, c: "rgba(225,235,240,.35)", ppt: { c: "#e8d775", amt: 1 } } }, obs: "B-3: ekvivalent — AgI↓ choʻkma" }
      ],
      q: [
        { q: "KI ortiqcha boʻlganda AgI agregati sirtiga qaysi ion adsorbilanadi?", o: ["I⁻ (Panet–Fayans qoidasi)", "K⁺", "NO₃⁻", "Ag⁺"] },
        { q: "Nima uchun A-3 va B-3 da zol emas, choʻkma hosil boʻldi?", o: ["Ekvivalent miqdorda stabilizator ion ortiqcha emas", "Harorat past", "Reaktivlar ifloslangan", "Yorugʻlik taʼsirida"] }
      ]
    },
    {
      tab: "Dializ",
      title: "4–6-tajribalar: jelatina zolini dializ qilish",
      intro: "Kollodiy xaltachaga NaCl qoʻshilgan 1% li jelatina quying va distillangan suvga botiring. Tashqi suvda Cl⁻ va jelatinani tekshiring.",
      caption: "Dializ · yarim oʻtkazgich membrana",
      reagents: [
        { id: "gel", name: "Jelatina + NaCl", tag: "JELATIN", c: "rgba(240,222,170,.7)" },
        { id: "dw", name: "Dist. suv", tag: "H₂O", c: W },
        { id: "ag", name: "AgNO₃", tag: "AgNO₃", c: W, glass: "rgba(120,90,60,.55)" },
        { id: "tan", name: "Tanin 2%", tag: "TANIN", c: "rgba(200,160,90,.6)" }
      ],
      vessels: [{ id: "d", type: "dialyzer", label: "Dializator", sub: "kollodiy xaltacha" }, tube("s1", "1-namuna", "tashqi suv + Ag⁺"), tube("s2", "2-namuna", "tashqi suv + tanin"), tube("s3", "3-namuna", "xaltacha + tanin")],
      steps: [
        { t: "Kollodiy xaltachaga NaCl qoʻshilgan jelatina eritmasini quying", amt: "1% li", r: "gel", v: "d", fx: { d: { bag: "rgba(240,222,170,.75)" } } },
        { t: "Dializatorga distillangan suv quying (xaltacha botib tursin)", r: "dw", v: "d", pour: true, fx: { d: { c: W, lvl: .82 } } },
        { t: "Dializ uchun kuting", amt: "2 soat", tool: "wait", v: "d", speed: 2, fx: { d: { c: "rgba(212,232,242,.45)" } }, obs: "Ionlar (Na⁺, Cl⁻) membranadan tashqi suvga diffuziyalandi" },
        { t: "Tashqi suvdan namuna oling (1-probirka)", tool: "sample", v: "s1", fx: { s1: { c: W, lvl: .25 } } },
        { t: "1-namunaga AgNO₃ tomizing", r: "ag", v: "s1", fx: { s1: { turb: .8, tc: "#d9d9d6" } }, obs: "Oq loyqa AgCl — Cl⁻ membranadan oʻtgan", eq: "Ag⁺ + Cl⁻ → AgCl↓" },
        { t: "Tashqi suvdan yana namuna oling (2-probirka)", tool: "sample", v: "s2", fx: { s2: { c: W, lvl: .25 } } },
        { t: "2-namunaga tanin eritmasini qoʻshing", r: "tan", v: "s2", fx: { s2: { c: "rgba(220,200,150,.4)", dLvl: .04 } }, obs: "Oʻzgarish yoʻq — jelatina (kolloid) membranadan oʻtmagan" },
        { t: "Xaltacha ichidagi suyuqlikdan namuna oling (3-probirka)", tool: "sample", v: "s3", fx: { s3: { c: "rgba(240,222,170,.6)", lvl: .25 } } },
        { t: "3-namunaga tanin qoʻshing", r: "tan", v: "s3", fx: { s3: { turb: .65, tc: "#d9b98a", dLvl: .04 } }, obs: "Jelatina + tanin: oʻziga xos loyqa — jelatina xaltachada qolgan" }
      ],
      result: `<p style="font-size:13px">Xuddi shu usulda <b>kraxmal zoli</b> (K₂SO₄ qoʻshilgan, SO₄²⁻ — BaCl₂ bilan, kraxmal — yod bilan tekshiriladi) va <b>Fe(OH)₃ zoli</b> (Cl⁻ — AgNO₃ bilan) dializ qilinadi: ionlar oʻtadi, kolloid zarrachalar qoladi.</p>`,
      q: [
        { q: "Dializda membranadan nima oʻtadi?", o: ["Ionlar va kichik molekulalar", "Kolloid zarrachalar", "Oqsil makromolekulalari", "Hech narsa oʻtmaydi"] },
        { q: "Dializ prinsipi tibbiyotda qayerda qoʻllanadi?", o: ["Sunʼiy buyrak (gemodializ)", "Rentgen tekshiruvi", "EKG", "Qon guruhini aniqlash"] }
      ]
    }
  ],
  quiz: [
    { q: "Kolloid zarrachalar oʻlchami:", o: ["1–100 nm", "< 1 nm", "> 1 µm", "0,1–1 mm"] },
    { q: "Mitsellaning elektroneytral qismi:", o: ["Butun mitsella", "Granula", "Yadro", "Agregat"] },
    { q: "AgNO₃ ortiqcha boʻlganda AgI zoli:", o: ["Musbat zaryadlangan", "Manfiy zaryadlangan", "Neytral", "Hosil boʻlmaydi"] },
    { q: "Chin eritmani zoldan qaysi hodisa bilan ajratish mumkin?", o: ["Tindal effekti", "Elektroliz", "Bugʻlanish", "Kristallanish"] },
    { q: "Fe(OH)₃ zoli qaysi usulda olinadi?", o: ["Gidroliz (kondensatsion)", "Peptizatsiya", "Erituvchini almashtirish", "Elektr changlatish"] }
  ]
});
