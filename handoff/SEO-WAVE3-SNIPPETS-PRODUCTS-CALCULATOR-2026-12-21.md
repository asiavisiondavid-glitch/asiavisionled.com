# Asia Vision (`asiavisionled.com`) 第三轮 SEO 增长与转化优化交接文档（A + B + C）

- **日期**：2026-12-21
- **基线分支**：`handoff/cloud-deploy`（`4a64821`，已含 PR #11、PR #12、PR #13、PR #14/15）
- **本轮工作分支**：`seo/wave3-snippets-products-calculator`（仅修改 `site-v2/` 对应页面与 `handoff/` 本文件，不碰 `main`）
- **交接对象**：David / Grok（审查并合并部署至 Netlify）

---

## 一、本轮解决的 3 大搜索数据痛点

基于 GSC 近 6 个月真实数据（`23,292` 展示 / `191` 点击，首页第 5–10 名 CTR 仅 `0.70%`，博客占 96% 展示而 13 个商业产品页仅 1% 展示）：

1. **A 项 — 问句查询精选摘要直答框 + 第 15–50 篇高潜力文章 CTR 与内链导流**
   - **10 篇高曝光问句与选型指南注入顶部直答摘要框（`.av-direct-answer`）**：在标题/目录下方插入 45–60 词核心工程结论 + 3 行场景参数速查表，专门抓取 Google 精选摘要（Featured Snippets）与 AI Overview 引用：
     - `blog/led-display-hotel-lobby-guide.html`（对应 `which display solution should a hotel choose for its lobby?` 248 展示 0 点击）
     - `blog/led-display-airport-signage-buying-guide.html`（对应 `what display types are best for concourses and entry gates?` 187 展示 0 点击）
     - `blog/led-display-total-cost-of-ownership.html`（对应 `dvled total cost of ownership` 191 展示 0 点击）
     - `blog/what-is-a-dvled-video-wall.html`（665 展示）
     - `blog/broadcast-studio-led-wall-buying-guide.html`（267 展示 0 点击）
     - `blog/led-display-hs-code-guide.html`（2,146 展示）
     - `blog/led-display-viewing-angle-guide.html`（595 展示）
     - `blog/led-display-conference-room-size-guide.html`（901 展示）
     - `blog/cob-vs-smd-vs-gob-encapsulation.html`（510 展示）
     - `blog/led-display-all-in-one-meeting-guide.html`（256 展示 0 点击）
   - **第 15–50 篇高展示潜力文章（共 36 篇）全面升级**：
     - 升级 `<title>`、`meta description`、`og:title`、`og:description`、`twitter:title`、`twitter:description` 与 `Article` JSON-LD；
     - 在 `.cta-box` 上方全部植入精准匹配的 **Recommended Asia Vision Hardware & Sizing Tools** 产品导流框（至此全站展示量 Top 50 博客已 100% 向 13 个商业产品页和计算器输送权重与访客）；
     - 为 Top 50 中原本缺失 `FAQPage` Schema 的 4 篇文章（`led-power-supply-guide`、`led-screen-brightness-guide`、`concert-led-screen-buying-guide`、`lemans-led-visual-innovation-case-study`）补齐 `FAQPage` JSON-LD。

2. **B 项 — 全部 13 个商业产品页（`/products/*.html`）升级为可排名的选型落地页**
   - 覆盖全部 13 个系列：`all-in-one`、`cob-cv-pro`、`rh-pro-cob`、`cob-ef`、`cob-eh-pro`、`cob-z`、`cob-zh`、`d-pro`、`e-pro`、`m-pro`、`r-pro`、`s-series`、`x-series`（同时清理了 `all-in-one` 标题与描述中残留的内部版本号 `V5.1`）；
   - 升级各产品页的商业词 `<title>` 与 `meta description`（明确封装工艺、间距范围、箱体规格、亮度/刷新率与深圳工厂 18 天交付卖点）；
   - 在 `Related Products` 上方新增原生 `.av-selection-guide` 模块：**场景与间距选型对照表（Application & Pixel Pitch Selection Guide）+ 3 条工程采购高频问答折叠面板（`<details>`）+ 关联深度技术指南与计算器入口**；
   - 为全部 13 个产品页注入合法的 **`FAQPage` JSON-LD**（无需虚构固定价格即可在搜索结果获得富摘要扩展空间，零违规风险）。

3. **C 项 — 选型计算器 `/led-display-calculator` Bug 修复与冲击首页强化**
   - **修复严重历史复制 Bug**：原 `led-display-calculator.html` 的 `<head>` 从 FAQ 页复制而来，`og:url` 误写成了 `https://asiavisionled.com/faq/`，`og:title` / `twitter:title` 误写成了 `FAQ — LED Display Frequently Asked Questions`，`keywords` 也是 FAQ 关键词——现已全部修正为计算器专属规范信息；
   - 注入 **`WebApplication`**（免费工程工具 Schema）+ **`FAQPage`** JSON-LD；
   - 在交互式计算器下方新增 **Standard 16:9 FHD & 4K LED Video Wall Sizing Chart（108" / 135" / 163" / 217" 标准 600×337.5mm 箱体阵列、1080p vs 4K 对应间距、推荐产品系列速查表）** + 选型计算 FAQ + 一键询盘按钮。

---

## 二、给 Grok 的部署前审查与上线验收清单

1. **确认 GitHub PR 上的 Netlify 自动检查（`Header rules` / `Redirect rules` / `deploy-preview`）全部绿灯 `SUCCESS`**。
2. **在 Deploy Preview 抽查 4 个代表页面**：
   - `/blog/led-display-hotel-lobby-guide`：确认目录下方新增深蓝左边框的 `Quick Engineering Answer` 摘要速查表排版美观；
   - `/blog/broadcast-studio-led-wall-buying-guide`：确认顶部直答框与底部橙色左边框 `Recommended Asia Vision Hardware & Sizing Tools` 导流框正常显示；
   - `/products/cob-cv-pro` 与 `/products/all-in-one`：确认标题中已无 `V5.1`，`Related Products` 上方新增的 `Application & Pixel Pitch Selection Guide` 选型表与 3 条可折叠 `Engineering & Procurement FAQ` 样式与整站统一；
   - `/led-display-calculator`：确认计算器交互功能正常，下方新增 16:9 尺寸速查表与 FAQ 正常显示，且源码 `og:url` 已修正为 `https://asiavisionled.com/led-display-calculator`。
3. **合并上线后**：
   - 运行一次 IndexNow 推送（提交本次更新的 URL 或全量 787 条规范 URL）；
   - 在 Google Search Console 顶部网址检查对 `/led-display-calculator`、`/products/all-in-one`、`/products/cob-cv-pro` 各点一次「请求编入索引」，加速新内容与 `FAQPage` Schema 生效。
