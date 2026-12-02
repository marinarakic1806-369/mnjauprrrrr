/* Blog baner, Kristali tipografija, bez pokretnih traka, skript samo u nazivu */
(function(){
  var P=location.pathname;
  var css=document.createElement('style');
  if(/^\/blog\/?(index\.html)?$/.test(location.pathname)){var bc=document.createElement('style');bc.textContent='div[style*="position:sticky;top:110px"],div[style*="position: sticky; top: 110px"],div[style*="aspect-ratio:4/3"],div[style*="aspect-ratio: 4 / 3"]{display:none!important}div[style*="gap:clamp(36px,5vw,80px)"],div[style*="gap: clamp(36px, 5vw, 80px)"]{grid-template-columns:minmax(0,1fr)!important}';document.head.appendChild(bc)}
  if(/\/blog\/(devica|decembar-nebo)\//.test(location.pathname))document.documentElement.classList.add('mj-slike');
  css.textContent='[style*="backdrop-filter: blur(18px)"]>.mj-leopard,[style*="backdrop-filter: blur(18px)"]>div[style*="inset"]:not(:last-child){display:none!important}[style*="backdrop-filter: blur(18px)"][style*="min-width: 260px"]{background:rgba(247,241,232,.74)!important}a.scp0[href="/kamen/"]{display:none!important}a[data-row]>:first-child,a[data-row]>:nth-child(3),a[data-row] img{display:none!important}a[data-row]{grid-template-columns:minmax(0,1fr)!important}html:not(.mj-slike) [data-dc-tpl="76"]{display:none!important}.mj-hide{display:none!important}#mj-omeni{display:block;width:100%;max-width:1440px;margin:0 auto}#mj-omeni img,#mj-omeni picture{display:block;width:100%;height:auto}#mj-zvoni{display:block;text-align:center;margin:40px auto 30px}#mj-zvoni img{display:block;width:min(420px,80%);height:auto;margin:0 auto}#mj-zvoni .mj-zv{margin-top:26px;font:400 clamp(40px,5.5vw,72px)/1 "Instrument Serif",Georgia,serif;letter-spacing:.07em;text-transform:uppercase;color:#1D1A17}#mj-sreca{display:block;width:100%;max-width:1440px;margin:0 auto}#mj-sreca img,#mj-sreca picture{display:block;width:100%;height:auto}#mj-baner,#mj-kbaner{display:block;width:100%;max-width:1440px;margin:0 auto}#mj-baner img,#mj-baner picture,#mj-kbaner img,#mj-kbaner picture{display:block;width:100%;height:auto}';
  var mcss=document.createElement('style');mcss.textContent=".menv-w{position:relative;display:block;width:min(250px,64vw);margin:14px auto 10px}.menv-w img{width:100%!important;margin:0!important;display:block}.menv-m{position:absolute;left:21%;right:21%;top:19%;height:30%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;text-decoration:none;color:#3A2A18}.menv-m b{font:400 22px/1.1 'Instrument Serif',Georgia,serif;letter-spacing:.04em;text-transform:uppercase}.menv-m i{font:500 8.5px/1.3 Montserrat,sans-serif;font-style:normal;letter-spacing:.02em;margin-top:8px;white-space:nowrap}"+"@media (max-width:860px){\ndiv[style*=\"calc(-56px\"]{position:fixed!important;z-index:99!important;background:transparent!important}\ndiv[style*=\"calc(-56px\"]:has(>div[style*=\"scale(1)\"]){background:#F4EDE2!important}\n#mj-baner{margin-top:72px!important}\n.mju-t .h{font-size:30px!important}\n[data-dc-tpl=\"76\"]{display:none!important}\nhtml.mj-onama #mfoot{margin-top:-210px!important}\n[data-menu] a>span:first-child{display:none!important}\n[data-menu] a{grid-template-columns:minmax(0,1fr)!important;text-align:left!important;padding:18px 0!important;border-bottom-color:rgba(197,160,89,.4)!important}\n[data-menu] a>span:last-child>span{font:400 26px/1.1 \"Instrument Serif\",Georgia,serif!important;letter-spacing:.08em!important;text-align:left!important}\n[data-menu]>div:nth-of-type(2)>div:nth-of-type(3)>div:nth-child(2){border-top-color:rgba(197,160,89,.4)!important}\n[data-mcirc]{background:#F4EDE2!important}\n[data-menu] img[data-menv]{width:min(250px,64vw)!important;margin:14px auto 10px!important;animation:none!important}\ndiv[style*=\"z-index: 49\"][style*=\"top: 72px\"]{height:calc(100vh - 72px)!important;background:#F4EDE2!important;align-items:stretch!important;gap:0!important;padding:18px 28px 0!important;overflow:auto}\ndiv[style*=\"z-index: 49\"][style*=\"top: 72px\"]>a{font:400 26px/1 \"Instrument Serif\",Georgia,serif!important;letter-spacing:.08em!important;text-align:left!important;padding:17px 0!important;border-bottom:1px solid rgba(197,160,89,.4)!important}\ndiv[style*=\"z-index: 49\"][style*=\"top: 72px\"]::after{content:\"\";display:block;flex:none;height:230px;margin:18px auto 0;width:100%;background:url(/assets/kamen/koverta-krem.webp) center/contain no-repeat}\n[data-menu] [style*=\"margin-top: auto\"]{display:none!important}\n[data-menu2]>div:nth-of-type(1){background:#F4EDE2!important}\n[data-menu2] .mj-leopard{display:none!important}\n[data-menu2] [style*=\"margin-top: auto\"]{display:none!important}\n[data-menu2] a{grid-template-columns:minmax(0,1fr)!important;text-align:left!important;padding:18px 0!important;border-bottom-color:rgba(197,160,89,.4)!important}\n[data-menu2] a>span:first-child{display:none!important}\n[data-menu2] a>span:last-child>span{font:400 26px/1.1 \"Instrument Serif\",Georgia,serif!important;letter-spacing:.08em!important;text-align:left!important}\n[data-menu2] [style*=\"border-top\"]{border-top-color:rgba(197,160,89,.4)!important}\n[data-menu2] img[data-menv]{width:min(250px,64vw)!important;margin:14px auto 10px!important;animation:none!important}\nhtml,body{overflow-x:clip!important}\nh1:not(.mq-l1){font-size:32px!important;line-height:1.12!important}\nhtml:not(.x) .hb-wrap{display:inline-block!important;margin-top:64px!important}\n\n}@media (min-width:861px){nav[data-dc-tpl=\"10\"]{display:flex!important;justify-content:space-between!important}nav[data-dc-tpl=\"10\"]>div[data-dc-tpl=\"14\"]{margin-left:auto!important;justify-content:flex-end!important}}";(document.head||document.documentElement).appendChild(mcss);
  document.head.appendChild(css);
  function marquees(){
    document.querySelectorAll('div,section').forEach(function(e){
      if(e.dataset.mjnm)return;var a=getComputedStyle(e).animationName;
      if(a&&a.indexOf('marquee')>-1){var band=e.parentElement;band.style.setProperty('display','none','important');e.dataset.mjnm=1}
    });
  }
  function script(){
    document.querySelectorAll('body *').forEach(function(e){
      if(e.children.length||e.dataset.mjsf)return;var t=e.textContent.trim();if(!t)return;
      e.dataset.mjsf=1;var c=getComputedStyle(e),f=c.fontFamily;
      if(!/Corinthia|Great Vibes/i.test(f))return;
      if(/^Mnjauprrrrr$/i.test(t)||e.closest('#mfoot,.mj-logo,.gw-s'))return;
      var fs=parseFloat(c.fontSize)||30;
      e.style.setProperty('font-family',"'Instrument Serif',Georgia,serif",'important');
      e.style.setProperty('font-size',Math.max(16,Math.round(fs*.62))+'px','important');
      e.style.setProperty('font-weight','400','important');
      e.style.setProperty('letter-spacing','.07em','important');
      e.style.setProperty('text-transform','uppercase','important');
      e.style.setProperty('transform','none','important');
    });
  }
  function baner(){
    if(!/^\/blog\/?$/.test(P)||document.getElementById('mj-baner'))return;
    var h=[].slice.call(document.querySelectorAll('h1')).find(function(x){return /svaki\s+dan\s+jedan/i.test(x.textContent)});
    if(!h)return;var sec=h.closest('section')||h.parentElement.parentElement;if(!sec||!sec.parentNode)return;
    var d=document.createElement('div');d.id='mj-baner';d.innerHTML='<picture><source media="(max-width:860px)" srcset="/assets/blog/m-blog.jpg?v=1"><img src="/assets/blog/baner.jpg?v=2" alt="Blog svaki dan uz kaficu: astro"></picture>';
    sec.parentNode.insertBefore(d,sec);
  }
  function srecaDno(){
    if(!document.getElementById('mj-baner')||document.getElementById('mj-sreca'))return;
    var row=document.querySelector('a[data-row]');if(!row)return;var sec=row.closest('section');if(!sec||!sec.parentNode)return;
    var d=document.createElement('div');d.id='mj-sreca';d.className='mj-ban';d.innerHTML='<picture><source media="(max-width:860px)" srcset="/assets/blog/m-sreca.jpg?v=1"><img src="/assets/blog/sreca.jpg" alt="Otvori vrata: sreća voli hrabre"></picture>';
    sec.parentNode.insertBefore(d,sec.nextSibling);
  }
  function onama(){
    var h=[].slice.call(document.querySelectorAll('h1')).find(function(x){return /^o meni$/i.test(x.textContent.trim())});
    if(!h)return;var ar=h.parentElement;if(!ar)return;
    if(!document.getElementById('mj-omeni')){
      var o=document.createElement('div');o.id='mj-omeni';o.innerHTML='<picture><source media="(max-width:860px)" srcset="/assets/blog/m-omeni.jpg?v=1"><img src="/assets/blog/o-meni.jpg?v=2" alt="Ko sam ja: o meni"></picture>';
      var sec=h.closest('section');var top=sec&&sec.parentNode?sec:ar;top.parentNode.insertBefore(o,top);
    }
    [].slice.call(ar.children).forEach(function(c,i){if(c===h||(i<3&&c.tagName==='DIV'))hide(c)});
    var q=[].slice.call(ar.querySelectorAll('p')).find(function(x){return /Jupiiii/.test(x.textContent)});
    if(q)hide(q);
    if(!document.getElementById('mj-zvoni')){
      if(!document.getElementById('mj-zv-css')){var zc=document.createElement('style');zc.id='mj-zv-css';zc.textContent='#mj-zvoni .mj-zt{max-width:640px;margin:34px auto 0;font:400 19px/1.75 Montserrat,Inter,sans-serif;color:#2A2420}#mj-zvoni .mj-zb{display:inline-flex;align-items:center;justify-content:center;margin-top:28px;width:196px;height:52px;border-radius:999px;text-decoration:none;color:#7A5A2C;font:400 14px/1 "Instrument Serif",Georgia,serif;letter-spacing:.14em;text-indent:.14em;text-transform:uppercase;background:linear-gradient(180deg,rgba(255,250,240,.82),rgba(250,240,222,.55) 60%,rgba(255,250,240,.7));box-shadow:0 2px 8px rgba(120,86,30,.16),0 0 14px rgba(232,201,130,.3),inset 0 0 14px 6px rgba(255,255,255,.5),inset 0 1px 1px rgba(255,255,255,.7);transition:transform .3s}#mj-zvoni .mj-zb:hover{transform:scale(1.05)}';document.head.appendChild(zc)}
      var z=document.createElement('div');z.id='mj-zvoni';z.innerHTML='<img src="/assets/blog/zvoni.jpg" alt="Press for jewelry"><div class="mj-zv">Nakit leči.</div><p class="mj-zt">Nakit obožavam i sve vrste sređivanja, uređivanja i kreiranja, to ima veze sa mojim podznakom – Vaga. Ako želiš da znaš više o svom natalu:</p><a class="mj-zb" href="mailto:marina.rakic1806@gmail.com?subject=Ebook">Ebook</a>';
      ar.appendChild(z);
    }
  }
  function kbaner(){
    if(document.getElementById('mj-kbaner'))return;
    var h=[].slice.call(document.querySelectorAll('h1')).find(function(x){return /energija\s+kristala/i.test(x.textContent)});
    if(!h)return;var hero=h.closest('header')||h.closest('section');if(!hero||!hero.parentNode)return;
    var d=document.createElement('div');d.id='mj-kbaner';d.className='mj-ban';d.innerHTML='<img src="/assets/blog/kristali-baner.jpg?v=2" alt="Energija kristala: energetski kutak">';
    hero.parentNode.insertBefore(d,hero);hero.style.setProperty('display','none','important');
  }
  function kamenNazivi(){
    if(!document.getElementById('mj-ws')){var ff=document.createElement('style');ff.id='mj-ws';ff.textContent="@font-face{font-family:'WindSong';font-weight:400;font-display:swap;src:url(/fonts/windsong-latin-400-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC}@font-face{font-family:'WindSong';font-weight:400;font-display:swap;src:url(/fonts/windsong-latin-ext-400-normal.woff2) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF}";document.head.appendChild(ff)}
    document.querySelectorAll('div[style*="bottom: 100%"][style*="margin-bottom: 8px"]').forEach(function(e){
      if(e.dataset.mjw)return;if(e.children.length||!e.closest('article'))return;e.dataset.mjw=1;
      e.style.setProperty('font-family','Montserrat,Inter,sans-serif','important');e.style.setProperty('font-weight','600','important');e.style.setProperty('font-size','15px','important');
      e.style.setProperty('text-transform','uppercase','important');e.style.setProperty('letter-spacing','.16em','important');e.style.setProperty('line-height','1.2','important');e.style.setProperty('margin-bottom','10px','important')});
  }
  function kristali(){
    if(!/^\/kristali\/?$/.test(P))return;
    if(!document.getElementById('mj-kr-css')){var s=document.createElement('style');s.id='mj-kr-css';
      s.textContent='.mj-kr-lead{font:500 18px/1.8 Montserrat,Inter,sans-serif!important;color:#1D1A17!important}.mj-kr-sub{font:700 17px/1.5 Montserrat,Inter,sans-serif!important;color:#1D1A17!important;letter-spacing:.02em!important}.mj-kr-body{font:400 17px/1.85 Montserrat,Inter,sans-serif!important;color:#2f2923!important}';
      document.head.appendChild(s)}
    document.querySelectorAll('body *').forEach(function(e){
      if(e.children.length||e.dataset.mjkr||e.closest('nav,header,#mfoot,footer'))return;var t=e.textContent.trim();if(!t)return;
      var c=getComputedStyle(e),fs=parseFloat(c.fontSize),w=+c.fontWeight,ff=c.fontFamily;
      if(!/Inter|Montserrat/i.test(ff)||fs!==20&&fs!==19)return;
      e.dataset.mjkr=1;
      if(w>=700)e.classList.add('mj-kr-sub');else if(w>=600)e.classList.add('mj-kr-lead');else e.classList.add('mj-kr-body');
    });
  }
  function hide(e){if(e&&!e.classList.contains('mj-hide'))e.classList.add('mj-hide')}
  function cistac(){
    var T=document.body.innerText||'';
    /* 1 min čitanja, Po porudžbini oznaka (žuta) */
    document.querySelectorAll('body *').forEach(function(e){
      if(e.children.length||e.closest('#mfoot'))return;var t=e.textContent.trim();
      if(/^\d+\s*min\.?\s*čitanja$/i.test(t)||/^po porudžbini$/i.test(t)&&e.tagName!=='A')hide(e);
    });
    /* blog lista: brojevi uz filtere, red '32 teksta', veliki brojevi, 'Pročitaj' */
    document.querySelectorAll('button sup').forEach(hide);
    var r=document.querySelector('[data-dc-tpl="63"]>[data-dc-tpl="64"]');if(r&&/tekst/i.test(r.textContent))hide(r);
    document.querySelectorAll('a[data-row]').forEach(function(a){
      if(a.dataset.mjc)return;a.dataset.mjc=1;
      if(a.children[0])hide(a.children[0]);if(a.children[2])hide(a.children[2]);
      a.style.setProperty('grid-template-columns','minmax(0,1fr)','important');
    });
    /* blog: bez 'Stariji tekstovi' i bez drugih slika */
    document.querySelectorAll('body *').forEach(function(e){
      if(e.children.length||e.closest('#mfoot,nav'))return;
      if(/^stariji tekstovi$/i.test(e.textContent.trim())){var sec=e.closest('section')||e.parentElement.parentElement;hide(sec)}
    });
    if(document.getElementById('mj-baner'))document.querySelectorAll('a[data-row] img,a[data-row] picture,[data-dc-tpl] img').forEach(function(i){if(!i.closest('#mj-baner,#mj-sreca,#mfoot,nav'))hide(i)});
    /* blog: bez panela sa slikom, 'Pročitaj' */
    var pn=document.querySelector('[data-dc-tpl="83"]');
    if(pn&&document.getElementById('mj-baner')){hide(pn);var g=pn.parentElement;if(g)g.style.setProperty('grid-template-columns','minmax(0,860px)','important'),g.style.setProperty('justify-content','center','important')}
    document.querySelectorAll('body *').forEach(function(e){
      if(e.children.length||e.closest('#mfoot,nav'))return;
      if(/^pročitaj$/i.test(e.textContent.trim()))hide(e);
    });
    /* blog naslov bliže slici */
    var h=[].slice.call(document.querySelectorAll('h1')).find(function(x){return /svaki\s+dan\s+jedan/i.test(x.textContent)});
    if(h){var hd=h.closest('header');if(hd)hd.style.setProperty('padding-top','28px','important')}
    /* tekst: sadržaj "U ovom tekstu" i brojevi 01, 02.. uz naslove */
    if(/U OVOM TEKSTU/i.test(T)){
      document.querySelectorAll('body *').forEach(function(e){
        if(e.closest('#mfoot,nav'))return;
        if(!e.children.length&&/^0\d$/.test(e.textContent.trim()))hide(e);
        if(e.children.length&&/^U ovom tekstu/i.test(e.textContent.trim())&&e.textContent.length<400)hide(e);
      });
    }
    document.querySelectorAll('aside').forEach(function(a){
      if(a.classList.contains('mj-hide')&&a.parentElement&&!a.parentElement.dataset.mjg){var g=a.parentElement;g.dataset.mjg=1;
        g.style.setProperty('grid-template-columns','minmax(0,720px)','important');g.style.setProperty('justify-content','center','important')}
    });
    document.querySelectorAll('a[href="/kamen/"],a[href$="mnjauprrrrr.com/kamen/"]').forEach(function(a){if(/saznaj/i.test(a.textContent)&&/ne znaš/i.test(a.textContent))hide(a)});
    document.querySelectorAll('body *').forEach(function(e){
      if(e.children.length||e.closest('#mfoot,nav'))return;
      if(/^sledeći\s*→?$/i.test(e.textContent.trim())){var a=e.closest('a');if(a)hide(a)}
    });
  }
  function mobil(){
    document.querySelectorAll('[data-menu] button').forEach(function(b){if(/korpa/i.test(b.textContent))b.style.setProperty('display','none','important')});
    var r3=document.querySelector('div[style*="calc(-56px"]');if(r3&&!r3.hasAttribute('data-menu2'))r3.setAttribute('data-menu2','1');
    var c3=document.querySelector('[data-menu2] img[src*="maca-providna"]');if(c3){c3.setAttribute('data-menv','1');c3.src='/assets/kamen/koverta-krem.webp'}
    document.querySelectorAll('img[data-menv]').forEach(function(im){if(im.parentElement&&im.parentElement.classList.contains('menv-w'))return;var w=document.createElement('span');w.className='menv-w';im.parentNode.insertBefore(w,im);w.appendChild(im);var a=document.createElement('a');a.className='menv-m';a.href='mailto:marina.rakic1806@gmail.com';a.innerHTML='<b>Piši mi</b><i>marina.rakic1806@gmail.com</i>';w.appendChild(a)});
    var c=document.querySelector('img[data-mcat]');if(c){c.removeAttribute('data-mcat');c.setAttribute('data-menv','1');c.src='/assets/kamen/koverta-krem.webp'}
    document.documentElement.classList.toggle('mj-onama',!!document.getElementById('mj-omeni'));
    if(document.getElementById('mj-baner')){var pv=document.querySelector('section[data-screen-label="Kamen za tvoj natal"]');if(pv&&![].slice.call(pv.querySelectorAll('a,h1,h2,button')).some(function(x){return x.offsetHeight>0}))pv.style.setProperty('padding','0','important')}
    if(document.getElementById('mj-baner')){var h=document.querySelector('h1');var hd=h&&h.closest('header');var n=hd&&hd.nextElementSibling;if(n&&n.tagName==='SECTION')n.style.setProperty('background-color','transparent','important')}
  }
  function leoSeam(){
    var h=document.querySelector('header[data-screen-label="Blog naslov"]'),ls=document.querySelector('section[data-screen-label="Lista tekstova"]');
    if(!h||!ls||!document.getElementById('mj-baner'))return;
    var L=ls.offsetHeight;if(!L)return;
    var D=ls.getBoundingClientRect().top-h.getBoundingClientRect().top,T=178.75;
    var y0=((D+(L-T)/2)%T+T)%T;
    h.style.setProperty('background','transparent','important');
    var c=h.firstElementChild;if(!c)return;var a=c.children[0],m=c.children[1];if(!a||!m)return;
    a.style.setProperty('background-position','calc(50% + 130px) '+(y0+T/2).toFixed(2)+'px','important');
    m.style.setProperty('background-position','center '+y0.toFixed(2)+'px','important');
    m.style.setProperty('mask-position','50% '+y0.toFixed(2)+'px','important');
    m.style.setProperty('-webkit-mask-position','50% '+y0.toFixed(2)+'px','important');
  }
  function stale(){
    var hs=[].slice.call(document.querySelectorAll('h1')).map(function(h){return h.textContent.replace(/\s+/g,' ').trim()});
    function has(re){return hs.some(function(t){return re.test(t)})}
    function rm(sel){[].slice.call(document.querySelectorAll(sel)).forEach(function(e){e.remove()})}
    if(!has(/^o meni$/i))rm('#mj-omeni,#mj-zvoni');
    if(!has(/energija\s+kristala/i))rm('#mj-kbaner');
    if(!has(/svaki\s+dan\s+jedan/i))rm('#mj-baner,#mj-sreca');
  }
  function all(){stale();mobil();marquees();script();baner();srecaDno();onama();kbaner();kristali();kamenNazivi();cistac();leoSeam()}
  document.addEventListener('click',function(ev){
    var bl=ev.target&&ev.target.closest&&ev.target.closest('nav a,[data-menu] a,[data-menu2] a,div[style*="z-index: 49"] a');
    if(bl&&/^blog$/i.test((bl.textContent||'').trim())&&![].slice.call(document.querySelectorAll('h1')).some(function(h){return /svaki\s+dan\s+jedan/i.test(h.textContent)})){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();location.href='/blog/';return}
    var a=ev.target&&ev.target.closest&&ev.target.closest('a');if(!a||!document.documentElement.classList.contains('mj-li'))return;var h1=document.querySelector('h1');if(!h1||h1.textContent.trim()!=='Čelik')return;
    if(!a.closest('nav,[data-menu2],div[style*="top: 56px"]'))return;
    var t=(a.textContent||'').trim().toLowerCase();
    if(t==='nakit'||t==='ogrlice'||t==='narukvice'||t==='prstenje'||t==='minđuše'){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();location.href=t==='nakit'?'/nakit/':'/nakit/'}
  },true);
  setInterval(all,1500);all();var P0=location.pathname;(function r(n){all();var need=/^\/blog\/?$/.test(P0)?'mj-baner':/^\/celik\/?$/.test(P0)?'mj-cbaner':'';if(!need||document.getElementById(need)||n>14){if(window.mjReveal)window.mjReveal()}else setTimeout(function(){r(n+1)},120)})(0);setTimeout(function(){all();if(window.mjReveal)window.mjReveal()},350);
  new MutationObserver(function(){setTimeout(all,100)}).observe(document.documentElement,{childList:true,subtree:true});
})();

/* mailto na racunaru: otvori Gmail kad nema mejl programa (dugme E-knjiga, Posalji upit) */
(function(){
  if(window.__mjMail)return;window.__mjMail=1;
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="mailto:"]');
    if(!a||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent))return;
    var m=a.getAttribute('href').replace(/^mailto:/,''),q=m.split('?'),to=q[0],su='',bo='';
    (q[1]||'').split('&').forEach(function(p){var kv=p.split('=');if(kv[0]==='subject')su=kv[1]||'';if(kv[0]==='body')bo=kv[1]||''});
    e.preventDefault();e.stopPropagation();
    window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+to+'&su='+su+'&body='+bo,'_blank');
  },true);
})();
