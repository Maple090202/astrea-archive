const seedRecords = [
  { title: "莱茵哈鲁特｜原作官方角色资料", status: "verified", note: "https://www.re-zero.com/character/ 官方角色简介、身份、外貌与人物介绍。" },
  { title: "莱茵哈鲁特｜TV动画官方角色资料", status: "verified", note: "https://re-zero-anime.jp/tv/character/ 动画版角色介绍与声优信息。" },
  { title: "莱茵哈鲁特｜WEB第一章第15节", status: "verified", note: "https://ncode.syosetu.com/n2267be/16/ 莱茵哈鲁特初次以剑圣身份登场，介入昴遭遇的冲突。" },
  { title: "莱茵哈鲁特｜WEB第一章第21节", status: "verified", note: "https://ncode.syosetu.com/n2267be/22/ 赃物库战斗、回应菲鲁特求援、骑士剑出鞘规则。" },
  { title: "莱茵哈鲁特｜WEB第九章36节", status: "verified", note: "https://ncode.syosetu.com/n2267be/732/ 菲鲁特推理卢安娜沉睡的原因，属于角色推断。" },
  { title: "莱茵哈鲁特｜WEB第九章44节", status: "verified", note: "https://ncode.syosetu.com/n2267be/740/ 叙述层面指出卢安娜沉睡与莱茵哈鲁特有关。" },
  { title: "莱茵哈鲁特｜WEB第十章46节", status: "verified", note: "https://ncode.syosetu.com/n2267be/806/ 海因克尔讲述阿斯特雷亚家的悲剧、龙之血与剑圣加护继承。" },
  { title: "阿斯特雷亚家族｜作者官方问答", status: "verified", note: "https://www.re-zero.com/news/2632/ 2026-05-02作者问答第44题，涉及剑圣加护与ヴァン称号；用于莱茵哈鲁特家族背景。" },
  { title: "莱茵哈鲁特｜リゼパズ官方账号", status: "verified", note: "https://x.com/rezero_puzzle 官方拼图游戏账号；只收录莱茵哈鲁特相关角色活动、卡面与视觉资料。" },
  { title: "莱茵哈鲁特｜Rezero_info情报线索", status: "pending", note: "https://x.com/Rezero_info 非官方粉丝情报汇总账号；仅作线索，必须回链官方来源后才能作为事实依据。" },
  { title: "莱茵哈鲁特｜Re:ゼロス官方手游历史档案", status: "verified", note: "https://x.com/re_zero_rezelos 官方 Lost in Memories 手游账号，游戏于2023-05-12结束服务；仅用于追溯莱茵哈鲁特相关旧活动与卡面。" },
  { title: "莱茵哈鲁特｜WEB第三章第60节家族背景", status: "verified", note: "https://ncode.syosetu.com/n2267be/137/ 威尔海姆经历与阿斯特雷亚家族背景，仅作为莱茵哈鲁特祖父与家族史资料。" },
  { title: "莱茵哈鲁特｜WEB第五章第73节家族背景", status: "verified", note: "https://ncode.syosetu.com/n2267be/390/ 特蕾西亚与威尔海姆及三代阿斯特雷亚家族背景，作为莱茵哈鲁特祖辈资料。" }
];

const storageKey = "astreaArchiveRecordsReinhardV3";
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
    const merged = new Map(seedRecords.map(item => [item.title, { ...item }]));
    saved
      .filter(item => item && typeof item === "object")
      .map(item => ({
        title: String(item.title || "未命名记录"),
        note: String(item.note || ""),
        status: item.status === "verified" ? "verified" : "pending"
      }))
      .forEach(item => merged.set(item.title, item));
    return [...merged.values()];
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
