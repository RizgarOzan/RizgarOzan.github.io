// Draw a figure's bars once it scrolls into view. Without JS (or without IntersectionObserver)
// the .js class or the observer is missing and the bars are simply shown at full length.
(() => {
  const figs = document.querySelectorAll('.fig');
  if (!('IntersectionObserver' in window)) { figs.forEach(f => f.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  figs.forEach(f => io.observe(f));
})();
