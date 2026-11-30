/* Privremeno zatvoren sajt. Marina ulazi preko mnjauprrrrr.com/?ja (pamti se na tom uredjaju). */
(function(){
  var OTVOREN=true; /* 30.11: sajt objavljen. Za ponovno zatvaranje: false */
  if(OTVOREN)return;
  try{
    var q=location.search+location.hash;
    try{var nav=performance.getEntriesByType('navigation')[0];if(nav&&nav.name)q+=' '+nav.name;}catch(e2){}
    if(document.referrer)q+=' '+document.referrer;
    if(/[?&#]ja\b/.test(q)){localStorage.setItem('mj-ja','1');}
    if(/[?&#]zatvori\b/.test(q)){localStorage.removeItem('mj-ja');}
    if(localStorage.getItem('mj-ja')=='1')return;
  }catch(e){}
  /* Blog je otvoren za citanje (29.11), ostatak sajta je i dalje zatvoren. */
  if(/^\/blog(\/|$)/.test(location.pathname))return;
  var s=document.createElement('style');
  s.textContent='html.mj-zz,html.mj-zz body{overflow:hidden!important}html.mj-zz body>*{display:none!important}'+
  '#mj-zz{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;text-align:center;padding:28px;'+
  'background:#EFE5D6 url(/assets/kamen/print.jpg?v=3) 0 0/1100px auto repeat;color:#1D1A17}'+
  '#mj-zz .in{background:rgba(248,243,232,.86);border:1px solid rgba(197,160,89,.5);padding:46px 34px;max-width:520px}'+
  '#mj-zz img{width:72px;height:72px;margin-bottom:18px}'+
  '#mj-zz b{display:block;font:400 42px/1.1 "Instrument Serif",Georgia,serif;letter-spacing:.04em;text-transform:uppercase;margin-bottom:14px}'+
  '#mj-zz p{font:300 15px/1.7 Montserrat,sans-serif;margin:0 0 6px}'+
  '#mj-zz a{color:#8A6A28}';
  document.documentElement.appendChild(s);
  document.documentElement.classList.add('mj-zz');
  function go(){
    if(document.getElementById('mj-zz'))return;
    var d=document.createElement('div');d.id='mj-zz';
    d.innerHTML='<div class="in"><img src="/assets/site/logo.png" alt="Mnjauprrrrr"><b>Uskoro</b>'+
    '<p>Mnjauprrrrr se sređuje. Vraćamo se vrlo brzo.</p>'+
    '<p><a href="https://www.instagram.com/mnjauprrrrrr/">@mnjauprrrrrr</a></p></div>';
    document.documentElement.appendChild(d);
  }
  if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
