(function () {
  var sec = document.getElementById('fragen');
  if (!sec) return;
  var items = [].slice.call(sec.querySelectorAll('.fq-item'));
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The question nearest to reading height (a little above the middle of the window) is in full ink.
  var queued = false;
  function mark() {
    queued = false;
    var line = window.innerHeight * 0.42, best = null, dist = Infinity;
    items.forEach(function (it) {
      var r = it.firstElementChild.getBoundingClientRect();
      var d = Math.abs((r.top + r.bottom) / 2 - line);
      if (d < dist) { dist = d; best = it; }
    });
    items.forEach(function (it) { it.classList.toggle('is-near', it === best); });
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(mark); } }
  sec.classList.add('is-live');
  mark();
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);

  // Answers slide open and shut. Without this script the questions still open, just without the slide.
  if (calm || !Element.prototype.animate) return;
  items.forEach(function (it) {
    var sum = it.firstElementChild, box = it.querySelector('.fq-a'), run = null;
    sum.addEventListener('click', function (e) {
      e.preventDefault();
      if (run) run.cancel();
      var opening = !it.open || it.classList.contains('is-closing');
      var from = it.open ? box.offsetHeight : 0;
      it.classList.toggle('is-closing', !opening);
      it.open = true;
      var to = opening ? box.scrollHeight : 0;
      run = box.animate({ height: [from + 'px', to + 'px'], opacity: opening ? [from ? 1 : 0, 1] : [1, 0] },
        { duration: Math.max(220, Math.min(420, Math.abs(to - from) * 1.6)), easing: 'cubic-bezier(.2,.7,.2,1)' });
      run.onfinish = function () { run = null; if (!opening) { it.open = false; it.classList.remove('is-closing'); } ask(); };
    });
  });
})();
