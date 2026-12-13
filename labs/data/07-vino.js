"use strict";
/* 7-laboratoriya: Vino kislotada COOH va OH guruhlarini isbotlash */
const W = "rgba(210,232,245,.42)";
const tube = (id, label, sub) => ({ id, type: "tube", label, sub });

TK.start({
  id: 7,
  short: "Vino va salitsil kislota",
  title: "Vino kislotada ikkita karboksil guruhi borligini isbotlash. Vino kislotada gidroksil guruhlarni borligini isbotlash",
  goal: "Koʻp atomli (geterofunksional) karbon kislotalarga xos reaksiyalarni amalda bajarishni oʻrganish.",
  equip: ["1% vino kislota", "1% KOH", "probirkali shtativlar", "pipetkalar", "tomizgichlar", "5% sirka kislota", "5% salitsil kislotaning spirtdagi eritmasi", "FeCl₃ eritmasi", "CuSO₄ va NaOH"],
  theory: `<p><b>Vino kislota</b> (2,3-digidroksibutandiol kislota) HOOC–CH(OH)–CH(OH)–COOH — ikki asosli gidroksikislota; uzum sharbatida uchraydi. Tuzlari — <b>tartratlar</b>.</p>
    <ul><li>Ikki COOH guruhi tufayli ikki xil tuz beradi: nordon (KHC₄H₄O₆ — suvda kam eriydi, oq kristall) va oʻrta (K₂C₄H₄O₆ — yaxshi eriydi).</li>
    <li>Qoʻshni OH guruhlari Cu(OH)₂ ni eritib, toʻq koʻk kompleks hosil qiladi (Feling reaktivining asosi — segnet tuzi).</li></ul>
    <p><b>Salitsil kislota</b> (o-gidroksibenzoy kislota) — fenol OH guruhi tufayli FeCl₃ bilan <b>binafsha</b> rang beradi. Undan aspirin (atsetilsalitsil kislota) olinadi.</p>
    <p><b>Sirka kislota</b> FeCl₃ bilan <b>qizgʻish-sariq</b> temir atsetat hosil qiladi.</p>`,
  conclusion: "Vino kislotaga KOH tomizilganda kam eriydigan nordon tuz (KHC₄H₄O₆↓) choʻkdi, ortiqcha KOH da esa u oʻrta tuzga aylanib eridi — bu molekulada ikkita karboksil guruhi borligini isbotlaydi. Vino kislota Cu(OH)₂ ni eritib toʻq koʻk kompleks berdi — qoʻshni OH guruhlar mavjud. FeCl₃ bilan sirka kislota sariq, salitsil kislota (fenol OH) binafsha rang berdi.",
  stages: [
    {
      tab: "Ikki COOH",
      title: "Vino kislotada ikkita karboksil guruh borligini isbotlash",
      intro: "Vino kislotaga KOH ni tomchilab qoʻshing va uzoq aralashtiring. Soʻng ortiqcha KOH qoʻshib kuzating.",
      caption: "Nordon va oʻrta tartratlar",
      reagents: [
        { id: "vk", name: "Vino kislota 1%", tag: "C₄H₆O₆", c: W },
        { id: "koh", name: "KOH 1%", tag: "KOH", c: W, cap: "#7a2a2a" }
      ],
      vessels: [tube("t", "Probirka", "vino kislota")],
      steps: [
        { t: "Probirkaga vino kislota eritmasidan soling", amt: "5–10 tomchi", r: "vk", v: "t", fx: { t: { c: W, lvl: .22 } } },
        { t: "KOH eritmasidan tomizing", amt: "5–10 tomchi", r: "koh", v: "t", fx: { t: { dLvl: .14 } } },
        { t: "Uzoq vaqt aralashtiring", tool: "stir", v: "t", speed: 2.5, fx: { t: { ppt: { c: "#f6f6f1", amt: 1 }, turb: .25, tc: "#f3f3ee" } },
          obs: "Oq kristall choʻkma — kaliy gidrotartrat (nordon tuz)", eq: "HOOC–(CHOH)₂–COOH + KOH → HOOC–(CHOH)₂–COOK↓ + H₂O" },
        { t: "Ortiqcha KOH qoʻshing", amt: "1–2 ml", r: "koh", v: "t", speed: 2, fx: { t: { dLvl: .2, ppt: null, pptA: 0, turb: 0 } },
          obs: "Choʻkma erib ketdi — ikkinchi COOH ham neytrallanib, yaxshi eriydigan oʻrta tuz hosil boʻldi", eq: "HOOC–(CHOH)₂–COOK + KOH → KOOC–(CHOH)₂–COOK + H₂O" }
      ],
      q: [
        { q: "Choʻkmaning erib ketishi nimani isbotlaydi?", o: ["Molekulada ikkinchi COOH guruh borligini", "OH guruh borligini", "Aldegid guruh borligini", "Benzol halqasi borligini"] },
        { q: "Kaliy gidrotartrat qanday tuz?", o: ["Nordon tuz", "Oʻrta tuz", "Asosli tuz", "Qoʻsh tuz"] }
      ]
    },
    {
      tab: "Gidroksil guruh",
      title: "Vino kislotada gidroksil guruhlarni isbotlash (Cu(OH)₂ bilan)",
      intro: "Yangi choʻktirilgan Cu(OH)₂ ga vino kislota qoʻshing. Qoʻshni OH guruhli birikmalar Cu(OH)₂ ni toʻq koʻk kompleksga aylantiradi.",
      caption: "Qoʻshni diol guruhiga xos reaksiya",
      reagents: [
        { id: "cu", name: "CuSO₄", tag: "CuSO₄", c: "rgba(90,150,230,.6)" },
        { id: "naoh", name: "NaOH", tag: "NaOH", c: W, cap: "#7a2a2a" },
        { id: "vk", name: "Vino kislota", tag: "C₄H₆O₆", c: W }
      ],
      vessels: [tube("t", "Probirka", "Cu(OH)₂")],
      steps: [
        { t: "Probirkaga CuSO₄ eritmasidan soling", amt: "3–4 tomchi", r: "cu", v: "t", fx: { t: { c: "rgba(110,170,235,.5)", lvl: .15 } } },
        { t: "NaOH qoʻshing", amt: "5–6 tomchi", r: "naoh", v: "t", fx: { t: { dLvl: .12, c: "rgba(150,200,240,.35)", ppt: { c: "#5aa2e0", amt: 1 }, turb: .3, tc: "#8cc0ea" } },
          obs: "Havorang Cu(OH)₂ choʻkmasi", eq: "CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄" },
        { t: "Vino kislota eritmasini qoʻshib chayqating", amt: "5–6 tomchi", r: "vk", v: "t", speed: 2, fx: { t: { dLvl: .12, c: "rgba(30,70,190,.82)", ppt: null, pptA: 0, turb: 0 } },
          obs: "Choʻkma erib, toʻq koʻk eritma — mis tartrat kompleksi (qoʻshni OH guruhlar bor)" }
      ],
      result: `<p class="note">Bu tajriba mavzu nomida bor, qoʻllanmada tartibi berilmagan — umumiy darslik boʻyicha qoʻshildi.</p>`,
      q: [
        { q: "Feling reaktivi tarkibidagi segnet tuzi qaysi kislotaning tuzi?", o: ["Vino kislota (K,Na-tartrat)", "Limon kislota", "Sirka kislota", "Salitsil kislota"] },
        { q: "Cu(OH)₂ bilan toʻq koʻk eritma beradigan birikmalar guruhi:", o: ["Qoʻshni OH guruhli (glitserin, glyukoza, vino kislota)", "Aldegidlar", "Alkanlar", "Efirlar"] }
      ]
    },
    {
      tab: "FeCl₃ bilan",
      title: "Sirka kislotasi va salitsil kislotasiga sifat reaksiyalari",
      intro: "Ikki probirkaga sirka va salitsil kislota eritmalarini solib, har biriga 1 ml FeCl₃ qoʻshing.",
      caption: "FeCl₃ — fenol OH guruhiga sifat reaksiyasi",
      reagents: [
        { id: "ac", name: "Sirka kislota 5%", tag: "CH₃COOH", c: W },
        { id: "sal", name: "Salitsil kislota 5%", tag: "SALITSIL", c: W },
        { id: "fe", name: "FeCl₃", tag: "FeCl₃", c: "rgba(206,150,50,.65)" }
      ],
      vessels: [tube("t1", "1-probirka", "sirka kislota"), tube("t2", "2-probirka", "salitsil kislota")],
      steps: [
        { t: "1-probirkaga sirka kislota eritmasini quying", amt: "1 ml", r: "ac", v: "t1", fx: { t1: { c: W, lvl: .25 } } },
        { t: "2-probirkaga salitsil kislotaning spirtdagi eritmasini quying", amt: "1 ml", r: "sal", v: "t2", fx: { t2: { c: W, lvl: .25 } } },
        { t: "Ikkala probirkaga FeCl₃ qoʻshib aralashtiring", amt: "1 ml dan", r: "fe", v: ["t1", "t2"], speed: 1.8, fx: { t1: { dLvl: .2, c: "rgba(205,120,40,.75)" }, t2: { dLvl: .2, c: "rgba(110,30,140,.85)" } },
          obs: "1-probirka qizgʻish-sariq (temir atsetat), 2-probirka binafsha (fenol OH — salitsil kislota)", eq: "3CH₃COOH + FeCl₃ → (CH₃COO)₃Fe + 3HCl" }
      ],
      q: [
        { q: "Salitsil kislotaning FeCl₃ bilan binafsha rang berishiga sabab:", o: ["Fenol gidroksil guruhi", "Karboksil guruhi", "Aldegid guruhi", "Amino guruhi"] },
        { q: "Salitsil kislotadan qaysi dori olinadi?", o: ["Aspirin (atsetilsalitsil kislota)", "Analgin", "Penitsillin", "Insulin"] }
      ]
    }
  ],
  quiz: [
    { q: "Vino kislota necha asosli kislota?", o: ["Ikki asosli", "Bir asosli", "Uch asosli", "Kislota emas"] },
    { q: "Vino kislota molekulasidagi funksional guruhlar:", o: ["2 ta COOH va 2 ta OH", "1 ta COOH va 3 ta OH", "2 ta CHO", "1 ta NH₂ va 1 ta COOH"] },
    { q: "FeCl₃ bilan binafsha rang beradigan birikma:", o: ["Salitsil kislota", "Sirka kislota", "Vino kislota", "Etanol"] },
    { q: "Vino kislotaning nordon kaliy tuzi:", o: ["Suvda kam eriydigan oq kristall", "Yaxshi eriydigan koʻk tuz", "Gaz", "Qizil choʻkma"] },
    { q: "Gidroksikislotalarga misol emas:", o: ["Sirka kislota", "Sut kislota", "Limon kislota", "Vino kislota"] }
  ]
});
