/* Prstenje: kartice na zidu sa okvirom (katalog v2): isečeni prstenovi, 3 kolone, naziv serif + wind, tekst ispod */
(function(){
  var KC='Kamen 3 cm, podesiv';
  var R=[
    ['prsten-riznica','27','riznica','Mesečev Kamen · Hematit · Crni Ahat','Podesiv',2700],
    ['amazonit-jabuka','37','jabuka','Beli Kamen',KC,2400],
    ['ahat-slagalica','39','slagalica','Crni Ahat',KC,2600],
    ['noc','08','noć','Crni Ahat',KC,2600],
    ['labradorit','16','polarna','Labradorit',KC,2600],
    ['jaspis-sapice','18','prvi koraci','Dalmatinski Jaspis',KC,2600],
    ['aventurin-kruna','34','kruna','Zeleni Aventurin',KC,2600],
    ['amazonit-krug','36','svetlost','Beli Kamen · Vulkanska Lava',KC,2600],
    ['lapis','14','nebo','Lapis Lazuli · Vulkanska Lava',KC,2600],
    ['ahat-zvezdica','38','padalica','Crni Ahat',KC,2600],
    ['ametist','35','mesec','Ametist','Kamen 3 cm, podesiv',2400]
  ];
  var HAS={'prsten-riznica':1,'amazonit-jabuka':1,'ahat-slagalica':1,'labradorit':1,'jaspis-sapice':1,'aventurin-kruna':1,'amazonit-krug':1,'ahat-zvezdica':1,'ametist':1};
  var css=".mjk{box-sizing:border-box;width:100%;border:70px solid transparent;border-image:url(/assets/prs/okvir.jpg) 160 fill/70px stretch;padding:30px clamp(10px,3vw,50px) 40px;margin:0 0 20px}"+
  ".mjk .mk-g{display:grid;grid-template-columns:repeat(3,1fr);gap:0 4vw;max-width:1180px;margin:0 auto}"+
  ".mjk .mk-c{display:grid;grid-row:span 5;grid-template-rows:subgrid;row-gap:0;align-items:start;justify-items:start;color:#1D1A17;text-decoration:none}"+
  ".mjk .mk-it{position:relative;width:100%;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;margin-bottom:14px;cursor:pointer;text-decoration:none}"+
  ".mjk .mk-ring{position:relative;max-width:66%;max-height:66%;object-fit:contain;filter:drop-shadow(0 18px 18px rgba(70,45,15,.35));transition:scale .4s cubic-bezier(.2,.7,.2,1)}"+
  ".mjk .mk-it:hover .mk-ring{scale:1.08}.mjk .mk-n,.mjk .mk-st,.mjk .mk-inf,.mjk .mk-pr{position:relative;z-index:3}"+
  ".mjk .mk-n{margin:0 0 9px;font-weight:400;white-space:nowrap;display:flex;align-items:baseline;gap:8px}"+
  ".mjk .mk-p{font:400 19px/1.1 'Instrument Serif',Georgia,serif;text-transform:uppercase;letter-spacing:.06em}"+
  ".mjk .mk-w{font:400 40px/1 'WindSong',cursive;text-transform:none;color:#1D1A17}"+
  ".mjk .mk-st{font:400 12.5px/1.35 Montserrat,sans-serif;margin-bottom:1px}"+
  ".mjk .mk-inf{font:400 12.5px/1.35 Montserrat,sans-serif;margin-bottom:1px}"+
  ".mjk .mk-pr{font:500 12.5px/1.2 Montserrat,sans-serif;margin:3px 0 56px}"+
  "@media(max-width:900px){.mjk .mk-g{grid-template-columns:repeat(2,1fr)}}"+
  "@media(max-width:560px){.mjk{border-width:40px;border-image-width:40px}.mjk .mk-g{grid-template-columns:1fr}.mjk .mk-w{font-size:34px}}";
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function build(){
    var w=document.createElement('div');w.className='mjk';
    var h='<div class="mk-g">';
    R.forEach(function(r){
      var href=HAS[r[0]]?'/nakit/'+r[0]+'/':'mailto:marina.rakic1806@gmail.com?subject='+encodeURIComponent('Upit: Prsten '+r[2]);
      var SZ={'36':56,'38':58,'37':58,'35':58};var sp=SZ[r[1]]?' style="max-width:'+SZ[r[1]]+'%;max-height:'+SZ[r[1]]+'%"':'';
      h+='<article class="mk-c"><a class="mk-it" href="'+href+'"><img class="mk-ring" src="/assets/prs/'+r[1]+'.png?v=2"'+sp+' alt="Prsten '+r[2]+'" loading="lazy"></a>'+
        '<h3 class="mk-n"><span class="mk-p">Prsten</span><span class="mk-w">'+r[2]+'</span></h3><div class="mk-st">'+r[3]+'</div><div class="mk-inf">'+r[4]+'</div><div class="mk-pr">'+r[5].toLocaleString('de-DE')+' RSD</div></article>';
    });
    w.innerHTML=h+'</div>';return w}
  function go(){
    var hh=document.querySelector('.mjh'),on=!!(hh&&hh.dataset.k==='prstenje'),ex=document.querySelector('.mjk');
    if(!on){
      if(ex)ex.remove();
      [].slice.call(document.querySelectorAll('[data-mjhid]')).forEach(function(g){g.style.display=g.getAttribute('data-mjhd')||'';g.removeAttribute('data-mjhid');g.removeAttribute('data-mjhd')});
      return}
    var f=document.querySelector('.mjp');if(!f)return;
    var g=f;while(g.parentElement&&g.parentElement.querySelectorAll('.mjp').length<2)g=g.parentElement;
    g=g.parentElement;if(!g)return;
    if(!ex){ex=build();g.parentNode.insertBefore(ex,g.nextSibling)}
    if(!g.getAttribute('data-mjhid')){g.setAttribute('data-mjhd',g.style.display||'')}g.style.setProperty('display','none','important');g.setAttribute('data-mjhid','1');
  }
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',go);go();
  var t=0,iv=setInterval(function(){go();if(++t>60)clearInterval(iv)},250);
  addEventListener('pageshow',go);
})();
