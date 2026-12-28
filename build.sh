#!/bin/sh
# Kaynak parçaları birleştirip tek dosyalık uygulamayı üretir: index.html
set -e
cd "$(dirname "$0")"
{ cat src/arayuz.html src/insan.js src/paket.js src/sesler.js src/motor.js src/hazirses.js src/an.js src/sesisle.js src/sesim.js src/sesayar.js src/imlec.js src/fare.js src/tarz.js src/arsiv.js src/sifir.js src/ana.js src/ogren.js src/dsp.js src/dinle.js src/isci.js src/ayir.js src/dosya.js src/edit.js src/karisim.js src/ekran.js; printf '\n<script type="text/plain" id="lame">'; cat src/lame.js; printf '</script>\n'; } > index.html
echo "index.html hazır ($(wc -c < index.html) bayt)"
