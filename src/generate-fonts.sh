#!/bin/bash

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit 1
source src/utils.sh

[[ "$1" == "--cancel" ]] && { printf 'cancelled\n'; exit 0; }

props=("FILL,opsz@0,24" "FILL,opsz@0,48" "FILL,opsz@1,24" "FILL,opsz@1,48")
exclude="(The glyph named|\
But its name indicates it should be mapped to|\
The following table\(s\) in the font have been ignored by FontForge|\
  Ignoring 'STAT' style attributes table)"
count=0
totalcount="$((${#props[@]} * $(ls svgs | wc -l)))"

mkdir -p fonts

printf 'assigning codepoints\n'
python src/set-codepoints.py || exit 1
printf 'adding svgs to fonts\n'

while IFS= read -r details; do
    rprintf1 'added %d/%d svgs: %s\n' "$((++count))" "$totalcount" "$details"
done < <(
    for prop in "${props[@]}"; do
        (
            python -u src/generate-fonts.py "$prop" 2>&1 |
                grep --line-buffered -vE "$exclude"
        ) &
    done
)

wait

rprintf1 'added %d/%d svgs to fonts\n' "$count" "$totalcount"

rprintf 'updating ligature-codepoints.json\n'
python src/get-ligature-codepoints.py || exit 1
rprintf 'updated ligature-codepoints.json\n'


[[ "$count" != "$totalcount" ]] && { printf1 'failed to add all svgs\n'; exit 1; } || true