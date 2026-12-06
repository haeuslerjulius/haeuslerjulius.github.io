/* The lobby: game code and the texts shown inside each building.
   The texts are written by hand in STATIONS below (they are not read from _data/). */
/* ------------------------------------------------------------------ content */
const SITE = ""; // links below are paths on this site
const STATIONS = [
 { id:"about", name:"About me", sign:"ABOUT", color:"#45e3ff", angle:0,
   kick:"Me · Stephanskirchen, Bavaria", lead:"student, entrepreneur, technical engineer and sport person",
   blocks:[
    {h:"About", p:["I'm Julius, 18, in Q12 at a Gymnasium in Rosenheim (Abitur 2028), and I live in Stephanskirchen. Most of my free time goes into building things: FPV drones since I was 15, small ESP32 gadgets with touchscreens, and parts from my 3D printer. Some of them work, a lot of them teach me something first.",
      "I try to create more than I consume. Two years ago I started tracking it, and the more I build, the better my days feel."]},
    {h:"Into", tags:["FPV flying","3D printing","ESP32 electronics","Photography / Videography","Road cycling","Gym"]},
    {h:"Next", list:["Abitur in 2028, then a year of working and travelling before committing to uni","Growing my FPV flythrough service for real estate agents and hotels","Earning my first €10,000 on my own before I turn 20"]},
    {h:"Right now", rows:[["5 Dec 2026","FPV flythrough site now on its own domain, häuslair.de"],["2 Dec 2026","First long-range flights with the Rekon Y6, 22 min on Li-ion"],["7 Nov 2026","First client booked for a flythrough"],["6 Nov 2026","Registered my FPV business"],["4 Nov 2026","First flythrough film online"]]}
   ]},
 { id:"fpv", name:"FPV business", sign:"HÄUSLAIR FPV", color:"#F2C230", angle:51.43,
   kick:"Drone services · since Nov 2026", lead:"One-take indoor FPV films for real estate and local businesses around Rosenheim.",
   blocks:[
    {h:"What I offer", rows:[["Indoor","FPV flythroughs","One continuous flight through a building. 16:9 for the website, 9:16 cut for social."],["Events","Event content","Tournament and event footage from the ground and the air."]]},
    {h:"For", tags:["Real estate agents","Hotels","Fitness studios","Car dealerships"]},
    {h:"Facts", rows:[["Business","Registered business, since Nov 2026"],["Licence","EU A1/A3"],["Based in","Rosenheim area"]]},
    {h:"Work so far", rows:[["2026","New-build house flythrough","One continuous indoor flight through a house under construction, 16:9 film plus 9:16 cut"],["2026","SOCCACUP Regensburg","Content production, national youth tournament"],["2026","SOCCACUP Rovinj","Content production, international youth tournament"]]},
    {h:"How I got into it", p:["Speed has always fascinated me. The pure focus and risk management brings calm to my mind. Around the age of five I came into contact with drones. My dad had a DJI Phantom 3 Pro for his company. Shortly before my 15th birthday I watched the first and second Top Gun films and I wished for a small analog FPV drone. My dad then gifted me a BetaFPV Cetus X Kit. That was my start."]},
    {links:[["Films, prices and booking",SITE+"/"]]}
   ]},
 { id:"fleet", name:"Fleet & kit", sign:"FLEET & KIT", color:"#3dffc0", angle:102.86,
   kick:"What I fly and film with", lead:"Four aircraft, from an 85 mm indoor whoop to long-range builds.",
   blocks:[
    {h:"Fleet", rows:[["flying","Flywoo Flytimes 85 HD O4 Pro","85 mm ducted whoop, 2S. Indoor flythroughs, close to people."],["flying","HGLRC Rekon Y6 O4 Pro","5\" Y6 long range (six motors), 6S Li-ion. Long-range flights, carries a full-size action camera (Insta360 Ace Pro 2)."],["planning","Long-range FPV drone","7\" long range, 6S2P Li-ion. Long-range mountain flights."],["planning","DJI Mini 5 Pro","Camera drone for long-range video and photos."]]},
    {h:"Also in the bag", list:["DJI Goggles N3","RadioMaster Pocket (ELRS 2.4 GHz)","2× DJI O4 Air Unit Pro (4K/120fps)","Insta360 Ace Pro 2 (8K/30fps)","DJI Osmo Nano (4K/60fps, 52 g)","DaVinci Resolve for editing","MacBook Pro M5"]}
   ]},
 { id:"think", name:"How I think", sign:"HOW I THINK", color:"#b48cff", angle:154.29,
   kick:"Core philosophy", lead:"The lookout. What I'm steering by.",
   blocks:[
    {quote:"Earn freedom by building systems that work without me."},
    {p:["I value competence over comfort, logic over emotion, creation over consumption. My north star is autonomy: financial, intellectual and psychological."]},
    {h:"The mission", list:["Leverage > labor. Can this be automated, delegated or scaled?","Proof > opinion. Reality is the only argument that counts.","People scale systems. Learn to move people, not just machines.","Time is currency. Measure cost in hours, not euros.","Iteration > perfection. Speed of learning beats fear of mistakes."]},
    {h:"Stage 1 · Foundation", p:["The plan up to my 20th birthday, in three phases, one per year: learn how to think, sell and build. The milestone is having earned more than €10,000 independently by 20, and being able to explain exactly how."]},
    {links:[["Read the full page",SITE+"/philosophy/"],["My story",SITE+"/aboutme/"]]}
   ]},
 { id:"work", name:"Work & events", sign:"WORK", color:"#ff9a3d", angle:205.71,
   kick:"Jobs, internships, tournaments", lead:"Where I've worked so far.",
   blocks:[
    {h:"Work and internships", rows:[["since Nov 2026","Founder, FPV flythrough business (sole trader)","One-take indoor FPV films for real estate and local businesses around Rosenheim"],["2026","SOCCACUP Regensburg and SOCCACUP Rovinj","On-site organisation, social media team and filming"],["2025–2026","Minijob, Bäckerei Bauer, Rosenheim","Sales and customer service"],["2023","Internship, SOCCATOURS GmbH, Rosenheim","One week. Travel organisation, marketing, event planning"],["2023","Internship, AOK Rosenheim","Three days. Administration and customer service"]]}
   ]},
 { id:"builds", name:"Builds", sign:"WORKSHOP", color:"#ff5cb8", angle:257.14,
   kick:"Things I made, things I'm making", lead:"Electronics, 3D prints, code and small products. Finished, half-finished and failed.",
   blocks:[
    {h:"On the bench", rows:[["paused","Table feedback terminal","A small rating screen for restaurant tables. One per table, so the owner can see which tables and areas do well."],["done","Gipfelbuch 18","An 18th-birthday present for a friend: a tiny console with a bike-jump game that unlocks a birthday message and a photo slideshow."],["planning","Wigglegram camera","A cheap four-lens camera that shoots wigglegrams. Low image quality is part of the look."],["building","Off-grid messenger","Text messages without mobile network. A LoRa radio in a printed case that pairs with my iPhone over Bluetooth."],["done","Motion windows","Small browser experiments that use the phone's motion sensors."],["designed","Printed FPV planes","Three fixed-wing FPV planes made to print on a small Bambu A1 Mini: a delta, a twin-boom cruiser and a V-tail."],["done","Google review page",""],["done","School helpers","A daily 17:00 file for tomorrow's classes and a pre-lesson push with a recap of the last lesson."]]},
    {links:[["All builds, with photos",SITE+"/builds/"]]}
   ]},
 { id:"school", name:"School", sign:"SCHOOL", color:"#7aa8ff", angle:308.57,
   kick:"Year 12 (Q12), Bavarian Gymnasium · Abitur 2028", lead:"Sebastian-Finsterwalder-Gymnasium Rosenheim",
   blocks:[
    {h:"Where I stand", p:["Last year's end grade was 1.8 (German grades), and that is my Abitur goal too. Sub 2 is the target."]},
    {h:"Courses", tags:["Mathematics","German","Advanced PE","Physics","English","French","Politics","History","Art"]},
    {h:"Competitions", rows:[["2022–2025","Country-wide mathematics competition","Third national round, solo"],["2023 / 2024","Bavarian Robotics Competition","Third place in the microcontroller competition"]]},
    {h:"Roles", rows:[["2025/26","Project lead, P-Seminar on energy management"],["22/23 · 23/24 · 25/26","Class representative, elected several times"],["since 2021","Member of the student council (SMV)"]]},
    {h:"Languages", tags:["German (native)","English (fluent, B2)","French (basics)","Latin (proficiency certificate)"]}
   ]}
];
const TICKER = "RIGHT NOW   ●   FPV flythrough site now on its own domain   ●   First long-range flights with the Rekon Y6, 22 min on Li-ion   ●   First client booked for a flythrough   ●   ";

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $ = id => document.getElementById(id);
/* ------------------------------------------------------------------ game */
(function(){
const canvas = $("c"), body = document.body, root = document.documentElement;

/* ================================================================ loading
   What the visitor sees while the city loads: the #load screen (lobby.html, styles at the
   end of lobby.css) with a line that shows real progress: first the download of the 3D
   library, then each part of the city as build() finishes it. build() hands the page back
   to the browser between parts, so nothing freezes while it works.
   For the page around it: --load (0 to 1) on <html>, and on <body> the class "city-ready"
   once the first picture of the city is on screen, or "city-failed" if it cannot load. */
const loadEl = $("load"), loadStep = $("loadStep"), loadPct = $("loadPct");
const THREE_BYTES = 603445;   // size of three.min.js; only used to scale the line
const DL = 0.3;               // share of the line that belongs to the download
// How far the line is when each part starts. Spaced by how long each part takes to build.
const MARKS = {"Night sky":.30,"Skyline":.33,"Streets and plaza":.38,"About me":.42,"FPV business":.48,"Fleet & kit":.53,
  "How I think":.57,"Work & events":.61,"Builds":.65,"School":.70,"Street lamps and trees":.74,
  "Putting the city together":.77,"People, traffic and drones":.81,"Switching the lights on":.86};
let ready = false, failed = false, load = 0;
let wantStart = body.classList.contains("game");   // /me/game/ opens straight in the city
function setLoad(p, label){ if(p>load) load=p; root.style.setProperty("--load", load.toFixed(3));
  if(loadPct) loadPct.textContent = Math.round(load*100) + "%"; if(label && loadStep) loadStep.textContent = label; }
// Let the browser draw and react to input before the next part is built. The timer is the
// fallback for a tab in the background, where animation frames do not run.
function breathe(){ return new Promise(r=>{ let d=false; const go=()=>{ if(!d){ d=true; r(); } }; requestAnimationFrame(()=>setTimeout(go,0)); setTimeout(go,80); }); }
function step(label){ setLoad(MARKS[label]||load, label); return breathe(); }
function showLoad(){ if(loadEl){ loadEl.hidden=false; loadEl.offsetWidth; loadEl.classList.add("on"); } }
function hideLoad(){ if(!loadEl || failed) return; loadEl.classList.remove("on"); setTimeout(()=>{ if(!loadEl.classList.contains("on")) loadEl.hidden=true; },700); }
function fail(){ if(ready) return; failed=true; body.classList.add("city-failed"); if(loadEl) loadEl.classList.add("failed");
  if(loadStep) loadStep.textContent="The 3D city could not be loaded."; if(wantStart) showLoad(); }
$("loadRetry").onclick=()=>location.reload();
{ const k=loadEl&&loadEl.querySelector(".lkeys"); if(k) k.textContent = matchMedia("(pointer:coarse)").matches ? "Left thumb walks · drag to look" : "WASD / arrows walk · Enter goes in · M map"; }

// The game has its own address (/me/game/), the two cards have theirs (/me/). Both are this
// same page, so walking in or going back only swaps the address, without a reload.
const LOBBY_URL=body.dataset.lobby, GAME_URL=body.dataset.game, TITLE=document.title.replace(/^The lobby · /,"");
function setUrl(u,t){ document.title=t; if(u && location.pathname!==u){ try{ history.pushState(null,"",u); }catch(e){} } }
// "Walk in" pressed while the city is still loading: show the loading screen and go in when it is done.
$("go").onclick=e=>{ if(e.metaKey||e.ctrlKey||e.shiftKey) return; e.preventDefault(); wantStart=true; showLoad(); setUrl(GAME_URL,"The lobby · "+TITLE); };
addEventListener("popstate",()=>{ if(ready) return; wantStart=location.pathname===GAME_URL; document.title=(wantStart?"The lobby · ":"")+TITLE;
  if(wantStart) showLoad(); else { body.classList.remove("game"); hideLoad(); } });

// Fonts for the signs painted inside the city. Asked for now, so they arrive while the 3D library downloads.
const fontReady = (document.fonts && document.fonts.load)
  ? Promise.race([Promise.all([document.fonts.load('900 40px Archivo'),document.fonts.load('600 20px "JetBrains Mono"')]), new Promise(r=>setTimeout(r,1800))]).catch(()=>{})
  : Promise.resolve();

// The 3D library (600 KB) is fetched here instead of with a script tag: the cards never wait
// for it, and the download can be shown on the line as it arrives.
function addScript(src){ return new Promise((res,rej)=>{ const s=document.createElement("script"); s.src=src; s.onload=res; s.onerror=rej; document.head.appendChild(s); }); }
function loadThree(){ if(window.THREE) return Promise.resolve(); const url=body.dataset.three;
  if(!window.fetch || !window.Blob || !window.URL) return addScript(url);
  return fetch(url).then(r=>{ if(!r.ok) throw 0; if(!r.body || !r.body.getReader) return r.blob();
    const rd=r.body.getReader(), parts=[]; let got=0;
    return (function pump(){ return rd.read().then(x=>{ if(x.done) return new Blob(parts,{type:"text/javascript"});
      parts.push(x.value); got+=x.value.length; setLoad(DL*Math.min(1,got/THREE_BYTES)); return pump(); }); })(); })
  .then(b=>{ const u=URL.createObjectURL(b); return addScript(u).then(()=>URL.revokeObjectURL(u)); })
  .catch(()=>window.THREE ? null : addScript(url)); }

setLoad(0, "Loading the 3D engine");
loadThree().then(()=>{ setLoad(DL); return breathe(); }).then(main).catch(fail);

function main(){
let renderer;
try{
  if(!window.THREE) throw 0;
  renderer = new THREE.WebGLRenderer({canvas, antialias:true, powerPreference:"high-performance"});
}catch(e){ // no 3D available: go straight to the classic CV
  location.replace($("skip").href); return;
}
const TOUCH = matchMedia("(pointer:coarse)").matches;
if(TOUCH) body.classList.add("touch");
renderer.setPixelRatio(Math.min(devicePixelRatio||1, TOUCH?1.75:2));
const scene = new THREE.Scene();
const FOG = 0x2d1857;
scene.fog = new THREE.FogExp2(FOG, 0.0098);
const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 700);

fontReady.then(build).catch(fail);

async function build(){
const DISPLAY = 'Archivo, "Arial Black", Impact, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, Menlo, monospace';
const rad = d => d*Math.PI/180;
const R = 30, WORLD = 47;
const W = new THREE.Group(); scene.add(W);            // static world, merged into a few meshes after building
const dyn = o => { o.userData.dyn = true; return o; };  // anything that moves stays out of the merge
let seed = 12345; const rnd = () => ((seed = (seed*9301+49297)%233280)/233280);

/* ================================================================ helpers */
function tex(w,h,draw){ const c=document.createElement("canvas"); c.width=w; c.height=h; draw(c.getContext("2d"),w,h);
  const t=new THREE.CanvasTexture(c); t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy()); return t; }
const mats = {};
function lit(color){ const k="l"+color; return mats[k]||(mats[k]=new THREE.MeshPhongMaterial({color, shininess:6, specular:0x111122, flatShading:true})); }
function glowm(color){ const k="b"+color; return mats[k]||(mats[k]=new THREE.MeshBasicMaterial({color})); }
function ghost(color,op){ const k="g"+color+op; return mats[k]||(mats[k]=new THREE.MeshBasicMaterial({color,transparent:true,opacity:op,depthWrite:false})); }
const M = (c,e) => typeof c==="object" ? c : (e?glowm(c):lit(c));
function box(p,w,h,d,x,y,z,color,emissive){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d), M(color,emissive)); m.position.set(x,y,z); p.add(m); return m; }
function cyl(p,rt,rb,h,x,y,z,color,seg,emissive){ const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||10), M(color,emissive)); m.position.set(x,y,z); p.add(m); return m; }
function cone(p,r,h,x,y,z,color,seg,emissive){ const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg||8), M(color,emissive)); m.position.set(x,y,z); p.add(m); return m; }
function ball3(p,r,x,y,z,color,emissive,det){ const m=new THREE.Mesh(new THREE.IcosahedronGeometry(r,det||0), M(color,emissive)); m.position.set(x,y,z); p.add(m); return m; }
function torus(p,r,t,x,y,z,color,emissive,seg){ const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,5,seg||16), M(color,emissive)); m.position.set(x,y,z); p.add(m); return m; }
function plane(p,w,h,x,y,z,mat){ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h), mat); m.position.set(x,y,z); p.add(m); return m; }
function flat(p,w,d,x,y,z,mat){ const m=plane(p,w,d,x,y,z,mat); m.rotation.x=-Math.PI/2; return m; }
function disc(p,r,x,y,z,mat,seg){ const m=new THREE.Mesh(new THREE.CircleGeometry(r,seg||24), mat); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); p.add(m); return m; }
function wbox(p,w,h,d,x,y,z,mat,S){ S=S||4; const g=new THREE.BoxGeometry(w,h,d), uv=g.attributes.uv, sc=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let f=0;f<6;f++) for(let i=0;i<4;i++){ const j=f*4+i; uv.setXY(j,uv.getX(j)*sc[f][0]/S,uv.getY(j)*sc[f][1]/S); }
  const m=new THREE.Mesh(g,mat); m.position.set(x,y,z); p.add(m); return m; }
const glowTex = tex(128,128,(g,w)=>{ const r=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2); r.addColorStop(0,"rgba(255,255,255,1)"); r.addColorStop(.25,"rgba(255,255,255,.45)"); r.addColorStop(.6,"rgba(255,255,255,.1)"); r.addColorStop(1,"rgba(255,255,255,0)"); g.fillStyle=r; g.fillRect(0,0,w,w); });
function halo(p,x,y,z,size,color,op){ const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:op==null?.6:op}));
  s.position.set(x,y,z); s.scale.set(size,size,1); p.add(s); return s; }
let poolY = 0.03;
function pool(p,x,z,size,color,op){ op=op==null?.4:op; const k="p"+color+"_"+op;
  const mat=mats[k]||(mats[k]=new THREE.MeshBasicMaterial({map:glowTex,color,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:op}));
  const m=new THREE.Mesh(new THREE.PlaneGeometry(size,size), mat); m.rotation.x=-Math.PI/2; m.position.set(x,poolY+=0.0015,z); p.add(m); return m; }
function neon(text,color,o){ o=o||{}; const fs=150, pad=70;
  const meas=document.createElement("canvas").getContext("2d"); meas.font=`expanded 900 ${fs}px ${DISPLAY}`;
  const tw=Math.ceil(meas.measureText(text).width), Wd=tw+pad*2, H=fs+pad*1.6;
  const t=tex(Wd,H,(g)=>{
    if(o.board){ g.fillStyle=o.board; g.fillRect(0,0,Wd,H); g.strokeStyle=color; g.lineWidth=10; g.shadowColor=color; g.shadowBlur=30; g.strokeRect(14,14,Wd-28,H-28); }
    g.font=`expanded 900 ${fs}px ${DISPLAY}`; g.textAlign="center"; g.textBaseline="middle";
    g.shadowColor=color; g.shadowBlur=46; g.fillStyle=color; g.fillText(text,Wd/2,H/2+6); g.fillText(text,Wd/2,H/2+6);
    g.shadowBlur=10; g.fillStyle="rgba(255,255,255,.72)"; g.fillText(text,Wd/2,H/2+6);
  });
  let h=o.h||1.4, w=h*Wd/H; if(o.maxW && w>o.maxW){ h*=o.maxW/w; w=o.maxW; }
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshBasicMaterial({map:t,transparent:!o.board,depthWrite:!!o.board,fog:false}));
  m.userData.w=w; m.userData.h=h; return m; }
