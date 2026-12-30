---
name: Eric Digital Garden
colors:
  primary: "#e8734a"
  on-primary: "#081320"
  secondary: "#62c8cf"
  background: "#070c14"
  on-background: "#edf3fa"
  surface: "#101b2c"
  on-surface: "#b4c4d8"
  outline: "#93a8c0"
  accent-hover: "#f28a64"
  subtle: "#8b9fb7"
  qr: "#ffffff"
  on-qr: "#1b2b40"
  wechat-ink: "#101f32"
  wechat-mark: "#68e1aa"
  wechat-text: "#f3f8ff"
  wechat-muted: "#bdd0df"
  positive: "#78d6a3"
  warning: "#e9b44c"
  panel: "#0b1320"
  steel-highlight: "#e0f6ff"
  steel-mid: "#7dabc9"
  steel-deep: "#26445c"
  copper-light: "#ffd2a1"
  copper-deep: "#8d3719"
typography:
  display-lg:
    fontFamily: "Inter, Segoe UI, Microsoft YaHei, sans-serif"
    fontSize: 64px
    fontWeight: "700"
    lineHeight: 74px
  body-md:
    fontFamily: "Segoe UI, Microsoft YaHei, sans-serif"
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 27px
spacing:
  unit: 8px
  gutter: 32px
  touch: 48px
rounded:
  sm: 2px
  md: 4px
  lg: 8px
---

# DESIGN.md · Eric的数字花园 v2.2

> 本文件是本站视觉与布局的唯一权威来源。任何新建或修改前端页面的动作，必须先读取本文件与 `~/.workbuddy/skills/frontend-design-guard/SKILL.md`，完成后实际渲染并截图验收。
>
> 版本：2.5 · 生效日期：2026-12-29 · 站点：`https://shun1989.github.io/` · 技术栈：Astro 5 静态站 + 原生 CSS（零第三方运行时、零外部字体/CDN）· 双语：`zh` 根路径 + `/en/` 镜像

v2.0 替代 v1.x 的纸白/陶土浅色「编辑档案」风格。变化的原因：品牌叙事转向「郭玉铜的工程 AI 实力」，用户明确要求成熟克制的赛博科技风与高质量动效。保留不变的部分：**IBM Carbon 2x Grid（8px mini unit）几何骨架、Carbon 间距刻度与字阶裁切、关键线对齐纪律、触控下限 48px、Token 单一来源与 CI 检查**。

---

## 1. 视觉语言：工程测量仪器，而不是霓虹灯管

赛博感来自「精密的工程系统正在运转」，不来自紫蓝渐变、霓虹描边或满屏粒子。

| 层面 | 规则 |
|---|---|
| 底色 | 深墨蓝黑 `--bg-0: #070c14`；交替区块 `--bg-1: #0b1320`；卡片 `--bg-2: #101b2c`；抬升面 `--bg-3: #152338` |
| 文字 | 一级 `--text-1: #edf3fa`、正文 `--text-2: #b4c4d8`、辅助 `--text-3: #8b9fb7`；正文对底色对比度 > 10:1 |
| 主强调（行动与品牌） | 品牌陶土信号橙 `--accent: #e8734a`；实心主按钮用橙底 + 深字 `--on-accent: #081320`（对比度约 5:1，避免橙底白字不达标）；hover 用 `--accent-hover: #f28a64` |
| 次强调（数据、刻度、信号） | 冷青 `--cyan: #62c8cf` 及其低透明底/线；只用于 kicker、刻度标签、工程图、徽章，不与橙色争夺同一层级 |
| 线 | 1px `--line`（14% 蓝白）、强调线 `--line-strong`（28%）、青信号线 `--cyan-line`；卡片用细线分层，悬停强调边框 |
| 圆角 | `--radius-xs: 2px`（按钮/标签/卡片）、`--radius-sm: 4px`（媒体框/面板）、`--radius-md: 8px`（弹窗面板）；不使用大圆角胶囊卡 |
| 字体 | 无外部字体下载：标题 `--font-display`（Inter / SF / 系统无衬线，700，字距 -.01em~-0.02em）、正文 `--font-body`、技术与数据 `--font-mono` |

## 1.1 日间模式（v2.5）

站点支持日夜两种配色。默认跟随系统设置，页头的太阳或月亮按钮可以手动切换，选择保存在 `localStorage['edc-theme']`。切回与系统相同的配色时删除保存值，重新跟随系统。实现方式是 `<meta name="color-scheme">` 加 `light-dark()`，`<head>` 里的一行内联脚本在首帧前读取保存值，避免闪白。不支持 `light-dark()` 的浏览器只显示夜间配色，并隐藏切换按钮。

