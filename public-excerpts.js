(() => {
"use strict";
const root=document.getElementById("publicReinhardExcerpts");if(!root)return;
fetch("reinhard-excerpts.json").then(r=>{if(!r.ok)throw Error("摘录暂时无法载入");return r.json();}).then(data=>{
const note=document.createElement("p");note.className="excerpt-source-note";note.textContent=data.source;root.append(note);
for(const type of ["本人出场","他人谈及"]){const items=data.excerpts.filter(x=>x.type===type);if(!items.length)continue;const h=document.createElement("h3");h.className="excerpt-group-title";h.textContent=type==="本人出场"?"莱茵哈鲁特本人出场":"其他角色谈及莱茵哈鲁特";root.append(h);
for(const item of items){const card=document.createElement("article");card.className="public-excerpt";card.id="excerpt-"+item.id;
const top=document.createElement("div");top.className="excerpt-topline";const a=document.createElement("span");a.textContent=item.type;const b=document.createElement("span");b.textContent="第"+item.volume+"卷 · "+item.chapter;top.append(a,b);
const body=document.createElement("div");body.className="excerpt-body";item.text.split(/\n\s*\n/).forEach(t=>{if(t.trim()){const p=document.createElement("p");p.textContent=t;body.append(p);}});
const foot=document.createElement("div");foot.className="excerpt-foot";const loc=document.createElement("span");loc.textContent="档案定位："+item.lines+" · "+item.tags.join(" / ");foot.append(loc);if(item.sourceUrl){const sourceLink=document.createElement("a");sourceLink.href=item.sourceUrl;sourceLink.target="_blank";sourceLink.rel="noopener noreferrer";sourceLink.textContent=item.sourceLabel||"打开原文";sourceLink.className="excerpt-original-link";foot.append(sourceLink)}else{const pending=document.createElement("span");pending.className="excerpt-source-pending";pending.textContent=item.sourceLabel||"原文链接待核验";foot.append(pending)}
if(item.related.length){const links=document.createElement("div");links.className="excerpt-related";item.related.forEach(id=>{const target=data.excerpts.find(x=>x.id===id);if(!target)return;const link=document.createElement("a");link.href="#excerpt-"+id;link.textContent="关联摘录："+target.chapter;link.addEventListener("click",()=>{document.querySelectorAll(".public-excerpt.highlighted").forEach(n=>n.classList.remove("highlighted"));setTimeout(()=>document.getElementById("excerpt-"+id)?.classList.add("highlighted"),50);});links.append(link);});foot.append(links);}
card.append(top,body,foot);root.append(card);}
}
}).catch(e=>{root.textContent=e.message;});
})();