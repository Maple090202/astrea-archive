(() => {
  const grids = [document.getElementById("catalogGrid"), document.getElementById("recordGrid")].filter(Boolean);
  if (!grids.length) return;
  const cards = grids.flatMap(grid => [...grid.querySelectorAll(".catalog-card")]);
  const search = document.getElementById("catalogSearch");
  const group = document.getElementById("catalogGroup");
  const count = document.getElementById("catalogCount");
  function apply() {
    const q = (search?.value || "").trim().toLocaleLowerCase();
    const g = group?.value || "all";
    let visible = 0;
    cards.forEach(card => {
      const haystack = (card.dataset.search || "") + " " + card.textContent;
      const match = (!q || haystack.toLocaleLowerCase().includes(q))
        && (g === "all" || card.dataset.group === g);
      card.hidden = !match;
      if (match) visible++;
    });
    if (count) count.textContent = "显示 " + visible + " / " + cards.length + " 条分类与档案";
  }
  search?.addEventListener("input", apply);
  group?.addEventListener("change", apply);
  apply();
})();
