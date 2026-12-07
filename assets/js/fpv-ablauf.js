// Ablauf: ein Telefon und die Drohne erzählen die drei Schritte, während man scrollt.
// Schritt 1: Die Anfrage steht im Chat. Schritt 2: Das Telefon liegt, die Drohne fliegt ihre Runde.
// Schritt 3: Das Telefon wächst zum Tablet und zeigt den fertigen Film quer; dann wird es wieder zum Telefon und zeigt ihn hochkant als Reel.
// Die Scrollposition ist der Abspielkopf; rückwärts scrollen spult zurück. Ohne WebGL oder bei reduzierter Bewegung bleibt die Liste stehen.
import * as THREE from './three.module.min.js';   // three.js r160, MIT-Lizenz (Kopf der Datei)
import { buildDrone } from './fpv-drone-model.js';

// WebGL-Kontext nur mit Grafikchip (ohne ihn würde jedes Bild die Seite anhalten: dann gilt dasselbe wie ohne WebGL).
// Dieselbe Funktion wie in fpv-drone3d.js, dort steht die Erklärung; ?gx3d in der Adresse zeichnet zum Prüfen trotzdem.
let gpuName = '';
function gpuContext(canvas) {
  const force = /[?&]gx3d\b/.test(location.search);
  if (window.fpvNo3d && !force) return null;
  const opt = { alpha: true, antialias: true, depth: true, stencil: true, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !force };
  let gl = null;
  try { gl = canvas.getContext('webgl2', opt) || canvas.getContext('webgl', opt); } catch (e) {}
  if (gl) {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    gpuName = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    if (!force && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gpuName)) {
      const lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      gl = null;
    }
  }
  if (!gl) window.fpvNo3d = true;
  return gl;
}

