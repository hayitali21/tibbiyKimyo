#!/usr/bin/env python3
"""labs/_template.html asosida 10 ta lab sahifasini yaratadi."""
import pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
LABS = [
  (1, "01-ionlar", "Biogen ionlarga sifat reaksiyalari", "Ca²⁺, Cr³⁺, Mn²⁺, Fe³⁺, Fe²⁺, Zn²⁺, Co²⁺", "SIFAT ANALIZI"),
  (2, "02-bufer", "Bufer eritmalar va pH", "atsetatli bufer, Genderson–Gasselbax", "BUFER"),
  (3, "03-oshqozon", "Oshqozon shirasidagi HCl", "alkalimetriya va hazm qilish", "ALKALIMETRIYA"),
  (4, "04-qattiqlik", "Suvning qattiqligi", "titrlash va ion almashinish", "QATTIQLIK"),
  (5, "05-kolloid", "Kolloid eritmalar va dializ", "zollar, mitsella, dializ", "KOLLOIDLAR"),
  (6, "06-spirtlar", "Spirtlar va karbon kislotalar", "alkogolyat, xloroform, atsetat", "SPIRTLAR"),
  (7, "07-vino", "Vino va salitsil kislota", "COOH va OH guruhlari", "VINO KISLOTA"),
  (8, "08-oqsillar", "Aminokislota va oqsillar", "biuret, Fol, ningidrin, ksantoprotein", "OQSILLAR"),
  (9, "09-glyukoza", "Glyukoza reaksiyalari", "Cu(OH)₂, Feling, kumush koʻzgu", "GLYUKOZA"),
  (10, "10-sovun", "Sovun va yogʻ kislotalari", "sovunlash, erimaydigan sovun", "SOVUN"),
]
tpl = (ROOT / "labs/_template.html").read_text(encoding="utf-8")
for i, f, short, sub, lbl in LABS:
    html = tpl.replace("{{TITLE}}", short).replace("{{SHORT}}", short).replace("{{ID}}", str(i)).replace("{{SUB}}", sub).replace("{{LBL}}", lbl).replace("{{FILE}}", f)
    (ROOT / f"labs/{f}.html").write_text(html, encoding="utf-8")
print("ok")
