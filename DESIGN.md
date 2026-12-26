# DESIGN.md — Eric的数字花园 设计系统

> 本文件是本站视觉与布局的唯一权威来源。任何新建或修改前端页面的动作，必须先读取本文件与 `~/.workbuddy/skills/frontend-design-guard/SKILL.md`，完成后实际渲染并截图验收。
>
> 版本：1.3 · 生效日期：2026-12-27 · 站点：`https://shun1989.github.io/` · 技术栈：Astro 5 静态站 + 原生 CSS

---

## 1. 六套官方规范核查与选型

全部数值来自官方文档实抓（2026-12-27），不凭记忆推断。

| 规范 | 栅格 | 间距基数 / 刻度 | 断点 | 视觉层级 | 与本站适配度 |
|---|---|---|---|---|---|
| **IBM Carbon** | 2x Grid，8px mini unit；320/4列、672/8列、1056/16列、1312/16列、1584/16列；padding 16px，gutter 32px | `$spacing-01`–`$spacing-13`：2/4/8/12/16/24/32/40/48/64/80/96/160 px | 320 / 672 / 1056 / 1312 / 1584 | IBM Plex；Productive `-01` 与 **Expressive `-02`** 两套，后者明确面向长文与编辑型设计；字号公式 `Xn = Xn-1 + (INT[(n-2)/4]+1)*2`，从 12px 起 | **最高**。本站是编辑型创造档案，不是中后台或原生 App；Carbon 的 8px 几何、固定关键线、表达型字阶与留白纪律完全对口 |
| **Atlassian** | 8px 基数，语义化邻近/节奏/视觉微调原则 | `space.0`–`space.1000`：0/2/4/6/8/12/16/20/24/32/40/48/64/80 px | 未给统一 web 断点 | Atlassian Sans/Mono，rem 制；标题 XXL 32/36 至 XXS 12/16，正文 16/24、14/20、12/16 | **高（作为原则补充）**。邻近分组、节奏、光学调整三条原则直接吸收；自有字体不套用 |
| **Apple HIG** | 平台 Layout Guide / Safe Area，无固定 web 栅格 | 未给 web 数值刻度 | Size Classes（Compact / Regular） | 按相对重要性排序、对齐与缩进表达层级、渐进披露、Dynamic Type 自适应 | **中（作为原则补充）**。视觉层级与自适应文字原则吸收；无 web token 表 |
| **Microsoft Fluent 2** | 12 列列栅格（columns / gutters / margins），4 种网格模型 | 4px 基数：0/2/4/6/8/10/12/16/20/24/28/32/36/40/48/52/56 px | 320 / 480 / 640 / 1024 / 1366 / 1920 | Segoe UI；Caption 10/14 至 Display 68/92；六档阴影 `$shadow2`–`$shadow64` | 中。工程纪律强，但偏企业产品密度；仅吸收阴影位移/模糊分级与 44×44 触控下限 |
| **Material Design 3** | 自适应列栅格 + Rulers 对齐线 | 密度/断点联动间距系统（官方文档未给固定数值表） | Compact <600、Medium 600–839、Expanded 840–1199、Large 1200–1599、Extra-large ≥1600 dp | 色调表面与状态层，强调 Material 动效 | 中低。分组/节奏/负空间原则好，但色调分层与本站纸感讲义风冲突 |
| **Ant Design** | 24 栅格，基数 8，画板 1440 | 8 倍数模度 | xs<576、sm≥576、md≥768、lg≥992、xl≥1200、xxl≥1600、xxxl≥1920 | 面向中后台的信息密度 | 低。24 栅格与企服密度不适用于个人阅读型站点 |

### 选定结论

**主体系：IBM Carbon Design System（2x Grid + Expressive Type Set）**
**补充原则：Atlassian 布局原则（邻近、节奏、光学调整）+ Apple HIG 视觉层级与自适应原则 + Fluent 2 阴影分级与触控下限**

