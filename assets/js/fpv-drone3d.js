// 3D-Drohne (Flywoo Flytimes 85, 85-mm-Whoop mit hängenden Motoren) für den Brillen-Einstieg.
// Prozedurales Modell in Millimetern, physikalische Materialien, Studio-Umgebung und weiche Schatten.
// Der Flug hängt an der Scrollposition: window.gxDrone = {L:{vw,vh,dcx,dcy,dw,hover,mx,my,ex,ey,gx0,gy0,gs}, p, op, update()}.
import * as THREE from './three.module.min.js';   // three.js r160, MIT-Lizenz (Kopf der Datei)

// Rechner ohne Grafikchip rechnen 3D im Hauptprozessor: jedes Bild der Drohne kostet dort eine Viertelsekunde und hält die ganze Seite an.
// Dort gilt dasselbe wie ohne WebGL: die Seite kommt ohne die 3D-Drohne aus. Deshalb holt die Seite den WebGL-Kontext selbst
// (nur mit Grafikchip: failIfMajorPerformanceCaveat, dazu der Name des Renderers) und gibt ihn three.js fertig mit.
// So entsteht ohne Grafikchip gar kein Kontext, und three.js meldet keinen Fehler in der Konsole.
// Auf der FPV-Seite macht das schon der Kopf der Seite (Layout client.html): ohne Grafikchip lädt er three.js und diese Datei gar nicht erst,
// mit Grafikchip liegt der fertige Kontext samt Zeichenfläche in window.gxGL. Die Funktion hier bleibt für den Fall, dass die Datei ohne diesen Kopf läuft.
// window.fpvNo3d merkt sich das Ergebnis für die Ablauf-Szene (fpv-ablauf.js, dort dieselbe Funktion).
// Zum Prüfen auf einem Rechner ohne Grafikchip (Tests in der Cloud): ?gx3d in der Adresse zeichnet die 3D-Szenen trotzdem.
function gpuContext(canvas) {
  const force = /[?&]gx3d\b/.test(location.search);
  if (window.fpvNo3d && !force) return null;
  const opt = { alpha: true, antialias: true, depth: true, stencil: true, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !force };
  let gl = null;
  try { gl = canvas.getContext('webgl2', opt) || canvas.getContext('webgl', opt); } catch (e) {}
  if (gl && !force) {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER)))) {
      const lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      gl = null;
    }
  }
  if (!gl) window.fpvNo3d = true;
  return gl;
}

