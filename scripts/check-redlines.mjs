import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const targets = [path.join(root, 'dist'), path.join(root, 'src')];
const exts = new Set(['.html', '.txt', '.xml', '.md', '.json', '.js', '.mjs', '.css', '.astro', '.ts', '.svg']);
const WORDS = ['座椅','滑轨','调角器','头枕','腰托','靠背','坐垫','Brose','博泽','领科汇智','爱可森','SD35','尾门电撑杆','RB40','降薪','失业','焦虑','报价单金额',
  '发泡','面套','腿托','安全带','二排','先遣队','onrender','feishu.cn'];
const WHITELIST = ['某汽车零部件企业研发 AI 负责人'];
// Names that must never appear publicly stay in an untracked local file, so the public repo does not list them.
const LOCAL = path.join(root, '.redlines.local.txt');
if (fs.existsSync(LOCAL)) WORDS.push(...fs.readFileSync(LOCAL, 'utf8').split(/\r?\n/).map(w => w.trim()).filter(w => w && !w.startsWith('#')));

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (exts.has(path.extname(ent.name))) out.push(p);
  }
  return out;
}

let hits = 0;
for (const dir of targets) {
  for (const file of walk(dir)) {
    let text = fs.readFileSync(file, 'utf8');
    for (const w of WHITELIST) text = text.split(w).join('');
    for (const w of WORDS) {
      if (text.includes(w)) {
        console.error(`REDLINE HIT: ${w} in ${path.relative(root, file)}`);
        hits++;
      }
    }
  }
}
if (hits > 0) { console.error(`CI failed: ${hits} redline hits`); process.exit(1); }
console.log('redline check passed');