(function () {
  const sec = document.getElementById('ablauf');
  const canvas = document.getElementById('abCanvas');
  if (!sec || !canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let renderer;
  try {
    const gl = gpuContext(canvas);
    if (!gl) throw 0;
    renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true, powerPreference: 'high-performance' });
  }
  catch (e) { if (renderer) renderer.dispose(); sec.classList.remove('ab-on'); return; }      // ohne WebGL bleibt die ruhige Liste stehen

  const D2R = Math.PI / 180, FOV = 30;
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const ramp = (a, b, v) => clamp((v - a) / (b - a));

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 20, 30000);

  /* ---------- Zeitplan (Scrollfortschritt 0 bis 1) ---------- */
  const T = {
    msg1: [.02, .07], typing: [.11, .15], msg2: [.16, .21],
    down: [.29, .41],            // Telefon legt sich hin
    off: [.30, .34], wake: [.385, .42],
    fly: [.42, .68],             // Drohne: abheben, Runde, landen
    note2: [.585, .625],
    up: [.655, .77],             // Gerät stellt sich quer auf
    film: [.675, .71],
    morph: [.70, .79],           // Telefon wird zum Tablet
    roll: [.86, .96],            // quer -> hochkant, Tablet wird wieder zum Telefon
    step2: .335, step3: .655
  };

  /* ---------- Telefon ---------- */
  // Zwei Geräte mit gleichem Aufbau: Telefon und kleines Tablet. Das Modell blendet zwischen beiden (Formschlüssel), dev hält die aktuellen Maße in mm.
  const PHN = { W: 71.6, H: 147.6, T: 7.9, R: 12, bev: 1.7, bez: 2.07, sr: 8.3 };
  const PAD = { W: 177.5, H: 249.7, T: 5.3, R: 18, bev: 1.3, bez: 6.2, sr: 12 };      // iPad Pro 11 Zoll
  const dev = Object.assign({ m: 0 }, PHN);
  function rr(w, h, r) {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
    s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
    s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
    s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
    return s;
  }
  const SCW = 900, SCH = Math.round(900 * PHN.H / PHN.W);        // Bildschirmtextur, hochkant; das Tablet nutzt nur den oberen Teil (CH Zeilen)
  let CH = SCH;
  const scr = document.createElement('canvas'); scr.width = SCW; scr.height = SCH;
  const g = scr.getContext('2d');
  const scrTex = new THREE.CanvasTexture(scr);
  scrTex.colorSpace = THREE.SRGBColorSpace; scrTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const phone = new THREE.Group(); phone.matrixAutoUpdate = false; scene.add(phone);
  const mk = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; phone.add(m); return m; };
  const mFrame = new THREE.MeshStandardMaterial({ color: 0x3a3b3f, metalness: 1, roughness: .34 });
  const mBack = new THREE.MeshStandardMaterial({ color: 0x1b1c1f, metalness: .1, roughness: .55 });
  const mGlass = new THREE.MeshStandardMaterial({ color: 0x000000, metalness: 0, roughness: .06, emissive: 0xffffff, emissiveMap: scrTex, emissiveIntensity: 1, envMapIntensity: .05, toneMapped: false });
  const mLens = new THREE.MeshStandardMaterial({ color: 0x050608, metalness: .2, roughness: .08 });
  const morphs = [], parts = {};
  (function () {
    // Eigene Netze mit fester Punktzahl, damit Telefon und Tablet Punkt für Punkt zueinander passen
    const NC = 16, NB = 8;
    const outline = (d, inset) => { const w = d.W / 2 - inset, h = d.H / 2 - inset, r = Math.max(.2, d.R - inset), pts = [];
      [[w - r, h - r, 0], [-w + r, h - r, 90], [-w + r, -h + r, 180], [w - r, -h + r, 270]].forEach(c => { for (let i = 0; i <= NC; i++) { const a = (c[2] + 90 * i / NC) * D2R; pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); } });
      return pts; };
    const build = (rings, zs) => {       // Ringe von vorn nach hinten, vorn und hinten mit einem Fächer geschlossen
      const n = rings[0].length, P = [], I = [];
      rings.forEach((ring, k) => ring.forEach(q => P.push(q[0], q[1], zs[k])));
      for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) { const a = k * n + i, b = k * n + (i + 1) % n, c = (k + 1) * n + (i + 1) % n, e = (k + 1) * n + i; I.push(a, e, c, a, c, b); }
      const cf = P.length / 3; P.push(0, 0, zs[0]); const cb = cf + 1; P.push(0, 0, zs[zs.length - 1]); const last = (rings.length - 1) * n;
      for (let i = 0; i < n; i++) { I.push(cf, i, (i + 1) % n); I.push(cb, last + (i + 1) % n, last + i); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
    const bodyGeo = d => { const rings = [], zs = [];
      for (let k = 0; k <= NB; k++) { const a = k / NB * Math.PI / 2; rings.push(outline(d, d.bev * (1 - Math.sin(a)))); zs.push(d.T / 2 - d.bev * (1 - Math.cos(a))); }
      for (let k = NB; k >= 0; k--) { const a = k / NB * Math.PI / 2; rings.push(outline(d, d.bev * (1 - Math.sin(a)))); zs.push(-d.T / 2 + d.bev * (1 - Math.cos(a))); }
      return build(rings, zs); };
    const faceGeo = (d, back) => { const o = outline(d, 1.1), P = [0, 0, 0], I = [], U = [.5, .5];
      o.forEach(q => { P.push(q[0], q[1], 0); U.push(q[0] / d.W + .5, q[1] / d.H + .5); });
      for (let i = 0; i < o.length; i++) { const a = 1 + i, b = 1 + (i + 1) % o.length; if (back) I.push(0, b, a); else I.push(0, a, b); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
    const pair = (a, b) => { if (a.attributes.position.count === b.attributes.position.count) a.morphAttributes.position = [b.attributes.position]; return a; };
    morphs.push(mk(pair(bodyGeo(PHN), bodyGeo(PAD)), mFrame));
    const glass = pair(faceGeo(PHN), faceGeo(PAD));
    parts.uv0 = glass.attributes.uv.array.slice(); parts.uv1 = faceGeo(PAD).attributes.uv.array;
    parts.glass = mk(glass, mGlass); parts.glass.castShadow = false; morphs.push(parts.glass);
    parts.back = mk(pair(faceGeo(PHN, true), faceGeo(PAD, true)), mBack); parts.back.castShadow = false; morphs.push(parts.back);
    const isl = new THREE.ExtrudeGeometry(rr(30, 30, 8), { depth: 1.2, bevelEnabled: true, bevelThickness: .5, bevelSize: .5, bevelSegments: 3, curveSegments: 12 }); isl.rotateY(Math.PI);
    parts.isl = mk(isl, mBack);
    parts.lens = [17, 31].map(() => { const l = new THREE.CylinderGeometry(5.6, 5.6, 1.4, 28); l.rotateX(Math.PI / 2); return mk(l, mLens); });
    parts.btnR = mk(new THREE.BoxGeometry(.9, 15, 2.6), mFrame);
    parts.btnL = [34, 21].map(() => mk(new THREE.BoxGeometry(.9, 9, 2.6), mFrame));
  })();
  function shapeDevice(m) {
    dev.m = m; for (const k in PHN) dev[k] = lerp(PHN[k], PAD[k], m);
    morphs.forEach(o => { if (o.morphTargetInfluences) o.morphTargetInfluences[0] = m; });
    const a = dev.W / 2, b = dev.H / 2, z = dev.T / 2;
    if (m !== parts.uvM) { parts.uvM = m; const uv = parts.glass.geometry.attributes.uv, u = uv.array; for (let i = 0; i < u.length; i++) u[i] = lerp(parts.uv0[i], parts.uv1[i], m); uv.needsUpdate = true; }
    parts.glass.position.z = z + .03; parts.back.position.z = -z - .03;
    parts.isl.position.set(a - 20.8, b - 24, -z);
    parts.lens.forEach((l, i) => l.position.set(a - 14.8, b - [17, 31][i], -z - 2.1));
    parts.btnR.position.set(a + .15 - m * .5, 22, 0);
    parts.btnL.forEach((o, i) => { o.position.set(-a - .15 + m * .5, [34, 21][i], 0); o.visible = m < .9; });      // am Tablet verschwinden die seitlichen Tasten im Rahmen
  }

  /* ---------- Bildschirminhalte ---------- */
  const DATA = (function () { try { return JSON.parse(document.getElementById('abData').textContent); } catch (e) { return {}; } })();
  const film = new Image(), face = new Image(), reel = new Image(); let assets = 0;
  const onAsset = () => { assets++; scrKey = ''; kick(); };
  film.onload = onAsset; face.onload = onAsset; reel.onload = onAsset;
  film.src = sec.dataset.film; face.src = sec.dataset.face; reel.src = sec.dataset.reel;
  const FD = '"Archivo", "Arial Narrow", system-ui, sans-serif';
  const font = (w, px, st) => { g.font = w + ' ' + px + 'px ' + FD; try { g.fontStretch = st || 'normal'; } catch (e) {} };
  let SX = 26, SY = 26, SWd = SCW - 52, SHt = SCH - 52, SR = 104;      // sichtbare Fläche innerhalb des Rands (folgt dem Gerät)
  function rrect(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function wrap(text, maxW) {
    const out = []; let line = '';
    text.split(' ').forEach(w => { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; });
    if (line) out.push(line); return out;
  }
  function statusBar(time, col) {
    g.fillStyle = col; font(700, 34); g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText(time, SX + 62, SY + 62);
    // Akku
    const bx = SX + SWd - 132, by = SY + 47;
    g.globalAlpha *= .45; g.lineWidth = 3; g.strokeStyle = col; rrect(bx, by, 62, 30, 9); g.stroke(); g.globalAlpha /= .45;
    rrect(bx + 5, by + 5, 40, 20, 5); g.fill();
    // Kamerainsel
    if (dev.m < .5) { g.fillStyle = '#000'; rrect(SCW / 2 - 118, SY + 30, 236, 66, 33); g.fill(); }
  }
  function bubble(lines, time, y, out, a) {
    font(500, 52); const lh = 68, padX = 38, padY = 30, maxW = SWd * .84 - padX * 2;
    let rows = []; lines.forEach(l => { rows = rows.concat(wrap(l, maxW)); });
    let w = 0; rows.forEach(r => { w = Math.max(w, g.measureText(r).width); });
    font(500, 30); const tw = g.measureText(time).width;
    w = Math.max(w, tw) + padX * 2; const h = rows.length * lh + padY * 2 + 34;
    if (a <= 0) return h;
    const x = out ? SX + SWd - 34 - w : SX + 34;
    g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 46);
    g.fillStyle = out ? '#F2C230' : '#272B30'; rrect(x, y, w, h, 40); g.fill();
    g.fillStyle = out ? '#161A19' : '#F2F4F3'; font(500, 52); g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    rows.forEach((r, i) => g.fillText(r, x + padX, y + padY + 50 + i * lh));
    font(500, 30); g.globalAlpha = a * .62; g.textAlign = 'right'; g.fillText(time, x + w - padX + 6, y + h - 20);
    g.restore(); return h;
  }
  function drawChat(s) {
    const c = DATA.chat || {};
    g.fillStyle = '#0C0E10'; g.fillRect(0, 0, SCW, CH);
    statusBar(c.clock || '', '#F2F4F3');
    // Kopfzeile
    const hy = SY + 128;
    g.strokeStyle = '#F2F4F3'; g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(SX + 62, hy + 28); g.lineTo(SX + 44, hy + 50); g.lineTo(SX + 62, hy + 72); g.stroke();
    g.save(); g.beginPath(); g.arc(SX + 138, hy + 50, 44, 0, 7); g.clip();
    if (face.complete && face.naturalWidth) g.drawImage(face, SX + 94, hy + 6, 88, 88); else { g.fillStyle = '#272B30'; g.fill(); }
    g.restore();
    g.fillStyle = '#F2F4F3'; font(700, 40); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(c.name || '', SX + 206, hy + 44);
    g.fillStyle = '#8D9692'; font(500, 29); g.fillText(c.sub || '', SX + 206, hy + 84);
    g.fillStyle = '#1D2023'; g.fillRect(SX, hy + 122, SWd, 2);
    // Tag
    g.fillStyle = '#8D9692'; font(600, 26); g.textAlign = 'center'; g.fillText((c.day || '').toUpperCase(), SCW / 2, hy + 196);
    let y = hy + 236;
    y += bubble(c.ask || [], c.ask_time || '', y, true, s.m1) + 26;
    if (s.ty > 0 && s.m2 <= 0) {
      g.save(); g.globalAlpha = s.ty; g.fillStyle = '#272B30'; rrect(SX + 34, y, 150, 84, 34); g.fill();
      g.fillStyle = '#8D9692'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(SX + 78 + i * 31, y + 42, 9, 0, 7); g.fill(); }
      g.restore();
    }
    bubble(c.reply || [], c.reply_time || '', y, false, s.m2);
    // Eingabe
    const iy = SY + SHt - 150;
    g.fillStyle = '#1A1D20'; rrect(SX + 30, iy, SWd - 160, 92, 46); g.fill();
    g.fillStyle = '#6B7370'; font(500, 36); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(c.input || '', SX + 70, iy + 48);
    g.fillStyle = '#F2C230'; g.beginPath(); g.arc(SX + SWd - 76, iy + 46, 46, 0, 7); g.fill();
    g.strokeStyle = '#161A19'; g.lineWidth = 6; g.beginPath(); g.moveTo(SX + SWd - 76, iy + 66); g.lineTo(SX + SWd - 76, iy + 28); g.moveTo(SX + SWd - 93, iy + 44); g.lineTo(SX + SWd - 76, iy + 27); g.lineTo(SX + SWd - 59, iy + 44); g.stroke();
    g.fillStyle = '#F2F4F3'; rrect(SCW / 2 - 150, SY + SHt - 28, 300, 10, 5); g.fill();
  }
  function card(y, app, when, title, body, a) {
    font(500, 36); const rows = wrap(body, SWd - 60 - 150);
    const h = 150 + rows.length * 46;
    if (a <= 0) return h;
    g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 40);
    g.fillStyle = 'rgba(52,56,61,.96)'; rrect(SX + 30, y, SWd - 60, h, 46); g.fill();
    g.fillStyle = '#F2C230'; rrect(SX + 62, y + 34, 76, 76, 18); g.fill();
    g.fillStyle = '#A9B0AD'; font(600, 25); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(app.toUpperCase(), SX + 166, y + 60);
    g.textAlign = 'right'; g.fillText(when, SX + SWd - 66, y + 60);
    g.fillStyle = '#F2F4F3'; font(700, 40); g.textAlign = 'left'; g.fillText(title, SX + 166, y + 108);
    g.fillStyle = '#D5DAD8'; font(500, 36); rows.forEach((r, i) => g.fillText(r, SX + 166, y + 156 + i * 46));
    g.restore(); return h;
  }
  function drawLock(s) {
    const L = DATA.lock || {};
    const gr = g.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, '#15181C'); gr.addColorStop(1, '#0A0B0D');
    g.fillStyle = gr; g.fillRect(0, 0, SCW, CH);
    statusBar('', '#F2F4F3');
    g.fillStyle = '#C9CFCC'; font(600, 44); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(L.day || '', SCW / 2, SY + 236);
    g.fillStyle = '#F2F4F3'; font(800, 236, 'semi-expanded'); g.fillText(s.n2 > .5 ? (L.clock2 || '') : (L.clock || ''), SCW / 2, SY + 452);
    let y = SY + 560;
    if (s.n2 > 0) y += (card(y, L.msg_app || '', L.msg_when || '', L.msg_title || '', L.msg_text || '', s.n2) + 22) * s.n2;
    card(y, L.cal_app || '', L.cal_when || '', L.cal_title || '', L.cal_text || '', 1);
    g.fillStyle = '#F2F4F3'; rrect(SCW / 2 - 150, SY + SHt - 28, 300, 10, 5); g.fill();
  }
  function cover(img, dx, dy, dw, dh, fx) {      // Bild füllt die Fläche; fx = waagerechter Mittelpunkt im Bild (0 bis 1)
    if (!(img.complete && img.naturalWidth)) { g.fillStyle = '#15181C'; g.fillRect(dx, dy, dw, dh); return; }
    const ir = img.naturalWidth / img.naturalHeight, dr = dw / dh; let sw, sh, sx, sy;
    if (ir > dr) { sh = img.naturalHeight; sw = sh * dr; sx = clamp(img.naturalWidth * fx - sw / 2, 0, img.naturalWidth - sw); sy = 0; }
    else { sw = img.naturalWidth; sh = sw / dr; sx = 0; sy = (img.naturalHeight - sh) / 2; }
    g.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }
  function tag(x, y, a, b) {
    font(700, 42, 'condensed'); g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    const t = a.toUpperCase(), w1 = g.measureText(t).width;
    try { g.letterSpacing = '3px'; } catch (e) {}
    g.fillStyle = '#F2F4F3'; g.fillText(t, x, y);
    g.globalAlpha *= .7; g.fillText(b, x + w1 + 36, y); g.globalAlpha /= .7;
    try { g.letterSpacing = '0px'; } catch (e) {}
  }
  // Hochformat: der Film als Reel, mit der Bedienoberfläche einer Reels-App darüber (ohne Logo, ohne Zahlen)
  function icon(kind, x, y, r) {
    g.save(); g.translate(x, y); g.lineWidth = r * .17; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.beginPath();
    if (kind === 'heart') { g.moveTo(0, r * .78); g.bezierCurveTo(-r * 1.5, -r * .2, -r * .55, -r * 1.15, 0, -r * .38); g.bezierCurveTo(r * .55, -r * 1.15, r * 1.5, -r * .2, 0, r * .78); g.stroke(); }
    else if (kind === 'comment') { g.arc(0, 0, r * .86, Math.PI * .22, Math.PI * 2.02); g.lineTo(r * .92, r * .88); g.closePath(); g.stroke(); }
    else if (kind === 'send') { g.moveTo(-r * .9, -r * .72); g.lineTo(r * .95, -r * .72); g.lineTo(-r * .05, r * .9); g.lineTo(-r * .28, -r * .08); g.closePath(); g.moveTo(-r * .28, -r * .08); g.lineTo(r * .95, -r * .72); g.stroke(); }
    else if (kind === 'more') { [-1, 0, 1].forEach(i => { g.moveTo(i * r * .62 + r * .13, 0); g.arc(i * r * .62, 0, r * .13, 0, 7); }); g.fill(); }
    else if (kind === 'home') { g.moveTo(-r * .85, -r * .05); g.lineTo(0, -r * .85); g.lineTo(r * .85, -r * .05); g.lineTo(r * .85, r * .85); g.lineTo(-r * .85, r * .85); g.closePath(); g.stroke(); }
    else if (kind === 'search') { g.arc(-r * .12, -r * .12, r * .66, 0, 7); g.moveTo(r * .38, r * .38); g.lineTo(r * .9, r * .9); g.stroke(); }
    else if (kind === 'plus') { g.roundRect(-r * .85, -r * .85, r * 1.7, r * 1.7, r * .42); g.moveTo(0, -r * .4); g.lineTo(0, r * .4); g.moveTo(-r * .4, 0); g.lineTo(r * .4, 0); g.stroke(); }
    else if (kind === 'reels') { g.roundRect(-r * .85, -r * .85, r * 1.7, r * 1.7, r * .42); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.moveTo(-r * .22, -r * .36); g.lineTo(r * .42, 0); g.lineTo(-r * .22, r * .36); g.closePath(); g.fill(); }
    else if (kind === 'camera') { g.roundRect(-r * .95, -r * .62, r * 1.9, r * 1.4, r * .3); g.moveTo(r * .42, r * .08); g.arc(0, r * .08, r * .42, 0, 7); g.stroke(); }
    g.restore();
  }
  function drawFilmP() {
    const R = DATA.reel || {};
    g.fillStyle = '#000'; g.fillRect(0, 0, SCW, CH);
    const vw = SWd, vh = SHt, vx = SX, vy = SY, bottom = vy + vh - 70;      // der Film füllt den ganzen Bildschirm, die Bedienelemente liegen darüber
    g.save(); g.beginPath(); g.rect(vx, vy, vw, vh); g.clip();
    cover(reel, vx, vy, vw, vh, .5);
    let gr = g.createLinearGradient(0, vy, 0, vy + 260); gr.addColorStop(0, 'rgba(0,0,0,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(vx, vy, vw, 260);
    gr = g.createLinearGradient(0, vy + vh - 600, 0, vy + vh); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = gr; g.fillRect(vx, vy + vh - 600, vw, 600);
    g.restore();
    statusBar(R.clock || '', '#fff');
    g.fillStyle = '#fff'; font(800, 52); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(R.title || '', SX + 44, SY + 178);
    icon('camera', SX + SWd - 84, SY + 160, 30);
    // rechte Spalte
    const cx = SX + SWd - 78; let cy = bottom - 520;
    ['heart', 'comment', 'send', 'more'].forEach(k => { icon(k, cx, cy, k === 'more' ? 30 : 34); cy += 118; });
    g.strokeStyle = '#fff'; g.lineWidth = 5; g.save(); g.beginPath(); g.roundRect(cx - 32, cy - 40, 64, 64, 14); g.clip(); if (face.complete && face.naturalWidth) g.drawImage(face, cx - 32, cy - 40, 64, 64); g.restore(); g.beginPath(); g.roundRect(cx - 32, cy - 40, 64, 64, 14); g.stroke();
    // unten links: Konto, Text, Ton
    const by = bottom - 196;
    g.save(); g.beginPath(); g.arc(SX + 82, by, 38, 0, 7); g.clip(); if (face.complete && face.naturalWidth) g.drawImage(face, SX + 44, by - 38, 76, 76); g.restore();
    g.fillStyle = '#fff'; font(700, 38); g.textBaseline = 'middle'; g.fillText(R.user || '', SX + 140, by + 2);
    const uw = g.measureText(R.user || '').width; font(600, 32); const fw = g.measureText(R.follow || '').width + 44;
    g.lineWidth = 3; g.beginPath(); g.roundRect(SX + 162 + uw, by - 30, fw, 60, 14); g.stroke(); g.fillText(R.follow || '', SX + 184 + uw, by + 2);
    font(500, 36); g.textBaseline = 'alphabetic'; g.fillText(R.caption || '', SX + 44, by + 96);
    font(500, 30); g.globalAlpha *= .85; g.fillText(R.audio || '', SX + 44, by + 150); g.globalAlpha /= .85;
    g.fillStyle = '#fff'; rrect(SCW / 2 - 150, SY + SHt - 28, 300, 10, 5); g.fill();
  }
  // Querformat: der Film füllt den Bildschirm von Telefon und Tablet
  function drawFilmL() {
    const F = DATA.film || {};
    g.save(); g.translate(SCW / 2, CH / 2); g.rotate(Math.PI / 2); g.translate(-CH / 2, -SCW / 2);   // Fläche jetzt CH breit, SCW hoch
    g.fillStyle = '#000'; g.fillRect(0, 0, CH, SCW);
    // Der Film füllt den Bildschirm ganz, damit der schwarze Rand rundum gleich breit ist (nur der Geräterahmen); am Tablet wird er dafür seitlich beschnitten
    const fw = CH - 2 * SY, fh = Math.max(fw * 9 / 16, SWd), fx = SY, fy = (SCW - fh) / 2, dw = Math.max(fw, fh * 16 / 9);
    g.save(); g.beginPath(); g.rect(fx, Math.max(fy, SX), fw, Math.min(fh, SWd)); g.clip();
    cover(film, fx - (dw - fw) / 2, fy, dw, fh, .5);
    const b = Math.min(fy + fh, SX + SWd), gr = g.createRadialGradient(fx + 330, b - 56, 0, fx + 330, b - 56, 460); gr.addColorStop(0, 'rgba(0,0,0,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(fx, b - 420, 800, 420);      // nur hinter der Beschriftung abdunkeln, nicht die ganze Unterkante (sie wirkte sonst wie ein dickerer Rand)
    tag(fx + 70 + (1 - dev.m) * 30, b - 44, F.wide || '', F.wide_ratio || '');
    g.restore(); g.restore();
  }
  let scrKey = '';
  const q = (v, n = 24) => Math.round(clamp(v) * n) / n;
  function screenState(p) {
    const s = {
      m1: q(sstep(T.msg1[0], T.msg1[1], p)), ty: q(sstep(T.typing[0], T.typing[1], p), 6), m2: q(sstep(T.msg2[0], T.msg2[1], p)),
      off: q(sstep(T.off[0], T.off[1], p)), wake: q(sstep(T.wake[0], T.wake[1], p)), n2: q(sstep(T.note2[0], T.note2[1], p)),
      film: q(sstep(T.film[0], T.film[1], p)), turn: q(sstep(lerp(T.roll[0], T.roll[1], .45), lerp(T.roll[0], T.roll[1], .8), p), 16),
      m: q(dev.m, 48)
    };
    s.key = [s.m1, s.ty, s.m2, s.off, s.wake, s.n2, s.film, s.turn, s.m, assets].join('|');
    return s;
  }
  function drawScreen(p) {
    const s = screenState(p);
    if (s.key === scrKey) return false; scrKey = s.key;
    // Fläche des Bildschirms für das aktuelle Gerät: Höhe, Rand und Eckenradius in Texturpunkten
    const k = SCW / dev.W; CH = Math.round(dev.H * k); SX = SY = dev.bez * k; SWd = SCW - 2 * SX; SHt = CH - 2 * SY; SR = dev.sr * k;
    scrTex.repeat.set(1, CH / SCH); scrTex.offset.set(0, 1 - CH / SCH);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
    g.fillStyle = '#000'; g.fillRect(0, 0, SCW, SCH);
    g.save(); rrect(SX, SY, SWd, SHt, SR); g.clip();
    let dim = 1;
    if (s.film > 0) {
      if (s.film < 1) { drawLock(s); }
      g.globalAlpha = s.film;
      if (s.turn < 1) drawFilmL();
      if (s.turn > 0) { g.globalAlpha = s.film * s.turn; drawFilmP(); }
      g.globalAlpha = 1;
    } else if (s.wake > 0) { drawLock(s); dim = s.wake; }
    else { drawChat(s); dim = 1 - s.off; }
    if (dim < 1) { g.globalAlpha = 1 - dim; g.fillStyle = '#000'; g.fillRect(0, 0, SCW, CH); g.globalAlpha = 1; }
    g.restore();
    scrTex.needsUpdate = true; return true;
  }

  /* ---------- Drohne ---------- */
  const DR = buildDrone(THREE, renderer), drone = DR.drone, DS = DR.S;
  // Die Drohne besteht aus rund 150 Einzelteilen, jedes ein eigener Zeichenaufruf (und noch einer für den Schatten).
  // Alles, was sich nie gegeneinander bewegt, wird je Material zu einem Netz verschmolzen: gleiches Bild, ein Bruchteil der Aufrufe.
  (function (root, loose) {
    root.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), m = new THREE.Matrix4(), sets = new Map(), gone = [];
    const free = o => { for (let p = o; p && p !== root; p = p.parent) if (loose.indexOf(p) >= 0) return true; return false; };
    root.traverse(o => {
      if (!o.isMesh || Array.isArray(o.material) || o.material.transparent || !o.castShadow || !o.receiveShadow || o.renderOrder || free(o)) return;
      const a = o.geometry.attributes; if (!a.position || !a.normal) return;
      const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      geo.applyMatrix4(m.multiplyMatrices(inv, o.matrixWorld));
      let set = sets.get(o.material); if (!set) sets.set(o.material, set = { n: 0, list: [] });
      set.list.push(geo); set.n += geo.attributes.position.count; gone.push(o);
    });
    gone.forEach(o => o.parent.remove(o));
    sets.forEach((set, mat) => {
      const P = new Float32Array(set.n * 3), N = new Float32Array(set.n * 3), U = new Float32Array(set.n * 2); let k = 0;
      set.list.forEach(geo => { const a = geo.attributes; P.set(a.position.array, k * 3); N.set(a.normal.array, k * 3); if (a.uv) U.set(a.uv.array, k * 2); k += a.position.count; geo.dispose(); });
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(U, 2));
      const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
    });
  })(drone, DR.props.map(pr => pr.g).concat([DS._ledG, DS._ledB]));
  const rig = new THREE.Group(); rig.add(drone); scene.add(rig);
  const REST = new THREE.Vector3(128, 0, -42), REST_YAW = -.5;
  const LOOP_C = new THREE.Vector3(); let LOOP_R = 78;

  /* ---------- Licht, Umgebung, Boden ---------- */
  const key = new THREE.DirectionalLight(0xfff3e4, 4.4); key.position.set(-170, 460, 280); key.castShadow = true;
  key.shadow.bias = -.0004;
  Object.assign(key.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 100, far: 1300 }); scene.add(key, key.target);
  key.target.position.set(40, 0, -30);
  const rim = new THREE.DirectionalLight(0xbcd6ff, 2.4); rim.position.set(-320, 150, -300); scene.add(rim);
  const rim2 = new THREE.DirectionalLight(0xffd9b0, 1.4); rim2.position.set(360, 120, -220); scene.add(rim2);
  function makeEnv() {
    const es = new THREE.Scene();
    es.add(new THREE.Mesh(new THREE.SphereGeometry(900, 24, 12), new THREE.MeshBasicMaterial({ color: 0x07080a, side: THREE.BackSide })));
    const box = (w, h, col, k, pos) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(pos[0], pos[1], pos[2]); m.lookAt(0, 0, 0); es.add(m); };
    box(520, 380, 0xffffff, 15, [-60, 520, 120]);
    box(170, 520, 0xcfe2ff, 13, [-560, 120, 80]);
    box(130, 420, 0xffe2c4, 9, [520, 160, -260]);
    box(460, 120, 0xffffff, 6, [0, 60, 640]);
    box(300, 180, 0xdfe9ff, 8, [120, 260, -600]);
    const fl = new THREE.Mesh(new THREE.CircleGeometry(880, 32), new THREE.MeshBasicMaterial({ color: 0x15171a })); fl.rotation.x = -Math.PI / 2; fl.position.y = -160; es.add(fl);
    const old = scene.environment, pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(es, .035, 1, 3000).texture; pm.dispose();
    if (old) old.dispose();
    es.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
  }
  makeEnv();
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(1100, 1100), new THREE.MeshBasicMaterial({ map: DR.radialTex([[0, 'rgba(160,168,180,.26)'], [.3, 'rgba(135,143,156,.14)'], [.65, 'rgba(120,128,140,.04)'], [1, 'rgba(110,118,128,0)']]), transparent: true, depthWrite: false, toneMapped: false }));
  pool.rotation.x = -Math.PI / 2; pool.position.set(40, -.06, -30); pool.renderOrder = 1; scene.add(pool);
  const shadowM = new THREE.ShadowMaterial({ opacity: .8, depthWrite: false });
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), shadowM); sh.rotation.x = -Math.PI / 2; sh.position.y = -.04; sh.receiveShadow = true; sh.renderOrder = 2; scene.add(sh);

  /* ---------- Qualitätsstufen ----------
     Stufe 0 ist das volle Bild. Schafft der Grafikchip es nicht flüssig, geht es stufenweise herunter: zuerst die Schattenkarte
     (der weiche Schatten ist das Teuerste an der Szene: zwei Weichzeichner-Durchgänge über die ganze Karte in jedem Bild) und die Bildpunkte
     auf sehr dichten oder sehr großen Bildschirmen, dann die Auflösung der Leinwand. Der Weichzeichner-Radius zählt in Kartenpunkten,
     darum halbiert er sich mit der Karte: der Schatten bleibt gleich weich.
     px = Obergrenze der gezeichneten Bildpunkte, dpr = Obergrenze des Pixelverhältnisses. */
  const TIERS = [
    { map: 2048, radius: 4, samples: 8, dpr: 2, px: Infinity },
    { map: 1024, radius: 2, samples: 6, dpr: 1.5, px: 3.2e6 },
    { map: 1024, radius: 2, samples: 6, dpr: 1, px: 2.1e6 },
    { map: 512, radius: 1, samples: 4, dpr: 1, px: 1.2e6 }
  ];
  const forced = (/[?&]abq=(\d)/.exec(location.search) || [])[1];
  let tier = 0, tier0 = 0;
  if (forced !== undefined) tier = Math.min(3, +forced);
  else {
    let saved = null; try { saved = sessionStorage.getItem('abTier'); } catch (e) {}
    // Eingebaute Intel-Grafik (nicht Arc) beginnt eine Stufe tiefer, damit das Ruckeln gar nicht erst zu sehen ist
    tier = saved !== null ? clamp(+saved || 0, 0, 3) : (/intel/i.test(gpuName) && /(u?hd|iris)/i.test(gpuName) && !/arc/i.test(gpuName) ? 1 : 0);
  }
  tier0 = tier;
  function applyTier() {
    const q = TIERS[tier], s = key.shadow;
    s.mapSize.set(q.map, q.map); s.radius = q.radius; s.blurSamples = q.samples;
    if (s.map) { s.map.dispose(); s.map = null; } if (s.mapPass) { s.mapPass.dispose(); s.mapPass = null; }
  }
  applyTier();
  // Wächter: misst beim Scrollen die Abstände zwischen den Bildern. Liegt der mittlere Abstand über 24 ms (unter etwa 42 Bildern je Sekunde),
  // geht es eine Stufe herunter. Hilft auch die unterste Stufe nicht (der Browser drosselt selbst, etwa im Stromsparmodus), gilt wieder die Anfangsstufe.
  const gov = { on: forced === undefined, skip: 20, buf: [], base: 0, last: 0 };
  function govern(ms) {
    if (!gov.on) return;
    if (gov.skip > 0) { gov.skip--; return; }
    gov.buf.push(ms); if (gov.buf.length < 20) return;
    gov.buf.sort((a, b) => a - b); const med = gov.last = gov.buf[10]; gov.buf.length = 0;
    if (!gov.base) gov.base = med;
    if (med <= 24) return;
    if (tier < 3) tier++;
    else { gov.on = false; if (med > gov.base * .9) tier = tier0; else return; }
    try { sessionStorage.setItem('abTier', tier); } catch (e) {}
    gov.skip = 12; applyTier(); layout();
  }

  /* ---------- Lage des Telefons ----------
     Es steht immer auf dem Boden: Standpunkt (x, z), Drehung um die Hochachse (yaw), Neigung nach hinten (tilt, -90° = liegt),
     Drehung in der eigenen Ebene (roll, 90° = quer). Die Höhe der Mitte folgt aus dem Umriss, damit die untere Kante den Boden berührt. */
  const KA = { x: -38, z: 6, yaw: .22, tilt: -.17, roll: 0 };
  const KB = { x: -34, z: 34, yaw: -.16, tilt: -Math.PI / 2, roll: 0 };
  const KC = { x: -46, z: 14, yaw: .05, tilt: -.14, roll: Math.PI / 2 };      // Tablet steht fast genau zur Kamera, damit der Rahmen rundum gleich breit wirkt
  const KD = { x: -34, z: 14, yaw: .16, tilt: -.15, roll: 0 };
  const m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4(), pose = {};
  function mix(a, b, t) { for (const k in a) pose[k] = lerp(a[k], b[k], t); }
  function placePhone(p) {
    const d = sstep(T.down[0], T.down[1], p), u = sstep(T.up[0], T.up[1], p), r = sstep(T.roll[0], T.roll[1], p);
    if (r > 0) mix(KC, KD, r); else if (u > 0) mix(KB, KC, u); else mix(KA, KB, d);
    shapeDevice(sstep(T.morph[0], T.morph[1], p) * (1 - sstep(T.roll[0], T.roll[1] - .01, p)));
    const A = dev.W / 2, B = dev.H / 2, PR = dev.R, PT = dev.T;
    const h = (A - PR) * Math.abs(Math.sin(pose.roll)) + (B - PR) * Math.abs(Math.cos(pose.roll)) + PR;
    phone.matrix.makeTranslation(pose.x, 0, pose.z);
    phone.matrix.multiply(m1.makeRotationY(pose.yaw)).multiply(m1.makeRotationX(pose.tilt));
    phone.matrix.multiply(m1.makeTranslation(0, h, PT / 2 + .1)).multiply(m2.makeRotationZ(pose.roll));
    phone.matrixWorldNeedsUpdate = true;
  }

  /* ---------- Kamera ---------- */
  const CA = { tx: 46, ty: 66, tz: 0, el: 8, az: -2, d: 465 };
  const CB = { tx: 44, ty: 34, tz: -34, el: 33, az: 3, d: 530 };
  const CC = { tx: 46, ty: 62, tz: 0, el: 7, az: 1, d: 465 };
  const CI = { tx: 16, ty: 82, tz: 0, el: 8, az: 1, d: 850 };      // Tablet quer: Kamera etwas zurück
  const cam = {}; let fit = 1, aspect = 1;
  const ZOOM = .85;      // breites Fenster: die Szene nutzt die Höhe zwischen Überschrift und Balken, auf großen Bildschirmen wächst sie nicht endlos mit
  function placeCamera(p) {
    const d = sstep(T.down[0] - .02, T.down[1], p), u = sstep(T.up[0] - .03, T.up[1] - .01, p);
    const a = u > 0 ? CB : CA, b = u > 0 ? CC : CB, t = u > 0 ? u : d;
    for (const k in a) cam[k] = lerp(lerp(a[k], b[k], t), CI[k], dev.m);
    const el = cam.el * D2R, az = cam.az * D2R, dist = cam.d * fit;
    camera.position.set(cam.tx + dist * Math.sin(az) * Math.cos(el), cam.ty + dist * Math.sin(el), cam.tz + dist * Math.cos(az) * Math.cos(el));
    camera.lookAt(cam.tx, cam.ty, cam.tz);
  }

  /* ---------- Flug ---------- */
  const pos = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), qYaw = new THREE.Quaternion(), qT = new THREE.Quaternion(), ax = new THREE.Vector3(), eu = new THREE.Euler(0, 0, 0, 'YXZ');
  let spin = 0, ang = 0, vel = 0, uPrev = 0, lastT = 0;
  function fly(p, dt, t) {
    const u = ramp(T.fly[0], T.fly[1], p);
    const lift = sstep(0, .2, u) * (1 - sstep(.8, 1, u));
    const s = sstep(.14, .86, u);                       // Anteil der Runde
    const a = s * Math.PI * 2;
    pos.set(LOOP_C.x + LOOP_R * Math.cos(a), 0, LOOP_C.z + LOOP_R * Math.sin(a));
    pos.y = lift * (72 + 20 * Math.sin(a * .5) * Math.sin(a * .5));
    const on = u > .004 && u < .996 ? 1 : 0;
    spin += (on - spin) * Math.min(1, dt * (on > spin ? 5 : 2.4)); if (spin < .002) spin = 0;
    ang += dt * spin * 150;
    const blur = sstep(.12, .55, spin);
    DR.M.prop.opacity = 1 - blur * .88; DR.M.disc.opacity = blur;
    DR.props.forEach((pr, i) => { pr.g.rotation.y = pr.dir * (ang + i * 1.3) * (1 + .04 * i); pr.disc.visible = blur > .01; });
    DR.blades.forEach(b => { b.visible = blur < .995; });
    const v = dt > 0 ? (u - uPrev) / dt : 0; uPrev = u; vel += (clamp(v, -1.6, 1.6) - vel) * Math.min(1, dt * 6);
    const air = sstep(0, .5, lift), wob = air * spin;
    pos.x += wob * (1.6 * Math.sin(t * 1.7) + .9 * Math.sin(t * 3.1 + 1));
    pos.y += wob * (2.2 * Math.sin(t * 1.3 + .5) + .8 * Math.sin(t * 2.7)) + (1 - air) * spin * .18 * Math.sin(t * 95);
    pos.z += wob * (1.4 * Math.sin(t * 1.1 + 2) + .7 * Math.sin(t * 2.3));
    rig.position.copy(pos);
    // Blickrichtung: am Boden wie abgestellt, in der Runde entlang der Bahn
    const turn = sstep(.1, .24, u) * (1 - sstep(.78, .9, u));
    let dy = (-a) - REST_YAW; dy = dy - Math.PI * 2 * Math.round(dy / (Math.PI * 2));
    if (s > .5) dy = (-a + Math.PI * 2) - REST_YAW;
    const yaw = REST_YAW + dy * turn + wob * .03 * Math.sin(t * .9);
    const fwd = clamp(vel * .5, -.3, .5) * turn + .1 * turn + wob * .02 * Math.sin(t * 2.1 + 1);
    const bank = -.22 * turn * Math.sin(Math.PI * s) + wob * .025 * Math.sin(t * 1.9);
    eu.set(fwd, yaw, bank); rig.quaternion.setFromEuler(eu);
    const ph = (t % 2.6) / 2.6, led = !((ph > .0 && ph < .09) || (ph > .18 && ph < .27));
    DS._ledG.visible = DS._haloG.visible = led;
    return { moving: spin > 0 || on > 0, led };
  }

  /* ---------- Bildaufbau ---------- */
  const stage = canvas.parentElement, steps = [].slice.call(sec.querySelectorAll('.ab-steps li')), bars = steps.map(li => li.querySelector('.ab-bar b'));
  let W = 0, H = 0, ready = false, visible = false, raf = 0, dirty = true, shown = false;
  // Vorwärmen: Das erste Bild ist das teure (alle Materialien werden für den Grafikchip übersetzt, Schattenkarte und Texturen angelegt).
  // Entstand es erst, wenn der Abschnitt schon heranscrollt, hielt es die Seite genau dann an; ein Telefon scrollt dabei weiter
  // und zeigt für einen Moment eine leere Fläche. Darum entsteht es früh, solange der Abschnitt noch weit unten liegt:
  // 0 = noch nicht, 1 = Materialien werden übersetzt (im Hintergrund, wo der Browser das kann), 2 = erstes Bild steht an, 3 = fertig.
  let warm = 0, warmArmed = false, warmT = 0, near = false, lost = 0;
  const stat = { t0: 0, compile: 0, first: 0 };
  let target = 0, P = 0, lastLed = true, activeStep = -1;
  const frame = sec.querySelector('.ab-frame');
  function layout() {
    const r = canvas.getBoundingClientRect(), f = (frame || canvas).getBoundingClientRect(); if (!r.width || !r.height || !f.width || !f.height) return;
    W = r.width; H = r.height; aspect = f.width / f.height;
    const q = TIERS[tier]; let pr = Math.min(window.devicePixelRatio || 1, q.dpr);
    if (W * H * pr * pr > q.px) pr = Math.sqrt(q.px / (W * H));
    renderer.setPixelRatio(pr); renderer.setSize(W, H, false);
    // Die Szene ist auf den Rahmen (.ab-frame) eingerichtet; die Leinwand füllt die ganze Bühne, damit Boden und Licht nirgends abgeschnitten enden.
    camera.aspect = aspect; camera.setViewOffset(f.width, f.height, r.left - f.left, r.top - f.top, W, H);
    // Hoher Rahmen (Telefone): Drohne rückt hinter das Gerät, die Runde wird enger, und die Kamera steht so weit weg,
    // dass die Szene die Breite des Rahmens füllt. Breiter Rahmen (Bildschirme): die Höhe ist das Maß, das Tablet darf näher heran.
    const compact = aspect < 1.05, small = innerWidth <= 860;
    REST.set(compact ? 112 : 116, 0, compact ? -96 : -46); LOOP_R = compact ? 66 : 78; LOOP_C.set(REST.x - LOOP_R, 0, REST.z);
    KA.x = compact ? -46 : -38; KB.x = compact ? -40 : -34; KC.x = compact ? -40 : -82; KD.x = compact ? -42 : -34;
    CA.tx = CC.tx = compact ? (small ? 28 : 37) : 40; CB.tx = compact ? (small ? 30 : 36) : 38; CB.ty = !compact && !small ? 54 : 34; CI.tx = compact ? 2 : -10; CI.d = compact ? (small ? 640 : 690) : (!small && aspect > 1.6 ? 560 : 800);
    fit = compact ? Math.max(.9, (small ? 1.14 : 1.05) / aspect) : Math.max(small ? 1 : Math.max(ZOOM, f.height / 800), 1.12 / aspect);
    dirty = true; kick();
  }
  function progress() {
    const r = sec.getBoundingClientRect(), span = r.height - innerHeight;
    return span > 0 ? clamp(-r.top / span) : 0;
  }
  function setSteps(p) {
    const k = p < T.step2 ? 0 : p < T.step3 ? 1 : 2;
    if (k !== activeStep) { activeStep = k; steps.forEach((li, i) => { li.classList.toggle('is-on', i === k); li.classList.toggle('is-done', i < k); }); }
    const e = [0, T.step2, T.step3, 1];
    bars.forEach((b, i) => { if (b) b.style.transform = 'scaleX(' + ramp(e[i], e[i + 1], p).toFixed(4) + ')'; });
  }
  function tick(now) {
    raf = 0; if (!ready || warm < 2 || !(visible || warm === 2)) { lastT = 0; return; }
    if (lastT) govern(now - lastT);
    const dt = Math.min(.05, lastT ? (now - lastT) / 1000 : .016); lastT = now;
    const d = target - P; P = Math.abs(d) < .0004 ? target : P + d * Math.min(1, dt * 9);
    setSteps(P);
    placePhone(P); placeCamera(P);
    const redrawn = drawScreen(P);
    const F = fly(P, dt, now / 1000);
    const moving = P !== target || F.moving;
    if (moving || dirty || redrawn || F.led !== lastLed) {
      dirty = false; lastLed = F.led;
      if (warm === 2) { const t0 = performance.now(); renderer.render(scene, camera); stat.first = performance.now() - t0; }
      else renderer.render(scene, camera);
      if (!shown) { shown = true; sec.classList.add('ab-drawn'); }
    }
    if (warm === 2) { warm = 3; if (!visible) { lastT = 0; return; } }      // vorgewärmt; weiter geht es, wenn der Abschnitt in die Nähe kommt
    if (moving) { if (!raf) raf = requestAnimationFrame(tick); }      // der Wächter kann über layout() schon ein Bild angefordert haben
    else { lastT = 0; clearTimeout(slowT); slowT = setTimeout(kick, 140); }
  }
  let slowT = 0;
  function kick() { if (!raf && !document.hidden) raf = requestAnimationFrame(tick); }
  function warmUp() {
    if (warm || !ready) return; warm = 1; clearTimeout(warmT); stat.t0 = performance.now();
    const go = () => { if (warm !== 1) return; stat.compile = performance.now() - stat.t0; warm = 2; dirty = true; kick(); };
    try { renderer.compileAsync(scene, camera).then(go, go); } catch (e) { go(); }
    setTimeout(go, 4000);
  }
  // Der Zeitpunkt: sobald die Eröffnungsbühne offen ist und die Seite einen Moment ruht (nicht mitten in einer Scrollbewegung).
  // Spätestens aber, wenn der Abschnitt auf drei Bildschirmhöhen herangekommen ist.
  function warmSoon() { if (warm) return; clearTimeout(warmT); warmT = setTimeout(warmUp, 300); }
  function armWarm() { if (warmArmed) return; warmArmed = true; warmSoon(); }

  /* ---------- Scrollen und sauberes Einrasten am Ende ---------- */
  let lastY = pageYOffset, dir = 0, idleT = 0, touching = false, snapRaf = 0;
  function cancelSnap() { if (snapRaf) { cancelAnimationFrame(snapRaf); snapRaf = 0; } }
  function snap() {
    if (touching || snapRaf || dir <= 0) return;
    const p = progress(); if (p < .85 || p >= .999) return;
    const r = sec.getBoundingClientRect(), end = pageYOffset + r.top + r.height - innerHeight, from = pageYOffset, dist = end - from;
    if (dist < 2) return;
    const dur = clamp(300 + dist * .9, 300, 800), t0 = performance.now();
    const step = now => {
      const k = clamp((now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      scrollTo({ top: from + dist * e, behavior: 'instant' }); lastY = pageYOffset;
      snapRaf = k < 1 ? requestAnimationFrame(step) : 0;
    };
    snapRaf = requestAnimationFrame(step);
  }
  function onScroll() {
    const y = pageYOffset; if (!snapRaf) { if (y !== lastY) dir = y > lastY ? 1 : -1; }
    lastY = y; target = progress(); kick();
    if (warmArmed && !warm) warmSoon();
    if (!snapRaf) { clearTimeout(idleT); idleT = setTimeout(snap, 160); }
  }
  addEventListener('scroll', onScroll, { passive: true });
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(ev => addEventListener(ev, () => { cancelSnap(); clearTimeout(idleT); if (ev === 'touchstart') touching = true; }, { passive: true }));
  ['touchend', 'touchcancel'].forEach(ev => addEventListener(ev, () => { touching = false; clearTimeout(idleT); idleT = setTimeout(snap, 160); }, { passive: true }));
  addEventListener('resize', layout);
  document.addEventListener('visibilitychange', kick);
  // Gezeichnet wird ab einer Bildschirmhöhe Abstand (vorher 25 %), damit das Bild sicher steht, bevor der Abschnitt zu sehen ist
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(e => { visible = e[e.length - 1].isIntersecting; if (visible) { dirty = true; warmUp(); } kick(); }, { rootMargin: '100% 0px' }).observe(sec);
    new IntersectionObserver((e, io) => { if (e[e.length - 1].isIntersecting) { io.disconnect(); near = true; warmUp(); } }, { rootMargin: '300% 0px' }).observe(sec);
  } else visible = true;
  // Verliert der Browser den Grafikkontext (auf Telefonen etwa bei knappem Speicher) und stellt ihn wieder her, ist alles auf dem Grafikchip weg:
  // three.js legt Netze, Texturen und Schattenkarte von selbst neu an, die Umgebung (Spiegelungen) und das Bild müssen neu entstehen.
  canvas.addEventListener('webglcontextrestored', () => { lost++; try { makeEnv(); applyTier(); } catch (e) {} scrKey = ''; scrTex.needsUpdate = true; dirty = true; kick(); });

  sec.classList.add('ab-on');
  const start = () => {
    layout(); target = P = progress(); ready = true; dirty = true;
    if (visible || near) warmUp();
    else if (window.fpvStageReady || document.readyState === 'complete' || !document.getElementById('gxLoad')) armWarm();
    else { addEventListener('fpv:stage-ready', armWarm); addEventListener('load', armWarm); setTimeout(armWarm, 4000); }
    kick();
  };
  const fontsIn = () => { scrKey = ''; kick(); };
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('500 40px Archivo'), document.fonts.load('800 40px Archivo')]).then(fontsIn, fontsIn);
  requestAnimationFrame(start);
  window.abStage = { T, set: v => { target = P = v; dirty = true; kick(); }, get p() { return P; }, get tier() { return tier; }, get gpu() { return gpuName; }, get ms() { return gov.last; }, get calls() { return renderer.info.render.calls; }, get warm() { return warm; }, get stat() { return stat; }, get lost() { return lost; } };
  // ?abinfo in der Adresse blendet eine Zeile ein: Grafikchip, Stufe, Leinwandgröße, Bildabstand. Zum Nachfragen, wenn es irgendwo ruckelt.
  if (/[?&]abinfo\b/.test(location.search)) {
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99;max-width:calc(100vw - 16px);padding:6px 9px;border-radius:6px;background:rgba(0,0,0,.78);color:#fff;font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;pointer-events:none';
    document.body.appendChild(el);
    setInterval(() => { el.textContent = gpuName + ' | Stufe ' + tier + (gov.on ? '' : ' fest') + ' | ' + canvas.width + 'x' + canvas.height + ' (Fenster ' + innerWidth + 'x' + innerHeight + ' @' + (devicePixelRatio || 1) + ') | ' + (gov.last ? gov.last.toFixed(1) + ' ms' : 'noch keine Messung') + ' | vorgewärmt ' + (warm < 3 ? 'nein (' + warm + ')' : Math.round(stat.compile) + ' + ' + Math.round(stat.first) + ' ms nach ' + Math.round(stat.t0 / 1000) + ' s') + (lost ? ' | Kontext neu ' + lost : ''); }, 500);
  }
})();
