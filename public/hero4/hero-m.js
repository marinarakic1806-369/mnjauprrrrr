/* Hero na telefonu: slika sa nakitom + natpis iza nakita koji klizi s desna na levo */
(function(){
  var WORDS=['Ogrlice','Minđuše','Narukvice','Prstenje'];
  function ins(){
    var s=document.querySelector('[data-sideimg]');
    if(!s||s.querySelector('.mhm'))return;
    var t='';for(var k=0;k<2;k++)WORDS.forEach(function(w){t+='<span>'+w+'</span>'});
    var d=document.createElement('div');d.className='mhm';
    d.innerHTML='<img class="mhm-bg" src="/assets/site/hero-m-bg.webp?v=2" alt="Nakit: ogrlice, minđuše, narukvice, prstenje" fetchpriority="high">'+
      '<div class="mhm-t" aria-hidden="true"><div class="mhm-tr">'+t+'</div></div>'+
      '<img class="mhm-cut" src="/assets/site/hero-m-cut.webp?v=2" alt="" aria-hidden="true">';
    s.insertBefore(d,s.firstChild);
  }
  ins();
  document.addEventListener('DOMContentLoaded',ins);
  new MutationObserver(ins).observe(document.documentElement,{childList:true,subtree:true});
})();
