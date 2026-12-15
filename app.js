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
  { title: "莱茵哈鲁特｜WEB第五章第73节家族背景", status: "verified", note: "https://ncode.syosetu.com/n2267be/390/ 特蕾西亚与威尔海姆及三代阿斯特雷亚家族背景，作为莱茵哈鲁特祖辈资料。" },
  { title: "莱茵哈鲁特｜作者长月达平 2026年8月官方问答：花坛、料理与生活变化", status: "verified", note: "https://www.re-zero.com/news/2666/ 原作官网于2026-08-21公开的45卷纪念谈话会问答。作者谈到莱茵哈鲁特成为菲鲁特骑士后的变化：照料特蕾西亚留下的花坛、学习制作甜点、在厨房哼歌。原始作者答复，直接关联角色日常与人物变化。" },
  { title: "莱茵哈鲁特｜作者长月达平 2026年5月官方问答：不死鸟加护与战斗", status: "verified", note: "https://www.re-zero.com/news/2632/ 原作官网于2026-05-02公开的第十章与动画第四季纪念问答。作者回答第3题，解释莱茵哈鲁特的不死鸟加护及其复活机制；同场问答亦涉及其幼年力量与阿斯特雷亚家族背景。最新剧情问答，含剧透。" },
  { title: "莱茵哈鲁特｜作者谈创作时反复核对角色设定", status: "verified", note: "https://www.re-zero.com/news/2666/ 2026-08-21作者问答第24题。长月达平表示写作时会回看相关角色篇章，尤其莱茵哈鲁特相关设定常需要回顾已写与未写内容。这是作者关于角色设定连续性管理的直接说明。" },
  { title: "莱茵哈鲁特｜长月达平作者官方 X", status: "verified", note: "https://x.com/nezumiironyanko 作者本人公开社交账号。仅收录明确谈及莱茵哈鲁特的原帖链接与可核验信息；作者主页声明推文未经许可禁止转载，因此不复制推文全文或图片。" },
  { title: "莱茵哈鲁特｜Re:ゼロ作品官方 X", status: "verified", note: "https://x.com/Rezero_official 原作与动画官方信息账号，官方原作网站于2013-11-25公告确认该账号为作品官方 Twitter。仅收录莱茵哈鲁特相关的官方角色图、活动、商品与剧情公告。" },
  { title: "莱茵哈鲁特｜动画官方角色介绍与声优资料", status: "verified", note: "https://re-zero-anime.jp/tv/character/ TV动画官方网站角色介绍，列出莱茵哈鲁特的骑士团身份、剑圣称号、阿斯特雷亚家出身、菲鲁特骑士身份及声优中村悠一。官方角色页面与角色图入口。" },
  { title: "莱茵哈鲁特｜动画十周年展纪念新绘商品", status: "verified", note: "https://10th-exhibition.re-zero-anime.jp/s/ex/page/goods 官方十周年展商品目录确认莱茵哈鲁特款亚克力立牌、闪亮徽章、亚克力钥匙扣、亚克力卡等使用十周年纪念描绘插画。属于活动商品视觉，不等同于动画设定稿。" },
  { title: "莱茵哈鲁特｜KADOKAWA 和装版亚克力立牌", status: "verified", note: "https://store.kadokawa.co.jp/shop/g/g302607000251/ KADOKAWA官方商店的莱茵哈鲁特和装版亚克力立牌商品页，标注新绘插画、2027年1月预计发售。作为官方商品视觉与服装造型归档，商品页时间及销售状态可能更新。" },
  { title: "莱茵哈鲁特｜原作官网角色介绍", status: "verified", note: "https://www.re-zero.com/character/ 原作官方网站角色介绍，包含角色台词、外貌与基础身份描述；用于原作侧人物资料，与动画版介绍分开归档。" },
  { title: "莱茵哈鲁特｜动画官方十周年展资料报告", status: "verified", note: "https://10th-exhibition.re-zero-anime.jp/s/ex/news/detail/10020 官方展览报道说明展览包含角色设定、原画、美术设定、服装设定与表情集等制作资料。此项是查找展览现场资料的入口，不将未明确标注莱茵哈鲁特的页面误称为他的个人设定稿。" },
  { title: "莱茵哈鲁特｜KADOKAWA 角色单人配件大型亚克力立牌", status: "verified", note: "https://store.kadokawa.co.jp/shop/g/gca4582711915690/ KADOKAWA官方商店单独列出莱茵哈鲁特配件款大型亚克力立牌，页面标注2027年3月中旬预计发售。单人商品页面，作为官方商品造型记录。" },
  { title: "莱茵哈鲁特｜KADOKAWA 第三季亚克力立牌", status: "verified", note: "https://store.kadokawa.co.jp/shop/g/g302410000130/ KADOKAWA官方商店的第三季莱茵哈鲁特单人亚克力立牌，使用第三季角色等身插画，预计2025年3月发售，现为已结束销售的历史商品记录。" },
  { title: "莱茵哈鲁特｜作者小説家になろう官方作者主页", status: "verified", note: "https://mypage.syosetu.com/235132/ 长月达平以「鼠色猫／長月達平」名义的作者主页，说明Re:ゼロ WEB连载与书籍化信息，并链接作者个人X及作品官方账号。作为作者身份与原始WEB作品来源入口。" },
  { title: "莱茵哈鲁特｜官方动画 YouTube 频道", status: "verified", note: "https://www.youtube.com/@Rezero_official Re:ゼロ动画官方YouTube频道。可检索角色出场片段、官方PV、先行影像及动画相关特别节目；只登记能明确定位莱茵哈鲁特的单条视频，不用全作品宣传视频凑数。" },
  { title: "莱茵哈鲁特｜Wiki生日问答：童年与剑术", status: "verified", note: "https://rezero.fandom.com/zh/wiki/存档:莱茵哈鲁特/问答 2018-01-01作者生日问答中文译文存档；约五岁第一次拿剑等细节。社区翻译，非官方中文原文。" },
  { title: "莱茵哈鲁特｜Wiki生日问答：日常与饮食", status: "verified", note: "https://rezero.fandom.com/zh/wiki/存档:莱茵哈鲁特/问答 2018-01-01作者生日问答中文译文存档；助人为乐、喜欢与人一起吃饭、私服变化等。" },
  { title: "莱茵哈鲁特｜Wiki人物总档与加护索引", status: "verified", note: "https://rezero.fandom.com/zh/wiki/角色:莱茵哈鲁特 社区整理的人物资料、能力与装备入口；加护列表需逐条回到原作核验。" },
  { title: "莱茵哈鲁特｜Wiki人物总档（全名条目）", status: "pending", note: "https://rezero.fandom.com/zh/wiki/角色:莱因哈鲁特·梵·阿斯特雷亚 社区人物总档入口；基础设定以原作和官方资料交叉核验。" },
  { title: "莱茵哈鲁特｜Wiki关系档案", status: "pending", note: "https://rezero.fandom.com/zh/wiki/角色:莱因哈鲁特·梵·阿斯特雷亚/关系 以莱茵哈鲁特为中心整理家族及剧情关系；人物关系解释需结合原作上下文。" },
  { title: "莱茵哈鲁特｜Wiki图库", status: "pending", note: "https://rezero.fandom.com/zh/wiki/角色:莱因哈鲁特·梵·阿斯特雷亚/图库 视觉素材检索入口；具体图片作者、来源、授权与官方属性须逐张核验后再转载。" },
  { title: "莱茵哈鲁特｜Wiki猫语问答", status: "pending", note: "https://rezero.fandom.com/zh/wiki/角色:莱因哈鲁特·梵·阿斯特雷亚/猫语 长月达平相关问答的社区整理入口；区分日文原始回答、社区翻译与整理者注释。" },
  { title: "莱茵哈鲁特｜Wiki经历与家族时间线", status: "verified", note: "https://rezero.fandom.com/zh/wiki/角色:莱茵哈鲁特/经历 社区整理的出生、卢安娜沉睡、五岁继承剑圣加护及阿斯特雷亚家族事件时间线。" },
  { title: "莱茵哈鲁特｜社区人物志：历史、性格与能力来源（无引用篇）", status: "verified", note: "https://rezero.fandom.com/zh/f/p/4400000000000044233 2023-05-29发布的社区长文，原文链接至Bilibili。分历史、性格、能力来源、附加四部分。作为分析文章参考，其中推测与作者解释必须和原作可核验事实分层，不当作官方设定。" },
  { title: "莱茵哈鲁特｜社区人物志配套引用索引（用户提供完整引用表）", status: "verified", note: "https://rezero.fandom.com/zh/f/p/4400000000000044234 配套引用表已由用户提供文本。含长月问答、菲鲁特篇、Once Upon a time in Lugunica、文库第4/16/20卷及EX4篇章定位。已按原编号收录；[10]原帖引文截断，文库章节与译文仍需独立校勘。" },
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

 
// Homepage archive dashboard: counts are derived from the same local source register.
const archiveQuoteItems = [
  { text: "「――そこまでだ」", source: "原作官方角色介绍 · 莱茵哈鲁特", url: "https://www.re-zero.com/character/" },
  { text: "「騎士の中の騎士」", source: "TV动画官方角色介绍 · 骑士中的骑士", url: "https://re-zero-anime.jp/tv/character/" },
  { text: "「フェルト様の騎士」", source: "TV动画官方角色介绍 · 菲鲁特的骑士", url: "https://re-zero-anime.jp/tv/character/" }
];
const quoteText = document.getElementById("archiveQuote");
const quoteSource = document.getElementById("archiveQuoteSource");
const quoteButton = document.getElementById("nextArchiveQuote");
let quoteIndex = 0;
function showArchiveQuote() {
  if (!quoteText || !quoteSource) return;
  quoteText.textContent = archiveQuoteItems[quoteIndex].text;
  quoteSource.textContent = archiveQuoteItems[quoteIndex].source;
}
if (quoteButton) quoteButton.addEventListener("click", () => {
  quoteIndex = (quoteIndex + 1) % archiveQuoteItems.length;
  showArchiveQuote();
});
showArchiveQuote();
const recordCountNode = document.getElementById("archiveRecordCount");
const verifiedCountNode = document.getElementById("archiveVerifiedCount");
if (recordCountNode) recordCountNode.textContent = String(records.length);
if (verifiedCountNode) verifiedCountNode.textContent = String(records.filter(item => item.status === "verified").length);


// Reinhard's birthday: January 1. Calculate against the visitor's local calendar.
(function initBirthdayCountdown() {
  const number = document.getElementById("birthdayCountdown");
  const label = document.getElementById("birthdayCountdownLabel");
  const message = document.getElementById("birthdayMessage");
  if (!number || !label || !message) return;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const birthdayThisYear = new Date(now.getFullYear(), 0, 1);
  if (today.getTime() === birthdayThisYear.getTime()) {
    number.textContent = "HAPPY BIRTHDAY";
    label.textContent = "今天是莱茵哈鲁特的生日";
    message.textContent = "新年的第一天，也是剑圣诞生的日子。";
    return;
  }

  const nextBirthday = today < birthdayThisYear
    ? birthdayThisYear
    : new Date(now.getFullYear() + 1, 0, 1);
  const days = Math.round((nextBirthday.getTime() - today.getTime()) / 86400000);
  number.textContent = String(days);
  label.textContent = "天后迎来莱茵哈鲁特的生日";
  message.textContent = "莱茵哈鲁特·梵·阿斯特雷亚 · 1月1日";
})();
