import json
from functools import reduce
from fontTools.ttLib import TTFont
from utils import ligToName

font = TTFont("fonts/material-symbols-extended-24px.ttf")
gsub = font["GSUB"].table
cmap = font["cmap"].tables
rlig = next(f for f in gsub.FeatureList.FeatureRecord if f.FeatureTag == "rlig")

codepoints = {
    reduce(
        lambda acc, val: acc + ligToName(val), list([first] + lig.Component), ""
    ): next(cp for cp, name in font.getBestCmap().items() if name == lig.LigGlyph)
    for i in rlig.Feature.LookupListIndex
    for lookup in [gsub.LookupList.Lookup[i]]
    for sub in lookup.SubTable
    for sub in ([sub.ExtSubTable] if lookup.LookupType == 7 else [sub])
    if sub.LookupType == 4 or lookup.LookupType == 4
    for first, ligs in sub.ligatures.items()
    for lig in ligs
}

res = {
    lig: f"U+{cp:X}"
    for lig, cp in dict(sorted(codepoints.items(), key=lambda cp: cp[1])).items()
}

with open("ligature-codepoints.json", "w") as f:
    json.dump(res, f, indent=4)
    f.write("\n")
