(() => {
  const bar = document.querySelector(".appearance-filterbar");
  const section = document.querySelector("#appearances");
  if (!bar || !section) return;
  const buttons = [...bar.querySelectorAll("[data-appearance-filter]")];
  const entries = [...section.querySelectorAll(".appearance-entry[data-appearance-kind]")];
  const count = bar.querySelector(".appearance-filter-count");
  if (!entries.length || !buttons.length) return;

  function apply(filter) {
    let visible = 0;
    entries.forEach(entry => {
      const show = filter === "all" || entry.dataset.appearanceKind === filter;
      entry.hidden = !show;
      if (show) visible++;
    });
    buttons.forEach(button => {
      const active = button.dataset.appearanceFilter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (count) count.textContent = "显示 " + visible + " / " + entries.length + " 条记录";
  }

  buttons.forEach(button => button.addEventListener("click", () => apply(button.dataset.appearanceFilter)));
  apply("all");
})();
