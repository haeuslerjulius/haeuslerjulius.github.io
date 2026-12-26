const hd=document.getElementById('hd'),tp=document.getElementById('top'),mn=document.getElementById('mn'),st=()=>hd.classList.toggle('on',!!tp&&scrollY>tp.offsetHeight-80);
addEventListener('scroll',st,{passive:true});st();
const auf=j=>{hd.classList.toggle('auf',j);mn.setAttribute('aria-expanded',j);mn.textContent=j?'Zu':'Menü'};
mn.onclick=()=>auf(!hd.classList.contains('auf'));document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>auf(false)));addEventListener('keydown',e=>{if(e.key=='Escape')auf(false)});
// one colour grows until it is a whole first screen, a second tap gives the four back
const fe=document.getElementById('feld');if(fe)fe.querySelectorAll('button').forEach(b=>b.onclick=()=>{const j=fe.dataset.auf==b.className;fe.dataset.auf=j?'':b.className;fe.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-expanded',!j&&x==b);x.tabIndex=!j&&x!=b?-1:0})});
