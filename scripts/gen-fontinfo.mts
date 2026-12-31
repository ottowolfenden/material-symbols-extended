import fontinfo from "../inp/fontinfo.json" with { type: "json" };
import npmPackage from "../package.json" with { type: "json" };
import { writeFile } from "fs/promises";

const [major, minor, patch] = npmPackage.version.split(".").map(Number);
const masters = ["24pt", "24pt.fill", "48pt", "48pt.fill"] as const;

if (major === undefined || isNaN(major)) throw new Error("no major version");
if (minor === undefined || isNaN(minor)) throw new Error("no minor version");
if (patch === undefined || isNaN(patch)) throw new Error("no patch version");
if (minor > 999) throw new Error("minor version must be <=999");
if (major > 999) throw new Error("major version must be <=999");
if (
    !Object.values(fontinfo)
        .flatMap(Object.values)
        .every(v => ["string", "number"].includes(typeof v))
)
    throw new Error("only string and integer keys supported");

const version = [major, minor.toString().padEnd(3, "0")].join(".");

const fontinfos = Object.fromEntries(
    masters.map(master => [
        master,
        {
            versionMajor: major,
            versionMinor: minor,
            openTypeNameVersion: `Version ${version}`,
            openTypeNameUniqueID: [
                version,
                fontinfo["*"].openTypeOS2VendorID,
                fontinfo[master].postscriptFontName
            ].join(";"),
            ...fontinfo["*"],
            ...fontinfo[master]
        }
    ])
) as Record<(typeof masters)[number], FontInfo>;

await Promise.all(
    masters.map(
        async master =>
            await writeFile(
                `../dist/designspace/${master}.ufo/fontinfo.plist`,
                [
                    `<?xml version="1.0" encoding="UTF-8"?>`,
                    `<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">`,
                    `<plist version="1.0">`,
                    `\t<dict>`,
                    ...Object.entries(fontinfos[master]).flatMap(([k, v]) => {
                        let type = typeof v == "string" ? "string" : "integer";
                        return [`\t\t<key>${k}</key>`, `\t\t<${type}>${v}</${type}>`];
                    }),
                    `\t</dict>`,
                    `</plist>`
                ].join("\n")
            )
    )
);
