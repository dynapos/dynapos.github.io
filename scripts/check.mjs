import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { Script } from 'node:vm';
import { content, languages, downloads } from '../src/content.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = resolve(root, 'dist');
const shape = value => Array.isArray(value) ? value.map(shape) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k,v])=>[k,shape(v)])) : typeof value;
const strings = value => typeof value === 'string' ? [value] : Object.values(value).flatMap(strings);
for (const [lang, t] of Object.entries(content)) {
  assert.deepEqual(shape(t), shape(content.de), `${lang}: translation structure differs`);
  assert(strings(t).every(s=>s.trim().length), `${lang}: empty translation`);
  const html = await readFile(resolve(dist, '.' + languages[lang].path, 'index.html'), 'utf8');
  assert(html.includes(`<html lang="${lang}">`), `${lang}: missing document language`);
  assert.equal((html.match(/<h1\b/g)||[]).length,1,`${lang}: exactly one main heading`);
  assert.equal((html.match(/class="industry-card"/g)||[]).length,6);
  assert(!/undefined|\[object Object\]|TODO/.test(html));
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size, ids.length, `${lang}: duplicate IDs`);
  for (const [, href] of html.matchAll(/href="(#[^"]*)"/g)) assert(ids.includes(href.slice(1)),`${lang}: broken anchor ${href}`);
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#]*)"/g)) {
    await access(resolve(dist, '.' + url, url.endsWith('/')?'index.html':''));
  }
  for (const [, alt] of html.matchAll(/<img[^>]+alt="([^"]*)"/g)) assert(alt.length>10,`${lang}: missing descriptive alt`);
  for (const code of Object.keys(languages)) assert(html.includes(`hreflang="${code}"`));
  for (const [, href] of html.matchAll(/href="(https?:[^" ]+)"/g)) assert.equal(new URL(href).protocol, 'https:');
  assert(html.includes(downloads.handheld) && html.includes(downloads.kiosk) && html.includes(downloads.gastronomy), `${lang}: missing app downloads`);
  const setup = html.match(/<details class="setup-notes">([\s\S]*?)<\/details>/)?.[1];
  assert(setup?.includes(downloads.server),`${lang}: demos need server setup instructions`);
  console.log(`PASS ${lang}: translations, semantics, anchors, assets, locale routes and downloads`);
}
const css=await readFile(resolve(dist,'assets/styles.css'),'utf8');
for (const [,path] of css.matchAll(/url\(['"]?(\/[^)'" ]+)['"]?\)/g)) await access(resolve(dist,'.'+path));
assert(css.includes('prefers-reduced-motion'));
assert(css.includes(':focus-visible'));
new Script(await readFile(resolve(dist,'assets/main.js'),'utf8'));
console.log('PASS CSS asset references, reduced motion, focus styling and browser script syntax');
