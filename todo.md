1. ~~script to copy over layercontents.plist, metainfo.plist and material-symbols-extended.designspace (no change)~~

2. ~~generate fontinfo.plist using inp/fontinfo.json (include ability to input version), maybe use ts with an xml library. then copy it into each dist/designspace master~~

3. script to download all original svgs and place into inp/original/svg (could get svgs directly from font if quicker using fontkit)

4. script to combine inp/original/svg with inp/extended/svg (throwing on duplicates), place in dist/svg

5. manually edit the path points of all the existing extended glyphs to create a standalone font with just the extended glyphs in inp/extended/designspace, then copy over the glifs into dist/designspace/*.ufo/glyphs. also copy over glifs from inp/original (move away from prepending underscores for all extended names and instead just check for ligature conflicts in the build script)

6. generate lib.plist (names of all glyphs from contents of original/font/24pt and extended/font/24pt.ufo/glyphs/*.glif). must handle edge cases, e.g .notdef is called _notdef

7. generate contents.plist (to go in the dist/designspace/*.ufo/glyphs folders). contains a dict where `<key>`s are `<string>`s from lib.plist and values (`<strings>`) are the location of the glifs relative to the glyphs folder

8.  convert dist/designspace to dist/ttf and dist/ttf/static, then compress those to woff2

9.  generate a codepoints.json file and metadata.json so the fonts are easy to use (can continue doing this with python from the ttf produced but probably better to use fontkit so contributors don't have to install python dependencies)

10. distribute variable and static fonts (ttf and woff2) as well as svgs (including original svgs) as an npm package. could also release fonts in gh releases using gh actions. npm package will have json files for processing icons (JSON file(s) with codepoints, tags, isExtended etc.), easy font updating and subsetting. will also have easy way to download a zip containing specific SVGs. probably can't use fonttools for subsetting since that must happen on devs' machines and cannot bundle python in an npm package. code for this will go in lib. will use [fontkit](https://www.npmjs.com/package/fontkit) and [subset-font](https://www.npmjs.com/package/subset-font). must use subset-font for subsetting and not fontkit as fontkit only supports embedding subsetted fonts in a pdf, not ttf/woff2 output.

11. remove previous stuff and make /variable the project root

12. attempt to automate downloading original static fonts (24pt, 24pt-fill, 24pt 48pt, 48pt-fill) and combining into a variable font (place into inp/original/designspace and delete static). this will allow removing inp/original from git tracking. if too hard, for now can just manually convert and manually copy other glifs when updated

13. make simple website for browsing icons. could act as a gui for the npm package and have features for subsetting