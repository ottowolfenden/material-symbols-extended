# Material Symbols Extended

An extended version of Material Symbols Outlined icon fonts containing extra icons missing from the original fonts. The fonts have an optical size variations of 24px and 48px, each with a filled and non-filled variant (some icons only have a non-fill variant and are duplicated in the fill font).

This project uses the [FontTools](https://github.com/fonttools/fonttools) and [FontForge](https://github.com/fontforge/fontforge) Python libraries to combine the original Material Symbols fonts with SVGs produced in Figma.

## Downloads and usage
To download, clone the repository or use the links below for zip archives. Ligatures are supported and are the same for the original Material Symbols (e.g. **person**, **more_horiz**) but for the extra icons, the names are prefixed with an underscore (e.g. **_folder_home** for the folder_home icon). This is so that if the original font is updated with an icon of the same name, there will not be a collision. Unicode codepoints can be used instead of ligatures, and they are fixed so when the original font gets updated or new extended icons are added, they will remain the same (codepoints can be viewed in the icon table below or in [data.json](https://github.com/ottowolfenden/material-symbols-extended/blob/main/data.json)). See [Using on the web](#using-on-the-web) for how to extract only the icons you need and compress to the woff2 format, and [Using in Qt QML](#using-in-qt-qml) for a QML component to make using the icons easier.

[Download TTF icon fonts (zip)](https://github.com/ottowolfenden/material-symbols-extended/raw/main/ttf-material-symbols-extended.zip)

[Download SVG icons (zip)](https://github.com/ottowolfenden/material-symbols-extended/raw/main/svg-material-symbols-extended.zip)

## Icons
Below are the icons which have been added so far (original Material Symbols are also included in the font and can be browsed at [Google Fonts](https://fonts.google.com/icons)). The tables below display the non-fill and fill variants at optical sizes of 24px and 48px (actually displayed at 50px and 70px respectively). Some icons do not have a fill variant but are still present in the fill variant fonts (consistent with original fonts). The icon table headings can be clicked to expand/collapse them, and clicking on an icon opens its folder with SVGs for all variants.
<details open>
    <summary><h3>&nbsp;24px Icons</h3>&nbsp;&nbsp;&nbsp;(click to expand/collapse)</summary>
    <div align="center">
        <table id="icons-24">
        </table>
    <table><tr><td>Browse the 2000+ original icons included in the fonts at <a href="https://fonts.google.com/icons">Google Fonts</a></td></tr></table>
    </div>
</details>

<details>
    <summary><h3>&nbsp;48px Icons</h3>&nbsp;&nbsp;&nbsp;(click to expand/collapse)</summary>
    <div align="center">
        <table id="icons-48">
        </table>
    <table><tr><td>Browse the 2000+ original icons included in the fonts at <a href="https://fonts.google.com/icons">Google Fonts</a></td></tr></table>
    </div>
</details>


<details>
    <summary><h3>&nbsp;Planned Icons</h3>&nbsp;&nbsp;&nbsp;(click to expand/collapse)</summary>

The following is a list of icons planned to be added, in a rough priority order.
- **_parent_directory** (folder within folder with arrow up? or outer folder filled? could use folder_match)
- **_child_directory** (folder within folder with arrow down? or inner folder filled? could use folder_match)
- **_to_parent_directory** (_parent_directory with arrow)
- **_to_child_directory** (_child_directory with arrow)
- **_sibling_directory** (two folders side by side)
- **_sibling_directory_next** (two folders side by side)
- **_sibling_directory_previous** (two folders side by side)
- `git status --short` icons
    - **_git_changed_modified** (*M)
    - **_git_changed_added** (*A)
    - **_git_changed_deleted** (*D)
    - **_git_changed_typechange** (*T)
    - **_git_changed_renamed** (*R)
    - **_git_changed_copied** (*C)
    - **_git_changed_untracked** (*U)
    - **_git_staged_modified** (+M)
    - **_git_staged_added** (+A)
    - **_git_staged_deleted** (+D)
    - **_git_staged_typechange** (+T)
    - **_git_staged_renamed** (+R)
    - **_git_staged_copied** (+C)
- programming languages logos (quotes below refer to material symbols-style text, maybe use generic names?)
    - **_code_asm** ("ASM" in a box)
    - **_code_c** ("C" in a hexagon)
    - **_code_cpp** ("++" or "C++" in a box or alone)
    - **_code_csharp** ("#" or "C#" alone or in a hexagon)
    - **_code_css** ("CSS" in a box positioned at the bottom, potentially with sharp top left corner)
    - **_code_go** ("GO" in a box or alone)
    - **_code_graphql** (hexagon of nodes)
    - **_code_haskell** (redrawn haskell logo as already close to material symbols style)
    - **_code_html** (\<\> positioned or combined in a way to avoid conflict with general code icon or alias for existing icon)
    - **_code_java** (generic coffee cup with braces)
    - **_code_js** ("JS" in bottom left of square)
    - **_code_kotlin** (generic large outlined K)
    - **_code_lua** (simplified lua logo)
    - **_code_php** ("PHP" or "php" in ellipse or alone)
    - **_code_python** ("PY" in a box or redrawn simplified generic mirrorred snakes)
    - **_code_qml** ("QML" in a box with the top left and bottom right corners cut off)
    - **_code_r** (ellipse with "R" overlapping in bottom left)
    - **_code_react** (atom icon, potentially without nucleus and potentially without direct overlaps)
    - **_code_ruby** (alias or redrawn rotated version of existing diamond icon)
    - **_code_rust** (generic gear with more teeth than settings icon and generic "R" in centre)
    - **_code_scala** (simplified logo with three warped rectangles)
    - **_code_sql** (alias for existing sql logo or database icon)
    - **_code_svelte** (redrawn S)
    - **_code_toml** (square brackets enclosing "T")
    - **_code_ts** ("TS" in bottom left of square)
    - **_code_vb** ("VB" in circle or alone)
    - **_code_xaml** (diamond in angle brackets)
    - **_code_xml** (alias for existing code_xml icon or "XML" in a box)
    - **_code_yaml** ("Y" in a box)
- **_git_refresh** (git branch icon with small refresh icon like source_notes)
- **_folder_git_clone** (_folder_git with download icon or git branch with small download icon)
- **_git_branch_create** (plus icon with small branch icon so as not to conflict with git_branch_staged)
- **_git_branch_delete** (bin icon with small branch icon for consistency with git_branch_create)
- **_protobuf**
- **_folder_home_alt** (folder with tilde)
- **_magnet** (U-shaped magnet)
- **_ethernet** (cross-section of ethernet connector)
- **_file_location** (draft with location pin)
- **_folder_location** (folder with location pin)
- **_command_palette** (magnifying glass with small bolt symbol or bolt with small magnifying glass?)

</details>

## Using on the web

To avoid loading huge font files when a page loads, you should [download the fonts](https://github.com/ottowolfenden/material-symbols-extended/raw/main/ttf-material-symbols-extended.zip) then create a font containing only the icons you need and compress to woff2. To do this, install [FontTools](https://github.com/fonttools/fonttools) with `pip install fonttools`, and run the command below but with the desired font variant and glyphs (the example command below creates a woff2 font in the 24px non-fill style with only the **search**, **_json** and **_tex** glyphs). It is necessary to include the a-z, 0-9, period and underscore glyphs for ligatures to work. The codepoints do not change when creating a subset so ligatures or codepoints can be used. To use codepoints instead of glyph names for specifying the subset, use the `--unicodes` option and supply a space separated list of unicode codepoints. See `fonttools subset --help` for more information. You can see the available glyph names in the [tables above](#icons-24) and in the icon name field when clicking on an icon in [Google Fonts](https://fonts.google.com/icons). It is worth using a subset of the font as for an app that uses 100 icons for example, generating a subset font with only those icons reduces the file size of the 24px fill font by 99% (1.4 MiB to 15 KiB)!

```bash
fonttools subset material-symbols-extended-24px.ttf \
    --glyphs=search,_json,_tex \
    --flavor=woff2 \
    --text="abcdefghijklmnopqrstuvwxyz0123456789._ " \
    --no-layout-closure \
    --verbose
```

You can use the CSS below for using the icons on the web (the paths below may need to be changed).

```css
INSERT readme/usage/icon.css
```

Icons can then be added to an HTML document as below for example. The last `<span>` uses the codepoint of **_book_code** directly instead of the ligature (either can be used).

```html
INSERT readme/usage/example.html
```

## Using in Qt QML

You can use the QML component below (paste into Icon.qml) for using the icons in Qt QML (the paths to the fonts in the `FontLoader`s may need changing). Icons can be filled by prefixing the name of the icon with "fill:" (useful for embedding icon map objects in JSON files), or by setting the `fill` property. The font automatically switches between 24px and 48px depending on `size`, which can be overidden with the `sizeMidpoint` property.

```qml
INSERT readme/usage/Icon.qml
```

Below is an example snippet for a light/dark mode toggle icon which fills on hover and switches icon depending on theme. To use a codepoint directly (if ligatures don't work), set the `name` property to `"\u{10FFFB}"` for example. If you are using Qt 5 then use a surrogate pair (e.g. `"\uDBFF\uDFFB"`) or `String.fromCodePoint(0x10FFFB)`.

```qml
INSERT readme/usage/example.qml
```

## Adding more icons

To add your own icons, either submit a PR with your SVGs so I can run the scripts to add the icons, or clone the repository and run the scripts yourself. For the latter, you must be using Linux, WSL or macOS (scripts have only been tested on Linux). If so, install `fonttools` and `fontforge`, then create a directory in ./svgs with the name of the icon and add four SVGs called `FILL,opsz@0,24.svg`, `FILL,opsz@1,24.svg`, `FILL,opsz@0,48.svg` and `FILL,opsz@1,48.svg` to it. Finally, run `./src/generate-fonts.sh` and the SVGs should be added to the fonts in the ./fonts directory. Make sure to follow the [Material Design 3 design principles](https://m3.material.io/styles/icons/designing-icons) and ensure your SVGs only use `<path>`, `<g>` and `<defs>` tags as tags like `<text>` and `<circle>` are not supported in the OpenType SVG table.

## Notice

INSERT NOTICE
