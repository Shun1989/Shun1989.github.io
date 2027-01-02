# GitHub Pages 部署说明（Eric的数字花园 · Astro 5）

## 1. 当前线上部署方式

- 仓库：`Shun1989/Shun1989.github.io`（个人用户域仓库，根路径部署），线上地址 `https://shun1989.github.io/`。
- 分支：`main`。GitHub Actions 工作流 `.github/workflows/deploy.yml` 在 push 到 `main` 时自动构建并发布到 GitHub Pages。
- 发布流程：`npm ci` → `npm run build`（Astro 构建 + Pagefind 索引 + 生成 `llms.txt` 与文章 Markdown 镜像）→ `npm run check`（token、红线词、内链与 sitemap 三检）→ `upload-pages-artifact` → `deploy-pages`。
- 通过 Pages 设置中的 GitHub Actions 发布。检查本次提交的 Build and Deploy 工作流和实际线上页面。仓库根目录是 Astro 源码，不能直接作为静态站点发布。

## 2. 路径与 base 自动适配（可 fork 到任意仓库）

`astro.config.mjs` 支持两个环境变量：
- `BASE_PATH`：路径前缀，默认 `'/'`。项目仓库部署时必须以 `/` 开头、以 `/` 结尾（如 `'/my-site/'`）。
- `SITE_ORIGIN`：站点源站协议与域名，默认 `'https://shun1989.github.io'`。

`.github/workflows/deploy.yml` 已按仓库名自动计算：
- 仓库名 = `<owner>.github.io` → `BASE_PATH=/`，`SITE_ORIGIN=https://<owner>.github.io`
- 其他任意项目仓库（例如 fork 成 `<owner>/portfolio`）→ `BASE_PATH=/<repo-name>/`，`SITE_ORIGIN=https://<owner>.github.io`

页面内所有站内链接、图片、视频、下载清单、语言切换链接与 Pagefind 资源路径都经 `src/lib/url.ts` 的 `L()` 与 `asset()` 生成，会自动带上 `BASE_URL` 前缀。因此 fork 成项目仓库后，只需在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**，再 push 一次即可。

## 3. 自定义域名

1. 在仓库根目录 `public/` 新建 `CNAME` 文件，内容写你的域名（例如 `eric.example.com`）。
2. 设置 `SITE_ORIGIN=https://eric.example.com`、`BASE_PATH=/`（可在 workflow 的 `env` 里覆盖）。
3. DNS 加 CNAME 记录指向 `<owner>.github.io`。

## 4. 中英文 URL 结构

- 中文：原路径（`/`、`/works/`、`/works/<slug>/`、`/articles/<slug>/`）。
- 英文在中文路径前加 `/en/`。v4.2 共 64 个中文页面和 64 个英文页面，合计 128 个 URL（含 `/annual-2026/` 与 `/en/annual-2026/`）。每种语言包含六个 `/practice/<slug>/` 互动页。
- 页头 `EN / 中文` 按钮跳到当前页的对应语言 URL，并把选择写入 `localStorage['edc-lang']`；英文页内所有链接都带 `/en` 前缀，跨页浏览保持英文状态。
- 若希望 `sitemap.xml` 外链域名非默认域名，请在 workflow 或本地构建时设置 `SITE_ORIGIN`。

## 5. 本地开发、构建与检查

```bash
cd site
npm ci
npm run build     # 含 postbuild（Pagefind、llms.txt、文章 index.md、RSS 全文）
npm run check     # token + 红线词 + 内链/锚点/双语/分享图/RSS/sitemap
npm run dev       # 本地预览
```

本地模拟项目子路径部署（预览时 `dist` 目录按 `/test-repo/` 子目录提供）：
```bash
BASE_PATH=/test-repo/ SITE_ORIGIN=https://example.github.io npm run build
BASE_PATH=/test-repo/ SITE_ORIGIN=https://example.github.io npm run check
```

## 6. 内容维护入口

- 作品视频信息见 `src/data/films.ts`。站点基础信息、联系方式、二维码、通用视频、免费资源：`src/data/site.ts`。外部友链维护在 `SITE.friends`，自有站维护在 `SITE.links`。修改后检查中英文首页和 `/links/#friends`。
- 条目（案例、演讲、课程、橙皮书、项目）中文：`src/data/content.ts`，英文：`src/data/content-en.ts`
- 首页、导航、页脚、按钮等固定文案中英：`src/data/i18n.ts`、`src/data/pages-text.ts`
- 文章正文：中文 `src/content/articles/`，英文全文 `src/content/articles-en/`（两边按文件名 slug 对应）
- 视觉规范与 Token：`DESIGN.md`、`src/styles/tokens.css`、`src/styles/global.css`
- 首页三组整机与爆炸图使用 `public/images/models/` 和 `src/components/ProductAnatomy.astro`。模型参数、复核说明和四象限文案在 `src/data/lab.ts`。实验室计算使用 `src/lib/engineering.ts` 中独立的教学参数，修改时分别核对。
- 个人定位和经验年限在 `src/data/profile.json`。对照 `src/data/speaker.ts`、`scripts/postbuild.mjs`、双语名片和分享图检查同步情况。
- 选题在 `src/data/syllabi.ts`，徽章及官方核验链接在 `src/data/academy.json`。微信联系区共用 `src/components/WeChatPanel.astro`。


