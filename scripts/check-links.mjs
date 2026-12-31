import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const rawBase = process.env.BASE_PATH || '/';
const basePrefix = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');
const origin = new URL(process.env.SITE_ORIGIN || 'https://shun1989.github.io').origin;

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

// The self-contained download is verified as an attachment, not a language route.
const attachment = path.join(dist, 'cards', 'Eric-AI-v4.html');
const pages = walk(dist).filter(file => file !== attachment);
if (!fs.existsSync(attachment) || !fs.readFileSync(attachment).equals(fs.readFileSync(path.join(root, 'public/cards/Eric-AI-v4.html')))) {
  throw new Error('Offline card missing or different from the approved source');
}
const files = new Set();
(function walkAll(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkAll(p);
    else files.add('/' + path.relative(dist, p).replace(/\\/g, '/'));
  }
})(dist);

const htmlPages = new Map(pages.map(p => [
  '/' + path.relative(dist, p).replaceAll('\\', '/').replace(/index\.html$/, ''),
  fs.readFileSync(p, 'utf8'),
]));
const siteRoot = origin + basePrefix;
let broken = 0;
function issue(page, message) {
  console.error(`${page}: ${message}`);
  broken++;
}

for (const [page, html] of htmlPages) {
  const own = siteRoot + page;
  const zh = page.replace(/^\/en\//, '/');
  const en = '/en' + zh;
  for (const [key, url] of [['rel="canonical"', own], ['hreflang="zh-CN"', siteRoot + zh],
      ['hreflang="en"', siteRoot + en], ['hreflang="x-default"', siteRoot + zh]]) {
    if (!html.includes(`${key} href="${url}"`)) issue(page, 'missing or incorrect ' + key);
  }
  if (!htmlPages.has(zh) || !htmlPages.has(en)) issue(page, 'unpaired translation');
  if ((html.match(/<h1\b/g) || []).length !== 1) issue(page, 'expected one h1');
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  if (!image?.startsWith(siteRoot + '/') || !files.has(image.slice(siteRoot.length))) issue(page, 'missing share image');
  for (const m of html.matchAll(/\s(?:href|src|poster)="([/#][^"]*)"/g)) {
    const raw = m[1];
    const url = new URL(raw, own);
    if (url.origin !== new URL(origin).origin || !url.pathname.startsWith(basePrefix + '/')) {
      issue(page, 'outside base path ' + raw); continue;
    }
    const ref = stripBase(url.pathname);
    if (htmlPages.has(ref)) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (id && !htmlPages.get(ref).includes(`id="${id}"`)) issue(page, 'missing target ' + raw);
    } else if (!files.has(ref)) issue(page, 'broken link ' + raw);
  }
}

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const urls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
if (urls.size < 47 || urls.size !== htmlPages.size) issue('sitemap', 'unexpected URL count');
for (const page of htmlPages.keys()) {
  if (!urls.has(siteRoot + page)) issue(page, 'not in sitemap');
}
const rss = fs.readFileSync(path.join(dist, 'rss.xml'), 'utf8');
const articles = [...htmlPages.keys()].filter(url => /^\/articles\/[^/]+\/$/.test(url));
if (!rss.includes('xmlns:content="http://purl.org/rss/1.0/modules/content/"') ||
    (rss.match(/<content:encoded>/g) || []).length !== articles.length) issue('RSS', 'missing namespace or article bodies');
for (const page of articles) {
  if (!rss.includes(`<link>${siteRoot}${page}</link>`) || !files.has(page + 'index.md')) issue(page, 'missing RSS entry or Markdown');
}
if (broken > 0) { console.error(`CI failed: ${broken} issues`); process.exit(1); }
console.log(`link check passed: ${pages.length} HTML pages, ${urls.size} sitemap URLs, ${articles.length} articles; verified links, anchors, language pairs, canonicals, share images and RSS`);
