// Follow the portfolio's root theme, including toggles after the iframe loads.
// Only the data attribute changes: retain the canvas's transparent compositing.
(() => {
  let themeRoot = null;
  try {
    if (window.parent !== window) themeRoot = window.parent.document.documentElement;
  } catch (_) { /* Standalone or cross-origin embed: use the saved preference. */ }
  const syncTheme = () => {
    let theme = themeRoot?.dataset.theme;
    if (!themeRoot) {
      try { theme = localStorage.getItem('portfolio-theme'); } catch (_) {}
    }
    document.documentElement.dataset.theme = theme === 'light' ? 'light' : 'dark';
  };
  syncTheme();
  if (themeRoot) {
    new MutationObserver(syncTheme).observe(themeRoot, {
      attributes: true, attributeFilter: ['data-theme'],
    });
  }
  window.addEventListener('storage', event => {
    if (event.key === 'portfolio-theme' || event.key === null) syncTheme();
  });
})();
