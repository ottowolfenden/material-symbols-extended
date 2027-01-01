import { mkdir, writeFile } from "fs/promises";
import { open, type Font, type Glyph } from "fontkit";

const cssUrl = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:FILL,opsz@0..1,24..48`;
const headers = {
    "User-Agent":
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36"
};
const exclude = [
    ..."abcdefghijklmnopqrstuvwxyz0123456789",
    ".notdef",
    "underscore",
    "CR",
    "space",
    "period",
    "uni00A0"
];

const isValidGlyph = (glyph: Glyph) =>
    glyph.path && glyph.name && !exclude.includes(glyph.name) && !glyph.name.endsWith(".fill");
const toSVG = (glyph: Glyph, instance: { "opsz": number; "FILL": number }, font: Font) => {
    const bbox = glyph.path.bbox;
    const scale = instance.opsz / font.unitsPerEm;
    const tx = instance.opsz / 2 - ((bbox.minX + bbox.maxX) / 2) * scale;
    const ty = instance.opsz / 2 + ((bbox.minY + bbox.maxY) / 2) * scale;
    const pathData = glyph.path.scale(scale, -scale).translate(tx, ty).toSVG();
    return [
        `<svg`,
        `xmlns="http://www.w3.org/2000/svg"`,
        `viewBox="0 0 ${instance.opsz} ${instance.opsz}"`,
        `width="${instance.opsz}px" height="${instance.opsz}px"`,
        `fill="#000"><path d="${pathData}" /></svg>`
    ].join(" ");
};

console.log("fetching css");
const css = await fetch(cssUrl, { headers }).then(r => r.text());
const fontUrl = css.substring(css.indexOf("url(") + 4, css.indexOf(")", css.indexOf("url(")));
console.log("fetching font");
const woff2 = await fetch(fontUrl).then(r => r.arrayBuffer());
await writeFile("/tmp/font.woff2", Buffer.from(woff2));

const fontKit = (await open("/tmp/font.woff2")) as Font;
const instances = {
    "24pt": { "opsz": 24, "FILL": 0 },
    "24pt.fill": { "opsz": 24, "FILL": 1 },
    "48pt": { "opsz": 48, "FILL": 0 },
    "48pt.fill": { "opsz": 48, "FILL": 1 }
};

console.log(`extracting svgs`);
await Promise.all(
    Object.entries(instances).map(async ([k, instance]) => {
        const font = fontKit.getVariation(instance);
        const glyphs = Array.from({ length: font.numGlyphs })
            .map((_, i) => font.getGlyph(i))
            .filter(isValidGlyph);
        await Promise.all(
            glyphs.map(async g => {
                const outDir = `../inp/original/svg/${g.name}`;
                await mkdir(outDir, { recursive: true });
                await writeFile(`${outDir}/${k}.svg`, toSVG(g, instance, font));
            })
        );
    })
);
