import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import assert from "node:assert/strict";

const pages = [
  "index.html", "character.html", "relationships.html", "story.html",
  "visuals.html", "library.html", "reader.html", "original-archive.html",
  "catalog.html", "reader/index.html"
];
const requiredFiles = [
  ...pages, "styles.css", "redesign.css", "app.js", "reader.css",
  "reader.js", "catalog.js", "catalog-data.json", "archive-filters.js", "visual-data.json", "evidence-index.json", "scripts/check-site.mjs"
];
for (const file of requiredFiles) {
  assert.ok(existsSync(file), `缺少必要文件：${file}`);
}

for (const script of [
  "app.js", "reader.js", "catalog.js", "archive-sidebar.js",
  "archive-enhancements.js", "archive-folds.js", "global-search.js",
  "archive-filters.js", "relationship-constellation.js", "motion.js",
  "public-excerpts.js"
]) {
  if (!existsSync(script)) continue;
  const result = spawnSync(process.execPath, ["--check", script], { encoding: "utf8" });
  assert.equal(result.status, 0, `${script} 语法检查失败：${result.stderr || result.stdout}`);
}

const pageContents = new Map();
const pageIds = new Map();
const pageMetadata = new Map();
for (const page of ["character.html", "relationships.html", "library.html"]) {
  const html = readFileSync(page, "utf8");
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim();
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1]?.trim();
  assert.ok(title, page + " 缺少页面专属 title");
  assert.ok(description, page + " 缺少 meta description");
  pageMetadata.set(page, { title, description });
}
assert.equal(new Set([...pageMetadata.values()].map((item) => item.title)).size, 3, "人物、关系、资料考据页面的 title 必须彼此区分");
assert.equal(new Set([...pageMetadata.values()].map((item) => item.description)).size, 3, "人物、关系、资料考据页面的 description 必须彼此区分");
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  pageContents.set(page, html);
  const ids = [...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]);
  const seen = new Set();
  const duplicates = new Set();
  for (const id of ids) {
    if (seen.has(id)) duplicates.add(id);
    seen.add(id);
  }
  assert.equal(duplicates.size, 0, `${page} 存在重复 id：${[...duplicates].join(", ")}`);
  pageIds.set(page, seen);
}

