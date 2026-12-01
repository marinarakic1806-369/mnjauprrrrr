/* Zaglavlje kategorija nakita: tapeta iz heroja, bleda velika slova, komad bez pozadine, tanak font */
(function(){
  var C={
    ogrlice:{f:'hd-ogrlice',s:'s1',n:'Ogrlice',w:'OGRLICE',h:270,top:0,wt:150,d:'Biraj kamen koji nosiš blizu srca.'},
    narukvice:{f:'hd-narukvice',s:'s8',n:'Narukvice',w:'NARUKVICE',h:200,top:30,wt:70,d:'Kamen na tvom zglobu, svaki dan. Hirurški čelik i poludragi kamen.'},
    prstenje:{f:'hd-prstenje',s:'s5',n:'Prstenje',w:'PRSTENJE',h:150,top:34,wt:72,d:'Mali krug koji nosiš na ruci. Hirurški čelik i kamen koji biraš po sebi.'},
    mindjuse:{f:'hd-mindjuse',s:'s7',n:'Minđuše',w:'MINĐUŠE',h:250,top:28,wt:100,d:'Za dane kad želiš da te vide. Hirurški čelik i kamenje.'}
  };
  var ORD=['ogrlice','narukvice','prstenje','mindjuse'];
  function nx(k){var i=ORD.indexOf(k);return ORD[(i+1)%ORD.length]}
  function nxHtml(k){return C[nx(k)].n+' <small style="font-size:9px;letter-spacing:0">→</small>'}
  var K={'Ogrlice':'ogrlice','Narukvice':'narukvice','Prstenje':'prstenje','Minđuše':'mindjuse'},k,c;
  var pre=document.currentScript&&/\/nakit\/(ogrlice|narukvice|prstenje|mindjuse)\//.test(document.referrer+location.href)||true;
  function addStyle(){var st=document.createElement('style');
  st.textContent="@font-face{font-family:MjT;font-weight:300;font-display:swap;src:url(/fonts/montserrat-latin-ext-300-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+1E00-1E9F}"+
  "@font-face{font-family:MjT;font-weight:300;font-display:swap;src:url(/fonts/montserrat-latin-300-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+2000-206F}"+
  "@font-face{font-family:MjT;font-weight:500;font-display:swap;src:url(/fonts/montserrat-latin-ext-500-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+1E00-1E9F}"+
  "@font-face{font-family:MjT;font-weight:500;font-display:swap;src:url(/fonts/montserrat-latin-500-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+2000-206F}"+
  "@font-face{font-family:MjS;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-ext-400-normal.woff2) format('woff2');unicode-range:U+0100-02BA}"+
  "@font-face{font-family:MjS;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-400-normal.woff2) format('woff2');unicode-range:U+0000-00FF}"+
  ".mjh{position:relative;margin:96px 0 28px;text-align:center;background:none;padding:0}"+
  ".mjh .pic{position:relative;height:auto;display:block}"+
  ".mjh img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}"+
  ".mjh .k{margin-top:26px;font:500 11px MjT,Montserrat,sans-serif;letter-spacing:.28em;color:#3A2E22;text-transform:uppercase}"+
  ".mjh p{margin:16px auto 0;font:300 15px/1.75 MjT,Montserrat,sans-serif;color:#4A4036;max-width:420px}"+
  ".mjh .bk{display:inline-block;margin:0 0 18px;font:500 11px/1 MjT,Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#1D1A17;cursor:pointer;border:0;padding-bottom:5px}"+
  ".mjhw{text-align:left;display:flex;justify-content:space-between;align-items:flex-start}.mjh .nx{margin:0 0 18px;font:500 11px/1 MjT,Montserrat,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#1D1A17;cursor:pointer;border:0;padding-bottom:5px}"+
  "@media(max-width:700px){.mjh{margin-top:78px}.mjh img{aspect-ratio:4/3}}";
  document.head.appendChild(st);}
  function hideDup(){var h=document.querySelector('.mjh');if(!h)return;var sec=h.closest('section');var pv=sec&&sec.previousElementSibling;while(pv){if(pv.tagName==='SECTION'&&/Ogrlice/i.test(pv.textContent)&&/Min.u.e/i.test(pv.textContent)&&!pv.querySelector('.mjh')){pv.style.setProperty('display','none','important');break}pv=pv.previousElementSibling}}
  function go(){
    var cnt=[].slice.call(document.querySelectorAll('span')).find(function(e){return e.children.length==0&&/KOMAD/i.test(e.textContent)});
    if(!cnt)return !!document.querySelector('.mjh');
    var row=cnt.parentElement;var tt=(row.textContent||'').replace(/[0-9]+\s*komad\w*/i,'').trim();var kk=K[tt];
    var ex=document.querySelector('.mjh');
    if(ex){
      /* zaglavlje vec postoji: uskladi ga sa kategorijom koja je STVARNO izabrana (React ume prvo da prikaze drugu) */
      if(kk&&ex.dataset.k!==kk){var c2=C[kk];ex.dataset.k=kk;ex.querySelector('img').src='/assets/nakit-uvod/'+c2.f+'.jpg?v=5';ex.querySelector('img').alt=c2.n;ex.querySelector('p').textContent=c2.d;ex.querySelector('.nx').innerHTML=nxHtml(kk)}
      if(ex.nextElementSibling!==row&&row.parentNode){row.parentNode.insertBefore(ex,row)}
      if(row.style.display!=='none')row.style.display='none';
      return true}
    k=kk;if(!k)return false;c=C[k];addStyle();
    var h=document.createElement('div');h.className='mjh';h.dataset.k=k;
    h.innerHTML='<div class="mjhw"><span class="bk"><small style="font-size:9px;letter-spacing:0">←</small> Nakit</span><span class="nx">'+nxHtml(k)+'</span></div><div class="pic"><img src="/assets/nakit-uvod/'+c.f+'.jpg?v=5" alt="'+c.n+'"></div><div class="k">Nakit od poludragog kamenja i hirurškog čelika</div><p>'+c.d+'</p>';
    row.parentNode.insertBefore(h,row);
    h.querySelector('.bk').onclick=function(){location.href='/nakit/'};
    h.querySelector('.nx').onclick=function(){location.href='/nakit/'+nx(h.dataset.k)+'/'};
    row.style.display='none';
    return true;
  }
  var mo=new MutationObserver(function(){go();hideDup()});
  mo.observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',go);
  var t=0,iv=setInterval(function(){hideDup();if(go()||++t>60)clearInterval(iv)},250);setInterval(hideDup,800);
  addEventListener('pageshow',go);
})();
