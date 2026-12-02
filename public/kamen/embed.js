(function(){
  var tries=0,last=null,stable=0;
  function go(){
    var k=document.getElementById('kp');
    if(k&&k===last&&document.getElementById('note')){stable++}else{stable=0;last=k}
    if(stable>=2){ (function(){
(function(){
  var $=function(s){return document.querySelector(s)};
  var root=$('#kp'),stage=$('#stage'),cam=$('#cam'),env=$('#env'),word=$('#word'),wsub=$('#wsub'),l1=$('#l1'),l2=$('#l2'),hint=$('#hint'),cta=document.getElementById('cta')||document.createElement('a');
  var c0=$('#c0'),b0=$('#b0'),bq=$('#bq'),beats=[b0,$('#b1'),$('#b3')],D=.34;
  var clamp=function(v){return v<0?0:v>1?1:v};
  var span=function(p,a,b){if(a.length){b=a[1];a=a[0]}return clamp((p-a)/(b-a))};
  var eio=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},eo=function(t){return 1-Math.pow(1-t,3)},mix=function(a,b,t){return a+(b-a)*t};
  var RATIO=1566/1368,RV=837/800;
  var BEATS=[[.34,.39,.46,.50],[.62,.67,.74,.78],[.76,.80,.935,.96]];
  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W=0,H=0,L={},WW=0,WH=0;
  function px(v){return v.toFixed(2)+'px'}

  function layout(){
    var nv=document.querySelector('[data-nav]');root.style.setProperty('--navh',(nv?Math.round(nv.getBoundingClientRect().height):0)+'px');var r=stage.getBoundingClientRect();W=r.width;H=r.height;
    var wide=W>=H*1.05,X={wide:wide};
    if(!wide){
      X.bw=Math.min(W*0.92,H*0.58/RATIO);X.cx0=W/2;X.cy0=H*0.5;
      X.sw=Math.min(W*0.26,H*0.13/RATIO);X.top=H*0.035;
      X.cx1=W/2;X.cy1=X.top+X.sw*RATIO/2;
      X.zTop=H*0.70;X.zw=Math.min(W*0.88,520);X.zl=(W-X.zw)/2;
      var aH=H*0.5;
      X.ax=W/2;X.ay=H*0.5;X.wMax=W*0.78;
      X.vSolo=Math.min(W*0.82,H*0.40/RV);
      X.byA=H*0.44;X.byF=H*0.42;X.wyF=H*0.14;
    }else{
      X.bw=Math.min(H*0.74/RATIO,W*0.5);X.cx0=W/2;X.cy0=H*0.54;
      X.sw=Math.min(W*0.24,H*0.34/RATIO);X.top=H*0.07;
      X.cx1=W*0.2;X.cy1=X.top+X.sw*RATIO/2;
      X.zw=Math.min(W*0.6,680);X.zl=(W-X.zw)/2;X.zTop=X.top+X.sw*RATIO+H*0.07;
      X.ax=W/2;X.ay=H*0.50;X.wMax=W*0.62;
      X.vSolo=Math.min(W*0.46,H*0.53/RV);
      X.byA=H*0.53;X.byF=H*0.51;X.wyF=H*0.25;
    }
    var NV=parseFloat(root.style.getPropertyValue('--navh'))||0;X.NV=NV;X.short=!wide&&(H+NV)<W*1.5;if(X.short)X.ay=H*0.28;
    if(window.innerWidth<=860&&!wide){X.ay=H*0.5+H*0.055-58}
    L=X;
    document.getElementById('note').style.top=wide?'19.5%':'20%';
    env.style.width=px(L.bw);
    // note on the paper
    var fs=L.bw*0.19;
    [l1,l2].forEach(function(e){e.style.fontSize=px(fs)});
    var max=L.bw*0.59*0.8,wm=Math.max(l1.offsetWidth,l2.offsetWidth,1);
    if(wm>max){fs=fs*max/wm;[l1,l2].forEach(function(e){e.style.fontSize=px(fs)})}
    // big word behind the bracelets
    var wf=Math.min(L.wMax/5.6,H*(L.short?0.13:(L.wide?0.14:0.2)));
    word.style.fontSize=px(wf);
    var ww=Math.max(word.offsetWidth,1);
    if(ww>L.wMax){wf=wf*L.wMax/ww;word.style.fontSize=px(wf)}
    WW=word.offsetWidth;WH=word.offsetHeight;
    cam.style.transformOrigin=L.ax+'px '+(H*0.45)+'px';
    var ts=wide?Math.max(22,Math.min(34,W*0.026)):Math.max(20,Math.min(28,W*0.064));
    beats.concat([bq]).forEach(function(b){
      b.style.width=px(L.zw);b.style.left=px(L.zl);b.style.top=px(L.zTop);
      b.querySelector('h2').style.fontSize=px(ts);
    });
    // the last block never runs off the bottom
    var lb=beats[beats.length-1];
    L.bx=L.ax;L.wxF=L.ax;L.wsF=0.6;L.compact=false;
    {
      // text always sits right under the bracelet; on a short screen the title moves to the left of the bracelet
      var gap=H*(L.wide?0.055:0.075),lh=lb.offsetHeight-(L.wide?H*0.05:0),bh=L.vSolo*RV;
      if(L.wide&&!L.short){
        // sve u sredini ekrana: narukvica + tekst + dugme kao jedna celina
        var ex=H*0.03,gh=bh+gap+lh+ex;
        if(gh>H*0.93){bh=H*0.93-gap-lh-ex;L.vSolo=bh/RV;gh=H*0.93}
        var t0=Math.max((H-gh)/2+ex,H*0.15);L.byF=t0+bh/2;L.byA=L.byF+H*0.02;L.wyF=Math.max(H*0.07,t0-H*0.01);
      }
      var room=H*0.97-lh-gap,bot=L.byF+bh/2;
      if(bot>room||L.short){
        var need=room-H*0.1;                       // height available for the bracelet
        if(L.short||(!L.wide&&need<bh*0.82-L.NV*0.9)){
          L.compact=true;
          L.vSolo=Math.min(W*0.5,Math.max(need,H*0.2)/RV);bh=L.vSolo*RV;L.byA=0;
          L.byF=Math.max(H*0.07+bh/2,Math.min(room-bh/2,H*0.1+bh/2));L.byA=L.byF+H*0.02;
          L.bx=W*0.69;L.wxF=W*0.24;L.wsF=Math.min(1,(W*0.38)/WW);L.wyF=L.byF;
        }else{
          L.byF-=bot-room;L.byA=L.byF+H*0.02;
          L.wyF=Math.max(H*0.07,L.byF-bh/2-H*0.06);
        }
      }
      if(!L.compact){var nt=H*0.12,ob=L.byF+bh/2;if(L.byF-bh/2<nt){bh=ob-nt;L.vSolo=bh/RV;L.byF=nt+bh/2;L.byA=L.byF+H*0.02;c0.style.width=px(L.vSolo)}}
      var tp=L.byF+bh/2+gap;
      beats.forEach(function(x){x.style.top=px(tp)});
      beats[0].style.top=px(tp+H*0.07);
      c0.style.width=px(L.vSolo);
    }
    [b0,bq].forEach(function(b){b.querySelector('h2').style.fontSize=px(ts*1.25)});
    beats[1].style.top=px(tp-H*0.01);
    [b0,bq].forEach(function(b){b.style.top=px(Math.max(H*0.08,(H-b.offsetHeight)/2-H*0.02))});
  }

  // liquid glass: gold strokes that follow the finger or drift on their own behind the button
  var gb=document.getElementById('gb')||document.createElement('div'),gc=document.getElementById('gc')||document.createElement('canvas'),gx=gc.getContext('2d'),gW=0,gH=0,gOn=false,gRaf=0,gLast=0,gt=0,gp=null,gPtr=null,gPtrT=-9999;
  // isto staklo i animacija kao dugme u hero (dim-zmija oko dugmeta i blink)
  var gL=160,gT=150,gbw=0,gbh=0,gStart=0,gF=null,gIn=false,gFlT=0,gLastFl=0,gCta=gb.querySelector('.cta');
  var WP=[[1.25,-2.6],[0.95,-1.7],[0.6,-0.95],[0.2,-0.3],[-0.3,0.4],[-0.8,0.85],[-1.05,0.05],[-0.75,-0.85],[-0.2,-0.5],[0.1,0.05],[0.6,0.8],[1.05,0.1],[0.75,-0.85],[0.15,-0.55],[-0.2,0.0],[-0.6,0.6],[-0.9,0.1],[-0.6,-0.7],[-0.1,-0.3],[0.3,0.2],[0.8,0.9],[1.1,0.3]];
  var gDUR=7,gPAUSE=1.2;
  function cr(p0,p1,p2,p3,u){var u2=u*u,u3=u2*u;return .5*((2*p1)+(-p0+p2)*u+(2*p0-5*p1+4*p2-p3)*u2+(-p0+3*p1-3*p2+p3)*u3)}
  function gAt(q){var n=WP.length-1,f=Math.max(0,Math.min(.9999,q))*n,i=Math.floor(f),u=f-i;var P=function(k){return WP[Math.max(0,Math.min(n,k))]};
    return {x:gbw*cr(P(i-1)[0],P(i)[0],P(i+1)[0],P(i+2)[0],u),y:gbh*cr(P(i-1)[1],P(i)[1],P(i+1)[1],P(i+2)[1],u)}}
  function gSize(){var w=gc.offsetWidth,h=gc.offsetHeight,d=Math.min(2,window.devicePixelRatio||1);gbw=gCta.offsetWidth;gbh=gCta.offsetHeight;if(w===gW&&h===gH)return;gW=w;gH=h;gc.width=Math.round(w*d);gc.height=Math.round(h*d);gx.setTransform(d,0,0,d,0,0)}
  gb.addEventListener('pointermove',function(e){var r=gc.getBoundingClientRect();gPtr={x:(e.clientX-r.left)*(gc.offsetWidth/r.width),y:(e.clientY-r.top)*(gc.offsetHeight/r.height)};gPtrT=performance.now()});
  function gTick(now){
    gRaf=0;if(!gOn)return;
    var dt=Math.min(50,now-gLast);gLast=now;gSize();
    if(!gW){gRaf=requestAnimationFrame(gTick);return}
    if(!gStart)gStart=now;
    var cx=gL+gbw/2,cy=gT+gbh/2,tx,ty,live=false;
    gx.globalCompositeOperation='destination-out';gx.fillStyle='rgba(0,0,0,'+Math.min(1,0.026*dt/16.7).toFixed(3)+')';gx.fillRect(0,0,gW,gH);
    if(gPtr&&now-gPtrT<1500){tx=gPtr.x;ty=gPtr.y;live=true}
    else if(!still){var ph=((now-gStart)/1000)%(gDUR+gPAUSE);if(ph<gDUR){var q=gAt(ph/gDUR);tx=cx+q.x;ty=cy+q.y;live=true}}
    if(!gF)gF=[0,1,2].map(function(){return {x:cx+gbw*1.25,y:cy-gbh*2.6,px:0,py:0,ok:false}});
    var rates=[.26,.17,.11],wid=[26,34,22],al=[.34,.22,.18];
    if(live){
      for(var i=0;i<3;i++){
        var f=gF[i];f.px=f.x;f.py=f.y;
        var ox=i===0?0:(i===1?-gbw*0.07:gbw*0.06),oy=i===0?0:(i===1?gbh*0.12:-gbh*0.1);
        f.x+=(tx+ox-f.x)*rates[i];f.y+=(ty+oy-f.y)*rates[i];
        if(!f.ok){f.px=f.x;f.py=f.y;f.ok=true}
        gx.globalCompositeOperation='source-over';gx.lineCap='round';gx.lineJoin='round';
        gx.beginPath();gx.moveTo(f.px,f.py);gx.lineTo(f.x,f.y);
        gx.strokeStyle='rgba(226,206,160,'+al[i]+')';gx.lineWidth=wid[i];gx.stroke();
        if(i===0){gx.strokeStyle='rgba(252,244,224,.45)';gx.lineWidth=10;gx.stroke()}
      }
      var hx=gF[0].x-gL,hy=gF[0].y-gT,nowIn=hx>gbw*0.05&&hx<gbw*0.95&&hy>gbh*0.1&&hy<gbh*0.9;
      if(nowIn&&!gIn&&now-gLastFl>3500){gLastFl=now;gCta.classList.add('flash');clearTimeout(gFlT);gFlT=setTimeout(function(){gCta.classList.remove('flash')},420)}
      gIn=nowIn
    }else{gF.forEach(function(f){f.ok=false;f.x=cx+gbw*1.25;f.y=cy-gbh*2.6})}
    gRaf=requestAnimationFrame(gTick);
  }
  function glass(on){
    if(on===gOn)return;gOn=on;
    if(on){gLast=performance.now();if(!gRaf)gRaf=requestAnimationFrame(gTick)}
    else{if(gRaf){cancelAnimationFrame(gRaf);gRaf=0}gx.clearRect(0,0,gc.width,gc.height);gF=null;gStart=0}
  }

  var lastCta=-1;
  function render(p){
    try{var uh=document.querySelector('#utisci .u-head');if(uh){var ut=uh.getBoundingClientRect().top,vh=window.innerHeight,uo=Math.max(0,Math.min(1,(vh*.66-ut)/(vh*.14)));uh.style.opacity=uo.toFixed(3);uh.style.transform='none'}}catch(e){}
    var pr=p;p=still?p:clamp((p-D)/(1-D));var MOB=!still&&window.innerWidth<=860;if(MOB)p=.2+.8*pr;
    // envelope: big in the middle, then up into the corner
    var e=still?1:eio(span(p,[.28,.42]));
    var s=mix(1,0.8,e),y=mix(L.cy0,-L.bw*RATIO*0.62,e);
    env.style.transform='translate3d('+px(L.cx0-L.bw/2)+','+px(y-L.bw*RATIO/2)+',0) scale('+s.toFixed(4)+')';
    var eop=(1-(still?1:eio(span(p,[.31,.42]))))*(still?1:eo(span(MOB?1:pr,[.29,.34])));
    env.style.opacity=eop.toFixed(3);env.style.visibility=eop<.002?'hidden':'visible';
    // writing on the paper
    var t=still?1:eo(span(p,[.08,.24]));
    var t1=span(t,0,.55),t2=span(t,.45,1);
    l1.style.clipPath='inset(-25% '+((1-t1)*100).toFixed(2)+'% -25% 0)';
    l2.style.clipPath='inset(-25% '+((1-t2)*100).toFixed(2)+'% -25% 0)';
    var shine=(p*320).toFixed(1)+'% 0';
    l1.style.backgroundPosition=shine;l2.style.backgroundPosition=shine;
    hint.style.opacity=(still?0:1-span(pr,[.02,.07])).toFixed(3);

    // camera pushes in slowly
    var z=still?1.03:1+0.05*eio(span(p,[.44,.88]));
    cam.style.transform='scale('+z.toFixed(4)+')';

    // the big word: sharpens in behind, then floats up and blurs away
    var wi=still?1:eo(span(p,[.37,.49])),wo=still?1:eio(span(p,MOB?[.56,.64]:(L.compact?[.58,.68]:[.58,.67])));
    var wop=wi*(1-Math.min(1,wo*1.5)),wb=(1-wi)*18+wo*1.6,wsc=mix(1,L.wsF,wo),wy=mix(L.ay-H*0.07,L.wyF,wo),wx=mix(L.ax,L.wxF,wo);
    word.style.opacity=wop.toFixed(3);
    word.style.transform='translate3d('+px(wx-WW/2)+','+px(wy-WH/2)+',0) scale('+wsc.toFixed(4)+')';
    word.style.filter=(wb>.05?'blur('+wb.toFixed(2)+'px) ':'')+'drop-shadow(0 2px 14px rgba(120,80,20,.22))';
    word.style.backgroundPosition=((p*260)).toFixed(1)+'% 0';
    word.style.visibility=wop<.002?'hidden':'visible';
    var sw=Math.min(L.zw||560,Math.max(300,W*0.4)),so=still?1:eo(span(p,[.42,.52]))*(1-Math.min(1,wo*1.8));
    wsub.style.width=px(sw);wsub.style.transform='translate3d('+px(L.ax-sw/2)+','+px(L.ay-H*0.07+WH/2+H*0.03)+',0)';wsub.style.opacity=so.toFixed(3);wsub.style.filter=(1-so>.05&&wo<.02?'blur('+((1-so)*8).toFixed(1)+'px)':'');wsub.style.visibility=so<.002?'hidden':'visible';

    // the bracelet sharpens out of the haze, with a soft shadow to the right
    var a1=still?1:eo(span(p,MOB?[.6,.7]:(L.compact?[.64,.74]:[.66,.75])));
    var shadow='drop-shadow(14px 12px 14px rgba(70,45,15,.30))';
    c0.style.width=px(L.vSolo);
    var fo=still?0:eio(span(p,[.9,.93]));c0.style.opacity=(a1*(1-fo)).toFixed(3);
    var by=L.compact?L.byF:mix(L.byA,L.byF,wo)-H*0.035;
    c0.style.transform='translate3d('+px((L.compact?L.bx:mix(L.ax,L.bx,wo))-L.vSolo/2)+','+px(by-L.vSolo*RV/2+(1-a1)*22)+',0) scale('+(0.9+0.1*a1).toFixed(4)+')';
    c0.style.filter=((1-a1)>.01?'blur('+((1-a1)*16).toFixed(2)+'px) ':'')+shadow;
    c0.style.visibility=(a1*(1-fo))<.002?'hidden':'visible';

    // uvodni tekstovi pre koverte: Ti nisi samo tvoj znak -> Otkrij energiju koja nedostaje tvom natalu
    [[b0,0,0,.06,.125],[bq,.115,.18,.27,.325]].forEach(function(a){
      var b=a[0],o=0,dy=0,bl=0;if(MOB){b.style.opacity='0';b.style.visibility='hidden';return}
      if(!still){var en=b===b0?1:eo(span(pr,[a[1],a[2]])),ex=eio(span(pr,[a[3],a[4]]));o=en*(1-ex);dy=(1-en)*28-ex*28;bl=(1-en)*12+ex*12}
      b.style.opacity=o.toFixed(3);b.style.transform='translate3d(0,'+px(dy)+',0)';
      b.style.filter=bl>.05&&o>.002?'blur('+bl.toFixed(2)+'px)':'none';b.style.visibility=o<.002?'hidden':'visible';
    });
    // text
    var ctaOn=0;
    for(var j=1;j<beats.length;j++){
      var q=BEATS[j],o,dy,bl;
      if(still){o=(j===2)?1:0;dy=0;bl=0}
      else{
        var en=eo(span(p,[q[0],q[1]])),ex=eio(span(p,[q[2],q[3]]));
        o=en*(1-ex);dy=(1-en)*14-ex*14;bl=(1-en)*6+ex*6;
      }
      var b=beats[j];if(MOB&&j===1)o=0;
      b.style.opacity=o.toFixed(3);
      b.style.transform='translate3d(0,'+px(dy)+',0)';
      b.style.filter=bl>.05&&o>.002?'blur('+bl.toFixed(2)+'px)':'none';
      b.style.visibility=o<.002?'hidden':'visible';
      if(j===2)ctaOn=o>.5?1:0;
    }
    if(ctaOn!==lastCta){lastCta=ctaOn;glass(!!ctaOn);cta.tabIndex=ctaOn?0:-1;beats[2].style.pointerEvents=ctaOn?'auto':'none'}
  }

  function target(){
    var r=root.getBoundingClientRect(),run=r.height-H;
    return run>0?clamp(-r.top/run):0;
  }
  var cur=0,raf=0,last=0;
  function tick(now){
    raf=0;var dt=Math.min(64,now-last);last=now;
    var g=target(),ease=1-Math.pow(1-.12,dt/16.67);
    cur+=(g-cur)*ease;if(Math.abs(g-cur)<.00005)cur=g;
    render(cur);
    if(cur!==g)raf=requestAnimationFrame(tick);
  }
  function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}

  layout();cur=still?1:target();render(cur);
  if(still){root.style.height='100svh'}
  window.__kp={set:function(p){cur=p;render(p)}};
  if(document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){layout();render(cur)})}
  new ResizeObserver(function(){layout();render(cur)}).observe(stage);
  window.addEventListener('scroll',kick,{passive:true});
})();
})(); requestAnimationFrame(function(){requestAnimationFrame(function(){k.classList.add('kp-ready')})}); return }
    if(++tries<200) setTimeout(go,100);
  }
  go();
})();