function textTex(lines,o){ o=o||{}; const Wd=o.w||256,H=o.h||256; return tex(Wd,H,g=>{ g.fillStyle=o.bg||"#0d0a22"; g.fillRect(0,0,Wd,H);
  if(o.border){ g.strokeStyle=o.border; g.lineWidth=8; g.strokeRect(6,6,Wd-12,H-12); }
  const n=lines.length, lh=(H-36)/n; g.textAlign="center"; g.textBaseline="middle";
  lines.forEach((ln,i)=>{ let fs=Math.min(lh*.74,o.max||200); const f=s=>`${o.mono?"600":"expanded 900"} ${s}px ${o.mono?MONO:DISPLAY}`; g.font=f(fs); const tw=g.measureText(ln).width; if(tw>Wd-40){ fs*=(Wd-40)/tw; g.font=f(fs); }
    g.fillStyle=Array.isArray(o.fg)?o.fg[i%o.fg.length]:(o.fg||"#fff"); if(o.glow){ g.shadowColor=g.fillStyle; g.shadowBlur=14; } g.fillText(ln,Wd/2,18+lh*(i+.5)+2); }); }); }
function sign(p,w,h,x,y,z,ry,lines,o){ const a=w/h; const m=plane(p,w,h,x,y,z,new THREE.MeshBasicMaterial({map:textTex(lines,Object.assign({w:Math.round(a>=1?256*Math.min(a,4):256),h:Math.round(a>=1?256:256*Math.min(1/a,4))},o))})); m.rotation.y=ry||0; return m; }
function wallMat(hex,kind){ const k="w"+hex+kind; if(mats[k]) return mats[k];
  const c=new THREE.Color(hex), css=m=>"#"+c.clone().multiplyScalar(m).getHexString();
  const t=tex(256,256,(g,S)=>{
    if(kind==="brick"){ g.fillStyle=css(.55); g.fillRect(0,0,S,S); for(let r=0;r<16;r++) for(let q=-1;q<8;q++){ g.fillStyle=css(.8+Math.random()*.38); g.fillRect(q*32+(r%2?16:0)+1,r*16+1,30,14); } }
    else if(kind==="panel"){ g.fillStyle=css(1); g.fillRect(0,0,S,S); for(let i=0;i<60;i++){ g.fillStyle=`rgba(255,255,255,${Math.random()*.035})`; g.fillRect(Math.random()*S,0,2+Math.random()*5,S); }
      g.strokeStyle=css(.55); g.lineWidth=4; for(let i=0;i<2;i++) for(let j=0;j<2;j++){ g.strokeRect(i*128+3,j*128+3,122,122); g.fillStyle=css(1.5); for(const [a,b] of [[12,12],[116,12],[12,116],[116,116]]) g.fillRect(i*128+a-2,j*128+b-2,4,4); } }
    else if(kind==="wood"){ for(let i=0;i<8;i++){ g.fillStyle=css(.82+Math.random()*.34); g.fillRect(i*32,0,32,S); g.fillStyle=css(.5); g.fillRect(i*32,0,2,S); for(let j=0;j<4;j++){ g.fillStyle=`rgba(0,0,0,${.05+Math.random()*.08})`; g.fillRect(i*32+4+Math.random()*22,Math.random()*S,2,20+Math.random()*60); } } }
    else { g.fillStyle=css(1); g.fillRect(0,0,S,S); for(let i=0;i<1400;i++){ g.fillStyle=Math.random()<.5?`rgba(255,255,255,${Math.random()*.06})`:`rgba(0,0,0,${Math.random()*.1})`; g.fillRect(Math.random()*S,Math.random()*S,3,3); }
      g.strokeStyle=css(.7); g.lineWidth=3; g.beginPath(); g.moveTo(0,128); g.lineTo(S,128); g.moveTo(0,255); g.lineTo(S,255); g.stroke(); }
  }); t.wrapS=t.wrapT=THREE.RepeatWrapping;
  return mats[k]=new THREE.MeshPhongMaterial({map:t,shininess:6,specular:0x111122,flatShading:true}); }
const colliders = {obb:[], circ:[]};
const toWorld = (g,x,z)=>{ const c=Math.cos(g.rotation.y), s=Math.sin(g.rotation.y); return [g.position.x + x*c + z*s, g.position.z - x*s + z*c]; };
const solid = (g,x,z,r)=>{ (g.userData.solids||(g.userData.solids=[])).push([x,z,r]); };

/* ---------- little drawing helpers for shop interiors */
function droneIcon(g,x,y,s,col){ g.save(); g.translate(x,y); g.strokeStyle=col; g.fillStyle=col; g.lineWidth=Math.max(2,s*.12); g.beginPath(); g.moveTo(-s,-s*.5); g.lineTo(s,s*.5); g.moveTo(s,-s*.5); g.lineTo(-s,s*.5); g.stroke();
  for(const [a,b] of [[-1,-.5],[1,-.5],[-1,.5],[1,.5]]){ g.beginPath(); g.ellipse(a*s,b*s,s*.55,s*.2,0,0,7); g.stroke(); } g.fillRect(-s*.35,-s*.22,s*.7,s*.44); g.restore(); }
function interior(kind,base,hot){ return tex(512,256,(g,Wd,H)=>{ const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,hot); gr.addColorStop(1,base); g.fillStyle=gr; g.fillRect(0,0,Wd,H);
  const dk="rgba(12,8,34,.82)", md="rgba(12,8,34,.5)"; g.fillStyle=md; g.fillRect(0,H-46,Wd,46);
  if(kind==="about"){ g.fillStyle=dk; g.fillRect(40,150,190,12); g.fillRect(52,162,10,60); g.fillRect(208,162,10,60); g.fillRect(90,84,96,60); g.fillStyle="#bff6ff"; g.fillRect(96,90,84,48); g.fillStyle=dk; g.fillRect(130,144,16,8);
    g.fillRect(280,60,200,8); g.fillRect(280,130,200,8); for(let i=0;i<6;i++){ g.fillRect(290+i*30,30+((i*7)%3)*6,18,30-((i*7)%3)*6); g.fillRect(292+i*30,100,14+(i%2)*8,30); }
    g.strokeStyle=dk; g.lineWidth=6; g.beginPath(); g.arc(330,196,26,0,7); g.arc(420,196,26,0,7); g.moveTo(330,196); g.lineTo(370,160); g.lineTo(420,196); g.moveTo(370,160); g.lineTo(356,196); g.stroke(); }
  else if(kind==="school"){ g.fillStyle="#123a2e"; g.fillRect(40,30,300,120); g.strokeStyle="#c9b48a"; g.lineWidth=6; g.strokeRect(40,30,300,120); g.fillStyle="#e9f5ee"; g.font=`600 26px ${MONO}`; g.fillText("∫ f(x)dx",60,70); g.fillText("a²+b²=c²",60,104); g.fillText("F = m·a",210,70); g.fillText("Abi 28",220,132);
    g.fillStyle=dk; for(let i=0;i<4;i++){ g.fillRect(30+i*120,186,84,10); g.fillRect(38+i*120,196,8,34); g.fillRect(98+i*120,196,8,34); g.fillRect(52+i*120,160,40,26); }
    g.fillRect(380,40,100,150); g.fillStyle=hot; for(let i=0;i<3;i++) g.fillRect(390,52+i*46,80,8); }
  else if(kind==="fpv"){ g.fillStyle=dk; g.fillRect(20,96,300,8); g.fillRect(20,176,300,8); for(let i=0;i<4;i++){ droneIcon(g,60+i*74,70,20,dk); droneIcon(g,60+i*74,152,16+i%2*5,dk); }
    g.fillRect(350,50,140,96); g.fillStyle="#14101f"; g.fillRect(358,58,124,80); g.fillStyle="#ff4d5e"; g.beginPath(); g.arc(376,76,8,0,7); g.fill(); g.font=`600 20px ${MONO}`; g.fillText("REC 4K",392,83); g.strokeStyle="#F2C230"; g.lineWidth=3; g.strokeRect(398,96,44,34); g.fillStyle=dk; g.fillRect(410,146,20,60); }
  else if(kind==="fleet"){ for(let i=0;i<4;i++){ const x=64+i*128; g.fillStyle=dk; g.fillRect(x-34,150,68,70); g.fillStyle=hot; g.fillRect(x-28,158,56,6); droneIcon(g,x,112,22+(i%2)*8,dk); g.fillStyle="#fff"; g.fillRect(x-20,186,40,14); } g.fillStyle=dk; g.fillRect(0,40,Wd,8); for(let i=0;i<9;i++) g.fillRect(20+i*56,14,30,26); }
  else if(kind==="work"){ g.fillStyle=dk; g.fillRect(0,170,330,60); g.fillStyle=hot; g.fillRect(0,170,330,6); g.fillStyle=dk; g.fillRect(40,104,70,66); g.fillRect(52,88,46,16); for(let i=0;i<4;i++){ g.fillRect(140+i*42,146,26,24); g.fillRect(166+i*42,152,8,10); }
    g.fillRect(350,40,150,8); g.fillRect(350,104,150,8); g.fillRect(350,168,150,8); g.fillStyle="#7a4a16"; for(let r=0;r<3;r++) for(let i=0;i<4;i++){ g.beginPath(); g.ellipse(372+i*36,30+r*64,15,9,0,0,7); g.fill(); }
    g.fillStyle=dk; g.fillRect(150,30,150,60); g.fillStyle="#fff"; g.font=`600 16px ${MONO}`; g.fillText("ESPRESSO 2.2",158,52); g.fillText("BREZE    1.1",158,74); }
  else { g.fillStyle=dk; g.fillRect(30,40,200,130); g.fillStyle=hot; for(let r=0;r<4;r++) for(let i=0;i<7;i++) g.fillRect(42+i*27,52+r*30,3,3); g.strokeStyle=hot; g.lineWidth=5; for(let i=0;i<5;i++){ g.beginPath(); g.moveTo(56+i*36,60); g.lineTo(56+i*36,104+(i%3)*18); g.stroke(); }
    g.strokeStyle=dk; g.lineWidth=8; g.strokeRect(270,70,110,120); g.fillStyle=dk; g.fillRect(270,176,110,16); g.fillRect(300,96,50,10); g.fillStyle="#F2C230"; g.fillRect(308,150,34,26); g.fillStyle="#F2C230"; g.fillRect(410,90,80,56); g.fillStyle="#14101f"; g.fillRect(416,96,68,44); g.fillStyle="#F2C230"; g.font=`600 18px ${MONO}`; g.fillText("★★★★",424,124); g.fillStyle=dk; g.fillRect(20,186,230,10); g.fillRect(30,196,10,34); g.fillRect(230,196,10,34); }
  g.fillStyle="#0d0a22"; g.fillRect(0,0,Wd,10); g.fillRect(0,H-10,Wd,10); g.fillRect(0,0,8,H); g.fillRect(Wd-8,0,8,H); for(let i=1;i<4;i++) g.fillRect(i*Wd/4-4,0,8,H);
  g.fillStyle="rgba(255,255,255,.10)"; g.beginPath(); g.moveTo(30,0); g.lineTo(110,0); g.lineTo(40,H); g.lineTo(-40,H); g.fill(); g.beginPath(); g.moveTo(300,0); g.lineTo(340,0); g.lineTo(270,H); g.lineTo(230,H); g.fill(); }); }

/* ---------- reusable props (all in the building's local frame) */
function planter(g,x,z,len,ry){ const p=new THREE.Group(); p.position.set(x,0,z); p.rotation.y=ry||0; g.add(p); box(p,len,.42,.5,0,.21,0,0x1c1838); box(p,len-.1,.06,.4,0,.43,0,0x3a2a22);
  const n=Math.max(2,Math.round(len/.55)); for(let i=0;i<n;i++){ const px=(i-(n-1)/2)*(len-.5)/Math.max(1,n-1); ball3(p,.24+rnd()*.1,px,.62+rnd()*.08,0,[0x2a8a5a,0x1e6a5e,0x37a36a][i%3]); if(i%2===0) box(p,.09,.09,.09,px+.12,.86,.1,[0xff5cb8,0xF2C230,0x45e3ff][i%3],true); } }
function bin(g,x,z){ cyl(g,.32,.27,.8,x,.4,z,0x2a2748,8); cyl(g,.35,.35,.08,x,.84,z,0x45426a,8); solid(g,x,z,.4); }
function bollard(g,x,z,col){ cyl(g,.13,.15,.8,x,.4,z,0x1c1838,6); cyl(g,.14,.14,.1,x,.68,z,col,6,true); }
function hydrant(g,x,z){ cyl(g,.16,.2,.6,x,.3,z,0xd0443a,8); ball3(g,.17,x,.64,z,0xd0443a); box(g,.5,.12,.12,x,.42,z,0xd0443a); }
function crate(g,x,y,z,s,ry,col){ const m=wbox(g,s,s,s,x,y+s/2,z,wallMat(col||0x7a5a36,"wood"),2); m.rotation.y=ry||0; return m; }
function barrel(g,x,z,col){ cyl(g,.42,.42,1,x,.5,z,col||0x2f6f8a,10); torus(g,.43,.03,x,.25,z,0x1c1838).rotation.x=Math.PI/2; torus(g,.43,.03,x,.75,z,0x1c1838).rotation.x=Math.PI/2; }
function wallLamp(g,x,y,z,col){ box(g,.12,.12,.3,x,y+.18,z+.12,0x1c1838); box(g,.28,.34,.28,x,y,z+.28,col||0xffd9a0,true); box(g,.34,.06,.34,x,y+.2,z+.28,0x1c1838); halo(g,x,y,z+.5,2.1,col||0xffc978,.55); }
function pipe(g,x,z,h){ cyl(g,.09,.09,h,x,h/2,z,0x3a3560,6); for(let y=1;y<h;y+=2.2) box(g,.26,.08,.26,x,y,z,0x23203f); }
function aboard(g,x,z,ry,lines,col){ const p=new THREE.Group(); p.position.set(x,0,z); p.rotation.y=ry||0; g.add(p);
  for(const s of [-1,1]){ const b=box(p,.9,1.3,.06,0,.65,s*.2,0x2a2548); b.rotation.x=-s*.3; const t=sign(p,.78,1.1,0,.68,s*.26,s<0?Math.PI:0,lines,{bg:"#14102a",fg:["#fff",col],border:col,mono:true}); t.rotation.x=-s*.3; } solid(g,x,z,.5); }
function poster(g,w,h,x,y,z,ry,lines,bg,fg){ const m=sign(g,w,h,x,y,z,ry,lines,{bg,fg,border:"rgba(255,255,255,.5)"}); return m; }
function blade(g,x,y,z,text,col,w){ w=w||1.5; box(g,.1,.1,.5,x,y+.42,z-.2,0x1c1838); box(g,.12,.7,w,x,y,z+w/2-.1,0x0d0a22);
  for(const s of [-1,1]){ sign(g,w-.1,.6,x+s*.07,y,z+w/2-.1,s*Math.PI/2,[text],{bg:"#0d0a22",fg:col,glow:true,border:col}); } halo(g,x,y,z+w/2,2,new THREE.Color(col).getHex(),.35); }
function bike(g,x,z,ry,col){ const p=new THREE.Group(); p.position.set(x,0,z); p.rotation.y=ry||0; p.rotation.z=.12; g.add(p);
  for(const s of [-1,1]){ const t=torus(p,.38,.035,s*.55,.4,0,0x0d0a22,false,14); t.rotation.y=0; }
  const tube=(x1,y1,x2,y2)=>{ const l=Math.hypot(x2-x1,y2-y1); const b=box(p,l,.05,.05,(x1+x2)/2,(y1+y2)/2,0,col); b.rotation.z=Math.atan2(y2-y1,x2-x1); };
  tube(-.55,.4,-.1,.4); tube(-.1,.4,-.25,.95); tube(-.25,.95,.38,.98); tube(.38,.98,.55,.4); tube(-.1,.4,.38,.98); tube(-.55,.4,-.25,.95);
  box(p,.26,.05,.1,-.28,1.02,0,0x0d0a22); box(p,.05,.05,.44,.4,1.06,0,0x0d0a22); }
function tripodCam(g,x,z,ry){ const p=new THREE.Group(); p.position.set(x,0,z); p.rotation.y=ry||0; g.add(p);
  for(let i=0;i<3;i++){ const a=i*2.094; const l=cyl(p,.03,.03,1.5,Math.cos(a)*.28,.72,Math.sin(a)*.28,0x23203f,4); l.rotation.z=Math.cos(a)*.36; l.rotation.x=-Math.sin(a)*.36; }
  box(p,.3,.24,.42,0,1.56,0,0x1a1730); cyl(p,.1,.1,.2,0,1.56,.3,0x0d0a22,8).rotation.x=Math.PI/2; box(p,.06,.06,.02,.1,1.64,-.22,0xff3b4d,true); solid(g,x,z,.4); }
function table(g,x,z,col,umb){ cyl(g,.7,.7,.08,x,1,z,0xd8c8a8,10); cyl(g,.07,.07,1,x,.5,z,0x2a2548,5); cyl(g,.35,.35,.05,x,.03,z,0x2a2548,8);
  for(let i=0;i<3;i++){ const a=i*2.1+x; cyl(g,.24,.2,.5,x+Math.cos(a)*1.05,.25,z+Math.sin(a)*1.05,0x3a3560,8); }
  cyl(g,.09,.07,.14,x+.2,1.11,z+.1,0xffffff,8); cyl(g,.09,.07,.14,x-.25,1.11,z-.15,0xffffff,8);
  if(umb){ cyl(g,.05,.05,1.9,x,1.95,z,0x2a2548,5); cone(g,1.3,.55,x,3.05,z,col,8); halo(g,x,2.4,z,2.4,0xffc978,.45); } solid(g,x,z,.85); }
function plaque(g,x,z,ry,lines,col){ const p=new THREE.Group(); p.position.set(x,0,z); p.rotation.y=ry||0; g.add(p); box(p,1.7,.3,.5,0,.15,0,0x2a2350); box(p,1.5,1.05,.14,0,.85,0,0x1a1438);
  sign(p,1.4,.92,0,.85,.08,0,lines,{bg:"#120e2c",fg:col,glow:true}); sign(p,1.4,.92,0,.85,-.08,Math.PI,lines,{bg:"#120e2c",fg:col,glow:true}); solid(g,x,z,.75); }
function miniDrone(kind,holo){ const g=new THREE.Group(); const c=holo?ghost(0x3dffc0,.55):null, m=col=>c||lit(col);
  if(kind==="whoop"){ box(g,.26,.12,.34,0,0,0,m(0x22203a)); for(const [x,z] of [[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]]) torus(g,.19,.035,x,0,z,m(0xF2C230)).rotation.x=Math.PI/2; box(g,.12,.1,.1,0,.08,.16,m(0x0d0a22)); }
  else if(kind==="y6"){ box(g,.22,.12,.5,0,0,0,m(0x22203a)); box(g,.26,.2,.3,0,.16,.12,m(0x3a3560)); for(let i=0;i<3;i++){ const a=i*2.094+Math.PI; const ax=Math.sin(a)*.5, az=Math.cos(a)*.5; const arm=box(g,.07,.05,.56,ax/2,0,az/2,m(0x45426a)); arm.rotation.y=a; cyl(g,.26,.26,.015,ax,.09,az,m(0xff9a3d),12); cyl(g,.26,.26,.015,ax,-.09,az,m(0xff9a3d),12); cyl(g,.05,.05,.16,ax,0,az,m(0x0d0a22),6); } }
  else if(kind==="lr7"){ box(g,.18,.1,.7,0,0,0,m(0x22203a)); box(g,.2,.14,.42,0,.12,-.05,m(0xff7a2e)); for(const [x,z] of [[-.5,-.42],[.5,-.42],[-.5,.42],[.5,.42]]){ const arm=box(g,.06,.04,.66,x/2,0,z/2,m(0x45426a)); arm.rotation.y=Math.atan2(x,z); cyl(g,.33,.33,.012,x,.07,z,m(0xd8d4ff),12); } }
  else { box(g,.3,.14,.56,0,0,0,m(0xb8bccb)); ball3(g,.09,0,-.08,.3,m(0x0d0a22)); for(const [x,z] of [[-.36,-.3],[.36,-.3],[-.36,.3],[.36,.3]]){ const arm=box(g,.05,.04,.46,x/2,.02,z/2,m(0x8a90a6)); arm.rotation.y=Math.atan2(x,z); cyl(g,.2,.2,.012,x,.09,z,m(0xd8d4ff),12); } }
  return g; }
