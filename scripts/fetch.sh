#!/usr/bin/env bash

(( BASH_VERSINFO[0] >= 5 )) || { echo "update bash to >=5.0"; exit 1; }

cd "$(dirname "${BASH_SOURCE[0]}")"/.. || exit

rm -rf inp/original/svg; mkdir inp/original/svg
echo "fetching svgs"
(cd scripts && npx tsx fetch-svgs.mts) && echo "fetched svgs"