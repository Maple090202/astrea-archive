(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const DB="astrea-private-novel-library", STORE="novel";
  const fullNames=["莱因哈鲁特·梵·阿斯特雷亚","莱茵哈鲁特·梵·阿斯特雷亚"];
  const names=["莱因哈鲁特","莱茵哈鲁特"];\n  const contextTerms=["剑圣","阿斯特雷亚","剑圣家族","阿斯特雷亚家"];
  let candidates=[], selected=new Set();
  const sectionHead=/^(?:序章.*|终章.*|第[一二三四五六七八九十百零0-9]+章.*|幕间.*|后记|文前|版权信息)$/;
  const volHead=/^(\d{2})从零开始的异世界生活$/;
  function getRaw(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB,1);req.onsuccess=()=>{const db=req.result;const r=db.transaction(STORE,"readonly").objectStore(STORE).get("current");r.onsuccess=()=>resolve(r.result?.raw||null);r.onerror=()=>reject(r.error);};req.onerror=()=>reject(req.error);});}
  function scan(raw){
    const lines=raw.replace(/^\uFEFF/,"").split(/\r\n|\n|\r/);
    let volume=null,chapter="卷首",sectionStart=1,paragraph=[],paragraphStart=1,items=[];
    function flush(endLine){
      const text=paragraph.join("\n").trim();paragraph=[];
      if(!text)return;
      const full=fullNames.some(n=>text.includes(n));
      const short=names.some(n=>text.includes(n));
      if(!full&&!short)return;
      const key=volume+"|"+chapter+"|"+paragraphStart+"|"+endLine;
      items.push({id:key,volume:volume,chapter:chapter,startLine:paragraphStart,endLine:endLine,text:text,kind:full?"全名提及":"姓名提及"});
    }
    for(let i=0;i<lines.length;i++){
      const line=lines[i],t=line.trim(),vm=t.match(volHead);
      if(vm){flush(i);volume=Number(vm[1]);paragraphStart=i+2;continue;}
      if(sectionHead.test(t)){flush(i);chapter=t;paragraphStart=i+2;continue;}
      if(!t){flush(i);paragraphStart=i+2;}
      else {if(!paragraph.length)paragraphStart=i+1;paragraph.push(line);}
    }
    flush(lines.length);
    return items;
  }
  function render(){
    const root=$("reinhardCandidateList"),q=$("reinhardCandidateSearch").value.trim().toLowerCase(),mode=$("reinhardCandidateMode").value;
    root.replaceChildren();
    const shown=candidates.filter(x=>(mode==="all"||(mode==="full"&&x.kind==="全名提及")||(mode==="short"&&x.kind==="姓名提及")||(mode==="context"&&x.kind==="身份／家族线索"))&&(!q||(x.text+" "+x.chapter+" "+x.volume).toLowerCase().includes(q)));
    shown.forEach(x=>{
      const card=document.createElement("div");card.className="curation-item";
      const label=document.createElement("label"),check=document.createElement("input");check.type="checkbox";check.checked=selected.has(x.id);
      check.addEventListener("change",()=>{check.checked?selected.add(x.id):selected.delete(x.id);$("exportReinhardCandidates").disabled=!selected.size;});
      const body=document.createElement("div"),meta=document.createElement("span");meta.className="curation-meta";meta.textContent="第"+(x.volume||"—")+"卷 · "+x.chapter+" · 原文件行 "+x.startLine+"–"+x.endLine;
      const para=document.createElement("div");para.className="curation-text";para.textContent=x.text;
      const tags=document.createElement("div");tags.className="curation-tags";
      [x.kind,"待人工确认"].forEach(v=>{const t=document.createElement("span");t.className="curation-tag";t.textContent=v;tags.append(t);});
      body.append(meta,para,tags);label.append(check,body);card.append(label);root.append(card);
    });
    $("reinhardCandidateStatus").textContent="共识别 "+candidates.length+" 段姓名提及，当前显示 "+shown.length+" 段；已勾选 "+selected.size+" 段。自动检索不等于最终收录。";
    $("exportReinhardCandidates").disabled=!selected.size;
  }
  $("scanReinhardMentions").addEventListener("click",async()=>{
    $("reinhardCandidateStatus").textContent="正在读取本机 TXT……";
    try{const raw=await getRaw();if(!raw)throw new Error("请先在上方导入 TXT。");candidates=scan(raw);selected.clear();render();}
    catch(e){$("reinhardCandidateStatus").textContent=e.message;}
  });
  $("reinhardCandidateSearch").addEventListener("input",render);
  $("reinhardCandidateMode").addEventListener("change",render);
  $("exportReinhardCandidates").addEventListener("click",()=>{
    const data=candidates.filter(x=>selected.has(x.id)).map(x=>({...x,reviewStatus:"待人工核对",publicApproved:false}));
    const blob=new Blob([JSON.stringify({schema:"astrea-reinhard-candidates-v1",createdAt:new Date().toISOString(),notice:"本清单为本机筛选结果，不代表已获公开转载许可。",items:data},null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="astrea-reinhard-candidates.json";a.click();URL.revokeObjectURL(url);
  });
})();