function figure(o){ const g=new THREE.Group();
  const limb=(w,h,d,x,y,color,tip)=>{ const p=new THREE.Group(); p.position.set(x,y,0); const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),lit(color)); m.position.y=-h/2; p.add(m); if(tip!=null){ const t=new THREE.Mesh(new THREE.BoxGeometry(w+.02,.16,d+(tip.d||0)),lit(tip.c)); t.position.set(0,-h+.08,(tip.d||0)/2); p.add(t); } g.add(p); return p; };
  const legL=limb(.36,.95,.38,-.21,.95,o.pants,{c:o.shoes||0xf4f1ff,d:.12}), legR=limb(.36,.95,.38,.21,.95,o.pants,{c:o.shoes||0xf4f1ff,d:.12});
  box(g,.84,.92,.46,0,1.41,0,o.shirt); box(g,.84,.14,.48,0,.99,0,o.trim||o.pants); box(g,.4,.2,.03,0,1.2,.235,o.trim||o.pants);
  const armL=limb(.27,.86,.3,-.57,1.84,o.shirt,{c:o.skin}), armR=limb(.27,.86,.3,.57,1.84,o.shirt,{c:o.skin});
  box(g,.62,.6,.6,0,2.2,0,o.skin); box(g,.66,.2,.64,0,2.5,0,o.hair); box(g,.66,.36,.2,0,2.36,-.24,o.hair); box(g,.2,.1,.08,-.2,2.44,.3,o.hair);
  box(g,.09,.11,.03,-.15,2.2,.31,0x1a1428); box(g,.09,.11,.03,.15,2.2,.31,0x1a1428); box(g,.18,.04,.03,0,2.03,.31,0x8a4a3a);
  if(o.pack){ box(g,.5,.56,.18,0,1.42,-.3,0x22203a); box(g,.08,.6,.5,-.3,1.5,0,0x22203a); box(g,.08,.6,.5,.3,1.5,0,0x22203a); box(g,.3,.08,.03,0,1.5,-.4,0x45e3ff,true); }
  if(o.hood){ box(g,.7,.22,.3,0,1.9,-.2,o.shirt); box(g,.03,.3,.03,-.12,1.7,.24,0xffffff); box(g,.03,.3,.03,.12,1.7,.24,0xffffff); }
  if(o.goggles){ box(g,.56,.2,.14,0,o.gogglesOn?2.22:2.46,.3,0x1a1428); box(g,.44,.1,.02,0,o.gogglesOn?2.22:2.46,.38,0x45e3ff,true); box(g,.68,.07,.66,0,o.gogglesOn?2.24:2.48,0,0x1a1428); }
  if(o.cap){ box(g,.68,.14,.66,0,2.58,0,o.cap); box(g,.5,.06,.3,0,2.52,.42,o.cap); }
  return {g,legL,legR,armL,armR}; }
function walkAnim(f,sw){ f.legL.rotation.x=sw; f.legR.rotation.x=-sw; f.armL.rotation.x=-sw*.9; f.armR.rotation.x=sw*.9; }

await step('Night sky');
/* ================================================================ sky */
scene.add(new THREE.Mesh(new THREE.SphereGeometry(450,24,16), new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,
  map:tex(8,512,(g,w,h)=>{ const gr=g.createLinearGradient(0,0,0,h); gr.addColorStop(0,"#02051a"); gr.addColorStop(.26,"#081033"); gr.addColorStop(.40,"#1d1658"); gr.addColorStop(.47,"#5a2a8c"); gr.addColorStop(.497,"#a8459a"); gr.addColorStop(.5,"#2d1857"); gr.addColorStop(1,"#2d1857"); g.fillStyle=gr; g.fillRect(0,0,w,h); })})));
{ const n=900, pos=new Float32Array(n*3), col=new Float32Array(n*3);
  for(let i=0;i<n;i++){ const a=Math.random()*Math.PI*2, e=Math.asin(.08+Math.random()*.92), r=420;
    pos[i*3]=Math.cos(a)*Math.cos(e)*r; pos[i*3+1]=Math.sin(e)*r; pos[i*3+2]=Math.sin(a)*Math.cos(e)*r;
    const b=.45+Math.random()*.55; col[i*3]=b; col[i*3+1]=b; col[i*3+2]=Math.min(1,b+.15); }
  const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.BufferAttribute(pos,3)); g.setAttribute("color",new THREE.BufferAttribute(col,3));
  scene.add(new THREE.Points(g,new THREE.PointsMaterial({size:1.7,sizeAttenuation:false,vertexColors:true,fog:false,transparent:true,opacity:.9}))); }
{ const m=halo(scene,-150,160,-300,60,0xcfd8ff,.55); m.material.fog=false; const d=new THREE.Mesh(new THREE.CircleGeometry(11,32), new THREE.MeshBasicMaterial({fog:false,map:tex(128,128,(g,w)=>{ g.fillStyle="#eef0ff"; g.beginPath(); g.arc(64,64,62,0,7); g.fill(); g.fillStyle="rgba(150,160,210,.5)"; for(const [x,y,r] of [[44,50,12],[80,38,7],[76,84,15],[40,88,6],[96,64,5]]){ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); } })})); d.position.set(-150,160,-300); d.lookAt(0,0,0); scene.add(d); }
const clouds=new THREE.Group(); scene.add(clouds);
for(let i=0;i<9;i++){ const a=i/9*Math.PI*2+rnd(); const s=halo(clouds,Math.cos(a)*300,90+rnd()*90,Math.sin(a)*300,1,[0x7a4ab8,0x5a3a98,0xa0509a][i%3],.16); s.scale.set(190+rnd()*120,34+rnd()*26,1); s.material.fog=false; }
const shoot = new THREE.Mesh(new THREE.PlaneGeometry(26,.5), new THREE.MeshBasicMaterial({map:tex(128,8,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,"rgba(255,255,255,0)");gr.addColorStop(1,"rgba(255,255,255,1)");g.fillStyle=gr;g.fillRect(0,0,w,h);}),transparent:true,fog:false,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));
shoot.visible=false; scene.add(shoot); let shootT=4, shootV=new THREE.Vector3();
const jet=halo(scene,0,230,0,7,0xffffff,.9), jetR=halo(scene,0,230,0,9,0xff3b4d,.9); jet.material.fog=jetR.material.fog=false;

await step('Skyline');
/* ================================================================ skyline: mid-rise ring + far towers */
const towerTex=[0,1,2,3,4,5].map(i=>{ const big=i>3; const t=tex(64,128,(g,w,h)=>{ g.fillStyle=["#15103a","#1a1242","#120e33","#1c1547","#1b1440","#221a4e"][i]; g.fillRect(0,0,w,h);
  const cols=["#ffd27a","#ffb45e","#7ad9ff","#ff8fd0","#fff1c4"]; const sx=big?10:6, sy=big?12:7; for(let y=6;y<h-4;y+=sy) for(let x=4;x<w-4;x+=sx){ if(Math.random()<.24+(i%4)*.05){ g.fillStyle=cols[(Math.random()*cols.length)|0]; g.globalAlpha=.5+Math.random()*.5; g.fillRect(x,y,big?6:3,big?7:4); } } g.globalAlpha=1;
  if(big){ g.fillStyle="rgba(0,0,0,.35)"; for(let y=0;y<h;y+=24) g.fillRect(0,y,w,2); } }); t.magFilter=THREE.NearestFilter; return new THREE.MeshBasicMaterial({map:t}); });
const beacons=[]; const WORDS=["FLY","BUILD","LEARN","2028","FPV","MAKE","Q12","CREATE","4K","ONE TAKE","ESP32","PRINT"];
for(let i=0;i<54;i++){ const a=i/54*Math.PI*2+rnd()*.1, r=80+rnd()*52, w=8+rnd()*11, h=18+rnd()*52, d=8+rnd()*10; const g=new THREE.Group(); g.position.set(Math.sin(a)*r,0,-Math.cos(a)*r); g.rotation.y=-a+(rnd()-.5)*.4; W.add(g);
  box(g,w,h,d,0,h/2,0,towerTex[i%4]); if(i%3===0) box(g,w*.6,h*.14,d*.6,0,h+h*.07,0,towerTex[(i+1)%4]); if(i%4===1){ box(g,w+.6,.5,d+.6,0,h+.25,0,0x1a1242,true); box(g,w+.7,.16,d+.7,0,h+.5,0,[0x45e3ff,0xff5cb8,0xF2C230][i%3],true); }
  if(i%5===0){ cyl(g,.14,.14,7,0,h+h*(i%3===0?.14:0)+3.5,0,0x1a1242,5,true); beacons.push(halo(scene,g.position.x,h+h*(i%3===0?.14:0)+7.3,g.position.z,5,0xff3b4d,.9)); }
  if(i%6===2){ const s=neon(WORDS[(i/6|0)%WORDS.length],["#45e3ff","#ff5cb8","#F2C230"][i%3],{h:5.5,board:"#0d0a22"}); s.material.fog=true; s.position.set(0,h*.7,d/2+.3); g.add(s); } }
// crane on the skyline (like every growing city)
{ const g=new THREE.Group(); g.position.set(92,0,-64); g.rotation.y=.6; W.add(g); const c=glowm(0x241a52); box(g,1.6,62,1.6,0,31,0,c); box(g,46,1.3,1.3,12,62,0,c); box(g,1,8,1,0,66,0,c); box(g,.2,16,.2,30,54,0,c); box(g,3,2,2,-8,61,0,c); beacons.push(halo(scene,92,71,-64,6,0xff3b4d,.9)); }
for(let i=0;i<30;i++){ const a=i/30*Math.PI*2+rnd()*.08, r=67+rnd()*6, w=9+rnd()*6, h=8+rnd()*11, d=8+rnd()*4; const g=new THREE.Group(); g.position.set(Math.sin(a)*r,0,-Math.cos(a)*r); g.rotation.y=-a; W.add(g);
  box(g,w,h,d,0,h/2,0,towerTex[4+i%2]); box(g,w+.5,.4,d+.5,0,h+.2,0,0x120e33,true);
  if(i%2===0){ cyl(g,.8,.8,1.4,w*.2,h+1.6,0,0x2a2152,8,true); cone(g,.9,.6,w*.2,h+2.6,0,0x1a1242,8,true); } else { box(g,2,1.1,1.5,-w*.2,h+.9,0,0x2a2152,true); }
  if(i%3===0){ const s=neon(["HOTEL","KINO","BAR","RAMEN","24H","GYM","CAFE","RADIO","LAB","ATELIER"][(i/3|0)%10],["#ff5cb8","#45e3ff","#F2C230","#3dffc0"][i%4],{h:2.4,board:"#0d0a22"}); s.material.fog=true; s.position.set(0,h+1.9,d/2-.5); g.add(s); box(g,.2,1.2,.2,-2,h+.6,d/2-.6,0x120e33,true); box(g,.2,1.2,.2,2,h+.6,d/2-.6,0x120e33,true); }
  if(i%3===1){ box(g,.5,h*.7,.5,w/2+.25,h*.5,d/2-.6,[0xff5cb8,0x45e3ff,0x3dffc0][i%3],true); } }
const beams=[]; for(const [a,r,c] of [[-.7,96,0x9fb8ff],[2.4,104,0xff9ae0]]){ const p=dyn(new THREE.Group()); p.position.set(Math.sin(a)*r,40,-Math.cos(a)*r); scene.add(p); const m=new THREE.Mesh(new THREE.CylinderGeometry(9,.4,150,14,1,true), new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.055,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false})); m.position.y=75; p.add(m); beams.push(p); }

await step('Streets and plaza');
/* ================================================================ ground, plaza, ring road, fence */
{ const t=tex(256,256,(g,w)=>{ g.fillStyle="#141130"; g.fillRect(0,0,w,w); for(let i=0;i<1400;i++){ g.fillStyle=`rgba(${120+Math.random()*80|0},${110+Math.random()*60|0},${200+Math.random()*55|0},${Math.random()*.08})`; g.fillRect(Math.random()*w,Math.random()*w,2,2);} g.strokeStyle="rgba(140,120,255,.11)"; g.lineWidth=2; g.strokeRect(0,0,w,w); g.strokeRect(0,0,w/2,w/2); g.strokeRect(w/2,w/2,w/2,w/2);
    g.strokeStyle="rgba(0,0,0,.25)"; g.beginPath(); g.moveTo(30,0); g.lineTo(60,90); g.lineTo(40,160); g.moveTo(200,256); g.lineTo(180,190); g.lineTo(215,140); g.stroke(); }); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(60,60);
  const m=new THREE.Mesh(new THREE.CircleGeometry(190,48), new THREE.MeshBasicMaterial({map:t})); m.rotation.x=-Math.PI/2; scene.add(m); }
{ const t=tex(1024,1024,(g,w)=>{ const c=w/2; g.fillStyle="#1b1740"; g.beginPath(); g.arc(c,c,c,0,7); g.fill();
    for(let ring=0;ring<8;ring++){ const r0=118+ring*49, n=14+ring*6; for(let i=0;i<n;i++){ const a0=i/n*Math.PI*2+ring*.2, a1=a0+Math.PI*2/n; g.fillStyle=`rgba(${70+Math.random()*30|0},${60+Math.random()*26|0},${150+Math.random()*40|0},${.10+Math.random()*.16})`; g.beginPath(); g.arc(c,c,r0+47,a0+.004,a1-.004); g.arc(c,c,r0+2,a1-.004,a0+.004,true); g.closePath(); g.fill(); } }
    g.strokeStyle="#45e3ff"; g.shadowColor="#45e3ff"; g.shadowBlur=24; g.lineWidth=7; g.beginPath(); g.arc(c,c,104,0,7); g.stroke();
    g.shadowBlur=18; g.fillStyle="#45e3ff"; g.font=`expanded 900 96px ${DISPLAY}`; g.textAlign="center"; g.textBaseline="middle"; g.fillText("JH",c,c+6);
    g.shadowBlur=0;
    g.strokeStyle="rgba(150,130,255,.6)"; g.lineWidth=6; g.beginPath(); g.arc(c,c,c-6,0,7); g.stroke(); });
  disc(scene,21,0,.012,0,new THREE.MeshBasicMaterial({map:t}),64); }
// ring road with lane dashes, kerbs and a railing
{ const road=new THREE.Mesh(new THREE.RingGeometry(48.6,57,96), glowm(0x0d0b20)); road.rotation.x=-Math.PI/2; road.position.y=.014; W.add(road);
  for(const r of [48.5,57.1]){ const k=new THREE.Mesh(new THREE.RingGeometry(r-.18,r+.18,96), glowm(0x4a4480)); k.rotation.x=-Math.PI/2; k.position.y=.02; W.add(k); }
  const dm=glowm(0xcfc8ff); for(let i=0;i<64;i++){ const a=i/64*Math.PI*2; const m=flat(W,.22,2.1,Math.sin(a)*52.8,.022,-Math.cos(a)*52.8,dm); m.rotation.z=a; }
  const rails=[1.05,.6].map(y=>{ const t=torus(W,47.7,.05,0,y,0,0x3a3470,false,120); t.rotation.x=Math.PI/2; return t; });
  const lc=[0x45e3ff,0xff5cb8,0xF2C230,0x3dffc0,0xb48cff]; for(let i=0;i<90;i++){ const a=i/90*Math.PI*2, x=Math.sin(a)*47.7, z=-Math.cos(a)*47.7; box(W,.14,1.15,.14,x,.57,z,0x2a2552); if(i%3===0) box(W,.2,.14,.2,x,1.2,z,lc[(i/3)%5|0],true); } }
const puddle=(x,z,sx,sz,col,op)=>{ const m=disc(W,1,x,.016,z,ghost(col||0x6a58e0,op||.13)); m.scale.set(sx,sz,1); m.material.blending=THREE.AdditiveBlending; };
[[19,14,2,1.4],[-21,9,2.4,1.2],[25,-2,1.6,1.1],[-9,-20,1.8,1.4],[34,14,2.4,1.5],[-33,-18,2,1.3],[8,40,2.6,1.4],[-12,42,2,1.2]].forEach(p=>puddle(p[0],p[1],p[2],p[3]));
{ const mh=new THREE.MeshBasicMaterial({map:tex(128,128,(g,w)=>{ g.fillStyle="#211d45"; g.beginPath(); g.arc(64,64,62,0,7); g.fill(); g.strokeStyle="#0d0a22"; g.lineWidth=5; g.beginPath(); g.arc(64,64,58,0,7); g.stroke(); g.lineWidth=4; for(let i=-3;i<=3;i++){ g.beginPath(); g.moveTo(64+i*15,20); g.lineTo(64+i*15,108); g.stroke(); } g.beginPath(); g.arc(64,64,30,0,7); g.stroke(); })});
  var MANHOLES=[[-23,-6],[25,7],[-20,17]]; MANHOLES.forEach(p=>disc(W,.75,p[0],.018,p[1],mh)); }
const tileMat=new THREE.MeshBasicMaterial({map:(()=>{ const t=tex(128,128,(g,w)=>{ g.fillStyle="#241f4d"; g.fillRect(0,0,w,w); for(let i=0;i<4;i++) for(let j=0;j<4;j++){ g.fillStyle=`rgba(255,255,255,${Math.random()*.05})`; g.fillRect(i*32+1,j*32+1,30,30); } g.strokeStyle="rgba(10,6,30,.6)"; g.lineWidth=2; for(let i=0;i<=4;i++){ g.beginPath(); g.moveTo(i*32,0); g.lineTo(i*32,w); g.moveTo(0,i*32); g.lineTo(w,i*32); g.stroke(); } }); t.wrapS=t.wrapT=THREE.RepeatWrapping; return t; })()});
function apron(g,w,z0,depth){ const geo=new THREE.PlaneGeometry(w,depth), uv=geo.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*w/2,uv.getY(i)*depth/2); const m=new THREE.Mesh(geo,tileMat); m.rotation.x=-Math.PI/2; m.position.set(0,.015,z0+depth/2); g.add(m); box(g,w,.1,.16,0,.05,z0+depth,0x4a4480); }

/* ================================================================ lights */
scene.add(new THREE.HemisphereLight(0x9a92ff, 0x2c2152, 0.85));
const moonL = new THREE.DirectionalLight(0xa9b8ff, 0.42); moonL.position.set(-40,60,-30); scene.add(moonL);
const follow = new THREE.PointLight(0xffe6c4, 1.0, 15, 1.5); scene.add(follow);

