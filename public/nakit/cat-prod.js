/* Kartice proizvoda u kategorijama: komad bez pozadine na svetlom zidu, bleda reč iza, bez zlatnog okvira */
(function(){
  var css=".mjp{container-type:inline-size;background:#EAD9CB url(/assets/site/zid-cist.jpg) center/cover!important;box-shadow:none!important}"+
  ".mjp .pw{position:absolute;left:0;right:0;top:36%;transform:translateY(-50%);text-align:center;font:400 25cqw/1 'Instrument Serif',Georgia,serif;letter-spacing:.02em;color:rgba(178,146,82,.30);white-space:nowrap;pointer-events:none;text-transform:uppercase}"+
  ".mjp img.pc{position:absolute!important;left:50%;top:0;width:auto!important;height:auto!important;max-width:72%;max-height:62%;transform:translateX(-50%)!important;object-fit:contain!important;filter:drop-shadow(0 8px 12px rgba(80,55,20,.18))}"+
  ".mjp .band{position:absolute;left:0;right:0;bottom:0;height:13.5%;background:#F4EDE2;display:grid;align-items:center;justify-items:start;padding:0 7%;pointer-events:none}.mjt{position:absolute;left:0;right:0;top:67%;align-content:start;display:grid;gap:4px;text-align:left;justify-items:start;color:#1D1A17;padding:0 7%;pointer-events:none}"+
  ".mjt .s{font:500 max(8.5px,3.6cqw)/1.3 Montserrat,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:rgba(29,26,23,.62)}"+
  ".mjt .n{font:500 max(10px,4.7cqw)/1.25 Montserrat,sans-serif;letter-spacing:.12em;text-transform:uppercase}"+
  ".mjt .i{font:300 max(9.5px,4cqw)/1.4 Montserrat,sans-serif;color:rgba(29,26,23,.72)}"+
  ".mjp button[aria-label]{background:transparent!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}"+
  ".mjp .mj-badge{display:none!important}"+
  ".mjp .band .c{font:500 max(11px,3.9cqw)/1.3 Montserrat,sans-serif;letter-spacing:.14em;color:#1D1A17}";
  css+="@container (max-width:260px){.mjp .pc{max-height:56%}.mjt{top:63%;gap:3px}}";
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var SING={Ogrlice:'Ogrlice',Narukvice:'Narukvice',Prstenje:'Prstenje','Minđuše':'Minđuše'};
  function info(p){var o=[];(p.info||[]).forEach(function(i){var k=i[0],v=i[1];
    if(k=='Veličina priveska')o.push('Privezak '+v);else if(k=='Veličina kamena na prstenu')o.push('Kamen '+v);else if(k=='Veličina')o.push(v);});return o.join(' · ')}
  function go(){
    var P=window.MJ_PRODUCTS;if(!P)return;
    var hw=document.querySelector('.mjh .w');var page=hw?hw.textContent.trim():'';
    [].slice.call(document.querySelectorAll('img[src*="assets/site/"]')).forEach(function(im){
      if(im.dataset.cp||im.dataset.cc||im.closest('button'))return;var box=im.parentElement;
      var src=im.getAttribute('src').split('?')[0];
      var p=P.filter(function(x){return x.img.split('?')[0]==src})[0];if(!p)return;
      var card=box.parentElement;var tx=card&&card.children[1];if(tx&&tx.classList.contains('mjt'))return;
      if(!tx||!tx.querySelector('span')||!/RSD/.test(tx.textContent))return;
      im.dataset.cp='1';
      var word=SING[p.cat.filter(function(c){return c.toLowerCase()==page.toLowerCase()})[0]||p.cat[0]]||p.cat[0];
      box.classList.add('mjp');
      [].slice.call(box.children).forEach(function(ch){if(ch.tagName=='SPAN'&&ch.children.length==0&&/^(novo|new|akcija|popust)$/i.test((ch.textContent||'').trim()))ch.className+=' mj-badge'});
      var w=document.createElement('div');w.className='pw';w.textContent=word;box.insertBefore(w,im);
      im.className='pc';im.removeAttribute('srcset');im.src='/assets/cut/'+p.id+'.webp?v=1';
      var b=box;for(var d=0;d<4&&b;d++,b=b.parentElement){var s=b.getAttribute('style')||'';if(/197, ?160, ?89/.test(s)){b.style.border='0';b.style.padding='0';break}}
      var inf=info(p);
      tx.className='mjt';tx.removeAttribute('style');box.appendChild(tx);
      tx.innerHTML='<span class="n">'+p.name+'</span><span class="s">'+(p.stone||'')+'</span>'+(inf?'<span class="i">'+inf+'</span>':'');
      var bd=document.createElement('div');bd.className='band';bd.innerHTML='<span class="c">'+p.price.toLocaleString('de-DE')+' RSD</span>';box.appendChild(bd);
    });
  }
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',go);go();
  var t=0,iv=setInterval(function(){go();if(++t>60)clearInterval(iv)},250);
  addEventListener('load',go);addEventListener('pageshow',go);
})();
