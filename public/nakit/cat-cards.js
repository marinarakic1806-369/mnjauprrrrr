/* Slike kartica za ulaz u kategorije (strana Nakit): komad bez pozadine na tapeti iz heroja */
(function(){
  var M={'Ogrlice':'ogrlice','Narukvice':'narukvice','Prstenje':'prstenje','Minđuše':'mindjuse'};
  var S={'komplet.jpg':'ogrlice','p-ogrlica-suza.jpg':'ogrlice','turmalin-set.jpg':'narukvice','ahat-jarac.jpg':'prstenje','p-mindjuse-visece.jpg':'mindjuse'};
  function go(){
    var n=0;
    [].slice.call(document.querySelectorAll('img')).forEach(function(i){
      var f=(i.getAttribute('src')||'').split('/').pop().split('?')[0];var k=S[f]||(i.closest('button,a')&&M[i.getAttribute('alt')]);if(!k||i.dataset.cc)return;
      i.dataset.cc='1';i.removeAttribute('srcset');i.src='/assets/nakit-head/kartica-'+k+'.jpg?v=1';i.style.objectFit='cover';n++;
    });
  }
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',go);go();
})();
