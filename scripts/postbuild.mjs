import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const dist = path.join(root, 'dist');

// 1. Pagefind index
const r = spawnSync('npx', ['pagefind', '--site', 'dist'], { stdio: 'inherit', shell: true });
if (r.status !== 0) throw new Error('pagefind failed');

// 2. llms.txt (machine-readable index from sitemap)
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace('https://shun1989.github.io', ''));
// 47 是 2026-12-27 快照基线，只作下限；快照后新增页面不回改快照数字。
const EXPECTED_MIN_URLS = 47;
if (urls.length < EXPECTED_MIN_URLS) throw new Error(`Expected at least ${EXPECTED_MIN_URLS} URLs, got ${urls.length}`);

const groups = [
  ['首页与栏目', urls.filter(u => u === '/' || /^\/([^/]+)\/$/.test(u))],
  ['文章', urls.filter(u => u.startsWith('/articles/') && u !== '/articles/')],
  ['演讲', urls.filter(u => u.startsWith('/talks/') && u !== '/talks/')],
  ['落地案例（脱敏）', urls.filter(u => u.startsWith('/works/') && u !== '/works/')],
  ['课程', urls.filter(u => u.startsWith('/courses/') && u !== '/courses/')],
  ['橙皮书', urls.filter(u => u.startsWith('/books/') && u !== '/books/')],
  ['开源项目', urls.filter(u => u.startsWith('/projects/') && u !== '/projects/')],
];

const lines = [
  '# Eric的数字花园',
  '',
  '> 郭玉铜（Eric）｜研发 AI 探路者 · 上海。把 AI 用进研发一线，把验证过的流程做成资产。本站是三座独立站的母站与创造档案，收录文章、演讲、课堂、脱敏落地案例、课程、橙皮书与开源项目。',
  '',
  '- 网站：https://shun1989.github.io/',
  '- GitHub：https://github.com/Shun1989',
  '- X：https://x.com/Eric_201505',
  '- 公众号：Eric的数字花园',
  '- 商务邮箱：eric8947@agent.qq.com',
  '- 个人邮箱：guoyutong1989@gmail.com',
  '- RSS：https://shun1989.github.io/rss.xml',
  '- 证据核验：https://shun1989.github.io/evidence/',
  '',
  '引用本站数字时，请一并注明口径（快照，统计日期 2026-12-27，来源 GitHub API users/Shun1989 与本地资产盘点）与出处。涉及具体企业的内容一律脱敏。',
  '',
  '## 关键数字',
  '',
  '| 数字 | 说明 | 口径 | 出处 |',
  '|---|---|---|---|',
  '| 14 个 | 原创 GitHub 仓库 | 快照 | GitHub API users/Shun1989，2026-12-27 |',
  '| 8 本 | 开源橙皮书 | 快照 | GitHub 橙皮书仓库清单，2026-12-27 |',
  '| 3 座 | 自有独立站 | 快照 | qiyanagent.org.cn / qiyanagent.cn / autodevai.cn，2026-12-27 |',
  '| 47 个 | 本站静态页面 | 快照 | sitemap.xml，2026-12-27 |',
  '',
];

for (const [name, list] of groups) {
  lines.push(`## ${name}`, '');
  for (const u of list) {
    const htmlPath = path.join(dist, u.replace(/^\//, ''), 'index.html');
    let title = '';
    let desc = '';
    if (fs.existsSync(htmlPath)) {
      const html = fs.readFileSync(htmlPath, 'utf8');
      title = html.match(/<title>([^<]+)<\/title>/)?.[1]?.replace(/｜Eric的数字花园$/, '') || '';
      desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1] || '';
    }
    lines.push(`- [${title || u}](https://shun1989.github.io${u}): ${desc}`);
    if (u.startsWith('/articles/') && u !== '/articles/') lines.push(`  Markdown: https://shun1989.github.io${u}index.md`);
  }
  lines.push('');
}
fs.writeFileSync(path.join(dist, 'llms.txt'), lines.join('\n'), 'utf8');

// 3. Article Markdown versions
const srcArticles = path.join(root, 'src', 'content', 'articles');
const articleSlugs = urls.filter(u => u.startsWith('/articles/') && u !== '/articles/').map(u => u.split('/')[2]);
for (const slug of articleSlugs) {
  const src = path.join(srcArticles, slug + '.md');
  const dstDir = path.join(dist, 'articles', slug);
  if (!fs.existsSync(src)) throw new Error('Missing article source: ' + src);
  fs.mkdirSync(dstDir, { recursive: true });
  fs.copyFileSync(src, path.join(dstDir, 'index.md'));
}

// 4. RSS full content
const rssPath = path.join(dist, 'rss.xml');
let rss = fs.readFileSync(rssPath, 'utf8');
rss = rss.replace(/<item>([\s\S]*?)<\/item>/g, (block) => {
  const link = block.match(/<link>([^<]+)<\/link>/)?.[1];
  if (!link) return block;
  const rel = link.replace('https://shun1989.github.io/', '');
  const htmlPath = path.join(dist, rel, 'index.html');
  if (!fs.existsSync(htmlPath)) return block;
  const html = fs.readFileSync(htmlPath, 'utf8');
  const body = html.match(/<div class="article-body">([\s\S]*?)<\/div>/)?.[1] || '';
  if (!body) return block;
  return block.replace('</item>', `<content:encoded><![CDATA[${body.replace(/\]\]>/g, ']]&gt;')}]]></content:encoded></item>`);
});
fs.writeFileSync(rssPath, rss, 'utf8');

console.log(`postbuild done: ${urls.length} URLs, llms.txt, 10 index.md, full RSS, Pagefind`);
