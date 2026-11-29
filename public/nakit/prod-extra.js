/* Stranica proizvoda: uvećanje slike na prelaz mišem + poziv "Izaberi svoj kamen" ka /karta/ */
(function(){
  var css=".mjzw{overflow:hidden}"+
  ".mjzw img{transition:transform .25s ease;will-change:transform}"+
  ".mjzw.on img{transition:transform .08s linear}"+
  ".mjkam{margin-top:26px;padding:20px 22px;border:1px solid rgba(197,160,89,.55);background:rgba(255,255,255,.4)}"+
  ".mjkam .t{font:500 11px Montserrat,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#8A6A28}"+
  ".mjkam .d{font:300 16px/1.55 Montserrat,sans-serif;color:#1D1A17;margin:10px 0 14px}"+
  ".mjkam a{display:inline-block;font:500 12px Montserrat,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#1D1A17;text-decoration:none;border-bottom:1px solid #C5A059;padding-bottom:4px}"+
  ".mjkam a:hover{color:#8A6A28}";
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  function proizvod(){
    var P=window.MJ_PRODUCTS;if(!P)return null;
    var h=decodeURIComponent(location.hash||''),m=h.match(/proizvod\/([^\/?#]+)/);
    var id=m?m[1]:(location.pathname.match(/\/nakit\/([^\/]+)\/?$/)||[])[1];
    return id?P.filter(function(x){return x.id==id})[0]:null;
  }

  function zoom(p){
    var im=[].slice.call(document.querySelectorAll('img[src*="assets/site/"]')).filter(function(i){
      return i.clientWidth>380 && !i.dataset.mjz;})[0];
    if(!im)return;
    im.dataset.mjz='1';
    var w=im.parentElement;if(!w)return;
    w.classList.add('mjzw');
    w.addEventListener('mousemove',function(e){
      var r=im.getBoundingClientRect();
      im.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%';
      im.style.transform='scale(2.1)';w.classList.add('on');
    });
    w.addEventListener('mouseleave',function(){im.style.transform='';w.classList.remove('on')});
  }

  function kamen(p){
    if(document.querySelector('.mjkam'))return;
    var kam=(p.kamen||p.stone||'');
    if(!kam||/čelik/i.test(kam))return;
    var h1=document.querySelector('h1');if(!h1)return;
    var kol=h1.parentElement;if(!kol)return;
    var d=document.createElement('div');d.className='mjkam';
    d.innerHTML='<div class="t">Izaberi svoj kamen</div>'+
      '<div class="d">Energiju koja tvom natalu najviše prija. Izračunaj koji element ti nedostaje i koji kamen ti ga vraća.</div>'+
      '<a href="/karta/">Pronađi svoj kamen</a>';
    kol.appendChild(d);
  }

  function go(){
    var p=proizvod();if(!p)return;
    zoom(p);kamen(p);
  }
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',go);go();
  var t=0,iv=setInterval(function(){go();if(++t>60)clearInterval(iv)},250);
  addEventListener('load',go);addEventListener('pageshow',go);addEventListener('hashchange',function(){setTimeout(go,300)});
})();
