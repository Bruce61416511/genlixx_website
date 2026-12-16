# 金俐奇官网 · 待办清单（GEO 结构化数据）

> 来源：2026-12-15 全站结构化数据审查（21 个页面 + 组件）。
> 状态图例：`[x]` 已完成并构建验证 · `[ ]` 待办 · `[~]` 挂起（等外部输入/决定）。

---

## 已完成

- [x] **P1 — 全站 JSON-LD 页面级 URL 统一带尾斜杠**
  - 问题：canonical / sitemap 全部带 `/`，但 JSON-LD 的 `url` / `item` 不带，同一实体出现两个官方 URL，不利于实体归一。
  - 处理：页面级 `url`、BreadcrumbList 的 `item`、ItemList 的产品 `url` 全部补 `/`；图片 / PDF / og / llms.txt 等资源 URL 与 Organization 的 `@id` 未动。
  - 涉及文件：`BaseLayout.astro`、`index.astro`、`about.astro`、`contact.astro`、`faq.astro`、`reports.astro`、`learn/index.astro`、`products/index.astro`、`products/[slug].astro`、`products/kefir-berry.astro`、`components/SimpleProduct.astro`。
  - 验证：`npm run build` 通过；构建产物反向扫描确认无遗漏。

- [x] **P3 — 文章作者署名与结构化数据对齐**
  - 问题：可见署名「金俐奇营养师」与 JSON-LD 的 author（仅 `@id` 指向组织）不一致。
  - 处理：`learn/[slug].astro` 的 author 改为独立 `Person` 节点（`@id: /#author-nutritionist`，`name: 金俐奇营养师`，`worksFor → #organization`）；publisher 仍引用组织正本；顺带给 `authorCredential` 接线（有值输出 `jobTitle`，当前未填）。
  - 验证：构建产物中 author 节点正确输出。

### 2026-12-16 GEO 增强项（用户拍板 1/2/3/4/6 全做，5 等链接）

- [x] **Organization 补 `logo`**：`BaseLayout.astro` 的 `orgSchema` 加 ImageObject（`apple-touch-icon.png`，180×180）；不用横条字标。
- [x] **WebSite 实体合流**：`index.astro` 的 WebSite 正本加 `'@id': /#website`；`products/index.astro` 的 `isPartOf` 改为 `{ '@id': ... }` 引用，不再内联 WebSite。
- [x] **`contact.astro` 补 `description`**：直接复用页面 meta 的 `description` 变量。
- [x] **`learn/index.astro` 的 BlogPosting 摘要补全**：补 `author`（引用 `#author-nutritionist`）与 `dateModified`（`updatedDate ?? pubDate`，与详情页同写法）。
- [x] **首页「40+ 项专利技术」补归属注**：给 `facts` 该条加 `sub: '专利技术归属合作方'`，复用数据条已有的 `{f.sub && ...}` 渲染，零结构改动；与 about 页「专利归合作方，不列为品牌方自有资产」口径一致。
- 验证：`npm run build` 通过 24 页，逐页核对 `dist/` 中 JSON-LD 与 canonical。

---

## 挂起

- [~] **P2 — 雪莲菌营养信息单位口径冲突**（按用户决定暂不处理）
  - 位置：`src/pages/products/kefir-berry.astro` 的 `nutrition` schema（约 43–51 行）。
  - 现状：`servingSize: '100mL'` + `calories: '228 kJ'`，而 228 来自检测报告 WT2026060565「能量 228 kJ/100g」（每 100g 实测）；llms.txt 亦写 228 kJ/100g。等于在结构化数据里断言「每 100mL 含 228kJ」，是未经核实的 g↔mL 换算；且 `calories` 填 kJ 不符合 schema.org 卡路里语义。
  - 阻塞原因：雪莲菌新瓶子的刻度尚未定义。
  - 解锁后做法：刻度确定后，若按 mL 标注则用实测换算值并注明，否则 `servingSize` 改 `100g`；`calories` 字段改用符合语义的能量写法（或去掉整段 `nutrition`，页面已有真文字营养表可抓取）。

---

## 待办 · Organization 实体消歧（品牌实体在 AI/知识图谱中的识别）

- [x] **加 `logo` 字段**（已完成，见上方 2026-12-16 增强项）
  - 位置：`src/layouts/BaseLayout.astro` 的 `orgSchema`（约 33–61 行）。
  - 用现成方形素材：`public/apple-touch-icon.png`（180×180，正方形，适合做 schema logo）。
  - **不要**用 `logo-lockup-blue.webp`（2000×203 字标横条，太扁，知识面板会被裁掉）。
  - 写法：
    ```js
    logo: {
      '@type': 'ImageObject',
      url: `${BRAND.siteUrl}/apple-touch-icon.png`,
      width: 180,
      height: 180,
    },
    ```
  - 顺带给 Organization 补显式 `@id`（现有 `orgSchema` 已有 `#'organization`，确认在各处一致引用即可）。

- [ ] **填 `sameAs`（阻塞：需要用户提供真实官方 URL）**
  - 位置：同上 `orgSchema` 的 `sameAs: []`（约 61 行）。
  - 当前项目里没有任何官方社媒/百科主页 URL（contact 页只有扫码二维码、电话、邮箱），故无法自行填写。
  - 潜在候选（**仅填确实存在的官方页面，绝不编造**）：官方公众号文章永久链接、抖音/小红书/微博官方账号主页、企查查/天眼查公司主页、百度百科词条等。
  - 红线：宁可留空数组，也不填不存在的 URL——错误消歧比缺失更糟。
  - 2026-12-16 用户决定：等真实官方链接到位再填，本轮先做其余 5 项。
  - 用户给链接后直接填入数组即可。

---

## 待办 · 实体关联与字段完整性（非必需，增强项）

- [x] **WebSite 实体合流**（已完成，见上方 2026-12-16 增强项）
  - 现状：首页 `index.astro` 的 WebSite 无 `@id`；`products/index.astro` 的 `isPartOf` 内联了一个 WebSite，两者不是同一节点。
  - 做法：给全站 WebSite 一个稳定 `@id`（如 `${BRAND.siteUrl}/#website`），首页 WebSite 定义它，各页 `isPartOf` 用 `{'@id': ...}` 引用。

- [x] **`contact.astro` 的 schema 补 `description`**（已完成，见上方 2026-12-16 增强项）
  - 现状：AboutPage / FAQPage 等都有 description，仅 ContactPage 缺。补上保持一致性。

- [x] **`learn/index.astro` 的 BlogPosting 摘要补全字段**（已完成，见上方 2026-12-16 增强项）
  - 现状：列表页 blogPost 只有 `headline / description / datePublished / url`，缺 `author` / `dateModified`，与详情页的 BlogPosting 字段不一致。
  - 做法：补 `author`（同 P3 的 Person 节点，或引用其 `@id`）与 `dateModified`，增强 EEAT 信号。

---

## 备注

- 以上条目均为结构化数据层面；品牌文案、合规口径（普通食品、不宣称功效）当前全站一致，无需处理。
- 每次修改后跑 `npm run build`，并核对 `dist/` 中 canonical 与 JSON-LD url 是否一致。
