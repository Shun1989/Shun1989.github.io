# DESIGN.md — Eric的数字花园 设计系统（v2.0 深色仪器赛博风）

> 本文件是本站视觉与布局的唯一权威来源。任何新建或修改前端页面的动作，必须先读取本文件与 `~/.workbuddy/skills/frontend-design-guard/SKILL.md`，完成后实际渲染并截图验收。
>
> 版本：2.0 · 生效日期：2026-12-27 · 站点：`https://shun1989.github.io/` · 技术栈：Astro 5 静态站 + 原生 CSS（零第三方运行时、零外部字体/CDN）· 双语：`zh` 根路径 + `/en/` 镜像

v2.0 替代 v1.x 的纸白/陶土浅色「编辑档案」风格。变化的原因：品牌叙事转向「郭玉铜的工程 AI 实力」，用户明确要求成熟克制的赛博科技风与高质量动效。保留不变的部分：**IBM Carbon 2x Grid（8px mini unit）几何骨架、Carbon 间距刻度与字阶裁切、关键线对齐纪律、触控下限 48px、Token 单一来源与 CI 检查**。

---

## 1. 视觉语言：工程测量仪器，而不是霓虹灯管

赛博感来自「精密的工程系统正在运转」，不来自紫蓝渐变、霓虹描边或满屏粒子。

| 层面 | 规则 |
|---|---|
| 底色 | 深墨蓝黑 `--bg-0: #070c14`；交替区块 `--bg-1: #0b1320`；卡片 `--bg-2: #101b2c`；抬升面 `--bg-3: #152338` |
| 文字 | 一级 `--text-1: #edf3fa`、正文 `--text-2: #b4c4d8`、辅助 `--text-3: #8b9fb7`；正文对底色对比度 > 10:1 |
| 主强调（行动与品牌） | 品牌陶土信号橙 `--accent: #e8734a`；实心主按钮用橙底 + 深字 `--on-accent: #081320`（对比度约 5:1，避免橙底白字不达标）；hover 用 `--accent-hover: #f28a64` |
| 次强调（数据、刻度、信号） | 冷青 `--cyan: #62c8cf` 及其低透明底/线；只用于 kicker、刻度标签、链路节点、徽章，不与橙色争夺同一层级 |
| 线 | 1px `--line`（14% 蓝白）、强调线 `--line-strong`（28%）、青信号线 `--cyan-line`；卡片用细线分层，悬停抬升 `--lift-card`（-4px）并加深色环境阴影 `--elevation-1` |
| 圆角 | `--radius-xs: 2px`（按钮/标签/卡片）、`--radius-sm: 4px`（媒体框/面板）、`--radius-md: 8px`（弹窗面板）；不使用大圆角胶囊卡 |
| 字体 | 无外部字体下载：标题 `--font-display`（Inter / SF / 系统无衬线，700，字距 -.01em~-0.02em）、正文 `--font-body`、技术与数据 `--font-mono` |

---

## 2. 几何、间距、字阶与断点（沿用 Carbon）

- **8px mini unit**：间距全部取 `--space-1..13`（2/4/8/12/16/24/32/40/48/64/80/96/160px）；`.wrap` 最大宽 1312px（16 列 × 80 + 2×16），内边距 `--space-6`（24px）。
- **字阶（仅使用 tokens 中的字号）**：`--text-display` 60px（首屏 H1 桌面）、`--text-display-alt` 48px（首屏 H1 平板）、`--text-h1` 36px（内页 H1 / 首屏 H1 移动）、`--text-h2` 28px、`--text-h3` 20px、`--text-h4` 18px、`--text-metric` 36px（mono 快照数字）、正文 18/16/14px、标签 12px mono。
- **断点**：仅 Carbon 标准 `1055px`（Large 以下）与 `671px`（Small）两条媒体查询边界。`≥1056px`：首屏双列（1.12fr / .88fr）、卡片 2/3 列、TOC 显示；`672–1055px`：首屏单列、卡片 1 列（`card-grid` 在 `<1056` 变 1 列以保证移动可读，快照/步骤 2 列）、导航折叠为菜单；`<672px`：全部单列、首屏 H1 36px、页脚 1 列。
- **关键线**：`h1/h2`、导语、按钮、图片左边线全部对齐 `.wrap` 的左内边线；卡片底部信息用 `margin-top: auto` 对齐。

---

## 3. 动效规范（高质量但克制、性能可控）

| 动效 | 实现 | 参数 token |
|---|---|---|
| 首屏扫描线 | `.hero::after` 顶部细青线自上而下缓动循环（opacity 同时淡入淡出） | `--duration-scan: 12s` |
| 工程链路蓝图 | 右侧 `stage-frame` 内 SVG：旋转外圈刻度环（`transform-origin: center`）+ `stroke-dashoffset` 流动信号线 + 脉冲节点 | `--duration-orbit: 90s`、`--duration-signal: 6s`、`--duration-pulse: 3.2s` |
| 数据带 | `.ticker-track` 横向无缝 marquee（内容重复两份，`translateX(-50%)`），悬停暂停 | `--duration-marquee: 44s` |
| 滚动揭示 | `html.js .reveal` 初始 `opacity:0; translateY(24px)`，IntersectionObserver 加 `.in` 后归位；**无 JS 时内容始终可见** | `--transition-slow`（.7s 内），位移 `--reveal-shift` |
| 卡片高光 | 鼠标位置写入 `--mx/--my`（仅在 `pointer: fine` 与无 reduced-motion 时监听），`radial-gradient` 跟随，叠加边框变色与 `-4px` 位移 | `--lift-card: -4px`、`--transition-base: .3s` |
| 导航状态 | 滚动后加 `.scrolled` 提升不透明度；`:focus-visible` 青色描边；语言按钮青色描边悬停填充 | `--transition-fast: .18s` |

