# DynaPOS website

Responsive implementation of the approved light website concept: photographic café hero,
six industry cards, eight POS features, German fiscal information, devices, demo downloads
and email contact. German, English and Vietnamese are complete, pre-rendered pages.

## Local preview

Requires Node.js 20 or later. No dependencies or package installation.

```sh
npm run build
npm run check
npm run preview
```

Open http://127.0.0.1:4173/. Routes: `/` (German), `/en/`, `/vi/`.
Use `PORT=4174 npm run preview` for another port. Re-run `npm run build` after source edits.
The preview server binds only to the local machine. It serves the `dist/` directory;
production requires a normal static host rather than the preview server.

## Source

- `src/content.mjs`: translations and demo/document links, copied from dynapos.net.
- `scripts/build.mjs`: shared accessible HTML template and static page generation.
- `src/styles.css`: responsive design, brand tokens, local fonts and icons.
- `src/main.js`: closes disclosures on Escape/outside click and preserves anchors on language changes.
- `public/assets/`: locally served images, fonts, favicon and Material Symbols icons.
- `scripts/check.mjs`: translation completeness, semantics, links, assets and JavaScript syntax checks.

All essential content, navigation, downloads and disclosure controls work without JavaScript.
No analytics, cookies, external image/font requests or contact-form backend are included.
Consultation links open an email draft; they do not send messages automatically.

`npm run build` produces a deployable `dist/`. The production origin defaults to
`https://dynapos.net`; set `SITE_ORIGIN=https://your-domain.example npm run build` to update
canonical, alternate-language and sitemap URLs. The build copies no Android source files.
Publishing: `.github/workflows/pages.yml` builds, checks and deploys `dist/` to GitHub Pages on every push to `master` (Settings → Pages → Source: GitHub Actions). Pull requests only build and check.

Demo APKs, the manual and the certificate stay in `downloads/` (Git LFS) and are linked from `src/content.mjs`; update both together with a demo release.

## Content notes

- Hardware and screen imagery is illustrative, as in the approved preview. Replace it with
  real product photographs/screenshots when available; no exact hardware compatibility is implied.
- The server is not a marketed product. Its required installation and download are available
  under the demo setup disclosure so the terminal/handheld demos can actually be set up.
- PDF manuals/certificates remain the German originals and are labelled accordingly in all languages.
- Fiscal copy describes functions evidenced in the Android repository: TSE integration,
  encrypted journal, DSFinV-K and GDPdU export. It makes no blanket compliance guarantee.
- Website translations do not imply equivalent language support in every APK.

## Asset provenance

See [ASSETS.md](ASSETS.md) for image-generation briefs and font/icon provenance.