理由：
1. 本站是「编辑型创造档案」，核心动作是长文阅读、证据核验与公众号扫码，Carbon 的 **Expressive 字阶** 明确为长文与编辑型页面设计，Productive 字阶才服务于密集工作台。
2. Carbon 2x Grid 的 **8px mini unit** 让间距、组件尺寸、留白、栅格宽度共用一套几何，能一次性消灭此前 CSS 中 3px / 22px / 56px / 68px / 0.86rem 等任意值。
3. Carbon 的 **key lines（关键线）** 与 Atlassian 的「按邻近分组、按留白排序」组合，正好对应本站首页 8 段叙事与 47 页统一左对齐基线。
4. 品牌资产不替换：保留纸白 `#f5f4ed`、陶土 `#b85235`、藏蓝 `#1b365d` 与 LXGW WenKai ZJ 标题字体，Carbon 提供的是**几何与字阶骨架**，不是 IBM 配色与 IBM Plex 字体。

---

## 2. 关键规则提取（带官方出处）

### 2.1 栅格布局（Carbon 2x Grid）
来源：`https://carbondesignsystem.com/guidelines/2x-grid/overview/`

- **mini unit = 8px**：margin、padding 与固定盒尺寸一律取 8px 的整数倍。
- **断点与列数**：

| 断点 | 宽度 | 列数 | 列宽 | Padding | Margin |
|---|---|---|---|---|---|
| Small | 320px | 4 | 25% / 80px | 16px | 0 |
| Medium | 672px | 8 | 12.5% / 80px | 16px | 16px |
| Large | 1056px | 16 | 6.25% / 64px | 16px | 16px |
| X-Large | 1312px | 16 | 6.25% / 80px | 16px | 16px |
| Max | 1584px | 16 | 6.25% / 96px | 16px | 24px |

- **Gutter**：相邻盒 margin 各 16px，合计 32px；紧密相关内容可用无 gutter 网格。
- **比例约束**：固定盒尺寸尽量采用 1:1、2:1、2:3、3:2、4:3、16:9。
- **关键线（Key lines）**：多个对象必须落在同一条水平或垂直基线上；文字紧贴 padding 边缘，不压在 padding 上。

本站落地：`.wrap` 最大宽度取 Carbon X-Large 网格总宽 **1312px**（16×80 + 2×16），左右外边距 16px（Small/Medium）→ 24px（Large 及以上）。卡片网格按 16 列切分：3 列（每卡约 5 列 + gutter）、2 列（每卡 8 列）、4 列（每卡 4 列）。

### 2.2 间距刻度（Carbon Spacing Scale）
来源：`https://carbondesignsystem.com/building-blocks/foundations/spacing/overview/`

`$spacing-01` = 2px，`02` = 4px，`03` = 8px，`04` = 12px，`05` = 16px，`06` = 24px，`07` = 32px，`08` = 40px，`09` = 48px，`10` = 64px，`11` = 80px，`12` = 96px，`13` = 160px。

使用规则：
- 组件内部用 `$spacing-01`–`$spacing-05`（2–16px）；组件之间用 `$spacing-05`–`$spacing-08`（16–40px）；区块之间用 `$spacing-09`–`$spacing-12`（48–96px）。
- 允许 `center`、`auto`、`gutter` 三种非 token 布局值；百分比只用于 50% / 33.3% / 100% 这类比例划分。
- **禁止刻度外数值**；断点处允许跳一档（如桌面 24px → 移动 16px），但仍须落在刻度上。

### 2.3 组件对齐规则
- Carbon：所有盒边缘对齐关键线；标题与正文共用同一左基线；图片、徽章、按钮左缘对齐。
- Atlassian：按相似性分组（同类元素用同一间距）、按邻近性分组（相关元素更近）、用尺度与留白建立顺序、保持稳定节奏，必要时用刻度和光学微调修正视觉平衡。
- Fluent 2：对象居中对齐、文本左对齐；基线对齐决定垂直节奏；Web/iOS 最小触控目标 44×44px。
- Apple HIG：按阅读顺序把最重要内容放在顶部与起始侧；用对齐表达关联、用缩进表达从属；用渐进披露降低首屏密度。

