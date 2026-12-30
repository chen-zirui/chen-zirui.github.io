(function () {
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.dataset.theme = theme;
    themeColor.content = theme === 'dark' ? '#191b1a' : '#ffffff';
  }

  const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  let savedTheme;
  try {
    savedTheme = localStorage.getItem('theme');
  } catch {
    savedTheme = null;
  }
  applyTheme(savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : preferredTheme);

  document.addEventListener('DOMContentLoaded', function () {
    const themeToggle = document.querySelector('.theme-toggle');
    function updateThemeControl() {
      const isDark = root.dataset.theme === 'dark';
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    }
    updateThemeControl();
    themeToggle.hidden = false;
    themeToggle.addEventListener('click', function () {
      applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
      updateThemeControl();
      try {
        localStorage.setItem('theme', root.dataset.theme);
      } catch {
        return;
      }
    });
  });
})();
