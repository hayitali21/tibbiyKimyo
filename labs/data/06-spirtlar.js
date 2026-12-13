"use strict";
/* 6-laboratoriya: Aldegid va ketonlarning oksidlanishi. CH₃COOH barqarorligi. Etil spirt */
const W = "rgba(210,232,245,.42)", ETOH = "rgba(225,240,248,.5)";
const tube = (id, label, sub) => ({ id, type: "tube", label, sub });

TK.start({
  id: 6,
  short: "Spirtlar va karbon kislotalar",
  title: "Aldegid va ketonlarning oksidlanish reaksiyalari. Oksidlanishga CH₃COOH barqarorligi. Etil spirtning oksidlanishi",
  goal: "Spirtlar va karbon kislotalarning kimyoviy xossalariga oid tajribalarni oʻrganish.",
  equip: ["chinni chashka", "kerosin ostidagi natriy metall", "pinset, pichoq", "filtr qogʻoz", "fenolftalein", "5% va 10% NaOH", "suvsiz CuSO₄", "96% va absolyut etil spirti", "xloroform", "kumush oksidning ammiakli eritmasi", "soat oynasi", "suvsiz natriy atsetat", "H₂SO₄ (1:1)"],
  theory: `<p><b>Spirtlar</b> (R–OH) juda kuchsiz kislotalik xossaga ega: ishqoriy metallar bilan <b>alkogolyatlar</b> hosil qiladi, alkogolyatlar suvda toʻliq gidrolizlanadi.</p>
    <p><b>Oksidlanish qatori</b>: birlamchi spirt → aldegid → karbon kislota. <span class="eq" style="display:inline-block">C₂H₅OH —[O]→ CH₃CHO —[O]→ CH₃COOH</span> Ikkilamchi spirtlar ketonlarga oksidlanadi; ketonlar kuchsiz oksidlovchilar bilan oksidlanmaydi.</p>
    <p><b>Aldegidlarga sifat reaksiyalari</b>: kumush koʻzgu (Tollens reaktivi), Cu(OH)₂ bilan qizil Cu₂O. <b>Chumoli kislota</b> (HCOOH) aldegid guruhiga ega boʻlgani uchun kumush koʻzgu reaksiyasini beradi, <b>sirka kislota</b> esa oksidlanishga barqaror.</p>
    <p>Tibbiyotda: etil spirti — antiseptik (70%), metanol — zaharli (koʻrlik), xloroform — ilgari narkoz vositasi boʻlgan.</p>`,
  conclusion: "Etil spirti natriy bilan vodorod ajratib alkogolyat hosil qiladi; alkogolyat gidrolizlanganda ishqoriy muhit yuzaga keladi (fenolftalein qizaradi). Suvsiz CuSO₄ yordamida 96% spirtda suv borligi isbotlandi. Xloroform ishqoriy gidrolizda chumoli kislota tuziga aylanadi va u aldegid xossasini namoyon qiladi (kumush koʻzgu). Natriy atsetatdan kuchli kislota taʼsirida sirka kislota siqib chiqariladi.",
  stages: [
    {
      tab: "Alkogolyat",
      title: "Natriy alkogolyatning olinishi va xossalari",
      intro: "3 ml spirtli chinni idishga kerosin va oksid qatlamdan tozalangan, bir don kattaligidagi natriy metalini qoʻshing.",
      caption: "2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑",
      reagents: [
        { id: "et", name: "Etil spirti", tag: "C₂H₅OH", c: ETOH },
        { id: "na", name: "Natriy (Na)", tag: "Na", c: "rgba(200,200,190,.8)", glass: "rgba(200,180,130,.5)" },
        { id: "dw", name: "Dist. suv", tag: "H₂O", c: W },
        { id: "ff", name: "Fenolftalein", tag: "F/F", c: "rgba(240,240,240,.6)" }
      ],
      vessels: [{ id: "d", type: "dish", label: "Chinni chashka", sub: "3 ml spirt" }],
      steps: [
        { t: "Chinni chashkaga etil spirti soling", amt: "3 ml", r: "et", v: "d", fx: { d: { c: ETOH, lvl: .6 } } },
        { t: "Pinset bilan natriy boʻlakchasini soling", amt: "bir don", r: "na", v: "d", fx: { d: { bubbles: true, ppt: { c: "#c9c9c0", amt: .5 } } }, tip: "Natriyga qoʻl tekkizmang — faqat pinset!",
          obs: "Natriy vodorod pufakchalarini ajratib eriydi", eq: "2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑" },
        { t: "Natriy toʻliq eriguncha kuting", tool: "wait", v: "d", fx: { d: { bubbles: false, ppt: null, pptA: 0 } } },
        { t: "Suv bilan suyultiring", amt: "2–3 ml", r: "dw", v: "d", fx: { d: { dLvl: .2 } }, eq: "C₂H₅ONa + H₂O → C₂H₅OH + NaOH" },
        { t: "Bir tomchi fenolftalein qoʻshing", r: "ff", v: "d", fx: { d: { c: "rgba(220,40,130,.72)" } }, obs: "Eritma qizgʻish-pushti — alkogolyat gidrolizidan NaOH hosil boʻlgan (ishqoriy muhit)" }
      ],
      q: [
        { q: "Natriy etilat suvda qanday parchalanadi?", o: ["C₂H₅OH va NaOH hosil qilib gidrolizlanadi", "Etilen va NaH ga", "Parchalanmaydi", "CH₃COONa ga oksidlanadi"] },
        { q: "Natriy bilan reaksiyada ajralgan gaz:", o: ["H₂", "O₂", "CO₂", "CH₄"] }
      ]
    },
    {
      tab: "Spirtda suv",
      title: "Etil spirtida suvni aniqlash",
      intro: "Ikki probirkaga suvsiz (oq) CuSO₄ soling. Biriga 96% li, ikkinchisiga mutlaq (absolyut) etil spirtini qoʻshing.",
      caption: "CuSO₄ (oq) + 5H₂O → CuSO₄·5H₂O (koʻk)",
      reagents: [
        { id: "cu", name: "CuSO₄ (suvsiz)", tag: "CuSO₄", c: "#f2f2ee" },
        { id: "e96", name: "Spirt 96%", tag: "96%", c: ETOH },
        { id: "eabs", name: "Absolyut spirt", tag: "100%", c: ETOH, cap: "#4a2d6b" }
      ],
      vessels: [tube("t1", "1-probirka", "96% spirt"), tube("t2", "2-probirka", "absolyut spirt")],
      steps: [
        { t: "Ikkala probirkaga suvsiz CuSO₄ soling", amt: "bir qoshiqcha", r: "cu", v: ["t1", "t2"], fx: { "*": { ppt: { c: "#f1f1ec", amt: 1 } } } },
        { t: "1-probirkaga 96% li etil spirti qoʻshing", amt: "10 tomchi", r: "e96", v: "t1", speed: 2.5, fx: { t1: { c: "rgba(120,170,230,.35)", lvl: .3, ppt: { c: "#4f8fd6", amt: 1 } } },
          obs: "96% spirtda CuSO₄ koʻkardi — spirt tarkibida suv bor", eq: "CuSO₄ + 5H₂O → CuSO₄·5H₂O (koʻk kristallogidrat)" },
        { t: "2-probirkaga absolyut spirt qoʻshing", amt: "10 tomchi", r: "eabs", v: "t2", fx: { t2: { c: ETOH, lvl: .3 } },
          obs: "Absolyut spirtda CuSO₄ oq rangda qoldi — suv yoʻq" }
      ],
      q: [
        { q: "Mis sulfat nima uchun koʻk rangga kirdi?", o: ["Suv bilan koʻk kristallogidrat CuSO₄·5H₂O hosil qildi", "Spirt bilan oksidlandi", "Cu metall ajraldi", "Cu₂O hosil boʻldi"] },
        { q: "Tibbiyotda antiseptik sifatida eng samarali spirt konsentratsiyasi:", o: ["70%", "96%", "100%", "40%"] }
      ]
    },
    {
      tab: "Xloroform",
      title: "Xloroformdan chumoli kislotasini olish",
      intro: "1 ml xloroform va 2 ml NaOH ni chayqatib, xloroform hidi yoʻqolguncha iliq suv hammomida qizdiring. Mahsulotning aldegid xossasini kumush koʻzgu reaksiyasi bilan tekshiring.",
      caption: "CHCl₃ + 4NaOH → HCOONa + 3NaCl + 2H₂O",
      reagents: [
        { id: "chcl3", name: "Xloroform", tag: "CHCl₃", c: "rgba(235,240,245,.7)" },
        { id: "naoh", name: "NaOH 10%", tag: "NaOH", c: W, cap: "#7a2a2a" },
        { id: "tol", name: "Ag₂O (NH₃)", tag: "TOLLENS", c: W, glass: "rgba(120,90,60,.55)" }
      ],
      vessels: [tube("t", "Probirka", "CHCl₃ + NaOH")],
      steps: [
        { t: "Probirkaga xloroform soling", amt: "1 ml", r: "chcl3", v: "t", fx: { t: { c: "rgba(235,240,245,.65)", lvl: .15 } } },
        { t: "NaOH eritmasini qoʻshing", amt: "2 ml", r: "naoh", v: "t", fx: { t: { dLvl: .25, layer: "rgba(215,235,245,.4)", turb: .3, tc: "#eef2f4" } }, obs: "Ikki qatlam: ogʻir xloroform pastda" },
        { t: "Chayqatib, iliq suv hammomida qizdiring", tool: "bath", v: "t", speed: 2.5, fx: { t: { bath: "hot", temp: 60, turb: 0, c: W } },
          obs: "Xloroform hidi yoʻqoldi, bir jinsli eritma hosil boʻldi", eq: "CHCl₃ + 4NaOH → HCOONa + 3NaCl + 2H₂O" },
        { t: "Kumush oksidning ammiakli eritmasini qoʻshing", amt: "1 ml", r: "tol", v: "t", fx: { t: { dLvl: .1 } } },
        { t: "Yana qizdiring", tool: "bath", v: "t", speed: 2.5, fx: { t: { bath: "hot", temp: 70, mirror: .9, c: "rgba(90,90,90,.5)" } },
          obs: "Kumush koʻzgu (yoki qora Ag choʻkmasi) — chumoli kislotada aldegid guruhi bor", eq: "HCOONa + 2[Ag(NH₃)₂]OH → NaHCO₃ + 2Ag↓ + 4NH₃ + H₂O" },
        { t: "Suv hammomidan oling", tool: "cool", v: "t", fx: { t: { bath: null, temp: null } } }
      ],
      q: [
        { q: "Nima uchun chumoli kislota kumush koʻzgu reaksiyasini beradi?", o: ["Molekulasida aldegid guruhi (H–C=O) bor", "U kuchli kislota", "Tarkibida xlor bor", "U spirt"] },
        { q: "Sirka kislota kumush koʻzgu reaksiyasini beradimi?", o: ["Yoʻq — oksidlanishga barqaror", "Ha, tez beradi", "Faqat qizdirilsa", "Faqat sovuqda"] }
      ]
    },
    {
      tab: "Sirka kislota",
      title: "Sirka kislotasini natriy atsetatdan ajratish",
      intro: "Soat oynasida natriy atsetat donasini bir tomchi sulfat kislota bilan namlang. Hididan nima hosil boʻlganini aniqlang.",
      caption: "2CH₃COONa + H₂SO₄ → 2CH₃COOH + Na₂SO₄",
      reagents: [
        { id: "ac", name: "CH₃COONa (suvsiz)", tag: "AcONa", c: "#f4f4ef" },
        { id: "h2so4", name: "H₂SO₄ (1:1)", tag: "H₂SO₄", c: W, cap: "#7a2a2a" }
      ],
      vessels: [{ id: "w", type: "dish", label: "Soat oynasi", sub: "natriy atsetat" }],
      steps: [
        { t: "Soat oynasiga natriy atsetat donasini qoʻying", r: "ac", v: "w", fx: { w: { ppt: { c: "#f3f3ee", amt: 1.2 } } } },
        { t: "Bir tomchi sulfat kislota bilan namlang", r: "h2so4", v: "w", fx: { w: { c: W, lvl: .3 } }, eq: "2CH₃COONa + H₂SO₄ → 2CH₃COOH + Na₂SO₄" },
        { t: "Ehtiyotkorlik bilan hidlang (qoʻl bilan yelpib)", tool: "smell", v: "w", fx: { w: { smell: true } }, obs: "Oʻtkir sirka hidi — kuchli kislota kuchsiz sirka kislotani tuzidan siqib chiqardi" }
      ],
      q: [
        { q: "Bu reaksiya qaysi qoidaga asoslangan?", o: ["Kuchli kislota kuchsiz kislotani tuzidan siqib chiqaradi", "Kuchsiz kislota kuchlisini siqib chiqaradi", "Oksidlanish-qaytarilish", "Gidroliz"] },
        { q: "Etanolning toʻliq oksidlanish mahsuloti (biologik oksidlanishda):", o: ["Sirka kislota → CO₂ + H₂O", "Metan", "Etilen", "Formaldegid"] }
      ]
    }
  ],
  quiz: [
    { q: "Birlamchi spirt oksidlanganda avval nima hosil boʻladi?", o: ["Aldegid", "Keton", "Efir", "Alken"] },
    { q: "Ketonlar kuchsiz oksidlovchilar (Ag₂O, Cu(OH)₂) bilan:", o: ["Oksidlanmaydi", "Kumush koʻzgu beradi", "Qizil Cu₂O beradi", "Portlaydi"] },
    { q: "Alkogolyat eritmasiga fenolftalein qoʻshilsa:", o: ["Pushti-qizil rang", "Rangsiz qoladi", "Koʻk rang", "Sariq rang"] },
    { q: "Organizmda etanol qaysi ferment taʼsirida atsetaldegidga oksidlanadi?", o: ["Alkogoldegidrogenaza", "Pepsin", "Amilaza", "Lipaza"] },
    { q: "Xloroformning ishqoriy gidrolizida hosil boʻladigan tuz:", o: ["Natriy formiat HCOONa", "Natriy atsetat", "Natriy etilat", "Natriy oksalat"] }
  ]
});
