#!/bin/sh
# Subset four OFL web fonts to Latin, Turkish and the punctuation used on the site.
# Requires fonttools and brotli. Instantiate variable fonts before subsetting.
# Usage: sh tools/fonts.sh <CormorantGaramond-600.ttf> <EBGaramond-Italic-400.ttf> <EBGaramond-400.ttf> <IBMPlexMono-Medium.ttf>
set -e
cd "$(dirname "$0")/.."
UNI='U+0020-007E,U+00A0-00FF,U+011E-011F,U+0130-0131,U+015E-015F,U+2013,U+2018-201A,U+201C-201E,U+2022,U+2026,U+2032,U+2190-2193,U+2318,U+20BA'
sub() {
  out="assets/fonts/$2.woff2"
  pyftsubset "$1" --output-file="$out" --flavor=woff2 --unicodes="$UNI" \
    --layout-features='kern,liga,ccmp,locl,lnum,onum,tnum,pnum' --no-hinting --desubroutinize
  echo "$2: $(wc -c < "$out") bytes"
}
sub "$1" cormorant-600
sub "$2" ebgaramond-400i
sub "$3" ebgaramond-400
sub "$4" plexmono-500
