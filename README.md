# Material Symbols Extended

An extended version of Material Symbols Outlined icon fonts containing extra icons missing from the original fonts. The fonts have an optical size variations of 24px and 48px, each with a filled and non-filled variant (some icons only have a non-fill variant and are duplicated in the fill font).

This project uses the [FontTools](https://github.com/fonttools/fonttools) and [FontForge](https://github.com/fontforge/fontforge) Python libraries to combine the original Material Symbols fonts with SVGs produced in Figma.

## Downloads and usage
To download, clone the repository or use the links below for zip archives. Ligatures are supported and are the same for the original Material Symbols (e.g. **person**, **more_horiz**) but for the extra icons, the names are prefixed with an underscore (e.g. **_folder_home** for the folder_home icon). This is so that if the original font is updated with an icon of the same name, there will not be a collision. Unicode codepoints can be used instead of ligatures, and they are fixed so when the original font gets updated or new extended icons are added, they will remain the same (codepoints can be viewed in the icon table below or in [ligature-codepoints.json](https://github.com/ottowolfenden/material-symbols-extended/blob/main/ligature-codepoints.json)). The [ligature-codepoints.json](https://github.com/ottowolfenden/material-symbols-extended/blob/main/ligature-codepoints.json) file contains all the ligatures (including icons from the original fonts) mapped to unicode codepoints, sorted by codepoint, and duplicates are normal because some ligatures are aliases (e.g. **unpin** and **keep_off** are both U+E017). This file can be used to allow using the 'ligatures' in contexts where only codepoints are supported. See [Using on the web](#using-on-the-web) for how to extract only the icons you need and compress to the woff2 format, and [Using in Qt QML](#using-in-qt-qml) for a QML component to make using the icons easier.

[Download TTF icon fonts (zip)](https://github.com/ottowolfenden/material-symbols-extended/raw/main/ttf-material-symbols-extended.zip)

[Download SVG icons (zip)](https://github.com/ottowolfenden/material-symbols-extended/raw/main/svg-material-symbols-extended.zip)

## Icons
Below are the icons which have been added so far (original Material Symbols are also included in the font and can be browsed at [Google Fonts](https://fonts.google.com/icons)). The tables below display the non-fill and fill variants at optical sizes of 24px and 48px (actually displayed at 50px and 70px respectively). Some icons do not have a fill variant but are still present in the fill variant fonts (consistent with original fonts). The icon table headings can be clicked to expand/collapse them, and clicking on an icon opens its folder with SVGs for all variants.
<details open>
    <summary><h3>&nbsp;24px Icons</h3>&nbsp;&nbsp;&nbsp;(click to expand/collapse)</summary>
    <div align="center">
        <table id="icons-24">
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/globbing"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/globbing/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/globbing/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/globbing/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/globbing"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/globbing/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/globbing/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/globbing/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_globbing</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD0</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/book_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/book_code/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/book_code/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/book_code/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/book_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/book_code/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/book_code/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/book_code/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_book_code</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFFD</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/spreadsheet"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/spreadsheet/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/spreadsheet/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/spreadsheet/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/spreadsheet"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/spreadsheet/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/spreadsheet/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/spreadsheet/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_spreadsheet</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE3</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/view_tree"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/view_tree/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/view_tree/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/view_tree/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/view_tree"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/view_tree/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/view_tree/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/view_tree/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_view_tree</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFDA</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/incognito"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/incognito/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/incognito/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/incognito/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/incognito"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/incognito/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/incognito/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/incognito/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_incognito</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF66</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/incognito_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/incognito_off/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/incognito_off/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/incognito_off/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/incognito_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/incognito_off/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/incognito_off/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/incognito_off/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_incognito_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF65</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/rename"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/rename/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/rename/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/rename/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/rename"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/rename/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/rename/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/rename/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_rename</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFBD</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/keyboard_record"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/keyboard_record/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/keyboard_record/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/keyboard_record/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/keyboard_record"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/keyboard_record/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/keyboard_record/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/keyboard_record/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_keyboard_record</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFBC</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/window_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/window_code/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/window_code/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/window_code/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/window_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/window_code/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/window_code/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/window_code/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_window_code</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE0</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/hard_disk_full"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/hard_disk_full/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/hard_disk_full/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/hard_disk_full/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/hard_disk_full"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/hard_disk_full/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/hard_disk_full/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/hard_disk_full/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_hard_disk_full</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFEB</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/presentation"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/presentation/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/presentation/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/presentation/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/presentation"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/presentation/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/presentation/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/presentation/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_presentation</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE4</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_parent_folder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_parent_folder/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_parent_folder/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/to_parent_folder/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_parent_folder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_parent_folder/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_parent_folder/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/to_parent_folder/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_to_parent_folder</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB2</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_subfolder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_subfolder/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_subfolder/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/to_subfolder/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_subfolder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_subfolder/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_subfolder/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/to_subfolder/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_to_subfolder</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB0</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_subfolder_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_subfolder_alt/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_subfolder_alt/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/to_subfolder_alt/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_subfolder_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_subfolder_alt/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_subfolder_alt/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/to_subfolder_alt/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_to_subfolder_alt</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFAF</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_parent_folder_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_parent_folder_alt/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_parent_folder_alt/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/to_parent_folder_alt/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_parent_folder_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_parent_folder_alt/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_parent_folder_alt/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/to_parent_folder_alt/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_to_parent_folder_alt</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB1</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_next"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_next/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_next/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/sibling_folder_next/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_next"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_next/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_next/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/sibling_folder_next/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_sibling_folder_next</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF80</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_previous"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_previous/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_previous/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/sibling_folder_previous/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_previous"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_previous/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_previous/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/sibling_folder_previous/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_sibling_folder_previous</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF7F</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_next_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_next_alt/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_next_alt/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/sibling_folder_next_alt/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_next_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_next_alt/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_next_alt/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/sibling_folder_next_alt/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_sibling_folder_next_alt</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF79</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_previous_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_previous_alt/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_previous_alt/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/sibling_folder_previous_alt/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_previous_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_previous_alt/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_previous_alt/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/sibling_folder_previous_alt/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_sibling_folder_previous_alt</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF78</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/open_in_terminal"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/open_in_terminal/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/open_in_terminal/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/open_in_terminal/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/open_in_terminal"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/open_in_terminal/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/open_in_terminal/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/open_in_terminal/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_open_in_terminal</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE5</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/terminal_search"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/terminal_search/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/terminal_search/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/terminal_search/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/terminal_search"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/terminal_search/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/terminal_search/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/terminal_search/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_terminal_search</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFBB</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/terminal_history"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/terminal_history/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/terminal_history/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/terminal_history/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/terminal_history"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/terminal_history/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/terminal_history/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/terminal_history/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_terminal_history</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE2</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/terminal_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/terminal_lock/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/terminal_lock/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/terminal_lock/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/terminal_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/terminal_lock/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/terminal_lock/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/terminal_lock/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_terminal_lock</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC0</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_shellscript"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_shellscript/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_shellscript/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_shellscript/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_shellscript"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_shellscript/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_shellscript/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_shellscript/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_shellscript</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF6</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_branch/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_branch/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_branch</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD9</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_off/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_off/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_branch_off/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_off/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_off/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_branch_off/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_branch_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD2</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_changes"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_changes/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_changes/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_branch_changes/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_changes"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_changes/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_changes/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_branch_changes/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_branch_changes</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD8</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_conflicts"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_conflicts/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_conflicts/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_branch_conflicts/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_conflicts"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_conflicts/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_conflicts/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_branch_conflicts/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_branch_conflicts</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD7</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_staged"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_staged/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_staged/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_branch_staged/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_staged"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_staged/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_staged/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_branch_staged/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_branch_staged</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD6</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/frame_git"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/frame_git/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/frame_git/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/frame_git/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/frame_git"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/frame_git/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/frame_git/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/frame_git/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_frame_git</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB6</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/frame_git_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/frame_git_off/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/frame_git_off/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/frame_git_off/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/frame_git_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/frame_git_off/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/frame_git_off/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/frame_git_off/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_frame_git_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB5</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_box/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_box/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_box/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_box/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_box/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_box/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_box</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF8C</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_box_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_box_off/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_box_off/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_box_off/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_box_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_box_off/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_box_off/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_box_off/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_box_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF6E</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/language_history"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/language_history/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/language_history/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/language_history/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/language_history"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/language_history/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/language_history/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/language_history/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_language_history</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE7</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/language_search"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/language_search/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/language_search/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/language_search/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/language_search"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/language_search/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/language_search/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/language_search/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_language_search</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE6</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/move_file"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/move_file/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/move_file/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/move_file/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/move_file"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/move_file/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/move_file/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/move_file/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_move_file</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB8</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/move_folder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/move_folder/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/move_folder/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/move_folder/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/move_folder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/move_folder/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/move_folder/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/move_folder/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_move_folder</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB7</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_dashed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_dashed/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_dashed/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_dashed/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_dashed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_dashed/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_dashed/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_dashed/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_dashed</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF9</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_dashed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_dashed/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_dashed/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_dashed/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_dashed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_dashed/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_dashed/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_dashed/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_dashed</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF5</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_diff"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_diff/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_diff/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_diff/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_diff"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_diff/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_diff/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_diff/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_diff</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFDB</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/run_debug"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/run_debug/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/run_debug/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/run_debug/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/run_debug"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/run_debug/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/run_debug/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/run_debug/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_run_debug</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFBF</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/fuzzy_search"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/fuzzy_search/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/fuzzy_search/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/fuzzy_search/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/fuzzy_search"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/fuzzy_search/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/fuzzy_search/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/fuzzy_search/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_fuzzy_search</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD1</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vector"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vector/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vector/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/vector/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vector"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vector/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vector/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/vector/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_vector</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFBE</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vector_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vector_box/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vector_box/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/vector_box/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vector_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vector_box/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vector_box/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/vector_box/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_vector_box</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB9</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/atom"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/atom/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/atom/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/atom/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/atom"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/atom/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/atom/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/atom/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_atom</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF89</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/json"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/json/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/json/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/json/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/json"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/json/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/json/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/json/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_json</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE8</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/object_package"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/object_package/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/object_package/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/object_package/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/object_package"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/object_package/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/object_package/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/object_package/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_object_package</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF83</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_3d"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_3d/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_3d/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_3d/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_3d"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_3d/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_3d/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_3d/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_3d</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFFC</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_code/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_code/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_code/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_code/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_code/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_code/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_code</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFFB</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_cursor"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_cursor/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_cursor/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_cursor/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_cursor"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_cursor/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_cursor/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_cursor/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_cursor</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFFA</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_font"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_font/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_font/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_font/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_font"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_font/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_font/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_font/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_font</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF8</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_settings"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_settings/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_settings/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_settings/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_settings"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_settings/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_settings/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/file_settings/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_settings</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF7</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/c_plus_plus"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/c_plus_plus/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/c_plus_plus/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/c_plus_plus/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/c_plus_plus"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/c_plus_plus/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/c_plus_plus/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/c_plus_plus/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_c_plus_plus</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA9</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/yaml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/yaml/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/yaml/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/yaml/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/yaml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/yaml/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/yaml/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/yaml/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_yaml</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF92</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/bin_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/bin_box/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/bin_box/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/bin_box/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/bin_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/bin_box/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/bin_box/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/bin_box/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_bin_box</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFBA</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/js_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/js_box/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/js_box/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/js_box/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/js_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/js_box/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/js_box/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/js_box/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_js_box</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE9</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/hexadecimal"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/hexadecimal/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/hexadecimal/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/hexadecimal/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/hexadecimal"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/hexadecimal/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/hexadecimal/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/hexadecimal/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_hexadecimal</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFEA</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/toml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/toml/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/toml/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/toml/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/toml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/toml/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/toml/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/toml/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_toml</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF96</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/symlink"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/symlink/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/symlink/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/symlink/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/symlink"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/symlink/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/symlink/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/symlink/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_symlink</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD5</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/symlink_file"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/symlink_file/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/symlink_file/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/symlink_file/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/symlink_file"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/symlink_file/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/symlink_file/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/symlink_file/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_symlink_file</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD4</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/symlink_folder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/symlink_folder/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/symlink_folder/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/symlink_folder/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/symlink_folder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/symlink_folder/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/symlink_folder/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/symlink_folder/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_symlink_folder</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD3</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/hard_link_file"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/hard_link_file/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/hard_link_file/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/hard_link_file/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/hard_link_file"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/hard_link_file/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/hard_link_file/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/hard_link_file/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_hard_link_file</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB4</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_desktop"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_desktop/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_desktop/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_desktop/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_desktop"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_desktop/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_desktop/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_desktop/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_desktop</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF4</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_documents"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_documents/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_documents/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_documents/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_documents"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_documents/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_documents/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_documents/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_documents</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF3</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_downloads"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_downloads/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_downloads/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_downloads/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_downloads"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_downloads/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_downloads/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_downloads/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_downloads</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF2</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_git"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_git/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_git/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_git/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_git"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_git/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_git/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_git/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_git</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF1</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_home"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_home/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_home/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_home/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_home"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_home/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_home/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_home/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_home</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF0</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_lock/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_lock/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_lock/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_lock/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_lock/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_lock/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_lock</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFEF</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_music"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_music/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_music/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_music/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_music"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_music/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_music/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_music/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_music</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFEE</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_pictures"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_pictures/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_pictures/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_pictures/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_pictures"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_pictures/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_pictures/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_pictures/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_pictures</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFED</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_videos"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_videos/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_videos/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_videos/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_videos"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_videos/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_videos/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_videos/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_videos</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFEC</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_movies"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_movies/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_movies/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_movies/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_movies"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_movies/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_movies/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/folder_movies/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_movies</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF81</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_posix_abs_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_posix_abs_copy/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_posix_abs_copy/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/path_posix_abs_copy/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_posix_abs_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_posix_abs_copy/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_posix_abs_copy/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/path_posix_abs_copy/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_path_posix_abs_copy</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFDF</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_posix_rel_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_posix_rel_copy/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_posix_rel_copy/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/path_posix_rel_copy/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_posix_rel_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_posix_rel_copy/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_posix_rel_copy/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/path_posix_rel_copy/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_path_posix_rel_copy</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFDE</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_posix_home_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_posix_home_copy/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_posix_home_copy/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/path_posix_home_copy/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_posix_home_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_posix_home_copy/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_posix_home_copy/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/path_posix_home_copy/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_path_posix_home_copy</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB3</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_win_abs_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_win_abs_copy/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_win_abs_copy/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/path_win_abs_copy/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_win_abs_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_win_abs_copy/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_win_abs_copy/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/path_win_abs_copy/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_path_win_abs_copy</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFDD</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_win_rel_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_win_rel_copy/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_win_rel_copy/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/path_win_rel_copy/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_win_rel_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_win_rel_copy/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_win_rel_copy/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/path_win_rel_copy/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_path_win_rel_copy</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFDC</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/tex"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/tex/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/tex/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/tex/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/tex"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/tex/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/tex/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/tex/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_tex</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE1</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/zip"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/zip/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/zip/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/zip/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/zip"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/zip/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/zip/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/zip/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_zip</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF68</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/pdf_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/pdf_box/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/pdf_box/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/pdf_box/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/pdf_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/pdf_box/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/pdf_box/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/pdf_box/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_pdf_box</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF67</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/protobuf"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/protobuf/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/protobuf/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/protobuf/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/protobuf"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/protobuf/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/protobuf/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/protobuf/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_protobuf</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF86</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_js"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_js/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_js/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_js/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_js"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_js/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_js/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_js/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_js</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFAE</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_js_map"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_js_map/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_js_map/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_js_map/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_js_map"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_js_map/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_js_map/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_js_map/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_js_map</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF8D</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_ts"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_ts/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_ts/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_ts/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_ts"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_ts/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_ts/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_ts/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_ts</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFAD</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_ts_config"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_ts_config/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_ts_config/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_ts_config/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_ts_config"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_ts_config/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_ts_config/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_ts_config/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_ts_config</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF7E</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_css"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_css/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_css/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_css/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_css"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_css/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_css/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_css/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_css</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFAC</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_html"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_html/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_html/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_html/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_html"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_html/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_html/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_html/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_html</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF8E</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_c"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_c/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_c/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_c/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_c"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_c/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_c/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_c/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_c</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFAB</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_cpp"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_cpp/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_cpp/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_cpp/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_cpp"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_cpp/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_cpp/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_cpp/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_cpp</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFAA</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_csharp"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_csharp/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_csharp/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_csharp/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_csharp"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_csharp/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_csharp/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_csharp/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_csharp</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA8</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_vb"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_vb/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_vb/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_vb/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_vb"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_vb/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_vb/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_vb/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_vb</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA7</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_lua"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_lua/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_lua/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_lua/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_lua"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_lua/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_lua/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_lua/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_lua</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA6</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_hs"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_hs/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_hs/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_hs/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_hs"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_hs/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_hs/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_hs/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_hs</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF98</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_qml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_qml/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_qml/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_qml/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_qml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_qml/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_qml/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_qml/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_qml</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF97</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_kotlin"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_kotlin/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_kotlin/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_kotlin/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_kotlin"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_kotlin/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_kotlin/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_kotlin/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_kotlin</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF95</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_go"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_go/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_go/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_go/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_go"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_go/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_go/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_go/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_go</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF94</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_php"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_php/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_php/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_php/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_php"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_php/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_php/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_php/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_php</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF93</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_xaml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_xaml/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_xaml/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_xaml/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_xaml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_xaml/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_xaml/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_xaml/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_xaml</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF91</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_java"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_java/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_java/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_java/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_java"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_java/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_java/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_java/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_java</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF90</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_java_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_java_box/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_java_box/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_java_box/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_java_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_java_box/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_java_box/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_java_box/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_java_box</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF8F</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_rust"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_rust/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_rust/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_rust/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_rust"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_rust/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_rust/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_rust/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_rust</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF8B</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_rust_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_rust_lock/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_rust_lock/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_rust_lock/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_rust_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_rust_lock/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_rust_lock/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_rust_lock/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_rust_lock</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF74</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_python"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_python/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_python/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_python/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_python"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_python/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_python/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_python/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_python</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF8A</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_asm"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_asm/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_asm/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_asm/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_asm"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_asm/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_asm/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_asm/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_asm</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF88</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_r"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_r/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_r/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_r/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_r"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_r/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_r/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_r/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_r</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF87</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_npm"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_npm/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_npm/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_npm/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_npm"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_npm/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_npm/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_npm/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_npm</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF85</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_npm_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_npm_off/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_npm_off/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_npm_off/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_npm_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_npm_off/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_npm_off/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_npm_off/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_npm_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF6F</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_npm_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_npm_lock/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_npm_lock/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_npm_lock/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_npm_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_npm_lock/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_npm_lock/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_npm_lock/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_npm_lock</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF84</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_cmake"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_cmake/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_cmake/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_cmake/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_cmake"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_cmake/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_cmake/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_cmake/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_cmake</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF82</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_ahk"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_ahk/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_ahk/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_ahk/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_ahk"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_ahk/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_ahk/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_ahk/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_ahk</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF7D</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_webpack"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_webpack/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_webpack/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_webpack/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_webpack"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_webpack/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_webpack/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_webpack/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_webpack</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF7C</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_docker"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_docker/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_docker/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_docker/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_docker"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_docker/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_docker/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_docker/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_docker</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF7B</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_docker_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_docker_off/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_docker_off/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_docker_off/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_docker_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_docker_off/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_docker_off/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_docker_off/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_docker_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF71</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_scala"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_scala/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_scala/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_scala/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_scala"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_scala/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_scala/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_scala/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_scala</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF7A</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_graphql"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_graphql/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_graphql/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_graphql/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_graphql"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_graphql/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_graphql/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_graphql/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_graphql</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF77</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_eslint"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_eslint/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_eslint/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_eslint/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_eslint"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_eslint/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_eslint/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_eslint/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_eslint</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF76</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_eslint_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_eslint_off/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_eslint_off/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_eslint_off/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_eslint_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_eslint_off/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_eslint_off/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_eslint_off/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_eslint_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF70</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_angular"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_angular/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_angular/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_angular/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_angular"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_angular/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_angular/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_angular/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_angular</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF75</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_bun"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_bun/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_bun/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_bun/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_bun"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_bun/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_bun/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_bun/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_bun</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF73</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_bun_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_bun_lock/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_bun_lock/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_bun_lock/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_bun_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_bun_lock/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_bun_lock/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_bun_lock/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_bun_lock</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF72</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_nix"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_nix/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_nix/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_nix/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_nix"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_nix/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_nix/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_nix/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_nix</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF6D</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_nix_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_nix_lock/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_nix_lock/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_nix_lock/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_nix_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_nix_lock/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_nix_lock/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_nix_lock/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_nix_lock</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF6C</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_groovy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_groovy/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_groovy/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_groovy/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_groovy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_groovy/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_groovy/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/code_groovy/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_groovy</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF6B</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vs_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vs_code/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vs_code/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/vs_code/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vs_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vs_code/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vs_code/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/vs_code/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_vs_code</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF6A</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vs_code_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vs_code_off/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vs_code_off/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/vs_code_off/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vs_code_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vs_code_off/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vs_code_off/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/vs_code_off/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_vs_code_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF69</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_zero"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_zero/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_zero/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_zero/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_zero"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_zero/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_zero/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_zero/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_zero</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC1</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_byte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_byte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_byte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_byte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_byte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_byte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_byte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_byte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_byte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFCF</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_kilobyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_kilobyte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_kilobyte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_kilobyte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_kilobyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_kilobyte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_kilobyte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_kilobyte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_kilobyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC8</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_megabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_megabyte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_megabyte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_megabyte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_megabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_megabyte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_megabyte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_megabyte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_megabyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC6</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_gigabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_gigabyte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_gigabyte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_gigabyte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_gigabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_gigabyte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_gigabyte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_gigabyte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_gigabyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFCA</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_terabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_terabyte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_terabyte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_terabyte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_terabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_terabyte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_terabyte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_terabyte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_terabyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC2</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_petabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_petabyte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_petabyte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_petabyte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_petabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_petabyte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_petabyte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_petabyte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_petabyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC4</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_exabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_exabyte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_exabyte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_exabyte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_exabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_exabyte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_exabyte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_exabyte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_exabyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFCD</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_byte_iec"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_byte_iec/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_byte_iec/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_byte_iec/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_byte_iec"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_byte_iec/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_byte_iec/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_byte_iec/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_byte_iec</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFCE</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_kibibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_kibibyte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_kibibyte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_kibibyte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_kibibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_kibibyte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_kibibyte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_kibibyte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_kibibyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC9</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_mebibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_mebibyte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_mebibyte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_mebibyte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_mebibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_mebibyte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_mebibyte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_mebibyte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_mebibyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC7</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_gibibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_gibibyte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_gibibyte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_gibibyte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_gibibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_gibibyte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_gibibyte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_gibibyte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_gibibyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFCB</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_tebibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_tebibyte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_tebibyte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_tebibyte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_tebibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_tebibyte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_tebibyte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_tebibyte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_tebibyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC3</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_pebibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_pebibyte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_pebibyte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_pebibyte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_pebibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_pebibyte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_pebibyte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_pebibyte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_pebibyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC5</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_exbibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_exbibyte/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_exbibyte/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_exbibyte/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_exbibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_exbibyte/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_exbibyte/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/size_data_exbibyte/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_exbibyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFCC</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_untracked"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_untracked/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_untracked/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_untracked/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_untracked"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_untracked/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_untracked/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_untracked/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_unstaged_untracked</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF99</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_added"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_added/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_added/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_added/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_added"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_added/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_added/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_added/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_unstaged_added</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF9F</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_copied"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_copied/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_copied/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_copied/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_copied"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_copied/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_copied/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_copied/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_unstaged_copied</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF9E</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_deleted"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_deleted/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_deleted/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_deleted/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_deleted"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_deleted/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_deleted/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_deleted/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_unstaged_deleted</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF9D</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_modified"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_modified/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_modified/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_modified/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_modified"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_modified/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_modified/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_modified/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_unstaged_modified</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF9C</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_renamed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_renamed/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_renamed/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_renamed/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_renamed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_renamed/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_renamed/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_renamed/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_unstaged_renamed</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF9B</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_typechanged"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_typechanged/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_typechanged/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_typechanged/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_typechanged"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_typechanged/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_typechanged/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_unstaged_typechanged/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_unstaged_typechanged</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF9A</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_added"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_added/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_added/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_staged_added/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_added"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_added/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_added/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_staged_added/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_staged_added</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA5</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_copied"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_copied/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_copied/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_staged_copied/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_copied"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_copied/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_copied/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_staged_copied/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_staged_copied</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA4</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_deleted"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_deleted/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_deleted/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_staged_deleted/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_deleted"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_deleted/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_deleted/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_staged_deleted/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_staged_deleted</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA3</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_modified"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_modified/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_modified/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_staged_modified/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_modified"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_modified/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_modified/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_staged_modified/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_staged_modified</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA2</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_renamed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_renamed/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_renamed/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_staged_renamed/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_renamed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_renamed/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_renamed/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_staged_renamed/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_staged_renamed</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA1</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_typechanged"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_typechanged/black-0-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_typechanged/white-0-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_staged_typechanged/black-0-24.svg"" width="50px" height="50px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_typechanged"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_typechanged/black-1-24.svg" width="50px" height="50px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_typechanged/white-1-24.svg" width="50px" height="50px"></source
                            ><img src="readme/svgs/git_staged_typechanged/black-1-24.svg" width="50px" height="50px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_staged_typechanged</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA0</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
        </table>
    <table><tr><td>Browse the 2000+ original icons included in the fonts at <a href="https://fonts.google.com/icons">Google Fonts</a></td></tr></table>
    </div>
</details>

<details>
    <summary><h3>&nbsp;48px Icons</h3>&nbsp;&nbsp;&nbsp;(click to expand/collapse)</summary>
    <div align="center">
        <table id="icons-48">
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/globbing"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/globbing/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/globbing/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/globbing/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/globbing"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/globbing/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/globbing/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/globbing/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_globbing</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD0</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/book_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/book_code/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/book_code/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/book_code/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/book_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/book_code/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/book_code/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/book_code/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_book_code</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFFD</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/spreadsheet"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/spreadsheet/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/spreadsheet/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/spreadsheet/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/spreadsheet"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/spreadsheet/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/spreadsheet/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/spreadsheet/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_spreadsheet</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE3</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/view_tree"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/view_tree/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/view_tree/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/view_tree/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/view_tree"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/view_tree/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/view_tree/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/view_tree/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_view_tree</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFDA</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/incognito"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/incognito/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/incognito/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/incognito/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/incognito"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/incognito/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/incognito/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/incognito/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_incognito</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF66</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/incognito_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/incognito_off/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/incognito_off/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/incognito_off/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/incognito_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/incognito_off/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/incognito_off/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/incognito_off/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_incognito_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF65</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/rename"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/rename/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/rename/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/rename/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/rename"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/rename/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/rename/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/rename/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_rename</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFBD</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/keyboard_record"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/keyboard_record/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/keyboard_record/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/keyboard_record/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/keyboard_record"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/keyboard_record/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/keyboard_record/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/keyboard_record/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_keyboard_record</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFBC</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/window_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/window_code/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/window_code/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/window_code/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/window_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/window_code/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/window_code/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/window_code/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_window_code</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE0</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/hard_disk_full"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/hard_disk_full/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/hard_disk_full/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/hard_disk_full/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/hard_disk_full"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/hard_disk_full/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/hard_disk_full/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/hard_disk_full/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_hard_disk_full</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFEB</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/presentation"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/presentation/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/presentation/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/presentation/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/presentation"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/presentation/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/presentation/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/presentation/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_presentation</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE4</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_parent_folder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_parent_folder/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_parent_folder/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/to_parent_folder/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_parent_folder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_parent_folder/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_parent_folder/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/to_parent_folder/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_to_parent_folder</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB2</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_subfolder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_subfolder/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_subfolder/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/to_subfolder/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_subfolder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_subfolder/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_subfolder/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/to_subfolder/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_to_subfolder</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB0</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_subfolder_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_subfolder_alt/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_subfolder_alt/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/to_subfolder_alt/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_subfolder_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_subfolder_alt/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_subfolder_alt/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/to_subfolder_alt/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_to_subfolder_alt</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFAF</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_parent_folder_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_parent_folder_alt/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_parent_folder_alt/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/to_parent_folder_alt/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/to_parent_folder_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/to_parent_folder_alt/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/to_parent_folder_alt/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/to_parent_folder_alt/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_to_parent_folder_alt</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB1</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_next"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_next/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_next/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/sibling_folder_next/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_next"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_next/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_next/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/sibling_folder_next/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_sibling_folder_next</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF80</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_previous"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_previous/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_previous/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/sibling_folder_previous/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_previous"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_previous/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_previous/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/sibling_folder_previous/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_sibling_folder_previous</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF7F</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_next_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_next_alt/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_next_alt/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/sibling_folder_next_alt/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_next_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_next_alt/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_next_alt/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/sibling_folder_next_alt/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_sibling_folder_next_alt</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF79</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_previous_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_previous_alt/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_previous_alt/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/sibling_folder_previous_alt/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/sibling_folder_previous_alt"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/sibling_folder_previous_alt/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/sibling_folder_previous_alt/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/sibling_folder_previous_alt/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_sibling_folder_previous_alt</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF78</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/open_in_terminal"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/open_in_terminal/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/open_in_terminal/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/open_in_terminal/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/open_in_terminal"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/open_in_terminal/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/open_in_terminal/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/open_in_terminal/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_open_in_terminal</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE5</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/terminal_search"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/terminal_search/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/terminal_search/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/terminal_search/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/terminal_search"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/terminal_search/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/terminal_search/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/terminal_search/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_terminal_search</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFBB</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/terminal_history"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/terminal_history/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/terminal_history/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/terminal_history/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/terminal_history"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/terminal_history/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/terminal_history/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/terminal_history/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_terminal_history</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE2</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/terminal_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/terminal_lock/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/terminal_lock/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/terminal_lock/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/terminal_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/terminal_lock/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/terminal_lock/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/terminal_lock/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_terminal_lock</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC0</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_shellscript"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_shellscript/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_shellscript/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_shellscript/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_shellscript"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_shellscript/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_shellscript/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_shellscript/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_shellscript</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF6</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_branch/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_branch/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_branch</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD9</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_off/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_off/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_branch_off/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_off/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_off/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_branch_off/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_branch_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD2</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_changes"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_changes/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_changes/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_branch_changes/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_changes"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_changes/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_changes/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_branch_changes/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_branch_changes</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD8</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_conflicts"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_conflicts/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_conflicts/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_branch_conflicts/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_conflicts"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_conflicts/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_conflicts/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_branch_conflicts/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_branch_conflicts</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD7</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_staged"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_staged/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_staged/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_branch_staged/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_branch_staged"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_branch_staged/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_branch_staged/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_branch_staged/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_branch_staged</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD6</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/frame_git"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/frame_git/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/frame_git/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/frame_git/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/frame_git"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/frame_git/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/frame_git/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/frame_git/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_frame_git</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB6</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/frame_git_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/frame_git_off/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/frame_git_off/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/frame_git_off/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/frame_git_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/frame_git_off/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/frame_git_off/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/frame_git_off/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_frame_git_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB5</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_box/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_box/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_box/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_box/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_box/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_box/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_box</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF8C</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_box_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_box_off/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_box_off/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_box_off/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_box_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_box_off/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_box_off/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_box_off/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_box_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF6E</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/language_history"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/language_history/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/language_history/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/language_history/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/language_history"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/language_history/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/language_history/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/language_history/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_language_history</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE7</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/language_search"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/language_search/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/language_search/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/language_search/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/language_search"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/language_search/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/language_search/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/language_search/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_language_search</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE6</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/move_file"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/move_file/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/move_file/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/move_file/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/move_file"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/move_file/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/move_file/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/move_file/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_move_file</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB8</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/move_folder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/move_folder/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/move_folder/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/move_folder/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/move_folder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/move_folder/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/move_folder/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/move_folder/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_move_folder</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB7</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_dashed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_dashed/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_dashed/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_dashed/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_dashed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_dashed/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_dashed/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_dashed/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_dashed</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF9</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_dashed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_dashed/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_dashed/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_dashed/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_dashed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_dashed/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_dashed/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_dashed/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_dashed</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF5</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_diff"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_diff/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_diff/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_diff/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_diff"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_diff/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_diff/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_diff/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_diff</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFDB</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/run_debug"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/run_debug/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/run_debug/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/run_debug/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/run_debug"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/run_debug/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/run_debug/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/run_debug/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_run_debug</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFBF</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/fuzzy_search"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/fuzzy_search/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/fuzzy_search/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/fuzzy_search/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/fuzzy_search"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/fuzzy_search/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/fuzzy_search/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/fuzzy_search/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_fuzzy_search</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD1</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vector"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vector/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vector/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/vector/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vector"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vector/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vector/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/vector/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_vector</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFBE</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vector_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vector_box/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vector_box/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/vector_box/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vector_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vector_box/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vector_box/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/vector_box/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_vector_box</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB9</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/atom"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/atom/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/atom/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/atom/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/atom"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/atom/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/atom/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/atom/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_atom</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF89</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/json"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/json/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/json/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/json/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/json"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/json/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/json/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/json/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_json</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE8</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/object_package"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/object_package/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/object_package/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/object_package/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/object_package"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/object_package/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/object_package/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/object_package/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_object_package</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF83</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_3d"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_3d/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_3d/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_3d/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_3d"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_3d/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_3d/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_3d/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_3d</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFFC</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_code/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_code/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_code/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_code/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_code/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_code/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_code</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFFB</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_cursor"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_cursor/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_cursor/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_cursor/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_cursor"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_cursor/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_cursor/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_cursor/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_cursor</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFFA</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_font"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_font/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_font/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_font/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_font"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_font/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_font/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_font/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_font</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF8</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_settings"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_settings/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_settings/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_settings/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/file_settings"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/file_settings/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/file_settings/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/file_settings/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_file_settings</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF7</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/c_plus_plus"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/c_plus_plus/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/c_plus_plus/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/c_plus_plus/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/c_plus_plus"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/c_plus_plus/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/c_plus_plus/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/c_plus_plus/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_c_plus_plus</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA9</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/yaml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/yaml/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/yaml/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/yaml/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/yaml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/yaml/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/yaml/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/yaml/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_yaml</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF92</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/bin_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/bin_box/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/bin_box/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/bin_box/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/bin_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/bin_box/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/bin_box/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/bin_box/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_bin_box</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFBA</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/js_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/js_box/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/js_box/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/js_box/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/js_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/js_box/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/js_box/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/js_box/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_js_box</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE9</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/hexadecimal"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/hexadecimal/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/hexadecimal/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/hexadecimal/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/hexadecimal"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/hexadecimal/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/hexadecimal/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/hexadecimal/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_hexadecimal</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFEA</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/toml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/toml/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/toml/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/toml/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/toml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/toml/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/toml/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/toml/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_toml</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF96</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/symlink"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/symlink/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/symlink/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/symlink/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/symlink"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/symlink/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/symlink/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/symlink/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_symlink</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD5</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/symlink_file"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/symlink_file/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/symlink_file/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/symlink_file/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/symlink_file"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/symlink_file/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/symlink_file/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/symlink_file/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_symlink_file</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD4</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/symlink_folder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/symlink_folder/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/symlink_folder/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/symlink_folder/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/symlink_folder"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/symlink_folder/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/symlink_folder/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/symlink_folder/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_symlink_folder</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFD3</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/hard_link_file"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/hard_link_file/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/hard_link_file/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/hard_link_file/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/hard_link_file"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/hard_link_file/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/hard_link_file/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/hard_link_file/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_hard_link_file</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB4</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_desktop"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_desktop/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_desktop/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_desktop/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_desktop"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_desktop/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_desktop/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_desktop/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_desktop</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF4</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_documents"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_documents/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_documents/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_documents/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_documents"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_documents/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_documents/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_documents/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_documents</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF3</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_downloads"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_downloads/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_downloads/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_downloads/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_downloads"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_downloads/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_downloads/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_downloads/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_downloads</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF2</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_git"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_git/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_git/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_git/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_git"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_git/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_git/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_git/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_git</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF1</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_home"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_home/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_home/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_home/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_home"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_home/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_home/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_home/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_home</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFF0</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_lock/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_lock/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_lock/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_lock/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_lock/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_lock/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_lock</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFEF</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_music"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_music/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_music/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_music/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_music"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_music/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_music/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_music/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_music</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFEE</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_pictures"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_pictures/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_pictures/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_pictures/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_pictures"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_pictures/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_pictures/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_pictures/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_pictures</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFED</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_videos"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_videos/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_videos/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_videos/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_videos"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_videos/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_videos/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_videos/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_videos</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFEC</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_movies"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_movies/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_movies/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_movies/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/folder_movies"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/folder_movies/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/folder_movies/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/folder_movies/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_folder_movies</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF81</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_posix_abs_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_posix_abs_copy/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_posix_abs_copy/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/path_posix_abs_copy/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_posix_abs_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_posix_abs_copy/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_posix_abs_copy/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/path_posix_abs_copy/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_path_posix_abs_copy</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFDF</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_posix_rel_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_posix_rel_copy/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_posix_rel_copy/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/path_posix_rel_copy/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_posix_rel_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_posix_rel_copy/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_posix_rel_copy/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/path_posix_rel_copy/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_path_posix_rel_copy</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFDE</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_posix_home_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_posix_home_copy/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_posix_home_copy/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/path_posix_home_copy/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_posix_home_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_posix_home_copy/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_posix_home_copy/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/path_posix_home_copy/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_path_posix_home_copy</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFB3</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_win_abs_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_win_abs_copy/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_win_abs_copy/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/path_win_abs_copy/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_win_abs_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_win_abs_copy/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_win_abs_copy/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/path_win_abs_copy/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_path_win_abs_copy</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFDD</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_win_rel_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_win_rel_copy/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_win_rel_copy/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/path_win_rel_copy/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/path_win_rel_copy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/path_win_rel_copy/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/path_win_rel_copy/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/path_win_rel_copy/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_path_win_rel_copy</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFDC</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/tex"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/tex/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/tex/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/tex/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/tex"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/tex/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/tex/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/tex/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_tex</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFE1</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/zip"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/zip/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/zip/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/zip/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/zip"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/zip/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/zip/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/zip/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_zip</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF68</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/pdf_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/pdf_box/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/pdf_box/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/pdf_box/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/pdf_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/pdf_box/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/pdf_box/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/pdf_box/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_pdf_box</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF67</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/protobuf"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/protobuf/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/protobuf/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/protobuf/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/protobuf"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/protobuf/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/protobuf/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/protobuf/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_protobuf</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF86</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_js"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_js/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_js/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_js/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_js"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_js/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_js/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_js/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_js</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFAE</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_js_map"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_js_map/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_js_map/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_js_map/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_js_map"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_js_map/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_js_map/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_js_map/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_js_map</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF8D</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_ts"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_ts/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_ts/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_ts/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_ts"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_ts/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_ts/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_ts/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_ts</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFAD</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_ts_config"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_ts_config/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_ts_config/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_ts_config/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_ts_config"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_ts_config/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_ts_config/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_ts_config/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_ts_config</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF7E</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_css"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_css/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_css/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_css/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_css"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_css/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_css/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_css/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_css</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFAC</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_html"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_html/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_html/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_html/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_html"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_html/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_html/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_html/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_html</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF8E</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_c"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_c/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_c/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_c/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_c"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_c/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_c/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_c/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_c</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFAB</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_cpp"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_cpp/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_cpp/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_cpp/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_cpp"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_cpp/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_cpp/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_cpp/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_cpp</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFAA</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_csharp"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_csharp/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_csharp/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_csharp/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_csharp"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_csharp/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_csharp/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_csharp/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_csharp</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA8</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_vb"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_vb/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_vb/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_vb/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_vb"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_vb/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_vb/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_vb/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_vb</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA7</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_lua"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_lua/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_lua/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_lua/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_lua"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_lua/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_lua/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_lua/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_lua</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA6</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_hs"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_hs/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_hs/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_hs/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_hs"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_hs/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_hs/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_hs/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_hs</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF98</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_qml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_qml/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_qml/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_qml/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_qml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_qml/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_qml/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_qml/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_qml</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF97</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_kotlin"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_kotlin/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_kotlin/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_kotlin/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_kotlin"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_kotlin/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_kotlin/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_kotlin/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_kotlin</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF95</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_go"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_go/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_go/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_go/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_go"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_go/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_go/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_go/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_go</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF94</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_php"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_php/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_php/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_php/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_php"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_php/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_php/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_php/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_php</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF93</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_xaml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_xaml/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_xaml/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_xaml/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_xaml"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_xaml/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_xaml/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_xaml/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_xaml</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF91</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_java"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_java/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_java/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_java/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_java"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_java/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_java/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_java/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_java</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF90</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_java_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_java_box/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_java_box/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_java_box/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_java_box"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_java_box/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_java_box/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_java_box/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_java_box</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF8F</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_rust"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_rust/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_rust/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_rust/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_rust"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_rust/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_rust/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_rust/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_rust</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF8B</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_rust_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_rust_lock/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_rust_lock/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_rust_lock/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_rust_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_rust_lock/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_rust_lock/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_rust_lock/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_rust_lock</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF74</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_python"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_python/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_python/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_python/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_python"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_python/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_python/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_python/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_python</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF8A</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_asm"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_asm/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_asm/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_asm/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_asm"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_asm/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_asm/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_asm/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_asm</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF88</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_r"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_r/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_r/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_r/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_r"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_r/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_r/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_r/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_r</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF87</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_npm"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_npm/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_npm/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_npm/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_npm"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_npm/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_npm/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_npm/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_npm</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF85</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_npm_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_npm_off/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_npm_off/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_npm_off/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_npm_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_npm_off/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_npm_off/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_npm_off/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_npm_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF6F</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_npm_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_npm_lock/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_npm_lock/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_npm_lock/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_npm_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_npm_lock/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_npm_lock/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_npm_lock/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_npm_lock</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF84</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_cmake"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_cmake/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_cmake/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_cmake/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_cmake"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_cmake/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_cmake/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_cmake/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_cmake</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF82</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_ahk"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_ahk/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_ahk/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_ahk/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_ahk"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_ahk/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_ahk/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_ahk/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_ahk</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF7D</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_webpack"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_webpack/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_webpack/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_webpack/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_webpack"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_webpack/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_webpack/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_webpack/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_webpack</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF7C</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_docker"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_docker/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_docker/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_docker/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_docker"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_docker/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_docker/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_docker/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_docker</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF7B</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_docker_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_docker_off/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_docker_off/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_docker_off/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_docker_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_docker_off/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_docker_off/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_docker_off/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_docker_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF71</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_scala"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_scala/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_scala/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_scala/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_scala"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_scala/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_scala/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_scala/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_scala</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF7A</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_graphql"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_graphql/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_graphql/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_graphql/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_graphql"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_graphql/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_graphql/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_graphql/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_graphql</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF77</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_eslint"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_eslint/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_eslint/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_eslint/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_eslint"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_eslint/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_eslint/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_eslint/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_eslint</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF76</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_eslint_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_eslint_off/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_eslint_off/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_eslint_off/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_eslint_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_eslint_off/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_eslint_off/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_eslint_off/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_eslint_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF70</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_angular"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_angular/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_angular/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_angular/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_angular"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_angular/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_angular/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_angular/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_angular</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF75</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_bun"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_bun/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_bun/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_bun/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_bun"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_bun/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_bun/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_bun/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_bun</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF73</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_bun_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_bun_lock/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_bun_lock/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_bun_lock/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_bun_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_bun_lock/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_bun_lock/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_bun_lock/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_bun_lock</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF72</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_nix"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_nix/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_nix/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_nix/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_nix"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_nix/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_nix/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_nix/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_nix</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF6D</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_nix_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_nix_lock/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_nix_lock/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_nix_lock/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_nix_lock"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_nix_lock/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_nix_lock/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_nix_lock/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_nix_lock</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF6C</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_groovy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_groovy/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_groovy/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_groovy/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/code_groovy"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/code_groovy/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/code_groovy/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/code_groovy/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_code_groovy</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF6B</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vs_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vs_code/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vs_code/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/vs_code/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vs_code"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vs_code/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vs_code/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/vs_code/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_vs_code</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF6A</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vs_code_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vs_code_off/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vs_code_off/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/vs_code_off/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/vs_code_off"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/vs_code_off/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/vs_code_off/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/vs_code_off/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_vs_code_off</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF69</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_zero"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_zero/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_zero/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_zero/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_zero"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_zero/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_zero/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_zero/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_zero</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC1</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_byte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_byte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_byte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_byte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_byte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_byte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_byte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_byte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_byte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFCF</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_kilobyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_kilobyte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_kilobyte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_kilobyte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_kilobyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_kilobyte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_kilobyte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_kilobyte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_kilobyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC8</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_megabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_megabyte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_megabyte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_megabyte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_megabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_megabyte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_megabyte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_megabyte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_megabyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC6</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_gigabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_gigabyte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_gigabyte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_gigabyte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_gigabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_gigabyte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_gigabyte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_gigabyte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_gigabyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFCA</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_terabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_terabyte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_terabyte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_terabyte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_terabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_terabyte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_terabyte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_terabyte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_terabyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC2</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_petabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_petabyte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_petabyte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_petabyte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_petabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_petabyte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_petabyte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_petabyte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_petabyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC4</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_exabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_exabyte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_exabyte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_exabyte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_exabyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_exabyte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_exabyte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_exabyte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_exabyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFCD</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_byte_iec"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_byte_iec/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_byte_iec/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_byte_iec/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_byte_iec"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_byte_iec/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_byte_iec/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_byte_iec/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_byte_iec</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFCE</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_kibibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_kibibyte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_kibibyte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_kibibyte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_kibibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_kibibyte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_kibibyte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_kibibyte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_kibibyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC9</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_mebibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_mebibyte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_mebibyte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_mebibyte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_mebibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_mebibyte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_mebibyte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_mebibyte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_mebibyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC7</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_gibibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_gibibyte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_gibibyte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_gibibyte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_gibibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_gibibyte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_gibibyte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_gibibyte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_gibibyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFCB</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_tebibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_tebibyte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_tebibyte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_tebibyte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_tebibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_tebibyte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_tebibyte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_tebibyte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_tebibyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC3</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_pebibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_pebibyte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_pebibyte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_pebibyte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_pebibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_pebibyte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_pebibyte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_pebibyte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_pebibyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFC5</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_exbibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_exbibyte/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_exbibyte/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_exbibyte/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/size_data_exbibyte"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/size_data_exbibyte/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/size_data_exbibyte/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/size_data_exbibyte/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_size_data_exbibyte</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFCC</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_untracked"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_untracked/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_untracked/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_untracked/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_untracked"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_untracked/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_untracked/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_untracked/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_unstaged_untracked</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF99</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_added"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_added/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_added/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_added/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_added"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_added/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_added/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_added/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_unstaged_added</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF9F</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_copied"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_copied/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_copied/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_copied/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_copied"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_copied/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_copied/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_copied/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_unstaged_copied</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF9E</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_deleted"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_deleted/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_deleted/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_deleted/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_deleted"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_deleted/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_deleted/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_deleted/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_unstaged_deleted</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF9D</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_modified"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_modified/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_modified/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_modified/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_modified"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_modified/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_modified/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_modified/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_unstaged_modified</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF9C</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_renamed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_renamed/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_renamed/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_renamed/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_renamed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_renamed/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_renamed/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_renamed/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_unstaged_renamed</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF9B</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_typechanged"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_typechanged/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_typechanged/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_typechanged/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_unstaged_typechanged"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_unstaged_typechanged/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_unstaged_typechanged/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_unstaged_typechanged/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_unstaged_typechanged</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FF9A</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_added"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_added/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_added/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_staged_added/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_added"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_added/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_added/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_staged_added/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_staged_added</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA5</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_copied"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_copied/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_copied/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_staged_copied/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_copied"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_copied/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_copied/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_staged_copied/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_staged_copied</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA4</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_deleted"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_deleted/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_deleted/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_staged_deleted/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_deleted"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_deleted/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_deleted/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_staged_deleted/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_staged_deleted</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA3</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_modified"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_modified/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_modified/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_staged_modified/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_modified"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_modified/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_modified/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_staged_modified/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_staged_modified</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA2</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_renamed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_renamed/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_renamed/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_staged_renamed/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_renamed"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_renamed/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_renamed/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_staged_renamed/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong>_git_staged_renamed</strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA1</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_typechanged"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_typechanged/black-0-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_typechanged/white-0-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_staged_typechanged/black-0-48.svg"" width="70px" height="70px"
                        ></picture
                    ></a>
                    &nbsp;
                    <a href="https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs/git_staged_typechanged"
                        ><picture
                            ><source media="(prefers-color-scheme: light)" srcset="readme/svgs/git_staged_typechanged/black-1-48.svg" width="70px" height="70px"></source
                            ><source media="(prefers-color-scheme: dark)" srcset="readme/svgs/git_staged_typechanged/white-1-48.svg" width="70px" height="70px"></source
                            ><img src="readme/svgs/git_staged_typechanged/black-1-48.svg" width="70px" height="70px"
                        ></picture
                    ></a>
                    <br>
                    <div><strong><sub>_git_staged_typechanged</sub></strong></div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code
                        >U+10FFA0</code
                    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                </td>
            </tr>
        </table>
    <table><tr><td>Browse the 2000+ original icons included in the fonts at <a href="https://fonts.google.com/icons">Google Fonts</a></td></tr></table>
    </div>
</details>


<details>
    <summary><h3>&nbsp;Planned Icons</h3>&nbsp;&nbsp;&nbsp;(click to expand/collapse)</summary>

The following is a list of icons planned to be added, in a rough priority order.
- icons from [Material Design Symbols Extended (Community)](https://www.figma.com/design/arVWIcdlNNZDKlyfg2AT9O/Material-Design-Symbols-Extended--Community-?node-id=2838-310) (redrawn and adding a 48px variant)
- path icons without copy lines
    - **_path_posix_abs**
    - **_path_posix_rel**
    - **_path_posix_home**
    - **_path_win_abs**
    - **_path_win_rel**
- programming related logos
    - **_code_svelte**
    - **_code_vite**
    - **_code_dart**
    - **_code_fsharp**
    - **_code_zig**
    - **_code_terraform**
    - **_code_ocaml**
    - **_code_perl**
- **_yarn** (for a general yarn icon and to identify .yarnrc, yarn.config.js etc.)
- **_yarn_lock** (to identify yarn.lock)
- **_magnet** (U-shaped magnet)
- **_ethernet** (cross-section of ethernet connector)
- **_folder_unzip** (folder_zip with arrow up)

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
@font-face {
    font-family: "Material Symbols Extended 24px";
    src: url(fonts/material-symbols-extended-24px.ttf) format("truetype");
}

@font-face {
    font-family: "Material Symbols Extended 24px Fill";
    src: url(fonts/material-symbols-extended-24px-fill.ttf) format("truetype");
}

@font-face {
    font-family: "Material Symbols Extended 48px";
    src: url(fonts/material-symbols-extended-48px.ttf) format("truetype");
}

@font-face {
    font-family: "Material Symbols Extended 48px Fill";
    src: url(fonts/material-symbols-extended-48px-fill.ttf) format("truetype");
}

.icon {
    font-family: "Material Symbols Extended 24px";
    font-weight: normal;
    font-style: normal;
    font-size: 24px;
    line-height: 1;
    letter-spacing: normal;
    text-transform: none;
    display: inline-block;
    white-space: nowrap;
    word-wrap: normal;
    direction: ltr;

    &.fill { font-family: "Material Symbols Extended 24px Fill"; }
    &.large.fill { font-family: "Material Symbols Extended 48px Fill"; }
    &.large {
        font-family: "Material Symbols Extended 48px";
        font-size: 48px;
    }
}
```

Icons can then be added to an HTML document as below for example. The last `<span>` uses the codepoint of **_book_code** directly instead of the ligature (either can be used).

```html
<span class="icon">_folder_music</span>
<span class="icon large">_json</span>
<span class="icon fill">_file_3d</span>
<span class="icon fill large">&#x10FFFC;</span>
```

## Using in Qt QML

You can use the QML component below (paste into Icon.qml) for using the icons in Qt QML (the paths to the fonts in the `FontLoader`s may need changing). Icons can be filled by prefixing the name of the icon with "fill:" (useful for embedding icon map objects in JSON files), or by setting the `fill` property. The font automatically switches between 24px and 48px depending on `size`, which can be overidden with the `sizeMidpoint` property.

```qml
import QtQuick

Item {
    id: root
    width: size
    height: size

    required property string name
    property color color: sysPalette.text
    property int size: 24
    property int sizeMidpoint: 36
    property bool fill: false

    Text {
        text: root.name.startsWith("fill:") ? root.name.substring(5) : root.name
        font.pixelSize: root.size
        color: root.color
        renderType: Text.NativeRendering
        anchors.centerIn: parent
        font.family: {
            const fill = root.fill || root.name.startsWith("fill:");
            if (root.size < root.sizeMidpoint)
                return fill ? mse24Fill.name : mse24.name;
            return fill ? mse48Fill.name : mse48.name;
        }
    }

    SystemPalette { id: sysPalette }
    FontLoader { id: mse24; source: "./fonts/material-symbols-extended-24px.ttf" }
    FontLoader { id: mse24Fill; source: "./fonts/material-symbols-extended-24px-fill.ttf" }
    FontLoader { id: mse48; source: "./fonts/material-symbols-extended-48px.ttf" }
    FontLoader { id: mse48Fill; source: "./fonts/material-symbols-extended-48px-fill.ttf" }
}
```

Below is an example snippet for a light/dark mode toggle icon which fills on hover and switches icon depending on theme. To use a codepoint directly (if ligatures don't work), set the `name` property to `"\u{10FFFB}"` for example. If you are using Qt 5 then use a surrogate pair (e.g. `"\uDBFF\uDFFB"`) or `String.fromCodePoint(0x10FFFB)`.

```qml
Icon {
    name: Config.darkTheme ? "dark_mode" : "light_mode"
    color: Config.darkTheme ? "white" : "black"
    fill: hoverHandler.hovered
    anchors.centerIn: parent
    size: 20
}

HoverHandler { id: hoverHandler }
```

## Adding more icons

To add your own icons, either submit a PR with your SVGs so I can run the scripts to add the icons, or clone the repository and run the scripts yourself. For the latter, you must be using Linux, WSL or macOS (scripts have only been tested on Linux). If so, install `fonttools` and `fontforge`, then create a directory in ./svgs with the name of the icon and add four SVGs called `FILL,opsz@0,24.svg`, `FILL,opsz@1,24.svg`, `FILL,opsz@0,48.svg` and `FILL,opsz@1,48.svg` to it. Finally, run `./src/generate-fonts.sh` and the SVGs should be added to the fonts in the ./fonts directory. Make sure to follow the [Material Design 3 design principles](https://m3.material.io/styles/icons/designing-icons) and ensure your SVGs only use `<path>`, `<g>` and `<defs>` tags as tags like `<text>` and `<circle>` are not supported in the OpenType SVG table.

## Notice

This repository contains modified verions of
[Google Material Symbols](https://github.com/google/material-design-icons/)
(which is licensed under the Apache License 2.0) and is not affiliated with
Google in any way. The original glyphs in the fonts are Copyright 2026
Google LLC.

The following icons in this repository are intended to be used to
identify programming languages, source code file formats or other
related projects (these icons can be viewed in the table above or
in the
[svgs](https://github.com/ottowolfenden/material-symbols-extended/tree/main/svgs)
directory).

_c_plus_plus, _code_js, _code_js_map, _code_ts, _code_css,
_code_c, _code_cpp, _code_csharp, _code_vb, _code_lua, _code_hs,
_code_qml, _code_kotlin, _code_go, _code_php, _code_xaml,
_code_java, _code_java_box, _code_html, _code_rust, _tex,
_code_python, _code_asm, _code_r, _protobuf, _code_npm,
_code_npm_lock, _code_cmake, _code_ahk, _code_ts_config,
_code_webpack, _code_docker, _code_scala, _code_graphql,
_code_eslint, _code_angular, _code_rust_lock, _code_bun,
_code_bun_lock, _code_eslint_off, _code_npm_off,
_code_docker_off, _git_branch, _git_branch_off,
_git_branch_changes, _git_branch_conflicts, _folder_git
_git_branch_staged, _frame_git, _frame_git_off, _git_box,
_git_unstaged_untracked, _git_unstaged_added,
_git_unstaged_copied, _git_unstaged_deleted,
_git_unstaged_modified, _git_unstaged_renamed,
_git_unstaged_typechanged, _git_staged_added,
_git_staged_copied, _git_staged_deleted,
_git_staged_modified, _git_staged_renamed,
_git_staged_typechanged, _code_nix, _code_nix_lock,
_code_groovy, _vs_code, _vs_code_off

These icons, as well as the rest of the icons in this project are
not replicas, traced or copied versions; all are custom,
monochrome, simplified icons in the material style designed
without the use of any assets from the originals, and only using
generic references to components of the originals. The icons may
be associated with third-party programming languages,
organisations or brands. All third-party names, trademarks, logos
and brands are property of their respective owners. This project is
not affiliated with or sponsored by any of the organisations or
trademark owners referenced by these icons. No rights to third-party
trademarks, logos or other brand assets are granted or implied by
the distribution of this font. Users are responsible for ensuring
their use of the icons complies with the applicable brand usage
requirements and other policies.