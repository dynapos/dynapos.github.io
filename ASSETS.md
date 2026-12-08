# Assets

The three raster assets were generated with the built-in `image_gen` tool from the approved
website concept, then JPEG-encoded for delivery. Original generation outputs are retained
under Codex generated_images. These are illustrative scenes, not photographs of specific
supported hardware. The original website preview is not embedded as a page image.

| Asset | Final generation brief |
| --- | --- |
| `public/assets/hero.jpg` | Warm modern café counter with a black landscape Android POS on a compact stand and handheld at right, espresso cup, wood counter, blurred café. Dark/teal POS UI with white receipt and cyan actions; no server or third-party brand. Landscape photograph. |
| `public/assets/industries.jpg` | Six equal, edge-to-edge photographs in a 3×2 atlas, total 3:1 aspect: restaurant; café/espresso bar; food shop counter; takeaway bag and meal; florist bouquets; manicure workstations. No text, borders or gutters. Cards display individual atlas cells through CSS. |
| `public/assets/devices.jpg` | A large black POS terminal and handheld with smaller receipt printer and payment terminal on an offwhite studio background. Matching dark/teal screen styling. No server, device labels or third-party logos. |

Figtree and IBM Plex Mono files are copied from the existing `dynapos-ui` design system.
Bricolage Grotesque (display headings) comes from `github.com/google/fonts`
(`ofl/bricolagegrotesque`); the variable font is instanced to static 800 (opsz 96), 700 (opsz 24),
600 and 400 (opsz 14) cuts and subset to Latin, Latin Extended and Vietnamese as WOFF.
The 400/600 cuts set Vietnamese body text (`:lang(vi)`), because the bundled Figtree has no
Vietnamese glyphs.
All three are distributed under the SIL Open Font License; their license files are in
`public/assets/fonts/`. Material Symbols Rounded icons are converted from the repository's
existing `dp_ic_*` Android vector paths; upstream is Google's Material Design Icons
(Apache-2.0). The favicon reuses the DynaPOS 2×2 raster brand mark.
