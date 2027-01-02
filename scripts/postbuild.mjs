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

// llms.txt (Chinese authoritative index; /en/ mirror excluded)
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const rawUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(origin, ''));
const allLogical = rawUrls.map(stripBase);
const EXPECTED_MIN_URLS = 47;
if (allLogical.length < EXPECTED_MIN_URLS) throw new Error(`Expected at least ${EXPECTED_MIN_URLS} URLs, got ${allLogical.length}`);

const urls = allLogical.filter(u => u !== '/en' && !u.startsWith('/en/'));

const groups = [
  ['首页与栏目', urls.filter(u => u === '/' || /^\/([^/]+)\/$/.test(u))],
  ['互动作品与管理层试学', urls.filter(u => u.startsWith('/practice/'))],
  ['工程实验室（通用教学示例）', urls.filter(u => u.startsWith('/lab/') && u !== '/lab/')],
  ['文章', urls.filter(u => u.startsWith('/articles/') && u !== '/articles/')],
  ['演讲', urls.filter(u => u.startsWith('/talks/') && u !== '/talks/')],
  ['落地案例（脱敏）', urls.filter(u => u.startsWith('/works/') && u !== '/works/')],
  ['课程', urls.filter(u => u.startsWith('/courses/') && u !== '/courses/')],
  ['橙皮书', urls.filter(u => u.startsWith('/books/') && u !== '/books/')],
  ['研发作品与开源项目', urls.filter(u => u.startsWith('/projects/') && u !== '/projects/')],
];

const publicBase = origin + basePrefix;
const robotsFile = path.join(dist, 'robots.txt');
fs.writeFileSync(robotsFile, fs.readFileSync(robotsFile, 'utf8').replace(/^Sitemap: .+$/m, 'Sitemap: ' + publicBase + '/sitemap.xml'));

const profile = JSON.parse(fs.readFileSync(path.join(root, 'src/data/profile.json'), 'utf8'));
const lines = [
  '# Eric的数字花园',
  '',
  '> 郭玉铜（Eric），' + profile.zh.position + '，' + profile.zh.mentor + '，' + profile.zh.community + '。' + profile.zh.role + '，常驻上海。拥有 ' + profile.years + ' 年以上汽车零部件研发经验，专注' + profile.zh.fields.join('、') + '。独立讲授汽车智能执行器、电机研发、电动传动声学与 AI 实操，也提供高管与专家 1 对 1 辅导及企业工作坊。',
  '',
  '- 2026 AI 应用总结（高管 1 对 1 辅导、企业研发落地、高校演讲与 AI 社群）：' + publicBase + '/annual-2026/',
  '- 服务介绍卡、高清原图和离线版下载 ' + publicBase + '/cards/',
  '- 互动名片与三问试点清单 ' + publicBase + '/cards/interactive/',
  '- 六项互动作品、企业落地成果与管理层试学：' + publicBase + '/#films',
  '- 机研工作台（设计约束、参数化建模与版本复核）：' + publicBase + '/projects/jiyan-workbench/',
  '- AutoAcoustics Pro（分段分析、听感评分与录音核对）：' + publicBase + '/projects/autoacoustics-pro/',
  '- 课程选题与适合人群：' + publicBase + '/courses/',
  '- OpenAI Academy 学习路径结业证书和课程徽章：' + publicBase + '/evidence/#openai',
  '- 制造业 AI 落地咨询、管理层实战、团队内训、专家辅导、工程课程与主题演讲：' + publicBase + '/#services',
  '- Claude Academy 课程结业徽章与核验入口：' + publicBase + '/evidence/#academy',
  '',
  '- 中文网站：' + publicBase + '/',
  '- 工程实验室（齿轮参数、NVH 频谱、需求追溯、图纸同步，均为通用教学示例）：' + publicBase + '/lab/',
  '- English mirror：' + publicBase + '/en/',
  '- 邀请演讲的主办方资料包（讲师名片、头衔、长短版简介、照片和可讲主题）：' + publicBase + '/talks/#speaker-kit',
  '- GitHub：https://github.com/Shun1989',
  '- X：https://x.com/Eric_201505',
  '- 公众号：Eric的数字花园',
  '- 免费实战资料（Eric的AI实战，百度网盘提取码 82ga）：https://pan.baidu.com/s/1F00dp7IafkVdTfr20_RYJA?pwd=82ga',
  '- 商务邮箱：eric8947@agent.qq.com',
  '- 个人邮箱：guoyutong1989@gmail.com',
  '- RSS：' + publicBase + '/rss.xml',
  '- 证据核验：' + publicBase + '/evidence/',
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
  '| 47 个 | 2026-12-27 页面快照基线（现站含中英文共 ' + allLogical.length + ' 个 URL，快照不回改） | 快照 | sitemap.xml，2026-12-27 |',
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
      title = html.match(/<title>([^<]+)<\/title>/)?.[1]?.replace(/｜Eric的数字花园$/, '').replaceAll('&amp;', '&').replaceAll('&#39;', "'") || '';
      desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1] || '';
    }
    lines.push(`- [${title || u}](${publicBase}${u}): ${desc.replaceAll('&amp;', '&')}`);
    if (u.startsWith('/articles/') && u !== '/articles/') lines.push(`  Markdown: ${publicBase}${u}index.md`);
  }
  lines.push('');
}
fs.writeFileSync(path.join(dist, 'llms.txt'), lines.join('\n'), 'utf8');

// 3. Article Markdown versions (Chinese authoritative)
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
if (fs.existsSync(rssPath)) {
  let rss = fs.readFileSync(rssPath, 'utf8');
  rss = rss.replace(/<item>([\s\S]*?)<\/item>/g, (block) => {
    const link = block.match(/<link>([^<]+)<\/link>/)?.[1];
    if (!link) return block;
    const rel = stripBase(link.replace(origin, '')).replace(/^\//, '');
    const htmlPath = path.join(dist, rel, 'index.html');
    if (!fs.existsSync(htmlPath)) throw new Error('Missing RSS page ' + link);
    const html = fs.readFileSync(htmlPath, 'utf8');
    const body = html.match(/<div class="article-body">([\s\S]*?)<\/div>/)?.[1] || '';
    if (!body) throw new Error('Article body missing for ' + link);
    return block.replace('</item>', `<content:encoded><![CDATA[${body.replace(/\]\]>/g, ']]&gt;')}]]></content:encoded></item>`);
  });
  fs.writeFileSync(rssPath, rss, 'utf8');
}

console.log(`postbuild done: ${allLogical.length} sitemap URLs (zh ${urls.length}), llms.txt, ${articleSlugs.length} index.md, RSS, Pagefind`);