for (const page of pages) {
  const html = pageContents.get(page);
  const internalLinks = [...html.matchAll(/\bhref\s*=\s*["']([^"']+)["']/g)].map((m) => m[1])
    .filter((href) => !/^(?:https?:|mailto:|tel:|javascript:|data:|\/\/)/i.test(href));
  for (const href of internalLinks) {
    const [target, anchor] = href.split("#");
    const cleanTarget = (target || page).split("?")[0];
    const targetPath = resolve(dirname(page), cleanTarget);
    assert.ok(existsSync(targetPath), `${page} 内部链接目标不存在：${href}`);
    if (anchor && /\.html?$/i.test(cleanTarget)) {
      const targetHtml = readFileSync(targetPath, "utf8");
      assert.ok(targetHtml.includes('id="' + anchor + '"') || targetHtml.includes("id='" + anchor + "'"), `${page} 内部链接锚点不存在：${href}`);
    } else if (anchor && !target) {
      assert.ok(pageIds.get(page).has(anchor), `${page} 页面锚点目标不存在：${href}`);
    }
  }

  const localAssets = [
    ...[...html.matchAll(/\bsrc\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]),
    ...[...html.matchAll(/\bhref\s*=\s*["']([^"']+\.(?:css|js)(?:\?[^"']*)?)["']/g)].map((m) => m[1])
  ].filter((path) => !/^(?:https?:)?\/\//i.test(path) && !/^(?:data:|#)/i.test(path));
  for (const asset of localAssets) {
    const cleanPath = asset.split("?")[0].split("#")[0];
    assert.ok(existsSync(resolve(dirname(page), cleanPath)), `${page} 引用的本地资源不存在：${asset}`);
  }
}

for (const page of pages.filter((item) => item !== "reader/index.html")) {
  assert.ok(pageContents.get(page).includes('src="archive-sidebar.js"'), page + ' 缺少统一侧边目录脚本');
}
const sidebarScript = readFileSync('archive-sidebar.js', 'utf8');
for (const href of ['index.html#top','catalog.html','character.html','relationships.html','story.html','visuals.html','library.html','reader.html','original-archive.html','index.html#global-search']) {
  assert.ok(sidebarScript.includes(JSON.stringify(href)), '侧边目录缺少入口：' + href);
}
assert.ok(sidebarScript.includes('setPointerCapture'), '侧边目录拖动需要指针捕获');
assert.ok(sidebarScript.includes('pointercancel'), 'pointercancel 必须单独处理取消手势');
assert.ok(sidebarScript.includes('lostpointercapture'), '失去指针捕获必须安全取消手势');
assert.ok(sidebarScript.includes('const cancel=e=>'), '取消手势必须走回滚分支');
assert.ok(sidebarScript.includes('place(state.left,state.top)'), '取消拖动必须恢复起始位置');
assert.ok(sidebarScript.includes('if(state||'), '必须忽略第二个并发指针，避免多点触控抢占拖动');
assert.ok(sidebarScript.includes('Math.hypot(dx,dy)<5'), '拖动阈值必须保留 5px 防误触');
assert.ok(sidebarScript.includes('astrea-sidebar-position'), '侧边目录需要保存自定义位置');

assert.ok(pageContents.get("index.html").includes('href="reader.html"'), "档案首页没有章节考据室入口");
assert.ok(pageContents.get("index.html").includes('href="catalog.html"'), "档案首页没有内容分类入口");

const relationshipsHtml = pageContents.get("relationships.html");
const groupedPeople = [...relationshipsHtml.matchAll(/<div class="relation-person"><img class="relation-portrait"/g)];
assert.equal(groupedPeople.length, 6, "关系人物索引应有六组人物图片与人物资料组合");
assert.ok(!relationshipsHtml.includes('<article><img class="relation-portrait"'), "关系人物图片不得脱离人物资料单独排列");

const storyHtml = pageContents.get("story.html");
const appearanceKinds = [...storyHtml.matchAll(/class="appearance-entry" data-appearance-kind="([^"]+)"/g)].map((m) => m[1]);
assert.equal(appearanceKinds.length, 15, "作品出场索引应有十五条已分类记录");
for (const kind of appearanceKinds) {
  assert.ok(["anime", "web-direct", "family", "mention"].includes(kind), "作品出场索引存在未知分类：" + kind);
}
assert.ok(storyHtml.includes('src="archive-filters.js"'), "剧情页没有加载共享筛选脚本");

const visualData = JSON.parse(readFileSync("visual-data.json", "utf8"));
const visualTypeIds = visualData.types.map(item => item.id);
const visualsHtml = pageContents.get("visuals.html");
const visualCards = [...visualsHtml.matchAll(/<figure class="visual-card[^"]*" data-visual-kind="([^"]+)">/g)];
assert.equal(visualCards.length, 7, "视觉资料页应有七张带来源分类的人物素材卡");
const visualCardKinds = visualCards.map((match) => match[1]);
for (const kind of visualCardKinds) {
  assert.ok(visualTypeIds.includes(kind), "视觉资料页使用了未登记的素材分类：" + kind);
}
const visualDataKindCounts = new Map();
for (const item of visualData.records) {
  visualDataKindCounts.set(item.type, (visualDataKindCounts.get(item.type) || 0) + 1);
}
const visualPageKindCounts = new Map();
for (const kind of visualCardKinds) {
  visualPageKindCounts.set(kind, (visualPageKindCounts.get(kind) || 0) + 1);
}
for (const [kind, count] of visualDataKindCounts) {
  assert.equal(visualPageKindCounts.get(kind) || 0, count, "视觉资料页与 visual-data.json 的素材数量不一致：" + kind);
}
for (const [kind, count] of visualPageKindCounts) {
  assert.equal(visualDataKindCounts.get(kind) || 0, count, "视觉资料页存在未登记的数据素材：" + kind);
}
assert.equal((visualsHtml.match(/class="visual-source-link"/g) || []).length, 7, "每张视觉素材卡都必须提供来源页入口");
assert.ok(visualsHtml.includes('src="archive-filters.js"'), "视觉资料页没有加载共享筛选脚本");
assert.equal(new Set(visualTypeIds).size, visualTypeIds.length, "视觉素材类型 ID 不得重复");
assert.equal(visualData.records.length, 7, "视觉来源登记应与七张素材卡一致");
const visualIds = visualData.records.map(item => item.id);
assert.equal(new Set(visualIds).size, visualIds.length, "视觉素材 ID 不得重复");
for (const item of visualData.records) {
  assert.ok(item.name && item.type && item.publisher && item.assetUrl && item.sourceUrl && item.status && item.media, "视觉素材缺少来源字段：" + item.id);
  assert.ok(visualTypeIds.includes(item.type), "视觉素材引用了未登记的类型：" + item.id);
  assert.ok(/^https:\/\//.test(item.assetUrl) && /^https:\/\//.test(item.sourceUrl), "视觉素材原图与出处必须使用 HTTPS：" + item.id);
  assert.ok(item.note && item.note.trim().length > 0, "视觉素材缺少核验备注：" + item.id);
}




const evidenceIndex = JSON.parse(readFileSync("evidence-index.json", "utf8"));
assert.ok(evidenceIndex.records.length >= 20, "原作、动画与能力证据索引至少应有二十条记录");
const evidenceIds = evidenceIndex.records.map(item => item.id);
assert.equal(new Set(evidenceIds).size, evidenceIds.length, "原作证据 ID 不得重复");
for (const item of evidenceIndex.records) {
  assert.ok(item.topic && item.medium && item.locator && item.url && item.evidenceType && item.claim && item.boundary, "原作证据记录字段不完整：" + item.id);
  assert.ok(/^https:\/\//.test(item.url), "原作证据来源必须为 HTTPS：" + item.id);
  assert.ok(["A", "B", "C", "D"].includes(item.confidence), "原作证据缺少有效的来源等级：" + item.id);
}
const requiredArc9Blessings = [
  "reinhard-cloud-blessing-arc9-14",
  "reinhard-water-avoidance-blessing-arc9-14",
  "reinhard-fire-play-blessing-arc9-14",
  "reinhard-water-play-blessing-arc9-14",
  "reinhard-thundercloud-blessing-arc9-14",
  "reinhard-nightmare-blessing-arc9-14"
];
for (const id of requiredArc9Blessings) {
  assert.ok(evidenceIds.includes(id), "第九章加护证据缺少必要记录：" + id);
}
assert.match(evidenceIndex.updated, /^\d{4}-\d{2}-\d{2}$/, "证据索引 updated 必须使用 YYYY-MM-DD 日期");
const evidenceUpdatedAt = new Date(evidenceIndex.updated + "T00:00:00Z");
assert.ok(Number.isFinite(evidenceUpdatedAt.getTime()) && evidenceUpdatedAt.toISOString().slice(0, 10) === evidenceIndex.updated, "证据索引 updated 必须是有效日历日期");
const familyEvidence = pageContents.get("relationships.html");
assert.ok(familyEvidence.includes('id="family-evidence-crosscheck"'), "人物关系页缺少家族证据校勘卡");
const characterEvidence = pageContents.get("character.html");
assert.ok(characterEvidence.includes('id="childhood-strength-record"'), "人物能力页缺少幼年力量作者问答记录");

const catalog = JSON.parse(readFileSync("catalog-data.json", "utf8"));
assert.equal(catalog.categories.length, 11, "内容分类应为 11 类");
const categoryIds = catalog.categories.map((item) => item.id);
assert.equal(new Set(categoryIds).size, categoryIds.length, "内容分类 ID 不得重复");
for (const item of catalog.categories) {
  const page = item.page.split("#")[0];
  assert.ok(existsSync(page), "分类 " + item.id + " 指向的页面不存在：" + page);
}
assert.equal(catalog.currentInventory.length, 11, "当前库存登记应与 11 类分类一一对应");
const appearanceCatalogRecord = catalog.records.find(item => item.id === "appearance-index");
assert.ok(appearanceCatalogRecord, "分类目录缺少作品出场索引记录");
assert.ok(appearanceCatalogRecord.status.includes(appearanceKinds.length + "条"), "分类目录中的作品出场数量必须与 story.html 实际记录数一致");

assert.ok(Array.isArray(catalog.records) && catalog.records.length > 0, "必须登记具体档案条目");
const recordIds = catalog.records.map((item) => item.id);
assert.equal(new Set(recordIds).size, recordIds.length, "具体档案条目 ID 不得重复");
for (const item of catalog.records) {
  assert.ok(categoryIds.includes(item.category), "档案条目 " + item.id + " 的主分类不存在：" + item.category);
  const [page, anchor] = item.page.split("#");
  assert.ok(existsSync(page), "档案条目 " + item.id + " 指向的页面不存在：" + page);
  if (anchor) {
    const html = readFileSync(page, "utf8");
    assert.ok(html.includes('id="' + anchor + '"') || html.includes("id='" + anchor + "'"), "档案条目 " + item.id + " 的锚点不存在：" + item.page);
  }
}


const globalSearch = readFileSync("global-search.js", "utf8");
for (const token of [
  "globalArchiveSearch", "globalSearchCategory", "globalSearchSource",
  "seenEntries", "escapeHtml", "encodeURIComponent(targetId)",
  "Promise.all(pages.map", "words.every"
]) {
  assert.ok(globalSearch.includes(token), "全站搜索缺少关键行为：" + token);
}
assert.ok(globalSearch.includes("fetch(page)"), "全站搜索必须从分区页面加载索引内容");
assert.ok(globalSearch.includes("response.ok"), "全站搜索必须处理分区页面加载失败");
assert.ok(globalSearch.includes("x.source===s"), "全站搜索来源筛选未参与结果过滤");
assert.ok(globalSearch.includes("x.section===c"), "全站搜索分类筛选未参与结果过滤");

const constellation = readFileSync("relationship-constellation.js", "utf8");
for (const token of [
  "constellationKind", "constellationName", "constellationDescription",
  "constellationEvidence", "constellationVersion", "constellationSources",
  "aria-pressed", "data-filter", "record.sources"
]) {
  assert.ok(constellation.includes(token), "人物关系图谱缺少交互／证据字段：" + token);
}

const readerHtml = pageContents.get("reader.html");
for (const id of [
  "chapterSearch", "arcFilter", "sortOrder", "chapterNav", "chapterContent",
  "bookmarkCurrent", "manageFavorites", "exportBookmarks", "importBookmarks",
  "publicReinhardExcerpts"
]) {
  assert.ok(readerHtml.includes('id="' + id + '"'), "原文阅览工具缺少控件：" + id);
}
assert.ok(readerHtml.includes('src="public-excerpts.js"'), "原文阅览工具没有加载公开摘录脚本");
assert.ok(readerHtml.includes('src="reader.js"'), "原文阅览工具没有加载阅读器脚本");

console.log("检查通过：全站十个 HTML 页面、内部链接与锚点、本地资源、JavaScript 语法、分类登记表及具体档案条目均正常。");
