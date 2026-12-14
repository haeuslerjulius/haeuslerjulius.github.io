// Turnaround: drag (or swipe) across the photo to turn. Frames are
// assets/me/turn/01 ... NN (file ending in data-ext), count set in _data/me.yml (turn_frames).
// Loading: the first frame is in the page itself and comes first. The other frames
// follow three at a time once it is there; meanwhile the photo shows a thin line
// and a count ("Loading 12/24"). It starts turning when every frame has arrived.
(function () {
  var fig = document.querySelector('.turn');
  if (!fig) return;
  var n = parseInt(fig.getAttribute('data-frames'), 10) || 0;
  if (n < 2) return;
  var path = fig.getAttribute('data-path');
  var ext = fig.getAttribute('data-ext') || 'jpg';
  var img = fig.querySelector('.turn-img');
  var readout = fig.querySelector('.turn-readout');
  var bar = fig.querySelector('.turn-load-line i'), count = fig.querySelector('.turn-count');
  var frames = [], preload = [];
  for (var i = 1; i <= n; i++) frames.push(path + (i < 10 ? '0' + i : i) + '.' + ext);
  var cur = 0;
  function show(k) {
    cur = ((k % n) + n) % n;
    img.src = frames[cur];
    if (readout) readout.textContent = 'frame ' + (cur + 1) + '/' + n + ' · ' + Math.round(cur * 360 / n) + '°';
  }

  // Loops like a GIF. Pauses while someone drags or uses the arrow keys,
  // picks up again 2.5 s later. Stays still if the visitor prefers less motion.
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FRAME_MS = 110;
  var auto = null, resumeT = null, onScreen = true;
  function play() { if (!reduce && !auto && loaded === n && onScreen) auto = setInterval(function () { show(cur + 1); }, FRAME_MS); }
  function pause() { clearInterval(auto); auto = null; clearTimeout(resumeT); }
  function resumeLater() { clearTimeout(resumeT); resumeT = setTimeout(play, 2500); }

  var loaded = 0, next = 1, started = false;
  function progress() {
    if (bar) bar.style.transform = 'scaleX(' + (loaded / n) + ')';
    if (count) count.textContent = loaded + '/' + n;
    if (loaded < n) return;
    fig.classList.remove('is-loading');
    if (readout) readout.textContent = 'drag to turn';
    play();
  }
  function fetchNext() {
    if (next >= n) return;
    var im = new Image();
    var done = function () { loaded++; progress(); fetchNext(); };
    im.onload = done; im.onerror = done;
    im.src = frames[next++];
    preload.push(im);
  }
  function loadRest() {
    if (started) return;
    started = true;
    loaded = 1;
    fig.classList.add('is-loading');
    progress();
    for (var k = 0; k < 3; k++) fetchNext();
  }
  // Visitors who asked their phone to save data get the other frames only when they touch the photo.
  var saver = navigator.connection && navigator.connection.saveData;
  function afterFirst() {
    if (!saver) return loadRest();
    ['pointerenter', 'pointerdown', 'focus'].forEach(function (ev) { fig.addEventListener(ev, loadRest); });
  }
  if (img.complete && img.naturalWidth) afterFirst();
  else { img.addEventListener('load', afterFirst, { once: true }); img.addEventListener('error', afterFirst, { once: true }); }

  // Don't burn battery while the photo is off screen.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { onScreen = e.isIntersecting; if (onScreen) { if (startX === null) play(); } else pause(); });
    }).observe(fig);
  }

  var startX = null, startFrame = 0;
  var pxPerFrame = function () { return Math.max(6, fig.clientWidth / n); };
  fig.addEventListener('pointerdown', function (e) {
    if (loaded < n) return;
    pause();
    startX = e.clientX; startFrame = cur;
    fig.classList.add('dragging');
  });
  window.addEventListener('pointermove', function (e) {
    if (startX === null) return;
    show(startFrame - Math.round((e.clientX - startX) / pxPerFrame()));
  });
  function end() {
    if (startX === null) return;
    startX = null; fig.classList.remove('dragging'); resumeLater();
  }
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);

  // Keyboard: arrow keys turn too.
  fig.tabIndex = 0;
  fig.setAttribute('aria-label', img.alt + '. Use left and right arrow keys or drag to turn.');
  fig.addEventListener('keydown', function (e) {
    if (loaded < n) return;
    if (e.key === 'ArrowLeft') { pause(); show(cur - 1); resumeLater(); e.preventDefault(); }
    if (e.key === 'ArrowRight') { pause(); show(cur + 1); resumeLater(); e.preventDefault(); }
  });
})();

