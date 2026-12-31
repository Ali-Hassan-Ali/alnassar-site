/* Marks parts of the page as .seen when they scroll into view; site.css draws
   the lines and uncovers the photos. Without this script everything is simply visible. */
(function () {
  var root = document.documentElement;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.classList.add('fx');

  function start() {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('seen');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('.eyebrow,.frame,.about-photos,.venue,.article .cover,.steps,.timeline,.sadu-line').forEach(function (el) { io.observe(el); });
  }

  /* wait for the splash to leave, so the first screen is not spent behind it */
  if (!root.classList.contains('splash-on')) return start();
  var wait = new MutationObserver(function () {
    if (!root.classList.contains('splash-on')) { wait.disconnect(); start(); }
  });
  wait.observe(root, { attributes: true, attributeFilter: ['class'] });
})();
