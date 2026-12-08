// TikTok You — motion interactions
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal on enter. Stagger comes from --i in the markup (~90 ms per step).
  var revealables = document.querySelectorAll('.reveal, .headline');
  if (reduce || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealables.forEach(function (el) { io.observe(el); });
  }

  // Numbers count up once when their row is visible.
  var counters = document.querySelectorAll('[data-count]');
  function runCount(el) {
    var raw = el.getAttribute('data-count');
    var target = parseFloat(raw);
    var decimals = raw.indexOf('.') > -1 ? 1 : 0;
    if (reduce || isNaN(target)) { el.textContent = raw; return; }
    var start = performance.now();
    var duration = 1100;
    function tick(now) {
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 4); // easeOutQuart
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { countObserver.observe(el); });
  } else {
    counters.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
  }

  // Small confirmation when a download starts — the file itself comes from
  // the latest GitHub release asset.
  var links = document.querySelectorAll('a[href$=".apk"]');
  links.forEach(function (link) {
    link.addEventListener('click', function () {
      var old = link.querySelector('.btn-label');
      if (old) return;
      var label = link.querySelector('span');
      if (!label) return;
      var clone = document.createElement('span');
      clone.className = 'btn-label';
      clone.textContent = label.textContent;
      label.textContent = 'Скачивание началось';
      setTimeout(function () { label.textContent = clone.textContent; }, 2600);
    });
  });
})();