### 2.4 视觉层级
**字体（Carbon Expressive 字阶裁切）**
来源：`https://carbondesignsystem.com/building-blocks/foundations/typography/overview/`

Carbon 字阶从 12px 起，按公式递增：12 / 14 / 16 / 18 / 20 / 24 / 28 / 32 / 36 / 42 / 48 / 54 / 60 / 68 / 76 / 84 / 92 px。字重只用 Light 300 / Regular 400 / Semibold 600（本站标题沿用已定 700 粗体，正文 400，标签 600/700）。

本站角色映射（仅使用下表字号，不得新增）：

| Token | px / rem | 行高 | 字重 | 用途 |
|---|---|---|---|---|
| `--text-display` | 48 / 3rem | 1.15 | 700 | H1 桌面（首页站名） |
| `--text-h1` | 36 / 2.25rem | 1.2 | 700 | H1 移动 / 页头大标题 |
| `--text-h2` | 28 / 1.75rem | 1.3 | 700 | 区块标题 |
| `--text-h3` | 20 / 1.25rem | 1.4 | 700 | 卡片标题、小节标题 |
| `--text-h4` | 18 / 1.125rem | 1.45 | 700 | 次级标题、导语 |
| `--text-metric` | 36 / 2.25rem | 1.15 | 700 | 快照数字 |
| `--text-body-lg` | 18 / 1.125rem | 1.75 | 400 | 文章正文、Hero 定位句 |
| `--text-body` | 16 / 1rem | 1.75 | 400 | 默认正文 |
| `--text-body-sm` | 14 / 0.875rem | 1.6 | 400 | 卡片描述、表格、次要信息 |
| `--text-caption` | 12 / 0.75rem | 1.5 | 600 | 徽章、kicker、脚注、二维码标签 |

**颜色（品牌锁定，对比度经核验）**

| Token | 值 | 用途 |
|---|---|---|
| `--paper` | `#f5f4ed` | 页面底色 |
| `--paper-2` | `#ebe8dc` | 区块交替底色、表头、引用底 |
| `--card` | `#fffdf8` | 卡片表面 |
| `--ink` | `#1b365d` | 一级文字、链接、页头与页脚底色、主按钮 |
| `--ink-soft` | `#26303c` | 正文文字 |
| `--clay` | `#b85235` | 强调色、eyebrow、标签、关键线 |
| `--clay-soft` | `#f3e4dd` | 陶土徽章底 |
| `--ink-tint` | `#e4eaf2` | 藏蓝徽章底 |
| `--green-tint` / `--green-ink` | `#e4efe7` / `#2e6b46` | 状态徽章（已发布 / 开源） |
| `--border` | `#d8d4c5` | 1px 分隔线、描边 |
| `--muted` | `#6b6b63` | 二级文字 |
| `--on-ink` | `#fffdf8` | 深色底上的文字 |
| `--on-ink-muted` | `#b9c2d0` | 页脚次要文字 |

正文 `#26303c` 对 `#f5f4ed` 对比度 > 10:1；`--clay` 对纸白约 4.7:1，满足 WCAG AA 正文要求；`--muted` 仅用于非关键辅助信息。

**Elevation（Carbon 平面为主 + Fluent 阴影分级）**
Carbon 用 1px 描边和留白分层，不滥用阴影；本站保留纸感「硬偏移」作为品牌签名，弹层采用 Fluent 的柔和分级：

| Token | 值 | 用途 |
|---|---|---|
| `--elevation-0` | `none` | 默认、卡片、表格 |
| `--elevation-1` | `8px 8px 0 var(--paper-2)` | 肖像、Hero 主图（8px mini unit 偏移） |
| `--elevation-2` | `0 4px 16px rgba(27,54,93,.12)` | Hero 浮动二维码（对应 Fluent `$shadow16`） |
| `--elevation-3` | `0 16px 48px rgba(27,54,93,.22)` | 建联弹窗、搜索浮层（对应 Fluent `$shadow64`） |

