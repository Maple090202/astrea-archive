(() => {
 const sectionNames={profile:"角色总览",abilities:"身份与能力",relations:"人物关系",family:"家族背景",timeline:"剧情经历",appearances:"作品出场", "visual-index":"视觉资料",archive:"资料中心","wiki-dossiers":"Wiki 与问答",sources:"来源考据"};
 const knownSources=[
  [/作者问答|作者官方问答|问答摘录|问答：|问答存档/i,"qa","作者问答"],
  [/Wiki|社区|粉丝文章|中文 Wiki|社区长文/i,"wiki","Wiki／社区整理"],
  [/WEB|原作|章节|正文|第[一二三四五六七八九十\d]+章/i,"original","原作正文"],
  [/官方|公式|TV动画|角色页|官方角色/i,"official","官方资料"]
 ];
 const inferSource=(el,txt)=>{
  const cls=(el.className||"").toString();
  if(/life-dossier|relationship-dossier|reading-grid|dossier-reading/.test(cls)) return ["analysis","文本观察／档案解读"];
  for(const [re,key,label] of knownSources) if(re.test(txt)) return [key,label];
  return ["analysis","档案整理"];
 };
 const entries=[];
 document.querySelectorAll("main .section").forEach(section=>{
  const sid=section.id||"profile";
  section.querySelectorAll("article,.time-item,.chapter-group,.wiki-dossier,.info-card,.dossier-card,.appearance-entry,.quote-panel,.data-row").forEach(el=>{
   if(el.closest(".archive-fold") && el.matches("article")){} 
   const text=(el.innerText||el.textContent||"").replace(/\s+/g," ").trim();
   if(text.length<24) return;
   const heading=el.querySelector("h2,h3,h4,b,strong,label");
   const title=(heading?.innerText||heading?.textContent||sectionNames[sid]||"档案条目").trim();
   const [source,sourceLabel]=inferSource(el,text);
   if(!el.id){el.id="archive-hit-"+entries.length;}\n   const anchor="#"+el.id;
   entries.push({section:sid,category:sectionNames[sid]||sid,title,text,source,sourceLabel,anchor});
  });
 });
 const input=document.getElementById("globalArchiveSearch");
 const cat=document.getElementById("globalSearchCategory");
 const src=document.getElementById("globalSearchSource");
 const results=document.getElementById("globalSearchResults");
 const count=document.getElementById("globalSearchCount");
 if(!input||!results) return;
 const render=()=>{
  const q=input.value.trim().toLocaleLowerCase();
  const c=cat.value,s=src.value;
  if(!q){count.textContent="输入关键词开始检索";results.innerHTML='<p class="global-search-empty">输入关键词，即可跨分类查找档案内容。</p>';return;}
  const words=q.split(/\s+/).filter(Boolean);
  const found=entries.filter(x=>(c==="all"||x.section===c)&&(s==="all"||x.source===s)&&words.every(w=>(x.title+" "+x.text+" "+x.category).toLocaleLowerCase().includes(w))).slice(0,50);
  count.textContent="找到 "+found.length+" 条匹配资料"+(found.length===50?"（最多显示50条）":"");
  results.innerHTML=found.length?found.map(x=>'<a class="global-search-result" href="'+x.anchor+'"><span class="global-result-meta">'+x.category+' · '+x.sourceLabel+'</span><b>'+escapeHtml(x.title)+'</b><p>'+escapeHtml(x.text.slice(0,190))+(x.text.length>190?"…":"")+'</p><i>跳转至档案 ↗</i></a>').join(""):'<p class="global-search-empty">没有找到匹配内容。试试更短的关键词，或放宽来源／分类筛选。</p>';
 };
 function escapeHtml(t){return t.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 input.addEventListener("input",render);cat.addEventListener("change",render);src.addEventListener("change",render);
 document.getElementById("globalSearchClear")?.addEventListener("click",()=>{input.value="";cat.value="all";src.value="all";render();input.focus();});
 document.addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();input.focus();}});
 document.querySelectorAll(".section-head").forEach(head=>{
  const section=head.closest(".section"); if(!section)return;
  const id=section.id;
  const label=sectionNames[id]; if(!label)return;
  head.dataset.archiveCategory=id;
  const pill=document.createElement("span");pill.className="archive-category-tag";pill.textContent=label;
  head.appendChild(pill);
 });
})();
