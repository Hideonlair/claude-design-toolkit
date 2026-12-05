/**
 * Magnetic Button
 * Usage: <a href="#" data-magnetic><span class="mb-inner">Get started</span></a>
 * Optional: data-magnetic="0.35" sets strength (0–1, default 0.3).
 * Only the inner visual moves, so the clickable area stays put (WCAG 2.5.8 friendly).
 * Disabled for touch-only devices and prefers-reduced-motion.
 * MIT © Daniel Yu
 */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reduce || !finePointer) return;

  document.querySelectorAll('[data-magnetic]').forEach(function (el) {
    var strength = parseFloat(el.getAttribute('data-magnetic')) || 0.3;
    var frame = null;

    el.addEventListener('pointermove', function (e) {
      var rect = el.getBoundingClientRect();
      var x = (e.clientX - (rect.left + rect.width / 2)) * strength;
      var y = (e.clientY - (rect.top + rect.height / 2)) * strength;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        el.classList.add('is-active');
        el.style.setProperty('--mb-x', x.toFixed(1) + 'px');
        el.style.setProperty('--mb-y', y.toFixed(1) + 'px');
      });
    });

    el.addEventListener('pointerleave', function () {
      if (frame) cancelAnimationFrame(frame);
      el.classList.remove('is-active');
      el.style.setProperty('--mb-x', '0px');
      el.style.setProperty('--mb-y', '0px');
    });
  });
})();