**圆角（半 mini unit 刻度，禁用其他值）**：`--radius-0: 0`、`--radius-xs: 2px`（徽章、输入框、代码块）、`--radius-sm: 4px`（卡片、按钮、视频容器）。

### 2.5 留白原则
- Carbon：留白用于分隔区块、制造焦点；局部可以密集，整页不可拥挤；高重要元素周围留更多空间。
- Atlassian：小间距 0–8px 用于组件内；中间距 12–24px 用于卡片内；大间距 32–80px 用于页面区块。
- Apple HIG：用负空间与容器分组，用渐进披露控制首屏密度。
- 本站执行：区块上下 padding 64px（桌面）/ 48px（移动）；区块标题与内容之间 24px；卡片内边距 24px；卡片间距 16px 或 24px；正文段落 16px；表格单元 12px 16px。

### 2.6 响应式断点（Carbon 2x Grid 标准）
本站仅在 Carbon 标准断点处切换，不发明 900px / 560px 这类任意断点：

| 名称 | 条件 | 列数 | 主要变化 |
|---|---|---|---|
| Small | 320px–671px | 4 | 单列；导航折叠；快照 1 列（<672 时 2 列）；卡片 1 列 |
| Medium | 672px–1055px | 8 | 卡片 2 列；步骤/快照 2 列；Hero 仍单列 |
| Large | 1056px–1311px | 16 | Hero 双列；三卡网格；TOC 显示；目录双列/三列 |
| X-Large | ≥1312px | 16 | 容器到 1312px；margin 24px；保持 16 列关键线 |
| Max | ≥1584px | 16 | 容器仍锁 1312px，不无限拉伸阅读宽度 |

正文阅读宽度上限 `68ch`，防止长行降低可读性（Fluent 2 Manuscript grid 原则）。

---

## 3. Design Tokens 单一来源

全部 token 定义在 `site/src/styles/tokens.css`，由 `global.css` 引入。**禁止在组件、页面或内联样式里写死间距、圆角、字号、阴影与组件尺寸。**

### 3.1 间距（Carbon spacing scale）
`--space-1: 2px` · `--space-2: 4px` · `--space-3: 8px` · `--space-4: 12px` · `--space-5: 16px` · `--space-6: 24px` · `--space-7: 32px` · `--space-8: 40px` · `--space-9: 48px` · `--space-10: 64px` · `--space-11: 80px` · `--space-12: 96px` · `--space-13: 160px`

### 3.2 栅格与尺寸（8px mini unit）
`--unit: 8px` · `--wrap: 1312px` · `--gutter: 32px` · `--page-margin: 16px`（≥1056px 时 24px）· `--border-width: 1px` · `--size-control-sm: 32px` · `--size-control: 40px` · `--size-touch: 48px`（Carbon 6×8，高于 Fluent 44px 触控下限）· `--size-control-lg: 48px` · `--size-header: 64px` · `--size-brand-mark: 32px` · `--size-toc: 192px` · `--size-qr-card: 152px` · `--size-hero-qr: 144px` · `--size-reg-mark: 16px` · `--size-signal: 8px` · `--size-figure-max: 560px` · `--size-detail: 864px` · `--size-faq: 784px` · `--size-fact-label: 160px` · `--size-overlay: 624px` · `--size-portrait: 340px`

v1.1 新增语义 token：`--grid-line`（工程栅格线色）、`--transition-base`（.25s）、`--duration-signal`（6s）。

### 3.3 排版、圆角、阴影、颜色
见 §2.4 四张表。字体栈：`--font-display: 'LXGW WenKai ZJ', ... serif`；`--font-body: -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif`；`--font-mono: ui-monospace, ... monospace`。

---

## 4. 合规检查（CI 硬约束）

`site/scripts/check-tokens.mjs` 在每次 `npm run build` / `npm run check` 时扫描：