// Copy email
document.querySelectorAll('.copy').forEach(function (b) {
  b.addEventListener('click', function () {
    var t = b.getAttribute('data-copy');
    var label = b.textContent; var done = function () { b.textContent = b.getAttribute('data-done') || 'Copied'; setTimeout(function () { b.textContent = label; }, 1600); };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(t).then(done, function () { select(b); });
    } else { select(b); }
  });
});
function select(b) {
  var span = b.parentNode.querySelector('.copy-text');
  var r = document.createRange(); r.selectNodeContents(span);
  var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
}

// Vimeo films.
// Quality: the first film starts in 1080p so it starts fast, and switches to the
// best quality (4K) after 2 s of playing. Films marked data-defer (the phone
// film) load once the first film has buffered a good part in 4K, when they come
// near the screen, or after 8 s, and they play in 4K from the start. If a film
// really stalls (buffering longer than 0.8 s), it steps down one quality
// (4K → 2K → 1080p), never below 1080p.
// Autoplay films (class "vimeo-auto") show a still (poster) until they play,
// start muted when a quarter is on screen, pause when scrolled away, and show a
// "sound on" button. The film in the goggles intro (data-gate) also waits for its gate,
// paused on its start frame (data-start). No autoplay for people who ask for reduced motion.
// Where the page has the opening scene's loader (#gxLoad in fpv.html), the goggles film is asked
// for only once that loader has opened and the first picture is on screen: Vimeo's player would
// otherwise load ahead of the page's own first picture. Until the film plays, the still shows.
(function () {
  // For checking: ?gxt=12.5 in the address moves the start frame of the goggles film (data-start) to that second.
  var gxt = /[?&]gxt=([0-9.]+)/.exec(location.search);
  var waiting = [];
  document.querySelectorAll('iframe[data-src]:not([data-defer])').forEach(function (f) {
    var gate = f.hasAttribute('data-gate');
    if (gxt && gate) f.setAttribute('data-start', gxt[1]);
    var m = f.getAttribute('data-media');
    if (m && window.matchMedia && !window.matchMedia(m).matches) return;
    if (gate && !window.fpvStageReady && document.getElementById('gxLoad')) waiting.push(f);
    else f.src = f.getAttribute('data-src');
  });
  var deferred = [].slice.call(document.querySelectorAll('iframe[data-defer]'));
  if (!document.querySelector('iframe[src*="player.vimeo.com"]') && !deferred.length && !waiting.length) return;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Quality names describe the short side of the picture.
  var SHORT = { '360p': 360, '540p': 540, '720p': 720, '1080p': 1080, '2K': 1440, '4K': 2160 };
  var FLOOR = 1080, STEP_UP_AT = 2, STALL_MS = 800, GRACE_MS = 3000;
  function ladder(qs) {
    return (qs || []).map(function (q) { return q.id; })
      .filter(function (id) { return SHORT[id]; })
      .sort(function (a, b) { return SHORT[a] - SHORT[b]; });
  }
  // Windows: many PCs decode Vimeo's high qualities (AV1) in software, which
  // makes playback stutter. So on Windows we ask the browser which resolutions
  // its graphics hardware decodes ("powerEfficient") and allow the highest of
  // those: 4K, else 2K, else 1080p. Mac, iPhone and Android play 4K.
  var WIN = /Windows/i.test(navigator.userAgent), CAP = WIN ? 1080 : 2160, capWhy = WIN ? 'Windows default' : 'not Windows';
  var capReady = (function () {
    var mc = navigator.mediaCapabilities;
    if (!WIN || !mc || !mc.decodingInfo) return Promise.resolve(CAP);
    function ask(codec, w, h, rate) {
      return mc.decodingInfo({ type: 'media-source', video: { contentType: 'video/mp4; codecs="' + codec + '"', width: w, height: h, bitrate: rate, framerate: 60 } })
        .catch(function () { return { supported: false }; });
    }
    var AV1 = 'av01.0.13M.08', H264 = 'avc1.640033';
    return ask(AV1, 3840, 2160, 25e6).then(function (av1) {
      // If the browser can play AV1 at all, Vimeo usually sends AV1.
      var codec = av1.supported ? AV1 : H264, name = av1.supported ? 'AV1' : 'H.264';
      return Promise.all([av1.supported ? av1 : ask(H264, 3840, 2160, 25e6), ask(codec, 2560, 1440, 12e6)]).then(function (r) {
        if (r[0].powerEfficient) { CAP = 2160; capWhy = name + ' 4K in hardware'; }
        else if (r[1].powerEfficient) { CAP = 1440; capWhy = name + ' 2K in hardware'; }
        else if (r[1].smooth && (navigator.hardwareConcurrency || 0) >= 8) { CAP = 1440; capWhy = name + ' 2K smooth, 8+ cores'; }
        else { CAP = 1080; capWhy = name + ' software only'; }
        return CAP;
      });
    }).catch(function () { return CAP; });
  })();
  // Add ?videodebug to the address to see which quality each film plays in.
  var dbg = /[?&]videodebug/.test(location.search) ? document.createElement('pre') : null;
  var dbgRows = {};
  function debug(name, text) {
    if (!dbg) return;
    if (!dbg.parentNode) { dbg.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:9999;margin:0;padding:8px 10px;background:rgba(0,0,0,.8);color:#7CFC00;font:12px/1.4 monospace;border-radius:6px;pointer-events:none'; document.body.appendChild(dbg); }
    dbgRows[name] = text;
    dbg.textContent = 'cap ' + CAP + 'p (' + capWhy + ')\n' + Object.keys(dbgRows).map(function (k) { return k + ': ' + dbgRows[k]; }).join('\n');
  }
  var players = [], soundOn = null;
  function reveal(f) { var box = f.closest('.is-loading'); if (box) box.classList.remove('is-loading'); }

  // Picks the quality, steps up after 2 s (first film only) and steps down on real stalls.
  function tune(p, f, first) {
    var have = [], cur = null, best = null, up = false, playing = false, switchedAt = 0, stallT = null;
    var label = f.hasAttribute('data-defer') ? 'phone film' : 'main film';
    function set(q, why) { if (!q || q === cur) return; cur = q; switchedAt = Date.now(); p.setQuality(q).catch(function () {}); debug(label, q + (why ? ' (' + why + ')' : '')); }
    function lower(q) {
      var i = have.indexOf(q);
      return (i > 0 && SHORT[have[i - 1]] >= FLOOR) ? have[i - 1] : null;
    }
    var picked = Promise.all([p.ready().then(function () { return p.getQualities(); }), capReady]).then(function (r) {
      have = ladder(r[0]);
      if (!have.length) return;
      best = have[have.length - 1];
      while (SHORT[best] > CAP && have.indexOf(best) > 0) best = have[have.indexOf(best) - 1];
      // A film that waits on its start frame (data-start) has time to load, so it takes its best quality at once.
      var start = first && !f.hasAttribute('data-start') && SHORT[best] > 1080 && have.indexOf('1080p') > -1 ? '1080p' : best;
      up = start === best;
      if (up && first) setTimeout(loadDeferred, 4000);
      set(start, first && !up ? 'fast start' : 'best');
    }).catch(function () {});
    p.on('playing', function () { playing = true; });
    p.on('timeupdate', function (d) {
      if (!up && best && d && d.seconds >= STEP_UP_AT) {
        up = true; set(best, 'after ' + STEP_UP_AT + ' s');
        // Phone film starts loading 4 s after the first film switched to 4K.
        if (first) setTimeout(loadDeferred, 4000);
      }
    });
    if (first) p.on('progress', function (d) { if (up && d && d.percent >= 0.4) loadDeferred(); });
    p.on('bufferstart', function () {
      if (!playing || Date.now() - switchedAt < GRACE_MS) return;
      clearTimeout(stallT);
      stallT = setTimeout(function () { var q = lower(cur); if (q) { best = q; set(q, 'stalled, stepped down'); } }, STALL_MS);
    });
    p.on('bufferend', function () { clearTimeout(stallT); });
    return picked;
  }

  var io = null, api = false, queue = [], firstDone = false;
  function setup(f) {
    if (!api) { queue.push(f); return; }
    var p = new Vimeo.Player(f);
    f._vp = p;
    players.push(p);
    setTimeout(function () { reveal(f); }, 5000);
    // Phone preview: the thin bar above the tab icons follows the film, as in a social app.
    var phone = f.closest('.phone'), bar = phone && phone.querySelector('.ph-progress span');
    if (bar) {
      var last = 0;
      p.on('timeupdate', function (d) {
        if (!d || !(d.percent >= 0)) return;
        // When the film loops, jump back to the start without animating backwards.
        bar.style.transition = d.percent < last ? 'none' : '';
        bar.style.width = Math.min(100, d.percent * 100) + '%';
        last = d.percent;
      });
    }
    p.on('playing', function () { reveal(f); f.classList.add('is-playing'); });
    var first = !firstDone && !f.hasAttribute('data-defer');
    if (first) firstDone = true;
    var picked = tune(p, f, first);
    // Phone film: once 4K is set, start it muted for a moment and pause it again,
    // so it buffers in 4K before it is scrolled to.
    if (f.hasAttribute('data-defer') && !still) {
      picked.then(function () {
        if (isVisible(f)) return;
        var warm = function () { p.off('playing', warm); if (!isVisible(f)) p.pause().catch(function () {}); };
        p.on('playing', warm);
        p.setMuted(true).then(function () { return p.play(); }).catch(function () {});
      }).catch(function () {});
    }

    // Goggles intro: the film waits, paused, on the very frame the still in the goggles shows (data-start, in seconds),
    // so that the picture simply starts to move when the page opens the gate. To get there it plays muted for a moment,
    // pauses and goes back to that frame. Class "is-parked" marks that it stands there.
    var T = parseFloat(f.getAttribute('data-start'));
    if (T >= 0 && !still) {
      f._park = function () {
        f.classList.remove('is-parked');
        p.pause().catch(function () {})
          .then(function () { return p.setCurrentTime(T); })
          .then(function () { if (!f._open) f.classList.add('is-parked'); })
          .catch(function () {});
      };
      picked.then(function () {
        var once = function () { p.off('playing', once); if (!f._open) f._park(); };
        p.on('playing', once);
        return p.setMuted(true).then(function () { return p.setCurrentTime(T); }).then(function () { return p.play(); });
      }).catch(function () {});
    }

    var btn = f.parentNode.querySelector('.sound-on');
    if (!f.classList.contains('vimeo-auto') || still || !io) { if (btn) btn.remove(); reveal(f); return; }
    io.observe(f);
    if (!btn) return;
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      // Only one film with sound at a time: pause the others.
      document.querySelectorAll('iframe[src*="player.vimeo.com"]').forEach(function (o) {
        if (o !== f && o._vp) { o._vp.pause().catch(function () {}); }
      });
      p.setMuted(false)
        .then(function () { return p.setVolume(1); })
        .then(function () { return p.play(); })
        .then(function () { btn.remove(); soloSound(p); })
        .catch(function () { btn.textContent = f.getAttribute('data-sound-fallback') || label; });
    });
    p.on('volumechange', function (d) {
      if (d && d.volume > 0) p.getMuted().then(function (m) { if (!m) { btn.remove(); soloSound(p); } }).catch(function () {});
    });
  }

  // Once a film plays with sound, the other films pause and stop autoplaying,
  // so only one video plays at a time.
  function soloSound(p) {
    soundOn = p;
    players.forEach(function (o) { if (o !== p) o.pause().catch(function () {}); });
  }
  // Plays a film while it is on screen and pauses it when it is not. A film marked data-gate
  // (the goggles intro on /fpv/) also waits until the page opens its gate with fpvFilmGate(iframe, true).
  function autoplay(f) {
    var p = f._vp;
    if (!p) return;
    if (f._seen && (!f.hasAttribute('data-gate') || f._open)) { if (!soundOn || soundOn === p) p.play().catch(function () {}); }
    else { p.pause().catch(function () {}); if (soundOn === p) soundOn = null; }
  }
  window.fpvFilmGate = function (f, open) {
    open = !!open;
    if (!f || f._open === open) return;
    f._open = open;
    f.classList.toggle('is-open', open);
    if (open) f.classList.remove('is-parked');
    autoplay(f);
    if (!open && f._park && f._vp) f._park();   // scrolled back to the goggles: wait on the start frame again
  };
  function loadOne(f) {
    if (f.src) return;
    f.src = f.getAttribute('data-src');
    loadApi();
    setup(f);
  }
  function isVisible(f) { var r = f.getBoundingClientRect(); return r.bottom > 0 && r.top < (window.innerHeight || 0); }
  // A film marked data-lazy as well (the two on the CV, far down the page) is left alone by the timer
  // and loads only when it comes near the screen. A page whose films are all lazy asks Vimeo for nothing until then.
  var canWatch = 'IntersectionObserver' in window;
  function eager(f) { return !canWatch || !f.hasAttribute('data-lazy'); }
  function loadDeferred() { deferred = deferred.filter(function (f) { if (!eager(f)) return true; loadOne(f); return false; }); }
  // The goggles film: half a second after the opening scene's loader has opened (its cover has faded by then),
  // and after a picture has been drawn. The 8 s of the phone film count from there, so the order stays.
  if (waiting.length) {
    var start = function () {
      removeEventListener('fpv:stage-ready', start);
      setTimeout(function () {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            waiting.splice(0).forEach(loadOne);
            if (deferred.some(eager)) setTimeout(loadDeferred, 8000);
          });
        });
      }, 500);
    };
    if (window.fpvStageReady) start(); else addEventListener('fpv:stage-ready', start);
  }
  if (deferred.length) {
    if (deferred.some(eager) && !waiting.length) setTimeout(loadDeferred, 8000);
    if ('IntersectionObserver' in window) {
      var near = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { near.unobserve(e.target); loadOne(e.target); } });
      }, { rootMargin: '600px 0px' });
      deferred.forEach(function (f) { near.observe(f); });
    }
  }

  var asked = false;
  function loadApi() {
  if (asked) return;
  asked = true;
  var s = document.createElement('script');
  s.src = 'https://player.vimeo.com/api/player.js';
  s.onload = function () {
    io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        // A gated film (the goggles intro) is larger than a phone screen, so any part on screen counts.
        e.target._seen = e.isIntersecting && (e.target.hasAttribute('data-gate') || e.intersectionRatio >= 0.25);
        autoplay(e.target);
      });
    }, { threshold: [0, 0.25] }) : null;
    api = true;
    document.querySelectorAll('iframe[src*="player.vimeo.com"]').forEach(function (f) { if (!f._vp && queue.indexOf(f) < 0) setup(f); });
    queue.splice(0).forEach(setup);
  };
  s.onerror = function () { document.querySelectorAll('.is-loading').forEach(function (b) { b.classList.remove('is-loading'); }); };
  document.head.appendChild(s);
  }
  if (document.querySelector('iframe[src*="player.vimeo.com"]') || (deferred.some(eager) && !waiting.length)) loadApi();
})();

