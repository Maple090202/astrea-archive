const seedRecords = [
  {title:"原作官方角色介绍",status:"verified",note:"https://www.re-zero.com/character/ 角色简介、人物描述与标志性台词。"},
  {title:"TV动画官方角色页",status:"verified",note:"https://re-zero-anime.jp/tv/character/ 莱茵哈鲁特身份、剑圣称号与菲鲁特骑士身份。"},
  {title:"WEB版中文目录",status:"verified",note:"社区汉化目录。用于章节定位，不能与文库版自动视为同一文本。"},
  {title:"阿斯特雷亚家族详细谱系",status:"pending",note:"需要逐项回到原作、动画官方角色页核对。"},
  {title:"加护名称与效果清单",status:"pending",note:"逐条补充首次出现章节、效果、限制与版本差异。"},
  {title:"动画／游戏／外传出场索引",status:"pending",note:"建立独立媒介索引，区分正篇、改编与衍生作品。"}
];
const key = "astreaArchiveRecordsV2";
let records;
try { records = JSON.parse(localStorage.getItem(key)) || seedRecords; } catch { records = seedRecords; }
const list = document.getElementById("recordList");
const search = document.getElementById("searchInput");
const filter = document.getElementById("statusFilter");
function render(){
  const q = (search.value || "").trim().toLowerCase();
  const f = filter.value;
  const shown = records.filter(r => (f==="all" || r.status===f) && (r.title+" "+r.note).toLowerCase().includes(q));
  list.innerHTML = shown.length ? shown.map(r => `<article class="record"><b>${escapeHTML(r.title)}</b><p>${escapeHTML(r.note || "")}</p><small>${r.status==="verified"?"已有来源":"待核验"}</small></article>`).join("") : `<p class="source-note">没有找到匹配的记录。</p>`;
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
search.addEventListener("input",render);
filter.addEventListener("change",render);
document.getElementById("recordForm").addEventListener("submit",e=>{
  e.preventDefault();
  records.unshift({title:document.getElementById("recordTitle").value.trim(),status:document.getElementById("recordStatus").value,note:document.getElementById("recordNote").value.trim()});
  localStorage.setItem(key,JSON.stringify(records));
  e.target.reset(); render();
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
render();