/* ================================================================ storefront kit */
function storefront(o){
  const g=new THREE.Group(), {w,h,d}=o, f=d/2, acc=new THREE.Color(o.color).getHex(), wm=wallMat(o.body,o.wall||"brick");
  box(g,w+.5,.5,d+.5,0,.25,0,o.trim);
  wbox(g,w,h,d,0,h/2,0,wm);
  box(g,w+.9,.45,d+.9,0,h+.22,0,o.trim);
  for(const [a,b,c2,e] of [[w+.9,.5,.2,[0,d/2+.35]],[w+.9,.5,.2,[0,-d/2-.35]],[.2,.5,d+.9,[w/2+.35,0]],[.2,.5,d+.9,[-w/2-.35,0]]]) box(g,a,b,c2,e[0],h+.7,e[1],o.trim);
  box(g,w+.95,.12,.12,0,h+.02,f+.48,acc,true); box(g,.12,.12,d+.9,-(w+.9)/2,h+.02,0,acc,true); box(g,.12,.12,d+.9,(w+.9)/2,h+.02,0,acc,true);
  box(g,.5,h,.3,-w/2+.25,h/2,f+.08,o.trim); box(g,.5,h,.3,w/2-.25,h/2,f+.08,o.trim); box(g,w,.3,.24,0,4.02,f+.06,o.trim);
  const dx=o.doorX==null? w*.32 : o.doorX, wx=-Math.sign(dx||1)*w*.16, ww=w*.52;
  plane(g,ww,2.5,wx,1.95,f+.03,new THREE.MeshBasicMaterial({map:interior(o.int,o.winBase,o.winHot)}));
  box(g,ww+.3,.18,.34,wx,.62,f+.12,o.trim); box(g,ww+.3,.14,.2,wx,3.26,f+.08,o.trim);
  planter(g,wx,f+.72,ww*.82);
  // door: frame, glass, neon outline, handle, step, number
  box(g,2.1,3.1,.2,dx,1.55,f,o.trim);
  plane(g,1.7,2.8,dx,1.42,f+.12,new THREE.MeshBasicMaterial({map:tex(64,128,(c,Wd,H)=>{ const gr=c.createLinearGradient(0,0,0,H); gr.addColorStop(0,o.winHot); gr.addColorStop(1,o.winBase); c.fillStyle=gr; c.fillRect(0,0,Wd,H); c.fillStyle="#0d0a22"; c.fillRect(Wd/2-2,0,4,H); c.fillRect(0,H*.45,Wd,4); c.fillStyle="rgba(255,255,255,.14)"; c.beginPath(); c.moveTo(4,0); c.lineTo(20,0); c.lineTo(8,H); c.lineTo(-8,H); c.fill(); })}));
  box(g,2.2,.07,.07,dx,3.14,f+.14,acc,true); box(g,.07,3.1,.07,dx-1.08,1.55,f+.14,acc,true); box(g,.07,3.1,.07,dx+1.08,1.55,f+.14,acc,true);
  box(g,.06,.34,.08,dx-.14,1.35,f+.2,0xf4f1ff,true); box(g,.06,.34,.08,dx+.14,1.35,f+.2,0xf4f1ff,true);
  box(g,2.6,.14,1,dx,.07,f+.55,0x3a3560); flat(g,1.6,.7,dx,.15,f+.6,glowm(o.mat||0x5a2a3a));
  sign(g,.5,.34,dx+1.5,2.2,f+.05,0,[String(o.no||1)],{bg:"#0d0a22",fg:o.color,border:o.color});
  wallLamp(g,dx-1.55,2.9,f,0xffd9a0); if(dx+1.6<w/2-.5) wallLamp(g,dx+1.55,2.9,f,0xffd9a0);
  // awning with a valance and little lanterns
  const aw=new THREE.Mesh(new THREE.BoxGeometry(w*.9,.12,1.7), new THREE.MeshPhongMaterial({flatShading:true,map:tex(256,16,(c,Wd,H)=>{ for(let i=0;i<16;i++){ c.fillStyle=i%2?o.color:"#17132f"; c.fillRect(i*16,0,16,H);} })}));
  aw.position.set(0,3.55,f+.8); aw.rotation.x=.2; g.add(aw); box(g,w*.9,.26,.05,0,3.28,f+1.62,o.trim);
  for(const s of [-1,1]){ const st=box(g,.05,.05,1.7,s*w*.44,3.2,f+.8,0x1c1838); st.rotation.x=.55; }
  const nl=Math.max(3,Math.round(w/3)); for(let i=0;i<nl;i++){ const x=(i-(nl-1)/2)*(w*.8/(nl-1)); box(g,.03,.3,.03,x,3.02,f+1.5,0x1c1838); box(g,.2,.26,.2,x,2.78,f+1.5,i%2?0xffc978:acc,true); if(i%2===0) halo(g,x,2.78,f+1.5,1.5,0xffc978,.5); }
  if(o.sign){ const s=neon(o.sign,o.color,{h:o.signH||1.5,maxW:w*.86}); s.position.set(0,o.signY||4.95,f+(o.signZ||.2)); g.add(s); g.userData.sign=s; halo(g,0,o.signY||4.95,f+1,s.userData.w*1.25,acc,.3);
    box(g,s.userData.w+.3,.08,.1,0,(o.signY||4.95)-s.userData.h*.42,f+.1,0x1c1838); }
  if(h>=8){ const n=Math.floor(w/2.6); for(let i=0;i<n;i++){ const x=(i-(n-1)/2)*2.6; const on=i%3!==1; plane(g,1.5,1.7,x,h-1.9,f+.03,glowm(on?0xffd58a:0x2a2350)); box(g,1.7,.14,.3,x,h-2.85,f+.12,o.trim); box(g,1.7,.1,.2,x,h-1.0,f+.08,o.trim); box(g,.08,1.7,.06,x,h-1.9,f+.05,o.trim); box(g,1.5,.07,.06,x,h-1.9,f+.05,o.trim);
      if(i%2===0){ box(g,1.3,.22,.3,x,h-2.68,f+.3,0x1c1838); for(let k=-1;k<=1;k++) ball3(g,.16,x+k*.38,h-2.5,f+.3,k?0x2a8a5a:0x37a36a); } } }
  // side walls: lit windows, pipe, AC, vent
  for(const s of [-1,1]){ const sx=s*(w/2+.03); for(let i=0;i<2;i++){ const z=(i-.5)*d*.42, y=Math.min(h-1.6,h*.62), on=(i+(s>0?1:0))%2===0; const p=plane(g,1.5,1.6,sx,y,z,glowm(on?0xffd58a:0x2a2350)); p.rotation.y=s*Math.PI/2; box(g,.2,.12,1.7,sx+s*.06,y-.86,z,o.trim); box(g,.06,1.6,.07,sx+s*.03,y,z,o.trim); }
    pipe(g,s*(w/2+.12),-d/2+.6,h); }
  box(g,.7,.8,1.2,w/2+.38,2.6,-d*.2,0x3a3560); box(g,.06,.6,1,w/2+.75,2.6,-d*.2,0x1c1838); box(g,.9,.6,.06,-w*.4,h-.9,f+.04,0x1c1838);
  // back wall: service door + lamp, so it does not look blank from the ring road side
  box(g,1.4,2.4,.1,-w*.2,1.2,-f-.05,o.trim); box(g,.4,.3,.3,-w*.2,2.9,-f-.2,0xffd9a0,true); for(let i=0;i<2;i++){ const p=plane(g,1.5,1.4,w*.15+i*2.4,h*.6,-f-.03,glowm(i?0xffd58a:0x2a2350)); p.rotation.y=Math.PI; }
  // roof clutter
  box(g,1.6,.14,1.2,-w*.25,h+.52,-d*.2,0xbfe8ff,true); box(g,1.8,.2,1.4,-w*.25,h+.48,-d*.2,o.trim);
  cyl(g,.22,.22,.6,w*.3,h+.75,-d*.3,0x45426a,8); cone(g,.34,.2,w*.3,h+1.15,-d*.3,0x23203f,8);
  cyl(g,.03,.03,2.4,w*.42,h+1.65,-d*.36,0x8a86b0,4); box(g,.6,.03,.03,w*.42,h+2.5,-d*.36,0x8a86b0); box(g,.4,.03,.03,w*.42,h+2.2,-d*.36,0x8a86b0);
  apron(g,w+3,f+.25,4.4);
  const L=new THREE.PointLight(acc,1.25,24,1.5); L.position.set(0,3.4,f+3.2); g.add(L);
  pool(g,0,f+3.2,15,acc,.36); pool(g,wx,f+1.6,7,new THREE.Color(o.winHot).getHex(),.35);
  g.userData.w=w; g.userData.h=h; g.userData.d=d; g.userData.door=[dx,f+2.7]; g.userData.f=f;
  return g;
}
function place(g,angle,r){ const a=rad(angle); g.position.set(Math.sin(a)*(r||R),0,-Math.cos(a)*(r||R)); g.rotation.y=-a; W.add(g);
  if(g.userData.w) colliders.obb.push({x:g.position.x,z:g.position.z,ry:g.rotation.y,hw:g.userData.w/2+.3,hd:g.userData.d/2+.3,h:g.userData.h});
  for(const s of g.userData.solids||[]){ const p=toWorld(g,s[0],s[1]); colliders.circ.push({x:p[0],z:p[1],r:s[2]}); } return g; }
function ac(g,x,y,z){ box(g,1.4,.9,1,x,y+.45,z,0x3a3560); cyl(g,.35,.35,.1,x,y+.92,z,0x17132f,10); box(g,1.2,.06,.06,x,y+.3,z+.52,0x23203f); box(g,1.2,.06,.06,x,y+.55,z+.52,0x23203f); }
function tank(g,x,y,z){ for(const [a,b] of [[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]]) cyl(g,.06,.06,1.2,x+a,y+.6,z+b,0x2a2548,5); cyl(g,.9,.9,1.5,x,y+1.95,z,wallMat(0x6a4a2c,"wood"),10); cone(g,1,.6,x,y+3,z,0x2a2548,10); torus(g,.92,.04,x,y+1.5,z,0x1c1838).rotation.x=Math.PI/2; torus(g,.92,.04,x,y+2.4,z,0x1c1838).rotation.x=Math.PI/2; }
function dish(g,x,y,z,ry){ cyl(g,.05,.05,.8,x,y+.4,z,0x8a86b0,5); const c=cone(g,.6,.3,x,y+.95,z,0xd8d4ff,12); c.rotation.x=Math.PI/2+.5; c.rotation.z=ry||0; }
function solar(g,x,y,z,n){ for(let i=0;i<n;i++){ const p=box(g,1.2,.06,1.8,x+i*1.3,y+.4,z,0x1a2a6a); p.rotation.x=-.4; box(g,1.1,.02,1.7,x+i*1.3,y+.44,z+.01,0x3a5ac8,true).rotation.x=-.4; box(g,.06,.5,.06,x+i*1.3,y+.2,z-.6,0x8a86b0); } }

const B={}, spin=[], flick=[];

await step('About me');
/* ---------- 1 About: home */
{ const g=storefront({w:16,h:7,d:10,body:0x7a3442,wall:"brick",trim:0x2a1730,color:"#45e3ff",sign:"ABOUT ME",signY:5.0,int:"about",winBase:"#1f6f8a",winHot:"#8ff1ff",doorX:5,no:1,mat:0x1f6f8a});
  const f=g.userData.f, top=7.45; box(g,.25,2.2,.25,-6,top+1.1,-1,0x2a1730); box(g,.25,2.2,.25,6,top+1.1,-1,0x2a1730);
  for(const s of [-1,1]){ const b=box(g,.12,3.4,.12,s*6,top+1.4,-2.2,0x2a1730); b.rotation.x=-.6; }
  box(g,15.4,3.7,.35,0,top+3.9,-1,0x0d0a22);
  const s=neon("JULIUS HÄUSLER","#45e3ff",{h:3,maxW:14.6}); s.position.set(0,top+3.9,-.8); g.add(s);
  box(g,15.6,.14,.14,0,top+5.78,-.82,0x45e3ff,true); box(g,15.6,.14,.14,0,top+2.02,-.82,0x45e3ff,true); box(g,.14,3.76,.14,-7.8,top+3.9,-.82,0x45e3ff,true); box(g,.14,3.76,.14,7.8,top+3.9,-.82,0x45e3ff,true);
  for(let i=0;i<4;i++){ const x=-6+i*4; box(g,.5,.16,.5,x,top+6,-.5,0x1c1838); box(g,.3,.1,.3,x,top+5.9,-.3,0xdff6ff,true); }
  halo(g,0,top+3.9,1.5,26,0x45e3ff,.34);
  const tk=tex(2048,64,(c,Wd,H)=>{ c.fillStyle="#07051a"; c.fillRect(0,0,Wd,H); c.font=`600 40px ${MONO}`; c.fillStyle="#F2C230"; c.textBaseline="middle"; c.shadowColor="#F2C230"; c.shadowBlur=10; let x=0; const tw=c.measureText(TICKER).width; while(x<Wd){ c.fillText(TICKER,x,H/2+2); x+=tw; } });
  tk.wrapS=THREE.RepeatWrapping; tk.repeat.x=.42; B.ticker=tk;
  plane(g,14,.5,0,6.35,f+.05,new THREE.MeshBasicMaterial({map:tk,fog:false})); box(g,14.3,.66,.08,0,6.35,f+.01,0x1c1838);
  ac(g,-5.5,top,2); dish(g,3,top,2.5,.4); solar(g,-2.5,top,2.4,3); cyl(g,.07,.07,4,6.6,top+2,2.5,0x8a86b0,5); B.aboutBeacon=halo(g,6.6,top+4.1,2.5,2.4,0xff3b4d,.9);
  // balcony over the door with plants and a chair
  box(g,3.6,.14,1.3,5,4.25,f+.65,0x2a1730); for(let i=0;i<7;i++) box(g,.06,.8,.06,3.3+i*.57,4.7,f+1.25,0x8a86b0); box(g,3.6,.07,.07,5,5.1,f+1.25,0x8a86b0); for(const x of [3.25,6.75]){ box(g,.06,.8,.06,x,4.7,f+.65,0x8a86b0); box(g,.07,.07,1.2,x,5.1,f+.65,0x8a86b0); }
  ball3(g,.3,3.7,4.7,f+.9,0x2a8a5a); cyl(g,.2,.16,.3,3.7,4.45,f+.9,0xb85a3a,8); ball3(g,.24,6.4,4.66,f+.95,0x37a36a); cyl(g,.18,.14,.28,6.4,4.44,f+.95,0xb85a3a,8); box(g,.5,.06,.5,5.2,4.7,f+.7,0x45426a); box(g,.5,.5,.06,5.2,4.95,f+.48,0x45426a);
  // what I'm into, as little blade signs and props
  blade(g,-7.6,3.2,f,"FPV","#F2C230",1.3); blade(g,7.6,3.2,f,"3D","#ff5cb8",1.1);
  box(g,.5,.4,.3,7.2,1.25,f+.2,0xd0443a); sign(g,.42,.2,7.2,1.25,f+.36,0,["J.H."],{bg:"#d0443a",fg:"#fff"}); box(g,.08,1.1,.08,7.2,.55,f+.2,0x1c1838);
  bike(g,-9.6,f-1.2,Math.PI/2-.2,0x45e3ff); // road bike leaning on the side wall
  for(let i=0;i<3;i++){ box(g,1.5,.08,.4,-9.6,.5+i*.42,f-3.4,0x2a2548); for(const s2 of [-1,1]){ cyl(g,.16-i*.02,.16-i*.02,.14,-9.6+s2*.52,.62+i*.42,f-3.4,0x45426a,8).rotation.z=Math.PI/2; } box(g,1,.05,.05,-9.6,.62+i*.42,f-3.4,0xd8d4ff); } box(g,.08,1.5,.08,-10.3,.75,f-3.4,0x1c1838); box(g,.08,1.5,.08,-8.9,.75,f-3.4,0x1c1838);
  tripodCam(g,9.4,f+1.2,-.5);
  aboard(g,-1.6,f+4.9,.25,["NEXT","ABI 2028","GAP YEAR","€10K BY 20"],"#45e3ff");
  // turnaround hologram: a nod to the turning photo on the old page
  cyl(g,.7,.8,.5,-9.2,.25,f+3.2,0x1c1838,12); cyl(g,.6,.6,.06,-9.2,.53,f+3.2,0x45e3ff,16,true); halo(g,-9.2,1.6,f+3.2,4,0x45e3ff,.35); solid(g,-9.2,f+3.2,.85);
  const holo=dyn(new THREE.Group()); holo.position.set(-9.2,.6,f+3.2); holo.scale.setScalar(.72); g.add(holo); const hm=ghost(0x45e3ff,.5);
  for(const [w2,h2,d2,x,y] of [[.3,.9,.3,-.2,.45],[.3,.9,.3,.2,.45],[.8,.9,.42,0,1.36],[.24,.82,.26,-.54,1.4],[.24,.82,.26,.54,1.4],[.58,.58,.58,0,2.12]]) box(holo,w2,h2,d2,x,y,0,hm); spin.push([holo,.8]);
  sign(g,1.3,.3,-9.2,.28,f+4.02,0,["DRAG TO TURN"],{bg:"#0d0a22",fg:"#45e3ff",mono:true});
  bin(g,8.9,f+3.4); hydrant(g,-6.6,f+4.9);
  place(g,0); B.about=g; }

await step('FPV business');
/* ---------- 2 FPV hangar */
{ const g=storefront({w:15,h:5,d:11,body:0x343b5e,wall:"panel",trim:0x171a30,color:"#F2C230",sign:"HÄUSLAIR FPV",signY:6.75,signH:1.6,signZ:.75,int:"fpv",winBase:"#7a4a10",winHot:"#ffd98a",doorX:5.2,no:2,mat:0x5a4a10});
  const f=g.userData.f; const roof=new THREE.Mesh(new THREE.CylinderGeometry(7.5,7.5,11,24), wallMat(0x444c78,"panel")); roof.rotation.x=Math.PI/2; roof.scale.z=.42; roof.position.y=5; g.add(roof);
  for(let i=0;i<5;i++){ const rb=torus(g,7.56,.07,0,5,-4.4+i*2.2,0x171a30,false,24); rb.scale.y=.42; }
  box(g,15,.3,.1,0,.45,f+.06,new THREE.MeshBasicMaterial({map:(()=>{ const t=tex(128,16,(c)=>{ for(let i=-1;i<9;i++){ c.fillStyle=i%2?"#F2C230":"#17132f"; c.beginPath(); c.moveTo(i*16,16); c.lineTo(i*16+16,16); c.lineTo(i*16+28,0); c.lineTo(i*16+12,0); c.fill(); } }); t.wrapS=THREE.RepeatWrapping; t.repeat.x=6; return t; })()}));
  // landing pad with a parked quad
  const pad=disc(g,2.6,-9.6,.03,3.5,new THREE.MeshBasicMaterial({map:tex(256,256,(c,w)=>{ const m=w/2; c.fillStyle="#1d1a3a"; c.beginPath(); c.arc(m,m,m,0,7); c.fill(); c.strokeStyle="#F2C230"; c.shadowColor="#F2C230"; c.shadowBlur=14; c.lineWidth=8; c.beginPath(); c.arc(m,m,m-12,0,7); c.stroke(); c.setLineDash([14,10]); c.lineWidth=4; c.beginPath(); c.arc(m,m,m-40,0,7); c.stroke(); c.setLineDash([]); c.font=`expanded 900 110px ${DISPLAY}`; c.textAlign="center"; c.textBaseline="middle"; c.fillStyle="#F2C230"; c.fillText("H",m,m+8); })}),40);
  for(let i=0;i<8;i++){ const a=i/8*Math.PI*2; box(g,.16,.1,.16,-9.6+Math.cos(a)*2.75,.05,3.5+Math.sin(a)*2.75,i%2?0xF2C230:0xff3b4d,true); }
  B.padDrone=[-9.6,3.5];
  cyl(g,.06,.06,5,-9.6,2.5,-2.5,0x8a86b0,5); const sock=dyn(cone(g,.35,1.6,-8.8,4.8,-2.5,0xff7a2e,8)); sock.rotation.z=Math.PI/2; B.sock=sock;
  // flight cases, charger, antenna mast
  const cs=(x,y,z,w2,h2,d2)=>{ box(g,w2,h2,d2,x,y+h2/2,z,0x23203f); box(g,w2+.04,.06,d2+.04,x,y+h2*.62,z,0xF2C230,true); box(g,.24,.08,.06,x,y+h2*.8,z+d2/2+.02,0xd8d4ff); };
  cs(-1.1,0,f+4.6,1.3,.7,.8); cs(-1.05,.7,f+4.6,1.1,.5,.7); cs(.5,0,f+4.75,.9,.55,.7); solid(g,-.6,f+4.7,1.1);
  box(g,1,1.3,.5,8.4,.65,f-.6,0x23203f); for(let i=0;i<6;i++) box(g,.1,.1,.04,8.05+i*.14,1.05,f-.33,i<4?0x3dffc0:0xff9a3d,true); sign(g,.8,.3,8.4,.6,f-.34,0,["6S LI-ION"],{bg:"#0d0a22",fg:"#F2C230",mono:true}); for(let i=0;i<3;i++) box(g,.26,.16,.4,8.1+i*.3,1.4,f-.6,0x3a5ac8);
  cyl(g,.08,.1,6,-5.5,8.2,-3,0x8a86b0,5); box(g,1.2,.04,.04,-5.5,10.4,-3,0x8a86b0); box(g,.8,.04,.04,-5.5,9.8,-3,0x8a86b0); B.mast=halo(g,-5.5,11.3,-3,2.2,0xff3b4d,.9);
  // race gates on the side lot
  const gate=(x,z,ry,col)=>{ const p=new THREE.Group(); p.position.set(x,0,z); p.rotation.y=ry; g.add(p); box(p,.14,2.6,.14,-1.3,1.3,0,col,true); box(p,.14,2.6,.14,1.3,1.3,0,col,true); box(p,2.74,.14,.14,0,2.6,0,col,true); box(p,.5,.1,.5,-1.3,.05,0,0x1c1838); box(p,.5,.1,.5,1.3,.05,0,0x1c1838); halo(p,0,2.6,0,3.6,col,.3); solid(g,x-1.3*Math.cos(ry),z+1.3*Math.sin(ry),.25); solid(g,x+1.3*Math.cos(ry),z-1.3*Math.sin(ry),.25); };
  gate(-11.5,-2.5,.5,0x45e3ff); gate(-13.5,2.2,1.2,0xff5cb8);
  for(const [x,z] of [[-6.4,f+1.3],[-6.9,f+2.2],[-12.6,6.6]]) cone(g,.2,.55,x,.28,z,0xff7a2e,8);
  blade(g,-7.3,3.3,f,"REC ●","#ff4d5e",1.5); poster(g,1.3,1.7,2.8,1.75,f+.06,0,["ONE","TAKE.","TWO","FORMATS."],"#14102a",["#F2C230","#fff"]);
  aboard(g,2.2,f+4.9,-.2,["FLY-","THROUGHS","16:9 + 9:16","EU A1/A3"],"#F2C230");
  tripodCam(g,-6.4,f+4.2,2.4); bin(g,8.9,f+2.6);
  place(g,51.43); B.fpv=g; }

