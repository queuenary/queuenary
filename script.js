(() => {
  "use strict";

  const documentRoot = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const siteHeader = document.getElementById("site-header");
  const screenshotTabs = Array.from(document.querySelectorAll(".product-tab"));
  const screenshots = Array.from(
    document.querySelectorAll(".product-shot-panel")
  );
  const screenshotDetails = Array.from(document.querySelectorAll(".product-detail"));

  function storedTheme() {
    try {
      return window.localStorage.getItem("queuenary-site-theme");
    } catch {
      return null;
    }
  }

  function applyTheme(theme) {
    const isLightTheme = theme === "light";
    documentRoot.dataset.theme = isLightTheme ? "light" : "dark";
    if (themeToggle) themeToggle.checked = isLightTheme;
    if (themeColor) themeColor.content = isLightTheme ? "#F6F6F4" : "#0D0D0F";
  }

  applyTheme(storedTheme() === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("change", () => {
      const nextTheme = themeToggle.checked ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        window.localStorage.setItem("queuenary-site-theme", nextTheme);
      } catch {}
    });
  }

  function activateScreenshotTab(selectedTab) {
    const selectedScreenshotId = selectedTab.dataset.shotTarget;
    screenshotTabs.forEach((tab) => {
      const isSelected = tab === selectedTab;
      tab.classList.toggle("active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
    });

    screenshots.forEach((screenshot) => {
      const isSelected = screenshot.id === selectedScreenshotId;
      screenshot.classList.toggle("active", isSelected);
      screenshot.hidden = !isSelected;
    });

    screenshotDetails.forEach((detail) => {
      detail.hidden = detail.id !== `${selectedScreenshotId}-copy`;
    });
  }

  screenshotTabs.forEach((tab, tabIndex) => {
    tab.addEventListener("click", () => activateScreenshotTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextTabIndex = null;
      if (event.key === "ArrowRight") {
        nextTabIndex = (tabIndex + 1) % screenshotTabs.length;
      }
      if (event.key === "ArrowLeft") {
        nextTabIndex =
          (tabIndex - 1 + screenshotTabs.length) % screenshotTabs.length;
      }
      if (event.key === "Home") nextTabIndex = 0;
      if (event.key === "End") nextTabIndex = screenshotTabs.length - 1;
      if (nextTabIndex == null) return;
      event.preventDefault();
      const nextTab = screenshotTabs[nextTabIndex];
      activateScreenshotTab(nextTab);
      nextTab.focus();
    });
  });

  function updateHeaderState() {
    if (siteHeader) siteHeader.classList.toggle("scrolled", window.scrollY > 12);
  }

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  const revealTargets = Array.from(document.querySelectorAll(".reveal"));
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((target) => target.classList.add("visible"));
  } else {
    document.body.classList.add("reveal-ready");
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 }
    );
    revealTargets.forEach((target) => revealObserver.observe(target));
  }

  const copyrightYear = document.getElementById("copyright-year");
  if (copyrightYear) copyrightYear.textContent = String(new Date().getFullYear());
})();
