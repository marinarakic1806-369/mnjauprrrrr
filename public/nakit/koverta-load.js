(function(){
  try{history.scrollRestoration='manual';if(/^\/celik\/?$/.test(location.pathname)){scrollTo(0,0);setTimeout(function(){scrollTo(0,0)},300)}}catch(e){}
  var done=false,loading=false;
  function foot(b){var i=document.querySelector('#mfoot img.e');if(!i)return;var u=b?'/assets/kamen/koverta.webp?v=1':'/assets/kamen/koverta-sampanj.webp?v=1';if(i.getAttribute('src')!==u)i.setAttribute('src',u);}
  function place(){
    if(done)return;
    var h=[].slice.call(document.querySelectorAll('h1')).find(function(x){var t=x.textContent.trim();return t==='Nakit'||t==='Čelik';});
    var sec=document.getElementById('li-koverta');
    if(!h){ if(sec)sec.remove(); document.documentElement.classList.remove('mj-li'); foot(false); return; }
    if(h.textContent.trim()==='Nakit'){ if(sec)sec.remove(); document.documentElement.classList.remove('mj-li'); foot(true); return; }
    var grid=h.closest('section')||h.parentElement; if(!grid)return;
    function bad(e){var c=getComputedStyle(e);return /hidden|auto|scroll/.test(c.overflowX+' '+c.overflowY);}
    for(var a=grid.parentElement;a&&a.id!=='root'&&a!==document.body;a=a.parentElement){if(bad(a))a.style.setProperty('overflow','clip','important');}
    foot(true);
    grid.style.setProperty('display','none','important');
    if(!document.getElementById('mj-cbaner')){var cb0=document.createElement('div');cb0.id='mj-cbaner';cb0.dataset.mjm=1;cb0.style.cssText='display:block;width:100%;max-width:1440px;margin:0 auto';cb0.innerHTML='<picture><source media="(max-width:860px)" srcset="/assets/blog/m-celik.jpg?v=1"><img src="/assets/blog/celik-baner.jpg" alt="Jak kao hirurški čelik" style="display:block;width:100%;height:auto"></picture>';grid.parentNode.insertBefore(cb0,grid)}
    if(sec&&sec.previousElementSibling===grid)return;
    if(!sec){sec=document.createElement('section');sec.id='li-koverta';sec.style.cssText='position:relative;width:100%;pointer-events:none;margin-top:'+(innerWidth<=860?'-215px':'0');}
    [].slice.call(grid.querySelectorAll('div')).forEach(function(d){var c=getComputedStyle(d);if(c.position==='absolute'&&(c.backdropFilter&&c.backdropFilter!=='none'||c.webkitBackdropFilter&&c.webkitBackdropFilter!=='none'))d.style.setProperty('display','none','important');});grid.style.setProperty('padding-bottom','0','important');
    grid.parentNode.insertBefore(sec,grid.nextSibling);
    if(!document.getElementById('mj-cbaner')){var cb=document.createElement('div');cb.id='mj-cbaner';cb.style.cssText='display:block;width:100%;max-width:1440px;margin:0 auto';cb.innerHTML='<picture><source media="(max-width:860px)" srcset="/assets/blog/m-celik.jpg?v=1"><img src="/assets/blog/celik-baner.jpg" alt="Jak kao hirurški čelik" style="display:block;width:100%;height:auto"></picture>';grid.parentNode.insertBefore(cb,grid)}
    (function(){var c=document.getElementById('mj-cbaner');if(c){c.dataset.mjm=1;c.style.setProperty('display','block','important')}})();
    if(!document.getElementById('li-ph-css')){var st=document.createElement('style');st.id='li-ph-css';st.textContent='html.mj-li:not(.mj-li-ready) #mfoot{visibility:hidden}.li-ph,.li-sub{display:none!important}#li-koverta{min-height:100svh}html.mj-li-ready #li-koverta{min-height:0}.li-ph{position:absolute;left:0;right:0;top:48px;text-align:center;line-height:1;pointer-events:none}.li-ph .a{font:300 clamp(12px,1.1vw,16px) Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#1D1A17;padding-left:.22em}.li-ph .b{margin-top:.5em;font:400 clamp(22px,2.4vw,34px) "Instrument Serif",Georgia,serif;letter-spacing:.07em;text-transform:uppercase;color:#1D1A17}';document.head.appendChild(st)}
    if(!sec.querySelector('.li-ph')){var ph=document.createElement('div');ph.className='li-ph';ph.innerHTML='<div class="a">Jak kao</div><div class="b">Hirurški čelik</div>';sec.appendChild(ph)}
    (function(){var n=0,iv2=setInterval(function(){var ok=sec.querySelector('.li-opening[data-li-ready="true"]')||++n>40;if(ok){document.documentElement.classList.add('mj-li-ready');var q=sec.querySelector('.li-ph');if(q)q.remove();clearInterval(iv2)}},250)})();
    var nx=sec.nextElementSibling;if(nx)nx.style.setProperty('display','none','important');document.documentElement.classList.add('mj-li');
    if(!sec._w){sec._w=1;watch(sec);}
  }
  function watch(sec){
    function go(){
      if(loading)return;
      var r=sec.getBoundingClientRect();
      if(r.top<innerHeight+800&&r.bottom>-800){
        loading=true;clearInterval(t);removeEventListener('scroll',go);
        var s=document.createElement('script');s.src='/nakit/koverta.js?v=32';
        s.onload=function(){var host=document.createElement('div');sec.appendChild(host);window.MJKoverta.mount(host);};
        document.head.appendChild(s);
      }
    }
    var t=setInterval(go,700);addEventListener('scroll',go,{passive:true});go();
  }
  new MutationObserver(place).observe(document.documentElement,{childList:true,subtree:true});
  place();
})();
