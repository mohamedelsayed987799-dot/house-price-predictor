// theme.js
// إدارة الوضع الليلي/النهاري. الدالة applyStoredTheme() لازم تتنادى فورًا (inline في <head>)
// قبل ما الصفحة تتعرض، عشان نتجنب "flash" الثيم الغلط.

(function () {
  function getStoredTheme() {
    try {
      return localStorage.getItem("hpp-theme");
    } catch (e) {
      return null;
    }
  }

  function applyStoredTheme() {
    const stored = getStoredTheme();
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = stored || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  }

  // بيتنفذ فورًا وقت تحميل السكريبت (لازم يتحط قبل الـ CSS في <head>)
  applyStoredTheme();

  window.HPPTheme = {
    toggle: function () {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("hpp-theme", next);
      } catch (e) {}
      updateToggleIcon();
    },
    current: function () {
      return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    },
  };

  function updateToggleIcon() {
    const btn = document.getElementById("theme-toggle-btn");
    if (!btn) return;
    btn.textContent = window.HPPTheme.current() === "dark" ? "☀️" : "🌙";
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateToggleIcon();
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.addEventListener("click", window.HPPTheme.toggle);
  });
})();
