/* Pocetna: skrol se hvata na 3 mesta: "Pronadji svoj kamen" -> naslov utisaka -> kartice utisaka */
(function(){
  if(!/^\/(index\.html)?$/.test(location.pathname)||(location.hash&&location.hash!=='#'))return;
  var busy=false,tmr=null;
  function pts(){
    var kp=document.getElementById('kp'),u=document.getElementById('utisci');
    if(!kp||!u)return null;
    var h=u.querySelector('.u-head'),row=u.querySelector('.u-row');
    if(!h||!row)return null;
    var y=scrollY,nav=74;
    var a=kp.getBoundingClientRect().bottom+y-innerHeight;
    var b=h.getBoundingClientRect().top+y-nav-14;
    var c=row.getBoundingClientRect().top+y-nav-18;
    return (innerWidth>860&&a<b&&b<c)?[a,b,c]:null;
  }
  function go(to){
    busy=true;var from=scrollY,t0=performance.now(),d=Math.max(450,Math.min(900,Math.abs(to-from)*1.1));
    (function f(t){var k=Math.min(1,(t-t0)/d);k=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;scrollTo(0,from+(to-from)*k);
      if(k<1)requestAnimationFrame(f);else setTimeout(function(){busy=false},120)})(t0);
  }
  function step(dir){
    var P=pts();if(!P)return false;var y=scrollY;
    if(dir>0){if(y<P[0]-30||y>=P[2]-24)return false;var n=P.filter(function(p){return p>y+24})[0];if(n==null)return false;go(n);return true}
    if(y<=P[0]+24||y>P[2]+260)return false;
    var q=P.filter(function(p){return p<y-24});if(!q.length)return false;go(q[q.length-1]);return true;
  }
  addEventListener('wheel',function(e){
    if(e.ctrlKey||Math.abs(e.deltaY)<4)return;
    if(busy){var P=pts();if(P&&scrollY>P[0]-60&&scrollY<P[2]+60)e.preventDefault();return}
    if(step(e.deltaY>0?1:-1))e.preventDefault();
  },{passive:false});
  addEventListener('keydown',function(e){
    var k=e.key;if(!/^(ArrowDown|ArrowUp|PageDown|PageUp| )$/.test(k)||/input|textarea|select/i.test((e.target||{}).tagName))return;
    var dir=(k==='ArrowUp'||k==='PageUp'||(k===' '&&e.shiftKey))?-1:1;
    if(!busy&&step(dir))e.preventDefault();
  });
})();
