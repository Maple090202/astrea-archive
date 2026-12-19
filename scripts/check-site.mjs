import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";

const requiredFiles = ["index.html", "styles.css", "app.js", "reader.html", "reader.css", "reader.js", "catalog.html", "catalog.js", "catalog-data.json"];
for (const file of requiredFiles) {
  assert.ok(existsSync(file), `缺少必要文件：${file}`);
}

for (const script of ["app.js", "reader.js", "catalog.js"]) {
  const result = spawnSync(process.execPath, ["--check", script], { encoding: "utf8" });
  assert.equal(result.status, 0, `${script} 语法检查失败：${result.stderr || result.stdout}`);
}

for (const page of ["index.html", "reader.html", "catalog.html"]) {
  const html = readFileSync(page, "utf8");
  const ids = [...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]);
  const seen = new Set();
  const duplicates = new Set();
  for (const id of ids) {
    if (seen.has(id)) duplicates.add(id);
    seen.add(id);
  }
  assert.equal(duplicates.size, 0, `${page} 存在重复 id：${[...duplicates].join(", ")}`);

  const anchors = [...html.matchAll(/\bhref\s*=\s*["']#([^"']+)["']/g)].map((m) => m[1]);
  const missingAnchors = [...new Set(anchors.filter((id) => !seen.has(id)))];
  assert.equal(missingAnchors.length, 0, `${page} 页面锚点目标不存在：${missingAnchors.join(", ")}`);

  const localAssets = [
    ...[...html.matchAll(/\bsrc\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]),
    ...[...html.matchAll(/\bhref\s*=\s*["']([^"']+\.(?:css|js)(?:\?[^"']*)?)["']/g)].map((m) => m[1])
  ].filter((path) => !/^(?:https?:)?\/\//i.test(path) && !/^(?:data:|#)/i.test(path));
  for (const asset of localAssets) {
    const cleanPath = asset.split("?")[0].split("#")[0];
    assert.ok(existsSync(cleanPath), `${page} 引用的本地资源不存在：${asset}`);
  }
}

assert.ok(readFileSync("index.html", "utf8").includes('href="reader.html"'), "档案首页没有剧情索引入口");
assert.ok(readFileSync("index.html", "utf8").includes('href="catalog.html"'), "档案首页没有内容分类入口");

const catalog = JSON.parse(readFileSync("catalog-data.json", "utf8"));
assert.equal(catalog.categories.length, 11, "内容分类应为 11 类");
const categoryIds = catalog.categories.map((item) => item.id);
assert.equal(new Set(categoryIds).size, categoryIds.length, "内容分类 ID 不得重复");
for (const item of catalog.categories) {
  const page = item.page.split("#")[0];
  assert.ok(existsSync(page), "分类 " + item.id + " 指向的页面不存在：" + page);
}
assert.equal(catalog.currentInventory.length, 11, "当前库存登记应与 11 类分类一一对应");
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

console.log("检查通过：关键文件、HTML 锚点、本地资源、JavaScript 语法、分类登记表及具体档案条目均正常。");
