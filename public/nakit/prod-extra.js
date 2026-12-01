/* Strana proizvoda: čist, svetao izgled (Montserrat), bez zlatnog rama i oznaka,
   slika se uvećava na prelaz mišem, poziv ka /karta/ kao tekst bez okvira. */
(function(){
  var css=
  /* pozadina strane kao na karticama */
  "html.mjluxp,body.mjluxp{background-image:none!important;background-color:#F4EDE2!important}"+
  "body.mjluxp .mj-leopard{display:none!important}"+
  "body.mjluxp [style*=\"background-image\"]:not(img):not(.mjzw){background-image:none!important}"+
  /* dugme Posalji upit: jednostavno, Montserrat */
  "body.mjluxp a.mjbtn,body.mjluxp .mjbtn{border-radius:0!important;background:#E5D7CC!important;color:#1D1A17!important;border:0!important;height:50px!important;padding:0 34px!important;font:500 11px Montserrat,sans-serif!important;letter-spacing:.22em!important;text-transform:uppercase!important}"+
  "body.mjluxp a.mjbtn *{font:inherit!important;letter-spacing:inherit!important;color:inherit!important;text-transform:inherit!important}"+
  /* slika bez rama i senke */
  ".mjzw{overflow:hidden;border:0!important;padding:0!important;box-shadow:none!important;background:#F4EDE2}"+"body.mjluxp [style*=\"rgba(197, 160, 89\"]{border-color:transparent!important;box-shadow:none!important;padding:0!important}"+
  ".mjzw img{transition:transform .3s ease;will-change:transform;display:block;width:100%}"+
  ".mjzw.on img{transition:transform .08s linear}"+
  /* tipografija */
  "body.mjluxp .mjkick{font:400 11px Montserrat,sans-serif!important;letter-spacing:.26em!important;text-transform:uppercase;color:rgba(29,26,23,.55)!important}"+
  "body.mjluxp h2.mjh2{font:400 34px/1.15 'Instrument Serif',Georgia,serif!important;letter-spacing:.04em!important;text-transform:uppercase;color:#1D1A17!important}"+
  "body.mjluxp h1{font:400 54px/1.1 'Instrument Serif',Georgia,serif!important;letter-spacing:.04em!important;text-transform:uppercase;color:#1D1A17!important;margin:0!important}"+
  "@media (max-width:860px){body.mjluxp h1{font:400 32px/1.12 'Instrument Serif',Georgia,serif!important;letter-spacing:.04em!important}}"+
  "body.mjluxp .mjcena{font:400 19px Montserrat,sans-serif!important;letter-spacing:.08em;color:#1D1A17!important}"+
  "body.mjluxp .mjopis{font:300 17px/1.8 Montserrat,sans-serif!important;color:rgba(29,26,23,.9)!important;max-width:470px}"+
  "body.mjluxp .mjtab{border-top:1px solid rgba(29,26,23,.14)!important}"+
  "body.mjluxp .mjtab *{font-family:Montserrat,sans-serif!important}"+
  "body.mjluxp .mjtab>div{border-bottom:1px solid rgba(29,26,23,.09)!important}"+
  /* oznake i zlatni detalji dole */
  "body.mjluxp .mjchips{display:none!important}"+
  ".mjkamlink{display:block;margin-top:6px;font:500 12px Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#1D1A17;text-decoration:none;border-bottom:1px solid rgba(29,26,23,.55);padding-bottom:5px;width:fit-content}"+
  ".mjkamlink:hover{border-color:#1D1A17}"+
  ".mjkamtxt{font:300 16px/1.75 Montserrat,sans-serif;color:rgba(29,26,23,.88);max-width:420px;margin:26px 0 10px}";
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  function proizvod(){
    var P=window.MJ_PRODUCTS;if(!P)return null;
    var h=decodeURIComponent(location.hash||''),m=h.match(/proizvod\/([^\/?#|]+)/);
    var id=m?m[1]:(location.pathname.match(/\/nakit\/([^\/]+)\/?$/)||[])[1];
    return id?P.filter(function(x){return x.id==id})[0]:null;
  }

  function kontejner(h1){
    var e=h1.parentElement;
    for(var d=0;d<4&&e;d++){
      var t=e.textContent||'';
      if(/RSD/.test(t)&&/Pošalji upit/i.test(t))return e;
      e=e.parentElement;
    }
    return h1.parentElement;
  }

  function go(){
    var p=proizvod();
    if(!p){
      if(document.documentElement.classList.contains('mjluxp')){
        document.body.classList.remove('mjluxp');document.documentElement.classList.remove('mjluxp');
        [document.documentElement,document.body].forEach(function(e){e.style.removeProperty('background-image');e.style.removeProperty('background-color')});
        [].slice.call(document.querySelectorAll('.mj-leopard[data-mjhl]')).forEach(function(e){e.style.display='';e.removeAttribute('data-mjhl')});
      }
      return}
    var h1=document.querySelector('h1');if(!h1)return;
    var kol=kontejner(h1);if(!kol)return;

    /* svetla pozadina cele strane */
    document.body.classList.add('mjluxp');document.documentElement.classList.add('mjluxp');
    [document.documentElement,document.body].forEach(function(e){
      e.style.setProperty('background-image','none','important');
      e.style.setProperty('background-color','#F4EDE2','important');
    });
    [].slice.call(document.querySelectorAll('.mj-leopard')).forEach(function(e){if(e.style.display!=='none'){e.setAttribute('data-mjhl','1');e.style.display='none'}});

    /* dugme Pošalji upit (u glavnom bloku, ne u mreži preporuka) */
    [].slice.call(kol.querySelectorAll('a,button')).forEach(function(b){
      if(!/pošalji upit/i.test((b.textContent||'').trim()))return;
      if(b.closest('.mj-pgrid'))return;
      b.classList.add('mjbtn');
    });

    /* klase na delove opisa */
    [].slice.call(kol.children).forEach(function(c){
      var t=(c.textContent||'').trim();
      if(c.tagName=='H1'||c.classList.contains('mjkamtxt')||c.classList.contains('mjkamlink'))return;
      if(c.classList.contains('mj-pgrid'))return;
      if(/^[\d.,]+\s*RSD$/.test(t))c.classList.add('mjcena');
      else if(c.tagName=='P'&&t.length<300)c.classList.add('mjopis');
      else if(/Materijal/.test(t)&&c.children.length>1)c.classList.add('mjtab');
      else if(/^(Ogrlice|Narukvice|Prstenje|Minđuše|Čelik)(Vatra|Zemlja|Vazduh|Voda)?(Novo|Bestseler|Akcija)?$/i.test(t.replace(/\s+/g,'')))c.classList.add('mjchips');
    });
    var prvi=kol.querySelector('h1');
    if(prvi&&prvi.parentElement){
      var kick=prvi.previousElementSibling;
      if(kick&&(kick.textContent||'').length<60)kick.classList.add('mjkick');
    }

    /* slika: bez rama, uvećanje na prelaz mišem */
    var im=[].slice.call(document.querySelectorAll('img[src*="assets/site/"]')).filter(function(i){
      return i.clientWidth>340 && !i.dataset.mjz && !i.closest('.mj-pgrid');})[0];
    if(im){
      im.dataset.mjz='1';
      var w=im.parentElement;
      if(w){
        w.classList.add('mjzw');
        w.addEventListener('mousemove',function(e){
          var r=im.getBoundingClientRect();
          im.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%';
          im.style.transform='scale(2)';w.classList.add('on');
        });
        w.addEventListener('mouseleave',function(){im.style.transform='';w.classList.remove('on')});
      }
    }

    document.querySelectorAll('h2').forEach(function(h){if(/Mačkice su uzele/i.test(h.textContent))h.classList.add('mjh2');});
    /* poziv ka kamenu po natalu, bez okvira */
    var stari=kol.querySelector('.mjkam');if(stari)stari.remove();
    if(!kol.querySelector('.mjkamlink')){
      var kam=(p.kamen||p.stone||'');
      if(/[A-Za-zČĆŠŽĐčćšžđ]/.test(kam)&&!/čelik/i.test(kam)){
        var tab=kol.querySelector('.mjtab');
        var t2=document.createElement('div');t2.className='mjkamtxt';
        t2.textContent='Isti komad, drugi kamen. Izaberi energiju koja tvom natalu najviše prija.';
        var a=document.createElement('a');a.className='mjkamlink';a.href='/karta/';a.textContent='Izaberi svoj kamen';
        if(tab&&tab.nextSibling){kol.insertBefore(t2,tab.nextSibling);kol.insertBefore(a,t2.nextSibling);}
        else{kol.appendChild(t2);kol.appendChild(a);}
      }
    }
  }

  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',go);go();
  var n=0,iv=setInterval(function(){go();if(++n>60)clearInterval(iv)},250);
  addEventListener('load',go);addEventListener('pageshow',go);addEventListener('hashchange',function(){setTimeout(go,300)});
})();
