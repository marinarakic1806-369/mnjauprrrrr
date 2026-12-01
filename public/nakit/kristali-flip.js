/* Kristali: kartica koja se okreće (gore tekst, dole slika), kamen se bira iz natpisa iznad */
(function(){
  var T=1500; // brzina okretanja (ms), sporije nego originalnih 750
  var css=document.createElement('style');
  css.textContent=[
    'html.mjkf article.stone,html.mjkf .mj-k-raw{display:none!important}',
    'nav.chips a{cursor:pointer}',
    'nav.chips a.kfon{color:#8A6A28!important;box-shadow:inset 0 -1px 0 #C5A059}',
    '#mjkf{--kft:200px;--kfb:200px;position:relative;width:780px;max-width:100%;margin:46px 0 110px;font-family:Montserrat,Inter,sans-serif;color:#1D1A17}',
    '#mjkf .kf-card{position:relative;height:calc(var(--kft) + var(--kfb));perspective:4200px;overflow:hidden;outline:1px solid rgba(197,160,89,.75);outline-offset:10px;box-shadow:0 18px 40px rgba(60,40,10,.14)}',
    '#mjkf .kf-l{position:absolute;left:0;width:100%;overflow:hidden;backface-visibility:hidden;background:#F4EDE2}',
    '#mjkf .kf-top,#mjkf .kf-otop{top:0;height:var(--kft);transform-origin:bottom}',
    '#mjkf .kf-bot,#mjkf .kf-obot{bottom:0;height:var(--kfb);transform-origin:top}',
    '#mjkf .kf-otop{z-index:3}#mjkf .kf-obot{z-index:4}',
    '#mjkf .kf-face{position:absolute;left:0;width:100%;height:calc(var(--kft) + var(--kfb));display:grid;grid-template-columns:1fr 340px}',
    '#mjkf .kf-top .kf-face,#mjkf .kf-otop .kf-face{top:0}',
    '#mjkf .kf-bot .kf-face,#mjkf .kf-obot .kf-face{top:calc(var(--kft)*-1)}',
    '#mjkf .kf-t{height:100%;box-sizing:border-box;padding:34px 20px 24px 40px;display:flex;flex-direction:column;align-items:flex-start;background:#F4EDE2}',
    '#mjkf .kf-n{font:400 50px/1 WindSong,cursive;color:#1D1A17;margin:0 0 6px}',
    '#mjkf .kf-t h2{margin:0 0 12px;font:400 27px/1.12 "Instrument Serif",Georgia,serif;letter-spacing:.03em;text-transform:uppercase;color:#1D1A17}',
    '#mjkf .kf-t p{margin:0;font:600 14.5px/1.55 Montserrat,sans-serif;color:#1D1A17}',
    '#mjkf .kf-btn{margin-top:auto;display:inline-flex;align-items:center;height:46px;padding:2px 30px 0;border-radius:999px;background:#E5D7CC;color:#1D1A17;text-decoration:none;font:400 19px "Instrument Serif",Georgia,serif;letter-spacing:.08em;text-transform:uppercase;box-shadow:0 8px 20px rgba(60,40,10,.12)}',
    '#mjkf .kf-soon{margin-top:auto;font:400 34px/1 WindSong,cursive;color:#1D1A17}',
    '#mjkf .kf-i{height:100%;box-sizing:border-box;padding:22px 24px 22px 6px;background-origin:content-box;background-size:contain;background-repeat:no-repeat;background-position:center;background-color:#F4EEE2}#mjkf .kf-i.kf-no{background-size:cover;background-origin:border-box;padding:0}',
    '#mjkfnav{display:flex;align-items:center;gap:6px}',
    '#mjkfnav button{all:unset;cursor:pointer;font:400 30px/1 "Instrument Serif",serif;color:#1D1A17;opacity:.7;padding:0 6px}',
    '#mjkfnav button:hover{opacity:1}',
    '#mjkfnav .kf-count{font:600 11px Montserrat,sans-serif;letter-spacing:.2em;color:#6B6258}',
    '#mjkf .kf-body{margin-top:84px;column-count:2;column-gap:56px;transition:opacity .5s ease}',
    '#mjkf .kf-body p{margin:0 0 18px;font:400 16px/1.6 Montserrat,sans-serif;break-inside:avoid;color:#1D1A17}',
    '#mjkf .kf-body b{font-weight:700}',
    '#mjkf .kf-body h4{break-after:avoid;margin:0 0 8px!important}',
    '@media(max-width:700px){#mjkf{--kft:270px;--kfb:260px;margin-top:30px}#mjkf .kf-face{grid-template-columns:1fr;grid-template-rows:var(--kft) var(--kfb)}#mjkf .kf-t{padding:22px 22px}#mjkf .kf-i{padding:16px}#mjkf .kf-n{font-size:44px}#mjkf .kf-t h2{font-size:24px}#mjkf .kf-body{column-count:1;margin-top:90px}}'
  ].join('');
  document.head.appendChild(css);

  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
  function collect(){
    var nav=document.querySelector('nav.chips');
    if(!nav)return null;
    var chips=[].slice.call(nav.querySelectorAll('a'));
    if(!chips.length||!document.querySelector('article.stone'))return null;
    var raws=[].slice.call(document.querySelectorAll('.mj-k-raw article'));
    return {nav:nav,chips:chips,data:chips.map(function(a){
      var id=(a.getAttribute('href')||'').replace('#',''),name=a.textContent.trim(),o={id:id,name:name};
      var art=document.getElementById(id);
      if(art&&art.children[0]&&art.children[0].querySelector('h1')){
        var col=art.children[0];
        o.title=col.querySelector('h1').textContent;
        o.intro=col.querySelector('p').textContent;
        o.body=col.children[2]?col.children[2].innerHTML:'';
        var im=art.querySelector('img');
        if(im){o.img=im.src;o.pos=({'ametist':'50% 29%','zeleni-aventurin':'50% 65%','rozenkvarc':'50% 62%','amazonit':'50% 59%','lapis-lazuli':'50% 59%','dalmatinski-jaspis':'50% 59%','crni-ahat':'50% 57%'})[id]||im.style.objectPosition||'50% 50%';o.size=({'amazonit':'740px auto','lapis-lazuli':'740px auto','dalmatinski-jaspis':'740px auto','crni-ahat':'650px auto'})[id]||'cover'}
        o.btn=true;
      }else{
        var r=raws.filter(function(x){var h=x.querySelector('h3');return h&&h.textContent.trim()===name})[0];
        if(!r)return null;
        var c=r.cloneNode(true);c.querySelector('h3').remove();
        var p=c.querySelector('p'),b=p.querySelector('b');
        o.title=b.textContent;b.remove();var br=p.querySelector('br');if(br)br.remove();
        o.intro=p.textContent;p.remove();o.body=c.innerHTML;o.soon=true;
      }
      return o;
    }).filter(Boolean)};
  }
  function face(d){
    var t='<div class="kf-t"><div class="kf-n">'+esc(d.name)+'</div><h2>'+esc(d.title)+'</h2><p>'+esc(d.intro)+'</p>'+
      (d.soon?'<div class="kf-soon">Modeli uskoro</div>':'')+'</div>';
    var i='<div class="kf-i'+(d.img?'" style="background-image:url(\''+d.img+'\')"':' kf-no" style="background-image:url(/assets/kamen/pozadina.jpg)"')+'></div>';
    return t+i;
  }
  function build(){
    if(document.getElementById('mjkf'))return;var o=document.getElementById('mjkfnav');if(o)o.remove();
    var c=collect();if(!c)return;
    var D=c.data,cur=0,busy=false;
    var h=(location.hash||'').replace('#','');
    D.forEach(function(d,i){if(d.id===h)cur=i});
    var w=document.createElement('section');w.id='mjkf';
    w.innerHTML='<div class="kf-card"><div class="kf-l kf-top"><div class="kf-face"></div></div><div class="kf-l kf-bot"><div class="kf-face"></div></div><div class="kf-l kf-otop"><div class="kf-face"></div></div><div class="kf-l kf-obot"><div class="kf-face"></div></div></div>'+
      '<div class="kf-body"></div>';
    var kn=document.createElement('div');kn.className='kf-nav';kn.id='mjkfnav';kn.innerHTML='<button type="button" title="Prethodni">&#8249;</button><span class="kf-count"></span><button type="button" title="Sledeći">&#8250;</button>';
    c.nav.parentNode.insertBefore(w,c.nav.nextSibling);c.nav.parentNode.insertBefore(kn,w);kn.style.margin='18px 0 -24px';
    document.documentElement.classList.add('mjkf');
    var L={st:w.querySelector('.kf-top'),sb:w.querySelector('.kf-bot'),ot:w.querySelector('.kf-otop'),ob:w.querySelector('.kf-obot')},body=w.querySelector('.kf-body'),cnt=kn.querySelector('.kf-count');
    function setFace(l,d){l.querySelector('.kf-face').innerHTML=face(d)}
    function mark(){[].slice.call(document.querySelectorAll('nav.chips a')).forEach(function(a){a.classList.toggle('kfon',(a.getAttribute('href')||'').replace('#','')===D[cur].id)});cnt.textContent=String(cur+1).padStart(2,'0')+' / '+String(D.length).padStart(2,'0')}
    ['st','sb','ot','ob'].forEach(function(k){setFace(L[k],D[cur])});
    body.innerHTML=D[cur].body;mark();
    var topF=[{transform:'rotateX(0)',easing:'ease-in'},{transform:'rotateX(-90deg)'},{transform:'rotateX(-90deg)'}],
        botF=[{transform:'rotateX(90deg)'},{transform:'rotateX(90deg)',easing:'ease-out'},{transform:'rotateX(0)'}],
        topR=[{transform:'rotateX(-90deg)'},{transform:'rotateX(-90deg)',easing:'ease-out'},{transform:'rotateX(0)'}],
        botR=[{transform:'rotateX(0)',easing:'ease-in'},{transform:'rotateX(90deg)'},{transform:'rotateX(90deg)'}];
    function go(n){
      n=(n+D.length)%D.length;
      if(busy||n===cur)return;
      busy=true;var rev=n<cur,nd=D[n];
      var r=w.getBoundingClientRect();
      if(r.top<80||r.bottom>innerHeight-20)window.scrollTo({top:scrollY+r.top-130,behavior:'smooth'});
      body.style.opacity=0;
      if(!rev){
        setFace(L.st,nd);setFace(L.ob,nd);
        L.ot.animate(topF,{duration:T});L.ob.animate(botF,{duration:T});
        setTimeout(function(){setFace(L.ot,nd)},T*.5);
        setTimeout(function(){setFace(L.sb,nd)},T-20);
      }else{
        setFace(L.sb,nd);setFace(L.ot,nd);
        L.ob.animate(botR,{duration:T});L.ot.animate(topR,{duration:T});
        setTimeout(function(){setFace(L.ob,nd)},T*.5);
        setTimeout(function(){setFace(L.st,nd)},T-20);
      }
      setTimeout(function(){body.innerHTML=nd.body;body.style.opacity=1},T*.55);
      cur=n;mark();
      setTimeout(function(){busy=false},T+30);
    }
    if(!window.__kfClick){window.__kfClick=1;document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('nav.chips a');if(!a||!window.__kfGo)return;
      var id=(a.getAttribute('href')||'').replace('#','');
      e.preventDefault();e.stopPropagation();window.__kfGo(id);
    },true)}
    window.__kfGo=function(id){D.forEach(function(d,i){if(d.id===id)go(i)})};
    setInterval(mark,800);
    var bs=kn.querySelectorAll('button');
    bs[0].onclick=function(){go(cur-1)};bs[1].onclick=function(){go(cur+1)};
  }
  setInterval(build,600);build();
})();
