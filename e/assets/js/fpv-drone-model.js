// Drohnenmodell (Flywoo Flytimes 85) als Baustein für den Abschnitt Ablauf (fpv-ablauf.js).
// Es ist dasselbe Modell wie in fpv-drone3d.js (Abschnitt "Texturen" bis "Status-LEDs"): Wer dort etwas am Modell ändert, ändert es auch hier.
export function buildDrone(THREE, renderer) {
  const S = {}; const D2R = Math.PI / 180;
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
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
  return { drone, S, M, props, blades, radialTex };
}
