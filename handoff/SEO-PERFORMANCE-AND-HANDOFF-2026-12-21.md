# Asia Vision (`asiavisionled.com`) 搜索表现分析与 SEO 第二轮优化交接文档

- **日期**：2026-12-21
- **基线分支**：`handoff/cloud-deploy`（`0cb6565`，已含 PR #11、PR #12、PR #13）
- **本轮工作分支**：`seo/ctr-and-technical-v2`（仅改动 `site-v2/` 与 `handoff/` 本文件，不碰 `main`）
- **交接对象**：David / Grok（审查并合并部署至 Netlify）

---

## 一、2026-12-21 双端站点地图抓取与索引最新进展（已执行）

1. **Google Search Console（`sc-domain:asiavisionled.com`）**
   - **站点地图重提**：`https://asiavisionled.com/sitemap.xml` 已于 `Dec 21, 2026` 重新提交，状态 `Success`，最后读取 `Dec 21, 2026`，发现网址 `787` 个。
   - **索引覆盖率显著提升（对比 12-10 基线）**：
     - **已编入索引（Indexed）**：从 `552` 页提升至 **`617` 页（+65 页）**；
     - **已发现 - 尚未编入索引**：从 `243` 页下降至 **`215` 页（-28 页）**；
     - **平均搜索排名**：从 12 月初的 `~14` 位提升至 12-17 ~ 12-19 的 **`8.8 – 10.1` 位**。
2. **Bing Webmaster Tools & IndexNow**
   - **站点地图重提**：`https://asiavisionled.com/sitemap.xml` 已于 `12/21/2026` 点击 `Re-submit`（发现网址 `787` 个，0 错误、0 警告）。
   - **IndexNow 全量推送**：2026-12-21 再次拉取线上 `787` 个唯一规范网址推送至 `api.indexnow.org`，返回 `HTTP 200 OK`；Bing 后台 `IndexNow` 面板确认 `URLs submitted in last 10 hours: 787`。
   - **必应搜索表现（12-15 导入后首份数据）**：近 5 天已产生 `213` 次展示、`7` 次点击，平均 CTR **`3.29%`**，平均排名 **`5.27 – 5.82`**。

---

## 二、GSC 近 6 个月搜索表现深度分析（`2026-06-20 ~ 2026-12-19`）

- **总点击**：`191` ｜ **总展示**：`23,292` ｜ **平均 CTR**：`0.82%`
- **有展示页面数**：`604` 页 ｜ **查询词数**：`868` 个
- **月度趋势**：7 月 `911` 展示 → 10 月 `5,399` → 11 月 `9,438`（75 点击）→ 12 月前 19 天 `5,929`（折算全月约 `9,700` 展示，32 点击）。

### 核心瓶颈诊断

1. **70% 的展示已在 Google 第一页（第 5–10 名 `16,145` 次展示），但 CTR 仅 `0.70%`（正常水平应为 2%–5%）**
   - 典型案例：`/blog/led-display-hs-code-guide` 排名 `7.57`、展示 `2,146` 次，点击仅 `9` 次（CTR `0.42%`），原因是原标题 *"How to Find the Heading"* 没有给出买家想看的 `8528 / 8531 / 8524 / 8529` 税号对照与箱体/模组差异钩子。
2. **流量高度集中在博客（96% 展示），商业产品页几乎无自然承接（仅 1% 展示）**
   - `/blog/*` 贡献 `23,394` 次展示 / `157` 次点击，而 `/products/*` 15 个页面合计仅 `235` 次展示 / `4` 次点击，`/led-display-calculator` `210` 展示 / `0` 点击，`/contact` `154` 展示 / `0` 点击。
3. **线上 `/blog/*.html` 仍返回 `HTTP 200` 导致重复 URL 分流（线上实测确认）**
   - GSC 导出中有 `27` 个 `.html` 结尾地址（如 `/blog/saudi-led-display-importer-guide.html`）仍在获得展示；此前 `_redirects` 缺少新批次博客的 `.html -> 干净 URL` `301!` 规则，且含 `/*.html` 无效中段通配符及 `/* /404.html 404` 之后的死规则。
4. **PR #12 / PR #13 合入后新浮现的细节问题**
   - 新增了 `6` 处 `/es|pt|de/products/` 404 链接与 `4` 处 `/products/`、`/zh/products/` 301 内链；
   - PR #13 修复博客列表路径后，新浮现出 `65` 篇全站仅 `1` 条内链的英文长尾博客。

---

## 三、本分支（`seo/ctr-and-technical-v2`）已落地的代码修复

