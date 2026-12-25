#!/bin/sh
# Kaynak parçaları birleştirip tek dosyalık uygulamayı üretir: site/index.html
set -e
cd "$(dirname "$0")"
mkdir -p site
cat src/arayuz.html src/insan.js src/sesler.js src/motor.js src/ekran.js > site/index.html
echo "site/index.html hazır ($(wc -c < site/index.html) bayt)"
