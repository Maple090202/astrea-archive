const seedRecords = [
  { title: "海因克尔·阿斯特雷亚｜动画官方角色图", status: "verified", note: "https://re-zero-anime.jp/tv/character/ TV动画官方角色页明确列出海因克尔与其家族身份；人物视觉图链接使用官方角色页资源。" },
  { title: "特蕾西亚·梵·阿斯特雷亚｜动画第64话官方场景图", status: "verified", note: "https://re-zero-anime.jp/tv/story/tv3.html 第64话官方剧情页与官方场景图；此图是动画场景画面，不标为独立角色立绘。" },
  { title: "卢安娜·阿斯特雷亚｜社区转载动画画面", status: "pending", note: "https://x.com/LoremIpsumVerb/status/1909908845390098641 社区账号转载的动画画面，非官方角色立绘；仅作视觉参考，图片署名与来源链接保留。" },
  { title: "X 原帖嵌入｜特蕾西亚第64话官方动态", status: "verified", note: "https://x.com/Rezero_official/status/2105308078908596678 Re:ゼロ 官方账号相关动态，页面通过 X 官方嵌入组件显示原帖。" },
  { title: "原作官方角色介绍", status: "verified", note: "https://www.re-zero.com/character/ 角色简介、人物描述与标志性台词。" },
  { title: "作者动态｜芙蕾德莉卡生日寄语（2026-12-06）", status: "verified", note: "https://x.com/nezumiironyanko/status/2129492221649117675 长月达平公开谈及芙蕾德莉卡的角色定位与后续戏份；作者社交媒体补充，不等同原作正文。" },
  { title: "官方动态｜TV动画第四季视觉图公告（2025-11-16）", status: "verified", note: "https://x.com/Rezero_official/status/1989997119592124767 官方账号发布第四季主视觉图与播出情报，属于动画官方公告。" },
  { title: "官方角色立绘总索引", status: "verified", note: "https://www.re-zero.com/character/ 原作官方角色介绍页现列角色立绘，网站已建立人物视觉索引并逐张链接官方原图。" },
  { title: "TV 动画官方角色页", status: "verified", note: "https://re-zero-anime.jp/tv/character/ 莱茵哈鲁特身份、剑圣称号与菲鲁特骑士身份。" },
  { title: "长月达平老师官方问答（2026-05-02）", status: "verified", note: "https://www.re-zero.com/news/2632/ 第44题：历代剑圣与“ヴァン”称号的关系、威尔海姆的特殊情况。含最新卷剧透。" },
  { title: "阿斯特雷亚家“ヴァン”称号考据", status: "verified", note: "区分家族称号、剑圣加护与个人功绩。依据原作官方站2026-05-02作者问答。" },
  { title: "WEB 版中文目录", status: "verified", note: "社区汉化目录，用于章节定位，不能与文库版自动视为同一文本。" },
  { title: "阿斯特雷亚家族详细谱系", status: "pending", note: "已确认卢安娜·阿斯特雷亚（ルアンナ / Louanna）为海因克尔之妻、莱茵哈鲁特之母；继续补齐旁系与代际关系。" },
  { title: "卢安娜·阿斯特雷亚人物档案", status: "verified", note: "日文：ルアンナ・アストレア；英文：Louanna Astrea。莱茵哈鲁特的母亲、海因克尔的妻子。WEB 第九章36、44节揭示沉睡与莱茵哈鲁特有关，非暴食造成；具体机制仍待正文说明。" },
  { title: "加护名称与效果清单", status: "pending", note: "逐条补充首次出现章节、效果、限制与版本差异。" },
  { title: "动画／游戏／外传出场索引", status: "pending", note: "建立独立媒介索引，区分正篇、改编与衍生作品。" },
  { title: "《最優紀行》（EX4）相关内容", status: "pending", note: "官方问答确认莱茵哈鲁特与塞西尔斯在该外传中有交集；需补正式书目信息、原文场景与中文译名校勘。" },
  { title: "莱茵哈鲁特 ARC 05／09／10 出场校勘", status: "pending", note: "社区角色索引可作为定位线索，须回查 WEB 原文、文库出版卷次与动画改编，不把索引直接当最终出场表。" },
  { title: "WEB 第一章：剑圣初登场", status: "verified", note: "第15节《被称为〈剑圣〉的男人》与第21节《剑圣的威力》。用户提供的 re0-web-teedoc 中文目录定位；属于 WEB 汉化版章节索引。" },
  { title: "WEB 第三章：威尔海姆家族往事", status: "verified", note: "第60节《威尔海姆·梵·阿斯特雷亚》。用于追踪威尔海姆、特蕾西亚与剑圣历史。" },
  { title: "WEB 第五章：剑鬼与先代剑圣", status: "verified", note: "第71至73节《剑鬼VS先代剑圣》《剑圣VS前代剑圣》《特蕾西亚·范·阿斯特雷亚》。" },
  { title: "WEB 第一章：莱茵哈鲁特与菜月昴", status: "verified", note: "第15节记载莱茵哈鲁特制止混混围堵昴并以骑士身份介入；第21节记载他赶到赃物库战场、向昴致歉并安排撤离。WEB 汉化文本，文库版待校勘。" },
  { title: "WEB 第一章：莱茵哈鲁特与菲鲁特", status: "verified", note: "第21节记载菲鲁特因昴留下断后而折返回去求援，莱茵哈鲁特回应求助并迎战艾尔莎；后续骑士关系另以动画官方角色页交叉确认。" },
  { title: "WEB 第三章：威尔海姆挥剑的理由", status: "verified", note: "第60节写威尔海姆最初想为兄长们找到守护家族的方式，随后沉迷剑術成为剑鬼；与特蕾西亚相识后，他逐渐转向保护同伴。不可简化成单一的守家动机。" },
  { title: "WEB 第九章36节：卢安娜沉睡之谜", status: "verified", note: "日文原文 https://ncode.syosetu.com/n2267be/732/ 。菲鲁特指出卢安娜并非暴食受害者，并将原因指向莱茵哈鲁特；这是重要推理节点。" },
  { title: "WEB 第九章44节：沉睡原因的叙述确认", status: "verified", note: "日文原文 https://ncode.syosetu.com/n2267be/740/ 。叙述层面指出卢安娜的沉睡与儿子莱茵哈鲁特有关。" },
  { title: "WEB 第十章46节：阿斯特雷亚家的悲剧", status: "verified", note: "日文原文 https://ncode.syosetu.com/n2267be/806/ 。海因克尔承认十五年前为取得龙之血而造成王城警备漏洞并盗血；章节补充卢安娜沉睡、特蕾西亚之死与加护转移的时间链。" },
  { title: "原文短引与中文细读", status: "verified", note: "关系档案采用日文原文短引、中文释义与独立分析，分别链接作者公开 WEB 原文第一章15/21、第三章60、第五章73、第九章36/44与第十章46；不混同社区汉化及文库版。" }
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