1. `src/styles/*.css` 与 `.astro` 内 `<style>`：除 `tokens.css` 的定义行外，禁止出现任意 `px` / `rem` 数值（允许 `0`、`1px` 边框、`100%`、`auto`、媒体查询断点值）。
2. `.astro` 模板内联 `style="..."`：允许 `var(--...)`、`flex`、`grid`、`minmax`、`ch`、`0`、`auto`、`100%`，禁止任意 `px`/`rem` 字号与间距。
3. 仍执行原有 `check-redlines.mjs`（雇主红线词）与 `check-links.mjs`（47 页零死链）。

违反任一规则即构建失败，不允许用 `!important` 或临时硬编码绕过。

---

## 5. 变更流程（每次前端改动必须执行）

1. 读取本 `DESIGN.md` 与 `~/.workbuddy/skills/frontend-design-guard/SKILL.md`。
2. 只用 §3 的 token 写样式；新增视觉需求先评估是否能由现有 token 组合实现，确需新增时先改 `tokens.css` 并同步本文件。
3. 运行 `npm run build && npm run check`，确认 token、红线、内链三检全过。
4. 用本地预览服务 + 无头浏览器实际渲染改动页面，分别在 **1440×900（Large/X-Large）**、**768×1024（Medium）**、**390×844（Small）** 截图。
5. 逐项检查：关键线对齐、留白节奏、标题/正文/辅助文字层级、卡片等高与标签对齐、移动端无横向溢出、二维码可扫与尺寸一致、表单/按钮触控区域 ≥44px。
6. 发现问题立即回到样式修正并重新截图，直到三档视口全部通过，再推送部署。

---

## 6. v1.1 工程档案表现层（2026-12-27）

目标：专业感、阅读牵引、友好交互、AI 技术感、个人品牌，且不得引入紫蓝渐变、并排图标卡、打字机/canvas 星座/count-up 等通用 AI 审美。

1. **Hero 身份条取代浮动贴片**：删除 `.hero-qr` 绝对定位白卡与 `--elevation-2` 阴影。肖像改为 4:3 编辑式裁切，四角注册角标（`--size-reg-mark`，`mix-blend-mode: difference` 保证任意底色可见）；下方 `.identity-plate` 为 `border-top: 4px var(--ink)` 的图注条，左侧人物身份、右侧 144px 方形二维码与 mono 标签，全部落在 Carbon 关键线上。整组用 `--elevation-1` 纸感硬偏移，`--size-figure-max: 560px` 约束单列视口。
2. **工程栅格底纹**：`.hero::before` 以 `--space-10`（64px = 8×mini unit）为单元、`--grid-line` 为线色，向底部线性 mask 淡出；不使用渐变色块。
3. **章节编号统一**：首页 8 段统一 `NN / 08 · 标题`，`.eyebrow` 改 mono 并加 4px 陶土方标，形成阅读阶梯。
4. **现场演示链路**：`.pipeline` 以 4 节点 mono 轨道可视化「需求文档 → 3D 建模 → 2D 出图 → CAE 检查」真实链路，`--duration-signal` 驱动 8px 陶土信号点沿线移动；`prefers-reduced-motion` 全局停播。移动端转 2×2 网格并移除轨道线。
5. **交互与品牌**：全局 `:focus-visible` 陶土描边；按钮/卡片/图标按钮统一 `--transition-fast` / `--transition-base` 反馈；Ctrl/⌘+K 与 `/` 唤起站内搜索（按钮带 `aria-keyshortcuts`）；页头 `E/` 方章与页脚 4px 陶土顶线作为品牌签名。

---

## 7. v1.2 免费资源条（2026-12-27）

新增对外免费分享的实战资料入口，落在 `/links/` 页顶部的 `.free-resource`，并在首页 Hero 与页脚「证据与订阅」给出入口。不新增页面，47 页快照口径与 sitemap 保持不变。

