# Material Symbols Extended

An extended version of the Material Symbols Outlined variable font containing extra icons and distributed as an npm package for easy subsetting and fetching. The variable fonts in this repository have the axes opsz (24pt-48pt) and FILL (0-1). This project is not affiliated with or endorsed by Google in any way.

This is currently a work in progress. The listed icons have been produced in [ottowolfenden/material-symbols-extended-legacy](https://github.com/ottowolfenden/material-symbols-extended-legacy) but not yet all integrated into the variable font.

## Progress
- [x] script to copy over layercontents.plist, metainfo.plist and material-symbols-extended.designspace (no change)
- [x] generate fontinfo.plist using inp/fontinfo.json (include ability to input version), maybe use ts with an xml library. then copy it into each dist/designspace master
- [x] script to download all original svgs and place into inp/original/svg (could get svgs directly from font if quicker using fontkit)
- [ ] script to combine inp/original/svg with inp/extended/svg (throwing on duplicates), place in dist/svg
- [ ] manually edit the path points of all the existing extended glyphs to create a standalone font with just the extended glyphs in inp/extended/designspace, then copy over the glifs into dist/designspace/*.ufo/glyphs. also copy over glifs from inp/original (move away from prepending underscores for all extended names and instead just check for ligature conflicts in the build script)
- [ ] generate lib.plist (names of all glyphs from contents of original/font/24pt and extended/font/24pt.ufo/glyphs/*.glif). must handle edge cases, e.g .notdef is called _notdef
- [ ] generate contents.plist (to go in the dist/designspace/*.ufo/glyphs folders). contains a dict where `<key>`s are `<string>`s from lib.plist and values (`<strings>`) are the location of the glifs relative to the glyphs folder
- [ ]  convert dist/designspace to dist/ttf and dist/ttf/static, then compress those to woff2
- [ ]  generate a codepoints.json file and metadata.json so the fonts are easy to use (can continue doing this with python from the ttf produced but probably better to use fontkit so contributors don't have to install python dependencies)
- [ ] distribute variable and static fonts (ttf and woff2) as well as svgs (including original svgs) as an npm package. could also release fonts in gh releases using gh actions. npm package will have json files for processing icons (JSON file(s) with codepoints, tags, isExtended etc.), easy font updating and subsetting. will also have easy way to download a zip containing specific SVGs. probably can't use fonttools for subsetting since that must happen on devs' machines and cannot bundle python in an npm package. code for this will go in lib. will use [fontkit](https://www.npmjs.com/package/fontkit) and [subset-font](https://www.npmjs.com/package/subset-font). must use subset-font for subsetting and not fontkit as fontkit only supports embedding subsetted fonts in a pdf, not ttf/woff2 output.
- [ ] remove previous stuff and make /variable the project root
- [ ] attempt to automate downloading original static fonts (24pt, 24pt-fill, 24pt 48pt, 48pt-fill) and combining into a variable font (place into inp/original/designspace and delete static). this will allow removing inp/original from git tracking. if too hard, for now can just manually convert and manually copy other glifs when updated
- [ ] make simple website for browsing icons. could act as a gui for the npm package and have features for subsetting

## Icons
Below are the icons which have been added so far (can be viewed in [ottowolfenden/material-symbols-extended-legacy](https://github.com/ottowolfenden/material-symbols-extended-legacy)) or [inp/extended/svg](https://github.com/ottowolfenden/material-symbols-extended/tree/main/inp/extended/svg). In future there will be a website to browse the icons with the originals.
- aspect
- atom
- bin_box
- book_code
- cloud_send
- code_ahk
- code_angular
- code_asm
- code_bun
- code_bun_lock
- code_c
- code_cmake
- code_cpp
- code_csharp
- code_csharp_blazor
- code_css
- code_docker
- code_docker_off
- code_eslint
- code_eslint_off
- code_go
- code_graphql
- code_groovy
- code_hs
- code_html
- code_java
- code_java_box
- code_js
- code_js_map
- code_kotlin
- code_lua
- code_nix
- code_nix_lock
- code_npm
- code_npm_lock
- code_npm_off
- code_php
- code_python
- code_qml
- code_r
- code_rust
- code_rust_lock
- code_scala
- code_ts
- code_ts_config
- code_vb
- code_webpack
- code_xaml
- content_cut_alt
- contours
- c_plus_plus
- cut_and_fill
- desktop_remote
- docs
- docs_box
- file_3d
- file_code
- file_cursor
- file_dashed
- file_diff
- file_font
- file_settings
- file_shellscript
- flip_vert
- folder_dashed
- folder_desktop
- folder_documents
- folder_downloads
- folder_git
- folder_home
- folder_lock
- folder_movies
- folder_music
- folder_pictures
- folder_videos
- folder_zip_extract
- frame_git
- frame_git_off
- frame_location
- fuzzy_search
- git_box
- git_box_off
- git_branch
- git_branch_changes
- git_branch_conflicts
- git_branch_off
- git_branch_staged
- git_staged_added
- git_staged_copied
- git_staged_deleted
- git_staged_modified
- git_staged_renamed
- git_staged_typechanged
- git_unstaged_added
- git_unstaged_copied
- git_unstaged_deleted
- git_unstaged_modified
- git_unstaged_renamed
- git_unstaged_typechanged
- git_unstaged_untracked
- globbing
- gradient_horiz
- hard_disk_full
- hard_link_file
- hexadecimal
- incognito
- incognito_off
- js_box
- json
- keyboard_record
- kml
- language_history
- language_search
- lesson
- lesson_settings
- local_parking_off
- location_ios
- location_unknown
- location_unknown_ios
- magnet
- material_design
- menu_open_rtl
- mouse
- mouse_left_click
- mouse_right_click
- move_file
- move_folder
- object_package
- open_in_terminal
- palette_off
- paste_code
- paste_document
- paste_formatting
- paste_formatting_alt
- paste_image
- paste_link
- paste_location
- paste_mail
- paste_person
- paste_phone
- paste_plain_text
- paste_table
- paste_time
- paste_values
- path
- path_posix_abs
- path_posix_abs_copy
- path_posix_home
- path_posix_home_copy
- path_posix_rel
- path_posix_rel_copy
- path_win_abs
- path_win_abs_copy
- path_win_rel
- path_win_rel_copy
- pdf_box
- play_arrow_large
- polygon
- presentation
- protobuf
- remote
- rename
- run_debug
- run_debug_large
- sheets
- sheets_box
- sibling_folder_next
- sibling_folder_next_alt
- sibling_folder_previous
- sibling_folder_previous_alt
- size_data_byte
- size_data_byte_iec
- size_data_exabyte
- size_data_exbibyte
- size_data_gibibyte
- size_data_gigabyte
- size_data_kibibyte
- size_data_kilobyte
- size_data_mebibyte
- size_data_megabyte
- size_data_pebibyte
- size_data_petabyte
- size_data_tebibyte
- size_data_terabyte
- size_data_zero
- slides
- slides_box
- slope
- sort_by_alpha_desc
- spreadsheet
- streetview_pegman
- symlink
- symlink_file
- symlink_folder
- terminal_history
- terminal_lock
- terminal_search
- tex
- tex_alt
- toml
- to_parent_folder
- to_parent_folder_alt
- to_subfolder
- to_subfolder_alt
- vector
- vector_box
- view_tree
- vs_code
- vs_code_off
- window_code
- yaml
- yarn_ball
- yarn_ball_lock
- zip
- zip_extract

## Planned Icons

The following is a list of icons planned to be added, in a rough priority order. Currently adding the above icons to the variable font is being worked on but when done, more icons from this list will be designed.
- icons from [Material Design Symbols Extended (Community)](https://www.figma.com/design/arVWIcdlNNZDKlyfg2AT9O/Material-Design-Symbols-Extended--Community-?node-id=2838-310) (redrawn and adding a 48px variant)
    - **nothing** (called **display_dim** in extended library)
    - **circle_play** (called **debug** in extended library)
    - **sync_queue** (called **sync_queue** in extended library)
    - **plus_minus** (called **plus_minus** in extended library)
    - **bug_check** (called **bug_check** in pictogrammers mdi)
    - **bug_pause** (called **bug_pause** in pictogrammers mdi)
    - **bug_play** (called **bug_play** in pictogrammers mdi)
    - **bug_stop** (called **bug_stop** in pictogrammers mdi)
    - **list_status** (called **list_status** in pictogrammers mdi)
    - **sort_by_date_asc** (called **sort_calendar_ascending** in pictogrammers mdi)
    - **sort_by_date_desc** (called **sort_calendar_descending** in pictogrammers mdi)
    - **sort_by_time_asc** (called **sort_clock_ascending** in pictogrammers mdi)
    - **sort_by_time_desc** (called **sort_clock_descending** in pictogrammers mdi)
    - **sort_by_num_asc** (called **sort_numeric_ascending** in pictogrammers mdi)
    - **sort_by_num_desc** (called **sort_numeric_descending** in pictogrammers mdi)
    - **usb_drive** (from pictogrammers mdi)
    - **file_tree** (from pictogrammers mdi)
- dice icons
    - **dice_1**
    - **dice_2**
    - **dice_3** (alias for **ifl**)
    - **dice_4**
    - **dice_5** (alias for **casino**)
    - **dice_6**
- programming related logos
    - **code_svelte**
    - **code_vite**
    - **code_dart**
    - **code_fsharp**
    - **code_zig**
    - **code_terraform**
    - **code_ocaml**
    - **code_perl**
    - **code_kubernetes**
- icons provided by codicons (not using codicons)
    - **pull_request_error**
    - **pull_request_draft**
    - **pull_request_done**
    - **pull_request_create**
    - **pull_request_comment**
    - **pull_request_closed**
    - **git_compare**
- **parentheses** (to go with **data_object** (braces) and **data_array** (square brackets))
- **parentheses_box** (to go with **json**)
- **array_box** (to go with **json** and **parentheses_box**)
- **linux** (penguin)
- **github**
- **terminal_debug**
- **ethernet** (cross-section of ethernet connector)
- **inspect_clipboard** (based on paste icon)
- **looks_1** (alias for **looks_one** for more convenient use since the rest of the looks and counter icons use digits)
- **looks_2** (alias for **looks_two** for more convenient use since the rest of the looks and counter icons use digits)
- alphabet icons (to go with **looks_1**, **looks_2**, **looks_3** etc.)
    - **alpha_a_box**, **alpha_a_circle**
    - **alpha_b_box**, **alpha_b_circle**
    - **alpha_c_box**, **alpha_c_circle**
    - **alpha_d_box**, **alpha_d_circle**
    - **alpha_e_box**, **alpha_e_circle**
    - **alpha_f_box**, **alpha_f_circle**
    - **alpha_g_box**, **alpha_g_circle**
    - **alpha_h_box**, **alpha_h_circle**
    - **alpha_i_box**, **alpha_i_circle**
    - **alpha_j_box**, **alpha_j_circle**
    - **alpha_k_box**, **alpha_k_circle**
    - **alpha_l_box**, **alpha_l_circle**
    - **alpha_m_box**, **alpha_m_circle**
    - **alpha_n_box**, **alpha_n_circle**
    - **alpha_o_box**, **alpha_o_circle**
    - **alpha_p_box**, **alpha_p_circle**
    - **alpha_q_box**, **alpha_q_circle**
    - **alpha_r_box**, **alpha_r_circle**
    - **alpha_s_box**, **alpha_s_circle**
    - **alpha_t_box**, **alpha_t_circle**
    - **alpha_u_box**, **alpha_u_circle**
    - **alpha_v_box**, **alpha_v_circle**
    - **alpha_w_box**, **alpha_w_circle**
    - **alpha_x_box**, **alpha_x_circle**
    - **alpha_y_box**, **alpha_y_circle**
    - **alpha_z_box**, **alpha_z_circle**
- common microsoft office formats
    - **ms_word** (**draft** with W)
    - **ms_excel** (landscape **draft** with X)
    - **ms_powerpoint** (landscape **draft** with P)
    - **ms_word_box** (W in box)
    - **ms_excel_box** (X in box)
    - **ms_powerpoint_box** (P in box)

## Sources and credit
The following are the sources of the icons in this project.
- Some of the icons are drawn completely from scratch (e.g. **vector**, **spreadsheet**, **atom**, **code_html**) and don't use any assets or ideas from other projects.
- Some are redrawn icons from [Material Design Symbols Extended (Community)](https://www.figma.com/design/arVWIcdlNNZDKlyfg2AT9O/Material-Design-Symbols-Extended--Community-?node-id=2838-310) on Figma (e.g. **mouse_left_click**).
- Some combine parts of icons from the official fonts (e.g. **file_diff** uses the outline from the **contact_page** icon, **file_font** uses the A from the **slab_serif** icon, and **folder_movies** uses the **folder** icon and **settings_cinematic_blur** icon). Some of the icons are only minor alterations to the original icons, e.g. **lesson** and **flip_vert**.
- Some are icons found in Google products but not released in the official font (e.g. **incognito**, **zip**, **slides_box**, **material_design**).
- Some are inspired by [VS Code Codicons](https://github.com/microsoft/vscode-codicons) (e.g. **remote**, **cloud_send**) but never any parts of them.
- Some are icons that are intended to identify programming languages and other projects (e.g. **code_hs**, **code_cmake**, **code_ts**) and use ideas from their respective logos (see [NOTICE](https://github.com/ottowolfenden/material-symbols-extended-legacy/blob/main/NOTICE) repeated below).

## Notice
This repository contains modified verions of
[Google Material Symbols](https://github.com/google/material-design-icons/)
(which is licensed under the Apache License 2.0) and is not affiliated with
Google in any way. The original glyphs in the fonts are Copyright 2026
Google LLC.

The following icons in this repository are intended to be used to
identify organisations, companies, programming languages, source
code file formats or other projects (these icons can be viewed in the
[inp/extended/svg]([inp/extended/svg](https://github.com/ottowolfenden/material-symbols-extended/tree/main/inp/extended/svg))
directory).

c_plus_plus, code_js, code_js_map, code_ts, code_css, code_c, code_cpp, code_csharp, code_vb, code_lua, code_hs, code_qml, code_kotlin, code_go, code_php, code_xaml, code_java, code_java_box, code_html, code_rust, tex, code_python, code_asm, code_r, protobuf, code_npm, code_npm_lock, code_cmake, code_ahk, code_ts_config, code_webpack, code_docker, code_scala, code_graphql, code_eslint, code_angular, code_rust_lock, code_bun, code_bun_lock, code_eslint_off, code_npm_off, code_docker_off, git_branch, git_branch_off, git_branch_changes, git_branch_conflicts, folder_git _git_branch_staged, frame_git, frame_git_off, git_box, git_unstaged_untracked, git_unstaged_added, git_unstaged_copied, git_unstaged_deleted, git_unstaged_modified, git_unstaged_renamed, git_unstaged_typechanged, git_staged_added, git_staged_copied, git_staged_deleted, git_staged_modified, git_staged_renamed, git_staged_typechanged, code_nix, code_nix_lock, code_groovy, vs_code, vs_code_off, material_design, docs, sheets, slides, docs_box, sheets_box, slides_box, code_csharp_blazor, yarn_ball, yarn_ball_lock, tex_alt, remote, remote_desktop

The icons may be associated with third-party programming languages,
organisations or brands. All third-party names, trademarks, logos
and brands are property of their respective owners. This project is
not affiliated with or sponsored by any of the organisations or
trademark owners referenced by these icons. No rights to third-party
trademarks, logos or other brand assets are granted or implied by
the distribution of this font. Users are responsible for ensuring
their use of the icons complies with the applicable brand usage
requirements and other policies.