/* Shared filters for chronology, appearances and visual assets. */
(() => {
  "use strict";
  const modules = [
    {bar:".chronology-filterbar",container:".timeline",button:"[data-chronology-filter]",item:".time-item[data-chronology-kind]",value:"chronologyKind",buttonKey:"chronologyFilter",count:".chronology-filter-count",unit:"个节点"},
    {bar:".appearance-filterbar",container:"#appearances",button:"[data-appearance-filter]",item:".appearance-entry[data-appearance-kind]",value:"appearanceKind",buttonKey:"appearanceFilter",count:".appearance-filter-count",unit:"条记录"},
    {bar:".visual-filterbar",container:".visual-gallery",button:"[data-visual-filter]",item:".visual-card[data-visual-kind]",value:"visualKind",buttonKey:"visualFilter",count:".visual-filter-count",unit:"件素材"}
  ];
  modules.forEach(config => {
    const bar=document.querySelector(config.bar), container=document.querySelector(config.container);
    if(!bar||!container)return;
    const buttons=[...bar.querySelectorAll(config.button)], items=[...container.querySelectorAll(config.item)], count=bar.querySelector(config.count);
    if(!buttons.length||!items.length)return;
    const key=config.buttonKey;
    const apply=filter=>{
      let visible=0;
      items.forEach(item=>{const show=filter==="all"||item.dataset[config.value]===filter;item.hidden=!show;if(show)visible++;});
      buttons.forEach(button=>{const active=button.dataset[key]===filter;button.classList.toggle("is-active",active);button.setAttribute("aria-pressed",String(active));});
      if(count)count.textContent="显示 "+visible+" / "+items.length+" "+config.unit;
    };
    buttons.forEach(button=>button.addEventListener("click",()=>apply(button.dataset[key])));
    apply("all");
  });
})();