await step('Fleet & kit');
/* ---------- 3 Fleet & kit */
{ const g=storefront({w:12,h:6.2,d:9,body:0x245862,wall:"plaster",trim:0x10262e,color:"#3dffc0",sign:"FLEET & KIT",int:"fleet",winBase:"#0f6a5a",winHot:"#a8ffe6",no:3,mat:0x0f6a5a});
  const f=g.userData.f; tank(g,-3,6.9,-1); ac(g,3,6.9,-2); dish(g,.6,6.9,1.2,-.5);
  // vending machine
  box(g,1.2,2.3,.9,-7.2,1.15,3.6,0x232045); plane(g,.9,1.5,-7.2,1.35,4.06,new THREE.MeshBasicMaterial({map:tex(64,128,(c)=>{ c.fillStyle="#7af3ff"; c.fillRect(0,0,64,128); for(let r=0;r<5;r++) for(let i=0;i<4;i++){ c.fillStyle=["#ff5cb8","#F2C230","#3dffc0","#fff","#ff9a3d"][(r+i)%5]; c.fillRect(6+i*14,8+r*24,9,16); } c.fillStyle="rgba(10,6,30,.5)"; for(let r=1;r<5;r++) c.fillRect(0,r*24+2,64,3); })})); box(g,.3,.4,.05,-6.75,.9,4.07,0x0d0a22); halo(g,-7.2,1.4,4.6,3.2,0x7af3ff,.45); solid(g,-7.2,3.6,.9);
  // the fleet on show: flying ones solid, planned ones as holograms
  const fleet=[["whoop","FLYTIMES 85","85 MM · 2S",0],["y6","REKON Y6","5\" · 6S",0],["lr7","7\" LONG RANGE","PLANNED",1],["cam","MINI 5 PRO","PLANNED",1]];
  fleet.forEach((d,i)=>{ const x=-5.1+i*2.15, z=f+4.9; cyl(g,.55,.62,.95,x,.475,z,0x1c1838,12); cyl(g,.5,.5,.05,x,.97,z,d[3]?0x1f6a5a:0x3dffc0,14,true); sign(g,.95,.42,x,.5,z+.6,0,[d[1],d[2]],{bg:"#0d0a22",fg:["#fff","#3dffc0"],mono:true});
    const m=dyn(miniDrone(d[0],d[3])); m.position.set(x,1.55,z); m.scale.setScalar(1.05); g.add(m); spin.push([m,.6+i*.1,1.55,i]); halo(g,x,1.5,z,2.4,0x3dffc0,d[3]?.18:.32); solid(g,x,z,.7); });
  // goggles + radio on a shelf by the door, action cams in a case
  box(g,1.5,.08,.5,6.9,1.2,f-.9,0x45426a); box(g,.5,.24,.3,6.6,1.36,f-.9,0xe8e8f0); box(g,.4,.12,.04,6.6,1.36,f-.74,0x0d0a22); box(g,.42,.28,.22,7.25,1.38,f-.9,0x22203a); for(const s of [-1,1]) cyl(g,.03,.03,.14,7.25+s*.1,1.56,f-.9,0xd8d4ff,5);
  blade(g,-6.1,3.3,f,"4K/120","#3dffc0",1.5); poster(g,1.3,1.7,5.4,4.8,f+.06,0,["ELRS","2.4","GHz"],"#0f2a30",["#3dffc0","#fff"]);
  aboard(g,5.9,f+4.9,-.3,["IN THE BAG","GOGGLES N3","O4 AIR UNIT","ACE PRO 2"],"#3dffc0"); bin(g,-5.5,f+1.2); bollard(g,-6.5,f+6,0x3dffc0); bollard(g,4.4,f+6,0x3dffc0);
  place(g,102.86); B.fleet=g; }

await step('How I think');
/* ---------- 4 Lookout (How I think) */
{ const g=new THREE.Group(); const c=0xb48cff;
  cyl(g,4.6,4.8,.16,0,.08,0,wallMat(0x3a3068,"plaster"),8);
  const rg=new THREE.Mesh(new THREE.RingGeometry(4.25,4.5,8), glowm(c)); rg.rotation.x=-Math.PI/2; rg.position.y=.18; g.add(rg);
  for(let i=0;i<4;i++){ const a=i*Math.PI/2+Math.PI/4, x=Math.cos(a)*3.6, z=Math.sin(a)*3.6; cyl(g,.16,.2,4.4,x,2.3,z,0x3b2f6b,6); cyl(g,.3,.34,.3,x,.3,z,0x2a2350,6); box(g,.5,.14,.5,x,4.45,z,0x2a2350); halo(g,x,3.7,z,1.8,0xffc978,.8); box(g,.3,.42,.3,x,3.7,z,0xffc978,true); box(g,.36,.06,.36,x,3.94,z,0x1c1838); solid(g,x,z,.35); }
  for(let i=0;i<4;i++){ const a=i*Math.PI/2; const b=box(g,5.3,.2,.2,Math.cos(a)*2.55,4.5,Math.sin(a)*2.55,0x2a2350); b.rotation.y=-a+Math.PI/2; }
  const roofm=cone(g,6,2.3,0,5.75,0,wallMat(0x5a389a,"wood"),4); roofm.rotation.y=Math.PI/4; const roof2=cone(g,3,1.6,0,7.3,0,wallMat(0x6a44b4,"wood"),4); roof2.rotation.y=Math.PI/4;
  for(let i=0;i<4;i++){ const a=i*Math.PI/2+Math.PI/4; ball3(g,.14,Math.cos(a)*4.2,4.75,Math.sin(a)*4.2,0xffc978,true); }
  cyl(g,.05,.05,1.6,0,8.7,0,0x8a86b0,5); halo(g,0,9.6,0,2.6,c,.9); ball3(g,.18,0,9.5,0,c,true);
  for(let i=0;i<3;i++){ const a=i*2.094; const l=cyl(g,.04,.04,1.5,Math.cos(a)*.35,.85,-2.6+Math.sin(a)*.35,0x8a86b0,4); l.rotation.z=Math.cos(a)*.3; l.rotation.x=-Math.sin(a)*.3; }
  const tube=cyl(g,.16,.22,1.7,0,1.9,-2.75,0xd8d4ff,10); tube.rotation.x=-.9; cyl(g,.06,.06,.4,.2,1.75,-2.5,0x8a86b0,6).rotation.x=-.9; solid(g,0,-2.7,.6);
  // chess table: thinking, one move at a time
  cyl(g,.5,.5,.08,2.3,.95,-.6,0xd8c8a8,8); cyl(g,.08,.12,.9,2.3,.5,-.6,0x2a2350,6); flat(g,.6,.6,2.3,1,-.6,new THREE.MeshBasicMaterial({map:tex(64,64,(x)=>{ for(let i=0;i<8;i++) for(let j=0;j<8;j++){ x.fillStyle=(i+j)%2?"#2a2350":"#e8e0ff"; x.fillRect(i*8,j*8,8,8); } })}));
  for(const [x,z,col] of [[2.15,-.75,0xf4f1ff],[2.4,-.5,0x1c1838],[2.45,-.78,0xf4f1ff],[2.2,-.45,0x1c1838]]) cone(g,.05,.16,x,1.08,z,col,6); solid(g,2.3,-.6,.6);
  box(g,1.5,.12,.5,-2.4,.55,.4,wallMat(0x7a5a36,"wood")).rotation.y=.5; box(g,.1,.5,.4,-2.9,.3,.1,0x2a2350); box(g,.1,.5,.4,-1.9,.3,.7,0x2a2350); for(let i=0;i<3;i++) box(g,.34,.07,.26,-2.5,.64+i*.075,.4,[0x45e3ff,0xff5cb8,0xF2C230][i]).rotation.y=.5+i*.3; solid(g,-2.4,.4,.8);
  const s=neon("HOW I THINK","#b48cff",{h:1.15}); s.position.set(0,4.95,4.3); g.add(s); const s2=neon("HOW I THINK","#b48cff",{h:1.15}); s2.rotation.y=Math.PI; s2.position.set(0,4.95,-4.3); g.add(s2);
  // the five principles on plaques around the lookout, and the three stages as steps
  const rules=[["LEVERAGE",">","LABOR"],["PROOF",">","OPINION"],["PEOPLE","SCALE","SYSTEMS"],["TIME IS","CURRENCY"],["ITERATION",">","PERFECTION"]];
  rules.forEach((r,i)=>{ const a=rad(-62+i*31), x=Math.sin(a)*7, z=Math.cos(a)*7; plaque(g,x,z,a,r,"#d9c4ff"); pool(g,x,z,3.4,c,.22); });
  const stg=[["1","FOUNDATION",0xb48cff,"#fff"],["2","EXPANSION",0x3a2f66,"#8a7fc0"],["3","MASTERY",0x2e2552,"#6e64a6"]];
  stg.forEach((d,i)=>{ const x=-7.2+i*1.5, z=-3.4-i*.3, h2=.5+i*.45; box(g,1.4,h2,1.4,x,h2/2,z,wallMat(0x3a3068,"plaster")); box(g,1.44,.08,1.44,x,h2,z,d[2],!i); sign(g,1.3,.42,x,h2*.55,z+.71,0,[d[0]+" "+d[1]],{bg:"#120e2c",fg:d[3],mono:true}); if(!i) halo(g,x,h2+.6,z,2.6,c,.5); }); solid(g,-5.7,-3.7,1.9);
  for(const [x,z] of [[6.4,-3.2],[-5.6,3.6]]){ cyl(g,.4,.5,.5,x,.25,z,0x2a2350,6); cyl(g,.06,.08,.7,x,.85,z,0x4a3020,5); ball3(g,.5,x,1.5,z,0x2a8a5a); ball3(g,.34,x+.34,1.25,z+.1,0x37a36a); solid(g,x,z,.55); }
  for(const [x,z] of [[4.9,2.6],[-4.9,-1.6]]){ box(g,.5,.2,.5,x,.1,z,0x4a4480); box(g,.34,.5,.34,x,.45,z,0x4a4480); box(g,.3,.3,.3,x,.84,z,0xffc978,true); cone(g,.4,.28,x,1.14,z,0x4a4480,4).rotation.y=Math.PI/4; halo(g,x,.84,z,1.8,0xffc978,.6); solid(g,x,z,.4); }
  const L=new THREE.PointLight(c,1.2,22,1.5); L.position.set(0,3.6,0); g.add(L); pool(g,0,0,17,c,.4);
  g.userData.door=[0,0]; place(g,154.29,31); B.think=g; }

await step('Work & events');
/* ---------- 5 Work café */
{ const g=storefront({w:13,h:6,d:9,body:0x6a4428,wall:"wood",trim:0x24160f,color:"#ff9a3d",sign:"WORK",signH:1.7,int:"work",winBase:"#a85a12",winHot:"#ffe2a0",no:5,mat:0x7a3a12});
  const f=g.userData.f; ac(g,-4,6.7,-1); solar(g,1,6.7,-1.5,2);
  box(g,.9,1.6,.9,4.6,7.5,-2.6,wallMat(0x7a3442,"brick"),2); box(g,1.1,.16,1.1,4.6,8.35,-2.6,0x24160f); B.chimney=[4.6,8.5,-2.6];
  table(g,-8.6,3.8,0xff9a3d,true); table(g,-11,5.4,0xffc978,true); table(g,-9.4,1.2,0,false);
  // a cup sign, bread crates, suitcases from the travel-company internship
  const cup=new THREE.Group(); cup.position.set(-5.2,7.9,f-.6); g.add(cup); cyl(cup,.7,.5,1,0,0,0,0xff9a3d,12,true); torus(cup,.36,.09,.82,0,0,0xff9a3d,true); cyl(cup,.9,.9,.08,0,-.56,0,0xff9a3d,14,true); cyl(g,.06,.06,1.2,-5.2,6.9,f-.6,0x24160f,5); halo(g,-5.2,7.9,f,4.6,0xff9a3d,.4); B.cupSteam=[-5.2,8.6,f-.6];
  for(let i=0;i<3;i++){ crate(g,6.2+(i%2)*.1,i*.5,f+.9,.9,.1*i,0x8a6a40).scale.y=.55; } for(let i=0;i<4;i++) cyl(g,.12,.12,.5,5.95+i*.16,1.5,f+.9,0xc98a3a,6).rotation.z=Math.PI/2+.2;
  box(g,.7,1,.4,7.6,.5,f+.6,0x2f6f8a); box(g,.3,.08,.06,7.6,1.05,f+.6,0x1c1838); box(g,.6,.8,.36,8.3,.4,f+.9,0xd0443a).rotation.y=.3; box(g,.5,.6,.3,7.9,.3,f+1.4,0xF2C230).rotation.y=-.2; solid(g,7.8,f+1,.9);
  sign(g,1.6,2.1,-5.2,1.9,f+.06,0,["SINCE 2023","INTERN ×2","BÄCKEREI","SOCCACUP","FOUNDER"],{bg:"#1a120c",fg:["#ff9a3d","#fff"],border:"#ff9a3d",mono:true});
  blade(g,6.6,3.3,f,"OPEN","#ff9a3d",1.4); aboard(g,-1.2,f+4.9,.2,["SOCCACUP","REGENSBURG","ROVINJ","2026"],"#ff9a3d");
  planter(g,-6.4,f+2.6,1.6,Math.PI/2); bin(g,5.8,f+3.6); bike(g,-7.2,f-1.6,Math.PI/2,0xff9a3d);
  place(g,205.71); B.work=g; }

