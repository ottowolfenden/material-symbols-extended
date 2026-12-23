# Material Symbols Extended

An extended version of Material Symbols Outlined icon fonts containing extra icons missing from the original fonts. The fonts have an optical size variations of 24px and 48px, each with a filled and non-filled variant (some icons only have a non-fill variant and are duplicated in the fill font).

This project uses the [FontTools](https://github.com/fonttools/fonttools) and [FontForge](https://github.com/fontforge/fontforge) Python libraries to combine the original Material Symbols fonts with SVGs produced in Figma.

## Downloads and usage
To download, clone the repository or use the links below for zip archives. Ligatures are supported and are the same for the original Material Symbols (e.g. **person**, **more_horiz**) but for the extra icons, the names are prefixed with an underscore (e.g. **_folder_home** for the folder_home icon). This is so that if the original font is updated with an icon of the same name, there will not be a collision. Unicode codepoints can be used instead of ligatures, and they are fixed so when the original font gets updated or new extended icons are added, they will remain the same (codepoints can be viewed in the icon table below or in [ligature-codepoints.json](https://github.com/ottowolfenden/material-symbols-extended/blob/main/ligature-codepoints.json)). The [ligature-codepoints.json](https://github.com/ottowolfenden/material-symbols-extended/blob/main/ligature-codepoints.json) file contains all the ligatures (including icons from the original fonts) mapped to unicode codepoints, sorted by codepoint, and duplicates are normal because some ligatures are aliases (e.g. **unpin** and **keep_off** are both U+E017). This file can be used to allow using the 'ligatures' in contexts where only codepoints are supported. See [Using on the web](#using-on-the-web) for how to extract only the icons you need and compress to the woff2 format, and [Using in Qt QML](#using-in-qt-qml) for a QML component to make using the icons easier.

[Download TTF icon fonts (zip)](https://github.com/ottowolfenden/material-symbols-extended/raw/main/ttf-material-symbols-extended.zip)

[Download SVG icons (zip)](https://github.com/ottowolfenden/material-symbols-extended/raw/main/svg-material-symbols-extended.zip)

## Icons
Below are the icons which have been added so far (original Material Symbols are also included in the font and can be browsed at [Google Fonts](https://fonts.google.com/icons)). The tables below display the non-fill and fill variants at optical sizes of 24px and 48px (actually displayed at 50px and 70px respectively). Some icons do not have a fill variant but are still present in the fill variant fonts (consistent with original fonts). The icon table headings can be clicked to expand/collapse them.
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
- more paste icons (in addition to existing **content_paste** and **markdown_paste**)
    - **_paste_image** (small image)
    - **_paste_text** (small A or ABC)
    - **_paste_values** (small 123)
    - **_paste_link** (small link icon)
    - **_paste_table** (small 2x2 grid)
    - **_paste_code** (small angle brackets)
    - **_paste_file** (small draft icon from **_folder_documents**)
    - **_paste_special** (star)
- icons from [Material Design Symbols Extended (Community)](https://www.figma.com/design/arVWIcdlNNZDKlyfg2AT9O/Material-Design-Symbols-Extended--Community-?node-id=2838-310) (redrawn and adding a 48px variant)
    - **_nothing** (called **display_dim** in extended library)
    - **_circle_play** (called **debug** in extended library)
    - **_sync_queue** (called **sync_queue** in extended library)
    - **_plus_minus** (called **plus_minus** in extended library)
    - **_bug_check** (called **bug_check** in pictogrammers mdi)
    - **_bug_pause** (called **bug_pause** in pictogrammers mdi)
    - **_bug_play** (called **bug_play** in pictogrammers mdi)
    - **_bug_stop** (called **bug_stop** in pictogrammers mdi)
    - **_list_status** (called **list_status** in pictogrammers mdi)
    - **_remote_desktop** (called **remote_desktop** in pictogrammers mdi, could also add one without monitor and just chevrons)
    - **_sort_by_date_asc** (called **sort_calendar_ascending** in pictogrammers mdi)
    - **_sort_by_date_desc** (called **sort_calendar_descending** in pictogrammers mdi)
    - **_sort_by_time_asc** (called **sort_clock_ascending** in pictogrammers mdi)
    - **_sort_by_time_desc** (called **sort_clock_descending** in pictogrammers mdi)
    - **_sort_by_num_asc** (called **sort_numeric_ascending** in pictogrammers mdi)
    - **_sort_by_num_desc** (called **sort_numeric_descending** in pictogrammers mdi)
    - **_mouse_left_click** (from pictogrammers mdi)
    - **_mouse_right_click** (from pictogrammers mdi)
    - **_usb_drive** (from pictogrammers mdi)
- programming related logos
    - **_code_svelte**
    - **_code_vite**
    - **_code_dart**
    - **_code_fsharp**
    - **_code_zig**
    - **_code_terraform**
    - **_code_ocaml**
    - **_code_perl**
    - **_code_kubernetes**
- **_parentheses** (to go with **data_object** (braces) and **data_array** (square brackets))
- **_parentheses_box** (to go with **_json**)
- **_array_box** (to go with **_json** and **_parentheses_box**)
- **_linux** (penguin)
- **_ethernet** (cross-section of ethernet connector)
- **_folder_unzip** (folder_zip with arrow up)
- common microsoft office formats
    - **_file_ms_word** (**draft** with W)
    - **_file_ms_excel** (landscape **draft** with X)
    - **_file_ms_powerpoint** (landscape **draft** with P)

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

## Sources and credit

The following are the sources of the icons in this project.
- Some of the icons are drawn completely from scratch (e.g. **_vector**, **_spreadsheet**, **_atom**, **_code_html**) and don't use any assets or ideas from other projects.
- Some are redrawn icons from the extended library in [Material Design Symbols Extended (Community)](https://www.figma.com/design/arVWIcdlNNZDKlyfg2AT9O/Material-Design-Symbols-Extended--Community-?node-id=2838-310) on Figma (e.g. **_gradient_horiz**, **_menu_open_rtl**).
- Some combine parts of icons from the official fonts (e.g. **_file_diff** uses the outline from the **contact_page** icon, **_file_font** uses the A from the **_slab_serif** icon, and **_folder_movies** uses the **folder** icon and **settings_cinematic_blur** icon). Some of the icons are only minor alterations to the original icons, e.g. **_lesson** and **_flip_vert**.
- Some are icons found in Google products but not released in the official font (e.g. **_incognito**, **_zip**, **_slides_box**, **_material_design**).
- Some are icons that are intended to identify programming languages and other projects (e.g. **_code_hs**, **_code_cmake**, **_code_ts**) and use ideas from their respective logos (see [NOTICE](https://github.com/ottowolfenden/material-symbols-extended/blob/main/NOTICE) repeated below).

## Notice

INSERT NOTICE
