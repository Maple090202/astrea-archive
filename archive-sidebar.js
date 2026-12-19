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

    // Drag the floating directory tab on touch screens and desktop pointer devices.
    if (!toggle.dataset.dragReady) {
      toggle.dataset.dragReady = "1";
      toggle.style.touchAction = "none";
      toggle.title = "按住拖动可移动目录按钮；Alt + 方向键可微调位置";
      toggle.setAttribute("aria-keyshortcuts", "Alt+ArrowUp Alt+ArrowDown Alt+ArrowLeft Alt+ArrowRight");
      let dragState = null;
      let dragged = false;
      const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
      const bounds = () => ({
        maxX: Math.max(0, window.innerWidth - toggle.offsetWidth),
        maxY: Math.max(0, window.innerHeight - toggle.offsetHeight)
      });
      const applyPosition = (x, y) => {
        const limit = bounds();
        toggle.style.left = clamp(x, 0, limit.maxX) + "px";
        toggle.style.top = clamp(y, 0, limit.maxY) + "px";
        toggle.style.right = "auto";
        toggle.style.bottom = "auto";
      };
      const savePosition = () => {
        const rect = toggle.getBoundingClientRect();
        try {
          localStorage.setItem("astrea-sidebar-position", JSON.stringify({
            x: Math.round(rect.left), y: Math.round(rect.top)
          }));
        } catch (_) {}
      };
      try {
        const saved = JSON.parse(localStorage.getItem("astrea-sidebar-position") || "null");
        if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
          requestAnimationFrame(() => applyPosition(saved.x, saved.y));
        }
      } catch (_) {}

      toggle.addEventListener("pointerdown", event => {
        if (event.button !== undefined && event.button !== 0) return;
        const rect = toggle.getBoundingClientRect();
        dragState = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          left: rect.left,
          top: rect.top
        };
        dragged = false;
      });

      const movePointer = event => {
        if (!dragState || dragState.pointerId !== event.pointerId) return;
        const dx = event.clientX - dragState.startX;
        const dy = event.clientY - dragState.startY;
        if (!dragged && Math.hypot(dx, dy) < 4) return;
        dragged = true;
        event.preventDefault();
        applyPosition(dragState.left + dx, dragState.top + dy);
      };
      const finishPointer = event => {
        if (!dragState || dragState.pointerId !== event.pointerId) return;
        if (dragged) {
          savePosition();
          toggle.dataset.justDragged = "1";
          window.setTimeout(() => delete toggle.dataset.justDragged, 350);
        }
        dragState = null;
      };
      window.addEventListener("pointermove", movePointer, { passive: false });
      window.addEventListener("pointerup", finishPointer);
      window.addEventListener("pointercancel", finishPointer);

      toggle.addEventListener("click", event => {
        if (toggle.dataset.justDragged === "1") {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      }, true);

      window.addEventListener("resize", () => {
        const rect = toggle.getBoundingClientRect();
        applyPosition(rect.left, rect.top);
        if (toggle.style.left) savePosition();
      });
      toggle.addEventListener("keydown", event => {
        if (!event.altKey || !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        const rect = toggle.getBoundingClientRect();
        const step = event.shiftKey ? 24 : 8;
        const dx = event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0;
        const dy = event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0;
        applyPosition(rect.left + dx, rect.top + dy);
        savePosition();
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
