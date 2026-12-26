import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const rawBase = process.env.BASE_PATH || '/';
const basePrefix = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');
const origin = (process.env.SITE_ORIGIN || 'https://shun1989.github.io').replace(/\/+$/, '');

function stripBase(p) {
  if (basePrefix && p.startsWith(basePrefix)) return p.slice(basePrefix.length) || '/';
  return p;
}

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (ent.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const pages = walk(dist);
const htmlSet = new Set(pages.map(p => '/' + path.relative(dist, p).replace(/\\/g, '/')));
const files = new Set();
(function walkAll(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkAll(p);
    else files.add('/' + path.relative(dist, p).replace(/\\/g, '/'));
  }
})(dist);

let broken = 0;
for (const p of pages) {
  const html = fs.readFileSync(p, 'utf8');
  const refs = [...html.matchAll(/(?:href|src)="(\/[^"#?]*)"/g)].map(m => m[1]);
  for (const raw of new Set(refs)) {
    const ref = stripBase(raw);
    if (ref.startsWith('/pagefind/')) continue;
    const candidates = [ref, ref + 'index.html', ref + '/index.html', ref.replace(/\/$/, '') + '/index.html'];
    if (!candidates.some(c => files.has(c) || htmlSet.has(c))) {
      console.error(`BROKEN LINK in ${path.relative(dist, p)}: ${raw}`);
      broken++;
    }
  }
}

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => stripBase(m[1].replace(origin, '')));
const EXPECTED_MIN_URLS = 47;
if (sitemapPaths.length < EXPECTED_MIN_URLS) { console.error(`Expected at least ${EXPECTED_MIN_URLS} sitemap URLs, got ${sitemapPaths.length}`); broken++; }
for (const u of sitemapPaths) {
  if (!htmlSet.has(u + 'index.html')) { console.error(`SITEMAP URL NOT BUILT: ${u}`); broken++; }
}
if (broken > 0) { console.error(`CI failed: ${broken} link issues`); process.exit(1); }
console.log(`link check passed: ${pages.length} HTML pages, ${sitemapPaths.length} sitemap URLs (zh+en), zero broken internal links`);
