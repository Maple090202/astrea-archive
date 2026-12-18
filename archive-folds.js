/* Progressive disclosure for long research dossiers. Keeps the main character index visible while folding deep reference material. */
(() => {
  const groups = [
    ["#abilities .ability-dossiers", "加护与武器专题", "展开逐项能力考据、原作场景与作者问答。"],
    ["#relations .relation-evidence-panel", "关系证据矩阵", "按人物查看关系性质与对应原作出处。"],
    ["#relations .family-relationship-map", "阿斯特雷亚家族关系图谱", "查看血缘关系与莱茵哈鲁特本人之间的联系。"],
    ["#relations .relation-dossiers", "人物关系深度档案", "展开各人物关系的详细场景与文本分析。"],
    ["#family .family-chronology", "家族事件时间线", "查看年龄、事件顺序与证据定位。"],
    ["#family .relationship-dossier", "祖父母关系专题", "仅收录直接影响莱茵哈鲁特的家族关系内容。"],
    ["#family .life-course-dossier", "个人经历专题", "按人生阶段查看莱茵哈鲁特本人的经历。"],
    ["#wiki-dossiers .wiki-dossier-grid:not(.reinhard-wiki-entrypoints)", "Wiki 详细条目与问答摘录", "基础入口保持可见，详细资料按需展开。"],
    ["#wiki-dossiers .citation-dossier", "社区长文引用索引", "逐条追溯社区分析中的原作出处。"]
  ];
  function mount() {
    groups.forEach(([selector, title, description]) => {
      document.querySelectorAll(selector).forEach((target) => {
        if (target.closest("details.archive-fold")) return;
        const details = document.createElement("details");
        details.className = "archive-fold";
        const summary = document.createElement("summary");
        const label = document.createElement("span");
        label.className = "archive-fold-title";
        label.textContent = title;
        const hint = document.createElement("small");
        hint.textContent = description;
        const marker = document.createElement("span");
        marker.className = "archive-fold-marker";
        marker.setAttribute("aria-hidden", "true");
        marker.textContent = "+";
        const textWrap = document.createElement("span");
        textWrap.className = "archive-fold-copy";
        textWrap.append(label, hint);
        summary.append(textWrap, marker);
        details.append(summary);
        target.parentNode.insertBefore(details, target);
        details.append(target);
        details.addEventListener("toggle", () => {
          marker.textContent = details.open ? "−" : "+";
        });
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
