/* Zaglavlje kategorija nakita: tapeta iz heroja, bleda velika slova, komad bez pozadine, tanak font */
(function(){
  var C={
    ogrlice:{n:'Ogrlice',w:'OGRLICE',h:270,top:0,wt:150,d:'Kamen koji nosiš blizu srca. Lanac je uključen u cenu, a dužinu biraš sama.'},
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
  ".mjh{position:relative;margin:-24px -16px 22px;text-align:center;overflow:hidden;background:#EFE5D6 url(/assets/site/zid-krem.jpg) center/cover;padding:0 26px 40px}"+
  ".mjh .w{position:absolute;left:0;right:0;font:400 clamp(64px,21vw,170px)/1 MjS,'Instrument Serif',serif;letter-spacing:.04em;color:rgba(138,106,40,.2);white-space:nowrap;pointer-events:none}"+
  ".mjh img{position:relative;display:block;margin:0 auto;width:auto;max-width:92%;object-fit:contain;filter:drop-shadow(0 14px 14px rgba(90,60,15,.26))}"+
  ".mjh .k{position:relative;margin-top:26px;font:500 11px MjT,Montserrat,sans-serif;letter-spacing:.28em;color:#3A2E22;text-transform:uppercase}"+
  ".mjh p{position:relative;margin:22px auto 0;font:300 15px/1.75 MjT,Montserrat,sans-serif;color:#4A4036;max-width:330px}"+
  ".mjh .c{position:relative;margin-top:22px;font:500 11px MjT,Montserrat,sans-serif;letter-spacing:.24em;color:#8A6A28;text-transform:uppercase}"+
  "@media(min-width:861px){.mjh{margin:-24px -16px 28px;padding-bottom:52px}.mjh img{height:"+Math.round(c.h*1.2)+"px!important}.mjh .k{margin-top:34px}.mjh .w{margin-top:"+Math.round(c.wt*.2)+"px}.mjh .w{font-size:clamp(110px,12vw,200px)}.mjh p{font-size:16px;max-width:420px}}";
  document.head.appendChild(st);}
  function go(){
    var cnt=[].slice.call(document.querySelectorAll('span')).find(function(e){return e.children.length==0&&/KOMAD/i.test(e.textContent)});
    if(!cnt||document.querySelector('.mjh'))return !!document.querySelector('.mjh');
    var row=cnt.parentElement;var tt=(row.textContent||'').replace(/[0-9]+\s*komad\w*/i,'').trim();k=K[tt];if(!k)return false;c=C[k];addStyle();
    var h=document.createElement('div');h.className='mjh';
    h.innerHTML='<div class="w" style="top:'+c.wt+'px">'+c.w+'</div><img src="/assets/nakit-head/'+k+'.webp?v=1" alt="'+c.n+'" style="margin-top:'+c.top+'px;height:'+c.h+'px"><div class="k">Nakit od poludragog kamenja i hirurškog čelika</div><p>'+c.d+'</p>';
    row.parentNode.insertBefore(h,row);
        row.style.display='none';
    return true;
  }
  var mo=new MutationObserver(function(){if(go())mo.disconnect()});
  mo.observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',go);
})();
