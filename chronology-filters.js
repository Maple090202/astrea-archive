(() => {
  const bar = document.querySelector(".chronology-filterbar");
  const timeline = document.querySelector(".timeline");
  if (!bar || !timeline) return;
  const buttons = [...bar.querySelectorAll("[data-chronology-filter]")];
  const items = [...timeline.querySelectorAll(".time-item[data-chronology-kind]")];
  const count = bar.querySelector(".chronology-filter-count");
  function apply(filter) {
    let visible = 0;
    items.forEach(item => {
      const show = filter === "all" || item.dataset.chronologyKind === filter;
      item.hidden = !show;
      if (show) visible++;
    });
    buttons.forEach(button => {
      const active = button.dataset.chronologyFilter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (count) count.textContent = "显示 " + visible + " / " + items.length + " 个节点";
  }
  buttons.forEach(button => button.addEventListener("click", () => apply(button.dataset.chronologyFilter)));
  apply("all");
})();
