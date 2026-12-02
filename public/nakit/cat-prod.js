/* Kartice proizvoda u kategorijama: originalna fotka (belo postolje), bez zlatnog rama, tekst ispod slike */
(function(){
  var css=".mjp{container-type:inline-size;background:#F4EDE2!important;box-shadow:none!important;border:0!important;padding:0!important;aspect-ratio:1/1.06;overflow:hidden}"+
  ".mjp img.pc{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;transform:none!important;object-fit:cover!important;object-position:center!important;filter:none!important}"+
  ".mjt{container-type:inline-size;position:static;display:grid;gap:4px;text-align:left;justify-items:start;color:#1D1A17;padding:10px 2px 0}"+
  ".mjt .n{font:500 max(10px,4.7cqw)/1.25 Montserrat,sans-serif;letter-spacing:.12em;text-transform:uppercase;white-space:normal!important;overflow-wrap:anywhere;max-width:100%}"+
  ".mjt .s{font:500 max(8.5px,3.6cqw)/1.3 Montserrat,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:rgba(29,26,23,.62)}"+
  ".mjt .i{font:300 max(9.5px,4cqw)/1.4 Montserrat,sans-serif;color:rgba(29,26,23,.72)}"+
  ".mjt .c{margin-top:2px;font:500 max(11px,4.4cqw)/1.3 Montserrat,sans-serif;letter-spacing:.1em;color:#1D1A17}"+
  ".mjp button[aria-label]{display:none!important}"+
  ".mjp .mj-badge{display:none!important}";
  css+=".mjp.mjm{background:#F9F4EC!important}.mjp.mjm img.pc{mix-blend-mode:multiply}";css+=".mjp img.pc.cut{inset:4%!important;width:92%!important;height:92%!important;object-fit:contain!important;filter:drop-shadow(0 14px 14px rgba(70,45,15,.28))!important}.mjp img.pc.cut.sm{inset:15%!important;width:70%!important;height:70%!important}";
  css+="@container (max-width:260px){.mjt{gap:3px}}";
  var CUT={'prsten-riznica':['27',0],'ahat-zvezdica':['38',1],'ahat-slagalica':['39',0],'labradorit':['16',0],'jaspis-sapice':['18',0],'amazonit-krug':['36',1],'amazonit-jabuka':['37',0],'ametist':['35',0],'aventurin-kruna':['34',0]};
  css+=".mjt .i{display:none}"+
  ".mj-wall .mjw{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:clamp(40px,6vw,96px) clamp(28px,5vw,80px)!important;padding:clamp(70px,7vw,120px) clamp(48px,8vw,150px)!important;background:linear-gradient(180deg,#E9E0D3,#E4D9CA)!important;position:relative;box-sizing:border-box}"+
  ".mj-wall .mjw::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,#E9E0D3,#E4D9CA);outline:2px solid #F3ECE2;outline-offset:-16px;pointer-events:none;z-index:0}"+
  ".mj-wall .mjw::after{content:'';position:absolute;inset:34px;border:1px solid rgba(255,255,255,.75);pointer-events:none}"+
  ".mj-wall .mjw>*{position:relative;z-index:1}"+
  ".mj-wall .mjp{background:transparent!important;aspect-ratio:1/1!important;width:100%!important}"+
  ".mj-wall .mjp img.pc{-webkit-mask-image:linear-gradient(90deg,transparent,#000 20%,#000 80%,transparent),linear-gradient(180deg,transparent,#000 20%,#000 80%,transparent);mask-image:linear-gradient(90deg,transparent,#000 20%,#000 80%,transparent),linear-gradient(180deg,transparent,#000 20%,#000 80%,transparent);-webkit-mask-composite:source-in;mask-composite:intersect}"+
  ".mj-wall .mjt{padding:14px 0 0 4px;gap:7px}"+
  ".mj-wall .mjt .n{font-size:clamp(14px,1.25vw,19px)!important;letter-spacing:.14em}"+
  ".mj-wall .mjt .s{font-size:clamp(11px,.9vw,13px)!important}"+
  ".mj-wall .mjt .i{display:block;font-size:clamp(12px,.95vw,14px)!important}"+
  ".mj-wall .mjt .c{font-size:clamp(14px,1.1vw,16px)!important}"+
  "@media(max-width:700px){.mj-wall .mjw{grid-template-columns:1fr!important;padding:44px 22px!important;gap:30px 16px!important}.mj-wall .mjw::before{outline-offset:-8px}.mj-wall .mjw::after{inset:18px}}";
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function info(p){var o=[];(p.info||[]).forEach(function(i){var k=i[0],v=i[1];
    if(k=='Veličina priveska')o.push('Privezak '+v);else if(k=='Veličina kamena na prstenu')o.push('Kamen '+v);else if(k=='Veličina')o.push(v);});return o.join(' · ')}
  function go(){
    var P=window.MJ_PRODUCTS;if(!P)return;
    [].slice.call(document.querySelectorAll('img[src*="assets/site/"]')).forEach(function(im){
      if(im.dataset.cp||im.dataset.cc||im.closest('button'))return;var box=im.parentElement;
      var src=im.getAttribute('src').split('?')[0];
      var p=P.filter(function(x){return x.img.split('?')[0]==src})[0];if(!p)return;
      var card=box.parentElement;var tx=card&&card.children[1];if(tx&&tx.classList.contains('mjt'))return;
      if(!tx||!tx.querySelector('span')||!/RSD/.test(tx.textContent))return;
      im.dataset.cp='1';im.dataset.pid=p.id;
      box.classList.add('mjp');if(/^Min/.test((p.cat&&p.cat[0])||''))box.classList.add('mjm');
      [].slice.call(box.children).forEach(function(ch){if(ch.tagName=='SPAN'&&ch.children.length==0&&/^(novo|new|akcija|popust)$/i.test((ch.textContent||'').trim()))ch.className+=' mj-badge'});
      im.className='pc';im.removeAttribute('srcset');
      /* skloni zlatni ram oko kartice */
      var b=box;for(var d=0;d<4&&b;d++,b=b.parentElement){var s=b.getAttribute('style')||'';if(/197, ?160, ?89/.test(s)){b.style.border='0';b.style.padding='0';break}}
      tx.className='mjt';tx.removeAttribute('style');
      tx.innerHTML='<span class="n">'+p.name+'</span><span class="s">'+(p.stone||'')+'</span>'+(info(p)?'<span class="i">'+info(p)+'</span>':'')+'<span class="c">'+p.price.toLocaleString('de-DE')+' RSD</span>';
    });
    [].slice.call(document.querySelectorAll('.mjp img.pc[data-pid]')).forEach(function(im){var c=CUT[im.dataset.pid];if(!c)return;var u='/assets/prs/n/'+c[0]+'.png?v=2';if(im.getAttribute('src')!==u){im.removeAttribute('srcset');im.setAttribute('src',u)}im.classList.add('cut')});
    var hh=null,wm=false;
    document.documentElement.classList.toggle('mj-wall',wm);
    [].slice.call(document.querySelectorAll('.mjw')).forEach(function(g){g.classList.remove('mjw')});
    var f=document.querySelector('.mjp');
    if(f&&wm){var g=f;while(g.parentElement&&g.parentElement.querySelectorAll('.mjp').length<2)g=g.parentElement;if(g.parentElement)g.parentElement.classList.add('mjw')}
  }
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',go);go();
  var t=0,iv=setInterval(function(){go();if(++t>60)clearInterval(iv)},250);
  addEventListener('load',go);addEventListener('pageshow',go);
})();