**硬规则**：
1. 动画只改 `transform` 与 `opacity`（`stroke-dashoffset` 仅用于一条小型 SVG 路径，成本可忽略）。
2. `prefers-reduced-motion: reduce` 下关闭全部动画与滚动平滑，`.reveal` 强制可见。
3. 不引入第三方动效库、不跑常驻 canvas 粒子循环（GPU/CPU 开销与移动端发热风险高）、不用打字机/count-up 冒充科技感。
4. 所有位移用 token（`vh`/`%` 比例值可用），`check-tokens.mjs` 保证 `global.css` 与 `.astro` 内联样式无硬编码 `px/rem`。

---

## 4. 组件与转化路径结构

- **首页 8 段转化叙事**（`NN / 08` 编号保留）：
  1. Hero：H1「把 AI 做成研发一线的工程能力」+ 英文镜像 + 定位与事实 + 主 CTA「看落地案例 / Explore case studies」、次 CTA「免费实战资料 / Free toolkit」与建联入口 + 右侧工程链路蓝图仪表 + 身份条（帅照缩略 + 姓名 + 公众号二维码 96px）。
  2. 可核验数字带（14 / 8 / 3 / 快照 47，注明快照日期与口径链接）。
  3. 能力三支柱（研发判断、AI 工程化、现场交付）+ 方法四步。
  4. 代表案例（6 个脱敏案例卡片 + 边界表格 + 第三方证据外链）。
  5. 现场与演示（峰会大图 + 演示链路四节点 + 2 段视频 + 现场照片说明）。
  6. 文章精选（10 篇）。
  7. 开源、橙皮书与三座独立站（主线 5 本橙皮书、8 项目、其他 3 本链接）。
  8. 合作与联系（三档转化 offer：企业内训与陪跑 / 研发流程 AI 咨询与落地 / 课程、模板与自学路径；联系卡含双邮箱、微信号复制、两张二维码、沟通前准备与安全提示；友链与资料索引入口）。
- **证据图规则（延续 v1.3）**：证据图用 `.detail-img` 完整显示，不用限高 `object-fit: cover` 裁掉大屏文字；现场照裁去其他人员与共享屏幕 UI，模糊可反查文字。
- **免费资源条**：`.free-resource` 深色面板版，保留提取码一键复制（`[data-copy]`）与外链 CTA。

---

## 5. 双语架构与状态一致性

- 中文页 URL 不变；英文镜像页在 `/en/` 下（48 × 2 = 96 页），`<html lang>` 分别为 `zh-CN` / `en`。
- 页头语言按钮显示「EN」（中文页）或「中文」（英文页），指向当前页面对应的另一语言路径；点击写入 `localStorage['edc-lang']`。
- 英文页所有站内链接（导航、卡片、页脚、面包屑、相关链接、资源链接）统一经 `L(path, 'en')` 加 `/en` 前缀，保证「切换一次后跨页浏览不掉回中文」；访问中文根首页且偏好为 `en` 时自动跳转 `/en/`（爬虫除外）。
- 所有固定界面文案集中在 `src/data/i18n.ts`，所有条目文案在 `content.ts`（中文重写）与 `content-en.ts`（英文）双份维护；文章有中文全文与英文全文两个内容集合（`articles` / `articlesEn`）。

---

## 6. GitHub Pages 路径与部署适配

- `astro.config.mjs`：`base: process.env.BASE_PATH || '/'`，`site: process.env.SITE_ORIGIN || 'https://shun1989.github.io'`。
- `src/lib/url.ts` 提供 `BASE`、`asset(path)`、`L(path, lang)`：用户域根部署时输出与原路径一致；项目仓库部署（`/repo/`）时，所有站内链接、图片、视频、清单、图标、Pagefind 资源（`window.__BASE__`）自动带仓库前缀。
- `.github/workflows/deploy.yml` 根据仓库名计算 `BASE_PATH`（`<owner>.github.io` → `/`，其余 → `/<repo>/`），并注入 `SITE_ORIGIN`。
- `sitemap.xml` 含全部 96 URL；`llms.txt` 与 `index.md` 仅按中文权威索引生成；`47` 为快照口径不回改，CI 使用 `EXPECTED_MIN_URLS = 47` 下限断言。

---

## 7. 变更流程与合规

1. 修改样式只写 `var(--token)`，新增 token 先改 `tokens.css` 并同步本文件。
2. `npm run build && npm run check`（token / 红线词 / 内链与 sitemap 三检）。
3. `visual_audit.mjs` 在 1440×900 / 768×1024 / 390×844 三视口对中英文关键页截图并逐张目视检查。
4. 文案去 AI 味：无破折号、无「不是…而是…」、无 AI 黑话，事实口径与红线词严格遵守 `check-redlines.mjs`。
