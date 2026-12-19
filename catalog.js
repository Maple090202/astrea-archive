(() => {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;
  const cards = [...grid.querySelectorAll(".catalog-card")];
  const search = document.getElementById("catalogSearch");
  const group = document.getElementById("catalogGroup");
  const count = document.getElementById("catalogCount");
  function apply() {
    const q = (search.value || "").trim().toLocaleLowerCase();
    const g = group.value;
    let visible = 0;
    cards.forEach(card => {
      const match = (!q || (card.dataset.search + " " + card.textContent).toLocaleLowerCase().includes(q))
        && (g === "all" || card.dataset.group === g);
      card.hidden = !match;
      if (match) visible++;
    });
    count.textContent = "显示 " + visible + " / " + cards.length + " 个分类";
  }
  search.addEventListener("input", apply);
  group.addEventListener("change", apply);
  apply();
})();