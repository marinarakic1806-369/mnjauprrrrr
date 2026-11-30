/* Strana Nakit (#nakit): 1) slajd sa fotkama na koži i u kutiji, 2) centriran natpis, 3) kartice kategorija, 4) slajd kao u referentnom videu */
(function(){
  var A=[1,2,3,4].map(function(i){return '/assets/nakit-uvod/s'+[2,3,4,6][i-1]+'.jpg?v=1'});
  var D=[
    {i:1,n:'Ogrlice',d:'Biraj kamen koji nosiš blizu srca.'},
    {i:7,n:'Minđuše',d:'Za dane kad želiš da te vide.'},
    {i:5,n:'Prstenje',d:'Mali krug koji nosiš na ruci.'},
    {i:8,n:'Narukvice',d:'Kamen na tvom zglobu, svaki dan.'}
  ];
  var css=
  ".mju-a{position:relative;width:100%;aspect-ratio:16/7;max-height:74vh;overflow:hidden;background:#EFE3D6}"+
  ".mju-a img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.06);transition:opacity 1.4s ease,transform 7s ease-out}"+
  ".mju-a img.on{opacity:1;transform:scale(1)}"+
  ".mju-dots{position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:center;gap:9px}"+
  ".mju-dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.55);display:block;cursor:pointer;transition:background .3s}"+
  ".mju-dots i.on{background:#fff}"+
  ".mju-t{text-align:center;padding:clamp(36px,6vw,72px) 20px clamp(14px,2.5vw,28px);color:#1D1A17}"+
  ".mju-t .k{font:500 12px/1.4 Montserrat,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#1D1A17}"+
  ".mju-t .h{margin:14px 0 0;font:400 clamp(40px,6.4vw,84px)/1.05 'Instrument Serif',Georgia,serif;letter-spacing:.03em;text-transform:uppercase;color:#1D1A17}"+
  ".mju-hide{display:none!important}"+
  ".mju-d{position:relative;max-width:1180px;margin:clamp(40px,6vw,90px) auto 0;padding:0 20px clamp(40px,6vw,80px)}"+
  ".mju-d .vp{position:relative;overflow:hidden;aspect-ratio:16/9;background:#EAD9CB}"+
  ".mju-d .tr{display:flex;height:100%;transition:transform 1s cubic-bezier(.65,0,.35,1)}"+
  ".mju-d .tr img{flex:0 0 100%;width:100%;height:100%;object-fit:cover;display:block;cursor:pointer}"+
  ".mju-d .cap{text-align:center;margin-top:26px;color:#1D1A17}"+
  ".mju-d .cap b{display:block;font:500 12px/1.4 Montserrat,sans-serif;letter-spacing:.3em;text-transform:uppercase}"+
  ".mju-d .cap span{display:block;margin-top:10px;font:300 16px/1.7 Montserrat,sans-serif;color:rgba(29,26,23,.75)}"+
  ".mju-d .cap a{display:inline-block;margin-top:16px;font:500 11px/1 Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#1D1A17;border-bottom:1px solid #1D1A17;padding-bottom:5px;cursor:pointer}"+
  "@media(max-width:700px){.mju-a{aspect-ratio:4/5;max-height:none}.mju-d{padding:0 0 40px}.mju-d .vp{aspect-ratio:4/3}}";
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  function slide(root,imgs,ms){var cur=0,t;function show(n){cur=(n+imgs.length)%imgs.length;imgs.forEach(function(im,k){im.classList.toggle('on',k==cur)});
    var d=root.querySelectorAll('.mju-dots i');d.forEach(function(x,k){x.classList.toggle('on',k==cur)})}
    function run(){clearInterval(t);t=setInterval(function(){show(cur+1)},ms)}
    root.querySelectorAll('.mju-dots i').forEach(function(x,k){x.onclick=function(){show(k);run()}});show(0);run()}

  function cardClick(name){var els=[].slice.call(document.querySelectorAll('div,a,button')).filter(function(e){
      return e.children.length&&!e.closest('.mju-d')&&/poludrago kamenje/i.test(e.textContent)&&e.textContent.trim().indexOf(name)==0&&e.textContent.length<80});
    if(els.length)els[els.length-1].click()}

  function go(){
    if(!/^#nakit\/?$/.test(location.hash||''))return;
    var h=document.querySelector('h1');if(!h||!/^Nakit$/i.test(h.textContent.trim()))return;
    var wrap=h.parentElement;if(!wrap||wrap.dataset.mju)return;
    var sec=wrap.parentElement;if(!sec)return;
    wrap.dataset.mju='1';
    /* stari natpis (eyebrow + h1) se sklanja */
    h.classList.add('mju-hide');if(h.previousElementSibling)h.previousElementSibling.classList.add('mju-hide');
    /* 1) slajd na vrhu */
    var a=document.createElement('div');a.className='mju-a';
    a.innerHTML=A.map(function(s){return '<img src="'+s+'" alt="">'}).join('')+'<div class="mju-dots">'+A.map(function(){return '<i></i>'}).join('')+'</div>';
    sec.insertBefore(a,wrap);
    /* 2) centriran natpis */
    var t=document.createElement('div');t.className='mju-t';
    t.innerHTML='<div class="k">Poludrago kamenje i hirurški čelik</div><h2 class="h">Čarolija detalja</h2>';
    wrap.insertBefore(t,wrap.firstChild);
    /* 4) slajd kao u videu, ispod kartica */
    var d=document.createElement('div');d.className='mju-d';
    d.innerHTML='<div class="vp"><div class="tr">'+D.map(function(x){return '<img src="/assets/nakit-uvod/s'+x.i+'.jpg?v=1" alt="'+x.n+'" data-n="'+x.n+'">'}).join('')+'</div></div><div class="cap"><b></b><span></span><a>Pogledaj</a></div>';
    sec.appendChild(d);
    slide(a,[].slice.call(a.querySelectorAll('img')),4500);
    var tr=d.querySelector('.tr'),b=d.querySelector('.cap b'),sp=d.querySelector('.cap span'),lk=d.querySelector('.cap a'),k=0;
    function setD(n){k=(n+D.length)%D.length;tr.style.transform='translateX(-'+(k*100)+'%)';b.textContent=D[k].n;sp.textContent=D[k].d}
    lk.onclick=function(){cardClick(D[k].n)};
    [].slice.call(tr.children).forEach(function(im){im.onclick=function(){cardClick(im.getAttribute('data-n'))}});
    setD(0);setInterval(function(){setD(k+1)},4500);
  }
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});
  addEventListener('hashchange',function(){setTimeout(go,50)});
  addEventListener('load',go);document.addEventListener('DOMContentLoaded',go);go();
})();
