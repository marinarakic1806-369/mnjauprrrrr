/* Strana Nakit (#nakit): 1) slajd sa fotkama na koži i u kutiji, 2) centriran natpis, 3) kartice kategorija, 4) slajd kao u referentnom videu */
(function(){
  var A=[1,2,3,4].map(function(i){return '/assets/nakit-uvod/s'+[2,3,4,6][i-1]+'.jpg?v=2'});
  var D=[
    {f:'ogrlice',n:'Ogrlice',d:'Biraj kamen koji nosiš blizu srca.'},
    {f:'mindjuse',n:'Minđuše',d:'Za dane kad želiš da te vide.'},
    {f:'prstenje',n:'Prstenje',d:'Mali krug koji nosiš na ruci.'},
    {f:'narukvice',n:'Narukvice',d:'Kamen na tvom zglobu, svaki dan.'}
  ];
  var WD={ogrlice:[396,411,132,'OGRLICE'],mindjuse:[421,405,132,'MINĐUŠE'],prstenje:[448,405,132,'PRSTENJE'],narukvice:[517,405,132,'NARUKVICE']};
  var css=":root{--mjg:clamp(30px,4.4vw,60px);--mjg2:clamp(26px,3.6vw,48px)}"+
  ".mju-off .nk-ek,.mju-off .mju-a,.mju-off .mju-d,.mju-off .mju-t,.mju-off .mju-cap,.mju-off [data-mju-grid]{display:none!important}"+
  ".mju-t .k{cursor:pointer}"+
  ".mju-a{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:#EFE3D6;margin:0}"+
  ".mju-a img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.06);transition:opacity 1.4s ease,transform 7s ease-out}"+
  ".mju-a img.on{opacity:1;transform:scale(1)}"+
  ".mju-dots{position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:center;gap:9px}"+
  ".mju-dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.55);display:block;cursor:pointer;transition:background .3s}"+
  ".mju-dots i.on{background:#fff}"+
  ".mju-t{text-align:center;padding:clamp(18px,2.2vw,32px) 20px calc(var(--mjg) + 8px);color:#1D1A17}.mju-t.t1{padding:clamp(18px,2.2vw,32px) 20px clamp(10px,1.4vw,20px)}.mju-t.t2{padding:clamp(40px,4.5vw,76px) 20px clamp(56px,6vw,96px)}.mju-t.t2 .h{margin:0;font-size:clamp(34px,4.2vw,64px);letter-spacing:.1em;text-indent:.1em;white-space:nowrap}"+
  ".mju-t .k{display:inline-block;font:500 11px/1 Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#1D1A17;border-bottom:1px solid #1D1A17;padding-bottom:5px}"+
  ".mju-t .h{margin:14px 0 0;font:400 clamp(40px,6.4vw,84px)/1.05 'Instrument Serif',Georgia,serif;letter-spacing:.03em;text-transform:uppercase;color:#1D1A17}"+
  ".mju-hide{display:none!important}.mju-d{box-shadow:0 0 0 100vmax #EDE4D8;clip-path:inset(0 -100vmax)}"+
  "html{overflow-x:clip}"+
  ".mju-a,.mju-d,.nk-gw{width:100vw!important;max-width:none!important;margin-left:calc(50% - 50vw)!important;margin-right:0!important}"+
  ".nk-gw{display:none;position:relative;overflow:hidden;background:#E7DCCD;height:calc(960px*var(--gs,1))}"+
  "@media(min-width:861px){html.nk-top nav{box-sizing:border-box!important;width:100vw!important;max-width:none!important;margin-left:calc(50% - 50vw)!important;padding:0 max(60px,calc((100vw - 1440px)/2 + 86px))!important}.nk-gw{display:block}.mju-a{display:none!important}.mju-d{margin-top:0!important}.mju-d .vp{--nkh:min(calc(max(calc(100svh - 91px),520px) * .94),720px);--nkup:0px;aspect-ratio:auto!important;height:calc(max(calc(100svh - 91px),520px) - clamp(60px,20svh,170px));background:#EDE4D8}.mju-d .tr .ts{inset:auto!important;left:50%!important;top:calc(50% - var(--nkup,0px))!important;transform:translate(-50%,-50%)!important;width:calc(var(--nkh) * 16 / 9)!important;height:var(--nkh)!important}}}"+
  "@font-face{font-family:'WindSong';font-style:normal;font-weight:400;font-display:swap;src:url('/fonts/windsong-latin-ext-400-normal.woff2') format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1E9F}"+
  "@font-face{font-family:'WindSong';font-style:normal;font-weight:400;font-display:swap;src:url('/fonts/windsong-latin-400-normal.woff2') format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC}"+
  ".nk-s{position:absolute;left:50%;top:0;width:1440px;height:960px;transform-origin:50% 0;transform:translateX(-50%) scale(var(--gs,1))}"+
  ".nk-bg{position:absolute;left:0;top:0;width:1440px;height:960px;display:block;user-select:none;pointer-events:none}"+
  ".nk-vid{position:absolute;left:29.95%;top:6.8%;width:16.9%;height:34.5%;overflow:hidden;z-index:3;background:#17130f}"+
  ".nk-vid video{display:block;width:100%;height:100%;object-fit:cover}"+
  ".nk-vid::after{content:'';position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 14px 2px rgba(30,20,8,.5),inset 0 7px 12px -5px rgba(0,0,0,.55)}"+
  ".nk-txt{position:absolute;left:830px;width:540px;top:158px;z-index:4;color:#54402F}"+
  ".nk-l1,.nk-l2{display:block;font:400 62px/72px 'Instrument Serif',Georgia,serif;letter-spacing:.01em;text-transform:uppercase;white-space:nowrap}"+
  ".nk-pen{font:400 82px/0 'WindSong',cursive;text-transform:none;letter-spacing:0;margin-left:.22em}"+
  ".nk-btn{margin:44px 0 0 4px}"+
  ".nk-big{font-size:84px;line-height:88px;margin-left:4px}.nk-wl{font-size:68px!important;margin-left:.05em!important;display:block;line-height:.7!important;margin-top:20px}.nk-l2{height:80px}.nk-sm{margin:0 0 0 4px;max-width:470px;font:400 30px/1.4 Montserrat,sans-serif;color:#2A1D14;letter-spacing:.005em}.nk-h,.nk-b{transition:opacity 1.2s ease,filter 1.2s ease,transform 1.2s ease}.nk-b{position:absolute;left:0;top:70px;opacity:0;filter:blur(8px);transform:translateY(12px);pointer-events:none}.nk-b.on{opacity:1;filter:none;transform:none;pointer-events:auto}.nk-h.off{opacity:0;filter:blur(10px);transform:translateY(-10px)}.nk-h .nk-l1,.nk-h .nk-pen{color:#2A1D14}"+
  ".nk-cta{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:136.5px;height:39px;border-radius:999px;cursor:pointer;color:#6B4E1C;background:linear-gradient(180deg,rgba(255,250,240,.82),rgba(250,240,222,.55) 60%,rgba(255,250,240,.7));box-shadow:0 2px 8px rgba(120,86,30,.16),0 0 14px rgba(232,201,130,.3),inset 0 0 14px 6px rgba(255,255,255,.5),inset 0 1px 1px rgba(255,255,255,.7)}"+
  ".nk-gb{position:relative;display:inline-block}.nk-gb canvas{position:absolute;left:-160px;top:-150px;width:calc(100% + 320px);height:calc(100% + 260px);z-index:3;pointer-events:none;filter:blur(4.5px);-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 14%,#000 100%);mask-image:linear-gradient(180deg,transparent 0,#000 14%,#000 100%)}.nk-gb .nk-cta{position:relative;z-index:2;isolation:isolate;transition:transform .3s}.nk-gb .nk-cta:hover{transform:scale(1.05)}.nk-gb .nk-cta.flash{filter:brightness(1.05);box-shadow:0 0 16px 3px rgba(255,251,244,.6),0 2px 8px rgba(120,86,30,.14),inset 0 0 12px 8px rgba(255,250,240,.5)}"+
  ".nk-c{text-align:center;display:flex;flex-direction:column;align-items:center}.nk-c .nk-h{position:static!important;opacity:1!important;filter:none!important;transform:none!important}.nk-ser{display:block;font:400 62px/1.08 'Instrument Serif',Georgia,serif;text-transform:uppercase;letter-spacing:.015em;color:#503A28}.nk-simp{display:block;font:400 58px/1.3 'WindSong',cursive;color:#4A3A2C;white-space:nowrap}.nk-c .nk-btn{margin:58px 0 0!important}"+
  ".nk-gb .nk-cta,.nk-gb .nk-cta.flash{background:none!important;box-shadow:none!important;filter:none!important}.nk-gb .nk-cta.flash .nk-lbl{text-shadow:0 0 10px rgba(255,251,244,.9)}.nk-gb .nk-lbl{padding-bottom:4px;border-bottom:1px solid #2A1D10}"+
  ".nk-lbl{font:400 14px/1.1 'Instrument Serif',Georgia,serif;letter-spacing:.12em;text-indent:.12em;text-transform:uppercase;color:#2A1D10}"+
  ".mju-d{position:relative;width:100%;margin:0}"+
  ".mju-d .vp{position:relative;overflow:hidden;aspect-ratio:16/9;background:#EDE4D8}"+
  ".mju-d .tr{position:relative;display:block;height:100%}"+
  ".mju-d .tr .ts{position:absolute;inset:0;cursor:pointer;opacity:0;transition:opacity 1.2s ease}.mju-d .tr .ts.on{opacity:1}.mju-d .tr .ts img,.mju-d .tr .ts svg{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover}.mju-d .tr .ts svg{overflow:visible}.mju-d .tr .ts svg text{font-family:'Instrument Serif',Georgia,serif;fill:rgb(218,203,184);text-transform:uppercase}.mju-d .tr .ts svg text.l{opacity:0}.mju-d .tr .ts.on svg text.l{animation:lIn 1.3s cubic-bezier(.2,.75,.2,1) both;animation-delay:calc(var(--i)*110ms)}.mju-d .tr .ts.on svg{animation:twBr 5s ease-in-out 2.4s infinite alternate}@keyframes lIn{from{opacity:0;transform:translateX(90px)}to{opacity:1;transform:none}}@keyframes twBr{from{opacity:.78}to{opacity:1}}.nk-ek{position:relative;width:100vw;margin-left:calc(50% - 50vw);min-height:100svh}@media(max-width:860px){.nk-ek{margin-top:-200px}.mju-t.t1{position:relative;top:-44px;z-index:30}}.nk-ek .li-opening{width:100%}.mju-off .nk-ek{display:none!important}html.nk-top aside{box-shadow:none!important}html.nk-top nav{background:rgba(237,228,216,.92)!important;box-shadow:0 0 0 100vmax rgba(237,228,216,.92)!important;clip-path:inset(0 -100vmax)!important;border-bottom:0!important}"+
  ".mju-cap{text-align:center;margin:var(--mjg2) 0;color:#1D1A17;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 12px}"+
  ".mju-cap b{font:500 12px/1.4 Montserrat,sans-serif;letter-spacing:.3em;text-transform:uppercase}"+
  ".mju-cap span{margin-left:14px;font:300 16px/1.7 Montserrat,sans-serif;color:rgba(29,26,23,.75)}"+
  "@media(max-width:860px){html:has([data-menu2]>div[style*=\"scale(1)\"]) .mju-a,html:has([data-menu2]>div[style*=\"scale(1)\"]) .mju-d,html:has([data-menu2]>div[style*=\"scale(1)\"]) .mju-cap,html:has([data-menu2]>div[style*=\"scale(1)\"]) .nk-ek{visibility:hidden!important}html.nk-ph .mju-t.t2,html.nk-ph [data-mju-grid]{display:none!important}.nk-kb{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);z-index:5;font:500 13px/1 Montserrat,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#1D1A17;text-decoration:none;border-bottom:1px solid #1D1A17;padding-bottom:5px;cursor:pointer}.mju-d .vp{position:relative}html.nk-ph .mju-t.t1{display:none!important}html.nk-ph .mju-a{margin-top:0}html.nk-ph .mju-cap{padding-top:18px;padding-bottom:20px}html.nk-ph .nk-ek{margin-top:-130px!important}html.nk-ph [data-mju-grid]{grid-template-columns:1fr!important;gap:18px!important}}"+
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
  window.__mjPick=pickCat;
  function sync(){
    var off=!!document.querySelector('.mjh');
    document.documentElement.classList.toggle('mju-off',off);
    document.documentElement.classList.toggle('nk-top',!!document.querySelector('.mju-a'));
    var sec=document.querySelector('.mju-a');sec=sec&&sec.parentElement;
    if(sec)sec.style.paddingTop=off?'':'0px';
  }
  function go(){
    if(!/^#nakit\/?$/.test(location.hash||''))return;
    var h=document.querySelector('h1');if(!h||!/^Nakit$/i.test(h.textContent.trim()))return;
    var wrap=h.parentElement;if(!wrap||wrap.dataset.mju)return;
    var sec=wrap.parentElement;if(!sec)return;
    wrap.dataset.mju='1';
    sec.style.setProperty('overflow','visible','important');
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
    g.innerHTML='<div class="nk-s"><img class="nk-bg" src="/hero4/hero-bg.webp?v=5" alt=""><div class="nk-vid"><video src="/hero4/hero-frame2.mp4?v=2" poster="/hero4/hero-poster.webp?v=1" autoplay muted loop playsinline preload="auto"></video></div><div class="nk-txt nk-c"><div class="nk-h"><span class="nk-simp">Simplicity</span></div><div class="nk-btn"><div class="nk-gb" id="nkgb"><canvas id="nkgc" aria-hidden="true"></canvas><a class="nk-cta"><span class="nk-lbl">Istraži</span></a></div></div></div></div>';
    sec.appendChild(g);
    function gs(){g.style.setProperty('--gs',(g.clientWidth||innerWidth)/1440)}
    gs();addEventListener('resize',gs);
    var gv=g.querySelector('video');gv.muted=true;setInterval(function(){if(innerWidth>860&&gv.paused){var r=gv.play();if(r&&r.catch)r.catch(function(){})}},1500);
    g.querySelector('.nk-cta').onclick=function(){if(!pickCat('Narukvice'))location.href='/nakit/narukvice/'};
    /* 2) centriran natpis */
    var t=document.createElement('div');t.className='mju-t';
    t.className='mju-t t1';t.innerHTML='<div class="k">Kolekcija</div>';
    var t2=document.createElement('div');t2.className='mju-t t2';t2.innerHTML='<h2 class="h">Kolekcija nakita</h2>';
    wrap.insertBefore(t,wrap.firstChild);
    var ek=document.createElement('section');ek.className='nk-ek';t.after(ek);ek.after(t2);
    for(var an=ek.parentElement;an&&an.id!=='root'&&an!==document.body;an=an.parentElement){var cs=getComputedStyle(an);if(/hidden|auto|scroll/.test(cs.overflowX+' '+cs.overflowY))an.style.setProperty('overflow','clip','important')}
    (function(){var ld=false;function mnt(){var h=document.createElement('div');ek.appendChild(h);window.MJKoverta.mount(h)}
      function chk(){if(ld||!ek.isConnected)return;var r=ek.getBoundingClientRect();if(r.top<innerHeight+800&&r.bottom>-800){ld=true;removeEventListener('scroll',chk);clearInterval(iv);
        if(window.MJKoverta)mnt();else{var sc=document.createElement('script');sc.src='/nakit/koverta.js?v=34';sc.onload=mnt;document.head.appendChild(sc)}}}
      var iv=setInterval(chk,700);addEventListener('scroll',chk,{passive:true});chk()})();
    /* 4) slajd kao u videu, ispod kartica */
    var d=document.createElement('div');d.className='mju-d';
    d.innerHTML='<div class="vp"><div class="tr">'+D.map(function(x){var w=WD[x.f];return '<div class="ts" data-n="'+x.n+'"><svg class="tw" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><text x="640" y="'+w[1]+'" text-anchor="middle" font-size="'+w[2]+'" textLength="'+w[0]+'" lengthAdjust="spacing">'+w[3]+'</text></svg><img src="/assets/nakit-uvod/jw-'+x.f+'.png?v=3" alt="'+x.n+'"></div>'}).join('')+'</div></div>';
    sec.insertBefore(d,wrap);
    if(innerWidth<=860){sec.insertBefore(a,d);sec.insertBefore(cp,d);sec.appendChild(d);document.documentElement.classList.add('nk-ph');var kb=document.createElement('a');kb.className='nk-kb';kb.textContent='Kolekcija';kb.href='#nakit';kb.onclick=function(ev){ev.preventDefault();ev.stopPropagation();if(!pickCat('Ogrlice'))location.href='/nakit/ogrlice/'};d.querySelector('.vp').appendChild(kb)}
    (function(){function run(n){var left=0;d.querySelectorAll('svg.tw').forEach(function(sv){var t=sv.querySelector('text');if(!t)return;var str=t.textContent,xs=[];
        try{for(var i=0;i<str.length;i++)xs.push(t.getStartPositionOfChar(i).x)}catch(e){left++;return}
        if(xs.length<2||xs[xs.length-1]<=xs[0]){left++;return}
        for(var i=0;i<str.length;i++){var c=document.createElementNS('http://www.w3.org/2000/svg','text');c.setAttribute('class','l');c.setAttribute('x',xs[i]);c.setAttribute('y',t.getAttribute('y'));c.setAttribute('font-size',t.getAttribute('font-size'));c.style.setProperty('--i',i);c.textContent=str[i];sv.appendChild(c)}
        t.remove()});
      if(left&&n<8)setTimeout(function(){run(n+1)},800)}
      var go2=function(){run(0)};if(document.fonts&&document.fonts.load)document.fonts.load("132px 'Instrument Serif'").then(go2,go2);else go2()})();
    slide(a,[].slice.call(a.querySelectorAll('img')),2800);
    var tr=d.querySelector('.tr'),b=cp.querySelector('b'),sp=cp.querySelector('span'),k=0;
    function setD(n){k=(n+D.length)%D.length;[].slice.call(tr.children).forEach(function(im,j){im.classList.toggle('on',j==k)});b.textContent=D[k].n;sp.textContent=D[k].d}
    [].slice.call(tr.children).forEach(function(im){im.onclick=function(){pickCat(im.getAttribute('data-n'))}});
    setD(0);setInterval(function(){setD(k+1)},2800);
    t.querySelector('.k').onclick=function(){pickCat('Ogrlice')};
    sync();
  }
  new MutationObserver(function(){go();sync()}).observe(document.documentElement,{childList:true,subtree:true});
  addEventListener('hashchange',function(){setTimeout(go,50)});
  addEventListener('load',go);document.addEventListener('DOMContentLoaded',go);go();
})();
(function(){
  /* dim-zmija: ulazi odozgo sa desne strane, racva se u vise tragova, pravi osmicu oko dugmeta, ulazi u dugme (dugme blinkne), izlazi i uvija se sa druge strane */
  var L=160,T=150;                       /* ivice canvas-a oko dugmeta (mora da se poklapa sa CSS) */
  var gb,gc,gx,cta,W=0,H=0,bw=0,bh=0,start=0,last=0,ptr=null,ptrT=0,F=null,inside=false,flashT=0,lastFl=0;
  /* putanja u jedinicama sirine (w) i visine (h) dugmeta, od centra */
  var WP=[[1.25,-2.6],[0.95,-1.7],[0.6,-0.95],[0.2,-0.3],[-0.3,0.4],[-0.8,0.85],[-1.05,0.05],[-0.75,-0.85],[-0.2,-0.5],[0.1,0.05],[0.6,0.8],[1.05,0.1],[0.75,-0.85],[0.15,-0.55],[-0.2,0.0],[-0.6,0.6],[-0.9,0.1],[-0.6,-0.7],[-0.1,-0.3],[0.3,0.2],[0.8,0.9],[1.1,0.3]];
  var DUR=7, PAUSE=1.2;
  function cr(p0,p1,p2,p3,u){var u2=u*u,u3=u2*u;return .5*((2*p1)+(-p0+p2)*u+(2*p0-5*p1+4*p2-p3)*u2+(-p0+3*p1-3*p2+p3)*u3)}
  function at(s){                         /* s u [0,1) */
    var n=WP.length-1,f=Math.max(0,Math.min(.9999,s))*n,i=Math.floor(f),u=f-i;
    var P=function(k){return WP[Math.max(0,Math.min(n,k))]};
    return {x:bw*cr(P(i-1)[0],P(i)[0],P(i+1)[0],P(i+2)[0],u),y:bh*cr(P(i-1)[1],P(i)[1],P(i+1)[1],P(i+2)[1],u)}
  }
  function size(){var w=gc.offsetWidth,h=gc.offsetHeight,d=Math.min(2,devicePixelRatio||1);bw=cta.offsetWidth;bh=cta.offsetHeight;if(w===W&&h===H)return;W=w;H=h;gc.width=Math.round(w*d);gc.height=Math.round(h*d);gx.setTransform(d,0,0,d,0,0)}
  function tick(now){
    requestAnimationFrame(tick);
    if(innerWidth<=860)return;
    gb=document.getElementById('nkgb');gc=document.getElementById('nkgc');cta=gb&&gb.querySelector('.nk-cta');
    if(!gb||!gc||!cta)return;
    if(!gx||gx.canvas!==gc){
      gx=gc.getContext('2d');W=H=0;F=null;start=now;
      gb.addEventListener('pointermove',function(e){var r=gc.getBoundingClientRect();ptr={x:(e.clientX-r.left)*(gc.offsetWidth/r.width),y:(e.clientY-r.top)*(gc.offsetHeight/r.height)};ptrT=performance.now()})
    }
    var dt=Math.min(50,now-last);last=now;size();if(!W)return;
    var cx=L+bw/2,cy=T+bh/2,tx,ty,live=false;
    gx.globalCompositeOperation='destination-out';gx.fillStyle='rgba(0,0,0,'+Math.min(1,0.026*dt/16.7).toFixed(3)+')';gx.fillRect(0,0,W,H);
    if(ptr&&now-ptrT<1500){tx=ptr.x;ty=ptr.y;live=true}
    else{
      var ph=((now-start)/1000)%(DUR+PAUSE);
      if(ph<DUR){var q=at(ph/DUR);tx=cx+q.x;ty=cy+q.y;live=true}
    }
    if(!F)F=[0,1,2].map(function(){return {x:cx+bw*1.25,y:cy-bh*2.6,px:0,py:0,ok:false}});
    var rates=[.26,.17,.11],wid=[26,34,22],al=[.34,.22,.18];
    if(live){
      for(var i=0;i<3;i++){
        var f=F[i];f.px=f.x;f.py=f.y;
        var ox=i===0?0:(i===1?-bw*0.07:bw*0.06),oy=i===0?0:(i===1?bh*0.12:-bh*0.1);
        f.x+=(tx+ox-f.x)*rates[i];f.y+=(ty+oy-f.y)*rates[i];
        if(!f.ok){f.px=f.x;f.py=f.y;f.ok=true}
        gx.globalCompositeOperation='source-over';gx.lineCap='round';gx.lineJoin='round';
        gx.beginPath();gx.moveTo(f.px,f.py);gx.lineTo(f.x,f.y);
        gx.strokeStyle='rgba(226,206,160,'+al[i]+')';gx.lineWidth=wid[i];gx.stroke();
        if(i===0){gx.strokeStyle='rgba(252,244,224,.45)';gx.lineWidth=10;gx.stroke()}
      }
      var hx=F[0].x-L,hy=F[0].y-T,nowIn=hx>bw*0.05&&hx<bw*0.95&&hy>bh*0.1&&hy<bh*0.9;
      if(nowIn&&!inside&&now-lastFl>3500){lastFl=now;cta.classList.add('flash');clearTimeout(flashT);flashT=setTimeout(function(){cta.classList.remove('flash')},420)}
      inside=nowIn
    }else{F.forEach(function(f){f.ok=false;f.x=cx+bw*1.25;f.y=cy-bh*2.6})}
  }
  if(!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))requestAnimationFrame(tick);
})();
(function(){var ph=0;function step(){var h=document.querySelector('.nk-h'),b=document.querySelector('.nk-b');if(!h||!b)return;if(ph===0){h.classList.add('off');setTimeout(function(){b.classList.add('on')},900)}else{b.classList.remove('on');setTimeout(function(){h.classList.remove('off')},900)}ph=1-ph}})();