### 1. `_redirects` 全量 `.html` 301 规范化与兜底顺序修正（`site-v2/_redirects`）
- 为全站所有非 `index.html` 页面补齐显式一对一 `<path>.html -> <clean-path> 301!` 规则（新增 **`1,226` 条**，覆盖全部英文及多语言博客、`/products/all-in-one.html` 等）；
- 移除 Netlify 不支持的 `/*.html` 中段通配符（4 条），补齐 `/es|pt|de/products` 与 `/es|pt|de/products/` → `/<lang>/products-v2 301!`（6 条）；
- 将 `/* /404.html 404` 严格移至文件最后一行，确保前面所有 301 规则 100% 生效。

### 2. 清理 PR #12 新增死链与补强 65 篇单内链博客
- 修复 10 个 HTML 文件中的 `/es|pt|de/products/`（404）和 `/products/`、`/zh/products/`（301）内链，直接指向 `/products-v2`；
- 为新浮现的 `65` 篇单内链英文博客注入按主题匹配的 `Related Technical Guides` 模块（覆盖 `132` 个博客文件，新增 `244` 条上下文内链），使全站单内链博客再次降至 **`0`**。

### 3. 14 篇 Google 首页高曝光、低 CTR 文章的 Title/Meta 升级 + 产品选型导流框
针对以下 14 篇已排进 Google 前 11 名但 CTR 偏低的核心文章，同步升级了 `<title>`、`meta description`、`og:title`、`og:description`、`twitter:title`、`twitter:description` 与 `Article` JSON-LD（保留 URL 与正文 H1 不变），并在 `.cta-box` 上方插入原生样式的 **Recommended Asia Vision Hardware & Sizing Tools** 导流框，精准导流至对应产品系列（`COB CV-PRO`、`All-In-One`、`R-PRO`、`RH-PRO COB`、`D-PRO`、`M-PRO`、`S Series`、`COB EH-PRO`、`COB Z`、`X Series`）及 `/led-display-calculator`：

1. `blog/led-display-hs-code-guide.html`（2,146 展示，排名 7.6）
2. `blog/led-display-conference-room-size-guide.html`（901 展示，排名 8.4）
3. `blog/led-display-camera-flicker-guide.html`（887 展示，排名 11.1）
4. `blog/led-display-viewing-angle-guide.html`（595 展示，排名 7.2）
5. `blog/led-display-contrast-ratio-guide.html`（547 展示，排名 10.5）
6. `blog/cob-vs-smd-vs-gob-encapsulation.html`（510 展示，排名 5.8）
7. `blog/led-fashion-runway-guide.html`（451 展示，排名 6.7）
8. `blog/led-display-cb-certification-guide.html`（445 展示，排名 10.9）
9. `blog/led-display-airport-signage-buying-guide.html`（413 展示，排名 4.6）
10. `blog/led-display-hotel-lobby-guide.html`（384 展示，排名 4.2）
11. `blog/led-vs-traditional-billboard.html`（357 展示，排名 10.7）
12. `blog/how-to-choose-led-display-supplier-china-2026.html`（348 展示，排名 9.9）
13. `blog/led-hotel-hospitality-buying-guide.html`（319 展示，排名 6.7）
14. `blog/led-display-cabinet-size-guide-2026.html`（318 展示，排名 6.5）

---

## 四、给 Grok 的部署前审查与上线验收清单

1. **检查 Netlify Deploy Preview 状态**：
   - 确认 GitHub PR 上的 `Redirect rules`、`Header rules` 与 `deploy-preview` 状态均为 `SUCCESS`。
2. **预览站 / 上线后抽查 4 个 URL**：
   - `curl -I https://<host>/blog/saudi-led-display-importer-guide.html` → 应返回 `301` 跳转至 `/blog/saudi-led-display-importer-guide`（不再返回 `200`）；
   - `curl -I https://<host>/blog/led-display-hs-code-guide.html` → 应返回 `301` 跳转至 `/blog/led-display-hs-code-guide`；
   - `curl -I https://<host>/es/products/` → 应返回 `301` 跳转至 `/es/products-v2`；
   - 打开 `/blog/led-display-hs-code-guide` 与 `/blog/led-display-hotel-lobby-guide`，确认新的 `<title>` 和页面底部橙色左边框的 `Recommended Asia Vision Hardware & Sizing Tools` 模块排版正常。
3. **上线后提交**：
   - 合并发布后，在 GSC 的 `Page with redirect`（上次因 `.html` 和旧规则残余显示 `Failed`）可再次点击 `Validate Fix`；
   - 将更新后的 14 篇核心文章通过 IndexNow 推送一次（直接运行全量 IndexNow 脚本即可）。
4. **待 David 确认的下一阶段业务项（暂未在代码中擅自修改）**：
   - **品牌实体一致性**：目前 `Organization` Schema 中 `foundingDate` 为 `"2015"`，而部分博客作者简介写 `founded 2021`（仓库另有历史 PR #3 待裁定），且 `sameAs` 数组为空。请 David 确认官方统一成立年份及 LinkedIn / YouTube / Facebook 主页链接后再全站统一写入。