| 角色 | 夜间 | 日间 | 日间对比度 |
|---|---|---|---|
| 底色 `--bg-0` / 卡片 `--bg-2` | `#070c14` / `#101b2c` | `#f5f7fa` / `#ffffff` | |
| 一级文字 `--text-1` | `#edf3fa` | `#0e1a2b` | 16.3:1 |
| 正文 `--text-2` | `#b4c4d8` | `#33465c` | 9.0:1 |
| 辅助 `--text-3` | `#8b9fb7` | `#52647b` | 5.6:1 |
| 主强调 `--accent` | `#e8734a`（深字） | `#b3461c`（白字 5.5:1） | 5.1:1 |
| 次强调 `--cyan` | `#62c8cf` | `#0b6c77` | 5.7:1 |
| AI 初判 `--amber` | `#e9b44c` | `#865700` | 5.8:1 |

实验室图纸的零件轮廓统一用 `--edge`。模型渲染、二维码白底及微信号深色条保留固有色。其他颜色在 `tokens.css` 中用 `light-dark(日间, 夜间)` 适配明暗。

---

## 2. 几何、间距、字阶与断点（沿用 Carbon）

- **8px mini unit**：间距全部取 `--space-1..13`（2/4/8/12/16/24/32/40/48/64/80/96/160px）；`.wrap` 最大宽 1312px（16 列 × 80 + 2×16），内边距 `--space-6`（24px）。
- **字阶（仅使用 tokens 中的字号）**：`--text-display` 60px（大字）、`--text-display-alt` 48px（首屏 H1 平板）、`--text-h1` 36px（内页 H1 / 首屏 H1 移动）、`--text-h2` 28px、`--text-h3` 20px、`--text-h4` 18px、`--text-metric` 36px（mono 快照数字）、正文 18/16/14px、标签 12px mono。
- **断点**：320–360px 仅收紧页头和按钮。主体使用 Carbon 标准 `1055px`（Large 以下）与 `671px`（Small）两条媒体查询边界。`≥1056px`：首屏双列（1fr / 1fr）、卡片 2/3 列、TOC 显示；`672–1055px`：首屏双列、卡片 1 列（`card-grid` 在 `<1056` 变 1 列以保证移动可读，摘要 2 列）、导航折叠为菜单；`<672px`：全部单列、首屏 H1 流式排版、页脚 1 列。
- **关键线**：`h1/h2`、导语、按钮、图片左边线全部对齐 `.wrap` 的左内边线；卡片底部信息用 `margin-top: auto` 对齐。

---

## 3. 动效与新变量

首页三个产品均默认展示整机，可切换到爆炸图。大图窗口与页面共用同一组图片和选中状态。只有默认的执行器整机图使用高加载优先级，其他视图按需加载。正文默认可见，键盘焦点使用青色轮廓。按钮与卡片交互过渡 180–200ms。

模型图来自工作区的 SOLIDWORKS 渲染输出，首页按对应设计记录展示参数，禁止把仿真与几何检查写成实测。实验室中的齿形、传动比、中心距和啮合频率由 `src/lib/engineering.ts` 单独计算。

新增绘图色为 --steel-highlight / --steel-mid / --steel-deep 与 --copper-light / --copper-deep。--text-dim 调亮为 #93a8c0。新增 --size-byline（64px 作者照）、--size-menu-icon（22px 图标）、--size-demo（960px 视频容器），首屏中文移动、英文移动、桌面字号分别使用 --hero-fluid、--hero-en、--hero-lg。具体值以 tokens.css 为准。
v2.5 新增 `--edge`（零件轮廓）、`--size-contact`、`--size-contact-qr`、`--size-kit-card`、`--size-opener`、`--size-theme-icon`，旧别名（`--paper`、`--card` 等）改为指向现行变量。
v2.3 新增 `--hero-xl`、`--hero-mobile`、材料色 `--mat-*`、`--amber` 系列、SVG 字号与标注圆半径 `--svg-*`、`--callout-*`，以及图表最小宽度 `--size-chart-min`。

## 4. 首页与转化路径

1. 首屏突出汽车零部件研发与 AI 应用双领域定位。个人经验、课程选题、实操作品和结业徽章各有独立入口。三组 SOLIDWORKS 模型渲染可切换整机与爆炸图，实验室保留独立教学参数。
   - 首屏之后依次为：7 个岗位对照表（每行链到对应练习）、工程实验室入口、四象限、研发现场、文章与资料、合作。
   - 四象限图片来自小红书 @刘老师说编程，原图裁去倒影后保存为 `vibe-coding-quadrants*.webp`。橙色框压在右下格，文字逐格说明四种结果，并把站主定位为带业务专家走到第四象限的人。
   - `/lab/` 收录齿轮参数与图纸联动、NVH 频谱异常峰复核、需求与试验异常追溯，以及模型与图纸同步检查（`/lab/#drawing-check`）。全部在浏览器计算，不上传数据。追溯与产品切换用原生单选加 `:has()`，不支持时退化为全部展开。
   - 关于页优先展示个人经历及相关作品，统计摘要置于后方。
