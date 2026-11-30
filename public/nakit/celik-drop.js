/* Celik: kad se skroluje dalje, papir sa tekstom upada u crnu kovertu, iza papira sa mackicom */
(function(){
  if(!/^\/celik\/?$/.test(location.pathname))return;
  var clone=null,R0=null,css=document.createElement('style');
  css.textContent='html.mj-drop .li-card{visibility:hidden!important}#mj-drop{position:absolute;left:0;top:0;z-index:30;pointer-events:none;transform-origin:50% 0;background-color:#f8f4e9;background-size:100% 100%;box-shadow:0 14px 34px rgba(60,40,20,.22),0 2px 6px rgba(60,40,20,.12);display:none;will-change:transform,clip-path}';
  document.head.appendChild(css);
  function ease(k){return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2}
  function upd(){
    var sec=document.getElementById('li-koverta'),card=document.querySelector('.li-card'),paper=document.querySelector('#mfoot .f-paper');
    if(!sec||!card||!paper)return;
    var sr=sec.getBoundingClientRect(),y=scrollY,d=sr.bottom-innerHeight;
    if(d>1){
      if(d<700){var r=card.getBoundingClientRect();if(r.width>50)R0={x:r.left+scrollX,y:r.top+y,w:r.width,h:r.height,y0:y}}
      if(clone)clone.style.display='none';
      document.documentElement.classList.remove('mj-drop');return;
    }
    if(!R0)return;
    var S0=y-d*-1; /* scroll na kom stage pušta: y + d (d<=0) */
    S0=y+d;
    var pr=paper.getBoundingClientRect(),pTop=pr.top+y,pCx=pr.left+scrollX+pr.width/2;
    var S1=pTop-innerHeight*.6;if(S1<=S0+80)S1=S0+80;
    var t=(y-S0)/(S1-S0);
    if(t<=0||t>=1.02){if(clone)clone.style.display='none';document.documentElement.classList.toggle('mj-drop',t>=1.02);return}
    if(!clone){clone=document.createElement('div');clone.id='mj-drop';var ph=card.querySelector('.li-card-photo');if(ph&&ph.src)clone.style.backgroundImage='url("'+ph.src+'")';document.body.appendChild(clone)}
    var k=ease(Math.min(1,t)),Y0=R0.y+(S0-R0.y0)*0,sc=1-k*(1-Math.min(.5,(pr.width*.82)/R0.w));
    var cx0=R0.x+R0.w/2,cx=cx0+(pCx-cx0)*k,Yc=(R0.y+R0.y0*0)+((pTop+12)-R0.y)*k;
    /* R0.y je mereno na skrolu R0.y0 (stage se ne pomera), pa je stranicna pozicija na S0: R0.y - R0.y0 + S0 */
    var yStart=R0.y-R0.y0+S0;Yc=yStart+((pTop+12)-yStart)*k;
    clone.style.width=R0.w+'px';clone.style.height=R0.h+'px';clone.style.display='block';
    clone.style.transform='translate('+(cx-R0.w/2)+'px,'+Yc+'px) scale('+sc+')';
    var vis=Math.max(0,(pTop-Yc)/sc);clone.style.clipPath='inset(0 0 '+Math.max(0,R0.h-vis)+'px 0)';
    document.documentElement.classList.add('mj-drop');
  }
  var raf=0;function q(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;upd()})}
  addEventListener('scroll',q,{passive:true});addEventListener('resize',function(){R0=null;q()});
  setInterval(q,500);
})();
