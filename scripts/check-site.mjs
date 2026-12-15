import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const requiredFiles = ["index.html", "styles.css", "app.js"];
for (const file of requiredFiles) {
  assert.ok(existsSync(file), `缺少必要文件：${file}`);
}

const html = readFileSync("index.html", "utf8");
const ids = [...html.matchAll(/\\bid\\s*=\\s*["']([^"']+)["']/g)].map((m) => m[1]);
const seen = new Set();
const duplicates = new Set();
for (const id of ids) {
  if (seen.has(id)) duplicates.add(id);
  seen.add(id);
}
assert.equal(duplicates.size, 0, `HTML 存在重复 id：${[...duplicates].join(", ")}`);

const anchors = [...html.matchAll(/\\bhref\\s*=\\s*["']#([^"']+)["']/g)].map((m) => m[1]);
const missingAnchors = [...new Set(anchors.filter((id) => !seen.has(id)))];
assert.equal(missingAnchors.length, 0, `页面锚点目标不存在：${missingAnchors.join(", ")}`);

const localAssets = [
  ...[...html.matchAll(/\\bsrc\\s*=\\s*["']([^"']+)["']/g)].map((m) => m[1]),
  ...[...html.matchAll(/\\bhref\\s*=\\s*["']([^"']+\\.(?:css|js)(?:\\?[^"']*)?)["']/g)].map((m) => m[1])
].filter((path) => !/^(?:https?:)?\\/\\//i.test(path) && !/^(?:data:|#)/i.test(path));
for (const asset of localAssets) {
  const cleanPath = asset.split("?")[0].split("#")[0];
  assert.ok(existsSync(cleanPath), `页面引用的本地资源不存在：${asset}`);
}

console.log(`检查通过：${requiredFiles.length} 个关键文件、${ids.length} 个 id、${anchors.length} 个页面锚点及本地资源引用。`);
