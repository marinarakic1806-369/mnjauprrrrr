/* Zajednicka animacija dugmeta (zlatna traka oko dugmeta, blink) za sva .hb dugmad */
(function(){
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var L=160,T=150,items=[],raf=0;
  var WP=[[1.25,-2.6],[0.95,-1.7],[0.6,-0.95],[0.2,-0.3],[-0.3,0.4],[-0.8,0.85],[-1.05,0.05],[-0.75,-0.85],[-0.2,-0.5],[0.1,0.05],[0.6,0.8],[1.05,0.1],[0.75,-0.85],[0.15,-0.55],[-0.2,0.0],[-0.6,0.6],[-0.9,0.1],[-0.6,-0.7],[-0.1,-0.3],[0.3,0.2],[0.8,0.9],[1.1,0.3]];
  var DUR=7,PAUSE=1.2;
  function cr(p0,p1,p2,p3,u){var u2=u*u,u3=u2*u;return .5*((2*p1)+(-p0+p2)*u+(2*p0-5*p1+4*p2-p3)*u2+(-p0+3*p1-3*p2+p3)*u3)}
  function at(it,s){var n=WP.length-1,f=Math.max(0,Math.min(.9999,s))*n,i=Math.floor(f),u=f-i;var P=function(k){return WP[Math.max(0,Math.min(n,k))]};
    return {x:it.bw*cr(P(i-1)[0],P(i)[0],P(i+1)[0],P(i+2)[0],u),y:it.bh*cr(P(i-1)[1],P(i)[1],P(i+1)[1],P(i+2)[1],u)}}
  function init(b){
    if(b.dataset.hb)return;b.dataset.hb='1';
    var w=document.createElement('span');w.className='hb-wrap';
    if(b.parentNode&&b.parentNode.classList.contains('hb-wrap'))w=b.parentNode;
    else{
      // zadrzi poziciju: prenesi klase rasporeda sa dugmeta na omotac
      b.parentNode.insertBefore(w,b);w.appendChild(b);
    }
    var c=document.createElement('canvas');c.setAttribute('aria-hidden','true');w.insertBefore(c,b);
    var it={b:b,w:w,c:c,x:c.getContext('2d'),W:0,H:0,bw:0,bh:0,start:0,F:null,inside:false,fl:0,last:0,vis:false,ptr:null,ptrT:0,flT:0};
    w.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();it.ptr={x:(e.clientX-r.left)*(c.offsetWidth/r.width),y:(e.clientY-r.top)*(c.offsetHeight/r.height)};it.ptrT=performance.now()});
    if('IntersectionObserver' in window)new IntersectionObserver(function(en){it.vis=en[0].isIntersecting;if(it.vis){it.start=0;kick()}},{threshold:.05}).observe(w);else it.vis=true;
    items.push(it);
  }
  function size(it){var w=it.c.offsetWidth,h=it.c.offsetHeight,d=Math.min(2,devicePixelRatio||1);it.bw=it.b.offsetWidth;it.bh=it.b.offsetHeight;if(w===it.W&&h===it.H)return;it.W=w;it.H=h;it.c.width=Math.round(w*d);it.c.height=Math.round(h*d);it.x.setTransform(d,0,0,d,0,0)}
  function draw(it,now){
    var dt=Math.min(50,now-(it.last||now));it.last=now;size(it);if(!it.W)return;
    var gx=it.x,W=it.W,H=it.H,cx=L+it.bw/2,cy=T+it.bh/2,bw=it.bw,bh=it.bh,tx,ty,live=false;
    if(!it.start)it.start=now;
    gx.globalCompositeOperation='destination-out';gx.fillStyle='rgba(0,0,0,'+Math.min(1,0.026*dt/16.7).toFixed(3)+')';gx.fillRect(0,0,W,H);
    if(it.ptr&&now-it.ptrT<1500){tx=it.ptr.x;ty=it.ptr.y;live=true}
    else if(!rm){var ph=((now-it.start)/1000)%(DUR+PAUSE);if(ph<DUR){var q=at(it,ph/DUR);tx=cx+q.x;ty=cy+q.y;live=true}}
    if(!it.F)it.F=[0,1,2].map(function(){return {x:cx+bw*1.25,y:cy-bh*2.6,px:0,py:0,ok:false}});
    var rates=[.26,.17,.11],wid=[26,34,22],al=[.34,.22,.18];
    if(live){
      for(var i=0;i<3;i++){
        var f=it.F[i];f.px=f.x;f.py=f.y;
        var ox=i===0?0:(i===1?-bw*0.07:bw*0.06),oy=i===0?0:(i===1?bh*0.12:-bh*0.1);
        f.x+=(tx+ox-f.x)*rates[i];f.y+=(ty+oy-f.y)*rates[i];
        if(!f.ok){f.px=f.x;f.py=f.y;f.ok=true}
        gx.globalCompositeOperation='source-over';gx.lineCap='round';gx.lineJoin='round';
        gx.beginPath();gx.moveTo(f.px,f.py);gx.lineTo(f.x,f.y);
        gx.strokeStyle='rgba(226,206,160,'+al[i]+')';gx.lineWidth=wid[i];gx.stroke();
        if(i===0){gx.strokeStyle='rgba(252,244,224,.45)';gx.lineWidth=10;gx.stroke()}
      }
      var hx=it.F[0].x-L,hy=it.F[0].y-T,nowIn=hx>bw*0.05&&hx<bw*0.95&&hy>bh*0.1&&hy<bh*0.9;
      if(nowIn&&!it.inside&&now-it.fl>3500){it.fl=now;it.b.classList.add('flash');clearTimeout(it.flT);it.flT=setTimeout(function(){it.b.classList.remove('flash')},420)}
      it.inside=nowIn
    }else{it.F.forEach(function(f){f.ok=false;f.x=cx+bw*1.25;f.y=cy-bh*2.6})}
  }
  function tick(now){raf=0;var any=false;items.forEach(function(it){if(it.vis){any=true;draw(it,now)}});if(any)raf=requestAnimationFrame(tick)}
  function kick(){if(!raf)raf=requestAnimationFrame(tick)}
  function scan(){document.querySelectorAll('.hb').forEach(init)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
  window.addEventListener('load',scan);
})();
/* bljesak pri dodiru: svako dugme .hb i dugme u Kamen po natalu */
(function(){
  var T=null;
  function hit(e){
    var b=e.target.closest&&e.target.closest('.hb,#kp .cta');if(!b)return;
    b.classList.add('flash','tapflash');clearTimeout(b._ft);b._ft=setTimeout(function(){b.classList.remove('flash','tapflash')},560);
  }
  document.addEventListener('pointerdown',hit,{passive:true});
  document.addEventListener('touchstart',hit,{passive:true});
})();
