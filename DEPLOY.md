# GitHub Pages 部署说明（Eric的数字花园 · Astro 5）

## 1. 当前线上部署方式

- 仓库：`Shun1989/Shun1989.github.io`（个人用户域仓库，根路径部署），线上地址 `https://shun1989.github.io/`。
- 分支：`main`。GitHub Actions 工作流 `.github/workflows/deploy.yml` 在 push 到 `main` 时自动构建并发布到 GitHub Pages。
- 发布流程：`npm ci` → `npm run build`（Astro 构建 + Pagefind 索引 + 生成 `llms.txt` 与文章 Markdown 镜像）→ `npm run check`（token、红线词、内链与 sitemap 三检）→ `upload-pages-artifact` → `deploy-pages`。
- 仓库根目录放的是源码而非静态文件，因此 GitHub 默认的 `pages-build-deployment` 若被触发会失败，这是已知现象，真正生效的是 `Build and Deploy`。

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
- 英文：在中文路径前加 `/en/`（`/en/`、`/en/works/`、`/en/articles/<slug>/`）。共 48 中文 + 48 英文 = 96 页。
- 页头 `EN / 中文` 按钮跳到当前页的对应语言 URL，并把选择写入 `localStorage['edc-lang']`；英文页内所有链接都带 `/en` 前缀，跨页浏览保持英文状态。
- 若希望 `sitemap.xml` 外链域名非默认域名，请在 workflow 或本地构建时设置 `SITE_ORIGIN`。

## 5. 本地开发、构建与检查

```bash
cd site
npm ci
npm run build     # 含 postbuild（Pagefind、llms.txt、文章 index.md、RSS 全文）
npm run check     # token + 红线词 + 内链/sitemap
npm run dev       # 本地预览
```

本地模拟项目子路径部署（预览时 `dist` 目录按 `/test-repo/` 子目录提供）：
```bash
BASE_PATH=/test-repo/ SITE_ORIGIN=https://example.github.io npm run build
BASE_PATH=/test-repo/ SITE_ORIGIN=https://example.github.io npm run check
```

## 6. 内容维护入口

- 站点基础信息、联系方式、二维码、视频、免费资源：`src/data/site.ts`
- 条目（案例、演讲、课程、橙皮书、项目）中文：`src/data/content.ts`，英文：`src/data/content-en.ts`
- 首页、导航、页脚、按钮等固定文案中英：`src/data/i18n.ts`、`src/data/pages-text.ts`
- 文章正文：中文 `src/content/articles/`，英文全文 `src/content/articles-en/`（两边按文件名 slug 对应）
- 视觉规范与 Token：`DESIGN.md`、`src/styles/tokens.css`、`src/styles/global.css`