await step('Builds');
/* ---------- 6 Workshop (builds) */
{ const g=storefront({w:14,h:7,d:10,body:0x442a76,wall:"panel",trim:0x1a1038,color:"#ff5cb8",sign:"WORKSHOP",signY:5.05,int:"builds",winBase:"#7a1d6a",winHot:"#ff9ae0",no:6,mat:0x5a1d5a});
  const f=g.userData.f; flick.push(g.userData.sign);
  const gear=dyn(new THREE.Group()); const tm=glowm(0xff5cb8); gear.add(new THREE.Mesh(new THREE.TorusGeometry(1.5,.22,6,20),tm)); gear.add(new THREE.Mesh(new THREE.TorusGeometry(.5,.14,6,14),tm));
  for(let i=0;i<8;i++){ const t=new THREE.Mesh(new THREE.BoxGeometry(.5,.6,.4),tm); const a=i/8*Math.PI*2; t.position.set(Math.cos(a)*1.9,Math.sin(a)*1.9,0); t.rotation.z=a+Math.PI/2; gear.add(t); if(i%2===0){ const sp=new THREE.Mesh(new THREE.BoxGeometry(.14,1.1,.14),tm); sp.position.set(Math.cos(a)*1,Math.sin(a)*1,0); sp.rotation.z=a+Math.PI/2; gear.add(sp); } }
  gear.position.set(-3.5,9.95,2); g.add(gear); B.gear=gear; halo(g,-3.5,9.95,2.6,7,0xff5cb8,.4); cyl(g,.1,.1,1.2,-3.5,8.1,2,0x1a1038,5);
  const g2=dyn(new THREE.Group()); const tm2=glowm(0x45e3ff); g2.add(new THREE.Mesh(new THREE.TorusGeometry(.8,.14,6,16),tm2)); for(let i=0;i<6;i++){ const t=new THREE.Mesh(new THREE.BoxGeometry(.34,.4,.28),tm2); const a=i/6*Math.PI*2; t.position.set(Math.cos(a)*1.05,Math.sin(a)*1.05,0); t.rotation.z=a+Math.PI/2; g2.add(t); } g2.position.set(-.9,8.75,2); g.add(g2); B.gear2=g2;
  ac(g,4,7.7,-1.5); cyl(g,.04,.04,3.4,5.8,9.4,1.5,0x8a86b0,4); ball3(g,.1,5.8,11.15,1.5,0x3dffc0,true); B.lora=halo(g,5.8,11.15,1.5,1.8,0x3dffc0,.9);
  // printed delta plane on a pole, turning in the wind
  cyl(g,.05,.05,2.2,2,8.8,2.5,0x8a86b0,4); const pl=dyn(new THREE.Group()); pl.position.set(2,10.1,2.5); g.add(pl); const wing=cone(pl,1.1,1.5,0,0,0,0xF2C230,3); wing.rotation.x=Math.PI/2; wing.scale.z=.12; box(pl,.12,.3,.5,0,.16,-.5,0xff7a2e); box(pl,.14,.14,1.2,0,0,.1,0x22203a); spin.push([pl,.5]);
  // workbench with a 3D printer that is actually printing
  box(g,2.6,.12,1,-9.1,1,f+.6,wallMat(0x8a6a40,"wood")); for(const [x,z] of [[-10.3,f+.2],[-7.9,f+.2],[-10.3,f+1],[-7.9,f+1]]) box(g,.1,1,.1,x,.5,z,0x1c1838); box(g,2.4,.06,.8,-9.1,.4,f+.6,0x2a2548);
  const px=-9.7, pz=f+.6; for(const [x,z] of [[-.42,-.36],[.42,-.36],[-.42,.36],[.42,.36]]) box(g,.06,1,.06,px+x,1.56,pz+z,0x23203f); box(g,.9,.06,.78,px,2.06,pz,0x23203f); box(g,.8,.04,.7,px,1.1,pz,0x3dffc0,true); box(g,.9,.05,.06,px,1.78,pz-.36,0x8a86b0);
  box(g,.3,.22,.3,px,1.23,pz,0xF2C230); const head=dyn(box(g,.16,.14,.16,px,1.44,pz,0xff5cb8,true)); B.head=[head,px,pz]; B.spark=halo(g,px,1.4,pz,1.2,0xff9ae0,.8);
  box(g,.34,.06,.24,-8.5,1.09,f+.5,0x1a6a3a); for(let i=0;i<4;i++) box(g,.04,.04,.04,-8.62+i*.08,1.13,f+.5,[0xff3b4d,0x3dffc0][i%2],true); box(g,.06,.5,.06,-8,1.3,f+.8,0x23203f); box(g,.4,.04,.04,-8.2,1.5,f+.8,0x8a86b0); solid(g,-9.1,f+.6,1.5);
  // the builds themselves: table feedback terminal, birthday arcade, wigglegram camera, off-grid messenger
  box(g,.1,1.2,.1,6.4,.6,f+1.3,0x1c1838); box(g,.7,.5,.12,6.4,1.4,f+1.3,0xF2C230); sign(g,.6,.4,6.4,1.4,f+1.37,0,["RATE US","★★★★☆"],{bg:"#14101f",fg:["#fff","#F2C230"],mono:true}); solid(g,6.4,f+1.3,.3);
  const ar=new THREE.Group(); ar.position.set(-6.2,0,f+1.1); ar.rotation.y=.25; g.add(ar); box(ar,.9,1.9,.8,0,.95,0,0x2a1a5e); box(ar,.94,.3,.84,0,1.95,0,0xff5cb8,true); const scr=sign(ar,.74,.6,0,1.42,.41,0,["GIPFEL","BUCH 18"],{bg:"#0a1a2a",fg:["#3dffc0","#F2C230"],mono:true}); scr.rotation.x=-.2; box(ar,.8,.08,.34,0,1,.5,0x1c1838); ball3(ar,.07,-.2,1.1,.52,0xff3b4d,true); ball3(ar,.05,.15,1.07,.56,0xF2C230,true); halo(ar,0,1.5,.8,2.2,0x3dffc0,.4); solid(g,-6.2,f+1.1,.7);
  box(g,.1,1.1,.1,-4.2,.55,f+5,0x1c1838); box(g,.7,.4,.26,-4.2,1.3,f+5,0x22203a); for(let i=0;i<4;i++){ cyl(g,.07,.07,.1,-4.47+i*.18,1.3,f+5.15,0x0d0a22,8).rotation.x=Math.PI/2; box(g,.05,.05,.02,-4.47+i*.18,1.3,f+5.21,0x7ad9ff,true); } sign(g,.8,.2,-4.2,.9,f+5.06,0,["WIGGLEGRAM"],{bg:"#0d0a22",fg:"#ff5cb8",mono:true}); solid(g,-4.2,f+5,.4);
  box(g,.34,.6,.2,6.9,1.5,f+.12,0x3dffc0); cyl(g,.02,.02,.7,7,2.1,f+.12,0xd8d4ff,4); sign(g,.26,.26,6.9,1.55,f+.23,0,["LoRa"],{bg:"#0d0a22",fg:"#3dffc0",mono:true});
  crate(g,-8.4,0,3.9,1.3,.2); crate(g,-8.2,1.3,3.8,1,.5,0x8a6a40); crate(g,-9.9,0,4.4,1.2,-.1,0x6a4a2a); barrel(g,-11,3.2,0x7a2a6a); solid(g,-9.2,4,1.7); solid(g,-11,3.2,.5); B.cat=[-8.2,2.3,3.8];
  cyl(g,.6,.6,.4,5.6,.6,f+4.2,wallMat(0x8a6a40,"wood"),12).rotation.x=Math.PI/2; cyl(g,.2,.2,.5,5.6,.6,f+4.2,0xff9a3d,8).rotation.x=Math.PI/2; solid(g,5.6,f+4.2,.6);
  blade(g,-7.1,3.3,f,"ESP32","#45e3ff",1.5); poster(g,1.3,1.8,5.6,4.85,f+.06,0,["PRINT","SOLDER","CODE"],"#1a1038",["#ff5cb8","#fff","#45e3ff"]);
  aboard(g,1.2,f+4.9,-.2,["FINISHED","HALF-DONE","AND FAILED","ALL HERE"],"#ff5cb8"); bin(g,3.4,f+1.1);
  place(g,257.14); B.builds=g; }

await step('School');
/* ---------- 7 School */
{ const g=storefront({w:14,h:9.4,d:10,body:0x303e7a,wall:"brick",trim:0x141a36,color:"#7aa8ff",sign:"SCHOOL",int:"school",winBase:"#3050a0",winHot:"#cfe0ff",no:7,mat:0x23306a});
  const f=g.userData.f; wbox(g,3.6,3,3.6,0,9.85+1.5,2.4,wallMat(0x3a4a8e,"brick")); const cn=cone(g,3,1.8,0,13.75,2.4,0x141a36,4); cn.rotation.y=Math.PI/4; cyl(g,.04,.04,1.2,0,15.2,2.4,0x8a86b0,4); ball3(g,.12,0,15.85,2.4,0xF2C230,true);
  const cc=document.createElement("canvas"); cc.width=cc.height=256; const ct=new THREE.CanvasTexture(cc); B.clock={c:cc.getContext("2d"),t:ct};
  const cm=new THREE.Mesh(new THREE.CircleGeometry(1.25,32), new THREE.MeshBasicMaterial({map:ct,fog:false})); cm.position.set(0,11.4,4.23); g.add(cm); torus(g,1.3,.09,0,11.4,4.22,0x141a36,false,28); halo(g,0,11.4,4.8,5,0xcfe0ff,.35);
  box(g,.5,.5,.3,-.9,12.9,4.1,0xF2C230); // bell
  cyl(g,.06,.06,6,8.6,3,3.5,0x8a86b0,5); solid(g,8.6,3.5,.3); B.flag=dyn(box(g,1.6,1,.05,9.45,5.4,3.5,0x7aa8ff,true));
  box(g,3.4,.16,.5,g.userData.door[0],.08,f+1.3,0x4a4480); box(g,3.8,.1,.5,g.userData.door[0],.05,f+1.75,0x4a4480);
  sign(g,3.6,.6,g.userData.door[0]-.2,3.62,f+1.7,0,["ABITUR 2028"],{bg:"#141a36",fg:"#F2C230",border:"#F2C230"});
  // bike rack with bikes, hoop on the side wall, trophy case for the competitions
  for(let i=0;i<4;i++){ torus(g,.4,.04,-8.8-i*.8,.4,f-1,0x8a86b0,false,10).rotation.y=Math.PI/2; } bike(g,-9.2,f-1,0,0x7aa8ff); bike(g,-10.8,f-1,0,0xff5cb8); bike(g,-10,f-1.1,0,0xF2C230); solid(g,-10,f-1,1.5);
  box(g,.1,3.4,.1,8.1,1.7,f-3,0x8a86b0); box(g,1.3,.9,.06,8.1,3.5,f-2.9,0xf4f1ff); box(g,.5,.36,.02,8.1,3.3,f-2.86,0xff7a2e,true); torus(g,.26,.03,8.1,3.1,f-2.55,0xff7a2e,true,12).rotation.x=Math.PI/2; solid(g,8.1,f-3,.25); B.hoopBall=[8.1,f-2.2];
  box(g,1.8,1.9,.6,-4.6,.95,f+4.9,0x1c1838); box(g,1.6,1.1,.5,-4.6,1.25,f+4.95,0xcfe0ff,true).material=ghost(0xcfe0ff,.35); for(let i=0;i<3;i++){ const x=-5.1+i*.5; cyl(g,.1,.06,.2,x,.98,f+4.95,0xF2C230,8,true); cyl(g,.14,.1,.22,x,1.2,f+4.95,0xF2C230,8,true); }
  sign(g,1.6,.46,-4.6,.4,f+5.21,0,["MATHS · 3RD ROUND","ROBOTICS · 3RD PLACE"],{bg:"#0d0a22",fg:["#F2C230","#fff"],mono:true}); halo(g,-4.6,1.3,f+5.2,3,0xF2C230,.3); solid(g,-4.6,f+4.9,1.05);
  // notice board with the nine courses
  sign(g,2,1.5,-5,5.0,f+.06,0,["Q12 · 9 COURSES","MATHS  PHYSICS  PE","GERMAN  ENGLISH","FRENCH  ART","POLITICS  HISTORY"],{bg:"#101632",fg:["#7aa8ff","#fff"],border:"#7aa8ff",mono:true});
  blade(g,-7.1,3.3,f,"SMV","#7aa8ff",1.3); aboard(g,1.6,f+4.9,.2,["LAST YEAR","1.8","GOAL","SUB 2.0"],"#7aa8ff");
  // hopscotch chalk + globe lamps at the steps
  flat(g,1,3.6,-1.5,.02,f+3.4,new THREE.MeshBasicMaterial({transparent:true,map:tex(64,230,(c)=>{ c.strokeStyle="rgba(255,255,255,.55)"; c.lineWidth=3; c.font=`600 22px ${MONO}`; c.fillStyle="rgba(255,255,255,.55)"; c.textAlign="center"; for(let i=0;i<6;i++){ c.strokeRect(8,6+i*37,48,34); c.fillText(String(6-i),32,31+i*37); } })}));
  for(const s of [-1,1]){ const x=g.userData.door[0]+s*2.1; cyl(g,.07,.1,1.6,x,.8,f+1.9,0x1c1838,6); ball3(g,.24,x,1.75,f+1.9,0xeaf2ff,true,1); halo(g,x,1.75,f+1.9,2,0xcfe0ff,.6); solid(g,x,f+1.9,.25); }
  bin(g,7.6,f+2.8);
  place(g,308.57); B.school=g; }
function drawClock(){ const {c,t}=B.clock, d=new Date(), m=128; c.fillStyle="#f4f1ff"; c.beginPath(); c.arc(m,m,m,0,7); c.fill(); c.strokeStyle="#141a36"; c.lineWidth=12; c.beginPath(); c.arc(m,m,m-8,0,7); c.stroke();
  for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; c.lineWidth=i%3?4:9; c.beginPath(); c.moveTo(m+Math.sin(a)*92,m-Math.cos(a)*92); c.lineTo(m+Math.sin(a)*108,m-Math.cos(a)*108); c.stroke(); }
  const hand=(a,l,w)=>{ c.lineWidth=w; c.lineCap="round"; c.beginPath(); c.moveTo(m,m); c.lineTo(m+Math.sin(a)*l,m-Math.cos(a)*l); c.stroke(); };
  hand((d.getHours()%12+d.getMinutes()/60)/12*Math.PI*2,58,13); hand(d.getMinutes()/60*Math.PI*2,88,8); t.needsUpdate=true; }
drawClock(); setInterval(drawClock,20000);

/* ================================================================ station triggers, markers, guide lines */
const markers=[];
STATIONS.forEach(st=>{ const g=B[st.id]; const [dx,dz]=g.userData.door; const p=toWorld(g,dx,dz); st.x=p[0]; st.z=p[1]; const col=new THREE.Color(st.color).getHex();
  const dia=new THREE.Mesh(new THREE.OctahedronGeometry(.5), glowm(col)); const y0=st.id==="think"?2.6:3.45; dia.position.set(st.x,y0,st.z); scene.add(dia);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.5,1.72,40), new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9})); ring.rotation.x=-Math.PI/2; ring.position.set(st.x,st.id==="think"?.2:.16,st.z); scene.add(ring);
  markers.push({dia,ring,y0,st});
  const len=Math.hypot(st.x,st.z), ux=st.x/len, uz=st.z/len, dm=ghost(col,.55);
  for(let r=9;r<len-2.4;r+=2.3){ const m=flat(W,.28,1.1,ux*r,.024,uz*r,dm); m.rotation.order="YXZ"; m.rotation.y=Math.atan2(ux,uz); }
});

await step('Street lamps and trees');
/* ================================================================ street furniture */
function lamp(x,z){ const g=new THREE.Group(); cyl(g,.09,.13,5.2,0,2.6,0,0x1c1838,6); cyl(g,.2,.26,.5,0,.25,0,0x1c1838,6); box(g,1.3,.1,.1,.55,5.15,0,0x1c1838); const b=box(g,.9,.06,.06,.4,4.85,0,0x1c1838); b.rotation.z=.5; box(g,.55,.2,.35,1.1,5.02,0,0xffd9a0,true); box(g,.65,.08,.45,1.1,5.16,0,0x1c1838); halo(g,1.1,4.9,0,3.4,0xffc978,.85);
  // a little banner on every lamp
  box(g,.04,.04,.7,0,4,.35,0x1c1838); const cols=["#45e3ff","#ff5cb8","#F2C230","#3dffc0","#b48cff"]; const ci=Math.abs(Math.round(x+z))%5; sign(g,.6,1.1,.03,3.4,.38,Math.PI/2,[["FLY","BUILD","LEARN","MAKE","THINK"][ci]],{bg:"#14102a",fg:cols[ci]}); sign(g,.6,1.1,-.03,3.4,.38,-Math.PI/2,[["FLY","BUILD","LEARN","MAKE","THINK"][ci]],{bg:"#14102a",fg:cols[ci]});
  g.position.set(x,0,z); g.rotation.y=Math.atan2(-x,-z)-Math.PI/2; W.add(g); const c=Math.cos(g.rotation.y), s=Math.sin(g.rotation.y); pool(W,x+1.1*c,z-1.1*s,9,0xffc978,.3); colliders.circ.push({x,z,r:.3}); return g; }
function tree(x,z,sc,lights){ const g=new THREE.Group(); cyl(g,.18,.26,1.6,0,.8,0,0x3a2a2a,6); ball3(g,1.35,0,2.4,0,0x1e6a5e); ball3(g,.95,.3,3.5,.1,0x279078); ball3(g,.8,-.7,2.9,.3,0x1a5a50); ball3(g,.7,.5,2.5,-.6,0x279078);
  cyl(g,.9,.9,.4,0,.2,0,0x2a2350,8); torus(g,.9,.05,0,.42,0,0x4a4480).rotation.x=Math.PI/2;
  if(lights) for(let i=0;i<9;i++){ const a=i*2.4, y=1.9+i*.24, r=1.25-i*.08; box(g,.09,.09,.09,Math.cos(a)*r,y,Math.sin(a)*r,[0xffc978,0xff5cb8,0x45e3ff][i%3],true); }
  g.position.set(x,0,z); g.scale.setScalar(sc||1); g.rotation.y=x*z; W.add(g); colliders.circ.push({x,z,r:.95*(sc||1)}); }
function bench(x,z,ry){ const g=new THREE.Group(); const wm=wallMat(0x7a5a36,"wood"); for(let i=0;i<3;i++) wbox(g,2.2,.07,.17,0,.55,-.2+i*.2,wm,1); for(let i=0;i<2;i++) wbox(g,2.2,.2,.06,0,.86+i*.26,-.3,wm,1); for(const s of [-1,1]){ box(g,.1,.55,.5,s*.9,.27,0,0x1c1838); box(g,.08,.7,.08,s*.9,.9,-.32,0x1c1838); box(g,.08,.08,.5,s*.98,.76,0,0x1c1838); } g.position.set(x,0,z); g.rotation.y=ry; W.add(g); colliders.circ.push({x,z,r:.9}); }
const gapAngles=[25.7,77.1,128.6,180,231.4,282.9,334.3];
gapAngles.forEach((a,i)=>{ { const r=rad(a); lamp(Math.sin(r)*23.6,-Math.cos(r)*23.6); tree(Math.sin(r)*31,-Math.cos(r)*31,1.25+((i*37)%5)*.08,true); } });

[[14,-36],[-14,-37],[38,-8],[-39,-6],[36,22],[-37,22],[-24,36],[24,37],[0,-41],[42,6],[-43,8],[-8,43],[9,44],[30,-30],[-31,-30]].forEach((p,i)=>tree(p[0],p[1],1.3+(i%3)*.2,i%4===0));
// string lights across the front of the plaza
{ const cols=[0xffc978,0xff5cb8,0x45e3ff,0xF2C230]; const gm=new THREE.SphereGeometry(.11,6,5);
  const span=(a1,a2,r,h)=>{ const p1=[Math.sin(rad(a1))*r,-Math.cos(rad(a1))*r], p2=[Math.sin(rad(a2))*r,-Math.cos(rad(a2))*r]; for(let i=1;i<18;i++){ const t=i/18, m=new THREE.Mesh(gm,glowm(cols[i%4])); m.position.set(p1[0]+(p2[0]-p1[0])*t, h-Math.sin(t*Math.PI)*1.1, p1[1]+(p2[1]-p1[1])*t); W.add(m); if(i<17){ const t2=(i+.5)/18; const w=box(W,.02,.02,Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/18,p1[0]+(p2[0]-p1[0])*t2,h-Math.sin(t2*Math.PI)*1.1+.08,p1[1]+(p2[1]-p1[1])*t2,0x0d0a22,true); w.rotation.y=Math.atan2(p2[0]-p1[0],p2[1]-p1[1]); } } };
  for(let i=0;i<7;i++) span(gapAngles[i],gapAngles[(i+1)%7],23.6,5.1); }
// parked van with roof rack, bay markings and cones
{ const g=new THREE.Group(); box(g,2.1,1.5,4.6,0,1.25,0,0x8fa3b8); box(g,2,.9,1.5,0,2.3,-.9,0x8fa3b8); box(g,2.12,.7,2.4,0,2.25,.9,0x8fa3b8); plane(g,1.7,.7,0,2.3,-1.66,glowm(0x2a4a66)).rotation.y=Math.PI;
  for(const s of [-1,1]){ plane(g,1.1,.6,s*1.07,2.3,-.9,glowm(0x2a4a66)).rotation.y=s*Math.PI/2; box(g,.04,.5,1.6,s*1.07,1.5,.7,0xF2C230,true); box(g,.1,.24,.3,s*1.2,2.1,-1.5,0x1c1838); }
  for(const [x,z] of [[-1,-1.5],[1,-1.5],[-1,1.5],[1,1.5]]){ const w=cyl(g,.42,.42,.3,x,.42,z,0x0d0a22,10); w.rotation.z=Math.PI/2; cyl(g,.2,.2,.32,x,.42,z,0xb8bccb,8).rotation.z=Math.PI/2; }
  box(g,1.7,.06,2.4,0,2.66,.9,0x23203f); for(const s of [-1,1]) box(g,.06,.14,2.4,s*.8,2.72,.9,0x23203f); box(g,1.2,.3,.9,0,2.84,.6,0x23203f); box(g,2.2,.2,.2,0,.55,-2.32,0x23203f); box(g,2.2,.2,.2,0,.55,2.32,0x23203f);
  box(g,.4,.2,.05,-.7,1,-2.32,0xfff2c0,true); box(g,.4,.2,.05,.7,1,-2.32,0xfff2c0,true); halo(g,0,1,-2.9,3,0xfff2c0,.5); box(g,.35,.18,.05,-.75,1.1,2.32,0xff3b4d,true); box(g,.35,.18,.05,.75,1.1,2.32,0xff3b4d,true);
  for(const s of [-1,1]) flat(g,.12,5.6,s*1.7,.02,0,glowm(0xcfc8ff));
  g.position.set(-33.5,0,-7); g.rotation.y=rad(20); W.add(g); colliders.obb.push({x:-33.5,z:-7,ry:g.rotation.y,hw:1.3,hd:2.6,h:3});
  for(const [x,z] of [[-30.8,-4.2],[-31.6,-9.8],[-35.8,-3.4]]){ cone(W,.22,.6,x,.3,z,0xff7a2e,8); box(W,.5,.05,.5,x,.03,z,0xff7a2e); } }

