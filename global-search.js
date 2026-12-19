(() => {
 const sectionNames={profile:"角色总览",abilities:"身份与能力",relations:"人物关系",family:"家族背景",timeline:"剧情经历",appearances:"作品出场","visual-index":"视觉资料",archive:"语录与资料中心","wiki-dossiers":"Wiki 与问答",sources:"来源与考据"};
 const pageFor={profile:"character.html",abilities:"character.html",relations:"relationships.html",family:"relationships.html",timeline:"story.html",appearances:"story.html","visual-index":"visuals.html",archive:"library.html","wiki-dossiers":"library.html",sources:"library.html"};
 const sourceRules=[[/作者问答|作者官方问答|问答摘录|问答：|问答存档/i,"qa","作者问答"],[/Wiki|社区|粉丝文章|中文 Wiki|社区长文/i,"wiki","Wiki／社区整理"],[/WEB|原作|章节|正文|第[一二三四五六七八九十\d]+章/i,"original","原作正文"],[/官方|公式|TV动画|角色页|官方角色/i,"official","官方资料"]];
 const infer=(el,txt)=>{const cls=(el.className||"").toString();if(/life-dossier|relationship-dossier|reading-grid|dossier-reading/.test(cls))return["analysis","文本观察／档案解读"];for(const [re,k,l] of sourceRules)if(re.test(txt))return[k,l];return["analysis","档案整理"];};
 const input=document.getElementById("globalArchiveSearch"),cat=document.getElementById("globalSearchCategory"),src=document.getElementById("globalSearchSource"),results=document.getElementById("globalSearchResults"),count=document.getElementById("globalSearchCount");
 if(!input||!results)return;
 const entries=[];
 const seenEntries=new Set();
 const escapeHtml=t=>t.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const collect=(doc)=>{
  doc.querySelectorAll("main .section").forEach(section=>{
   const sid=section.id||"profile";
   section.querySelectorAll("article,.time-item,.chapter-group,.wiki-dossier,.info-card,.dossier-card,.appearance-entry,.quote-panel,.data-row").forEach(el=>{
    const txt=(el.textContent||"").replace(/\s+/g," ").trim();if(txt.length<24)return;
    const heading=el.querySelector("h2,h3,h4,b,strong,label");
    const title=(heading?.textContent||sectionNames[sid]||"档案条目").trim();
    const [source,sourceLabel]=infer(el,txt);
    // The current page is indexed once directly and again through fetch(); collapse exact duplicates.
    const fingerprint=[sid,title,txt].join("\u241f");
    if(seenEntries.has(fingerprint))return;
    seenEntries.add(fingerprint);
    const targetId=el.id||sid;\n    entries.push({section:sid,category:sectionNames[sid]||sid,title,text:txt,source,sourceLabel,url:(pageFor[sid]||"index.html")+"#"+encodeURIComponent(targetId)});
   });
  });
 };
 const load=async()=>{
  collect(document);
  const pages=[...new Set(Object.values(pageFor))];
  await Promise.all(pages.map(async page=>{try{const response=await fetch(page);if(!response.ok)return;const text=await response.text();collect(new DOMParser().parseFromString(text,"text/html"));}catch(_){}}));
  render();
 };
 const render=()=>{
  const q=input.value.trim().toLocaleLowerCase(),c=cat?.value||"all",s=src?.value||"all";
  if(!q){count.textContent="输入关键词开始检索";results.innerHTML='<p class="global-search-empty">输入关键词，即可跨分区查找档案内容。</p>';return;}
  const words=q.split(/\s+/).filter(Boolean);
  const found=entries.filter(x=>(c==="all"||x.section===c)&&(s==="all"||x.source===s)&&words.every(w=>(x.title+" "+x.text+" "+x.category).toLocaleLowerCase().includes(w))).slice(0,50);
  count.textContent="找到 "+found.length+" 条匹配资料"+(found.length===50?"（最多显示50条）":"");
  results.innerHTML=found.length?found.map(x=>'<a class="global-search-result" href="'+x.url+'"><span class="global-result-meta">'+x.category+' · '+x.sourceLabel+'</span><b>'+escapeHtml(x.title)+'</b><p>'+escapeHtml(x.text.slice(0,190))+(x.text.length>190?"…":"")+'</p><i>前往所属分区 ↗</i></a>').join(""):'<p class="global-search-empty">没有找到匹配内容。试试更短的关键词，或放宽来源／分类筛选。</p>';
 };
 input.addEventListener("input",render);cat?.addEventListener("change",render);src?.addEventListener("change",render);
 document.getElementById("globalSearchClear")?.addEventListener("click",()=>{input.value="";if(cat)cat.value="all";if(src)src.value="all";render();input.focus();});
 document.addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();input.focus();}});
 load();
})();