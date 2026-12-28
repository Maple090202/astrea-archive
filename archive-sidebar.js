(() => {
"use strict";
const items=[["index.html#top","档案首页","✦"],["catalog.html","内容分类","00"],["character.html","人物档案","01"],["relationships.html","人物关系","02"],["story.html","剧情经历","03"],["visuals.html","视觉资料","04"],["library.html","资料考据","05"],["reader.html","章节考据室","06"],["original-archive.html","原文阅览","07"],["index.html#global-search","全站搜索","⌕"]];
const KEY="astrea-sidebar-position";
function getSidebar(){
 let a=document.getElementById("archive-sidebar");
 if(!a){a=document.createElement("aside");a.id="archive-sidebar";a.className="archive-sidebar";a.setAttribute("aria-label","档案分区导航");
 a.innerHTML='<div class="sidebar-brand"><span>✦</span><b>ASTREA <i>ARCHIVE</i></b></div><div class="sidebar-caption">ARCHIVE SECTIONS / 档案分区</div><nav class="sidebar-links" aria-label="档案分类导航"></nav><div class="sidebar-bottom"><span>THE SWORD SAINT</span><button type="button" id="sidebarTop">回到顶部 ↑</button></div>';
 const nav=a.querySelector("nav");items.forEach(([href,label,icon])=>{const link=document.createElement("a");link.href=href;link.innerHTML='<span class="sidebar-icon" aria-hidden="true">'+icon+'</span><span class="sidebar-label">'+label+'</span>';nav.append(link);});document.body.append(a);}
 return a;
}
function getToggle(){
 let b=document.getElementById("sidebarToggle");
 if(!b){b=document.createElement("button");b.type="button";b.id="sidebarToggle";b.className="sidebar-mobile-toggle";b.setAttribute("aria-label","打开档案分区导航");b.setAttribute("aria-expanded","false");b.innerHTML='<span aria-hidden="true">☰</span><b>目录</b>';document.body.append(b);}
 return b;
}
function getScrim(){let b=document.querySelector(".sidebar-scrim");if(!b){b=document.createElement("button");b.type="button";b.className="sidebar-scrim";b.setAttribute("aria-label","关闭导航");b.hidden=true;document.body.append(b);}return b;}
function enableDrag(b){
 if(b.dataset.dragReady==="1")return;b.dataset.dragReady="1";b.style.touchAction="none";b.style.userSelect="none";b.style.webkitUserSelect="none";b.setAttribute("aria-keyshortcuts","Alt+ArrowUp Alt+ArrowDown Alt+ArrowLeft Alt+ArrowRight");b.title="按住目录按钮拖动可移动位置；Alt + 方向键可微调";
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 const place=(x,y)=>{b.style.position="fixed";b.style.left=clamp(x,0,Math.max(0,innerWidth-b.offsetWidth))+"px";b.style.top=clamp(y,0,Math.max(0,innerHeight-b.offsetHeight))+"px";b.style.right="auto";b.style.bottom="auto";};
 const save=()=>{const r=b.getBoundingClientRect();try{localStorage.setItem(KEY,JSON.stringify({x:Math.round(r.left),y:Math.round(r.top)}));}catch(_){}};
 try{const p=JSON.parse(localStorage.getItem(KEY)||"null");if(p&&Number.isFinite(p.x)&&Number.isFinite(p.y))requestAnimationFrame(()=>place(p.x,p.y));}catch(_){}
 let state=null,moved=false,suppress=false;
 b.addEventListener("pointerdown",e=>{if(state|| (e.pointerType==="mouse"&&e.button!==0))return;const r=b.getBoundingClientRect();state={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top};moved=false;try{b.setPointerCapture(e.pointerId);}catch(_){}});
 b.addEventListener("pointermove",e=>{if(!state||e.pointerId!==state.id)return;const dx=e.clientX-state.x,dy=e.clientY-state.y;if(!moved&&Math.hypot(dx,dy)<5)return;moved=true;e.preventDefault();place(state.left+dx,state.top+dy);},{passive:false});
 const suppressNextClick=()=>{suppress=true;b.dataset.justDragged="1";requestAnimationFrame(()=>{suppress=false;delete b.dataset.justDragged;});};
 const finish=e=>{if(!state||(e.pointerId!==undefined&&e.pointerId!==state.id))return;if(moved){save();suppressNextClick();}state=null;};
 const cancel=e=>{if(!state||(e.pointerId!==undefined&&e.pointerId!==state.id))return;if(moved){place(state.left,state.top);suppressNextClick();}state=null;};
 b.addEventListener("pointerup",finish);b.addEventListener("pointercancel",cancel);b.addEventListener("lostpointercapture",cancel);
 b.addEventListener("click",e=>{if(!suppress&&b.dataset.justDragged!=="1")return;e.preventDefault();e.stopImmediatePropagation();},true);
 window.addEventListener("resize",()=>{const r=b.getBoundingClientRect();if(b.style.left||b.style.top){place(r.left,r.top);save();}});
 b.addEventListener("keydown",e=>{if(!e.altKey||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key))return;e.preventDefault();const r=b.getBoundingClientRect(),step=e.shiftKey?24:8;place(r.left+(e.key==="ArrowLeft"?-step:e.key==="ArrowRight"?step:0),r.top+(e.key==="ArrowUp"?-step:e.key==="ArrowDown"?step:0));save();});
}
function init(){
 const a=getSidebar(),b=getToggle(),scrim=getScrim();enableDrag(b);
 const close=()=>{a.classList.remove("is-open");scrim.classList.remove("is-visible");scrim.hidden=true;b.setAttribute("aria-expanded","false");b.setAttribute("aria-label","打开档案分区导航");};
 b.addEventListener("click",()=>{const open=!a.classList.contains("is-open");a.classList.toggle("is-open",open);scrim.hidden=!open;scrim.classList.toggle("is-visible",open);b.setAttribute("aria-expanded",String(open));b.setAttribute("aria-label",open?"关闭档案分区导航":"打开档案分区导航");});
 scrim.addEventListener("click",close);a.querySelector("nav")?.addEventListener("click",e=>{if(e.target.closest("a"))close();});a.querySelector("#sidebarTop")?.addEventListener("click",()=>{scrollTo({top:0,behavior:"smooth"});close();});document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
 const page=location.pathname.split("/").pop()||"index.html";a.querySelectorAll("nav a").forEach(link=>{const target=(link.getAttribute("href")||"").split("#")[0];if(target===page)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();