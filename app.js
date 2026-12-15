(() => {
  "use strict";

  const navToggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (navToggle && mobileNav) {
    const closeMenu = () => {
      navToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    };

    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });

    mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileNav.hidden) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  const tablist = document.querySelector(".tabs");
  const indicator = tablist ? tablist.querySelector(".tab-indicator") : null;
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

  if (tabs.length) {
    const moveIndicator = (target) => {
      if (!tablist || !indicator || !target) return;
      indicator.style.width = `${target.offsetWidth}px`;
      indicator.style.height = `${target.offsetHeight}px`;
      indicator.style.transform = `translate3d(${target.offsetLeft}px, ${target.offsetTop}px, 0)`;
      tablist.classList.add("has-indicator");
    };

    const activate = (target, focus) => {
      tabs.forEach((t) => {
        const active = t === target;
        t.setAttribute("aria-selected", String(active));
        t.classList.toggle("is-active", active);
        t.tabIndex = active ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !active;
      });
      moveIndicator(target);
      if (focus) target.focus();
    };

    const syncIndicator = () => {
      const current = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
      moveIndicator(current);
    };

    syncIndicator();
    requestAnimationFrame(() => tablist && tablist.classList.add("is-ready"));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncIndicator);
    }
    window.addEventListener("resize", syncIndicator);

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => activate(tab, false));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); activate(tabs[(i + 1) % tabs.length], true); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); activate(tabs[(i - 1 + tabs.length) % tabs.length], true); }
        else if (e.key === "Home") { e.preventDefault(); activate(tabs[0], true); }
        else if (e.key === "End") { e.preventDefault(); activate(tabs[tabs.length - 1], true); }
      });
    });
  }
})();
