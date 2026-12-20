#!/usr/bin/env node
// Zero-dependency static site build:  content/*.mjs  +  src/  +  public/   →   dist/
//
//   node scripts/build.mjs
//
// Environment (all optional; GitHub Actions sets them automatically):
//   SITE_URL   full site URL without trailing slash, e.g. https://username.github.io/repo
//   BASE_PATH  path the site is served under, e.g. /repo/   (only needed for the 404 page)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { buildModel } from '../src/render/model.mjs';
import { renderIndex, render404 } from '../src/render/layout.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

function normaliseBase(b) {
  if (!b) return '/';
  let s = b.trim();
  if (!s.startsWith('/')) s = '/' + s;
  if (!s.endsWith('/')) s += '/';
  return s;
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\n\s*\n/g, '\n')
    .replace(/^\s+/gm, '')
    .trim();
}

export async function build({ quiet = false } = {}) {
  const t0 = Date.now();
  const model = await buildModel();

  const basePath = normaliseBase(process.env.BASE_PATH);
  const siteUrl = (process.env.SITE_URL || model.site.siteUrl).replace(/\/+$/, '');

  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });
  fs.cpSync(path.join(ROOT, 'public'), DIST, { recursive: true });

  const css = minifyCss(fs.readFileSync(path.join(ROOT, 'src/styles/site.css'), 'utf8'));
  const js = fs.readFileSync(path.join(ROOT, 'src/scripts/site.js'), 'utf8');
  fs.writeFileSync(path.join(DIST, 'assets/site.css'), css);
  fs.writeFileSync(path.join(DIST, 'assets/site.js'), js);
  const assetVersion = crypto.createHash('sha1').update(css + js).digest('hex').slice(0, 8);

  const ctx = { siteUrl, basePath, assetVersion, buildDate: new Date() };
  fs.writeFileSync(path.join(DIST, 'index.html'), String(renderIndex(model, ctx)));
  fs.writeFileSync(path.join(DIST, '404.html'), String(render404(model, ctx)));

  fs.writeFileSync(path.join(DIST, '.nojekyll'), '');
  fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
  const lastmod = ctx.buildDate.toISOString().slice(0, 10);
  fs.writeFileSync(
    path.join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><lastmod>${lastmod}</lastmod></url>\n</urlset>\n`,
  );

  if (!quiet) {
    console.log(`Built ${path.relative(process.cwd(), DIST) || 'dist'}/ in ${Date.now() - t0} ms`);
    console.log(`  site URL : ${siteUrl}`);
    console.log(`  base path: ${basePath}`);
    console.log(`  content  : ${model.publications.length} publications, ${model.projects.length} projects, ${model.talks.length} presentations`);
  }
  return { model, ctx };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  build().catch((e) => {
    console.error('\nBuild failed.\n' + (e.message || e));
    process.exit(1);
  });
}
