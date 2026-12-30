1. copy over layercontents.plist, metainfo.plist and material-symbols-extended.designspace (no change)

2. generate fontinfo.plist using fontinfo.json (include ability to input version), maybe use node js with an xml library

3. manually edit the path points of all the existing extended glyphs to create a standalone font with just the extended glyphs in the extended-only-font folder, then copy over the glifs and. maybe need a different indicator for extended as prepending underscore is happens in original icons when name starts with digit.

4. generate lib.plist (names of all glyphs from contents of org-glifs and extended-only-font/24pt.ufo/glyphs/*.glif). must handle edge cases, e.g .notdef is called _notdef

5. generate contents.plist (to go in the glyphs folders). contains a dict where `<key>`s are `<string>`s from lib.plist and values (`<strings>`) are the location of the glifs relative to the glyphs folder

6. generate a codepoints.json file so the fonts are easy to use (can continue doing this with python from the ttf produced)

7. distribute variable and static fonts (ttf and woff2) as well as svgs (including original svgs) as an npm package. could also release fonts in gh releases using gh actions. npm package will have json files for processing icons (JSON file(s) with codepoints, tags, isExtended etc.), easy font updating and subsetting. will also have easy way to download a zip containing specific SVGs.


8. remove previous stuff and make /variable the project root

9. for now, upstream updates handled manually by converting the static fonts to ufos and designspace, then manually copying the glifs into org-glifs