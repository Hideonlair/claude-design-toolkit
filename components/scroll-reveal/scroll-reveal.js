/**
 * Scroll Reveal
 * Usage: <div data-reveal>…</div>
 * Optional: data-reveal-stagger on a parent staggers its [data-reveal] children (ms, default 70).
 * MIT © Daniel Yu
 */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.add('sr-ready');
  if (reduce) return;

  document.querySelectorAll('[data-reveal-stagger]').forEach(function (parent) {
    var step = parseInt(parent.getAttribute('data-reveal-stagger'), 10) || 70;
    parent.querySelectorAll('[data-reveal]').forEach(function (el, i) {
      el.style.setProperty('--sr-delay', Math.min(i * step, 400) + 'ms');
    });
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

  document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
})();