(function () {
  const S = (window.gxDrone = window.gxDrone || {});
  const canvas = document.getElementById('gxDrone3d');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let renderer;
  try {
    const pre = window.gxGL, gl = pre && pre.canvas === canvas ? pre.gl : gpuContext(canvas);
    if (!gl) throw 0;
    renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (e) { if (renderer) renderer.dispose(); canvas.style.display = 'none'; S.drawn = true; dispatchEvent(new Event('gx:drone')); return; }   // ohne WebGL: der Ladezustand wartet nicht auf die Drohne

  const D2R = Math.PI / 180, FOV = 30, W_EFF = 190;
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 20, 30000);

  /* ---------- Texturen ---------- */
  function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function carbonTex() {
    const n = 8, cell = 16, c = cv(n * cell, n * cell), g = c.getContext('2d');
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const warp = ((i - j) % 4 + 4) % 4 < 2, x = i * cell, y = j * cell;
      const gr = warp ? g.createLinearGradient(x, 0, x + cell, 0) : g.createLinearGradient(0, y, 0, y + cell);
      const a = warp ? 58 : 40, b = warp ? 26 : 18;
      gr.addColorStop(0, `rgb(${b},${b},${b + 2})`); gr.addColorStop(.5, `rgb(${a},${a + 1},${a + 4})`); gr.addColorStop(1, `rgb(${b},${b},${b + 2})`);
      g.fillStyle = gr; g.fillRect(x, y, cell, cell);
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1;
      for (let k = 2; k < cell; k += 3) { g.beginPath(); if (warp) { g.moveTo(x, y + k); g.lineTo(x + cell, y + k); } else { g.moveTo(x + k, y); g.lineTo(x + k, y + cell); } g.stroke(); }
    }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 12, 1 / 12);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t;
  }
  function noiseTex(lo, hi, rep) {
    const c = cv(128, 128), g = c.getContext('2d'), im = g.createImageData(128, 128);
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < im.data.length; i += 4) { const v = Math.round(255 * (lo + (hi - lo) * rnd())); im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
    g.putImageData(im, 0, 0);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t;
  }
  function radialTex(stops) {
    const c = cv(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    stops.forEach(s => gr.addColorStop(s[0], s[1])); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function discTex() {            // Propeller in Drehung: verwischte Scheibe mit leichten Schlieren
    const c = cv(256, 256), g = c.getContext('2d'), im = g.createImageData(256, 256);
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
      const dx = (x - 127.5) / 127.5, dy = (y - 127.5) / 127.5, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
      let al = 0;
      if (r < 1) {
        const body = sstep(.1, .3, r) * (1 - sstep(.86, 1, r));
        al = (.26 + .26 * Math.sin(Math.PI * clamp((r - .12) / .88))) * body * (.82 + .18 * Math.cos(a * 3) * Math.cos(a * 3));
        if (r < .15) al = 1;
      }
      const i = (y * 256 + x) * 4; im.data[i] = 70; im.data[i + 1] = 74; im.data[i + 2] = 80; im.data[i + 3] = Math.round(255 * al);
    }
    g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function lensTex() {            // Blick ins Objektiv: Ringe, Blende, Vergütung
    const c = cv(8, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
    [[0, '#020203'], [.18, '#050409'], [.3, '#1a1030'], [.36, '#06060a'], [.5, '#0a1c22'], [.56, '#040406'], [.7, '#0c0c12'], [.74, '#2a2c33'], [.78, '#08080a'], [1, '#030304']].forEach(s => gr.addColorStop(1 - s[0] > 0 ? s[0] : 1, s[1]));
    g.fillStyle = gr; g.fillRect(0, 0, 8, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }

  function gridTex() {            // helles Gitter der Platine, durch die Fenster der Mittelplatte zu sehen
    const c = cv(128, 128), g = c.getContext('2d'); g.fillStyle = '#c9ccd0'; g.fillRect(0, 0, 128, 128);
    g.strokeStyle = '#3a3d42'; g.lineWidth = 3; for (let i = 0; i <= 128; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 7, 1 / 7); t.colorSpace = THREE.SRGBColorSpace; return t;
  }

  /* ---------- Materialien ---------- */
  const grain = noiseTex(.86, 1, 1 / 2.5), grainFine = noiseTex(.8, 1, 3);
  const M = {
    carbon: new THREE.MeshPhysicalMaterial({ map: carbonTex(), roughness: .42, metalness: .1, clearcoat: 1, clearcoatRoughness: .14 }),
    carbonEdge: new THREE.MeshStandardMaterial({ color: 0x0c0c0d, roughness: .62, metalness: .1 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xd9a233, metalness: 1, roughness: .34, roughnessMap: grain, clearcoat: .25, clearcoatRoughness: .3 }),
    purple: new THREE.MeshPhysicalMaterial({ color: 0x7f2ae0, metalness: .78, roughness: .27, roughnessMap: grain, clearcoat: .35, clearcoatRoughness: .25 }),
    blackAlu: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, metalness: .9, roughness: .36, roughnessMap: grainFine }),
    greyAlu: new THREE.MeshStandardMaterial({ color: 0x3a3d42, metalness: .95, roughness: .46, roughnessMap: grainFine }),
    steel: new THREE.MeshStandardMaterial({ color: 0xb4b9bf, metalness: 1, roughness: .26 }),
    screw: new THREE.MeshStandardMaterial({ color: 0x24262a, metalness: 1, roughness: .3 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xb8652a, metalness: 1, roughness: .45 }),
    plastic: new THREE.MeshPhysicalMaterial({ color: 0x1d1e21, roughness: .52, roughnessMap: grainFine, metalness: 0, clearcoat: .2, clearcoatRoughness: .5 }),
    tpu: new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: .85, metalness: 0 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x151517, roughness: .95 }),
    prop: new THREE.MeshPhysicalMaterial({ color: 0x17191c, roughness: .34, metalness: 0, clearcoat: .35, clearcoatRoughness: .25, side: THREE.DoubleSide, transparent: true }),
    lens: new THREE.MeshPhysicalMaterial({ map: lensTex(), roughness: .03, metalness: 0, clearcoat: 1, clearcoatRoughness: .02, iridescence: 1, iridescenceIOR: 1.7, iridescenceThicknessRange: [220, 520], envMapIntensity: 1.6 }),
    pcb: new THREE.MeshStandardMaterial({ color: 0x0b1712, roughness: .5, metalness: .2 }),
    chip: new THREE.MeshPhysicalMaterial({ color: 0x0a0a0b, roughness: .3, clearcoat: .6 }),
    wireB: new THREE.MeshStandardMaterial({ color: 0x0e0e0f, roughness: .7 }),
    wireR: new THREE.MeshStandardMaterial({ color: 0xa3120f, roughness: .6 }),
    lipo: new THREE.MeshPhysicalMaterial({ color: 0x0c0d0f, roughness: .34, clearcoat: .5, clearcoatRoughness: .3 }),
    label: new THREE.MeshPhysicalMaterial({ color: 0x9aa1a8, metalness: .85, roughness: .3, roughnessMap: grainFine }),
    strap: new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: .92 }),
    xt: new THREE.MeshStandardMaterial({ color: 0xd9a514, roughness: .5 }),
    cream: new THREE.MeshStandardMaterial({ color: 0xcfc8b8, roughness: .6 }),
    disc: new THREE.MeshStandardMaterial({ map: discTex(), transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: .4, opacity: 0 }),
    grid: new THREE.MeshStandardMaterial({ map: gridTex(), roughness: .55, metalness: .3 }),
    ledG: new THREE.MeshBasicMaterial({ color: 0x7dffa0 }),
    ledB: new THREE.MeshBasicMaterial({ color: 0x6fb6ff }),
  };

  /* ---------- Geometrie-Helfer ---------- */
  function rr(w, h, r) {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2);
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
    s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
    s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
    s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false); return s;
  }
  // Platte: Form liegt in (x, -z), Dicke nach oben (y von 0 bis th)
  function plateGeo(shape, th, bev, seg = 20) {
    const g = new THREE.ExtrudeGeometry(shape, { depth: Math.max(.01, th - 2 * bev), bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 2, curveSegments: seg });
    g.translate(0, 0, bev); g.rotateX(-Math.PI / 2); return g;
  }
  function rboxGeo(w, h, d, r, bev) { bev = bev === undefined ? Math.min(.5, h * .3, r) : bev; const g = plateGeo(rr(w, d, r), h, bev, 8); g.translate(0, -h / 2, 0); return g; }
  function add(parent, geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
  function tube(parent, pts, r, mat) { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2]))), pts.length * 8, r, 7, false); return add(parent, g, mat); }
  function lathe(pts, seg = 40) { return new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg); }

  /* ---------- Modell ---------- */
  const drone = new THREE.Group();          // Ursprung: Boden unter der Mitte (steht auf dem Akku), Nase zeigt nach +z
  const MOT = [0, 1, 2, 3].map(k => { const a = (45 + 90 * k) * D2R; return { a, x: 42.43 * Math.cos(a), z: 42.43 * Math.sin(a), sx: Math.sign(Math.cos(a)), sz: Math.sign(Math.sin(a)) }; });
  const RH = 56, RC = 10, EY = 15;           // Rahmen: halbe Kantenlänge, Eckradius, Abstand der Ösen von der Ecke
  const Y_GOLD = 17.5, Y_CARB = 19.5, Y_TOP = 21.5, Y_PROP = Y_GOLD - 9.8;

  // Schutzrahmen (lila): dünnes Band rundum, an den Ecken kräftigere Bügel mit Ösen
  (function () {
    const s = rr(RH * 2, RH * 2, RC); s.holes.push(new THREE.Path(rr(RH * 2 - 1.5, RH * 2 - 1.5, RC - .75).getPoints(10)));
    add(drone, plateGeo(s, 2.4, .25, 14), M.purple, 0, Y_GOLD - 1.9, 0);
    const T = 2.1, c = RH - RC, f = new THREE.Shape();
    f.moveTo(RH, RH - EY - 1); f.lineTo(RH, c); f.absarc(c, c, RC, 0, Math.PI / 2, false); f.lineTo(RH - EY - 1, RH);
    f.lineTo(RH - EY - 1, RH - T); f.lineTo(c, RH - T); f.absarc(c, c, RC - T, Math.PI / 2, 0, true); f.lineTo(RH - T, RH - EY - 1); f.closePath();
    const fg = plateGeo(f, 3.2, .35, 14), eye = new THREE.Shape(); eye.absarc(0, 0, 2.5, 0, Math.PI * 2, false);
    const eg = plateGeo(eye, 2.2, .3, 20);
    for (let k = 0; k < 4; k++) {
      const g = new THREE.Group(); g.rotation.y = k * Math.PI / 2; drone.add(g);
      add(g, fg, M.purple, 0, Y_GOLD - 2.3, 0);
      add(g, eg, M.purple, RH - 2.4, Y_GOLD - 2.2, -(RH - EY)); add(g, eg, M.purple, RH - EY, Y_GOLD - 2.2, -(RH - 2.4));
    }
  })();

  // Kohlefaser-Rahmen: schlankes X mit Mittelplatte (vier Fenster), dazu zwei Längsstreben
  (function () {
    const w = 1.9, R = 4.0, L = 42.43, d0 = 14.5, s = new THREE.Shape(), phi = Math.asin(w / R), ac = Math.sqrt(R * R - w * w);
    const P = (a, c, o) => [c * Math.cos(a) - o * Math.sin(a), c * Math.sin(a) + o * Math.cos(a)];
    for (let k = 0; k < 4; k++) {
      const a = (45 + 90 * k) * D2R, mx = L * Math.cos(a), my = L * Math.sin(a);
      const A = P(a, d0, -w), E1 = P(a, L - ac, -w), B = P(a, d0, w);
      if (k === 0) s.moveTo(A[0], A[1]);
      s.lineTo(E1[0], E1[1]);
      s.absarc(mx, my, R, a + Math.PI + phi, a + 3 * Math.PI - phi, false);
      s.lineTo(B[0], B[1]);
      const an = a + Math.PI / 4, nA = P(a + Math.PI / 2, d0, -w);
      s.quadraticCurveTo(14.4 * Math.cos(an), 14.4 * Math.sin(an), nA[0], nA[1]);
    }
    [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(q => { const h = rr(5, 5, .9); const pts = h.getPoints(4).map(p => new THREE.Vector2(p.x + q[0] * 6.2, p.y + q[1] * 6.2)).reverse(); s.holes.push(new THREE.Path(pts)); });
    add(drone, plateGeo(s, Y_TOP - Y_CARB, .22, 36), [M.carbon, M.carbonEdge], 0, Y_CARB, 0);
    [-1, 1].forEach(sx => add(drone, plateGeo(rr(2.3, 56, 1.1), 1.5, .2, 6), M.carbonEdge, sx * 30, Y_CARB + .2, 0));
  })();

  // Motorträger (gold), Motoren, Propeller
  const props = [], blades = [];
  function bladeGeo() {
    const N = 16, Mm = 12, pos = [], idx = [];
    for (let i = 0; i <= N; i++) {
      const f = i / N, r = 3 + f * 21.6;
      let c = 3 + 6.6 * Math.pow(Math.sin(Math.PI * clamp(f * .8 + .12)), .8);
      if (f > .9) c = c * Math.sqrt(Math.max(0, 1 - Math.pow((f - .9) / .1, 2))) + .08;
      const beta = (31 - 21 * f) * D2R, th = 1.1 - .65 * f, sweep = -3.2 * f * f;
      for (let j = 0; j < Mm; j++) {
        const a = j / Mm * Math.PI * 2, u = Math.cos(a) * .5 * c + sweep, v = Math.sin(a) * .5 * th;
        pos.push(r, u * Math.sin(beta) + v * Math.cos(beta), u * Math.cos(beta) - v * Math.sin(beta));
      }
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < Mm; j++) { const a = i * Mm + j, b = i * Mm + (j + 1) % Mm, c2 = a + Mm, d = b + Mm; idx.push(a, c2, b, b, c2, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const BG = bladeGeo();
  const bellG = lathe([[0, 0], [2.2, 0], [2.6, .35], [5.9, .35], [6.9, 1.1], [6.9, 2.1], [6.75, 2.2], [6.75, 2.5], [6.9, 2.6], [6.9, 4.4], [6.3, 4.8], [0, 4.8]], 48);
  const baseG = lathe([[0, 0], [6.2, 0], [6.9, .5], [6.9, 2.1], [0, 2.1]], 48);
  const hubG = lathe([[0, 0], [2.6, 0], [3.3, .5], [3.3, 2.3], [2.7, 2.8], [0, 2.8]], 28);
  const discG = new THREE.CircleGeometry(24.9, 48); discG.rotateX(-Math.PI / 2);
  const screwG = lathe([[0, 0], [1.25, 0], [1.25, .55], [.95, .95], [.6, .95], [.55, .5], [0, .5]], 14);
  const goldDisc = (() => { const d = new THREE.Shape(); d.absarc(0, 0, 7.3, 0, Math.PI * 2, false); return plateGeo(d, 2, .35, 36); })();
  const goldEye = (() => { const d = new THREE.Shape(); d.absarc(0, 0, 2.5, 0, Math.PI * 2, false); return plateGeo(d, 1.8, .3, 20); })();
  MOT.forEach((m, k) => {
    const g = new THREE.Group(); g.position.set(m.x, 0, m.z); drone.add(g);
    // Träger: Scheibe am Motor, zwei Arme zu den Ösen des Eckbügels, ein kurzer Steg unter dem Kohlefaserarm
    add(g, goldDisc, M.gold, 0, Y_GOLD, 0);
    const ends = [[m.sx * (RH - 2.4) - m.x, m.sz * (RH - EY) - m.z], [m.sx * (RH - EY) - m.x, m.sz * (RH - 2.4) - m.z], [-m.sx * 8.5, -m.sz * 8.5]];
    ends.forEach((e, i) => {
      const len = Math.hypot(e[0], e[1]), a = Math.atan2(e[1], e[0]);
      const arm = add(g, plateGeo(rr(len, i < 2 ? 3 : 3.4, 1.5), 1.8, .35, 6), M.gold, e[0] / 2, Y_GOLD + .1, e[1] / 2); arm.rotation.y = -a;
      if (i < 2) { add(g, goldEye, M.gold, e[0], Y_GOLD + .1, e[1]); add(g, screwG, M.screw, e[0], Y_GOLD + 1.85, e[1]).scale.setScalar(.8); }
    });
    for (let i = 0; i < 4; i++) { const b = m.a + i * Math.PI / 2; add(g, screwG, M.screw, 5.5 * Math.cos(b), Y_GOLD + 1.95, 5.5 * Math.sin(b)).scale.setScalar(.72); }
    add(g, new THREE.CylinderGeometry(1.1, 1.1, .5, 14), M.steel, 0, Y_TOP + .1, 0);
    // Motor hängt nach unten
    add(g, baseG, M.blackAlu, 0, Y_GOLD - 2.1, 0);
    add(g, new THREE.CylinderGeometry(5.7, 5.7, 1.1, 36), M.copper, 0, Y_GOLD - 2.6, 0);
    add(g, bellG, M.blackAlu, 0, Y_GOLD - 7.9, 0);
    add(g, new THREE.TorusGeometry(6.84, .12, 6, 48).rotateX(Math.PI / 2), M.gold, 0, Y_GOLD - 5.55, 0);
    add(g, new THREE.CylinderGeometry(.75, .75, 4, 12), M.steel, 0, Y_PROP - .2, 0);
    // Propeller
    const pr = new THREE.Group(); pr.position.y = Y_PROP; g.add(pr);
    add(pr, hubG, M.plastic, 0, -1.4, 0);
    const dir = k % 2 ? 1 : -1;
    for (let i = 0; i < 3; i++) { const b = add(pr, BG, M.prop); b.rotation.y = i * 2.094; b.scale.z = dir; blades.push(b); }
    const dc = new THREE.Mesh(discG, M.disc); dc.position.y = .3; dc.renderOrder = 5; pr.add(dc);
    pr.rotation.y = k * 1.3; props.push({ g: pr, dir, disc: dc });
    // Motorkabel über den Arm zur Mitte
    const ux = Math.cos(m.a), uz = Math.sin(m.a), nx = -uz, nz = ux;
    [-1, 0, 1].forEach(o => {
      const q = (c, y) => [ux * c + nx * o * .95, y, uz * c + nz * o * .95];
      tube(drone, [q(37, Y_TOP - .6), q(35.6, Y_TOP + .5), q(28, Y_TOP + .46), q(21, Y_TOP + .5), q(17, Y_TOP + .46), q(15.4, Y_TOP - .5)], .44, M.wireB);
    });
    const clip = add(drone, rboxGeo(2.2, 1.5, 4.8, .5), M.tpu, ux * 26, Y_TOP + .45, uz * 26); clip.rotation.y = -m.a;
  });

  // Mitte: Kamera vorn, Sendeeinheit und Akku unter der Platte, Antennenträger hinten
  (function () {
    const c = new THREE.Group(); drone.add(c);
    // Platine unter den Fenstern der Mittelplatte
    add(c, rboxGeo(23, .8, 23, 2, .1), M.grid, 0, Y_CARB - .6, 0);
    add(c, rboxGeo(5.2, .5, 5.2, .6, .1), M.chip, 0, Y_TOP + .2, 0);
    // DJI-Sendeeinheit unter dem Rahmen
    add(c, rboxGeo(30, 6, 27, 2), M.greyAlu, 0, Y_CARB - 4.2, -5);
    // Akku (2S) darunter, Halteband um Akku und Rahmen
    add(c, rboxGeo(17, 10.6, 38, 2.2, .9), M.lipo, 0, 5.3, -3);
    add(c, rboxGeo(17.15, 4.6, 22, 2.2, .1), M.label, 0, 5.3, -3);
    add(c, rboxGeo(18.6, Y_TOP + .7, 6.4, 2.2, .3), M.strap, 0, (Y_TOP + .7) / 2 - .02, 0);
    add(c, rboxGeo(6.2, 3, 3.6, .4), M.cream, 4.4, 7.5, -23.6);
    tube(c, [[-3, 6, -22], [-3.4, 8, -27], [-2.4, 14, -28.5], [-2, Y_CARB - 2.5, -22]], .95, M.wireR);
    tube(c, [[-6, 6, -22], [-6.6, 8.5, -27.5], [-5.6, 14.5, -29], [-5, Y_CARB - 2.5, -22]], .95, M.wireB);
    // Kamera vorn zwischen den Propellern, leicht nach oben geneigt
    const CZ = 29, CY = Y_CARB - 4.6;
    const cam = new THREE.Group(); cam.position.set(0, CY, CZ); cam.rotation.x = -14 * D2R; c.add(cam);
    const body = add(cam, rboxGeo(21, 17, 20, 2.4), M.plastic); body.rotation.x = Math.PI / 2;      // 21 breit, 20 hoch, 17 tief
    add(cam, rboxGeo(18.5, 1, 17.5, 2), M.chip, 0, 0, 8.7).rotation.x = Math.PI / 2;
    for (let i = 0; i < 6; i++) add(cam, rboxGeo(17, .9, 12, .3, .2), M.plastic, 0, 10.2, -5.6 + i * 2.1).rotation.x = Math.PI / 2;   // Kühlrippen oben
    const barrel = lathe([[9.4, 0], [9.4, 1.6], [9.0, 1.9], [9.0, 2.5], [9.4, 2.8], [9.4, 4.6], [9.1, 5.0], [9.1, 5.5], [9.5, 5.8], [9.5, 7.2], [9.0, 7.8], [8.1, 7.8], [7.6, 6.9], [7.6, 5.5], [0, 5.5]], 56);
    add(cam, barrel, M.blackAlu, 0, 0, 8.8).rotation.x = Math.PI / 2;
    const dome = new THREE.SphereGeometry(12.5, 48, 20, 0, Math.PI * 2, 0, Math.asin(7.7 / 12.5)); dome.rotateX(Math.PI / 2);
    add(cam, dome, M.lens, 0, 0, 8.8 + 6.6 - Math.sqrt(12.5 * 12.5 - 7.7 * 7.7));
    add(cam, new THREE.TorusGeometry(7.75, .22, 8, 56), M.steel, 0, 0, 8.8 + 6.95);
    // Kamerahalter: zwei Wangen mit Dämpfern, zwei Streben zur Mittelplatte
    [-1, 1].forEach(sx => {
      add(c, rboxGeo(1.6, 13.5, 19, 1.2, .3), M.carbonEdge, sx * 11.7, Y_CARB - 5.6, CZ - 3);
      const d = add(c, new THREE.CylinderGeometry(2.2, 2.2, 1.6, 20), M.tpu, sx * 13, CY, CZ); d.rotation.z = Math.PI / 2;
      const s = add(c, screwG, M.screw, sx * 13.7, CY, CZ); s.rotation.z = -sx * Math.PI / 2;
      const st = add(c, plateGeo(rr(17, 3.4, 1.4), 1.7, .25, 6), M.carbonEdge, sx * 10.6, Y_CARB + .15, 17.5); st.rotation.y = -sx * (Math.PI / 2 - .16) ;
      add(c, screwG, M.screw, sx * 9.6, Y_TOP - .1, 11.4).scale.setScalar(.8); add(c, screwG, M.screw, sx * 11.7, Y_TOP - .1, 24.5).scale.setScalar(.8);
    });
    // Stromstecker (gelb) rechts vorn
    tube(c, [[8, Y_CARB - 2.6, 4], [14, Y_CARB - 2.2, 8], [18, Y_CARB - 2, 11.5]], .95, M.wireR);
    tube(c, [[8, Y_CARB - 2.6, 1.6], [15, Y_CARB - 2.3, 5.6], [19.4, Y_CARB - 2, 9.4]], .95, M.wireB);
    const xt = add(c, rboxGeo(8.2, 5.2, 9.5, .9), M.xt, 22, Y_CARB - 2, 13); xt.rotation.y = 1.02;
    // Antennenträger hinten: Ausleger mit Mast, Empfängerantenne als T, zwei Stäbe für das Videobild
    add(c, rboxGeo(14, 5, 29, 2.4, .8), M.tpu, 0, Y_TOP + 2.3, -26.5);
    add(c, rboxGeo(9, 3.4, 12, 1.6, .5), M.tpu, 0, Y_TOP + 5.6, -31);
    const mast = add(c, rboxGeo(6, 17, 4.6, 1.4), M.tpu, 0, Y_TOP + 12.4, -38.4);
    const ay = Y_TOP + 20;
    add(c, new THREE.CylinderGeometry(.85, .85, 62, 10), M.wireB, 0, ay, -38.4).rotation.z = Math.PI / 2;
    add(c, new THREE.CylinderGeometry(1.7, 1.7, 8, 12), M.tpu, 0, ay, -38.4).rotation.z = Math.PI / 2;
    [-1, 1].forEach(sx => { add(c, new THREE.CylinderGeometry(1.25, 1.25, 9, 10), M.tpu, sx * 26.5, ay, -38.4).rotation.z = Math.PI / 2; });
    [-1, 1].forEach(sx => {
      const a = new THREE.Group(); a.position.set(sx * 4.6, Y_TOP + 4.6, -28.5); a.rotation.z = -sx * .2; a.rotation.x = -.16; c.add(a);
      add(a, new THREE.CylinderGeometry(1.9, 2.2, 3.4, 12), M.tpu, 0, 1.7, 0);
      add(a, new THREE.CylinderGeometry(.6, .6, 11, 8), M.wireB, 0, 8.5, 0);
      add(a, new THREE.CylinderGeometry(1.35, 1.35, 11, 12), M.plastic, 0, 19, 0);
      add(a, new THREE.SphereGeometry(1.35, 12, 8), M.plastic, 0, 24.5, 0);
      tube(c, [[sx * 4.6, Y_TOP + 4, -29.5], [sx * 8.5, Y_TOP + 1, -24], [sx * 9.5, Y_CARB - 1.5, -19.5], [sx * 8, Y_CARB - 3.6, -17]], .55, M.wireB);
    });
    // Status-LEDs
    S._ledG = add(c, new THREE.SphereGeometry(.55, 10, 8), M.ledG, 7.6, Y_TOP + 3.2, -14.5); S._ledG.castShadow = false;
    S._ledB = add(c, new THREE.SphereGeometry(.5, 10, 8), M.ledB, -9.4, Y_TOP + .3, 2.2); S._ledB.castShadow = false;
    const halo = radialTex([[0, 'rgba(255,255,255,1)'], [.25, 'rgba(255,255,255,.35)'], [1, 'rgba(255,255,255,0)']]);
    const mk = (col, p) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, color: col, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .9 })); sp.scale.set(9, 9, 1); sp.position.copy(p); c.add(sp); return sp; };
    S._haloG = mk(0x62ff8e, S._ledG.position); S._haloB = mk(0x4aa4ff, S._ledB.position); S._haloB.scale.set(6, 6, 1);
  })();

  /* ---------- Szene: Boden, Licht, Umgebung ---------- */
  const world = new THREE.Group(); scene.add(world);     // Ursprung = Standpunkt der Drohne, y = Bodennormale
  const rig = new THREE.Group(); world.add(rig); rig.add(drone);
  rig.rotation.order = 'YXZ';

  const key = new THREE.DirectionalLight(0xfff3e4, 4.6); key.position.set(-190, 430, 250); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 3; key.shadow.blurSamples = 16; key.shadow.bias = -.0004;
  Object.assign(key.shadow.camera, { left: -150, right: 150, top: 150, bottom: -150, near: 150, far: 1100 }); world.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xbcd6ff, 2.6); rim.position.set(-320, 150, -300); world.add(rim, rim.target);
  const rim2 = new THREE.DirectionalLight(0xffd9b0, 1.4); rim2.position.set(360, 120, -220); world.add(rim2, rim2.target);
  const glowL = new THREE.PointLight(0xcfe6ff, .9, 0, 0); glowL.position.set(-320, 90, 160); world.add(glowL);

  // Studio-Umgebung für die Spiegelungen (Softboxen im dunklen Raum)
  (function () {
    const es = new THREE.Scene();
    es.add(new THREE.Mesh(new THREE.SphereGeometry(900, 24, 12), new THREE.MeshBasicMaterial({ color: 0x07080a, side: THREE.BackSide })));
    const box = (w, h, col, k, pos) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(pos[0], pos[1], pos[2]); m.lookAt(0, 0, 0); es.add(m); };
    box(520, 380, 0xffffff, 15, [-60, 520, 120]);        // große Softbox oben
    box(170, 520, 0xcfe2ff, 13, [-560, 120, 80]);        // kühler Streifen links (Seite der Brille)
    box(130, 420, 0xffe2c4, 9, [520, 160, -260]);       // warmer Streifen rechts hinten
    box(460, 120, 0xffffff, 6, [0, 60, 640]);          // flache Aufhellung von vorn
    box(300, 180, 0xdfe9ff, 8, [120, 260, -600]);       // Kante von hinten
    const fl = new THREE.Mesh(new THREE.CircleGeometry(880, 32), new THREE.MeshBasicMaterial({ color: 0x15171a })); fl.rotation.x = -Math.PI / 2; fl.position.y = -160; es.add(fl);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(es, .035, 1, 3000).texture; pm.dispose();
  })();

  // Boden: Lichtfleck und Schatten
  const floor = new THREE.Group(); world.add(floor);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(760, 760), new THREE.MeshBasicMaterial({ map: radialTex([[0, 'rgba(150,160,172,.30)'], [.3, 'rgba(125,135,148,.17)'], [.65, 'rgba(110,120,132,.05)'], [1, 'rgba(100,110,120,0)']]), transparent: true, depthWrite: false, toneMapped: false }));
  pool.rotation.x = -Math.PI / 2; pool.position.y = -.06; pool.renderOrder = 1; floor.add(pool);
  const shadowM = new THREE.ShadowMaterial({ opacity: .78, depthWrite: false });
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), shadowM); sh.rotation.x = -Math.PI / 2; sh.position.y = -.04; sh.receiveShadow = true; sh.renderOrder = 2; floor.add(sh);

  // Umriss der Brille im Brillenbild (Pixel im 2120er Bild). Als unsichtbare Tiefenmaske vor der Drohne:
  // was dahinter fliegt, wird von der Brille verdeckt.
  const GOG = [462,300,496,264,532,274,668,422,676,460,696,454,804,438,900,410,948,402,1148,402,1200,410,1300,438,1404,454,1444,460,1448,422,1584,274,1620,264,1658,302,1572,430,1504,478,1504,506,1536,554,1540,698,1560,730,1560,778,1536,810,1516,858,1468,890,1380,902,1228,898,1140,866,1108,810,1084,770,1052,770,1028,802,980,866,868,898,756,902,660,890,612,858,588,810,558,778,556,730,580,698,584,554,616,506,612,474,552,430];
  const occ = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ colorWrite: false })); occ.renderOrder = -10; occ.frustumCulled = false; scene.add(occ);

  /* ---------- Lage im Bild ---------- */
  const P0 = new THREE.Vector3(), liftL = new THREE.Vector3(), camL = new THREE.Vector3(), tmp = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  const ZT1 = [1, 0, 0]; let f0 = 1, depth0 = 1, hover = false, ready = false, psiCam = 0, bw = 1, bh = 1;
  function layout() {
    const L = S.L; if (!L) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(5.5e6 / (L.vw * L.vh)));
    renderer.setPixelRatio(dpr); renderer.setSize(L.vw, L.vh, false);
    renderer.getDrawingBufferSize(tmp2); bw = tmp2.x; bh = tmp2.y;
    camera.aspect = L.vw / L.vh; camera.updateProjectionMatrix();
    const f = (L.vh / 2) / Math.tan(FOV * D2R / 2), depth = W_EFF * f / L.dw;
    const rx = (L.dcx - L.vw / 2) / f, ry = -(L.dcy - L.vh / 2) / f, rl = Math.hypot(rx, ry, 1);
    P0.set(rx * depth, ry * depth, -depth); f0 = f; depth0 = depth;
    hover = !!L.hover;
    const e = (L.elev !== undefined ? L.elev : hover ? 9 : 15) * D2R, A = -ry / rl, B = 1 / rl;
    const a = Math.atan2(B, A) - Math.acos(Math.min(1, Math.sin(e) / Math.hypot(A, B)));
    world.position.copy(P0); world.rotation.set(a, 0, 0); world.scale.set(1, 1, 1); world.updateMatrixWorld(true);
    camL.set(0, 0, 0); world.worldToLocal(camL);
    psiCam = Math.atan2(camL.x, camL.z);
    if (L.gs) {                            // Tiefenmaske in Form der Brille, etwas näher als die Drohne
      const dG = depth * .8, sh2 = new THREE.Shape();
      for (let i = 0; i < GOG.length; i += 2) { const x = (L.gx0 + GOG[i] * L.gs - L.vw / 2) / f * dG, y = -(L.gy0 + GOG[i + 1] * L.gs - L.vh / 2) / f * dG; i ? sh2.lineTo(x, y) : sh2.moveTo(x, y); }
      occ.geometry.dispose(); occ.geometry = new THREE.ShapeGeometry(sh2); occ.position.z = -dG; occ.visible = true;
    } else occ.visible = false;
    // Erst senkrecht hoch bis auf Höhe der Brillenoberkante (L.ly), damit sie beim Zoom sichtbar bleibt
    if (hover) liftL.set(0, 0, 0); else { liftL.set(rx * depth, -(L.ly - L.vh / 2) / f * depth, -depth); world.worldToLocal(liftL); }
    floor.visible = !hover;
    // Beim ersten Mal die Materialien im Hintergrund übersetzen lassen (wo der Browser das kann), damit die Seite dabei nicht stockt; erst dann zeichnen.
    if (compiled === 2) { ready = true; dirty = true; kick(); }
    else if (!compiled) {
      compiled = 1;
      const go = () => { compiled = 2; ready = true; dirty = true; kick(); };
      if (renderer.compileAsync) renderer.compileAsync(scene, camera).then(go, go); else go();
    }
  }
  let compiled = 0;
  const tmp2 = new THREE.Vector2();

  /* ---------- Bewegung ---------- */
  // s: 0 = steht bzw. schwebt, 1 = hinter der Brille durch und oben links aus dem Bild. Hängt an der Scrollposition (geglättet), die Rotoren laufen in Echtzeit.
  const P1 = new THREE.Vector3(), C1 = new THREE.Vector3(), pos = new THREE.Vector3(), qTilt = new THREE.Quaternion(), qYaw = new THREE.Quaternion(), axis = new THREE.Vector3(), dH = new THREE.Vector3();
  let tShow = 0, dirty = true, lastOn = true, spin = 0, ang = 0, lastT = 0, sPrev = 0, vel = 0, shown = 0, raf = 0, slowT = 0, fade = 0;
  function flight(p) {
    // Abschnitte entlang des Scrollwegs
    const a = hover ? { up0: 0, up1: 0, d0: .03, d1: .45 } : { up0: .012, up1: .135, d0: .135, d1: .42 };
    return { lift: hover ? 1 : sstep(a.up0, a.up1, p), s: clamp((p - a.d0) / (a.d1 - a.d0)), on: hover ? 1 : sstep(.004, .03, p) };
  }
  // Flug nach dem Steigen: Kurve im Bild (Bildschirmkoordinaten), damit die Drohne beim Zoom über der Brille sichtbar bleibt.
  // Der Zoom der Brille (S.zt = [Maßstab, x, y] der Leinwand) wird herausgerechnet; die Tiefe bleibt hinter der Brille.
  function dash(se, out) {
    const L = S.L, zt = S.zt || ZT1, k1 = (1 - se) * (1 - se), k2 = 2 * se * (1 - se), k3 = se * se;
    const sx = L.dcx * k1 + L.mx * k2 + L.ex * k3, sy = (hover ? L.dcy : L.ly) * k1 + L.my * k2 + L.ey * k3;
    const cx = (sx - zt[1]) / zt[0], cy = (sy - zt[2]) / zt[0], d = depth0 * (k1 + 1.3 * k2 + 1.05 * k3) * Math.sqrt(zt[0]);
    out.set((cx - L.vw / 2) / f0 * d, -(cy - L.vh / 2) / f0 * d, -d); return world.worldToLocal(out);
  }
  function tick(now) {
    raf = 0;
    if (!ready) return;
    const p = S.p || 0, op = (S.op === undefined ? 1 : S.op);
    const dt = Math.min(.05, lastT ? (now - lastT) / 1000 : .016); lastT = now;
    const F = flight(p), t = now / 1000;
    const gone = F.s >= 1 || op <= .002;
    if (!tShow) tShow = now; fade = clamp((now - tShow) / 450);
    const o = op * fade;
    if (Math.abs(o - shown) > .001) { shown = o; canvas.style.opacity = o.toFixed(3); }
    if (gone) { if (canvas.style.visibility !== 'hidden') canvas.style.visibility = 'hidden'; lastT = 0; return; }
    if (canvas.style.visibility === 'hidden') canvas.style.visibility = 'visible';

    // Rotoren
    const target = F.on; spin += (target - spin) * Math.min(1, dt * (target > spin ? 5 : 2.2));
    if (spin < .002) spin = 0;
    ang += dt * spin * 150;
    const blur = sstep(.12, .55, spin);
    M.prop.opacity = 1 - blur * .88; M.disc.opacity = blur;
    props.forEach((pr, i) => { pr.g.rotation.y = pr.dir * (ang + i * 1.3) * (1 + .04 * i); pr.disc.visible = blur > .01; });
    blades.forEach(b => { b.visible = blur < .995; });

    // Bahn: senkrecht hoch bis zur Oberkante der Brille, dann hinter ihr entlang nach oben links
    P1.copy(liftL);
    const s = F.s, se = s * s * (3 - 2 * s) * (.7 + .3 * s);
    pos.copy(P1).multiplyScalar(F.lift);
    if (s > 0) dash(se, pos);
    dash(Math.min(1, se + .02), C1); dash(Math.max(0, se - .02), dH); dH.subVectors(C1, dH); dH.y = 0; dH.normalize();
    const psiDir = Math.atan2(dH.x, dH.z);
    // Geschwindigkeit entlang der Bahn -> Neigung (beim Scrollen kippt sie nach vorn, im Stillstand schwebt sie waagerecht)
    const v = (se - sPrev) / dt; sPrev = se; vel += (clamp(v, -2.5, 2.5) - vel) * Math.min(1, dt * 6);
    const air = hover ? 1 : sstep(.0, .08, F.lift);
    const wob = air * spin;
    pos.x += wob * (1.6 * Math.sin(t * 1.7) + .9 * Math.sin(t * 3.1 + 1));
    pos.y += wob * (2.2 * Math.sin(t * 1.3 + .5) + .8 * Math.sin(t * 2.7)) + (1 - air) * spin * .18 * Math.sin(t * 95);
    pos.z += wob * (1.4 * Math.sin(t * 1.1 + 2) + .7 * Math.sin(t * 2.3));
    rig.position.copy(pos);
    key.target.position.copy(pos); key.position.set(pos.x - 190, pos.y + 430, pos.z + 250);
    const turn = hover ? 1 : sstep(.1, .7, F.lift);
    const yaw0 = psiCam + (S.L.yaw !== undefined ? S.L.yaw : hover ? .55 : .62), face = turn * sstep(0, .22, s);
    let dy = psiDir - yaw0; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    const yaw = yaw0 + dy * face + wob * .03 * Math.sin(t * .9);
    const tilt = clamp(vel * .34 + .16 * sstep(.05, .6, s), -.35, .62) + wob * .02 * Math.sin(t * 2.1 + 1);
    qYaw.setFromAxisAngle(UP, yaw);
    axis.crossVectors(UP, dH).normalize();
    qTilt.setFromAxisAngle(axis, tilt);
    rig.quaternion.copy(qTilt).multiply(qYaw);
    qTilt.setFromAxisAngle(tmp.set(0, 0, 1).applyQuaternion(rig.quaternion), wob * .025 * Math.sin(t * 1.9));
    rig.quaternion.premultiply(qTilt);

    // LEDs: grün blinkt doppelt, blau leuchtet
    const ph = (t % 2.6) / 2.6, on = !((ph > .0 && ph < .09) || (ph > .18 && ph < .27));
    S._ledG.visible = S._haloG.visible = on;

    // Schatten und Lichtfleck werden mit der Höhe weicher
    const hgt = pos.y;
    shadowM.opacity = .8 * (1 - clamp(hgt / 420) * .75);
    key.shadow.radius = 2.5 + Math.min(24, hgt * .3);
    

    const moving = spin > 0 || hover || fade < 1 || Math.abs(vel) > .001 || target > 0;
    if (moving || dirty || on !== lastOn) {
    dirty = false; lastOn = on;
    renderer.render(scene, camera);
    S._frames = (S._frames || 0) + 1; S._tris = renderer.info.render.triangles;
    if (!S.drawn) { S.drawn = true; dispatchEvent(new Event('gx:drone')); }   // erstes Bild steht: der Ladezustand in fpv.html darf die Bühne öffnen
    }

    // Im Stand reicht ein Bild pro LED-Wechsel, sonst läuft es durch
    if (moving) raf = requestAnimationFrame(tick); else { lastT = 0; clearTimeout(slowT); slowT = setTimeout(kick, 120); }
  }
  function kick() { if (!raf && !document.hidden) raf = requestAnimationFrame(tick); }
  S.update = kick; S.layout = layout;
  document.addEventListener('visibilitychange', kick);
  if (S.L) layout();
})();
