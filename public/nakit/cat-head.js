/* Zaglavlje kategorija nakita: tapeta iz heroja, bleda velika slova, komad bez pozadine, tanak font */
(function(){
  var C={
    ogrlice:{n:'Ogrlice',w:'OGRLICE',h:270,top:0,wt:150,d:'Biraj kamen koji nosiš blizu srca.'},
    narukvice:{n:'Narukvice',w:'NARUKVICE',h:200,top:30,wt:70,d:'Kamen na tvom zglobu, svaki dan. Hirurški čelik i poludragi kamen.'},
    prstenje:{n:'Prstenje',w:'PRSTENJE',h:150,top:34,wt:72,d:'Mali krug koji nosiš na ruci. Hirurški čelik i kamen koji biraš po sebi.'},
    mindjuse:{n:'Minđuše',w:'MINĐUŠE',h:250,top:28,wt:100,d:'Za dane kad želiš da te vide. Hirurški čelik i kamenje.'}
  };
  var K={'Ogrlice':'ogrlice','Narukvice':'narukvice','Prstenje':'prstenje','Minđuše':'mindjuse'},k,c;
  var pre=document.currentScript&&/\/nakit\/(ogrlice|narukvice|prstenje|mindjuse)\//.test(document.referrer+location.href)||true;
  function addStyle(){var st=document.createElement('style');
  st.textContent="@font-face{font-family:MjT;font-weight:300;font-display:swap;src:url(/fonts/montserrat-latin-ext-300-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+1E00-1E9F}"+
  "@font-face{font-family:MjT;font-weight:300;font-display:swap;src:url(/fonts/montserrat-latin-300-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+2000-206F}"+
  "@font-face{font-family:MjT;font-weight:500;font-display:swap;src:url(/fonts/montserrat-latin-ext-500-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+1E00-1E9F}"+
  "@font-face{font-family:MjT;font-weight:500;font-display:swap;src:url(/fonts/montserrat-latin-500-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+2000-206F}"+
  "@font-face{font-family:MjS;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-ext-400-normal.woff2) format('woff2');unicode-range:U+0100-02BA}"+
  "@font-face{font-family:MjS;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-400-normal.woff2) format('woff2');unicode-range:U+0000-00FF}"+
  ".mjh{position:relative;margin:-24px -16px 22px;text-align:center;overflow:hidden;background:#EAD9CB url(/assets/site/zid-cist.jpg) center/cover;padding:30px 26px 40px}"+
  ".mjh .pic{position:relative;height:300px;display:flex;align-items:center;justify-content:center}"+
  ".mjh .w{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);font:400 clamp(78px,25vw,200px)/1 MjS,'Instrument Serif',serif;letter-spacing:.04em;color:rgba(176,142,74,.30);white-space:nowrap;pointer-events:none}"+
  ".mjh img{position:relative;display:block;margin:0 auto;width:auto;height:auto!important;max-width:88%;max-height:100%;object-fit:contain;filter:drop-shadow(0 14px 14px rgba(90,60,15,.26))}"+
  ".mjh .k{position:relative;margin-top:26px;font:500 11px MjT,Montserrat,sans-serif;letter-spacing:.28em;color:#3A2E22;text-transform:uppercase}"+
  ".mjh p{position:relative;margin:22px auto 0;font:300 15px/1.75 MjT,Montserrat,sans-serif;color:#4A4036;max-width:330px}"+
  ".mjh .c{position:relative;margin-top:22px;font:500 11px MjT,Montserrat,sans-serif;letter-spacing:.24em;color:#8A6A28;text-transform:uppercase}"+
  "@media(min-width:861px){.mjh{margin:-24px -16px 28px;padding:40px 26px 52px}.mjh .pic{height:360px}.mjh .k{margin-top:34px}.mjh .w{font-size:clamp(130px,14vw,240px)}.mjh p{font-size:16px;max-width:420px}}";
  document.head.appendChild(st);}
  function go(){
    var cnt=[].slice.call(document.querySelectorAll('span')).find(function(e){return e.children.length==0&&/KOMAD/i.test(e.textContent)});
    if(!cnt||document.querySelector('.mjh'))return !!document.querySelector('.mjh');
    var row=cnt.parentElement;var tt=(row.textContent||'').replace(/[0-9]+\s*komad\w*/i,'').trim();k=K[tt];if(!k)return false;c=C[k];addStyle();
    var h=document.createElement('div');h.className='mjh';
    h.innerHTML='<div class="pic"><div class="w">'+c.w+'</div><img src="/assets/nakit-head/'+k+'.webp?v=1" alt="'+c.n+'"></div><div class="k">Nakit od poludragog kamenja i hirurškog čelika</div><p>'+c.d+'</p>';
    row.parentNode.insertBefore(h,row);
        row.style.display='none';
    return true;
  }
  var mo=new MutationObserver(function(){if(go())mo.disconnect()});
  mo.observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',go);
  var t=0,iv=setInterval(function(){if(go()||++t>60)clearInterval(iv)},250);
  addEventListener('pageshow',go);
})();
