(() => {
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const browserFr = (navigator.languages || [navigator.language || '']).slice(0, 1).some(l => (l || '').toLowerCase().startsWith('fr'));
  const set = l => {
    document.documentElement.lang = l;
    const b = document.getElementById('lang-toggle');
    if (b) b.textContent = l === 'fr' ? 'EN' : 'FR';
    const t = document.querySelector('[data-title-' + l + ']');
    if (t) document.title = t.getAttribute('data-title-' + l);
  };
  set(saved || (browserFr ? 'fr' : 'en'));
  const b = document.getElementById('lang-toggle');
  if (b) b.addEventListener('click', () => {
    const n = document.documentElement.lang === 'fr' ? 'en' : 'fr';
    set(n);
    try { localStorage.setItem('lang', n); } catch (e) {}
  });
})();
