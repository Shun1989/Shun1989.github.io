// DESIGN.md 硬约束：禁止在 tokens.css 之外写死间距、圆角、字号、阴影与组件尺寸
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const TOKENS_PATH = path.join(ROOT, 'src/styles/tokens.css');
const tokensSrc = fs.readFileSync(TOKENS_PATH, 'utf8');
const defined = new Set([...tokensSrc.matchAll(/(--[a-z0-9-]+)\s*:/g)].map(m => m[1]));

const errors = [];
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = walk(path.join(ROOT, 'src'));
const rawUnit = /\b\d+(?:\.\d+)?(?:px|rem)\b/g;

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split(/\r?\n/);

  lines.forEach((line, i) => {
    const ln = i + 1;

    // tokens.css 是唯一允许定义数值的地方（媒体查询断点与变量定义）
    if (rel === 'src/styles/tokens.css') return;

    // CSS 文件：跳过 @media 断点行
    if (rel.endsWith('.css') && /^\s*@media\b/.test(line)) return;

    // .astro 内联样式：只检查 style="..." 片段
    let segments = [line];
    if (rel.endsWith('.astro')) {
      segments = [...line.matchAll(/style="([^"]*)"/g)].map(m => m[1]);
      if (!segments.length) return;
    }

    for (const seg of segments) {
      for (const m of seg.matchAll(rawUnit)) {
        if (m[0] === '0px' || m[0] === '0rem') continue;
        errors.push(`${rel}:${ln} 硬编码 ${m[0]} → 必须使用 DESIGN.md 中的 token（${seg.trim().slice(0, 90)}）`);
      }
    }

    // 检查 var(--x) 是否已定义
    for (const m of line.matchAll(/var\((--[a-z0-9-]+)/g)) {
      if (!defined.has(m[1])) errors.push(`${rel}:${ln} 未定义 token ${m[1]}`);
    }
  });
}

if (errors.length) {
  console.error(`token check failed: ${errors.length} violation(s)`);
  for (const e of errors.slice(0, 40)) console.error('  ' + e);
  process.exit(1);
}
console.log(`token check passed: ${defined.size} tokens defined, zero hardcoded values`);
