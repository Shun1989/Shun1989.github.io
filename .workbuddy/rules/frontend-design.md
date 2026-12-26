# 前端设计规则（本项目强制执行）

1. 新建或修改任何页面、组件、样式前，先完整读取 `DESIGN.md`、`src/styles/tokens.css` 与用户级技能 `~/.workbuddy/skills/frontend-design-guard/SKILL.md`。
2. 主设计体系：IBM Carbon 2x Grid + Expressive Type Set；补充 Atlassian 分组/节奏原则、Apple HIG 层级与自适应、Fluent 2 阴影与触控下限。
3. 所有间距、圆角、字号、行高、阴影、组件尺寸必须引用 `var(--token)`，禁止在 `tokens.css` 之外出现任意 px/rem 数值（`@media` 断点除外）。新增视觉值先改 `tokens.css` 并同步 `DESIGN.md`。
4. 每次改动后运行 `npm run build && npm run check`（token / 红线词 / 内链三检），再运行技能中的 `scripts/visual_audit.mjs`，对 1440×900、768×1024、390×844 三档视口实际渲染截图并逐张目视检查关键线、留白、层级、卡片对齐与移动端适配，发现问题自动修正后复检。
5. 未通过三检与三视口截图验收，不得推送部署。
