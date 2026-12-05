/**
 * Split Text
 * Usage: <h1 data-split="words">Hello world</h1>   (or data-split="chars")
 * The original text is kept in aria-label so screen readers read it normally.
 * MIT © Daniel Yu
 */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('st-ready');

  function split(el) {
    var mode = el.getAttribute('data-split') === 'chars' ? 'chars' : 'words';
    var text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';

    var index = 0;
    var step = mode === 'chars' ? 25 : 70;
    text.split(/(\s+)/).forEach(function (part) {
      if (/^\s+$/.test(part)) {
        el.appendChild(document.createTextNode(' '));
        return;
      }
      var units = mode === 'chars' ? Array.from(part) : [part];
      var wordMask = document.createElement('span');
      wordMask.className = 'st-mask';
      wordMask.setAttribute('aria-hidden', 'true');
      units.forEach(function (u) {
        var span = document.createElement('span');
        span.className = mode === 'chars' ? 'st-char' : 'st-word';
        span.textContent = u;
        span.style.setProperty('--st-delay', Math.min(index * step, 600) + 'ms');
        wordMask.appendChild(span);
        index++;
      });
      el.appendChild(wordMask);
    });
  }

  var targets = document.querySelectorAll('[data-split]');
  targets.forEach(split);

  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-split-in'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-split-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  targets.forEach(function (el) { io.observe(el); });
})();
