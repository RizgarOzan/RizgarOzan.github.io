#!/bin/sh
# Prints the CV pages to assets/cv/ with headless Chromium (A4, sizes from cv.css @page).
# Needs the Inter font installed (falls back to Segoe UI / Arial).
cd "$(dirname "$0")"
CHROME="${CHROME:-chromium}"
OUT=../../assets/cv
for p in "en:Rizgar_Ozan_CV" "tr:Rizgar_Ozan_CV_TR"; do
  "$CHROME" --headless=new --no-sandbox --disable-gpu --no-pdf-header-footer --print-to-pdf="$(pwd)/$OUT/${p#*:}.pdf" "file://$(pwd)/cv-${p%%:*}.html"
done
ls -l "$OUT"
