import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { content, languages, downloads } from '../src/content.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = resolve(root, 'dist');
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const ids = ['industries', 'features', 'fiscal', 'devices', 'downloads'];
const featureIcons = ['table_restaurant', 'restaurant', 'swap_horiz', 'credit_card', 'print', 'receipt_long', 'groups', 'sync'];
const fiscalIcons = ['verified_user', 'lock', 'download', 'receipt_long'];
const deviceIcons = ['point_of_sale', 'tablet_android', 'print', 'contactless'];
const startIcons = ['groups', 'point_of_sale', 'mail'];
const icon = name => `<span class="icon icon-${name}" aria-hidden="true"></span>`;
const mark = '<span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>DynaPOS</span>';
const origin = new URL(process.env.SITE_ORIGIN || 'https://dynapos.net').origin;

function render(lang, t) {
  const mail = `mailto:mail@dynapos.net?subject=${encodeURIComponent(t.cta.subject)}`;
  const nav = () => ids.map((id, i) => `<a href="#${id}">${esc(t.nav[i])}</a>`).join('');
  const locales = full => Object.entries(languages).map(([code, l]) => `<a href="${l.path}" lang="${code}" hreflang="${code}"${lang === code ? ' aria-current="page"' : ''} aria-label="${l.name}" data-language="${code}">${full ? l.name : code.toUpperCase()}</a>`).join('');
  const list = (items, icons, cls) => `<div class="${cls}">${items.map(([title, body], i) => `<article class="info-item">${icon(icons[i])}<div><h3>${esc(title)}</h3><p>${esc(body)}</p></div></article>`).join('')}</div>`;
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
  <meta name="theme-color" content="#14181B"><meta property="og:type" content="website"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}">
  <link rel="canonical" href="${origin}${languages[lang].path}">
  ${Object.entries(languages).map(([code, l]) => `<link rel="alternate" hreflang="${code}" href="${origin}${l.path}">`).join('')}
  <link rel="alternate" hreflang="x-default" href="${origin}/">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  ${lang === 'vi' ? '<link rel="preload" href="/assets/fonts/bricolage_grotesque_regular.woff" as="font" type="font/woff" crossorigin>' : '<link rel="preload" href="/assets/fonts/figtree_regular.ttf" as="font" type="font/ttf" crossorigin>'}
  <link rel="preload" href="/assets/fonts/bricolage_grotesque_extrabold.woff" as="font" type="font/woff" crossorigin>
  <link rel="stylesheet" href="/assets/styles.css"><script src="/assets/main.js" defer></script>
</head>
<body>
<a class="skip-link" href="#main">${esc(t.skip)}</a>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="${languages[lang].path}" aria-label="${esc(t.home)}">${mark}</a>
    <nav class="desktop-nav" aria-label="${esc(t.menu)}">${nav()}</nav>
    <nav class="language-switch" aria-label="${esc(t.language)}">${locales(false)}</nav>
    <a class="button button-primary header-cta" href="${mail}">${esc(t.consultation)}</a>
    <details class="mobile-menu"><summary aria-label="${esc(t.menu)}">${icon('menu')}<span>${esc(t.menu)}</span></summary><nav aria-label="${esc(t.menu)}">${nav()}<a class="button button-primary" href="${mail}">${esc(t.consultation)}</a></nav></details>
  </div>