2. 代表案例先给出深圳峰会现场与照片来源，再展示建模培训、团队内训和冠军辅导的具体问题。完整案例、交付物与公开边界保留在 /works/。
3. 实操文章、开源工具与手册做精选索引，全部资料从栏目页进入。数字与日期保留在来源入口和证据页。底部提供课程、咨询、演讲及公众号路径。
4. 文章页提供相关文章与订阅，案例详情提供清单和联系路径。联系与搜索使用原生 dialog。通用演示视频由用户主动播放。证据图按原始比例呈现，保留照片能证明的范围及来源。
5. 平板使用紧凑双列首屏，小于 672px 时为单列。页头在 1055px 及以下折叠。移动端触控保留 48px。
6. 联系流程（v2.5）：所有“联系我”入口打开同一个对话框。访客先选来意（交流需求、企业内训、流程咨询、邀请演讲、交换友链），对话框按来意和当前页面标题生成开场白，访客补全后复制发微信，或一键生成邮件。好友验证语也可以复制。入口用 `data-open-contact="<来意>"` 指定来意，用 `data-topic-label` 带上页面标题。文章、案例、课程、演讲和实验室详情页底部各有一条橙色左边框的行动条（`.cta-strip`）。
7. 演讲列表页底部是主办方资料包（`/talks/#speaker-kit`）：中英文讲师名片 `speaker-card-{zh,en}.jpg`（1080 × 1440）、讲师照片 `eric-portrait.jpg`、头衔、长短版简介和可讲主题，每段文字都能一键复制。名片与简介里的事实只取自站内已有数据。

首页、关于页和联系弹窗复用微信联系区。微信号使用固定墨蓝底和浅绿标记（--wechat-ink、--wechat-mark、--wechat-text、--wechat-muted），双码等大，白底不随主题反色。面板和复制按钮用 --size-wechat-panel、--size-wechat-copy，二维码用 --size-qr-card 和 --size-contact-qr，大图上限为 --size-qr-zoom 与 --size-render-zoom。

模型大图通过 --render-detail-width 切换到双倍宽度，允许滚动查看零件。

课程页用三个方向组织可讲选题。原生 details 展示听众、练习与成果，预约时带入课名。授课记录与可约选题分别展示。证据页引用 Claude Academy 课程结业徽章，按 PDF 附带的核验地址逐项关联。名片与分享图保留中英文两个版本，介绍主线为汽车零部件研发与 AI 应用。

## 5. 双语架构与状态一致性

- 中文页 URL 不变；英文镜像页在 `/en/` 下（54 × 2 = 108 页，含 4 个实验室页面与 8 个案例），`<html lang>` 分别为 `zh-CN` / `en`。
- 页头语言按钮显示「EN」（中文页）或「中文」（英文页），指向当前页面对应的另一语言路径；点击写入 `localStorage['edc-lang']`。
- 英文页所有站内链接（导航、卡片、页脚、面包屑、相关链接、资源链接）统一经 `L(path, 'en')` 加 `/en` 前缀，保证「切换一次后跨页浏览不掉回中文」；访问中文根首页且偏好为 `en` 时自动跳转 `/en/`（爬虫除外）。
- 所有固定界面文案集中在 `src/data/i18n.ts`，所有条目文案在 `content.ts`（中文重写）与 `content-en.ts`（英文）双份维护；文章有中文全文与英文全文两个内容集合（`articles` / `articlesEn`）。

---

## 6. GitHub Pages 路径与部署适配

- `astro.config.mjs`：`base: process.env.BASE_PATH || '/'`，`site: process.env.SITE_ORIGIN || 'https://shun1989.github.io'`。
- `src/lib/url.ts` 提供 `BASE`、`asset(path)`、`L(path, lang)`：用户域根部署时输出与原路径一致；项目仓库部署（`/repo/`）时，所有站内链接、图片、视频、清单、图标、Pagefind 资源自动带仓库前缀。
- `.github/workflows/deploy.yml` 根据仓库名计算 `BASE_PATH`（`<owner>.github.io` → `/`，其余 → `/<repo>/`），并注入 `SITE_ORIGIN`。
- `sitemap.xml` 含全部 96 URL；`llms.txt` 与 `index.md` 仅按中文权威索引生成；`47` 为快照口径不回改，CI 使用 `EXPECTED_MIN_URLS = 47` 下限断言。

---

## 7. 变更流程与合规

1. 修改样式只写 `var(--token)`，新增 token 先改 `tokens.css` 并同步本文件。
2. `npm run build && npm run check`（token / 红线词 / 内链与 sitemap 三检）。
3. `visual_audit.mjs` 在 1440×900 / 768×1024 / 390×844 三视口对中英文关键页截图并逐张目视检查。
4. 文案去 AI 味：无破折号、无「不是…而是…」、无 AI 黑话，事实口径与红线词严格遵守 `check-redlines.mjs`。
