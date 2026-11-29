/* Strana proizvoda: čist, svetao izgled (Montserrat), bez zlatnog rama i oznaka,
   slika se uvećava na prelaz mišem, poziv ka /karta/ kao tekst bez okvira. */
(function(){
  var css=
  /* pozadina strane kao na karticama */
  "html.mjluxp,body.mjluxp{background-image:none!important;background-color:#F4EDE2!important}"+
  "body.mjluxp .mj-leopard{display:none!important}"+
  "body.mjluxp [style*=\"background-image\"]:not(img):not(.mjzw){background-image:none!important}"+
  /* dugme Posalji upit: jednostavno, Montserrat */
  "body.mjluxp a.mjbtn,body.mjluxp .mjbtn{border-radius:0!important;background:#1D1A17!important;color:#F4EDE2!important;border:0!important;height:50px!important;padding:0 34px!important;font:500 11px Montserrat,sans-serif!important;letter-spacing:.22em!important;text-transform:uppercase!important}"+
  "body.mjluxp a.mjbtn *{font:inherit!important;letter-spacing:inherit!important;color:inherit!important;text-transform:inherit!important}"+
  /* slika bez rama i senke */
  ".mjzw{overflow:hidden;border:0!important;padding:0!important;box-shadow:none!important;background:#F4EDE2}"+
  ".mjzw img{transition:transform .3s ease;will-change:transform;display:block;width:100%}"+
  ".mjzw.on img{transition:transform .08s linear}"+
  /* tipografija */
  "body.mjluxp .mjkick{font:400 11px Montserrat,sans-serif!important;letter-spacing:.26em!important;text-transform:uppercase;color:rgba(29,26,23,.55)!important}"+
  "body.mjluxp h1{font:400 34px/1.2 Montserrat,sans-serif!important;letter-spacing:.1em!important;text-transform:uppercase;color:#1D1A17!important;margin:0!important}"+
  "body.mjluxp .mjcena{font:400 19px Montserrat,sans-serif!important;letter-spacing:.08em;color:#1D1A17!important}"+
  "body.mjluxp .mjopis{font:300 15px/1.75 Montserrat,sans-serif!important;color:rgba(29,26,23,.78)!important;max-width:460px}"+
  "body.mjluxp .mjtab{border-top:1px solid rgba(29,26,23,.14)!important}"+
  "body.mjluxp .mjtab *{font-family:Montserrat,sans-serif!important}"+
  "body.mjluxp .mjtab>div{border-bottom:1px solid rgba(29,26,23,.09)!important}"+
  /* oznake i zlatni detalji dole */
  "body.mjluxp .mjchips{display:none!important}"+
  ".mjkamlink{display:block;margin-top:4px;font:400 11px Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#1D1A17;text-decoration:none;border-bottom:1px solid rgba(29,26,23,.35);padding-bottom:5px;width:fit-content}"+
  ".mjkamlink:hover{border-color:#1D1A17}"+
  ".mjkamtxt{font:300 14px/1.7 Montserrat,sans-serif;color:rgba(29,26,23,.7);max-width:420px;margin:26px 0 10px}";
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  function proizvod(){
    var P=window.MJ_PRODUCTS;if(!P)return null;
    var h=decodeURIComponent(location.hash||''),m=h.match(/proizvod\/([^\/?#]+)/);
    var id=m?m[1]:(location.pathname.match(/\/nakit\/([^\/]+)\/?$/)||[])[1];
    return id?P.filter(function(x){return x.id==id})[0]:null;
  }

  function go(){
    var p=proizvod();if(!p)return;
    var h1=document.querySelector('h1');if(!h1)return;
    var kol=h1.parentElement;if(!kol)return;

    /* svetla pozadina cele strane */
    document.body.classList.add('mjluxp');document.documentElement.classList.add('mjluxp');
    [document.documentElement,document.body].forEach(function(e){
      e.style.setProperty('background-image','none','important');
      e.style.setProperty('background-color','#F4EDE2','important');
    });
    var sek=kol.parentElement&&kol.parentElement.parentElement;
    if(sek&&!sek.classList.contains('mjlux'))sek.classList.add('mjlux');
    [].slice.call(document.querySelectorAll('.mj-leopard')).forEach(function(e){e.style.display='none'});

    /* dugme Pošalji upit */
    [].slice.call(kol.querySelectorAll('a,button')).forEach(function(b){
      if(/pošalji upit/i.test((b.textContent||'').trim()))b.classList.add('mjbtn');
    });

    /* klase na delove desne kolone */
    [].slice.call(kol.children).forEach(function(c){
      var t=(c.textContent||'').trim();
      if(c.tagName=='H1')return;
      if(/RSD/.test(t)&&t.length<30)c.classList.add('mjcena');
      else if(c.tagName=='P')c.classList.add('mjopis');
      else if(/Materijal|Kamen|Lanac|Privezak/.test(t)&&c.children.length>1)c.classList.add('mjtab');
      else if(c.previousElementSibling==null)c.classList.add('mjkick');
      else if(c.children.length&&c.children.length<4&&t.length<40&&!/Pošalji|upit/i.test(t))c.classList.add('mjchips');
    });

    /* slika: bez rama, uvećanje na prelaz mišem */
    var im=[].slice.call(document.querySelectorAll('img[src*="assets/site/"]')).filter(function(i){
      return i.clientWidth>380 && !i.dataset.mjz;})[0];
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

    /* poziv ka kamenu po natalu, bez okvira */
    var stari=kol.querySelector('.mjkam');if(stari)stari.remove();
    if(!kol.querySelector('.mjkamlink')){
      var kam=(p.kamen||p.stone||'');
      if(kam&&!/čelik/i.test(kam)){
        var t=document.createElement('div');t.className='mjkamtxt';
        t.textContent='Isti komad, drugi kamen. Izaberi energiju koja tvom natalu najviše prija.';
        var a=document.createElement('a');a.className='mjkamlink';a.href='/karta/';a.textContent='Izaberi svoj kamen';
        kol.appendChild(t);kol.appendChild(a);
      }
    }
  }
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',go);go();
  var n=0,iv=setInterval(function(){go();if(++n>60)clearInterval(iv)},250);
  addEventListener('load',go);addEventListener('pageshow',go);addEventListener('hashchange',function(){setTimeout(go,300)});
})();