// Films that are files on this site (video[data-film]: the phone preview on the FPV page, the main film on the CV page).
// The file is asked for when the film comes near the screen. It plays muted while a quarter of it is
// on screen and pauses when scrolled away. The film is shown only once a frame of it is really drawn
// (Safari reports "loaded" before it has painted anything); until then the still under it shows.
// If the browser refuses to start it by itself (for example in Low Power Mode), or the visitor asks
// for reduced motion, the button reads "Film abspielen" and a tap starts it.
(function () {
  var films = [].slice.call(document.querySelectorAll('video[data-film]'));
  if (!films.length) return;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canWatch = 'IntersectionObserver' in window;
  films.forEach(function (v) {
    var box = v.parentNode, btn = box.querySelector('.sound-on');
    var phone = v.closest('.phone'), bar = phone && phone.querySelector('.ph-progress span');
    var soundLabel = btn ? btn.textContent : '', playLabel = (btn && btn.getAttribute('data-play')) || soundLabel;
    var onScreen = false, needTap = still || !canWatch, refused = false, shown = false, t0 = -1, last = 0;

    function label() { if (btn) { btn.textContent = needTap ? playLabel : soundLabel; btn.hidden = !needTap && !v.muted; } }
    // data-src-small: a smaller file of the same film for narrow screens, slow lines and data saving.
    function pick() {
      var small = v.getAttribute('data-src-small'), c = navigator.connection;
      if (small && (innerWidth <= 820 || (c && (c.saveData || (c.downlink && c.downlink < 5))))) return small;
      return v.getAttribute('data-src');
    }
    function load() { if (v._src) return; v._src = pick(); v.preload = 'auto'; v.src = v._src; }
    function seen() { if (shown) return; shown = true; v.classList.add('is-ready'); box.classList.remove('is-loading'); }
    function watch() { if (!shown && v.requestVideoFrameCallback) v.requestVideoFrameCallback(function () { if (v.paused) watch(); else seen(); }); }
    function play() {
      if (needTap || !onScreen || document.hidden) return;
      load();
      var p; try { p = v.play(); } catch (e) { p = null; }
      if (p && p.catch) p.catch(function (e) {
        if (!e || e.name !== 'NotAllowedError') return;
        // With sound and without a tap the browser may say no: go on muted, the sound button comes back.
        if (!v.muted) { v.muted = true; label(); play(); return; }
        needTap = refused = true; label();
      });
    }
    function sync() { if (onScreen && !document.hidden) play(); else if (!v.paused) v.pause(); }

    v.addEventListener('playing', function () { t0 = v.currentTime; watch(); });
    v.addEventListener('pause', function () { t0 = -1; });
    v.addEventListener('timeupdate', function () {
      // Without requestVideoFrameCallback: shown as soon as the time really moves while playing.
      if (!shown && !v.paused && t0 >= 0 && v.currentTime > t0 + .1) seen();
      if (!bar || !(v.duration > 0)) return;
      var pct = v.currentTime / v.duration;
      bar.style.transition = pct < last ? 'none' : '';   // on the loop, jump back without animating backwards
      bar.style.width = Math.min(100, pct * 100) + '%';
      last = pct;
    });
    v.addEventListener('error', function () { if (btn) btn.hidden = true; });   // file missing: the still stays
    document.addEventListener('visibilitychange', sync);
    // Only one film with sound: when another film on the page starts with sound, this one goes back to muted.
    document.addEventListener('play', function (e) {
      var o = e.target;
      if (o !== v && o.tagName === 'VIDEO' && !o.muted && !v.muted) { v.muted = true; label(); }
    }, true);

    if (btn) btn.addEventListener('click', function () {
      if (needTap) { needTap = refused = false; onScreen = true; label(); play(); return; }
      v.muted = false; v.volume = 1; label();
      if (v.paused) play();
    });
    // Any real input lets the browser start a film it refused before.
    function prime(e) { if (refused && !(btn && e && e.target === btn)) { needTap = refused = false; label(); play(); } }
    addEventListener('pointerup', prime, true); addEventListener('keydown', prime, true);

    label();
    if (!canWatch) return;
    var near = new IntersectionObserver(function (es) {
      if (es[es.length - 1].isIntersecting) { near.disconnect(); if (!still) load(); }
    }, { rootMargin: '600px 0px' });
    near.observe(v);
    new IntersectionObserver(function (es) {
      var e = es[es.length - 1];
      onScreen = e.isIntersecting && e.intersectionRatio >= 0.25;
      sync();
    }, { threshold: [0, 0.25] }).observe(v);
  });
})();
