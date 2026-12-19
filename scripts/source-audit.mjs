import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SOURCE_FILE = path.join(ROOT, "SOURCES.md");
const DATA_FILES = ["catalog-data.json", "evidence-index.json", "visual-data.json", "reinhard-excerpts.json"];
const MAX_URLS = 100;
const CONCURRENCY = 5;
const TIMEOUT_MS = 15000;

function addUrl(set, value) {
  if (typeof value !== "string") return;
  const candidate = value.trim().replace(/[),.;]+$/, "");
  try {
    const parsed = new URL(candidate);
    if (["http:", "https:"].includes(parsed.protocol)) set.add(parsed.href);
  } catch {
    // Ignore non-URL text and malformed entries.
  }
}

function collectJsonUrls(value, set) {
  if (Array.isArray(value)) {
    for (const item of value) collectJsonUrls(item, set);
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const [key, item] of Object.entries(value)) {
    if (/^(url|sourceurl|sourcepage|originalurl|officialurl|source_url|source_page)$/i.test(key)) {
      if (typeof item === "string") addUrl(set, item);
      else if (Array.isArray(item)) item.forEach((entry) => addUrl(set, entry));
    }
    collectJsonUrls(item, set);
  }
}

async function readSources() {
  const urls = new Set();
  const markdown = await fs.readFile(SOURCE_FILE, "utf8");
  for (const match of markdown.matchAll(/https?:\/\/[^\s<>|]+/g)) addUrl(urls, match[0]);
  for (const file of DATA_FILES) {
    try {
      collectJsonUrls(JSON.parse(await fs.readFile(path.join(ROOT, file), "utf8")), urls);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
  return [...urls].sort().slice(0, MAX_URLS);
}

async function inspect(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: {
        "user-agent": "ASTREA-ARCHIVE-source-audit/1.0",
        range: "bytes=0-0",
        accept: "text/html,application/json,text/plain,*/*"
      },
      signal: controller.signal
    });
    const result = {
      url,
      status: response.status,
      finalUrl: response.url,
      contentType: response.headers.get("content-type") || "",
      outcome: response.status === 429 || response.status === 403 ? "restricted" :
        response.ok ? "reachable" : "http_error"
    };
    await response.body?.cancel();
    return result;
  } catch (error) {
    return {
      url,
      status: null,
      finalUrl: "",
      contentType: "",
      outcome: error.name === "AbortError" ? "timeout" : "network_error",
      detail: error.message
    };
  } finally {
    clearTimeout(timer);
  }
}

async function mapLimit(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await worker(items[index]);
    }
  }));
  return results;
}

const urls = await readSources();
const results = await mapLimit(urls, CONCURRENCY, inspect);
const summary = results.reduce((acc, item) => {
  acc[item.outcome] = (acc[item.outcome] || 0) + 1;
  return acc;
}, {});

const date = new Date().toISOString();
const lines = [
  "# ASTREA ARCHIVE｜来源链接巡检报告",
  "",
  `- 检查时间：${date}`,
  `- 检查链接：${results.length}`,
  `- 可访问：${summary.reachable || 0}`,
  `- 受限/限流：${summary.restricted || 0}`,
  `- HTTP 异常：${summary.http_error || 0}`,
  `- 网络异常：${summary.network_error || 0}`,
  `- 超时：${summary.timeout || 0}`,
  "",
  "> 外链巡检只表示本次网络请求结果。403、429、登录墙、robots 限制或临时网络错误不等于来源失效，也不能据此推断页面内容。",
  "",
  "| 结果 | HTTP | 来源 URL |",
  "|---|---:|---|",
  ...results.map((item) => `| ${item.outcome} | ${item.status ?? "—"} | ${item.url} |`)
];
await fs.mkdir(path.join(ROOT, "audit-report"), { recursive: true });
await fs.writeFile(path.join(ROOT, "audit-report", "source-links.md"), lines.join("\n") + "\n");
await fs.writeFile(path.join(ROOT, "audit-report", "source-links.json"), JSON.stringify({ checkedAt: date, summary, results }, null, 2) + "\n");
console.log(JSON.stringify({ checked: results.length, summary }, null, 2));
