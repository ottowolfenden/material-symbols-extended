import subprocess, fontforge, json
from fontTools.otlLib.builder import buildLigatureSubstSubtable
from fontTools.ttLib import TTFont

with open("src/data.json", "r") as f:
    data = json.load(f)


def exec(command):
    return subprocess.check_output(command, text=True).strip()


def getCodepoints():
    return {name: int(cp, 16) for name, cp in data["codepoints"].items()}.items()


def addSvg(ff, codepoint, glyphName, svgPath):
    svgOffset = 192
    glyph = ff.createChar(codepoint, glyphName)
    glyph.importOutlines(svgPath)
    glyph.transform((1, 0, 0, 1, 0, svgOffset))
    glyph.width = ff["folder"].width


def mergeGlyphInto(font, tmpFontPath, glyphName):
    tmpFont = TTFont(tmpFontPath)
    font["glyf"].glyphs[glyphName] = tmpFont["glyf"][glyphName]
    font["hmtx"].metrics[glyphName] = tmpFont["hmtx"].metrics[glyphName]
    font.setGlyphOrder(font.getGlyphOrder() + [glyphName])
    tmpFont.close()


def addUnicodeMappings(font, codepoint, glyphName):
    for table in filter(
        lambda t: t.isUnicode() and t.format == 12, font["cmap"].tables
    ):
        table.cmap[codepoint] = glyphName


def addLigature(font, name):
    components = list(map(lambda c: data["glyphNames"].get(c, c), name))
    gsub = font["GSUB"].table
    rlig = next(
        r.Feature for r in gsub.FeatureList.FeatureRecord if r.FeatureTag == "rlig"
    )
    new = buildLigatureSubstSubtable({tuple(components): name})
    for index in rlig.LookupListIndex:
        lookup = gsub.LookupList.Lookup[index]
        for sub in lookup.SubTable:
            if lookup.LookupType == 7 and sub.ExtensionLookupType == 4:
                ligatures = sub.ExtSubTable.ligatures
                for first, entries in new.ligatures.items():
                    ligatures.setdefault(first, []).extend(entries)
                    ligatures[first].sort(key=lambda l: len(l.Component), reverse=True)
                return


def addMetadata(font, srcFontPath, property):
    family = data["properties"][property]["displayName"]
    psName = family.replace(" ", "-")
    version = fontforge.open(srcFontPath).version
    versionStr = f"Version {version}"
    id = f"{version};OTTO;{psName}"
    idToName = {1: family, 3: id, 4: family, 5: versionStr, 6: psName, 16: family}
    for record in font["name"].names:
        if record.nameID in idToName:
            record.string = idToName[record.nameID].encode(record.getEncoding())
    font["head"].fontRevision = float(version)


def indent(text, level):
    return ("    " * level) + text


def ligToName(lig):
    return next((k for k, v in data["glyphNames"].items() if v == lig), lig)
