(() => {
  const records = {
    reinhard: {
      kind: "CENTRAL RECORD / 核心人物",
      name: "莱茵哈鲁特·梵·阿斯特雷亚",
      description: "剑圣、阿斯特雷亚家族成员，也是本档案的中心人物。周围连线表示已建档的亲属身份、骑士侍奉与王都相识关系。",
      version: "关系总览｜不对应单一剧情版本",
      evidence: "本节点用于返回关系总览。人物身份与能力另见人物档案；关系性质须按具体人物分别阅读。",
      sources: [{ label: "返回关系总览", href: "#relations" }]
    },
    hein: {
      kind: "FAMILY / 父子关系",
      name: "海因克尔·梵·阿斯特雷亚",
      description: "莱茵哈鲁特的父亲。家族悲剧与剑圣加护继承问题使父子关系长期承受伤害；第十章的家族回溯补充了海因克尔对往事的讲述。",
      version: "作者公开 WEB｜第十章第46节（家族回溯）",
      evidence: "WEB 第十章第46节是家族回溯入口。亲属身份、海因克尔的主观讲述与档案对关系的解释应分层，不把单一视角当作全部事实。",
      sources: [{ label: "回读 WEB 第十章第46节", href: "https://ncode.syosetu.com/n2267be/806/" }]
    },
    luana: {
      kind: "FAMILY / 母子关系",
      name: "卢安娜·阿斯特雷亚",
      description: "莱茵哈鲁特的母亲。第九章第36节先出现菲鲁特的推断，第44节由叙述进一步确认线索；第十章第46节再补充她沉睡的家族背景。",
      version: "作者公开 WEB｜第九章第36、44节；第十章第46节",
      evidence: "第36节记录角色推断，第44节推进到叙述确认，第十章第46节补充家族回溯。三处证据承担不同作用，不应合并成同一时点的直接出场。",
      sources: [
        { label: "第九章第36节", href: "https://ncode.syosetu.com/n2267be/732/" },
        { label: "第九章第44节", href: "https://ncode.syosetu.com/n2267be/740/" },
        { label: "第十章第46节", href: "https://ncode.syosetu.com/n2267be/806/" }
      ]
    },
    wilhelm: {
      kind: "FAMILY / 祖孙关系",
      name: "威尔海姆·梵·阿斯特雷亚",
      description: "莱茵哈鲁特的祖父、特蕾西亚的丈夫。第三章第60节与第五章第71至73节提供家族上一代的经历，以及威尔海姆对剑与守护的理解。",
      version: "作者公开 WEB｜第三章第60节；第五章第71至73节",
      evidence: "相关章节的叙事中心主要是威尔海姆与特蕾西亚，属于祖辈经历与家族背景，不应写成莱茵哈鲁特的亲身回忆。",
      sources: [
        { label: "回读 WEB 第三章第60节", href: "https://ncode.syosetu.com/n2267be/137/" },
        { label: "回读 WEB 第五章第73节", href: "https://ncode.syosetu.com/n2267be/390/" }
      ]
    },
    theresia: {
      kind: "FAMILY / 祖孙关系",
      name: "特蕾西亚·梵·阿斯特雷亚",
      description: "莱茵哈鲁特的祖母、先代剑圣，也是威尔海姆的妻子。第五章第73节从她的视角回望阿斯特雷亚家三代人的处境。",
      version: "作者公开 WEB｜第五章第73节（特蕾西亚视角）",
      evidence: "该节提供特蕾西亚与威尔海姆的关系及家族上一代背景；不能单独证明祖孙之间未被文本描写的私人互动。",
      sources: [{ label: "回读 WEB 第五章第73节", href: "https://ncode.syosetu.com/n2267be/390/" }]
    },
    felt: {
      kind: "SOCIAL / 骑士侍奉关系",
      name: "菲鲁特",
      description: "莱茵哈鲁特保护并成为其骑士的王选候选人。王都事件呈现两人在危机中的互动，动画官方角色介绍确认其后续骑士身份。",
      version: "作者公开 WEB｜第一章第21节；TV 动画官方角色资料",
      evidence: "WEB 第21节记录赃物库事件中的具体行动；TV 动画官方角色页确认保护与骑士身份。两种媒介的证据分别标注。",
      sources: [
        { label: "回读 WEB 第一章第21节", href: "https://ncode.syosetu.com/n2267be/22/" },
        { label: "查看 TV 动画官方角色资料", href: "https://re-zero-anime.jp/tv/character/" }
      ]
    },
    subaru: {
      kind: "SOCIAL / 相遇与共同事件",
      name: "菜月昴",
      description: "两人在王都事件中相识。第一章第15节，莱茵哈鲁特介入昴遭混混围堵的场面；第21节，两人在赃物库事件中再次交汇。",
      version: "作者公开 WEB｜第一章第15、21节",
      evidence: "目前记录可定位的相遇与共同事件，不把早期相识直接等同于亲密友谊；两节分别呈现初次援助与赃物库事件。",
      sources: [
        { label: "回读 WEB 第一章第15节", href: "https://ncode.syosetu.com/n2267be/16/" },
        { label: "回读 WEB 第一章第21节", href: "https://ncode.syosetu.com/n2267be/22/" }
      ]
    }
  };

  const root = document.querySelector(".relationship-constellation");
  if (!root) return;
  const nodes = [...root.querySelectorAll("[data-person]")];
  const filters = [...root.querySelectorAll("[data-filter]")];
  const kind = root.querySelector("#constellationKind");
  const name = root.querySelector("#constellationName");
  const description = root.querySelector("#constellationDescription");
  const evidence = root.querySelector("#constellationEvidence");
  const version = root.querySelector("#constellationVersion");
  const sources = root.querySelector("#constellationSources");

  function select(id) {
    const record = records[id];
    if (!record) return;
    nodes.forEach(node => {
      const active = node.dataset.person === id;
      node.classList.toggle("is-selected", active);
      node.setAttribute("aria-pressed", String(active));
    });
    kind.textContent = record.kind;
    name.textContent = record.name;
    description.textContent = record.description;
    evidence.textContent = record.evidence;
    version.textContent = record.version;
    sources.replaceChildren();
    record.sources.forEach(item => {
      const link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.label + " ↗";
      if (/^https?:/i.test(item.href)) {
        link.target = "_blank";
        link.rel = "noopener";
      }
      sources.append(link);
    });
  }

  function filter(value) {
    filters.forEach(button => {
      const active = button.dataset.filter === value;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    nodes.forEach(node => {
      const hidden = value !== "all" && node.dataset.kind !== value && node.dataset.person !== "reinhard";
      node.hidden = hidden;
    });
    root.querySelector(".constellation-family-lines").style.display = value === "social" ? "none" : "";
    root.querySelector(".constellation-social-lines").style.display = value === "family" ? "none" : "";
    const selected = root.querySelector(".constellation-node.is-selected");
    if (selected && selected.hidden) select("reinhard");
  }

  nodes.forEach(node => node.addEventListener("click", () => select(node.dataset.person)));
  filters.forEach(button => button.addEventListener("click", () => filter(button.dataset.filter)));
  select("reinhard");
})();
