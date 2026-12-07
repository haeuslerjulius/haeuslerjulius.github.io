// Einstieg der FPV-Seite: Man scrollt durch die Videobrille in den Film.
// Die Bühne (.gx-stage) klebt unter der Kopfleiste, während man durch den hohen Abschnitt (.gx) scrollt. Ein einziges Brillenbild
// wird dabei auf das rechte Sichtfenster zu vergrößert, der Film wächst aus dem Sichtfenster auf die ganze Bühne.
// Die 3D-Drohne zeichnet fpv-drone3d.js; beide teilen sich window.gxDrone.
// Der Film am Ende ist eine Videodatei auf dieser Seite (<video id="gxVid">, goggles.film_file in _data/fpv.yml) und wird hier gesteuert.
// Ist keine Datei eingetragen, steht dort der Vimeo-Player, den site.js steuert (fpvFilmGate).
(function(){
  var sec=document.getElementById('gx'), stage=document.getElementById('gxStage');
  // Die Klasse gx-on setzt fpv.html gleich beim Aufbau, außer jemand wünscht weniger Bewegung. Ohne sie bleibt der ruhige Aufbau stehen.
  if(!sec||!sec.classList.contains('gx-on')){
    // Ruhiger Aufbau: der Film als gewöhnliches Video mit Bedienleiste; sein Vorschaubild ist das Standbild (erst hier gesetzt, damit es sonst niemand lädt).
    var sv=sec&&sec.querySelector('video.gx-still-film[data-poster]'); if(sv) sv.poster=sv.getAttribute('data-poster');
    return;
  }
  var gog=document.getElementById('gxGoggles'), film=document.getElementById('gxFilm'), filmL=document.getElementById('gxFilmL'),
      glass=document.getElementById('gxGlass'), glassL=document.getElementById('gxGlassL'), glow=document.getElementById('gxGlow'), glowL=document.getElementById('gxGlowL'),
      G=(window.gxDrone=window.gxDrone||{}), dcv=document.getElementById('gxDrone3d'), text=document.getElementById('gxText'), head=document.getElementById('gxHead'), hint=document.getElementById('gxHint'),
      cap=document.getElementById('gxCap'),
      vid=document.getElementById('gxVideo'), vf=vid&&vid.querySelector('video,iframe'), nat=!!vf&&vf.tagName==='VIDEO', bar=document.querySelector('.bar');
  // Messpunkte im Brillenbild (Pixel im 2120er Bild)
  var IMG_W=2120, GX0=462, GX1=1658, GY0=264, GY1=902;          // Umriss der Brille mit Antennen
  var LR={x:1230.2,y:686.8}, LL={x:891.0,y:686.8}, LENS_R=74;      // Mitte des rechten / linken Sichtfensters, halbe Höhe
  // Umriss des Sichtfensters, im Brillenbild nachgezeichnet und exakt achsensymmetrisch gemittelt (Punkte relativ zur Fenstermitte, Bildpixel)
  var LP=[[-0.0,-74.3],[6.6,-74.3],[13.2,-74.3],[19.7,-74.3],[26.3,-74.3],[32.9,-74.3],[39.5,-74.3],[46.0,-74.4],[52.6,-74.3],[59.2,-73.8],[65.6,-72.7],[71.9,-70.8],[77.9,-68.0],[83.3,-64.3],[88.2,-60.0],[92.6,-55.0],[96.4,-49.7],[99.8,-44.0],[102.7,-38.1],[105.2,-32.1],[107.4,-25.9],[109.2,-19.5],[110.5,-13.1],[111.3,-6.6],[111.6,0.0],[111.3,6.6],[110.5,13.1],[109.2,19.5],[107.4,25.9],[105.2,32.1],[102.7,38.1],[99.8,44.0],[96.4,49.7],[92.6,55.0],[88.2,60.0],[83.3,64.3],[77.9,68.0],[71.9,70.8],[65.6,72.7],[59.2,73.8],[52.6,74.3],[46.0,74.4],[39.5,74.3],[32.9,74.3],[26.3,74.3],[19.7,74.3],[13.2,74.3],[6.6,74.3],[-0.0,74.3],[-6.6,74.3],[-13.2,74.3],[-19.7,74.3],[-26.3,74.3],[-32.9,74.3],[-39.5,74.3],[-46.0,74.4],[-52.6,74.3],[-59.2,73.8],[-65.6,72.7],[-71.9,70.8],[-77.9,68.0],[-83.3,64.3],[-88.2,60.0],[-92.6,55.0],[-96.4,49.7],[-99.8,44.0],[-102.7,38.1],[-105.2,32.1],[-107.4,25.9],[-109.2,19.5],[-110.5,13.1],[-111.3,6.6],[-111.6,0.0],[-111.3,-6.6],[-110.5,-13.1],[-109.2,-19.5],[-107.4,-25.9],[-105.2,-32.1],[-102.7,-38.1],[-99.8,-44.0],[-96.4,-49.7],[-92.6,-55.0],[-88.2,-60.0],[-83.3,-64.3],[-77.9,-68.0],[-71.9,-70.8],[-65.6,-72.7],[-59.2,-73.8],[-52.6,-74.3],[-46.0,-74.4],[-39.5,-74.3],[-32.9,-74.3],[-26.3,-74.3],[-19.7,-74.3],[-13.2,-74.3],[-6.6,-74.3]];
  var LPL=LP.map(function(q){return [-q[0],q[1]]});
  [[glass,LP],[glassL,LPL]].forEach(function(gp,n){
    var LD='M'+gp[1].map(function(q){return (q[0]*.985).toFixed(1)+' '+(q[1]*.985).toFixed(1)}).join('L')+'Z';
    gp[0].innerHTML='<defs><radialGradient id="gxV'+n+'" cx="50%" cy="50%" r="50%"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".9" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>'+
      '<radialGradient id="gxH'+n+'" cx="34%" cy="22%" r="42%"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'+
      '<path d="'+LD+'" fill="url(#gxV'+n+')"/><path d="'+LD+'" fill="url(#gxH'+n+')"/>'+
      '<g fill="none" stroke-linejoin="round" opacity=".85"><path d="'+LD+'" stroke="rgba(160,210,255,.16)" stroke-width="13"/><path d="'+LD+'" stroke="rgba(160,210,255,.34)" stroke-width="6"/><path d="'+LD+'" stroke="rgba(225,242,255,.88)" stroke-width="1.7"/></g>';
  });
  var pR=-1,snapFrom=.85,vw,vh,stickTop=0,rCover,rFill,base,Wf,Hf,cf,start,r0,zMax,z1,portrait,ticking=false;
  function clamp(v){return v<0?0:v>1?1:v}
  // Zum Prüfen: ?gxp=0.99 in der Adresse stellt den Einstieg fest auf diese Stelle (0 = Anfang, 1 = Ende), ohne zu scrollen.
  var forced=(function(m){return m?Math.min(1,Math.max(0,parseFloat(m[1]))):-1})(/[?&]gxp=([0-9.]+)/.exec(location.search));
  // Zum Prüfen: ?gxhold lässt den Film auf seinem Startbild stehen.
  var hold=/[?&]gxhold/.test(location.search);
  function smooth(t){return t*t*(3-2*t)}
  function lerp(a,b,t){return a+(b-a)*t}
  function measure(){
    if(bar) sec.style.setProperty('--bar-h',bar.offsetHeight+'px');   // die Bühne klebt direkt unter der Kopfleiste
    vw=stage.clientWidth; vh=stage.clientHeight;
    stickTop=parseFloat(getComputedStyle(stage).top)||0;
    portrait=vw/vh<1.2; sec.classList.toggle('is-portrait',portrait);
    var headroom=text.offsetHeight+10;
    var availH=Math.max(160,vh-headroom-hint.offsetHeight-(portrait?40:50));
    base=Math.min(vw*(portrait?.9:.6)/(GX1-GX0), availH/(GY1-GY0));
    // Brille mittig unter der Überschrift
    var gcx=vw/2, gcy=headroom+availH*(portrait?.46:.5);
    start={x:gcx+(LR.x-(GX0+GX1)/2)*base, y:gcy+(LR.y-(GY0+GY1)/2)*base};
    // Drohne: rechts hinter der Brille auf dem Boden, im Hochformat schwebend über der Brille
    var gw=(GX1-GX0)*base, gh=(GY1-GY0)*base, side=(vw-gw)/2, dw, dcx, dbot, hover=side<gw*.2;
    if(hover){dw=gw*.32;dcx=gcx+gw*.12;dbot=gcy-gh/2+gh*.17;}
    else{dw=Math.min(side*.86,gw*.3);dcx=gcx+gw/2+side*.5;dbot=gcy+gh/2-gh*.05;}
    G.L={vw:vw,vh:vh,dcx:dcx,dcy:hover?dbot-dw*.3:dbot-dw*.1,dw:dw,hover:hover,ly:gcy-gh*.4,mx:gcx-gw*(hover?.1:.08),my:gcy-gh*(hover?.7:.68),ex:-dw*.9,ey:vh*.03,gx0:start.x-LR.x*base,gy0:start.y-LR.y*base,gs:base}; if(G.layout) G.layout();
    Wf=Math.max(vw,vh*16/9);Hf=Wf*9/16;cf={x:vw/2,y:vh/2};
    [film,filmL,vf].forEach(function(f){if(!f) return;f.style.width=Wf+'px';f.style.height=Hf+'px';f.style.left=(cf.x-Wf/2)+'px';f.style.top=(cf.y-Hf/2)+'px';});
    r0=LENS_R*base;
    rCover=Math.hypot(vw,vh)/2;
    // rFill: halbe Fensterhöhe, ab der das Sichtfenster (Umriss LP, mittig) die ganze Bühne bedeckt, also nur noch Film zu sehen ist.
    // Dazu der Schnittpunkt des Strahls zur Bühnenecke mit dem Umriss.
    var ex=vw/2, ey=vh/2, tHit=0;
    for(var n=0;n<LP.length;n++){
      var a=LP[n], b=LP[(n+1)%LP.length], dx=b[0]-a[0], dy=b[1]-a[1], den=ex*dy-ey*dx;
      if(Math.abs(den)<1e-9) continue;
      var t=(a[0]*dy-a[1]*dx)/den, w=(a[0]*ey-a[1]*ex)/den;
      if(t>0&&w>=0&&w<=1) tHit=Math.max(tHit,t);
    }
    rFill=tHit?LENS_R/tHit:rCover;
    zMax=rCover*1.09/r0; pR=-1;
    // Einrastpunkt: sobald das Sichtfenster in der Höhe rund 80 % der kürzeren Bildschirmseite füllt
    var rSnap=.40*Math.min(vw,vh), lo=0, hi=1;
    for(var i=0;i<24;i++){var mid=(lo+hi)/2; if(rAt(mid)<rSnap) lo=mid; else hi=mid;}
    snapFrom=hi;
    z1=Math.min(vw,vh)/2/r0;
    render();
    sec.classList.add('gx-ready');
  }
  function zoomAt(p){var t=clamp((p-.14)/(.9-.14)), e=t*t*t*(t*(6*t-15)+10);return Math.exp(Math.log(zMax)*e);}
  function rAt(p){return r0*zoomAt(p);}
  function place(el,gl,gw,cx,cy,r,on,glassO,frac,LQ){
    var s=Math.min(1,2*r*1.3/Hf);                    // Film etwas größer als das Fenster, damit jeder Ausschnitt es füllt
    var dx=(.5-frac)*Wf*s;                          // Bildausschnitt im Sichtfenster
    el.style.transform='translate3d('+(cx-cf.x+dx)+'px,'+(cy-cf.y)+'px,0) scale('+s+')';
    if(r*.97>=rCover) el.style.clipPath='none';
    else{
      var q=r/LENS_R/s, ox=frac*Wf, oy=Hf/2, a=[];
      for(var i=0;i<LQ.length;i++) a.push((ox+LQ[i][0]*q).toFixed(1)+'px '+(oy+LQ[i][1]*q).toFixed(1)+'px');
      el.style.clipPath='polygon('+a.join(',')+')';
    }
    el.style.opacity=on;
    gl.style.transform='translate3d('+cx+'px,'+cy+'px,0) scale('+(r/LENS_R)+')';
    gl.style.opacity=on*glassO;
    gw.style.transform='translate3d('+cx+'px,'+cy+'px,0) scale('+(r*2.3/100)+')';
    gw.style.opacity=on*glassO*glassO;
  }
  function render(){
    ticking=false;
    var rect=sec.getBoundingClientRect();
    var pt=clamp((stickTop-rect.top)/Math.max(1,sec.offsetHeight-vh));
    if(forced>=0) pt=forced;
    // weiches Nachziehen: die Darstellung gleitet der Scrollposition hinterher, statt zu springen
    if(pR<0||Math.abs(pt-pR)<.0005) pR=pt; else {pR+=(pt-pR)*.22;ticking=true;requestAnimationFrame(render);}
    var p=pR;
    var z=zoomAt(p);
    var u=clamp(Math.log(z)/Math.log(z1)), k=smooth(u);
    var cx=lerp(start.x,cf.x,k), cy=lerp(start.y,cf.y,k);
    var sc=base*z;
    gog.style.transform='translate3d('+(cx-LR.x*sc)+'px,'+(cy-LR.y*sc)+'px,0) scale('+sc+')';
    var on=1;
    var r=r0*z;
    gog.style.opacity=r*.97>=rCover?0:1;
    place(film,glass,glow,cx,cy,r,on,1-clamp((u-.3)/.5),lerp(.62,.5,k),LP);
    film.classList.toggle('is-lens',u<.45);
    // Der echte Film liegt deckungsgleich über dem Standbild des rechten Sichtfensters: gleiche Lage, gleiche Größe, gleicher Ausschnitt.
    if(vf){vf.style.transform=film.style.transform;vf.style.clipPath=film.style.clipPath;vf.classList.toggle('is-lens',u<.45);}
    place(filmL,glassL,glowL,cx-(LR.x-LL.x)*sc,cy,r,on*(1-clamp((u-.6)/.3)),1-clamp((u-.3)/.5),.35,LPL);
    G.zt=[z,cx-start.x*z,cy-start.y*z]; G.p=p; G.op=1-clamp((p-.45)/.03); if(G.update) G.update();
    dcv.style.transform='translate3d('+(cx-start.x*z)+'px,'+(cy-start.y*z)+'px,0) scale('+z+')';   // Drohne bleibt beim Zoom in der Szene
    text.style.opacity=1-clamp((p-.1)/.14);
    text.style.transform='translate3d(0,'+(-40*clamp((p-.1)/.14))+'px,0)';
    hint.style.opacity=1-clamp((p-.03)/.1);
    // Endbild: Überschrift, Bildzeile, Verlauf und Tonknopf kommen, während das Sichtfenster die letzten Ränder der Brille aus dem Bild schiebt,
    // und stehen ganz, kurz bevor das Sichtfenster die Bühne ganz ausfüllt (rFill). Den Film bildfüllend ohne Überschrift gibt es an keiner Scrollstelle.
    var hd=smooth(clamp((r-rFill*.7)/(rFill*.28)));
    cap.style.opacity=hd;
    head.style.opacity=hd;
    head.style.transform='translate3d(0,'+(14*(1-hd))+'px,0)';
    // Der echte Film: Er wartet angehalten auf dem Bild, das auch das Standbild zeigt (data-start, site.js), und ist so schon im rechten
    // Sichtfenster der Brille zu sehen. Sobald das Fenster so hoch ist wie der Bildschirm (das linke ist dann ausgeblendet), läuft er los:
    // das Bild in der Brille beginnt sich einfach zu bewegen, ohne Wechsel auf ein anderes Bild.
    // Vimeo ohne data-start startet verdeckt mit dem ersten Scrollen und blendet ab derselben Stelle über das Standbild. Spielt er nicht, bleibt das Standbild.
    if(vid){
      var live=r>Math.max(Math.min(vw,vh)/2,Hf/2.6)*1.02;
      vid.classList.toggle('is-shown',live);
      var end=hd;                                       // Endbild: Verlauf unter der Bildzeile und Tonknopf
      vid.style.setProperty('--end',end); vid.classList.toggle('is-on',end>.6);
      if(nat){if(p>.012) filmWant(); filmGate(!hold&&live);}
      else if(vf&&window.fpvFilmGate) window.fpvFilmGate(vf,!hold&&(vf.hasAttribute('data-start')?live:p>.012));
    }
  }

  // ---- Der Film als Videodatei -------------------------------------------------------------------------------------------
  // Unter dem Video liegt immer das Standbild (dasselbe Bild wie data-start, Sekunden). Das Video wird erst sichtbar, wenn der Browser
  // wirklich ein Bild von ihm auf den Schirm gebracht hat (filmSeen). Manche Browser tun das schon, während es angehalten auf seinem
  // Startbild wartet: dann steht es bereits im rechten Sichtfenster. Andere (Safari) malen erst, wenn es läuft: bis dahin bleibt das
  // Standbild stehen, nie eine schwarze Fläche.
  // Öffnet render() das Tor (filmGate), läuft der Film von seinem Startbild los. Zurück bei der Brille wartet er wieder dort.
  // Es gibt nur einen Soll-Zustand (läuft / wartet); filmSync() gleicht das Video bei jedem Ereignis daran an. So kann keine
  // Reihenfolge von Laden, Scrollen und Tab-Wechsel den Film hängen lassen.
  // Verweigert der Browser den Start ohne Antippen (z. B. Stromsparmodus), erscheint ein Knopf "Film abspielen"; jede frühere echte
  // Eingabe auf der Seite schaltet den Film schon vorher frei (filmPrime).
  // Kommt die große Datei nicht schnell genug, übernimmt die kleine (filmSmall).
  // Sparsam geladen: Solange niemand scrollt, holt der Browser nur die Eckdaten und das Startbild der Datei (preload "metadata").
  // Erst mit dem ersten Scrollen in den Einstieg (filmWant) lädt er den Film voraus. Wer die Seite gleich wieder verlässt, lädt so keinen Film.
  var T=nat?parseFloat(vf.getAttribute('data-start'))||0:0, gateOpen=false, onStage=true, trying=false, needTap=false, seen=false, primed=false, want=false,
      playT0=-1, slowT=0, playBtn=vid&&vid.querySelector('.gx-play'), sndBtn=vid&&vid.querySelector('.sound-on');
  function filmSrc(src){
    vf._src=src; seen=false; trying=false; playT0=-1; vf.classList.remove('is-ready','is-playing');
    vf.preload=want?'auto':'metadata';
    vf.src=src+(T>0?'#t='+T:'');   // #t= lässt den Browser gleich das Startbild holen
    vf.load();
    filmWatch();
  }
  function filmLoad(){
    if(!nat||vf._src) return;
    var small=vf.getAttribute('data-src-small');
    // Die kleinere Datei für Handys und für langsame oder sparsame Verbindungen
    var c=navigator.connection, slow=!!c&&(c.saveData||c.downlink<5||/2g|3g/.test(c.effectiveType||''));
    filmSrc((small&&(slow||(window.matchMedia&&matchMedia('(max-width: 820px)').matches)))?small:vf.getAttribute('data-src'));
  }
  // Ab hier wird der Film gebraucht: vorausladen. Ist die große Datei 3 s später noch nicht spielbereit, ist die Leitung zu langsam für sie.
  function filmWant(){
    if(want) return; want=true;
    if(!vf._src) filmLoad(); else vf.preload='auto';
    setTimeout(function(){if(vf.readyState<3&&vf.paused) filmSmall();},3000);
  }
  function filmSmall(){
    var small=vf.getAttribute('data-src-small');
    if(!small||!vf._src||vf._src===small) return;
    filmSrc(small); filmSync();
  }
  // Sichtbar wird das Video erst mit einem wirklich gezeigten Bild ab dem Startbild (nicht mit dem allerersten Bild der Datei).
  function filmSeen(){if(!seen){seen=true;vf.classList.add('is-ready');}}
  function filmWatch(){
    if(!vf.requestVideoFrameCallback) return;
    var src=vf._src;
    vf.requestVideoFrameCallback(function(now,m){
      if(vf._src!==src||seen) return;
      if(m&&m.mediaTime>=T-.08) filmSeen(); else filmWatch();
    });
  }
  function filmSync(){
    if(!nat||!vf._src) return;
    if(gateOpen&&onStage&&!document.hidden){
      if(vf.paused&&!trying&&!needTap) filmPlay();
    }else{
      if(!vf.paused) vf.pause();
      if(!gateOpen&&vf.readyState>=1&&!vf.seeking&&Math.abs(vf.currentTime-T)>.04) vf.currentTime=T;
    }
  }
  function filmPlay(){
    trying=true; vf.muted=vf.muted||!vf._sound;   // ohne Ton, solange niemand den Ton eingeschaltet hat: nur so darf ein Film von selbst starten
    var src=vf._src, pr; try{pr=vf.play();}catch(e){pr=null;}
    if(!pr||!pr.then){trying=false;return;}
    pr.then(function(){if(vf._src!==src) return; trying=false;filmSync();},function(e){
      if(vf._src!==src) return;
      trying=false;
      if(e&&e.name==='NotAllowedError'){needTap=true;vid.classList.add('needs-tap');if(playBtn) playBtn.hidden=false;}
      else if(e&&e.name==='AbortError') filmSync();   // von einem Anhalten unterbrochen: Soll-Zustand neu prüfen
    });
  }
  // Läuft der Film 3 s nach dem Öffnen des Tors noch nicht (oder bleibt er hängen), übernimmt die kleine Datei.
  function filmSlow(){
    clearTimeout(slowT);
    if(gateOpen) slowT=setTimeout(function(){if(gateOpen&&onStage&&!document.hidden&&!needTap&&(vf.paused||vf.readyState<3)) filmSmall();},3000);
  }
  function filmGate(open){
    if(open) filmWant();
    if(open===gateOpen) return;
    gateOpen=open; vf.classList.toggle('is-open',open); filmSync(); filmSlow();
  }
  function filmTap(){
    if(!needTap) return;
    needTap=false; vid.classList.remove('needs-tap'); if(playBtn) playBtn.hidden=true;
    filmSync();
  }
  // Die erste echte Eingabe irgendwo auf der Seite (Klick, Taste, Antippen) schaltet den Film für später frei: Er läuft kurz an,
  // filmSync() hält ihn sofort wieder auf seinem Startbild an. Danach darf er auch in sparsamen Browsern von selbst starten.
  function filmPrime(){
    if(primed) return; primed=true;
    removeEventListener('pointerup',filmPrime,true); removeEventListener('keydown',filmPrime,true);
    if(needTap||gateOpen||!vf.paused) return;
    filmWant();
    var src=vf._src, pr; try{pr=vf.play();}catch(e){pr=null;}
    if(pr&&pr.then) pr.then(function(){if(vf._src===src) filmSync();},function(){});
  }
  if(nat){
    ['loadedmetadata','loadeddata','canplay','seeked','pause'].forEach(function(n){vf.addEventListener(n,filmSync);});
    vf.addEventListener('pause',function(){vf.classList.remove('is-playing');playT0=-1;});
    vf.addEventListener('playing',function(){vf.classList.add('is-playing');playT0=vf.currentTime;clearTimeout(slowT);});
    // Ohne requestVideoFrameCallback: sichtbar, sobald die Zeit beim Laufen wirklich vorangeht
    vf.addEventListener('timeupdate',function(){if(!seen&&!vf.paused&&playT0>=0&&vf.currentTime>playT0+.1) filmSeen();});
    vf.addEventListener('waiting',filmSlow);
    vf.addEventListener('error',function(){   // große Datei fehlt oder bricht ab: die kleine versuchen; sonst bleibt das Standbild
      var small=vf.getAttribute('data-src-small');
      if(small&&vf._src&&vf._src!==small) filmSmall(); else{seen=false;vf.classList.remove('is-ready','is-playing');}
    });
    document.addEventListener('visibilitychange',filmSync);
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){onStage=es[es.length-1].isIntersecting;filmSync();}).observe(stage);
    if(playBtn) playBtn.addEventListener('click',filmTap);
    addEventListener('pointerup',filmTap); addEventListener('keydown',filmTap);   // jede echte Eingabe erlaubt dem Browser den Start
    addEventListener('pointerup',filmPrime,true); addEventListener('keydown',filmPrime,true);
    if(sndBtn) sndBtn.addEventListener('click',function(){
      // Nur ein Film mit Ton: die Vimeo-Filme weiter unten anhalten
      document.querySelectorAll('iframe[src*="player.vimeo.com"]').forEach(function(o){if(o._vp) o._vp.pause().catch(function(){});});
      vf._sound=true; vf.muted=false; vf.volume=1; needTap=false; vid.classList.remove('needs-tap'); if(playBtn) playBtn.hidden=true;
      sndBtn.remove(); filmSync();
    });
    // Laden erst, wenn das erste Bild steht: eine halbe Sekunde nachdem der Ladebildschirm die Bühne geöffnet hat (sein Schleier ist dann weg)
    // und ein Bild gezeichnet ist. Früher nur, wenn jemand schon scrollt; spätestens nach 9 s.
    var filmSoon=function(){setTimeout(function(){requestAnimationFrame(function(){requestAnimationFrame(filmLoad);});},500);};
    if(window.fpvStageReady) filmSoon(); else addEventListener('fpv:stage-ready',filmSoon,{once:true});
    addEventListener('scroll',filmLoad,{passive:true,once:true});
    setTimeout(filmLoad,9000);
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(render);}snapWatch();}
  addEventListener('scroll',onScroll,{passive:true});
  // Einrasten an zwei Stellen, immer nur in Scrollrichtung nach unten und nur, wenn man loslässt:
  // 1. im Steigflug der Drohne bis zum Schwebepunkt (HOVER), 2. ab dem Einrastpunkt (snapFrom) bis zum Endbild.
  // Dazwischen folgt alles frei dem Scrollen. Kein Zurückschnappen.
  var lastY=window.pageYOffset, dir=1, idleT=0, anim=0, touching=false;
  var HOVER=.135;   // Ende des Steigflugs in drone3d.js (up1)
  function bounds(){var a=sec.getBoundingClientRect().top+window.pageYOffset-stickTop;return [a,a+sec.offsetHeight-vh];}
  function snapWatch(){
    if(anim) return;
    var y=window.pageYOffset; if(y!==lastY){dir=y>lastY?1:-1;lastY=y;}
    clearTimeout(idleT); idleT=setTimeout(snapGo,150);
  }
  function snapGo(){
    if(anim||forced>=0) return;
    if(touching){idleT=setTimeout(snapGo,150);return;}
    var b=bounds(), y=window.pageYOffset, range=b[1]-b[0], prog=(y-b[0])/range;
    if(dir<0||y>=b[1]-2) return;
    // zweiter, weicher Haltepunkt: Drohne ist ganz abgehoben und schwebt, bevor sie abdreht (nur wo sie vom Boden startet)
    var target;
    if(prog>=snapFrom) target=b[1];
    else if(G.L&&!G.L.hover&&prog>.012&&prog<HOVER-.008) target=b[0]+range*(HOVER-.003);
    else return;
    var from=y, dist=target-y, dur=Math.min(1200,Math.max(350,350+2600*dist/range)), t0=performance.now();
    function step(now){
      if(!anim) return;
      var t=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-t,3);      // läuft aus, bremst sanft ab
      window.scrollTo({top:from+dist*e,behavior:'instant'});   // die Seite scrollt sonst weich (site.css), das würde gegen die eigene Bewegung arbeiten
      if(t<1) anim=requestAnimationFrame(step); else {anim=0;lastY=window.pageYOffset;}
    }
    anim=requestAnimationFrame(step);
  }
  function snapStop(){if(anim){cancelAnimationFrame(anim);anim=0;lastY=window.pageYOffset;}clearTimeout(idleT);}
  addEventListener('wheel',snapStop,{passive:true});
  addEventListener('touchstart',function(){touching=true;snapStop();},{passive:true});
  addEventListener('touchend',function(){touching=false;snapWatch();},{passive:true});
  addEventListener('touchcancel',function(){touching=false;},{passive:true});
  addEventListener('keydown',snapStop);
  addEventListener('mousedown',snapStop);
  addEventListener('resize',measure);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(measure);
  measure();
})();
