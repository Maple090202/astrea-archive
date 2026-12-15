(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const DB_NAME = "astrea-private-novel-library";
  const STORE = "novel";
  let db = null, library = null, selectedId = null, filtered = [];
  const heading = /^(?:序章.*|终章.*|第[一二三四五六七八九十百零0-9]+章.*|幕间.*|后记|文前|版权信息)$/;
  const volumeHeading = /^(\d{2})从零开始的异世界生活$/;
  const typeNames = {chapter:"正文章节",prologue:"序章",epilogue:"终章",interlude:"幕间",afterword:"后记",frontmatter:"卷首资料"};
  function status(msg, error) {
    const el=$("novelImportStatus"); if(!el)return;
    el.textContent=msg; el.className=error?"novel-status error":"novel-status";
  }
  function openDB() {
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open(DB_NAME,1);
      req.onupgradeneeded=()=>req.result.createObjectStore(STORE,{keyPath:"id"});
      req.onsuccess=()=>{db=req.result;resolve(db);};
      req.onerror=()=>reject(req.error);
    });
  }
  function transact(mode, fn) {
    return new Promise((resolve,reject)=>{
      const tx=db.transaction(STORE,mode), store=tx.objectStore(STORE);
      let result;
      try { result=fn(store); } catch(e){reject(e);return;}
      tx.oncomplete=()=>resolve(result);
      tx.onerror=()=>reject(tx.error);
      tx.onabort=()=>reject(tx.error);
    });
  }
  function getSaved() {
    return new Promise((resolve,reject)=>{
      const req=db.transaction(STORE,"readonly").objectStore(STORE).get("current");
      req.onsuccess=()=>resolve(req.result||null); req.onerror=()=>reject(req.error);
    });
  }
  function parse(raw, filename) {
    const lines=raw.replace(/^\uFEFF/,"").split(/\r\n|\n|\r/);
    const volumes=[], volumeAt=[];
    lines.forEach((line,i)=>{
      const m=line.trim().match(volumeHeading);
      if(m) volumes.push({number:Number(m[1]),title:line.trim(),startLine:i+1});
    });
    volumes.forEach((v,i)=>{v.endLine=i+1<volumes.length?volumes[i+1].startLine-1:lines.length;});
    let volume=0, starts=[];
    lines.forEach((line,i)=>{
      const s=line.trim(), vm=s.match(volumeHeading);
      if(vm){volume=Number(vm[1]);}
      if(heading.test(s)) {
        let type="chapter";
        if(s.startsWith("序章"))type="prologue";
        else if(s.startsWith("终章"))type="epilogue";
        else if(s.startsWith("幕间"))type="interlude";
        else if(s==="后记")type="afterword";
        else if(s==="文前"||s==="版权信息")type="frontmatter";
        starts.push({id:"sec-"+(starts.length+1),title:s,type:type,volume:volume||null,startLine:i+1});
      }
    });
    starts.forEach((s,i)=>{
      s.endLine=i+1<starts.length?starts[i+1].startLine-1:lines.length;
      s.text=lines.slice(s.startLine-1,s.endLine).join("\n").trim();
      s.charCount=s.text.length;
      s.missingMarkers=(s.text.match(/下载失败/g)||[]).length;
    });
    const missing=(raw.match(/下载失败/g)||[]).length;
    return {filename:filename,raw:raw,lines:lines.length,characters:raw.length,volumes:volumes,sections:starts,missing:missing,importedAt:new Date().toISOString()};
  }
  function addStat(parent,label,value) {
    const box=document.createElement("span"); box.className="novel-stat";
    const b=document.createElement("b"); b.textContent=String(value);
    const t=document.createElement("span"); t.textContent=label;
    box.append(b,t); parent.append(box);
  }
  function showStats() {
    const el=$("novelStats"); el.hidden=false; el.replaceChildren();
    addStat(el,"卷",library.volumes.length);
    addStat(el,"识别章节标题",library.sections.filter(s=>s.type==="chapter").length);
    addStat(el,"全部分段",library.sections.length);
    addStat(el,"下载失败标记",library.missing);
    const warning=document.createElement("p");
    warning.className="novel-warning";
    warning.textContent="注意：源文件自报318章；按标题解析到178个正文章节标题。另检测到"+library.missing+"处“本章下载失败”标记，不能视为完整文本。";
    el.append(warning);
  }
  function buildVolumeOptions() {
    const select=$("novelVolume"); select.replaceChildren();
    const all=document.createElement("option"); all.value="all"; all.textContent="全部卷数"; select.append(all);
    library.volumes.forEach(v=>{const o=document.createElement("option");o.value=String(v.number);o.textContent="第"+v.number+"卷";select.append(o);});
  }
  function renderNav() {
    const nav=$("novelToc"); nav.replaceChildren();
    const vol=$("novelVolume").value, type=$("novelType").value, q=$("novelSearch").value.trim().toLowerCase();
    filtered=library.sections.filter(s=>(vol==="all"||String(s.volume)===vol)&&(type==="all"||s.type===type)&&(!q||(s.title+" "+s.text).toLowerCase().includes(q)));
    if(!filtered.length){const p=document.createElement("p");p.className="novel-empty";p.textContent="没有找到匹配内容。";nav.append(p);return;}
    let lastVolume=null;
    filtered.forEach(s=>{
      if(s.volume!==lastVolume){lastVolume=s.volume;const h=document.createElement("div");h.className="novel-toc-volume";h.textContent="第"+(s.volume||"—")+"卷";nav.append(h);}
      const btn=document.createElement("button");btn.type="button";btn.className="novel-toc-item"+(s.id===selectedId?" active":"");
      const title=document.createElement("span");title.textContent=s.title;
      const meta=document.createElement("small");meta.textContent=(typeNames[s.type]||s.type)+" · L"+s.startLine+"–"+s.endLine;
      btn.append(title,meta);btn.addEventListener("click",()=>{selectedId=s.id;renderNav();renderSection(s);});
      nav.append(btn);
    });
  }
  function renderSection(s) {
    const root=$("novelReading"); root.replaceChildren();
    const head=document.createElement("header");head.className="novel-reading-head";
    const kicker=document.createElement("span");kicker.className="eyebrow";kicker.textContent="VOLUME "+String(s.volume||"—").padStart(2,"0")+" · "+(typeNames[s.type]||s.type);
    const h=document.createElement("h2");h.textContent=s.title;
    const info=document.createElement("p");info.textContent="原文件行 "+s.startLine+"–"+s.endLine+" · "+s.charCount.toLocaleString()+" 字符"+(s.missingMarkers?" · 含 "+s.missingMarkers+" 处下载失败标记":"");
    head.append(kicker,h,info);root.append(head);
    if(s.missingMarkers){const warn=document.createElement("div");warn.className="novel-section-warning";warn.textContent="本节含有源文件中的下载失败占位标记，缺失内容不会被自动补写。";root.append(warn);}
    const body=document.createElement("div");body.className="novel-prose";
    const chunks=s.text.split(/\n\s*\n/);
    chunks.forEach(chunk=>{if(!chunk.trim())return;const p=document.createElement("p");p.textContent=chunk.trim();body.append(p);});
    root.append(body);
    root.scrollIntoView({block:"nearest",behavior:"smooth"});
  }
  function renderAll() {
    $("novelLibrary").hidden=false;
    buildVolumeOptions();showStats();renderNav();
    const first=filtered[0];if(first){selectedId=first.id;renderNav();renderSection(first);}
  }
  async function importFile(file) {
    if(!file)return;
    if(file.size>80*1024*1024){status("文件超过80MB，请先拆分后再导入。",true);return;}
    status("正在本机读取并解析 "+file.name+"……");
    try {
      const raw=await file.text();
      if(!raw.trim())throw new Error("文件内容为空。");
      library=parse(raw,file.name);
      await transact("readwrite",store=>store.put({id:"current",raw:raw,filename:file.name,importedAt:library.importedAt}));
      renderAll();
      status("导入完成。正文保存在当前设备浏览器中，没有上传。");
    } catch(e){status("导入失败："+e.message,true);}
  }
  async function restore() {
    try {
      await openDB();const saved=await getSaved();
      if(saved&&saved.raw){library=parse(saved.raw,saved.filename||"本机已保存的 TXT");renderAll();status("已恢复本机正文："+library.filename+"。");}
    } catch(e){status("浏览器不支持本机数据库，或读取失败："+e.message,true);}
  }
  $("novelTxtFile").addEventListener("change",e=>importFile(e.target.files&&e.target.files[0]));
  $("novelClear").addEventListener("click",async()=>{
    if(!db)await openDB();
    await transact("readwrite",store=>store.delete("current"));
    library=null;selectedId=null;$("novelLibrary").hidden=true;$("novelStats").hidden=true;
    $("novelTxtFile").value="";status("本机正文和索引已清除。");
  });
  ["novelVolume","novelType","novelSearch"].forEach(id=>$(id).addEventListener(id==="novelSearch"?"input":"change",()=>{if(library){selectedId=null;renderNav();const first=filtered[0];if(first){selectedId=first.id;renderNav();renderSection(first);}else $("novelReading").replaceChildren();}}));
  restore();
})();