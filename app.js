const seedRecords = [
 {id:"official-profile",title:"官方角色介绍",season:"other",type:"official",verified:true,notes:"TV动画官方角色页：角色身份、称号、所属与声优信息。",source:"https://re-zero-anime.jp/tv/character/",image:""},
 {id:"original-profile",title:"原作官方角色介绍",season:"other",type:"official",verified:true,notes:"原作官方角色页，含人物外观与角色简介。",source:"https://www.re-zero.com/character/",image:""},
 {id:"season1-design",title:"第一季角色视觉资料（待补档）",season:"season1",type:"design",verified:false,notes:"等待补充可追溯的官方设定图、三视图或制作资料。",source:"",image:""},
 {id:"season2-costume",title:"第二季服装与造型（待补档）",season:"season2",type:"costume",verified:false,notes:"请在添加资料时注明集数、场景或设定集页码。",source:"",image:""},
 {id:"season3-production",title:"第三季制作资料（待补档）",season:"season3",type:"production",verified:false,notes:"待收录官方公开的设定资料与制作人员发布内容。",source:"",image:""}
];
const labels={season1:"第一季",season2:"第二季",season3:"第三季",other:"其他 / 未标注",design:"角色设计",costume:"服装造型",expression:"表情差分",official:"官方资料",production:"制作资料",fan:"待核验"};
const STORE="astrea-archive-v1";
let records=[],favorites=new Set(),activeChip="all";
try{const saved=JSON.parse(localStorage.getItem(STORE)||"{}");records=saved.records||seedRecords;favorites=new Set(saved.favorites||[])}catch(e){records=seedRecords}
const $=s=>document.querySelector(s);
function persist(){localStorage.setItem(STORE,JSON.stringify({records,favorites:[...favorites]}))}
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 const q=$("#searchInput").value.trim().toLowerCase(),season=$("#seasonFilter").value,type=$("#typeFilter").value;
 const filtered=records.filter(r=>{
  const text=[r.title,r.notes,r.source,labels[r.type],labels[r.season]].join(" ").toLowerCase();
  return (!q||text.includes(q))&&(season==="all"||r.season===season)&&(type==="all"||r.type===type)&&
   (activeChip==="all"||(activeChip==="verified"&&r.verified)||(activeChip==="unverified"&&!r.verified)||(activeChip==="favorites"&&favorites.has(r.id)));
 });
 $("#recordGrid").innerHTML=filtered.map(r=>`<article class="record-card">
  <div class="record-thumb">${r.image?`<img src="${escapeHTML(r.image)}" alt="${escapeHTML(r.title)}" loading="lazy" onerror="this.remove()">`:`<span class="placeholder-mark">A</span>`}
   <span class="record-status ${r.verified?"":"unverified"}">${r.verified?"✓ 已核验":"待核验"}</span></div>
  <div class="card-body"><div class="card-meta"><span>${labels[r.season]||"其他"}</span><span>${labels[r.type]||"资料"}</span></div>
   <h3>${escapeHTML(r.title)}</h3><p>${escapeHTML(r.notes||"暂无备注")}</p>
   <div class="card-actions"><button data-detail="${r.id}">查看详情 ↗</button><button class="favorite" title="收藏" data-fav="${r.id}">${favorites.has(r.id)?"★":"☆"}</button></div></div></article>`).join("");
 $("#recordCount").textContent=`显示 ${filtered.length} / ${records.length} 条记录`;
 $("#emptyState").hidden=filtered.length!==0;
}
$("#searchInput").addEventListener("input",render);$("#seasonFilter").addEventListener("change",render);$("#typeFilter").addEventListener("change",render);
$("#resetFilters").addEventListener("click",()=>{$("#searchInput").value="";$("#seasonFilter").value="all";$("#typeFilter").value="all";activeChip="all";document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c.dataset.chip==="all"));render()});
document.querySelectorAll(".chip").forEach(c=>c.addEventListener("click",()=>{activeChip=c.dataset.chip;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===c));render()}));
$("#recordGrid").addEventListener("click",e=>{
 const fav=e.target.closest("[data-fav]");if(fav){const id=fav.dataset.fav;favorites.has(id)?favorites.delete(id):favorites.add(id);persist();render();return}
 const detail=e.target.closest("[data-detail]");if(detail){const r=records.find(x=>x.id===detail.dataset.detail);if(!r)return;
 $("#detailContent").innerHTML=`<p class="eyebrow">${labels[r.season]} / ${labels[r.type]}</p><h2>${escapeHTML(r.title)}</h2>${r.image?`<img src="${escapeHTML(r.image)}" alt="${escapeHTML(r.title)}">`:""}<p>${escapeHTML(r.notes||"暂无备注")}</p><p>核验状态：${r.verified?"官方来源已核验":"待核验"}</p><div class="detail-links">${r.source?`<a href="${escapeHTML(r.source)}" target="_blank" rel="noreferrer">打开来源 ↗</a>`:""}<a href="#" id="deleteRecord" data-id="${r.id}">删除此记录</a></div>`;
 $("#detailDialog").showModal();
 }
});
$("#detailContent").addEventListener("click",e=>{if(e.target.id==="deleteRecord"){e.preventDefault();if(confirm("确定删除这条记录？")){records=records.filter(r=>r.id!==e.target.dataset.id);favorites.delete(e.target.dataset.id);persist();$("#detailDialog").close();render()}}});
$("#detailClose").addEventListener("click",()=>$("#detailDialog").close());
$("#openAdd").addEventListener("click",()=>$("#addDialog").showModal());
$("#addForm").addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(e.currentTarget);
 const record={id:"r-"+Date.now(),title:f.get("title"),season:f.get("season"),type:f.get("type"),image:f.get("image"),source:f.get("source"),notes:f.get("notes"),verified:f.get("verified")==="on"};
 records.unshift(record);persist();e.currentTarget.reset();$("#addDialog").close();render();
});
$("#menuToggle").addEventListener("click",()=>document.querySelector(".topbar nav").classList.toggle("open"));
document.querySelectorAll(".topbar nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".topbar nav").classList.remove("open")));
render();
