// Bars draw once their figure scrolls into view. The "anim" class that hides them is only set here,
// after the observer exists, so if this script fails or motion is reduced the bars stay at full length.
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.fig').forEach(f => io.observe(f));
  document.documentElement.classList.add('anim');
})();
