import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";

const requiredFiles = ["index.html", "styles.css", "app.js", "reader.html", "reader.css", "reader.js"];
for (const file of requiredFiles) {
  assert.ok(existsSync(file), `缺少必要文件：${file}`);
}

for (const script of ["app.js", "reader.js"]) {
  const result = spawnSync(process.execPath, ["--check", script], { encoding: "utf8" });
  assert.equal(result.status, 0, `${script} 语法检查失败：${result.stderr || result.stdout}`);
}

for (const page of ["index.html", "reader.html"]) {
  const html = readFileSync(page, "utf8");
  const ids = [...html.matchAll(/\\bid\\s*=\\s*["']([^"']+)["']/g)].map((m) => m[1]);
  const seen = new Set();
  const duplicates = new Set();
  for (const id of ids) {
    if (seen.has(id)) duplicates.add(id);
    seen.add(id);
  }
  assert.equal(duplicates.size, 0, `${page} 存在重复 id：${[...duplicates].join(", ")}`);

  const anchors = [...html.matchAll(/\\bhref\\s*=\\s*["']#([^"']+)["']/g)].map((m) => m[1]);
  const missingAnchors = [...new Set(anchors.filter((id) => !seen.has(id)))];
  assert.equal(missingAnchors.length, 0, `${page} 页面锚点目标不存在：${missingAnchors.join(", ")}`);

  const localAssets = [
    ...[...html.matchAll(/\\bsrc\\s*=\\s*["']([^"']+)["']/g)].map((m) => m[1]),
    ...[...html.matchAll(/\\bhref\\s*=\\s*["']([^"']+\\.(?:css|js)(?:\\?[^"']*)?)["']/g)].map((m) => m[1])
  ].filter((path) => !/^(?:https?:)?\\/\\//i.test(path) && !/^(?:data:|#)/i.test(path));
  for (const asset of localAssets) {
    const cleanPath = asset.split("?")[0].split("#")[0];
    assert.ok(existsSync(cleanPath), `${page} 引用的本地资源不存在：${asset}`);
  }
}

assert.ok(readFileSync("index.html", "utf8").includes('href="reader.html"'), "档案首页没有剧情索引入口");
console.log("检查通过：关键文件、两页 HTML 锚点、本地资源及 JavaScript 语法均正常。");
