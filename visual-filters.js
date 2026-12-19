(() => {
  const bar = document.querySelector(".visual-filterbar");
  const gallery = document.querySelector(".visual-gallery");
  if (!bar || !gallery) return;
  const buttons = [...bar.querySelectorAll("[data-visual-filter]")];
  const cards = [...gallery.querySelectorAll(".visual-card[data-visual-kind]")];
  const count = bar.querySelector(".visual-filter-count");
  if (!cards.length || !buttons.length) return;

  function apply(filter) {
    let visible = 0;
    cards.forEach(card => {
      const show = filter === "all" || card.dataset.visualKind === filter;
      card.hidden = !show;
      if (show) visible++;
    });
    buttons.forEach(button => {
      const active = button.dataset.visualFilter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (count) count.textContent = "显示 " + visible + " / " + cards.length + " 件素材";
  }

  buttons.forEach(button => button.addEventListener("click", () => apply(button.dataset.visualFilter)));
  apply("all");
})();
