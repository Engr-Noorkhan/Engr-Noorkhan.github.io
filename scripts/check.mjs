#!/usr/bin/env node
// Post-build verification for dist/:
//   • every local href/src exists in dist/ (works for any BASE_PATH because local URLs are relative)
//   • every #anchor has a matching id
//   • DOIs and key profile URLs match the values in content/ (nothing silently changed)
//   • images have alt text, external links carry rel="noopener"
//   • lists every external URL (use --external to also request each one)
//
//   node scripts/check.mjs [--external]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const wantExternal = process.argv.includes('--external');

let errors = 0;
let warnings = 0;
const fail = (m) => { errors++; console.error('  ✗ ' + m); };
const warn = (m) => { warnings++; console.warn('  ! ' + m); };
const ok = (m) => console.log('  ✓ ' + m);

if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('dist/index.html not found. Run `npm run build` first.');
  process.exit(1);
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const pages = ['index.html', '404.html'];
const external = new Map();

for (const page of pages) {
  console.log(`\n${page}`);
  const src = fs.readFileSync(path.join(DIST, page), 'utf8');
  const ids = new Set([...src.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const attrs = [...src.matchAll(/<(a|link|script|img|source)\b[^>]*?>/g)];
  let localOk = 0;
  for (const [tag] of attrs) {
    const m = tag.match(/\s(?:href|src)="([^"]*)"/);
    if (!m) continue;
    const url = decode(m[1]);
    if (/^(https?:)?\/\//.test(url)) {
      external.set(url, (external.get(url) || 0) + 1);
      if (/^<a\b/.test(tag) && /target="_blank"/.test(tag) && !/rel="[^"]*noopener/.test(tag)) fail(`external link without rel=noopener: ${url}`);
      continue;
    }
    if (/^(mailto:|tel:|data:|javascript:)/.test(url)) continue;
    if (url.startsWith('#')) {
      if (url.length > 1 && !ids.has(url.slice(1))) fail(`broken anchor ${url}`);
      else localOk++;
      continue;
    }
    const [rel, frag] = url.split('#');
    const clean = rel.split('?')[0];
    const file = clean === '' || clean === './' ? 'index.html' : clean;
    const target = path.join(DIST, file);
    if (!fs.existsSync(target)) fail(`missing file for ${url}`);
    else {
      localOk++;
      if (frag && file.endsWith('.html')) {
        const t = fs.readFileSync(target, 'utf8');
        if (!new RegExp(`\\sid="${frag}"`).test(t)) fail(`broken anchor ${url}`);
      }
    }
  }
  ok(`${localOk} local links/assets resolve`);
  const imgs = [...src.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  const noAlt = imgs.filter((t) => !/\salt="/.test(t));
  noAlt.length ? fail(`${noAlt.length} <img> without alt`) : ok(`${imgs.length} images, all with alt text`);
  const css = (src.match(/href="(assets\/site\.css[^"]*)"/) || [])[1];
  css ? ok('stylesheet linked') : warn('stylesheet link not found');
}

// ---------- content integrity
console.log('\ncontent integrity');
const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const pubs = (await import(pathToFileURL(path.join(ROOT, 'content/publications.mjs')).href)).default;
const dois = pubs.filter((p) => !p.hidden && p.doi).map((p) => p.doi);
for (const d of dois) {
  html.includes(`href="https://doi.org/${d}"`) ? ok(`DOI link present: ${d}`) : fail(`DOI link missing for ${d}`);
}
const site = (await import(pathToFileURL(path.join(ROOT, 'content/site.mjs')).href)).default;
for (const [k, v] of Object.entries(site.links)) {
  if (!v) continue;
  const needle = k === 'email' ? `mailto:${v}` : v.replace(/&/g, '&amp;');
  html.includes(needle) ? ok(`${k} link present`) : fail(`${k} link missing from page`);
}
const cvPath = path.join(DIST, site.cv.file);
if (fs.existsSync(cvPath)) {
  const head = fs.readFileSync(cvPath).subarray(0, 5).toString();
  const kb = Math.round(fs.statSync(cvPath).size / 1024);
  head === '%PDF-' ? ok(`CV is a valid PDF (${kb} KB) and linked as "${site.cv.file}"`) : fail('CV file is not a PDF');
} else fail(`CV not found: ${site.cv.file}`);
html.includes(`href="${site.cv.file}"`) ? ok('CV download link present') : fail('CV download link missing');
/<script type="application\/ld\+json">/.test(html) ? ok('JSON-LD present') : warn('no JSON-LD');
['og:title', 'og:description', 'og:image', 'twitter:card', 'canonical'].forEach((k) => (html.includes(k) ? ok(`meta ${k}`) : fail(`meta ${k} missing`)));
for (const f of ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'assets/images/og-image.png', 'robots.txt', 'sitemap.xml', '.nojekyll']) {
  fs.existsSync(path.join(DIST, f)) ? ok(`${f} present`) : fail(`${f} missing`);
}

// ---------- external links
console.log(`\nexternal links (${external.size} unique)`);
for (const [u, n] of [...external].sort()) console.log(`    ${u}${n > 1 ? `  (×${n})` : ''}`);

if (wantExternal) {
  console.log('\nrequesting external links (this needs internet access)…');
  for (const u of external.keys()) {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 12000);
      const r = await fetch(u, { method: 'GET', redirect: 'follow', signal: ctl.signal, headers: { 'user-agent': 'Mozilla/5.0 link-check' } });
      clearTimeout(t);
      // 401/403/429 usually mean "bot blocked", not "broken"
      if (r.status >= 400 && ![401, 403, 429, 999].includes(r.status)) fail(`${r.status} ${u}`);
      else if (r.status >= 400) warn(`${r.status} (probably blocks bots) ${u}`);
      else ok(`${r.status} ${u}`);
    } catch (e) {
      warn(`could not reach ${u} (${e.name})`);
    }
  }
}

console.log(`\n${errors ? 'FAILED' : 'PASSED'}: ${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
