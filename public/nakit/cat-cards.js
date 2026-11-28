/* Slike kartica za ulaz u kategorije (strana Nakit): komad bez pozadine na tapeti iz heroja */
(function(){
  var M={'Ogrlice':'ogrlice','Narukvice':'narukvice','Prstenje':'prstenje','Minđuše':'mindjuse'};
  var S={'komplet.jpg':'ogrlice','p-ogrlica-suza.jpg':'ogrlice','turmalin-set.jpg':'narukvice','ahat-jarac.jpg':'prstenje','p-mindjuse-visece.jpg':'mindjuse'};
  function go(){
    var n=0;
    [].slice.call(document.querySelectorAll('img')).forEach(function(i){
      var f=(i.getAttribute('src')||'').split('/').pop().split('?')[0];var k=S[f]||(i.closest('button,a')&&M[i.getAttribute('alt')]);if(!k||i.dataset.cc)return;
      i.dataset.cc='1';i.removeAttribute('srcset');i.src='/assets/nakit-head/kartica-'+k+'.jpg?v=5';i.style.objectFit='cover';i.style.filter='brightness(1.08) saturate(.9)';n++;var lb=i.closest('button');if(lb){var sp=lb.querySelector('span');if(sp)sp.style.display='none'}else{var ov=i.nextElementSibling;if(ov)ov.style.display='none'}var a=i.parentElement;for(var d=0;a&&d<5;d++,a=a.parentElement){var st=a.getAttribute('style')||'';if(/rgba\(197, ?160, ?89/.test(st)||/197,160,89/.test(st)){a.style.border='0';a.style.padding='0';a.style.boxShadow='none';break}}
    });
  }
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',go);go();
})();
