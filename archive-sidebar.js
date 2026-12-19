(() => {
  const items = [
    ["top","档案首页","✦"],["global-search","全站搜索","⌕"],
    ["profile","角色总览","01"],["abilities","身份与能力","02"],
    ["relations","人物关系","03"],["relationship-constellation","关系图谱","↗"],
    ["family","家族背景","04"],["timeline","剧情经历","05"],
    ["appearances","作品出场","06"],["visual-index","视觉资料","07"],
    ["archive","资料中心","08"],["quote-vault","莱茵哈鲁特语录","❝"],
    ["wiki-dossiers","Wiki 与问答","09"],["sources","来源与考据","10"]
  ];

  function init() {
    let aside = document.getElementById("archive-sidebar");
    if (!aside) {
      aside = document.createElement("aside");
      aside.id = "archive-sidebar";
      aside.className = "archive-sidebar";
      aside.setAttribute("aria-label", "档案快速定位");
      aside.innerHTML = '<div class="sidebar-brand"><span>✦</span><b>ASTREA <i>ARCHIVE</i></b></div><div class="sidebar-caption">QUICK ACCESS / 快速定位</div><nav class="sidebar-links" aria-label="档案分类导航"></nav><div class="sidebar-bottom"><span>THE SWORD SAINT</span><button type="button" id="sidebarTop">回到顶部 ↑</button></div>';
      const nav = aside.querySelector("nav");
      items.forEach(([id, label, icon]) => {
        const a = document.createElement("a");
        a.href = "#" + id;
        a.dataset.target = id;
        a.innerHTML = '<span class="sidebar-icon" aria-hidden="true">' + icon + '</span><span class="sidebar-label">' + label + '</span>';
        if (id === "relationship-constellation" || id === "quote-vault") a.className = "sidebar-subitem";
        nav.append(a);
      });
      document.body.append(aside);
    }

    const toggle = document.getElementById("sidebarToggle") || (() => {
      const button = document.createElement("button");
      button.type = "button";
      button.id = "sidebarToggle";
      button.className = "sidebar-mobile-toggle";
      button.setAttribute("aria-label", "打开快速定位侧边栏");
      button.setAttribute("aria-expanded", "false");
      button.innerHTML = '<span aria-hidden="true">☰</span><b>目录</b>';
      document.body.append(button);
      return button;
    })();

    let scrim = document.querySelector(".sidebar-scrim");
    if (!scrim) {
      scrim = document.createElement("button");
      scrim.type = "button";
      scrim.className = "sidebar-scrim";
      scrim.setAttribute("aria-label", "关闭导航");
      scrim.hidden = true;
      document.body.append(scrim);
    }

    // Keep the optional floating directory tab usable with both mouse and touch.
    if (!toggle.dataset.dragReady) {
      toggle.dataset.dragReady = "1";
      toggle.style.touchAction = "none";
      let dragState = null;
      let dragged = false;
      const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
      try {
        const saved = JSON.parse(localStorage.getItem("astrea-sidebar-position") || "null");
        if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
          toggle.style.left = clamp(saved.x, 0, Math.max(0, innerWidth - toggle.offsetWidth)) + "px";
          toggle.style.top = clamp(saved.y, 0, Math.max(0, innerHeight - toggle.offsetHeight)) + "px";
          toggle.style.right = "auto";
          toggle.style.bottom = "auto";
        }
      } catch (_) {}

      toggle.addEventListener("pointerdown", e => {
        if (e.button !== undefined && e.button !== 0) return;
        const r = toggle.getBoundingClientRect();
        dragState = { id: e.pointerId, startX: e.clientX, startY: e.clientY, left: r.left, top: r.top };
        dragged = false;
        try { toggle.setPointerCapture(e.pointerId); } catch (_) {}
      });
      toggle.addEventListener("pointermove", e => {
        if (!dragState || dragState.id !== e.pointerId) return;
        const dx = e.clientX - dragState.startX;
        const dy = e.clientY - dragState.startY;
        if (!dragged && Math.hypot(dx, dy) < 5) return;
        dragged = true;
        toggle.style.left = clamp(dragState.left + dx, 0, Math.max(0, innerWidth - toggle.offsetWidth)) + "px";
        toggle.style.top = clamp(dragState.top + dy, 0, Math.max(0, innerHeight - toggle.offsetHeight)) + "px";
        toggle.style.right = "auto";
        toggle.style.bottom = "auto";
      });
      const finishDrag = e => {
        if (!dragState || dragState.id !== e.pointerId) return;
        if (dragged) {
          const r = toggle.getBoundingClientRect();
          try { localStorage.setItem("astrea-sidebar-position", JSON.stringify({ x: r.left, y: r.top })); } catch (_) {}
          toggle.dataset.justDragged = "1";
          setTimeout(() => delete toggle.dataset.justDragged, 250);
        }
        dragState = null;
      };
      toggle.addEventListener("pointerup", finishDrag);
      toggle.addEventListener("pointercancel", finishDrag);
      toggle.addEventListener("click", e => {
        if (toggle.dataset.justDragged === "1") {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      }, true);
      addEventListener("resize", () => {
        if (!toggle.style.left) return;
        const r = toggle.getBoundingClientRect();
        toggle.style.left = clamp(r.left, 0, Math.max(0, innerWidth - toggle.offsetWidth)) + "px";
        toggle.style.top = clamp(r.top, 0, Math.max(0, innerHeight - toggle.offsetHeight)) + "px";
      });
    }

    const close = () => {
      aside.classList.remove("is-open");
      scrim.classList.remove("is-visible");
      scrim.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "打开快速定位侧边栏");
    };
    toggle.onclick = () => {
      const open = !aside.classList.contains("is-open");
      aside.classList.toggle("is-open", open);
      scrim.hidden = !open;
      scrim.classList.toggle("is-visible", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "关闭快速定位侧边栏" : "打开快速定位侧边栏");
    };
    scrim.onclick = close;

    const nav = aside.querySelector("nav");
    if (nav) nav.addEventListener("click", e => {
      if (e.target.closest("a")) close();
    });

    const topButton = aside.querySelector("#sidebarTop");
    if (topButton) topButton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      close();
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") close();
    });

    // Existing page-level sidebars use page links; generated sidebars use section anchors.
    const pageName = location.pathname.split("/").pop() || "index.html";
    aside.querySelectorAll("nav a").forEach(a => {
      const href = (a.getAttribute("href") || "").split("#")[0];
      if (href && href === pageName) a.setAttribute("aria-current", "page");
      else if (a.getAttribute("aria-current") === "page") a.removeAttribute("aria-current");
    });

    const sectionLinks = [...aside.querySelectorAll("nav a[data-target]")];
    if ("IntersectionObserver" in window && sectionLinks.length) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          sectionLinks.forEach(a => {
            const active = a.dataset.target === entry.target.id;
            a.classList.toggle("is-active", active);
            if (active) a.setAttribute("aria-current", "location");
            else if (a.getAttribute("aria-current") === "location") a.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-18% 0px -68% 0px" });
      sectionLinks.forEach(a => {
        const target = document.getElementById(a.dataset.target);
        if (target) observer.observe(target);
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
