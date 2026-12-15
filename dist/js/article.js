// Insights pages: each language has its own URL (real hreflang). This keeps the
// visitor's language choice in step with the homepage toggle (localStorage 'lang').
(() => {
  const page = document.body.getAttribute('data-page-lang');
  const sw = document.getElementById('lang-switch');
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  if (sw) sw.addEventListener('click', () => {
    try { localStorage.setItem('lang', sw.getAttribute('data-lang-target')); } catch (e) {}
  });
  // First visit with a French browser on an English page: open the French version.
  // Crawlers (no saved choice, English navigator) always get the URL they asked for.
  const browserFr = (navigator.languages || [navigator.language || '']).slice(0, 1).some(l => (l || '').toLowerCase().startsWith('fr'));
  const want = saved || (browserFr ? 'fr' : null);
  if (sw && want && want !== page && !sessionStorage.getItem('langRedirected')) {
    try { sessionStorage.setItem('langRedirected', '1'); } catch (e) {}
    location.replace(sw.href);
  }
})();
