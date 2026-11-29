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
  css+="@container (max-width:260px){.mjt{gap:3px}}";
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
      im.dataset.cp='1';
      box.classList.add('mjp');
      [].slice.call(box.children).forEach(function(ch){if(ch.tagName=='SPAN'&&ch.children.length==0&&/^(novo|new|akcija|popust)$/i.test((ch.textContent||'').trim()))ch.className+=' mj-badge'});
      im.className='pc';im.removeAttribute('srcset');
      /* skloni zlatni ram oko kartice */
      var b=box;for(var d=0;d<4&&b;d++,b=b.parentElement){var s=b.getAttribute('style')||'';if(/197, ?160, ?89/.test(s)){b.style.border='0';b.style.padding='0';break}}
      var inf=info(p);
      tx.className='mjt';tx.removeAttribute('style');
      tx.innerHTML='<span class="n">'+p.name+'</span><span class="s">'+(p.stone||'')+'</span>'+(inf?'<span class="i">'+inf+'</span>':'')+'<span class="c">'+p.price.toLocaleString('de-DE')+' RSD</span>';
    });
  }
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',go);go();
  var t=0,iv=setInterval(function(){go();if(++t>60)clearInterval(iv)},250);
  addEventListener('load',go);addEventListener('pageshow',go);
})();