await step('Putting the city together');
/* ================================================================ merge the static world into a handful of meshes */
(function bake(){ W.updateMatrixWorld(true); const groups=new Map();
  W.traverse(o=>{ if(!o.isMesh) return; for(let p=o;p&&p!==W.parent;p=p.parent) if(p.userData.dyn) return; const k=o.material.uuid; if(!groups.has(k)) groups.set(k,[]); groups.get(k).push(o); });
  const v=new THREE.Vector3(), nm=new THREE.Matrix3();
  for(const list of groups.values()){ if(list.length<2) continue; let nv=0, ni=0; for(const m of list){ const g=m.geometry; nv+=g.attributes.position.count; ni+=g.index?g.index.count:g.attributes.position.count; }
    const pos=new Float32Array(nv*3), nor=new Float32Array(nv*3), uv=new Float32Array(nv*2), idx=new (nv>65535?Uint32Array:Uint16Array)(ni); let vo=0, io=0;
    for(const m of list){ const g=m.geometry, p=g.attributes.position, n=g.attributes.normal, u=g.attributes.uv; nm.getNormalMatrix(m.matrixWorld);
      for(let i=0;i<p.count;i++){ const k=(vo+i)*3; v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld); pos[k]=v.x; pos[k+1]=v.y; pos[k+2]=v.z; if(n){ v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize(); nor[k]=v.x; nor[k+1]=v.y; nor[k+2]=v.z; } if(u){ uv[(vo+i)*2]=u.getX(i); uv[(vo+i)*2+1]=u.getY(i); } }
      if(g.index){ const a=g.index.array; for(let i=0;i<a.length;i++) idx[io+i]=a[i]+vo; io+=a.length; } else { for(let i=0;i<p.count;i++) idx[io+i]=vo+i; io+=p.count; }
      vo+=p.count; m.parent.remove(m); }
    const G=new THREE.BufferGeometry(); G.setAttribute("position",new THREE.BufferAttribute(pos,3)); G.setAttribute("normal",new THREE.BufferAttribute(nor,3)); G.setAttribute("uv",new THREE.BufferAttribute(uv,2)); G.setIndex(new THREE.BufferAttribute(idx,1));
    const mesh=new THREE.Mesh(G,list[0].material); mesh.frustumCulled=false; scene.add(mesh); } })();

await step('People, traffic and drones');
/* ================================================================ things that move */
function makeDrone(scale,led,parent){ const g=new THREE.Group(); box(g,.5,.16,.7,0,0,0,0x22203a); box(g,.26,.2,.26,0,.06,.36,0x0d0a22); cyl(g,.07,.07,.06,0,.06,.5,0x7ad9ff,8,true).rotation.x=Math.PI/2; box(g,.3,.12,.4,0,.14,-.08,0x3a5ac8); cyl(g,.015,.015,.4,.12,.3,-.3,0xd8d4ff,4); const props=[];
  for(const [x,z] of [[-.5,-.45],[.5,-.45],[-.5,.45],[.5,.45]]){ const d=torus(g,.3,.05,x,0,z,0xF2C230,false,14); d.rotation.x=Math.PI/2; const a=box(g,.08,.06,Math.hypot(x,z),x/2,-.04,z/2,0x45426a); a.rotation.y=Math.atan2(x,z); cyl(g,.06,.06,.12,x,-.02,z,0x0d0a22,6);
    const p=box(g,.52,.02,.07,x,.05,z,0xd8d4ff,true); props.push(p); }
  halo(g,0,-.05,-.4,1.1,led,.95); g.scale.setScalar(scale); g.userData.props=props; (parent||scene).add(g); return g; }
const buddy=makeDrone(.62,0x45e3ff);
const sky=[makeDrone(1.5,0xff3b4d),makeDrone(1.3,0x3dffc0),makeDrone(1.2,0xF2C230)];
{ const p=toWorld(B.fpv,B.padDrone[0],B.padDrone[1]); const d=makeDrone(1.1,0xF2C230); d.position.set(p[0],.3,p[1]); d.rotation.y=1; B.parked=d; }
// air gates over the hangar for the sky drones
for(let i=0;i<3;i++){ const a=i*2.1+.4, t=torus(scene,2.4,.12,B.fpv.position.x+Math.sin(a)*11,13+i*2.2,B.fpv.position.z+Math.cos(a)*6,[0x45e3ff,0xff5cb8,0xF2C230][i],true,24); t.rotation.y=a; halo(scene,t.position.x,t.position.y,t.position.z,6,[0x45e3ff,0xff5cb8,0xF2C230][i],.2); }

// the player
const meF=figure({shirt:0xF2C230,pants:0x27325c,trim:0xc79a14,hair:0x4a3020,skin:0xf0c39e,pack:true,hood:true,goggles:true}); const me=meF.g; scene.add(me);
const shadow=new THREE.Mesh(new THREE.CircleGeometry(.6,20), new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.42,depthWrite:false})); shadow.rotation.x=-Math.PI/2; scene.add(shadow);

// people: walkers on two loops, plus a few who stay where they belong
const pal=[[0xff5cb8,0x23203f,0x1a1428],[0x45e3ff,0x3a3560,0x6a4a2a],[0xf4f1ff,0x27325c,0xd8a84a],[0x3dffc0,0x1c1838,0x2a1a12],[0xff9a3d,0x2a2548,0x4a3020],[0xb48cff,0x22203f,0x8a3a2a],[0xd0443a,0x3a3560,0x1a1428],[0x7aa8ff,0x1c1838,0xe8d8a8]];
const skins=[0xf0c39e,0xd9a47a,0x9a6a48,0xf6d3b4];
const walkers=[]; for(let i=0;i<3;i++){ const c=pal[i%pal.length]; const f=figure({shirt:c[0],pants:c[1],hair:c[2],skin:skins[i%4],cap:i%3===0?c[0]:null,pack:i%4===1}); f.g.scale.setScalar(.9+((i*7)%5)*.04); scene.add(f.g);
  walkers.push({f,r0:25.2,amp:.5,k:3,a:i*2.1+.4,dir:i%2?1:-1,v:1.7+i*.3,ph:i}); }
function standing(o,parentG,x,z,ry,pose){ const f=figure(o); const p=parentG?toWorld(parentG,x,z):[x,z]; f.g.position.set(p[0],0,p[1]); f.g.rotation.y=(parentG?parentG.rotation.y:0)+ry; scene.add(f.g); colliders.circ.push({x:p[0],z:p[1],r:.5}); if(pose) pose(f); return f; }
const pilot=standing({shirt:0x22203a,pants:0x3a3560,hair:0x1a1428,skin:skins[1],goggles:true,gogglesOn:true},B.fpv,-6.2,B.fpv.userData.f+5.6,-2.2,f=>{ f.armL.rotation.x=f.armR.rotation.x=-1.1; box(f.g,.5,.2,.26,0,1.34,.52,0x1a1428); });
standing({shirt:0xf4f1ff,pants:0x27325c,hair:0x6a4a2a,skin:skins[0]},B.work,-9.4,2.3,3.4,f=>{ f.armR.rotation.x=-1.3; });
standing({shirt:0x7aa8ff,pants:0x1c1838,hair:0x1a1428,skin:skins[2],pack:true},B.school,-8.6,B.school.userData.f+.6,.6);
standing({shirt:0xff5cb8,pants:0x22203f,hair:0xd8a84a,skin:skins[3]},B.builds,-7.6,B.builds.userData.f+1.9,2.6,f=>{ f.armL.rotation.x=-.9; });
// cat on the workshop crates
const cat=new THREE.Group(); { const p=toWorld(B.builds,B.cat[0],B.cat[2]); cat.position.set(p[0],B.cat[1],p[1]); cat.rotation.y=B.builds.rotation.y+.6; scene.add(cat); const c=0x1a1428; box(cat,.3,.3,.56,0,.15,0,c); box(cat,.28,.26,.26,0,.4,.3,c); cone(cat,.07,.14,-.09,.6,.3,c,4); cone(cat,.07,.14,.09,.6,.3,c,4); box(cat,.05,.04,.02,-.07,.42,.435,0xF2C230,true); box(cat,.05,.04,.02,.07,.42,.435,0xF2C230,true); }
const tail=new THREE.Group(); tail.position.set(0,.2,-.28); cat.add(tail); box(tail,.07,.5,.07,0,.25,0,0x1a1428);

// traffic on the ring road
function makeCar(col,van){ const g=new THREE.Group(); const L=van?4.6:3.8; box(g,1.8,.7,L,0,.75,0,col); box(g,1.6,.65,van?L*.78:L*.5,0,1.4,van?-.2:-.2,col); box(g,1.62,.45,van?L*.7:L*.44,0,1.44,-.2,0x1a2a44,true);
  for(const [x,z] of [[-.9,-L*.3],[.9,-L*.3],[-.9,L*.3],[.9,L*.3]]) cyl(g,.36,.36,.26,x,.36,z,0x0d0a22,8).rotation.z=Math.PI/2;
  box(g,.4,.18,.05,-.6,.8,L/2+.02,0xfff2c0,true); box(g,.4,.18,.05,.6,.8,L/2+.02,0xfff2c0,true); box(g,.4,.16,.05,-.6,.85,-L/2-.02,0xff3b4d,true); box(g,.4,.16,.05,.6,.85,-L/2-.02,0xff3b4d,true);
  halo(g,0,.8,L/2+.8,3.4,0xfff2c0,.6); halo(g,0,.85,-L/2-.3,2,0xff3b4d,.5); const pl=pool(g,0,L/2+3.2,7,0xfff2c0,.22); pl.position.y=.03; scene.add(g); return g; }
const cars=[[0xd0443a,0],[0x3a5ac8,0],[0xF2C230,1],[0xe8e8f0,0],[0x1f8a6a,0],[0x8a3ab8,1],[0xff7a2e,0],[0x45426a,0]].map((c,i)=>({g:makeCar(c[0],c[1]),r:i%2?51:54.7,dir:i%2?1:-1,a:i*.83,v:8.5+((i*3)%5)}));

// elevated train
const TR=61.5, TY=9.6; { const ring=new THREE.Mesh(new THREE.RingGeometry(TR-1.5,TR+1.5,120), new THREE.MeshBasicMaterial({color:0x15122e,side:THREE.DoubleSide})); ring.rotation.x=-Math.PI/2; ring.position.y=TY-1.5; scene.add(ring);
  for(const r of [TR-1.5,TR+1.5]){ const t=torus(scene,r,.09,0,TY-1.42,0,r<TR?0xff5cb8:0x45e3ff,true,140); t.rotation.x=Math.PI/2; }
  const pg=new THREE.Group(); scene.add(pg); for(let i=0;i<26;i++){ const a=i/26*Math.PI*2+.06; box(pg,1,TY-1.6,1,Math.sin(a)*TR,(TY-1.6)/2,-Math.cos(a)*TR,glowm(0x1a1640)); box(pg,3.4,.5,1.2,Math.sin(a)*TR,TY-1.8,-Math.cos(a)*TR,glowm(0x1a1640)).rotation.y=-a; } }
const trainTex=tex(256,64,(g)=>{ g.fillStyle="#2a2f52"; g.fillRect(0,0,256,64); g.fillStyle="#F2C230"; g.fillRect(0,46,256,6); g.fillStyle="#ffe9b0"; for(let i=0;i<7;i++) g.fillRect(10+i*35,12,26,24); g.fillStyle="#1a1e3a"; g.fillRect(118,10,4,44); });
const train=[0,1,2,3].map(i=>{ const g=new THREE.Group(); box(g,2.3,2.4,7.4,0,0,0,0x2a2f52,true); for(const s of [-1,1]){ plane(g,7.3,2.3,s*1.16,0,0,new THREE.MeshBasicMaterial({map:trainTex})).rotation.y=s*Math.PI/2; } box(g,2.1,.2,7,0,1.3,0,0x1a1e3a,true); if(i===0){ halo(g,0,-.3,4,4,0xfff2c0,.8); } if(i===3) halo(g,0,-.3,-4,3,0xff3b4d,.7); scene.add(g); return g; });
let trainA=0;

// fireflies / dust in the neon, steam from vents and manholes
const FN=170, fpos=new Float32Array(FN*3), fbase=[]; for(let i=0;i<FN;i++){ const a=rnd()*Math.PI*2, r=4+rnd()*42; fbase.push([Math.sin(a)*r,rnd()*7,Math.cos(a)*r,rnd()*6.28,.2+rnd()*.5]); }
const fgeo=new THREE.BufferGeometry(); fgeo.setAttribute("position",new THREE.BufferAttribute(fpos,3)); const flies=new THREE.Points(fgeo,new THREE.PointsMaterial({size:.22,map:glowTex,color:0xffe2a8,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false})); flies.frustumCulled=false; scene.add(flies);
const steamSrc=MANHOLES.slice(0,3).map(p=>[p[0],.1,p[1]]); { const g=B.work; const c=toWorld(g,B.chimney[0],B.chimney[2]); steamSrc.push([c[0],B.chimney[1],c[1]]); const u=toWorld(g,B.cupSteam[0],B.cupSteam[2]); steamSrc.push([u[0],B.cupSteam[1],u[1]]); }
const steam=[]; for(let i=0;i<15;i++){ const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xc8c0ff,transparent:true,opacity:0,depthWrite:false})); scene.add(s); steam.push({s,src:steamSrc[i%steamSrc.length],age:i/15*3}); }
const hoop={ball:ball3(scene,.24,0,0,0,0xff7a2e,false,1),p:toWorld(B.school,B.hoopBall[0],B.hoopBall[1])};

