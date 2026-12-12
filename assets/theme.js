/* Light / dark theme toggle.
   - First visit: follows the system setting (and keeps following it while no choice is saved).
   - Click: switches and remembers the choice in localStorage.
   Labels are localised via window.THEME_LABELS (set by app.js) or the page's <html lang>. */
(() => {
  "use strict";
  const root = document.documentElement;
  const btn = document.getElementById("theme-toggle");
  const sys = matchMedia("(prefers-color-scheme: dark)");
  const LABELS = {
    uk: { dark: "Увімкнути темну тему", light: "Увімкнути світлу тему" },
    en: { dark: "Switch to dark theme", light: "Switch to light theme" },
    de: { dark: "Dunkles Design aktivieren", light: "Helles Design aktivieren" }
  };

  const current = () => (root.dataset.theme === "dark" ? "dark" : "light");

  function updateButton() {
    if (!btn) return;
    const l = LABELS[root.lang] || LABELS.en;
    const label = current() === "dark" ? l.light : l.dark;
    btn.setAttribute("aria-label", label);
    btn.title = label;
  }

  function apply(theme, animate) {
    if (animate) {
      root.classList.add("theme-anim");
      setTimeout(() => root.classList.remove("theme-anim"), 300);
    }
    root.dataset.theme = theme;
    const meta = document.getElementById("theme-color");
    if (meta) meta.content = theme === "dark" ? "#141518" : "#f6f5f2";
    updateButton();
  }

  btn?.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch {}
    apply(next, !matchMedia("(prefers-reduced-motion: reduce)").matches);
  });

  sys.addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch {}
    if (saved !== "light" && saved !== "dark") apply(e.matches ? "dark" : "light", true);
  });

  // keep the label in the page language when the language changes
  new MutationObserver(updateButton).observe(root, { attributes: true, attributeFilter: ["lang"] });
  updateButton();
})();
