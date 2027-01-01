#!/usr/bin/env bash

(( BASH_VERSINFO[0] >= 5 )) || { echo "update bash to >=5.0"; exit 1; }

set -e
shopt -s nullglob
cd "$(dirname "${BASH_SOURCE[0]}")"/..

rm -rf dist
mkdir -p dist/{designspace,svg,{ttf,woff2}/static}

for master in 24pt 24pt.fill 48pt 48pt.fill; do
    mkdir -p dist/designspace/$master.ufo/glyphs
    cp inp/{layercontents.plist,metainfo.plist} dist/designspace/$master.ufo
done

cp inp/material-symbols-extended.designspace dist/designspace
cp -R inp/{original,extended}/svg/* dist/svg

(cd scripts; npx tsx gen-fontinfo.mts)