/* ================================================================ state + UI */
const P={x:0,z:3,y:0,vy:0,heading:Math.PI,speed:0,phase:0};
const cam={yaw:0,pitch:.3,dist:10.5};
const keys={}; let started=false, open=null, active=null, auto=null, autoT=0, lastLook=-9;
const visited=new Set(); let stickV={x:0,y:0};
const hud=$("hud"), promptEl=$("prompt"), toastEl=$("toast"), hint=$("hint"), panel=$("panel");
hint.textContent = TOUCH ? "Left thumb walks and steers · drag to look" : "WASD / arrows walk · Q / E turn · Enter goes in";
let toastT; function toast(t,ms){ toastEl.textContent=t; toastEl.classList.add("on"); clearTimeout(toastT); toastT=setTimeout(()=>toastEl.classList.remove("on"),ms||1800); }
function paneHTML(tb){ return `<section class="pane"><h3>${esc(tb.h)}</h3>`+tb.blocks.map(b=>{ let h="";
    if(b.quote) h+=`<blockquote>“${esc(b.quote)}”</blockquote>`;
    if(b.p) h+=b.p.map(x=>`<p>${esc(x)}</p>`).join("");
    if(b.tags) h+=`<ul class="chips">${b.tags.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
    if(b.list) h+=`<ol class="steps">${b.list.map(x=>`<li><span>${esc(x)}</span></li>`).join("")}</ol>`;
    if(b.rows) h+=`<ul class="tiles">${b.rows.map(r=>`<li><span class="badge">${esc(r[0])}</span><b>${esc(r[1])}</b>${r[2]?`<span class="d">${esc(r[2])}</span>`:""}</li>`).join("")}</ul>`;
    return h; }).join("")+`</section>`; }
$("pkeys").textContent = TOUCH ? "" : "Enter or Esc to leave"; if(TOUCH) $("close").textContent="Close ✕";
$("panel").addEventListener("pointerdown",e=>{ if(e.target===$("panel")) closeStation(); });
function openStation(st){ open=st; panel.style.setProperty("--acc",st.color); $("pk").textContent=st.kick; $("pt").textContent=st.name; $("pl").textContent=st.lead;
  const panes=[]; let links=[]; for(const b of st.blocks){ if(b.links){ links=links.concat(b.links); continue; } if(b.h||!panes.length) panes.push({h:b.h||"In one line",blocks:[b]}); else panes[panes.length-1].blocks.push(b); }
  $("body").className=panes.length<2?"one":(panes.length>4?"three":""); $("body").innerHTML=panes.map(paneHTML).join(""); $("body").scrollTop=0;
  $("plinks").innerHTML=links.map(l=>`<a class="btn" href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])} ↗</a>`).join(" ");
  panel.classList.add("on"); promptEl.classList.remove("on"); closeMap();
  if(!visited.has(st.id)){ visited.add(st.id); $("count").textContent=visited.size+"/"+STATIONS.length; if(visited.size===STATIONS.length) setTimeout(()=>toast("All 7 places found",2600),500); }
  $("pcard").focus({preventScroll:true}); }
function closeStation(){ open=null; panel.classList.remove("on"); canvas.focus({preventScroll:true}); }
$("close").onclick=closeStation; promptEl.onclick=()=>{ if(active) openStation(active); };
function renderPins(){ const Wd=900,m=Wd/2,k=(m-Wd*.065)/WORLD; $("pins").innerHTML=STATIONS.map((s,i)=>{ const left=s.x<-2; return `<button class="pin${left?" l":""}" data-i="${i}" style="left:${(m+s.x*k)/Wd*100}%;top:${(m+s.z*k)/Wd*100}%;--c:${s.color}"><i></i><span>${TOUCH?"":(i+1)+" · "}${esc(s.name)}</span>${visited.has(s.id)?"<em>✓</em>":""}</button>`; }).join(""); }
let mapOpen=false;
function openMap(){ if(!started||open) return; mapOpen=true; renderPins(); drawMap($("mapL").getContext("2d"),900,true); $("bigmap").classList.add("on"); }
function closeMap(){ if(!mapOpen) return; mapOpen=false; $("bigmap").classList.remove("on"); canvas.focus({preventScroll:true}); }
function travel(i){ const st=STATIONS[i]; if(!st||open) return; closeMap(); auto=st; autoT=0; }
$("map").onclick=openMap; $("map").onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); e.stopPropagation(); openMap(); } };
$("mapkeys").textContent = TOUCH ? "" : "  ·  1–7 jump to a place  ·  M or Esc closes";
$("pins").onclick=e=>{ const b=e.target.closest("button"); if(b) travel(+b.dataset.i); };
$("bigmap").addEventListener("pointerdown",e=>{ if(e.target===$("bigmap")) closeMap(); });
// The game has its own address (/me/game/), the two cards have theirs (/me/). Both are this
// same page, so walking in or going back only swaps the address, without a reload.


function toStart(nav){ if(open) closeStation(); closeMap(); for(const k in keys) keys[k]=false; started=false; auto=null; hud.classList.remove("on"); $("start").classList.remove("off"); attract(); if(nav!==true) setUrl(LOBBY_URL,TITLE); else document.title=TITLE; }
$("mStart").onclick=()=>toStart(); $("exit").onclick=()=>toStart();
function start(nav){ if(started) return;
  if(!ready){ wantStart=true; showLoad(); if(nav!==true) setUrl(GAME_URL,"The lobby · "+TITLE); return; } // still loading: cityReady() comes back here
  started=true; camera.clearViewOffset(); resize(); $("start").classList.add("off"); hud.classList.add("on"); canvas.focus({preventScroll:true}); setTimeout(()=>hint.classList.add("off"),12000);
  if(nav!==true) setUrl(GAME_URL,"The lobby · "+TITLE); else document.title="The lobby · "+TITLE; }
$("go").onclick=e=>{ if(e.metaKey||e.ctrlKey||e.shiftKey) return; e.preventDefault(); start(); };
addEventListener("popstate",()=>{ if(!ready) return; const g=location.pathname===GAME_URL; if(g&&!started) start(true); else if(!g&&started) toStart(true); });

addEventListener("keydown",e=>{ const k=e.key.toLowerCase();
  if(!started){ if(k==="enter"||k===" "){ if(document.activeElement===$("skip")) return; e.preventDefault(); start(); } return; }
  if(k==="escape"){ if(open) closeStation(); closeMap(); return; }
  if(k==="backspace"){ e.preventDefault(); toStart(); return; }
  if(!open && k==="m"){ mapOpen?closeMap():openMap(); return; }
  if(!open && k>="1" && k<="7" && !e.ctrlKey && !e.metaKey){ travel(+k-1); return; }
  if(mapOpen){ if(k==="enter" && document.activeElement.classList.contains("pin")) return; if(k==="enter"){ e.preventDefault(); closeMap(); } return; }
  if(open){ if(k==="enter" && document.activeElement.tagName!=="A"){ e.preventDefault(); closeStation(); } return; }
  const onBtn=document.activeElement && document.activeElement.tagName==="BUTTON" && document.activeElement!==promptEl;
  if(k==="enter"){ if(onBtn) return; e.preventDefault(); if(active) openStation(active); return; }
  if(onBtn && k===" ") return;
  if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(k)) e.preventDefault();
  keys[k]=true; if("wasd".includes(k)||k.startsWith("arrow")) auto=null; });
addEventListener("keyup",e=>{ keys[e.key.toLowerCase()]=false; });
addEventListener("blur",()=>{ for(const k in keys) keys[k]=false; });

const stick=$("stick"), knob=stick.firstElementChild; let stickId=null, stickO=null; const looks=new Map();
canvas.addEventListener("pointerdown",e=>{ if(!started) return; if(open){ if(e.pointerType==="touch") closeStation(); else return; }
  closeMap(); canvas.setPointerCapture(e.pointerId);
  if(e.pointerType==="touch" && e.clientX<innerWidth*.45 && stickId===null){ stickId=e.pointerId; stickO={x:e.clientX,y:e.clientY}; stick.style.display="block"; stick.style.left=e.clientX+"px"; stick.style.top=e.clientY+"px"; knob.style.transform=""; auto=null; }
  else looks.set(e.pointerId,{x:e.clientX,y:e.clientY}); });
canvas.addEventListener("pointermove",e=>{ if(e.pointerId===stickId){ let dx=e.clientX-stickO.x, dy=e.clientY-stickO.y; const l=Math.hypot(dx,dy), m=46; if(l>m){ dx*=m/l; dy*=m/l; } knob.style.transform=`translate(${dx}px,${dy}px)`; stickV={x:dx/m,y:-dy/m}; }
  else if(looks.has(e.pointerId)){ const p=looks.get(e.pointerId), k=e.pointerType==="touch"?.0075:.0055; cam.yaw-=(e.clientX-p.x)*k; cam.pitch=Math.max(.06,Math.min(1.15,cam.pitch+(e.clientY-p.y)*k*.8)); p.x=e.clientX; p.y=e.clientY; lastLook=t; } });
const up=e=>{ if(e.pointerId===stickId){ stickId=null; stickV={x:0,y:0}; stick.style.display="none"; } looks.delete(e.pointerId); };
canvas.addEventListener("pointerup",up); canvas.addEventListener("pointercancel",up);
canvas.addEventListener("wheel",e=>{ e.preventDefault(); cam.dist=Math.max(5,Math.min(18,cam.dist+e.deltaY*.01)); },{passive:false});
canvas.addEventListener("contextmenu",e=>e.preventDefault());
$("jump").addEventListener("pointerdown",e=>{ e.preventDefault(); keys[" "]=true; setTimeout(()=>keys[" "]=false,120); });
function resize(){ const w=innerWidth,h=innerHeight; renderer.setSize(w,h,false); camera.aspect=w/h; camera.fov=w<h?72:58; camera.updateProjectionMatrix(); }
function attract(){ if(started) return; const r=$("go").getBoundingClientRect(), w=innerWidth, h=innerHeight; camera.setViewOffset(w,h,w/2-(r.left+r.width/2),h/2-(r.top+r.height*.42),w,h); }
addEventListener("resize",()=>{ resize(); attract(); }); resize(); attract(); setTimeout(attract,400);
function cityReady(){ ready=true; setLoad(1); body.classList.add("city-ready");
  $("maphint").textContent = TOUCH ? "tap for map" : "M · map"; // set here, not earlier: the landing page also reads it as "the city is drawn"
  if(wantStart){ body.classList.add("game"); start(true); requestAnimationFrame(()=>body.classList.remove("game")); }
  requestAnimationFrame(()=>requestAnimationFrame(hideLoad)); }

/* ---------- collisions */
function collide(pr){ const d=Math.hypot(P.x,P.z); if(d>WORLD-pr){ P.x*= (WORLD-pr)/d; P.z*=(WORLD-pr)/d; }
  for(const o of colliders.obb){ if(P.y>o.h) continue; const dx=P.x-o.x, dz=P.z-o.z, c=Math.cos(o.ry), s=Math.sin(o.ry); let lx=dx*c-dz*s, lz=dx*s+dz*c; const px=o.hw+pr-Math.abs(lx), pz=o.hd+pr-Math.abs(lz);
    if(px>0&&pz>0){ if(px<pz) lx+=Math.sign(lx||1)*px; else lz+=Math.sign(lz||1)*pz; P.x=o.x+lx*c+lz*s; P.z=o.z-lx*s+lz*c; } }
  for(const o of colliders.circ){ const dx=P.x-o.x, dz=P.z-o.z, l=Math.hypot(dx,dz), m=o.r+pr; if(l<m&&l>1e-4){ P.x=o.x+dx/l*m; P.z=o.z+dz/l*m; } } }
function inside(x,y,z){ for(const o of colliders.obb){ if(y>o.h+1.2) continue; const dx=x-o.x, dz=z-o.z, c=Math.cos(o.ry), s=Math.sin(o.ry); if(Math.abs(dx*c-dz*s)<o.hw+.4 && Math.abs(dx*s+dz*c)<o.hd+.4) return true; } return false; }

/* ---------- minimap */
const mcS=$("map").getContext("2d");
function drawMap(mc,Wd,big){ const m=Wd/2,k=(m-Wd*.065)/WORLD,u=Wd/248; mc.clearRect(0,0,Wd,Wd); if(big){ mc.fillStyle="rgba(20,17,48,.92)"; mc.beginPath(); mc.arc(m,m,m-2,0,7); mc.fill(); } mc.strokeStyle="rgba(150,130,255,.4)"; mc.lineWidth=big?3:2; mc.beginPath(); mc.arc(m,m,m-Wd*.056,0,7); mc.stroke(); mc.beginPath(); mc.arc(m,m,21*k,0,7); mc.stroke(); if(big){ mc.strokeStyle="#45e3ff"; mc.beginPath(); mc.arc(m,m,2.2*k,0,7); mc.stroke(); for(const s of STATIONS){ mc.strokeStyle=s.color; mc.globalAlpha=.5; mc.setLineDash([8,10]); mc.beginPath(); mc.moveTo(m+s.x*k*.2,m+s.z*k*.2); mc.lineTo(m+s.x*k,m+s.z*k); mc.stroke(); mc.setLineDash([]); mc.globalAlpha=1; } }
  for(const s of STATIONS){ const g=B[s.id]; if(g.userData.w){ mc.save(); mc.translate(m+g.position.x*k,m+g.position.z*k); mc.rotate(-g.rotation.y); mc.fillStyle=s.color; mc.globalAlpha=big?.5:.28; mc.fillRect(-g.userData.w/2*k,-g.userData.d/2*k,g.userData.w*k,g.userData.d*k); mc.restore(); } }
  if(!big) for(const s of STATIONS){ mc.fillStyle=s.color; mc.globalAlpha=visited.has(s.id)?.45:1; mc.beginPath(); mc.arc(m+s.x*k,m+s.z*k,s===active?13:9,0,7); mc.fill(); } mc.globalAlpha=1;
  { const gk=B.think; mc.fillStyle=STATIONS.find(s=>s.id==="think").color; mc.globalAlpha=big?.5:.28; mc.beginPath(); mc.arc(m+gk.position.x*k,m+gk.position.z*k,4.8*k,0,7); mc.fill(); mc.globalAlpha=1; }
  mc.save(); mc.translate(m+P.x*k,m+P.z*k); mc.scale(big?2.2:1,big?2.2:1); mc.rotate(-cam.yaw); mc.fillStyle="#fff"; mc.beginPath(); mc.moveTo(0,-15); mc.lineTo(10,11); mc.lineTo(0,5); mc.lineTo(-10,11); mc.closePath(); mc.fill(); mc.restore(); }

/* ================================================================ loop */
const clock=new THREE.Clock(); const tmp=new THREE.Vector3(); let t=0;
function frame(){ requestAnimationFrame(frame); if(document.hidden) return; const dt=Math.min(.05,clock.getDelta()); t+=dt;
  // input
  let ix=0, iy=0, turn=0;
  if(started && !open && !mapOpen){ ix=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+stickV.x; iy=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)+stickV.y; turn=(keys.q?1:0)-(keys.e?1:0); }
  if(turn){ cam.yaw+=turn*2.1*dt; lastLook=t-1; }
  let mx=0,mz=0, mag=Math.min(1,Math.hypot(ix,iy));
  if(mag>.08){ // auto-rotate: the camera swings round to follow where you steer, unless you are looking around yourself
    if(!turn && looks.size===0 && t-lastLook>.9 && iy>-.3) cam.yaw-=ix*(iy>.2?1.15:.8)*dt;
    const fx=-Math.sin(cam.yaw), fz=-Math.cos(cam.yaw), rx=Math.cos(cam.yaw), rz=-Math.sin(cam.yaw), l=Math.hypot(ix,iy); mx=(rx*ix+fx*iy)/l; mz=(rz*ix+fz*iy)/l; }
  else mag=0;
  let sp=(keys.shift?11.5:7.2)*mag;
  if(auto && !open){ autoT+=dt; const dx=auto.x-P.x, dz=auto.z-P.z, l=Math.hypot(dx,dz); if(l<.7||autoT>9){ const st=auto; auto=null; P.x=st.x; P.z=st.z; openStation(st); } else { mx=dx/l; mz=dz/l; mag=1; sp=12.5; let dy=Math.atan2(-dx,-dz)-cam.yaw; dy=Math.atan2(Math.sin(dy),Math.cos(dy)); cam.yaw+=dy*Math.min(1,dt*2.4); } }
  P.x+=mx*sp*dt; P.z+=mz*sp*dt;
  if(mag>0){ const th=Math.atan2(mx,mz); let d=th-P.heading; d=Math.atan2(Math.sin(d),Math.cos(d)); P.heading+=d*Math.min(1,dt*12); }
  P.speed+=((mag>0?sp:0)-P.speed)*Math.min(1,dt*10);
  if(keys[" "] && P.y===0 && started && !open){ P.vy=8.6; }
  P.vy-=24*dt; P.y+=P.vy*dt; if(P.y<=0){ P.y=0; P.vy=0; }
  collide(.55);
  // avatar
  me.position.set(P.x,P.y,P.z); me.rotation.y=P.heading; P.phase+=P.speed*dt*1.55; const sw=Math.sin(P.phase)*Math.min(1,P.speed/5)*.85;
  if(P.y>0){ meF.legL.rotation.x=.35; meF.legR.rotation.x=-.25; meF.armL.rotation.x=meF.armR.rotation.x=-2.6; } else walkAnim(meF,sw);
  shadow.position.set(P.x,.045,P.z); shadow.scale.setScalar(1/(1+P.y*.35)); follow.position.set(P.x+Math.sin(cam.yaw)*2.6,P.y+4,P.z+Math.cos(cam.yaw)*2.6);
  // station proximity
  let near=null, nd=3.4; if(started) for(const s of STATIONS){ const d=Math.hypot(s.x-P.x,s.z-P.z); if(d<nd){ nd=d; near=s; } }
  if(near!==active){ active=near; if(active && !open){ promptEl.innerHTML=(TOUCH?"":"<kbd>Enter ↵</kbd>")+"Go into "+esc(active.name); promptEl.style.background=active.color; } }
  promptEl.classList.toggle("on",!!active && !open && started);
  for(const m of markers){ m.dia.rotation.y=t*1.6; m.dia.position.y=m.y0+Math.sin(t*2+m.st.angle)*.18; const on=m.st===active; const sc=on?1.25+Math.sin(t*6)*.08:1; m.ring.scale.setScalar(sc); m.ring.material.opacity=on?1:.55+.25*Math.sin(t*2.5+m.st.angle); m.dia.visible=!visited.has(m.st.id)||on; }
  // people
  for(const w of walkers){ const r=w.r0+w.amp*Math.sin(w.k*w.a+w.ph); w.a+=w.dir*w.v/r*dt; const r2=w.r0+w.amp*Math.sin(w.k*w.a+w.ph), x=Math.sin(w.a)*r2, z=-Math.cos(w.a)*r2; const g=w.f.g; const hx=x-g.position.x, hz=z-g.position.z; if(Math.abs(hx)+Math.abs(hz)>1e-5) g.rotation.y=Math.atan2(hx,hz);
    const dp=Math.hypot(x-P.x,z-P.z); g.position.set(x,0,z); walkAnim(w.f,Math.sin(t*w.v*3.4+w.ph)*.6); if(dp<1 && dp>1e-3){ P.x+=(P.x-x)/dp*(1-dp); P.z+=(P.z-z)/dp*(1-dp); } }
  pilot.g.rotation.y+=Math.sin(t*.4)*.002; tail.rotation.x=-.5+Math.sin(t*2.2)*.25; tail.rotation.z=Math.sin(t*1.7)*.5;
  { const ph=(t*.55)%1, bx=hoop.p[0], bz=hoop.p[1]; hoop.ball.position.set(bx,.24+Math.abs(Math.sin(ph*Math.PI))*2.6,bz); }
  // traffic + train
  for(const c of cars){ c.a+=c.dir*c.v/c.r*dt; const x=Math.sin(c.a)*c.r, z=-Math.cos(c.a)*c.r; c.g.position.set(x,0,z); c.g.rotation.y=Math.atan2(c.dir*Math.cos(c.a),c.dir*Math.sin(c.a)); }
  trainA+=11/TR*dt; train.forEach((g,i)=>{ const a=trainA-i*(7.9/TR); g.position.set(Math.sin(a)*TR,TY,-Math.cos(a)*TR); g.rotation.y=Math.atan2(Math.cos(a),Math.sin(a)); });
  // ambient animation
  B.ticker.offset.x=(t*.035)%1; B.gear.rotation.z=t*.5; B.gear2.rotation.z=-t*.94; B.sock.rotation.y=Math.sin(t*.7)*.3; B.aboutBeacon.material.opacity=.5+.5*Math.sin(t*3); B.mast.material.opacity=.5+.5*Math.sin(t*4); B.lora.material.opacity=(t%1.4<.15)?1:.15; B.flag.rotation.y=Math.sin(t*2)*.25;
  { const [h,px,pz]=B.head; h.position.x=px+Math.sin(t*3.1)*.3; h.position.z=pz+Math.cos(t*2.3)*.24; B.spark.position.set(h.position.x,1.38,h.position.z); B.spark.material.opacity=.5+Math.random()*.4; }
  for(const s of spin){ s[0].rotation.y=t*s[1]; if(s[2]) s[0].position.y=s[2]+Math.sin(t*1.6+s[3])*.08; }
  for(const s of flick){ s.material.opacity=(Math.sin(t*37)>.92 && Math.sin(t*1.3)>.6)?.35:1; }
  beacons.forEach((b,i)=>b.material.opacity=.35+.65*Math.max(0,Math.sin(t*2+i*1.7)));
  beams.forEach((b,i)=>{ b.rotation.z=Math.sin(t*.23+i*2)*.6; b.rotation.x=Math.cos(t*.17+i)*.5; }); clouds.rotation.y=t*.004;
  { const a=t*.03; jet.position.set(Math.sin(a)*330,240,Math.cos(a)*330); jetR.position.copy(jet.position); jetR.material.opacity=(t%1.2<.12)?1:0; }
  const hx=B.fpv.position.x, hz=B.fpv.position.z;
  sky.forEach((d,i)=>{ const a=t*(.5+i*.13)+i*2.1, r=9+i*3.5; const x=hx+Math.sin(a)*r, z=hz+Math.sin(a*2)*r*.45+ (i-1)*2, y=11+i*2.2+Math.sin(t*1.3+i)*.8; d.rotation.y=Math.atan2(x-d.position.x,z-d.position.z); d.rotation.z=-Math.cos(a)*.35; d.position.set(x,y,z); for(const p of d.userData.props) p.rotation.y+=dt*60; });
  for(const p of B.parked.userData.props) p.rotation.y+=dt*9;
  { const bx=P.x-Math.sin(P.heading+1.75)*1.55, bz=P.z-Math.cos(P.heading+1.75)*1.55, by=P.y+2.95+Math.sin(t*2.6)*.12, k=Math.min(1,dt*4.5); const ox=buddy.position.x, oz=buddy.position.z;
    buddy.position.x+=(bx-ox)*k; buddy.position.z+=(bz-oz)*k; buddy.position.y+=(by-buddy.position.y)*k; buddy.rotation.y=P.heading; buddy.rotation.x=Math.min(.5,P.speed*.035); for(const p of buddy.userData.props) p.rotation.y+=dt*70; }
  for(let i=0;i<FN;i++){ const b=fbase[i]; fpos[i*3]=b[0]+Math.sin(t*b[4]+b[3])*1.2; fpos[i*3+1]=.4+((b[1]+t*b[4]*.5)%7.5); fpos[i*3+2]=b[2]+Math.cos(t*b[4]*.8+b[3])*1.2; } fgeo.attributes.position.needsUpdate=true;
  for(const s of steam){ s.age+=dt; if(s.age>3){ s.age=0; } const k=s.age/3; s.s.position.set(s.src[0]+Math.sin(s.age*2+s.src[2])*.25,s.src[1]+k*2.6,s.src[2]); const sc=.5+k*1.8; s.s.scale.set(sc,sc,1); s.s.material.opacity=Math.sin(k*Math.PI)*.2; }
  shootT-=dt; if(shootT<0 && !shoot.visible){ shoot.visible=true; const a=Math.random()*Math.PI*2; shoot.position.set(Math.cos(a)*240,170+Math.random()*60,Math.sin(a)*240); shootV.set(-Math.sin(a)*120,-38,Math.cos(a)*120); shoot.lookAt(0,shoot.position.y,0); shoot.rotation.z=(shootV.x*Math.sin(a)-shootV.z*Math.cos(a)>0?1:-1)*-.3; shoot.material.opacity=1; shootT=1.1; }
  else if(shoot.visible){ shoot.position.addScaledVector(shootV,dt); shoot.material.opacity=Math.max(0,shootT/1.1); if(shootT<0){ shoot.visible=false; shootT=4+Math.random()*7; } }
  // camera
  let yaw=cam.yaw, pitch=cam.pitch, dist=cam.dist, tx=P.x, ty=P.y+2.1, tz=P.z;
  if(!started){ yaw=Math.sin(t*.14)*.42; pitch=.2; dist=27; tx=0; ty=5; tz=-8; }
  const cp=Math.cos(pitch), sx=Math.sin(yaw)*cp, sy=Math.sin(pitch), sz=Math.cos(yaw)*cp; let d=dist;
  if(started) for(d=dist; d>2.5; d-=.6){ if(!inside(tx+sx*d,ty+sy*d,tz+sz*d)) break; }
  tmp.set(tx+sx*d, Math.max(.5,ty+sy*d), tz+sz*d); camera.position.lerp(tmp, started?Math.min(1,dt*14):1); camera.lookAt(tx,ty+(started?.3:0),tz);
  if(started) drawMap(mcS,248,false);
  renderer.render(scene,camera);
}
/* ================================================================ first picture
   The graphics card gets the city in portions (shaders, then the painted signs a few at a time),
   so the first picture does not arrive as one long freeze. */
await step("Switching the lights on");
renderer.compile(scene,camera); setLoad(.9); await breathe();
{ const seen=new Set(); scene.traverse(o=>{ for(const m of [].concat(o.material||[])) if(m.map) seen.add(m.map); });
  let i=0, t0=performance.now();
  for(const tx of seen){ renderer.initTexture(tx); i++; if(performance.now()-t0>12){ setLoad(.9+.07*i/seen.size); await breathe(); t0=performance.now(); } } }
setLoad(.97); await breathe();
frame();
cityReady();
}
} // main
})();
