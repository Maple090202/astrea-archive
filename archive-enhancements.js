(() => {
  "use strict";
  const relationSection = document.querySelector("#relations");
  const relationList = relationSection?.querySelector(".relation-list");
  if (relationList && !document.getElementById("relationship-constellation")) {
    const graph = document.createElement("section");
    graph.id = "relationship-constellation";
    graph.className = "archive-interactive-panel";
    graph.innerHTML = `
      <div class="interactive-heading"><span>RELATIONSHIP CONSTELLATION / 关系图谱</span><h3>以莱茵哈鲁特为中心</h3><p>节点可跳转到已收录的关系证据或剧情索引。连线只标记目前档案能够确认的关系性质，不代表亲疏程度。</p></div>
      <div class="constellation-core"><span>中心人物</span><strong>莱茵哈鲁特</strong><small>ラインハルト・ヴァン・アストレア</small></div>
      <div class="constellation-grid">
        <a class="constellation-node" href="#story-arc-10"><span>父亲 · 直系亲属</span><b>海因克尔</b><small>父子关系／第十章家族叙述</small></a>
        <a class="constellation-node" href="#story-arc-03"><span>祖父 · 直系亲属</span><b>威尔海姆</b><small>祖孙关系／家族史线索</small></a>
        <a class="constellation-node" href="#story-arc-05"><span>祖母 · 直系亲属</span><b>特蕾西亚</b><small>祖孙关系／先代剑圣</small></a>
        <a class="constellation-node" href="#story-arc-09"><span>母亲 · 直系亲属</span><b>卢安娜</b><small>母子关系／沉睡原因线索</small></a>
        <a class="constellation-node" href="#story-arc-01"><span>主君 · 骑士关系</span><b>菲鲁特</b><small>骑士与主君／王选阵营</small></a>
        <a class="constellation-node" href="#story-arc-01"><span>友人 · 相识关系</span><b>菜月昴</b><small>王都篇相遇／后续交往</small></a>
      </div>
      <p class="constellation-note">说明：目前图谱展示六条已登记关系线索。威尔海姆、特蕾西亚与菜月昴的详细互动仍需继续补充原文定位；点击后进入现有剧情索引，不将待补内容伪装成完整关系史。</p>`;
    relationList.insertAdjacentElement("afterend", graph);
  }

  const timeline = document.querySelector("#timeline .timeline");
  if (timeline && !document.getElementById("timeline-version-filter")) {
    const panel = document.createElement("div");
    panel.className = "archive-interactive-panel timeline-filter-panel";
    panel.innerHTML = `
      <div class="interactive-heading"><span>EDITION FILTER / 版本筛选</span><h3>按作品版本阅读</h3><p>当前已建立的具体章节定位以 WEB 版为主。文库版与动画版暂不显示未经逐项核对的对应章节。</p></div>
      <div class="timeline-filter-buttons" id="timeline-version-filter" role="group" aria-label="选择剧情版本">
        <button type="button" data-version="all" aria-pressed="true">全部索引</button>
        <button type="button" data-version="web" aria-pressed="false">WEB 版</button>
        <button type="button" data-version="novel" aria-pressed="false">文库版</button>
        <button type="button" data-version="anime" aria-pressed="false">动画版</button>
      </div>
      <p class="timeline-filter-status" id="timeline-filter-status" aria-live="polite">显示全部已登记剧情节点。每条资料保留自身版本说明。</p>`;
    timeline.insertAdjacentElement("beforebegin", panel);
    const versionData = {
      "story-arc-01": { web: true, novel: false, anime: false, label: "WEB 第一章第15、21节；动画只作为骑士关系的官方补充资料" },
      "story-arc-03": { web: true, novel: false, anime: false, label: "WEB 相关家族背景线索；具体场景仍待定位" },
      "story-arc-05": { web: true, novel: false, anime: false, label: "WEB 家族线索；文库卷章与动画集数待校对" },
      "story-arc-09": { web: true, novel: false, anime: false, label: "WEB 第九章第36、44节" },
      "story-arc-10": { web: true, novel: false, anime: false, label: "WEB 第十章第46节" },
      "story-ex-ss": { web: false, novel: false, anime: false, label: "外传／短篇／特典索引，需逐篇确认版本" }
    };
    const items = [...timeline.querySelectorAll(".time-item")];
    items.forEach(item => {
      const data = versionData[item.id] || {};
      item.dataset.web = String(!!data.web);
      item.dataset.novel = String(!!data.novel);
      item.dataset.anime = String(!!data.anime);
      const note = document.createElement("div");
      note.className = "provenance-strip";
      note.innerHTML = '<b>出处与版本</b><span>' + (data.label || "版本定位待核验") + '</span>';
      item.querySelector("div")?.append(note);
    });
    const buttons = [...panel.querySelectorAll("button[data-version]")];
    const status = panel.querySelector("#timeline-filter-status");
    buttons.forEach(button => button.addEventListener("click", () => {
      const version = button.dataset.version;
      buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
      let shown = 0;
      items.forEach(item => {
        const visible = version === "all" || item.dataset[version] === "true";
        item.hidden = !visible;
        if (visible) shown++;
      });
      const names = {all:"全部版本索引",web:"WEB 版",novel:"文库版",anime:"动画版"};
      status.textContent = version === "all"
        ? "显示全部已登记剧情节点。当前有 " + shown + " 条索引。"
        : names[version] + "：当前可显示 " + shown + " 条已完成版本定位的剧情节点。" + (shown === 0 ? "该版本对应关系尚未逐项校对，因此暂不填入推测内容。" : "");
    }));
  }

  const archive = document.querySelector("#archive");
  if (archive && !document.getElementById("quote-vault")) {
    const quotes = [
      { text:"「その二つ名は僕にはまだ重すぎる」", chapter:"WEB 第一章相关场景", note:"莱茵哈鲁特谈及“剑圣”称号。", url:"https://ncode.syosetu.com/n2267be/16/" },
      { text:"「騎士として抗わせてもらう」", chapter:"WEB 第一章相关场景", note:"与其骑士身份及当下行动相关。", url:"https://ncode.syosetu.com/n2267be/16/" },
      { text:"「この剣は抜くべきとき以外は抜けないようになっている」", chapter:"WEB 第一章第21节", note:"关于龙剑雷德的出鞘条件。", url:"https://ncode.syosetu.com/n2267be/22/" },
      { text:"「兄さんたちのできないことを、俺はできなきゃいけない」", chapter:"WEB 第三章第60节", note:"家族背景相关台词。", url:"https://ncode.syosetu.com/n2267be/137/" },
      { text:"「花は、好きになった？」", chapter:"WEB 第三章第60节", note:"花与人物关系的短句，保留原文语境入口。", url:"https://ncode.syosetu.com/n2267be/137/" },
      { text:"「誰も悪くない。」", chapter:"WEB 第五章第73节", note:"阿斯特雷亚家族相关场景。", url:"https://ncode.syosetu.com/n2267be/390/" },
      { text:"「――俺だ」", chapter:"WEB 第十章第46节", note:"海因克尔承认自己是十五年前事件的责任人之一。", url:"https://ncode.syosetu.com/n2267be/806/" }
    ];
    const vault = document.createElement("section");
    vault.id = "quote-vault";
    vault.className = "archive-interactive-panel quote-vault";
    vault.innerHTML = '<div class="interactive-heading"><span>QUOTE INDEX / 原文短句索引</span><h3>莱茵哈鲁特相关语录</h3><p>仅收录档案现有条目中的短句，保留日文原文、章节定位与作者公开 WEB 原文入口。引文不替代上下文。</p></div><div class="quote-vault-grid"></div>';
    const grid = vault.querySelector(".quote-vault-grid");
    quotes.forEach(q => {
      const card = document.createElement("article");
      card.className = "quote-vault-card";
      const quote = document.createElement("blockquote");
      quote.textContent = q.text;
      const chapter = document.createElement("b");
      chapter.textContent = q.chapter;
      const note = document.createElement("p");
      note.textContent = q.note;
      const link = document.createElement("a");
      link.href = q.url; link.target = "_blank"; link.rel = "noopener"; link.textContent = "打开作者公开 WEB 原文 ↗";
      card.append(quote, chapter, note, link);
      grid.append(card);
    });
    const anchor = archive.querySelector(".quote-panel") || archive.querySelector(".section-head");
    anchor?.insertAdjacentElement("afterend", vault);
  }
})();