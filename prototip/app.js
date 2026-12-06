// Language switch (EN in the HTML, TR from the JSON block) and the blades that draw in on scroll.
(function () {
  var html = document.documentElement;
  var tr = JSON.parse(document.getElementById('tr').textContent);
  var en = {};
  var nodes = document.querySelectorAll('[data-i18n]');
  var arias = document.querySelectorAll('[data-i18n-aria]');
  var hrefs = document.querySelectorAll('[data-i18n-href]');
  nodes.forEach(function (n) { en[n.dataset.i18n] = n.innerHTML; });
  arias.forEach(function (n) { en[n.dataset.i18nAria] = n.getAttribute('aria-label'); });
  hrefs.forEach(function (n) { en[n.dataset.i18nHref] = n.getAttribute('href'); });
  var titles = { en: document.title, tr: 'Rızgar Ozan: yazılım mühendisi, yapay zekâ değerlendirme ve test altyapısı' };

  function apply(lang) {
    var d = lang === 'tr' ? tr : en;
    nodes.forEach(function (n) { var v = d[n.dataset.i18n]; if (v != null && n.innerHTML !== v) n.innerHTML = v; });
    arias.forEach(function (n) { n.setAttribute('aria-label', d[n.dataset.i18nAria]); });
    hrefs.forEach(function (n) { n.setAttribute('href', d[n.dataset.i18nHref]); });
    html.lang = lang;
    document.title = titles[lang];
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.dataset.lang;
      try { localStorage.setItem('proto2-lang', lang); } catch (e) {}
      var u = new URL(location.href);
      if (lang === 'tr') u.searchParams.set('lang', 'tr'); else u.searchParams.delete('lang');
      history.replaceState(null, '', u);
      apply(lang);
    });
  });
  apply(html.lang === 'tr' ? 'tr' : 'en');

  // blades draw in the first time their figure is on screen
  var figs = document.querySelectorAll('.fig');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    figs.forEach(function (f) { f.classList.add('is-in'); });
    return;
  }
  html.classList.add('draw');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.35 });
  figs.forEach(function (f) { io.observe(f); });
})();
