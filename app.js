const seedRecords = [
  { title: "原作官方角色介绍", status: "verified", note: "https://www.re-zero.com/character/ 角色简介、人物描述与标志性台词。" },
  { title: "TV 动画官方角色页", status: "verified", note: "https://re-zero-anime.jp/tv/character/ 莱茵哈鲁特身份、剑圣称号与菲鲁特骑士身份。" },
  { title: "WEB 版中文目录", status: "verified", note: "社区汉化目录，用于章节定位，不能与文库版自动视为同一文本。" },
  { title: "阿斯特雷亚家族详细谱系", status: "pending", note: "需要逐项回到原作、动画官方角色页核对。" },
  { title: "加护名称与效果清单", status: "pending", note: "逐条补充首次出现章节、效果、限制与版本差异。" },
  { title: "动画／游戏／外传出场索引", status: "pending", note: "建立独立媒介索引，区分正篇、改编与衍生作品。" }
];

const storageKey = "astreaArchiveRecordsV2";
const list = document.getElementById("recordList");
const search = document.getElementById("searchInput");
const filter = document.getElementById("statusFilter");
const form = document.getElementById("recordForm");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function loadRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!Array.isArray(saved)) return [...seedRecords];
    return saved
      .filter(item => item && typeof item === "object")
      .map(item => ({
        title: String(item.title || "未命名记录"),
        note: String(item.note || ""),
        status: item.status === "verified" ? "verified" : "pending"
      }));
  } catch (error) {
    console.warn("无法读取本地档案记录，将使用默认资料。", error);
    return [...seedRecords];
  }
}

let records = loadRecords();

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function render() {
  const query = (search.value || "").trim().toLocaleLowerCase();
  const status = filter.value;
  const visible = records.filter(record => {
    const matchesStatus = status === "all" || record.status === status;
    const haystack = (record.title + " " + record.note).toLocaleLowerCase();
    return matchesStatus && haystack.includes(query);
  });

  list.innerHTML = visible.length
    ? visible.map(record => `
      <article class="record">
        <b>${escapeHTML(record.title)}</b>
        <p>${escapeHTML(record.note)}</p>
        <small>${record.status === "verified" ? "已有来源" : "待核验"}</small>
      </article>
    `).join("")
    : '<p class="source-note">没有找到匹配的记录。</p>';
}

function saveRecords() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(records));
    return true;
  } catch (error) {
    console.error("保存本地档案失败。", error);
    alert("浏览器暂时无法保存记录。请检查存储空间或浏览器隐私设置。");
    return false;
  }
}

search.addEventListener("input", render);
filter.addEventListener("change", render);

form.addEventListener("submit", event => {
  event.preventDefault();
  const title = document.getElementById("recordTitle").value.trim();
  const status = document.getElementById("recordStatus").value;
  const note = document.getElementById("recordNote").value.trim();
  if (!title) return;

  records.unshift({ title, status: status === "verified" ? "verified" : "pending", note });
  if (saveRecords()) {
    form.reset();
    render();
  } else {
    records.shift();
  }
});

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "关闭导航" : "打开导航");
});

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "打开导航");
  });
});

render();
