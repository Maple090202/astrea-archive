(() => {
  const items = [
    ["top","档案首页","✦","总览"],
    ["global-search","全站搜索","⌕","检索"],
    ["profile","角色总览","01","人物"],
    ["abilities","身份与能力","02","设定"],
    ["relations","人物关系","03","关系"],
    ["relationship-constellation","关系图谱","↗","关系"],
    ["family","家族背景","04","家族"],
    ["timeline","剧情经历","05","剧情"],
    ["appearances","作品出场","06","作品"],
    ["visual-index","视觉资料","07","图库"],
    ["archive","资料中心","08","资料"],
    ["quote-vault","莱茵哈鲁特语录","❝","语录"],
    ["wiki-dossiers","Wiki 与问答","09","资料"],
    ["sources","来源与考据","10","资料"]
  ];
  if (document.getElementById("archive-sidebar")) return;
  const aside=document.createElement("aside");
  aside.id="archive-sidebar";
  aside.className="archive-sidebar";
  aside.setAttribute("aria-label","档案快速定位");
  aside.innerHTML=`
    <div class="sidebar-brand"><span>✦</span><b>ASTREA <i>ARCHIVE</i></b></div>
    <div class="sidebar-caption">QUICK ACCESS / 快速定位</div>
    <nav class="sidebar-links" aria-label="档案分类导航"></nav>
    <div class="sidebar-bottom"><span>THE SWORD SAINT</span><button type="button" id="sidebarTop">回到顶部 ↑</button></div>`;
  const nav=aside.querySelector("nav");
  items.forEach(([id,label,icon,group])=>{
    const a=document.createElement("a");
    a.href="#"+id;
    a.dataset.target=id;
    a.innerHTML='<span class="sidebar-icon" aria-hidden="true">'+icon+'</span><span class="sidebar-label">'+label+'</span>';
    if(id==="relationship-constellation"||id==="quote-vault") a.className="sidebar-subitem";
    nav.append(a);
  });
  const toggle=document.createElement("button");
  toggle.type="button";toggle.id="sidebarToggle";toggle.className="sidebar-mobile-toggle";
  toggle.setAttribute("aria-label","打开快速定位侧边栏");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";
  const scrim=document.createElement("button");
  scrim.type="button";scrim.className="sidebar-scrim";scrim.setAttribute("aria-label","关闭导航");
  document.body.append(aside,toggle,scrim);
  const close=()=>{aside.classList.remove("is-open");scrim.classList.remove("is-visible");toggle.setAttribute("aria-expanded","false");};
  toggle.addEventListener("click",()=>{const open=!aside.classList.contains("is-open");aside.classList.toggle("is-open",open);scrim.classList.toggle("is-visible",open);toggle.setAttribute("aria-expanded",String(open));});
  scrim.addEventListener("click",close);
  nav.addEventListener("click",e=>{if(e.target.closest("a"))close();});
  aside.querySelector("#sidebarTop").addEventListener("click",()=>{window.scrollTo({top:0,behavior:"smooth"});close();});
  const links=[...nav.querySelectorAll("a")];
  const targets=links.map(a=>document.getElementById(a.dataset.target)).filter(Boolean);
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        links.forEach(a=>{const active=a.dataset.target===entry.target.id;a.classList.toggle("is-active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});
      });
    },{rootMargin:"-18% 0px -68% 0px",threshold:0});
    targets.forEach(el=>observer.observe(el));
  }
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
})();