</header>
<main id="main">
  <section class="hero" aria-labelledby="hero-title">
    <div class="container hero-inner">
      <div class="hero-copy"><p class="eyebrow">${esc(t.hero.eyebrow)}</p><h1 id="hero-title">${t.hero.lines.map((line, i) => `<span${i === 1 ? ' class="accent"' : ''}>${esc(line)}</span>`).join('')}</h1><p class="hero-description">${esc(t.hero.body)}</p><div class="hero-actions"><a class="button button-primary" href="#downloads">${esc(t.hero.cta)}</a><a class="button button-outline" href="#contact">${esc(t.contact)}</a></div><p class="hero-meta">${esc(t.hero.meta)}</p></div>
      <div class="hero-visual"><img src="/assets/hero.jpg" alt="${esc(t.hero.alt)}" width="1536" height="1024" fetchpriority="high"></div>
    </div>
  </section>
  <nav class="start-band" aria-label="${esc(t.start.label)}"><div class="container start-band-inner">${t.start.items.map(([title, body], i) => `<a href="#contact"><span class="start-band-icon">${icon(startIcons[i])}</span><span class="start-band-text"><span class="start-band-title">${esc(title)}</span><span class="start-band-desc">${esc(body)}</span></span></a>`).join('')}</div></nav>
  <section class="section container" id="industries" aria-labelledby="industries-title">
    <p class="eyebrow">${esc(t.industries.eyebrow)}</p><h2 id="industries-title">${esc(t.industries.title)}</h2>
    <div class="industry-grid">${t.industries.items.map(([title, body, alt], i) => `<article class="industry-card"><div class="industry-photo photo-${i}" role="img" aria-label="${esc(alt)}"></div><h3>${esc(title)}</h3><p>${esc(body)}</p></article>`).join('')}</div>
  </section>
  <section class="section section-features container" id="features" aria-labelledby="features-title"><p class="eyebrow">${esc(t.features.eyebrow)}</p><h2 id="features-title">${esc(t.features.title)}</h2>${list(t.features.items, featureIcons, 'feature-grid')}</section>
  <section class="fiscal-section" id="fiscal" aria-labelledby="fiscal-title"><div class="container section">
    <div class="fiscal-heading">${icon('verified_user')}<div><p class="eyebrow">${esc(t.fiscal.eyebrow)}</p><h2 id="fiscal-title">${esc(t.fiscal.title)}</h2><p class="section-intro">${esc(t.fiscal.body)}</p></div></div>
    ${list(t.fiscal.items, fiscalIcons, 'fiscal-grid')}
    <a class="text-link" href="${downloads.certificate}" target="_blank" rel="noopener">${esc(t.fiscal.certificate)}</a>
  </div></section>
  <section class="devices-section" id="devices" aria-labelledby="devices-title"><div class="container section">
    <div class="device-stage"><div><p class="eyebrow">${esc(t.devices.eyebrow)}</p><h2 id="devices-title">${esc(t.devices.title).replace('\n', '<br>')}</h2><p class="section-intro">${esc(t.devices.body)}</p></div><img src="/assets/devices.jpg" alt="${esc(t.devices.alt)}" width="1536" height="768" loading="lazy"></div>
    <div class="device-descriptions">${t.devices.items.map(([title, body], i) => `<article class="device-description${i > 1 ? ' accessory' : ''}">${icon(deviceIcons[i])}<div><h3>${esc(title)}</h3><p>${esc(body)}</p></div></article>`).join('')}</div>
  </div></section>
  <section class="section container" id="downloads" aria-labelledby="downloads-title"><p class="eyebrow">${esc(t.demo.eyebrow)}</p><h2 id="downloads-title">${esc(t.demo.title)}</h2>
    <div class="downloads-layout"><div class="download-list">
      <div class="download-row"><div class="download-label">${icon('point_of_sale')}<div><h3>${esc(t.demo.terminal)}</h3><span class="file-meta">${esc(t.demo.apk)}</span></div></div><details class="download-options"><summary class="button button-download">${icon('download')}${esc(t.demo.button)}</summary><div class="download-variants"><p>${esc(t.demo.variant)}</p><a href="${downloads.gastronomy}">${esc(t.demo.variants[0])}${icon('download')}</a><a href="${downloads.kiosk}">${esc(t.demo.variants[1])}${icon('download')}</a></div></details></div>
      <div class="download-row"><div class="download-label">${icon('tablet_android')}<div><h3>${esc(t.demo.handheld)}</h3><span class="file-meta">${esc(t.demo.apk)}</span></div></div><a class="button button-download" href="${downloads.handheld}" aria-label="${esc(t.demo.handheld + ' – ' + t.demo.button)}">${icon('download')}${esc(t.demo.button)}</a></div>
    </div><div class="document-links"><a href="${downloads.manual}" target="_blank" rel="noopener">${icon('menu_book')}<span>${esc(t.demo.manual)}<small>${esc(t.demo.documentLanguage)}</small></span></a><a href="${downloads.certificate}" target="_blank" rel="noopener">${icon('verified_user')}<span>${esc(t.demo.certificate)}<small>${esc(t.demo.documentLanguage)}</small></span></a></div></div>
    <details class="setup-notes"><summary>${esc(t.demo.setup)}</summary><div><p>${esc(t.demo.setupBody)}</p><a class="text-link" href="${downloads.server}">${esc(t.demo.server)}</a><p><a href="${mail}">${esc(t.demo.help)}</a></p></div></details>
  </section>
  <section class="contact-section container" id="contact" aria-labelledby="contact-title"><div><h2 id="contact-title">${esc(t.cta.title)}</h2><p>${esc(t.cta.body)}</p></div><div class="contact-actions"><a class="button button-white" href="${mail}">${esc(t.consultation)}</a><a class="email-link" href="mailto:mail@dynapos.net">${icon('mail')}mail@dynapos.net</a></div></section>
</main>
<footer class="site-footer"><div class="container footer-inner"><a class="brand" href="${languages[lang].path}" aria-label="${esc(t.home)}">${mark}</a><span class="footer-tagline">${esc(t.footer)}</span><nav aria-label="${esc(t.contactShort)}"><a href="#contact">${esc(t.contactShort)}</a><a href="#downloads">${esc(t.nav[4])}</a></nav><nav class="footer-languages" aria-label="${esc(t.language)}">${locales(true)}</nav></div></footer>
</body></html>`;
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(resolve(root, 'public'), out, { recursive: true });
await cp(resolve(root, 'src/styles.css'), resolve(out, 'assets/styles.css'));
await cp(resolve(root, 'src/main.js'), resolve(out, 'assets/main.js'));
for (const [lang, t] of Object.entries(content)) {
  const dir = resolve(out, '.' + languages[lang].path);
  await mkdir(dir, { recursive: true });
  await writeFile(resolve(dir, 'index.html'), render(lang, t));
}
const map = Object.values(languages).map(l => `<url><loc>${origin}${l.path}</loc></url>`).join('');
await writeFile(resolve(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${map}</urlset>`);
await writeFile(resolve(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
console.log('Built German, English and Vietnamese pages in dist.');