## 7. v4.0 发布检查

- Node 22 与 npm ci 沿用现有工作流。构建顺序为 Astro、Pagefind、全文 RSS 和 Markdown，最后运行 npm run check。
- RSS 使用 content 命名空间。页面地址、canonical、语言切换、订阅、sitemap 与分享图须使用相同来源和路径前缀。
- 公开页面只取 dist。两张分享图位于 public/images/share-zh.png 与 share-en.png。195 秒视频使用带双语步骤的版本，封面同源。
- 修改首页信息时同步核对 src/data/i18n.ts、src/data/site.ts 和分享图。更改站点页面数时同步修订证据页的实际数量，保留 47 页的历史快照。
- 上线后测试首页 56 秒视频、内训邮件主题、微信页签、DVP 中英文搜索以及 /links/#free 提取码。
- 检查首页三个案例均可在整机与爆炸图间切换，放大后可切换与查看 2× 细节。另测 `/lab/` 四个练习、首页 `#quadrant` 四象限及双语分享图。
- 课程页有 3 类共 8 个选题，咨询时带入课名。证据页的 12 枚 Claude Academy 课程结业徽章各自指向核验页。检查中英文讲师名片、主题切换、手机端加微信和二维码放大。
- 首页 `#services` 的六项服务分别指向企业咨询、管理层实战、团队内训、专家辅导、专业工程课和主题演讲。检查对应咨询来意、视频咨询入口及页头微信入口。核对 `/evidence/#openai` 中 3 张路径结业证书和 14 枚课程徽章的核验链接、签发日期和有效期。凭证仅用网页展示版，原始证件、成绩单和压缩包不入库。
- v2.4 新增两篇脱敏案例：`/works/manufacturing-rd-ai-rollout-desensitized/`、`/works/domain-expert-ai-coaching-desensitized/`，以及两份清单 `/checklists/rd-ai-rollout.txt`、`/checklists/expert-coaching.txt`。案例详情支持分节 `table`。
- 红线检查读取站点根目录的 `.redlines.local.txt`（已忽略，不入库）。该文件列出不得公开的企业、人员和网址。换电脑部署时没有这份文件，检查仍会通过，但只覆盖公开词表。

## 8. 互动作品与资料

- 首页展示制造业 AI 咨询与实战培训。管理层试学区模拟发货判断须区分完工 1,000 件和放行 820 件。企业案例的项目数按团队填报，学员反馈和课堂模拟分开描述。
- `/#films` 是六件作品的稳定入口。两种语言共用 `src/data/practice.ts`、`src/components/views/PracticeView.astro` 和 `src/practice/`，英文文案在 `src/practice/english.json`。检查 enterprise、executive、8d、coaching、jiyan、acoustics 六条路径及对应英文页。
- `public/practice-files/` 中有 20 项静态资源。`/links/#practice-files` 提供八份中文资料，英文镜像也使用原文件。影片节选与完整版分开，完整版在 `/projects/jiyan-workbench/` 和 `/projects/autoacoustics-pro/`。检查两段合成样音、播放与暂停、章节跳转和下载。
- 两种语言的首页及 `/links/#friends` 均须保留鸿渐Space、鸿枫 hongmaple、小山学堂三条友链。新友链目标是 `https://xueai.miyang.cn/slides/home.html`。
- 对外只发布静态构建结果。不得带入可编辑影片工程、客户原件、私有词表、聊天记录或交接包。


## 9. v4.0 上线重点

核对首页现场图、56 秒演示、三条证据链接、作品筛选、管理试学、三问推荐和开场白。两种语言均支持下载现场生成的纯文本清单，六个独立互动页支持切换任务。新增两对服务卡路由，原有地址保持不变。工作流仅发布 dist，设计对比册、工作台和交接文件不入库。

## 10. 服务介绍卡与互动名片

新增 /cards/ 与 /cards/interactive/，英文在路径前加 /en/。静态文件位于 public/cards，包含四张原图、一个可独立运行的中文 HTML 和只含这五份文件的 ZIP。交互页从同一 HTML 提取展示内容与交互，改用站内 WebP。单独下载的 HTML 保留内嵌资源，不计入 126 个正式页面，链接检查单独核对其原件。修改原件时必须同步刷新 ZIP、在线适配、文案与哈希。不要在此目录放交接 ZIP 或内部推广稿。复制和转发只使用公开名片 URL，不附带访客草稿、试点选项或地址参数。
