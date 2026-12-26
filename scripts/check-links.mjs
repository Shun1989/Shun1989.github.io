import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');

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
  for (const ref of new Set(refs)) {
    if (ref.startsWith('/pagefind/')) continue;
    const candidates = [ref, ref + 'index.html', ref + '/index.html', ref.replace(/\/$/, '') + '/index.html'];
    if (!candidates.some(c => files.has(c) || htmlSet.has(c))) {
      console.error(`BROKEN LINK in ${path.relative(dist, p)}: ${ref}`);
      broken++;
    }
  }
}

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace('https://shun1989.github.io', ''));
if (urls.length !== 47) { console.error(`Expected 47 sitemap URLs, got ${urls.length}`); broken++; }
for (const u of urls) {
  if (!htmlSet.has(u + 'index.html')) { console.error(`SITEMAP URL NOT BUILT: ${u}`); broken++; }
}
if (broken > 0) { console.error(`CI failed: ${broken} link issues`); process.exit(1); }
console.log(`link check passed: ${pages.length} HTML pages, 47 sitemap URLs, zero broken internal links`);