1. **几何**：`border-top: var(--space-2) solid var(--clay)` 陶土顶线 + `--elevation-1` 纸感硬偏移；`.free-item` 为 `1fr auto` 双列，右侧领取区以 1px 分隔线与左侧文案分栏；`≤671px` 转单列、分隔线改到顶部。全部对齐 Carbon 关键线，不使用浮层、悬浮阴影与负边距。
2. **层级**：`FREE RESOURCES · 免费资源` eyebrow → `FREE / 001` mono 编号 → `--text-h2` 标题 → `--text-body-sm` 说明 → `--text-caption` 托管说明；右侧 `提取码 / CODE` mono 标签 + `--text-h3` 等宽码值 + 主按钮。
3. **交互**：提取码复用 `[data-copy]` 一键复制与 `[data-copied]` 反馈，触控目标 `--size-touch = 48px`；网盘链接 `rel="noopener" target="_blank"`，按钮 `white-space: nowrap`；`scroll-margin-top: var(--space-12)` 避免固定页头遮挡锚点。
4. **Token**：本版未新增任何 token，完全由既有 85 个 token 组合实现；资源数据集中在 `src/data/site.ts` 的 `freeResources`，页面只负责渲染。
5. **口径**：只描述可核验事实（资源名、托管方、提取码、领取方式），不编造文件清单、体积、有效期；文件由第三方托管，本站仅作外链引用。

---

## 8. v1.3 证据图与案例口径（2026-12-27）

新增第 6 个脱敏落地案例（AI 业务场景提效挑战赛冠军辅导），并由此固化两条规则。

1. **证据图脱敏流水线**：原图 8000×6000 → 编辑式裁切（裁去画面左侧其他人员、共享屏幕提示条、显示器品牌字样与右侧墙面开关）→ 对可能反查主办方的文字与系统水印做局部高斯模糊 → 缩到 1600px 宽 WebP（quality 84，约 133 KB）。人脸由原图贴纸遮挡，不二次生成人脸、不做 AI 修复。**保留**大屏赛名与名次原文作为可核验证据；模糊只落在文字本身，不越界破坏人物轮廓与奖牌。复核手段是带坐标网格的放大图，不靠缩放后的目测坐标。
2. **三层口径**：图像证据 / 本人陈述（未附第三方旁证）/ 本站已公开方法框架，三层必须分开写，不把陈述包装成事实，不把框架说成企业内部工具清单，不写效率百分比、前后对比条、参赛人数与报价。冠军只记为一次外部评审结果，不换算成可推广收益。
3. **快照纪律**：47 页是 2026-12-27 快照基线，按统计日期记录、不随日常改动推算。新增案例页计入 sitemap 与全文检索，但 `site.ts` 快照、`ARCHIVE 47 PAGES`、证据页与 llms.txt 关键数字均不回改；`check-links.mjs` 与 `postbuild.mjs` 的 47 由等值断言改为**下限断言**，保留「每个 sitemap URL 必须构建」的硬校验。证据页与搜索提示改不含页面数的表述。
4. **Token**：本版未新增 token，新案例页复用 `DetailPage` / `EntryCard` / `cover-img` / `ReviewBox` / `CrossLinks` 既有组件与 token。

---

## 9. 官方出处清单（2026-12-27 实抓）

- Apple HIG Layout: https://developer.apple.com/design/human-interface-guidelines/layout
- Material Design 3 Breakpoints: https://m3.material.io/foundations/layout/breakpoints/overview
- Material Design 3 Grids & spacing: https://m3.material.io/foundations/layout/grids-spacing/overview
- Microsoft Fluent 2 Layout / Typography / Elevation: https://fluent2.microsoft.design/layout/ · https://fluent2.microsoft.design/typography/ · https://fluent2.microsoft.design/elevation/
- IBM Carbon 2x Grid / Spacing / Typography: https://carbondesignsystem.com/guidelines/2x-grid/overview/ · https://carbondesignsystem.com/building-blocks/foundations/spacing/overview/ · https://carbondesignsystem.com/building-blocks/foundations/typography/overview/
- Atlassian Spacing / Typography: https://atlassian.design/foundations/spacing · https://atlassian.design/foundations/typography
- Ant Design 布局 / Grid: https://ant.design/docs/spec/layout-cn · https://ant.design/components/grid-cn
