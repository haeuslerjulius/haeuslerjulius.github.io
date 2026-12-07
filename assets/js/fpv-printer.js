/* Paket printer (fpv.html, #paket). The printing itself is plain scrolling: see "Paket: the receipt is printed while
   you scroll" in client.css. This script only
   1. draws the square code on the receipt from the address of the WhatsApp link beside it (qrcode.min.js), so the two
      can never differ, and
   2. reads how much of the sheet is out of the slot, shows it on the printer's display and fades in the paper's
      reflection on the lid, and
   3. fetches and decodes the printer's pictures ahead of time. In the page they are marked loading="lazy", so they do
      not compete with the opening scene; but a browser that starts lazy pictures only just before they scroll into view
      (Safari) showed the printer about a second late. So as soon as the opening scene stands, they are loaded for good. */
(function () {
  var print = document.querySelector('.pq-print'); if (!print) return;

  (function () {
    var layer = print.querySelector('.pq-layer'), pics = print.querySelectorAll('.pq-layer img'), done = false;
    if (!layer || !pics.length || getComputedStyle(layer).display === 'none') return;   /* receipt without the printer */
    function warm() {
      if (done) return; done = true;
      for (var i = 0; i < pics.length; i++) {
        pics[i].loading = 'eager';                                   /* starts the download now */
        if (pics[i].decode) pics[i].decode().catch(function () {});   /* and has it ready to paint */
      }
    }
    if (window.fpvStageReady || document.readyState === 'complete') { warm(); return; }
    addEventListener('fpv:stage-ready', warm);   /* the opening scene's loader has opened (fpv.html) */
    addEventListener('load', warm);
    setTimeout(warm, 4000);
  })();

  var link = print.querySelector('.rc-qr');
  if (link && window.qrcode) {
    try {
      var qr = window.qrcode(0, 'L'); qr.addData(link.href); qr.make();
      var n = qr.getModuleCount(), d = '';
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
        if (!qr.isDark(r, c)) continue;
        var run = 1; while (c + run < n && qr.isDark(r, c + run)) run++;
        d += 'M' + c + ' ' + r + 'h' + run + 'v1h-' + run + 'z'; c += run - 1;
      }
      link.innerHTML = '<svg viewBox="0 0 ' + n + ' ' + n + '" aria-hidden="true"><path fill="currentColor" d="' + d + '"/></svg>';
      link.parentNode.hidden = false;
    } catch (e) { /* no code: the row stays hidden, the buttons beside the receipt still work */ }
  }

  var sheet = print.querySelector('.pq-sheet'), front = print.querySelector('.pq-front'), lcd = print.querySelector('.pq-lcd');
  if (!sheet || !front || !lcd) return;
  var label = lcd.querySelector('b'), num = lcd.querySelector('i');
  var slotFrac = parseFloat(getComputedStyle(print).getPropertyValue('--slot-frac'));
  if (!slotFrac) return;   /* browser shows the receipt without the printer */
  var queued = false, last = '';
  function update() {
    queued = false;
    var s = sheet.getBoundingClientRect(), f = front.getBoundingClientRect();
    if (!f.height || !s.height) return;
    var out = Math.max(0, Math.min(s.height, f.top + f.height * slotFrac - s.top));
    var pct = Math.round(out / s.height * 100);
    print.style.setProperty('--lit', Math.min(1, out / 110).toFixed(3));
    var text = pct <= 0 ? lcd.dataset.ready + '|' : pct >= 100 ? lcd.dataset.done + '|' : lcd.dataset.busy + '|' + pct + ' %';
    if (text !== last) { last = text; var t = text.split('|'); label.textContent = t[0]; num.textContent = t[1]; }
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue);
  update();
})();
