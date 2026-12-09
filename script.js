// TikTok You — one observer for reveals and counters, nothing running offscreen.
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealables = document.querySelectorAll('.reveal, .headline');
  var counters = document.querySelectorAll('[data-count]');

  function runCount(el) {
    var raw = el.getAttribute('data-count');
    var target = parseFloat(raw);
    if (reduce || isNaN(target)) { el.textContent = raw; return; }
    var decimals = raw.indexOf('.') > -1 ? 1 : 0;
    var start = performance.now();
    function tick(now) {
      var p = Math.min((now - start) / 1100, 1);
      el.textContent = (target * (1 - Math.pow(1 - p, 4))).toFixed(decimals);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    }
    requestAnimationFrame(tick);
  }

  if (reduce || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('in'); });
    counters.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        if (el.classList.contains('reveal') || el.classList.contains('headline')) el.classList.add('in');
        if (el.hasAttribute('data-count')) runCount(el);
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealables.forEach(function (el) { io.observe(el); });
    counters.forEach(function (el) { io.observe(el); });
  }

  // Small confirmation when a download starts — the file itself comes from
  // the latest GitHub release asset.
  document.querySelectorAll('a[href$=".apk"]').forEach(function (link) {
    link.addEventListener('click', function () {
      var label = link.querySelector('span');
      if (!label || link.querySelector('.btn-label')) return;
      var text = label.textContent;
      label.textContent = 'Скачивание началось';
      setTimeout(function () { label.textContent = text; }, 2600);
    });
  });
})();
