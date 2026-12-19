(() => {
  const items = [
    ["top","档案首页","✦"],["global-search","全站搜索","⌕"],
    ["profile","角色总览","01"],["abilities","身份与能力","02"],
    ["relations","人物关系","03"],["relationship-constellation","关系图谱","↗"],
    ["family","家族背景","04"],["timeline","剧情经历","05"],
    ["appearances","作品出场","06"],["visual-index","视觉资料","07"],
    ["archive","资料中心","08"],["quote-vault","莱茵哈鲁特语录","❝"],
    ["wiki-dossiers","Wiki 与问答","09"],["sources","来源与考据","10"]
  ];
  function init(){
    let aside=document.getElementById("archive-sidebar");
    if(!aside){
      aside=document.createElement("aside");aside.id="archive-sidebar";aside.className="archive-sidebar";
      aside.setAttribute("aria-label","档案快速定位");
      aside.innerHTML='<div class="sidebar-brand"><span>✦</span><b>ASTREA <i>ARCHIVE</i></b></div><div class="sidebar-caption">QUICK ACCESS / 快速定位</div><nav class="sidebar-links" aria-label="档案分类导航"></nav><div class="sidebar-bottom"><span>THE SWORD SAINT</span><button type="button" id="sidebarTop">回到顶部 ↑</button></div>';
      const nav=aside.querySelector("nav");
      items.forEach(([id,label,icon])=>{const a=document.createElement("a");a.href="#"+id;a.dataset.target=id;a.innerHTML='<span class="sidebar-icon" aria-hidden="true">'+icon+'</span><span class="sidebar-label">'+label+'</span>';if(id==="relationship-constellation"||id==="quote-vault")a.className="sidebar-subitem";nav.append(a);});
      document.body.append(aside);
    }
    let toggle=document.getElementById("sidebarToggle");
    if(!toggle){toggle=document.createElement("button");toggle.type="button";toggle.id="sidebarToggle";toggle.className="sidebar-mobile-toggle";toggle.setAttribute("aria-label","打开快速定位侧边栏");toggle.setAttribute("aria-expanded","false");toggle.innerHTML='<span aria-hidden="true">☰</span><b>目录</b>';document.body.append(toggle);}
    let scrim=document.querySelector(".sidebar-scrim");
    if(!scrim){scrim=document.createElement("button");scrim.type="button";scrim.className="sidebar-scrim";scrim.setAttribute("aria-label","关闭导航");document.body.append(scrim);}
    const close=()=>{aside.classList.remove("is-open");scrim.classList.remove("is-visible");toggle.setAttribute("aria-expanded","false");};
    toggle.onclick=()=>{const open=!aside.classList.contains("is-open");aside.classList.toggle("is-open",open);scrim.classList.toggle("is-visible",open);toggle.setAttribute("aria-expanded",String(open));};
    scrim.onclick=close;
    aside.querySelector("nav").onclick=e=>{if(e.target.closest("a"))close();};
    aside.querySelector("#sidebarTop").onclick=()=>{window.scrollTo({top:0,behavior:"smooth"});close();};
    document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
    const links=[...aside.querySelectorAll("nav a")];
    if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;links.forEach(a=>{const active=a.dataset.target===entry.target.id;a.classList.toggle("is-active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});}),{rootMargin:"-18% 0px -68% 0px"});links.forEach(a=>{const target=document.getElementById(a.dataset.target);if(target)observer.observe(target);});}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();