/* Strana Nakit (#nakit): 1) slajd sa fotkama na koži i u kutiji, 2) centriran natpis, 3) kartice kategorija, 4) slajd kao u referentnom videu */
(function(){
  var A=[1,2,3,4].map(function(i){return '/assets/nakit-uvod/s'+[2,3,4,6][i-1]+'.jpg?v=2'});
  var D=[
    {i:1,n:'Ogrlice',d:'Biraj kamen koji nosiš blizu srca.'},
    {i:7,n:'Minđuše',d:'Za dane kad želiš da te vide.'},
    {i:5,n:'Prstenje',d:'Mali krug koji nosiš na ruci.'},
    {i:8,n:'Narukvice',d:'Kamen na tvom zglobu, svaki dan.'}
  ];
  var css=":root{--mjg:clamp(30px,4.4vw,60px);--mjg2:clamp(26px,3.6vw,48px)}"+
  ".mju-off .mju-a,.mju-off .mju-d,.mju-off .mju-t,.mju-off .mju-cap,.mju-off [data-mju-grid]{display:none!important}"+
  ".mju-t .k{cursor:pointer}"+
  ".mju-a{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:#EFE3D6;margin:0}"+
  ".mju-a img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.06);transition:opacity 1.4s ease,transform 7s ease-out}"+
  ".mju-a img.on{opacity:1;transform:scale(1)}"+
  ".mju-dots{position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:center;gap:9px}"+
  ".mju-dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.55);display:block;cursor:pointer;transition:background .3s}"+
  ".mju-dots i.on{background:#fff}"+
  ".mju-t{text-align:center;padding:var(--mjg) 20px calc(var(--mjg) + 8px);color:#1D1A17}"+
  ".mju-t .k{display:inline-block;font:500 11px/1 Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#1D1A17;border-bottom:1px solid #1D1A17;padding-bottom:5px}"+
  ".mju-t .h{margin:14px 0 0;font:400 clamp(40px,6.4vw,84px)/1.05 'Instrument Serif',Georgia,serif;letter-spacing:.03em;text-transform:uppercase;color:#1D1A17}"+
  ".mju-hide{display:none!important}"+
  "html{overflow-x:clip}"+
  ".mju-a,.mju-d,.nk-gw{width:100vw!important;max-width:none!important;margin-left:calc(50% - 50vw)!important;margin-right:0!important}"+
  ".nk-gw{display:none;position:relative;overflow:hidden;background:#E7DCCD;height:calc(960px*var(--gs,1))}"+
  "@media(min-width:861px){.nk-gw{display:block}.mju-a{display:none!important}.nk-gw .gw-txt{left:876px;top:164px}}"+
  ".mju-d{position:relative;width:100%;margin:0}"+
  ".mju-d .vp{position:relative;overflow:hidden;aspect-ratio:16/9;background:#EAD9CB}"+
  ".mju-d .tr{display:flex;height:100%;transition:transform 1s cubic-bezier(.65,0,.35,1)}"+
  ".mju-d .tr img{flex:0 0 100%;width:100%;height:100%;object-fit:cover;display:block;cursor:pointer}"+
  ".mju-cap{text-align:center;margin:var(--mjg2) 0;color:#1D1A17;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 12px}"+
  ".mju-cap b{font:500 12px/1.4 Montserrat,sans-serif;letter-spacing:.3em;text-transform:uppercase}"+
  ".mju-cap span{margin-left:14px;font:300 16px/1.7 Montserrat,sans-serif;color:rgba(29,26,23,.75)}"+
  "@media(max-width:700px){.mju-cap{white-space:normal}.mju-cap b,.mju-cap span{display:block;margin:0}.mju-cap span{margin-top:6px}.mju-a{aspect-ratio:4/3}.mju-d .vp{aspect-ratio:4/3}}";
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  function slide(root,imgs,ms){var cur=0,t;function show(n){cur=(n+imgs.length)%imgs.length;imgs.forEach(function(im,k){im.classList.toggle('on',k==cur)});
    var d=root.querySelectorAll('.mju-dots i');d.forEach(function(x,k){x.classList.toggle('on',k==cur)})}
    function run(){clearInterval(t);t=setInterval(function(){show(cur+1)},ms)}
    root.querySelectorAll('.mju-dots i').forEach(function(x,k){x.onclick=function(){show(k);run()}});show(0);run()}

  function pickCat(name){
    var els=[].slice.call(document.querySelectorAll('*')).filter(function(e){return e.children.length==0&&e.textContent.trim()==name&&!e.closest('.mju-cap')&&!e.closest('.mju-t')});
    for(var i=0;i<els.length;i++){var x=els[i];
      for(var j=0;j<7&&x;j++,x=x.parentElement){
        var k=Object.keys(x).filter(function(q){return q.indexOf('__reactProps')==0})[0];
        if(k&&x[k].onClick&&x.tagName=='DIV'){x[k].onClick();window.scrollTo(0,0);return true}
      }}
    return false}
  function sync(){
    var off=!!document.querySelector('.mjh');
    document.documentElement.classList.toggle('mju-off',off);
    var sec=document.querySelector('.mju-a');sec=sec&&sec.parentElement;
    if(sec)sec.style.paddingTop=off?'':'0px';
  }
  function go(){
    if(!/^#nakit\/?$/.test(location.hash||''))return;
    var h=document.querySelector('h1');if(!h||!/^Nakit$/i.test(h.textContent.trim()))return;
    var wrap=h.parentElement;if(!wrap||wrap.dataset.mju)return;
    var sec=wrap.parentElement;if(!sec)return;
    wrap.dataset.mju='1';
    if(wrap.lastElementChild)wrap.lastElementChild.setAttribute('data-mju-grid','');
    /* stari natpis (eyebrow + h1) se sklanja */
    h.classList.add('mju-hide');if(h.previousElementSibling)h.previousElementSibling.classList.add('mju-hide');
    /* 1) slajd na vrhu */
    var a=document.createElement('div');a.className='mju-a';
    a.innerHTML=A.map(function(s){return '<img src="'+s+'" alt="">'}).join('')+'<div class="mju-dots">'+A.map(function(){return '<i></i>'}).join('')+'</div>';
    var cp=document.createElement('div');cp.className='mju-cap';cp.innerHTML='<b></b><span></span>';
    sec.appendChild(cp);sec.appendChild(a);
    /* hero sa pocetne (galerijski zid) ide dole na desktopu */
    var g=document.createElement('div');g.className='nk-gw';
    g.innerHTML='<div class="gw-s"><img class="gw-bg" src="/hero4/hero-bg.webp?v=5" alt=""><div class="gw-vid"><video src="/hero4/hero-frame2.mp4?v=2" poster="/hero4/hero-poster.webp?v=1" autoplay muted loop playsinline preload="auto"></video></div><div class="gw-txt"><div class="gt-h"><span class="gt-l1">Nakit koji govori</span><span class="gt-l2">i kada <span class="gt-pen">ti ćutiš</span></span></div><div class="gw-btn"><a class="cta"><span class="lbl">Kolekcija</span></a></div></div></div>';
    sec.appendChild(g);
    function gs(){g.style.setProperty('--gs',(g.clientWidth||innerWidth)/1440)}
    gs();addEventListener('resize',gs);
    var gv=g.querySelector('video');gv.muted=true;setInterval(function(){if(innerWidth>860&&gv.paused){var r=gv.play();if(r&&r.catch)r.catch(function(){})}},1500);
    g.querySelector('.cta').onclick=function(){pickCat('Ogrlice')};
    /* 2) centriran natpis */
    var t=document.createElement('div');t.className='mju-t';
    t.innerHTML='<div class="k">Kolekcija</div><h2 class="h">Čarolija detalja</h2>';
    wrap.insertBefore(t,wrap.firstChild);
    /* 4) slajd kao u videu, ispod kartica */
    var d=document.createElement('div');d.className='mju-d';
    d.innerHTML='<div class="vp"><div class="tr">'+D.map(function(x){return '<img src="/assets/nakit-uvod/s'+x.i+'.jpg?v=2" alt="'+x.n+'" data-n="'+x.n+'">'}).join('')+'</div></div>';
    sec.insertBefore(d,wrap);
    slide(a,[].slice.call(a.querySelectorAll('img')),2800);
    var tr=d.querySelector('.tr'),b=cp.querySelector('b'),sp=cp.querySelector('span'),k=0;
    function setD(n){k=(n+D.length)%D.length;tr.style.transform='translateX(-'+(k*100)+'%)';b.textContent=D[k].n;sp.textContent=D[k].d}
    [].slice.call(tr.children).forEach(function(im){im.onclick=function(){pickCat(im.getAttribute('data-n'))}});
    setD(0);setInterval(function(){setD(k+1)},2800);
    t.querySelector('.k').onclick=function(){pickCat('Ogrlice')};
    sync();
  }
  new MutationObserver(function(){go();sync()}).observe(document.documentElement,{childList:true,subtree:true});
  addEventListener('hashchange',function(){setTimeout(go,50)});
  addEventListener('load',go);document.addEventListener('DOMContentLoaded',go);go();
})();
