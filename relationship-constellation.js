(() => {
  const records = {
    reinhard: {
      kind: "CENTRAL RECORD / 核心人物",
      name: "莱茵哈鲁特·梵·阿斯特雷亚",
      description: "剑圣、阿斯特雷亚家族成员，也是本档案的中心人物。围绕他的关系既包括家族身份，也包括骑士侍奉与王都事件中的相识。",
      evidence: "本节点用于返回关系总览。人物身份与能力另见人物档案；关系性质须按具体人物分别阅读。",
      href: "#relations", label: "返回关系总览"
    },
    hein: {
      kind: "FAMILY / 父子关系",
      name: "海因克尔·梵·阿斯特雷亚",
      description: "莱茵哈鲁特的父亲。第十章第46节从海因克尔的回忆与讲述切入阿斯特雷亚家族悲剧，呈现他对剑圣加护继承的恐惧，以及父子关系承受的伤害。",
      evidence: "WEB 第十章第46节。该节是家族回溯的重要入口，但不能单独替代父子关系全部发展过程。",
      href: "https://ncode.syosetu.com/n2267be/806/", label: "回读 WEB 第十章第46节"
    },
    luana: {
      kind: "FAMILY / 母子关系",
      name: "卢安娜·阿斯特雷亚",
      description: "莱茵哈鲁特的母亲。第九章第36节先出现菲鲁特的推断，第44节推进到叙述确认；第十章第46节再补充她沉睡的家族背景。",
      evidence: "WEB 第九章第36、44节与第十章第46节。角色推断、叙述确认和后续回溯应分层阅读。",
      href: "https://ncode.syosetu.com/n2267be/740/", label: "回读 WEB 第九章第44节"
    },
    wilhelm: {
      kind: "FAMILY / 祖孙关系",
      name: "威尔海姆·梵·阿斯特雷亚",
      description: "莱茵哈鲁特的祖父、特蕾西亚的丈夫。现有档案主要以第三章第60节、第五章第71至73节作为家族上一代的背景材料。",
      evidence: "相关章节的叙事中心主要是威尔海姆与特蕾西亚，不应把祖辈经历写成莱茵哈鲁特的亲身回忆。",
      href: "https://ncode.syosetu.com/n2267be/390/", label: "回读 WEB 第五章第73节"
    },
    theresia: {
      kind: "FAMILY / 祖孙关系",
      name: "特蕾西亚·梵·阿斯特雷亚",
      description: "莱茵哈鲁特的祖母、先代剑圣，也是威尔海姆的妻子。她的剑圣身份、与花草相伴的生活及家族经历，为理解阿斯特雷亚家族提供上一代视角。",
      evidence: "WEB 第五章第73节。该材料提供家族背景，不自动证明祖孙之间未被文本描写的私人互动。",
      href: "https://ncode.syosetu.com/n2267be/390/", label: "回读 WEB 第五章第73节"
    },
    felt: {
      kind: "SOCIAL / 骑士侍奉关系",
      name: "菲鲁特",
      description: "莱茵哈鲁特保护并成为其骑士的王选候选人。两人的公开身份关系牵涉王选与骑士誓约；档案暂不替文本未明确的私人情感作结论。",
      evidence: "TV动画官方角色介绍确认保护与骑士身份。王都事件的具体过程另见 WEB 第一章相关章节。",
      href: "https://re-zero-anime.jp/tv/character/", label: "查看 TV 动画官方角色资料"
    },
    subaru: {
      kind: "SOCIAL / 相遇与共同事件",
      name: "菜月昴",
      description: "两人在王都事件中相识。第一章第15节，莱茵哈鲁特介入昴遭混混围堵的场面；第21节，两人在赃物库事件中再次交汇。",
      evidence: "目前先记录可定位的相遇与共同事件，不把早期相识直接等同于亲密友谊。",
      href: "https://ncode.syosetu.com/n2267be/16/", label: "回读 WEB 第一章第15节"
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
  const source = root.querySelector("#constellationSource");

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
    source.href = record.href;
    source.textContent = record.label + " ↗";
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
