# Antigravity -> Grok 交接说明（ES / PT-BR / DE 三语网站重构 + 307 篇新博客草稿）

- **日期**：2026-12-15
- **工作分支**：`antigravity/locale-structure-from-en`
- **基线提交**：`origin/handoff/cloud-deploy`（`75e9300`）
- **状态**：仅推送至工作分支 `antigravity/locale-structure-from-en`，**未合并至 `handoff/cloud-deploy` 或 `main`，未触发线上部署**，供 Grok / David 审核后接手发布。

---

## 一、已可直接审核发布的网站页面（`site-v2/`）

全部按英文主版 1:1 克隆 HTML 结构，仅替换可见文案；英文原页与中文 `/zh/` 页面均未改动。

1. **阶段 1 — 已上线三语博客结构整改（549 页）**
   - 博客列表：`site-v2/{es,pt,de}/blog/index.html`（3 页，带回英文 `blog-hero`、分类筛选 `filter-bar`、图文卡片 `ui-card--article`、mega menu，仅展示该语种已上线文章）。
   - 博客文章：`site-v2/{es,pt,de}/blog/*.html`（每语种 182 篇，共 546 篇）。
   - 逐篇对齐对应英文页壳体（`38×3` `av-p2`、`131×3` 无 body class、`13×3` 英文缺同名文章套用 `av-p2` 模板），保留 `canonical` 与 `noindex: false`，补齐顶部主图、目录、作者区、CTA、相关文章与脚本；0 处残留 `locale-draft`/`locale-prose`，0 断图，0 禁用图（`通用首图2` / `通用首图3`）。
   - 相关提交：`b0dff4c`（4 页样板）、`3f08cc6`（其余 545 页）。

2. **阶段 2 — 三语非博客核心页面（66 页）**
   - 范围：`site-v2/{es,pt,de}/` 下每语种 22 页（首页 `index.html`、`products-v2.html`、13 个 `products/*.html`、`about.html`、`contact.html`、`factory/index.html`、`cases/index.html`、`faq/index.html`、`led-display-calculator.html`、`404.html`）。
   - 首页保留英文 11 区块、4 列产品卡及 `#hero-demo` + `/js/av-unfold.js`；未恢复 WHY 区固定光柱/压暗层或 3D 圆环；未新增 `T-Pro` 或三语 `search.html`。
   - 联系人统一仅保留 `David · Co-Founder`（`+86-172-7666-5558`），0 旧联系人（`Cassie` / `Danny HK`）。
   - 相关提交：`8cfd807`。

3. **阶段 4 — 站点地图（未发布）**
   - `site-v2/sitemap.xml` 已补齐 546 条已上线三语博客文章 URL（总计 1,337 条，XML 校验通过）。
   - 相关提交：`493dd9f`。

---

## 二、阶段 3 新翻译博客 Markdown 草稿库（307 篇 × 3 = 921 份）

存放于本目录 `handoff/locale-drafts-es-pt-de-2026-12-15/`（位于 `site-v2/` 发布目录之外，不会被直接当作线上页面公开索引）：

- `es/`：307 份 `.md`
- `pt-BR/`：307 份 `.md`
- `de/`：307 份 `.md`
- `manifest.json`：307 篇三语齐全 slug 总清单
- `remaining_en_slugs.json`：剩余未译英文博客全量有序清单（索引 `0–167` 已在本目录完成；索引 `168–494` 共 **327 篇** 待后续批次继续）

### 质量与合规校验结果（921 份全量 0 项 QA 错误）
- 全部为合法分行 YAML（`---` 围栏），四道草稿门禁齐全：`noindex: true`、`hreflang: none`、`review_status: draft`、`not_for_indexing: true`。
- 完整保留英文原文结构、表格、清单、FAQ、图注（图片路径重写为 `/blog/images/`）、文末交付/校验矩阵、作者简介与 CTA。
- 站外链接全部加 `rel="nofollow"`，站内链接及 `wa.me/8617276665558` 保持无 nofollow。
- 事实口径与红线：成立年份 `2021`（`ISO 9001:2015` 认证）、`8 条 IC + 7 条 SMT`、`订单确认后 18 天工厂发出`、`NovaStar`、`Class 10,000` 洁净室、`3 年质保`、户外标准 `4,000–5,500 cd/m²`（超标处标待确认/定制上限）、仅 `David · Co-Founder`、0 `T-Pro`、0 欧葡词（`aluguer`/`contacto`/`ecrã`/`controlo`）、德语正式 B2B `Sie`（0 `LED-Bildschirm`）。

### 给 Grok 的上线提示
- `site-v2/` 内的 549 篇博客页 + 66 个核心页 + `site-v2/sitemap.xml` 已套好英文 HTML 结构，审核通过后可直接按发布流程合入并上线。
- 本目录内 307 篇 `.md` 草稿如需转为线上三语文章页，请**务必套用对应英文文章 `site-v2/blog/<slug>.html` 的 HTML 骨架**，不要再生成 `locale-draft` 文字页，上线前再按发布门禁去除草稿标记并同步更新对应语种博客列表与 `sitemap.xml`。
- 云盘内原有的 3 组重复稿（12 月 8 日 22:54 vs 22:55）及 9 篇已译未进仓库稿件均未触碰，仍待 David 最终确认。
