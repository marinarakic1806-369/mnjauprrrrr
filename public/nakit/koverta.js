(()=>{var wu=window.React;var{useEffect:$a,useRef:bl,useState:Nl,useMemo:Ig,useCallback:yg,createElement:Ag,Fragment:Eg}=wu;var rc=0,zo=1,ac=2;var Us=1,sa=2,Zn=3,$i=0,_e=1,Xe=2,gn=0,Jn=1,Uo=2,Bo=3,jo=4,oc=5;var Mn=100,lc=101,cc=102,uc=103,hc=104,dc=200,fc=201,pc=202,mc=203,Fo=204,Ho=205,gc=206,Mc=207,xc=208,Ic=209,yc=210,Ac=211,Ec=212,vc=213,Tc=214,br=0,Nr=1,wr=2,Bn=3,Cr=4,Lr=5,Dr=6,Pr=7,ra=0,Sc=1,Rc=2,Ei=0,ko=1,Vo=2,Wo=3,Bs=4,Go=5,Xo=6,js=7;var qo=300,xn=301,Kn=302,aa=303,oa=304,jn=1e3,ei=1001,_r=1002,we=1003,bc=1004;var Fs=1005;var Pe=1006,la=1007;var di=1008;var qe=1009,Qo=1010,Yo=1011,$n=1012,ca=1013,fi=1014,ri=1015,pi=1016,ua=1017,ha=1018,In=1020,Zo=35902,Jo=35899,Ko=1021,$o=1022,mi=1023,Di=1026,zi=1027,da=1028,fa=1029,tn=1030,pa=1031;var ma=1033,Hs=33776,ks=33777,Vs=33778,Ws=33779,ga=35840,Ma=35841,xa=35842,Ia=35843,ya=36196,Aa=37492,Ea=37496,va=37488,Ta=37489,Gs=37490,Sa=37491,Ra=37808,ba=37809,Na=37810,wa=37811,Ca=37812,La=37813,Da=37814,Pa=37815,_a=37816,Oa=37817,za=37818,Ua=37819,Ba=37820,ja=37821,Fa=36492,Ha=36494,ka=36495,Va=36283,Wa=36284,Xs=36285,Ga=36286;var ps=2300,Or=2301,Tr=2302,No=2303,wo=2400,Co=2401,Lo=2402;var Nc=3200;var qs=0,wc=1,gi="",Te="srgb",ms="srgb-linear",gs="linear",le="srgb";var Sr=7680;var Cc=519,Lc=512,Dc=513,Pc=514,tl=515,_c=516,Oc=517,el=518,il=519,zc=35044,Xa=35048;var nl="300 es",ii=2e3,Fn=2001;function Cu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Lu(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Hn(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uc(){let n=Hn("canvas");return n.style.display="block",n}var wl={},kn=null;function sl(...n){let t="THREE."+n.shift();kn?kn("log",t,...n):console.log(t,...n)}function Bc(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ot(...n){n=Bc(n);let t="THREE."+n.shift();if(kn)kn("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ft(...n){n=Bc(n);let t="THREE."+n.shift();if(kn)kn("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function hn(...n){let t=n.join(" ");t in wl||(wl[t]=!0,Ot(...n))}function jc(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Fc={[br]:br,[wr]:Dr,[Cr]:Cr,[Bn]:Lr,[Nr]:Nr,[Dr]:wr,[Pr]:Pr,[Lr]:Bn},xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var to=Math.PI/180,zr=180/Math.PI;function Qs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]).toLowerCase()}function Jt(n,t,e){return Math.max(t,Math.min(e,n))}function Du(n,t){return(n%t+t)%t}function eo(n,t,e){return(1-e)*n+e*t}function Hc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pu(n,t){if(t.constructor===Float32Array)return n;let e=rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function _u(n,t){if(t.constructor===Float32Array)return n;let e=rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(f!==y||c!==u||l!==d||h!==g){let p=c*u+l*d+h*g+f*y;p<0&&(u=-u,d=-d,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let T=Math.acos(p),R=Math.sin(T);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R,c=c*m+u*o,l=l*m+d*o,h=h*m+g*o,f=f*m+y*o}else{c=c*m+u*o,l=l*m+d*o,h=h*m+g*o,f=f*m+y*o;let T=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=T,l*=T,h*=T,f*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-o*d,t[e+2]=l*g+h*d+o*u-c*f,t[e+3]=h*g-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),u=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},io=new _,Cl=new Ge,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],y=s[0],p=s[3],m=s[6],T=s[1],R=s[4],A=s[7],b=s[2],E=s[5],M=s[8];return r[0]=a*y+o*T+c*b,r[3]=a*p+o*R+c*E,r[6]=a*m+o*A+c*M,r[1]=l*y+h*T+f*b,r[4]=l*p+h*R+f*E,r[7]=l*m+h*A+f*M,r[2]=u*y+d*T+g*b,r[5]=u*p+d*R+g*E,r[8]=u*m+d*A+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*l-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(i*c-l*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(no.makeScale(t,e)),this}rotate(t){return hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(no.makeRotation(-t)),this}translate(t,e){return hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(no.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},no=new Ht,Ll=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ou(){let n={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ms]:{primaries:t,whitePoint:i,transfer:gs,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:i,transfer:le,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),n}var ee=Ou();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Un(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var En,Ur=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{En===void 0&&(En=Hn("canvas")),En.width=t.width,En.height=t.height;let s=En.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=En}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hn("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zu=0,Vn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(so(s[a].image)):r.push(so(s[a]))}else r=so(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function so(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ur.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Uu=0,ro=new _,je=class n extends xi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ei,s=ei,r=Pe,a=di,o=mi,c=qe,l=n.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Qs(),this.name="",this.source=new Vn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ro).x}get height(){return this.source.getSize(ro).y}get depth(){return this.source.getSize(ro).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case _r:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case _r:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=qo;je.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,A=(d+1)/2,b=(m+1)/2,E=(h+u)/4,M=(f+y)/4,S=(g+p)/4;return R>A&&R>b?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=E/i,r=M/i):A>b?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=E/s,r=S/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=M/r,s=S/r),this.set(i,s,r,e),this}let T=Math.sqrt((p-g)*(p-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(p-g)/T,this.y=(f-y)/T,this.z=(u-h)/T,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Br=class extends xi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vn(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ce=class extends Br{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ms=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jr=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,h,f,u,d,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,u,d,g,y,p)}set(t,e,i,s,r,a,o,c,l,h,f,u,d,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/vn.setFromMatrixColumn(t,0).length(),r=1/vn.setFromMatrixColumn(t,1).length(),a=1/vn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,y=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-y*l,e[9]=-o*c,e[2]=y-u*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,g=l*h,y=l*f;e[0]=u+y*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=y+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,g=l*h,y=l*f;e[0]=u-y*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,y=o*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+y,e[1]=c*f,e[5]=y*l+u,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*l,g=o*c,y=o*l;e[0]=c*h,e[4]=y-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*c,d=a*l,g=o*c,y=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+y,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bu,t,ju)}lookAt(t,e,i){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Fi.crossVectors(i,Ze),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Fi.crossVectors(i,Ze)),Fi.normalize(),er.crossVectors(Ze,Fi),s[0]=Fi.x,s[4]=er.x,s[8]=Ze.x,s[1]=Fi.y,s[5]=er.y,s[9]=Ze.y,s[2]=Fi.z,s[6]=er.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],y=i[6],p=i[10],m=i[14],T=i[3],R=i[7],A=i[11],b=i[15],E=s[0],M=s[4],S=s[8],O=s[12],C=s[1],L=s[5],U=s[9],F=s[13],N=s[2],H=s[6],Y=s[10],k=s[14],it=s[3],B=s[7],G=s[11],Z=s[15];return r[0]=a*E+o*C+c*N+l*it,r[4]=a*M+o*L+c*H+l*B,r[8]=a*S+o*U+c*Y+l*G,r[12]=a*O+o*F+c*k+l*Z,r[1]=h*E+f*C+u*N+d*it,r[5]=h*M+f*L+u*H+d*B,r[9]=h*S+f*U+u*Y+d*G,r[13]=h*O+f*F+u*k+d*Z,r[2]=g*E+y*C+p*N+m*it,r[6]=g*M+y*L+p*H+m*B,r[10]=g*S+y*U+p*Y+m*G,r[14]=g*O+y*F+p*k+m*Z,r[3]=T*E+R*C+A*N+b*it,r[7]=T*M+R*L+A*H+b*B,r[11]=T*S+R*U+A*Y+b*G,r[15]=T*O+R*F+A*k+b*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],y=t[7],p=t[11],m=t[15],T=c*d-l*u,R=o*d-l*f,A=o*u-c*f,b=a*d-l*h,E=a*u-c*h,M=a*f-o*h;return e*(y*T-p*R+m*A)-i*(g*T-p*b+m*E)+s*(g*R-y*b+m*M)-r*(g*A-y*E+p*M)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],y=t[13],p=t[14],m=t[15],T=e*o-i*a,R=e*c-s*a,A=e*l-r*a,b=i*c-s*o,E=i*l-r*o,M=s*l-r*c,S=h*y-f*g,O=h*p-u*g,C=h*m-d*g,L=f*p-u*y,U=f*m-d*y,F=u*m-d*p,N=T*F-R*U+A*L+b*C-E*O+M*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return t[0]=(o*F-c*U+l*L)*H,t[1]=(s*U-i*F-r*L)*H,t[2]=(y*M-p*E+m*b)*H,t[3]=(u*E-f*M-d*b)*H,t[4]=(c*C-a*F-l*O)*H,t[5]=(e*F-s*C+r*O)*H,t[6]=(p*A-g*M-m*R)*H,t[7]=(h*M-u*A+d*R)*H,t[8]=(a*U-o*C+l*S)*H,t[9]=(i*C-e*U-r*S)*H,t[10]=(g*E-y*A+m*T)*H,t[11]=(f*A-h*E-d*T)*H,t[12]=(o*O-a*L-c*S)*H,t[13]=(e*L-i*O+s*S)*H,t[14]=(y*R-g*b-p*T)*H,t[15]=(h*b-f*R+u*T)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,g=r*f,y=a*h,p=a*f,m=o*f,T=c*l,R=c*h,A=c*f,b=i.x,E=i.y,M=i.z;return s[0]=(1-(y+m))*b,s[1]=(d+A)*b,s[2]=(g-R)*b,s[3]=0,s[4]=(d-A)*E,s[5]=(1-(u+m))*E,s[6]=(p+T)*E,s[7]=0,s[8]=(g+R)*M,s[9]=(p-T)*M,s[10]=(1-(u+y))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=vn.set(s[0],s[1],s[2]).length(),o=vn.set(s[4],s[5],s[6]).length(),c=vn.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let l=1/a,h=1/o,f=1/c;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=f,oi.elements[9]*=f,oi.elements[10]*=f,e.setFromRotationMatrix(oi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=ii,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,y;if(c)g=r/(a-r),y=a*r/(a-r);else if(o===ii)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Fn)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ii,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,y;if(c)g=1/(a-r),y=a/(a-r);else if(o===ii)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Fn)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},vn=new _,oi=new ce,Bu=new _(0,0,0),ju=new _(1,1,1),Fi=new _,er=new _,Ze=new _,Pl=new ce,_l=new Ge,Ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _l.setFromEuler(this),this.setFromQuaternion(_l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fu=0,Ol=new _,Tn=new Ge,Ri=new ce,ir=new _,os=new _,Hu=new _,ku=new Ge,zl=new _(1,0,0),Ul=new _(0,1,0),Bl=new _(0,0,1),jl={type:"added"},Vu={type:"removed"},Sn={type:"childadded",child:null},ao={type:"childremoved",child:null},Le=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new _,e=new Ii,i=new Ge,s=new _(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Ht}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tn.setFromAxisAngle(t,e),this.quaternion.multiply(Tn),this}rotateOnWorldAxis(t,e){return Tn.setFromAxisAngle(t,e),this.quaternion.premultiply(Tn),this}rotateX(t){return this.rotateOnAxis(zl,t)}rotateY(t){return this.rotateOnAxis(Ul,t)}rotateZ(t){return this.rotateOnAxis(Bl,t)}translateOnAxis(t,e){return Ol.copy(t).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zl,t)}translateY(t){return this.translateOnAxis(Ul,t)}translateZ(t){return this.translateOnAxis(Bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ir.copy(t):ir.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(os,ir,this.up):Ri.lookAt(ir,os,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Tn.setFromRotationMatrix(Ri),this.quaternion.premultiply(Tn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jl),Sn.child=t,this.dispatchEvent(Sn),Sn.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vu),ao.child=t,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jl),Sn.child=t,this.dispatchEvent(Sn),Sn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,Hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Le.DEFAULT_UP=new _(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wu={type:"move"},Wn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new hi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},nr={h:0,s:0,l:0};function oo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=Du(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=oo(a,r,t+1/3),this.g=oo(a,r,t),this.b=oo(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function i(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let i=kc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ee.workingToColorSpace(Be.copy(this),t),Math.round(Jt(Be.r*255,0,255))*65536+Math.round(Jt(Be.g*255,0,255))*256+Math.round(Jt(Be.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Be.copy(this),e);let i=Be.r,s=Be.g,r=Be.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Te){ee.workingToColorSpace(Be.copy(this),t);let e=Be.r,i=Be.g,s=Be.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(nr);let i=eo(Hi.h,nr.h,e),s=eo(Hi.s,nr.s,e),r=eo(Hi.l,nr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new Vt;Vt.NAMES=kc;var Pi=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new _,bi=new _,lo=new _,Ni=new _,Rn=new _,bn=new _,Fl=new _,co=new _,uo=new _,ho=new _,fo=new xe,po=new xe,mo=new xe,Gi=class n{constructor(t=new _,e=new _,i=new _){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){li.subVectors(s,e),bi.subVectors(i,e),lo.subVectors(t,e);let a=li.dot(li),o=li.dot(bi),c=li.dot(lo),l=bi.dot(bi),h=bi.dot(lo),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(a,Ni.y),c.addScaledVector(o,Ni.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(t,e),po.fromBufferAttribute(t,i),mo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fo,r.x),a.addScaledVector(po,r.y),a.addScaledVector(mo,r.z),a}static isFrontFacing(t,e,i,s){return li.subVectors(i,e),bi.subVectors(t,e),li.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),li.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Rn.subVectors(s,i),bn.subVectors(r,i),co.subVectors(t,i);let c=Rn.dot(co),l=bn.dot(co);if(c<=0&&l<=0)return e.copy(i);uo.subVectors(t,s);let h=Rn.dot(uo),f=bn.dot(uo);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(Rn,a);ho.subVectors(t,r);let d=Rn.dot(ho),g=bn.dot(ho);if(g>=0&&d<=g)return e.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(bn,o);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return Fl.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Fl,o);let m=1/(p+y+u);return a=y*m,o=u*m,e.copy(i).addScaledVector(Rn,a).addScaledVector(bn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(t=new _(1/0,1/0,1/0),e=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sr.copy(i.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),rr.subVectors(this.max,ls),Nn.subVectors(t.a,ls),wn.subVectors(t.b,ls),Cn.subVectors(t.c,ls),ki.subVectors(wn,Nn),Vi.subVectors(Cn,wn),on.subVectors(Nn,Cn);let e=[0,-ki.z,ki.y,0,-Vi.z,Vi.y,0,-on.z,on.y,ki.z,0,-ki.x,Vi.z,0,-Vi.x,on.z,0,-on.x,-ki.y,ki.x,0,-Vi.y,Vi.x,0,-on.y,on.x,0];return!go(e,Nn,wn,Cn,rr)||(e=[1,0,0,0,1,0,0,0,1],!go(e,Nn,wn,Cn,rr))?!1:(ar.crossVectors(ki,Vi),e=[ar.x,ar.y,ar.z],go(e,Nn,wn,Cn,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new _,new _,new _,new _,new _,new _,new _,new _],ci=new _,sr=new yi,Nn=new _,wn=new _,Cn=new _,ki=new _,Vi=new _,on=new _,ls=new _,rr=new _,ar=new _,ln=new _;function go(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ln.fromArray(n,r);let o=s.x*Math.abs(ln.x)+s.y*Math.abs(ln.y)+s.z*Math.abs(ln.z),c=t.dot(ln),l=e.dot(ln),h=i.dot(ln);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ve=new _,or=new Xt,Gu=0,ke=class extends xi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zc,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=t!==void 0?rl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_u(t,this.array)}};var Is=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ys=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ke=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xu=new yi,cs=new _,Mo=new _,_i=class{constructor(t=new _,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Xu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);let e=cs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(cs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(Mo)),this.expandByPoint(cs.copy(t.center).sub(Mo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qu=0,ti=new ce,xo=new Le,Ln=new _,Je=new yi,us=new yi,Ne=new _,ni=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cu(t)?ys:Is)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,i){return ti.makeTranslation(t,e,i),this.applyMatrix4(ti),this}scale(t,e,i){return ti.makeScale(t,e,i),this.applyMatrix4(ti),this}lookAt(t){return xo.lookAt(t),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ln).negate(),this.translate(Ln.x,Ln.y,Ln.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(t){let i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];us.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(Je.min,us.min),Je.expandByPoint(Ne),Ne.addVectors(Je.max,us.max),Je.expandByPoint(Ne)):(Je.expandByPoint(us.min),Je.expandByPoint(us.max))}Je.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ne.fromBufferAttribute(o,l),c&&(Ln.fromBufferAttribute(t,l),Ne.add(Ln)),s=Math.max(s,i.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new _,c[O]=new _;let h=new _,f=new _,u=new _,d=new Xt,g=new Xt,y=new Xt,p=new _,m=new _;function T(O,C,L){l[O]=l[C]=l[L]=1,h.fromBufferAttribute(i,O),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,L),d.fromBufferAttribute(r,O),g.fromBufferAttribute(r,C),y.fromBufferAttribute(r,L),f.sub(h),u.sub(h),g.sub(d),y.sub(d);let U=1/(g.x*y.y-y.x*g.y);isFinite(U)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(U),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(U),o[O].add(p),o[C].add(p),o[L].add(p),c[O].add(m),c[C].add(m),c[L].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let O=0,C=R.length;O<C;++O){let L=R[O],U=L.start,F=L.count;for(let N=U,H=U+F;N<H;N+=3)T(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let A=new _,b=new _,E=new _,M=new _;function S(O){E.fromBufferAttribute(s,O),M.copy(E);let C=o[O];A.copy(C),A.sub(E.multiplyScalar(E.dot(C))).normalize(),b.crossVectors(M,C);let U=b.dot(c[O])<0?-1:1;a.setXYZW(O,A.x,A.y,A.z,U)}for(let O=0,C=i.count;O<C;++O)l[O]&&S(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new _,r=new _,a=new _,o=new _,c=new _,l=new _,h=new _,f=new _;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let y=0,p=c.length;y<p;y++){o.isInterleavedBufferAttribute?d=c[y]*o.data.stride+o.offset:d=c[y]*h;for(let m=0;m<h;m++)u[g++]=l[d++]}return new ke(u,h,f)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Io=new _,Qu=new _,Yu=new Ht,ui=class{constructor(t=new _(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Io.subVectors(i,e).cross(Qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Io),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Yu.getNormalMatrix(t),s=this.coplanarPoint(Io).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zu=0,Ai=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Jn,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Ho,this.blendEquation=Mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Bn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ui().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ci=new _,yo=new _,lr=new _,cr=new _,As=class{constructor(t=new _,e=new _(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){yo.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),cr.copy(this.origin).sub(yo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lr),o=cr.dot(this.direction),c=-cr.dot(lr),l=cr.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*c-o,u=a*o-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yo).addScaledVector(lr,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let i=Ci.dot(this.direction),s=Ci.dot(Ci)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=i.x-a.x,T=i.y-a.y,R=i.z-a.z,A=Math.abs(c),b=Math.abs(l),E=Math.abs(h),M,S,O,C,L,U,F,N,H,Y,k,it;if(A>=b&&A>=E?(O=c,U=f,H=g,it=m,c>=0?(M=l,S=h,C=u,L=d,F=y,N=p,Y=T,k=R):(M=h,S=l,C=d,L=u,F=p,N=y,Y=R,k=T)):b>=E?(O=l,U=u,H=y,it=T,l>=0?(M=h,S=c,C=d,L=f,F=p,N=g,Y=R,k=m):(M=c,S=h,C=f,L=d,F=g,N=p,Y=m,k=R)):(O=h,U=d,H=p,it=R,h>=0?(M=c,S=l,C=f,L=u,F=g,N=y,Y=m,k=T):(M=l,S=c,C=u,L=f,F=y,N=g,Y=T,k=m)),O===0)return null;let B=M/O,G=S/O,Z=1/O,st=C-B*U,Dt=L-G*U,W=F-B*H,ht=N-G*H,gt=Y-B*it,Pt=k-G*it,mt=gt*ht-Pt*W,ut=st*Pt-Dt*gt,Zt=W*Dt-ht*st;if(s){if(mt<0||ut<0||Zt<0)return null}else if((mt<0||ut<0||Zt<0)&&(mt>0||ut>0||Zt>0))return null;let ot=mt+ut+Zt;if(ot===0)return null;let vt=Z*(mt*U+ut*H+Zt*it);return(ot>0?vt<0:vt>0)?null:this.at(vt/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xi=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hl=new ce,cn=new As,ur=new _i,kl=new _,hr=new _,dr=new _,fr=new _,Ao=new _,pr=new _,Vl=new _,mr=new _,de=class extends Le{constructor(t=new ni,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Ao.fromBufferAttribute(f,t),a?pr.addScaledVector(Ao,h):pr.addScaledVector(Ao.sub(e),h))}e.add(pr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ur.copy(i.boundingSphere),ur.applyMatrix4(r),cn.copy(t.ray).recast(t.near),!(ur.containsPoint(cn.origin)===!1&&(cn.intersectSphere(ur,kl)===null||cn.origin.distanceToSquared(kl)>(t.far-t.near)**2))&&(Hl.copy(r).invert(),cn.copy(t.ray).applyMatrix4(Hl),!(i.boundingBox!==null&&cn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],T=Math.max(p.start,d.start),R=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let A=T,b=R;A<b;A+=3){let E=o.getX(A),M=o.getX(A+1),S=o.getX(A+2);s=gr(this,m,t,i,l,h,f,E,M,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let T=o.getX(p),R=o.getX(p+1),A=o.getX(p+2);s=gr(this,a,t,i,l,h,f,T,R,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],T=Math.max(p.start,d.start),R=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let A=T,b=R;A<b;A+=3){let E=A,M=A+1,S=A+2;s=gr(this,m,t,i,l,h,f,E,M,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let T=p,R=p+1,A=p+2;s=gr(this,a,t,i,l,h,f,T,R,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ju(n,t,e,i,s,r,a,o){let c;if(t.side===_e?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===$i,o),c===null)return null;mr.copy(o),mr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(mr);return l<e.near||l>e.far?null:{distance:l,point:mr.clone(),object:n}}function gr(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,hr),n.getVertexPosition(c,dr),n.getVertexPosition(l,fr);let h=Ju(n,t,e,i,hr,dr,fr,Vl);if(h){let f=new _;Gi.getBarycoord(Vl,hr,dr,fr,f),s&&(h.uv=Gi.getInterpolatedAttribute(s,o,c,l,f,new Xt)),r&&(h.uv1=Gi.getInterpolatedAttribute(r,o,c,l,f,new Xt)),a&&(h.normal=Gi.getInterpolatedAttribute(a,o,c,l,f,new _),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new _,materialIndex:0};Gi.getNormal(hr,dr,fr,u.normal),h.face=u,h.barycoord=f}return h}var Es=class extends je{constructor(t=null,e=1,i=1,s,r,a,o,c,l=we,h=we,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=class extends ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dn=new ce,Wl=new ce,Mr=[],Gl=new yi,Ku=new ce,hs=new de,ds=new _i,Ts=class extends de{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ku)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dn),Gl.copy(t.boundingBox).applyMatrix4(Dn),this.boundingBox.union(Gl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dn),ds.copy(t.boundingSphere).applyMatrix4(Dn),this.boundingSphere.union(ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(i),t.ray.intersectsSphere(ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dn),Wl.multiplyMatrices(i,Dn),hs.matrixWorld=Wl,hs.raycast(t,Mr);for(let a=0,o=Mr.length;a<o;a++){let c=Mr[a];c.instanceId=r,c.object=this,e.push(c)}Mr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(s*this.count),s,this.count,da,ri));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},un=new _i,$u=new Xt(.5,.5),xr=new _,qi=class{constructor(t=new ui,e=new ui,i=new ui,s=new ui,r=new ui,a=new ui){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],y=r[9],p=r[10],m=r[11],T=r[12],R=r[13],A=r[14],b=r[15];if(s[0].setComponents(l-a,d-h,m-g,b-T).normalize(),s[1].setComponents(l+a,d+h,m+g,b+T).normalize(),s[2].setComponents(l+o,d+f,m+y,b+R).normalize(),s[3].setComponents(l-o,d-f,m-y,b-R).normalize(),i)s[4].setComponents(c,u,p,A).normalize(),s[5].setComponents(l-c,d-u,m-p,b-A).normalize();else if(s[4].setComponents(l-c,d-u,m-p,b-A).normalize(),e===ii)s[5].setComponents(l+c,d+u,m+p,b+A).normalize();else if(e===Fn)s[5].setComponents(c,u,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),un.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),un.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(un)}intersectsSprite(t){un.center.set(0,0,0);let e=$u.distanceTo(t.center);return un.radius=.7071067811865476+e,un.applyMatrix4(t.matrixWorld),this.intersectsSphere(un)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xr.x=s.normal.x>0?t.max.x:t.min.x,xr.y=s.normal.y>0?t.max.y:t.min.y,xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xl=new ce,Fr=class n{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new qi),i[s].setFromProjectionMatrix(Xl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Gn=class extends Ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Hr=new _,kr=new _,ql=new ce,fs=new As,Ir=new _i,Eo=new _,Ql=new _,Vr=class extends Le{constructor(t=new ni,e=new Gn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Hr.fromBufferAttribute(e,s-1),kr.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Hr.distanceTo(kr);t.setAttribute("lineDistance",new Ke(i,1))}else Ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ir.copy(i.boundingSphere),Ir.applyMatrix4(s),Ir.radius+=r,t.ray.intersectsSphere(Ir)===!1)return;ql.copy(s).invert(),fs.copy(t.ray).applyMatrix4(ql);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=d,p=g-1;y<p;y+=l){let m=h.getX(y),T=h.getX(y+1),R=yr(this,t,fs,c,m,T,y);R&&e.push(R)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(d),m=yr(this,t,fs,c,y,p,g-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=d,p=g-1;y<p;y+=l){let m=yr(this,t,fs,c,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=yr(this,t,fs,c,g-1,d,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yr(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Hr.fromBufferAttribute(o,s),kr.fromBufferAttribute(o,r),e.distanceSqToSegment(Hr,kr,Eo,Ql)>i)return;Eo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Eo);if(!(l<t.near||l>t.far))return{distance:l,point:Ql.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Ss=class extends Vr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}};var Rs=class extends je{constructor(t=[],e=xn,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dn=class extends je{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends je{constructor(t,e,i=fi,s,r,a,o=we,c=we,l,h=Di,f=1){if(h!==Di&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},bs=class extends Oi{constructor(t,e=fi,i=xn,s,r,a=we,o=we,c,l=Di){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ns=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qi=class n extends ni{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function g(y,p,m,T,R,A,b,E,M,S,O){let C=A/M,L=b/S,U=A/2,F=b/2,N=E/2,H=M+1,Y=S+1,k=0,it=0,B=new _;for(let G=0;G<Y;G++){let Z=G*L-F;for(let st=0;st<H;st++){let Dt=st*C-U;B[y]=Dt*T,B[p]=Z*R,B[m]=N,l.push(B.x,B.y,B.z),B[y]=0,B[p]=0,B[m]=E>0?1:-1,h.push(B.x,B.y,B.z),f.push(st/M),f.push(1-G/S),k+=1}}for(let G=0;G<S;G++)for(let Z=0;Z<M;Z++){let st=u+Z+H*G,Dt=u+Z+H*(G+1),W=u+(Z+1)+H*(G+1),ht=u+(Z+1)+H*G;c.push(st,Dt,ht),c.push(Dt,W,ht),it+=6}o.addGroup(d,it,O),d+=it,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Xt:new _);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new _,s=[],r=[],a=[],o=new _,c=new ce;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new _)}r[0]=new _,a[0]=new _;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function al(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Yl=new _,Zl=new _,vo=new al,To=new al,So=new al,ws=class extends fn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new _){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Zl.subVectors(s[0],s[1]).add(s[0]),l=Zl);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),vo.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,y,p),To.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,y,p),So.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(vo.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),To.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),So.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set(vo.calc(c),To.calc(c),So.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new _().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function th(n,t){let e=1-n;return e*e*e*t}function eh(n,t){let e=1-n;return 3*e*e*n*t}function ih(n,t){return 3*(1-n)*n*n*t}function nh(n,t){return n*n*n*t}function Ro(n,t,e,i,s){return th(n,t)+eh(n,e)+ih(n,i)+nh(n,s)}var Xn=class extends fn{constructor(t=new _,e=new _,i=new _,s=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ro(t,s.x,r.x,a.x,o.x),Ro(t,s.y,r.y,a.y,o.y),Ro(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}};var si=class n extends ni{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let T=m*u-a;for(let R=0;R<l;R++){let A=R*f-r;g.push(A,-T,0),y.push(0,0,1),p.push(R/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let T=0;T<o;T++){let R=T+l*m,A=T+l*(m+1),b=T+1+l*(m+1),E=T+1+l*m;d.push(R,A,E),d.push(A,b,E)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function yn(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Jl(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Jl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Fe(n){let t={};for(let e=0;e<n.length;e++){let i=yn(n[e]);for(let s in i)t[s]=i[s]}return t}function Jl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sh(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ol(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Vc={clone:yn,merge:Fe},rh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ah=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rh,this.fragmentShader=ah,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yn(t.uniforms),this.uniformsGroups=sh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new _().fromArray(s.value);break;case"v4":this.uniforms[i].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wr=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pn=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qs,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Cs=class extends pn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return hn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){hn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ls=class extends Ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qs,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gr=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xr=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pn(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ar(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Yi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qr=class extends Yi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wo,endingEnd:wo}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Co:r=t,o=2*e-i;break;case Lo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Co:a=t,c=2*i-e;break;case Lo:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),y=g*g,p=y*g,m=-u*p+2*u*y-u*g,T=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,R=(-1-d)*p+(1.5+d)*y+.5*g,A=d*p-d*y;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+T*a[l+b]+R*a[c+b]+A*a[f+b];return r}},Qr=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Yr=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zr=class extends Yi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),y=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*y+a[c+p]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let y=a[l+g],p=a[c+g],m=d*u+g*2,T=f[m],R=f[m+1],A=t*u+g*2,b=h[A],E=h[A+1],M=lh(i,e,T,b,s);r[g]=Wc(M,y,R,E,p)}return r}};function Wc(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function oh(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function lh(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Wc(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=oh(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var $e=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pn(e,this.TimeBufferType),this.values=Pn(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pn(t.times,Array),values:Pn(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ar(t.settings)&&(i.settings={inTangents:Pn(t.settings.inTangents,Array),outTangents:Pn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ps:e=this.InterpolantFactoryMethodDiscrete;break;case Or:e=this.InterpolantFactoryMethodLinear;break;case Tr:e=this.InterpolantFactoryMethodSmooth;break;case No:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ot("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Tr;case this.InterpolantFactoryMethodBezier:return No}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ar(this.settings)&&(Kl(this.settings.inTangents,t),Kl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ar(this.settings)&&($l(this.settings.inTangents,t),$l(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ft("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Lu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ft("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Tr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let y=e[f+g];if(y!==e[u+g]||y!==e[d+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ar(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kl(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function $l(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}$e.prototype.ValueTypeName="";$e.prototype.TimeBufferType=Float32Array;$e.prototype.ValueBufferType=Float32Array;$e.prototype.DefaultInterpolation=Or;var Zi=class extends $e{constructor(t,e,i){super(t,e,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=ps;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends $e{constructor(t,e,i,s){super(t,e,i,s)}};Jr.prototype.ValueTypeName="color";var Kr=class extends $e{constructor(t,e,i,s){super(t,e,i,s)}};Kr.prototype.ValueTypeName="number";var $r=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ge.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ds=class extends $e{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new $r(this.times,this.values,this.getValueSize(),t)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends $e{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=ps;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends $e{constructor(t,e,i,s){super(t,e,i,s)}};ta.prototype.ValueTypeName="vector";var Rr={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(tc(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!tc(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function tc(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ea=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gc=new ea,qn=class{constructor(t){this.manager=t!==void 0?t:Gc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var _n=new WeakMap,ia=class extends qn{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Rr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=_n.get(a);f===void 0&&(f=[],_n.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Hn("img");function c(){h(),e&&e(this);let f=_n.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}_n.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),Rr.remove(`image:${t}`);let u=_n.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}_n.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Rr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ps=class extends qn{constructor(t){super(t)}load(t,e,i,s){let r=new je,a=new ia(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},_s=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var bo=new ce,ec=new _,ic=new _,Os=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=qe,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ec.setFromMatrixPosition(t.matrixWorld),e.position.copy(ec),ic.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ic),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){bo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(bo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Fn||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(bo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Er=new _,vr=new Ge,Mi=new _,mn=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Er,vr,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,vr,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Er,vr,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,vr,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new _,nc=new Xt,sc=new Xt,We=class extends mn{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,nc,sc),e.subVectors(sc,nc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(to*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Do=class extends Os{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0}},zs=class extends _s{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Do}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ki=class extends mn{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Po=class extends Os{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qn=class extends _s{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Po}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var On=-90,zn=1,Yn=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(On,zn,t,e);s.layers=this.layers,this.add(s);let r=new We(On,zn,t,e);r.layers=this.layers,this.add(r);let a=new We(On,zn,t,e);a.layers=this.layers,this.add(a);let o=new We(On,zn,t,e);o.layers=this.layers,this.add(o);let c=new We(On,zn,t,e);c.layers=this.layers,this.add(c);let l=new We(On,zn,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fn)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},na=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ll="\\[\\]\\.:\\/",ch=new RegExp("["+ll+"]","g"),cl="[^"+ll+"]",uh="[^"+ll.replace("\\.","")+"]",hh=/((?:WC+[\/:])*)/.source.replace("WC",cl),dh=/(WCOD+)?/.source.replace("WCOD",uh),fh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cl),ph=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cl),mh=new RegExp("^"+hh+dh+fh+ph+"$"),gh=["material","materials","bones","map"],_o=class{constructor(t,e,i){let s=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ch,"")}static parseTrackName(t){let e=mh.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);gh.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=_o;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tg=new Float32Array(1);var Oo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function ul(n,t,e,i){let s=Mh(i);switch(e){case Ko:return n*t;case da:return n*t/s.components*s.byteLength;case fa:return n*t/s.components*s.byteLength;case tn:return n*t*2/s.components*s.byteLength;case pa:return n*t*2/s.components*s.byteLength;case $o:return n*t*3/s.components*s.byteLength;case mi:return n*t*4/s.components*s.byteLength;case ma:return n*t*4/s.components*s.byteLength;case Hs:case ks:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vs:case Ws:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ma:case Ia:return Math.max(n,16)*Math.max(t,8)/4;case ga:case xa:return Math.max(n,8)*Math.max(t,8)/2;case ya:case Aa:case va:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Gs:case Sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case wa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Da:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _a:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ja:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fa:case Ha:case ka:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Va:case Wa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xs:case Ga:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mh(n){switch(n){case qe:case Qo:return{byteLength:1,components:1};case $n:case Yo:case pi:return{byteLength:2,components:1};case ua:case ha:return{byteLength:2,components:4};case fi:case ca:case ri:return{byteLength:4,components:1};case Zo:case Jo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fu(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ih(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let y=f[d];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ah=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Eh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Th=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ch=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ph=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_h=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Vh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Wh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Gh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Kh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$h=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ad=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ud=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,hd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,md=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Md=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ad=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ed=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pd=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,zd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$d=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ef=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,rf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,af=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,of=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,uf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ff=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,If=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Af=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Nf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_f=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Of=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ff=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Hf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$f=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:yh,alphahash_pars_fragment:Ah,alphamap_fragment:Eh,alphamap_pars_fragment:vh,alphatest_fragment:Th,alphatest_pars_fragment:Sh,aomap_fragment:Rh,aomap_pars_fragment:bh,batching_pars_vertex:Nh,batching_vertex:wh,begin_vertex:Ch,beginnormal_vertex:Lh,bsdfs:Dh,iridescence_fragment:Ph,bumpmap_pars_fragment:_h,clipping_planes_fragment:Oh,clipping_planes_pars_fragment:zh,clipping_planes_pars_vertex:Uh,clipping_planes_vertex:Bh,color_fragment:jh,color_pars_fragment:Fh,color_pars_vertex:Hh,color_vertex:kh,common:Vh,defaultnormal_vertex:Wh,displacementmap_pars_vertex:Gh,displacementmap_vertex:Xh,emissivemap_fragment:qh,emissivemap_pars_fragment:Qh,colorspace_fragment:Yh,colorspace_pars_fragment:Zh,envmap_fragment:Jh,envmap_common_pars_fragment:Kh,envmap_pars_fragment:$h,envmap_pars_vertex:td,envmap_physical_pars_fragment:hd,envmap_vertex:ed,fog_vertex:id,fog_pars_vertex:nd,fog_fragment:sd,fog_pars_fragment:rd,gradientmap_pars_fragment:ad,lightmap_pars_fragment:od,lights_lambert_fragment:ld,lights_lambert_pars_fragment:cd,lights_pars_begin:ud,lights_toon_fragment:dd,lights_toon_pars_fragment:fd,lights_phong_fragment:pd,lights_phong_pars_fragment:md,lights_physical_fragment:gd,lights_physical_pars_fragment:Md,lights_fragment_begin:xd,lights_fragment_maps:Id,lights_fragment_end:yd,lightprobes_pars_fragment:Ad,logdepthbuf_fragment:Ed,logdepthbuf_pars_fragment:vd,logdepthbuf_pars_vertex:Td,logdepthbuf_vertex:Sd,map_fragment:Rd,map_pars_fragment:bd,map_particle_fragment:Nd,map_particle_pars_fragment:wd,metalnessmap_fragment:Cd,metalnessmap_pars_fragment:Ld,morphinstance_vertex:Dd,morphcolor_vertex:Pd,morphnormal_vertex:_d,morphtarget_pars_vertex:Od,morphtarget_vertex:zd,normal_fragment_begin:Ud,normal_fragment_maps:Bd,normal_pars_fragment:jd,normal_pars_vertex:Fd,normal_vertex:Hd,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Vd,clearcoat_normal_fragment_maps:Wd,clearcoat_pars_fragment:Gd,iridescence_pars_fragment:Xd,opaque_fragment:qd,packing:Qd,premultiplied_alpha_fragment:Yd,project_vertex:Zd,dithering_fragment:Jd,dithering_pars_fragment:Kd,roughnessmap_fragment:$d,roughnessmap_pars_fragment:tf,shadowmap_pars_fragment:ef,shadowmap_pars_vertex:nf,shadowmap_vertex:sf,shadowmask_pars_fragment:rf,skinbase_vertex:af,skinning_pars_vertex:of,skinning_vertex:lf,skinnormal_vertex:cf,specularmap_fragment:uf,specularmap_pars_fragment:hf,tonemapping_fragment:df,tonemapping_pars_fragment:ff,transmission_fragment:pf,transmission_pars_fragment:mf,uv_pars_fragment:gf,uv_pars_vertex:Mf,uv_vertex:xf,worldpos_vertex:If,background_vert:yf,background_frag:Af,backgroundCube_vert:Ef,backgroundCube_frag:vf,cube_vert:Tf,cube_frag:Sf,depth_vert:Rf,depth_frag:bf,distance_vert:Nf,distance_frag:wf,equirect_vert:Cf,equirect_frag:Lf,linedashed_vert:Df,linedashed_frag:Pf,meshbasic_vert:_f,meshbasic_frag:Of,meshlambert_vert:zf,meshlambert_frag:Uf,meshmatcap_vert:Bf,meshmatcap_frag:jf,meshnormal_vert:Ff,meshnormal_frag:Hf,meshphong_vert:kf,meshphong_frag:Vf,meshphysical_vert:Wf,meshphysical_frag:Gf,meshtoon_vert:Xf,meshtoon_frag:qf,points_vert:Qf,points_frag:Yf,shadow_vert:Zf,shadow_frag:Jf,sprite_vert:Kf,sprite_frag:$f},Tt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Ti={basic:{uniforms:Fe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Fe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Fe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Fe([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Fe([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Fe([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Fe([Tt.points,Tt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Fe([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Fe([Tt.common,Tt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Fe([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Fe([Tt.sprite,Tt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Fe([Tt.common,Tt.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Fe([Tt.lights,Tt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ti.physical={uniforms:Fe([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var qa={r:0,b:0,g:0},tp=new ce,pu=new Ht;pu.set(-1,0,0,0,1,0,0,0,1);function ep(n,t,e,i,s,r){let a=new Vt(0),o=s===!0?0:1,c,l,h=null,f=0,u=null;function d(T){let R=T.isScene===!0?T.background:null;if(R&&R.isTexture){let A=T.backgroundBlurriness>0;R=t.get(R,A)}return R}function g(T){let R=!1,A=d(T);A===null?p(a,o):A&&A.isColor&&(p(A,1),R=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(T,R){let A=d(R);A&&A.isCubeTexture?(l===void 0&&(l=new de(new Qi(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:yn(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:_e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=A,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tp.makeRotationFromEuler(R.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pu),l.material.toneMapped=ee.getTransfer(A.colorSpace)!==le,(h!==A||f!==A.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new de(new si(2,2),new Ve({name:"BackgroundMaterial",uniforms:yn(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=ee.getTransfer(A.colorSpace)!==le,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,R){T.getRGB(qa,ol(n)),e.buffers.color.setClear(qa.r,qa.g,qa.b,R,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,R=1){a.set(T),o=R,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,p(a,o)},render:g,addToRenderList:y,dispose:m}}function ip(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(L,U,F,N,H){let Y=!1,k=f(L,N,F,U);r!==k&&(r=k,l(r.object)),Y=d(L,N,F,H),Y&&g(L,N,F,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,A(L,U,F,N),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function f(L,U,F,N){let H=N.wireframe===!0,Y=i[U.id];Y===void 0&&(Y={},i[U.id]=Y);let k=L.isInstancedMesh===!0?L.id:0,it=Y[k];it===void 0&&(it={},Y[k]=it);let B=it[F.id];B===void 0&&(B={},it[F.id]=B);let G=B[H];return G===void 0&&(G=u(c()),B[H]=G),G}function u(L){let U=[],F=[],N=[];for(let H=0;H<e;H++)U[H]=0,F[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:N,object:L,attributes:{},index:null}}function d(L,U,F,N){let H=r.attributes,Y=U.attributes,k=0,it=F.getAttributes();for(let B in it)if(it[B].location>=0){let Z=H[B],st=Y[B];if(st===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(st=L.instanceColor)),Z===void 0||Z.attribute!==st||st&&Z.data!==st.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function g(L,U,F,N){let H={},Y=U.attributes,k=0,it=F.getAttributes();for(let B in it)if(it[B].location>=0){let Z=Y[B];Z===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));let st={};st.attribute=Z,Z&&Z.data&&(st.data=Z.data),H[B]=st,k++}r.attributes=H,r.attributesNum=k,r.index=N}function y(){let L=r.newAttributes;for(let U=0,F=L.length;U<F;U++)L[U]=0}function p(L){m(L,0)}function m(L,U){let F=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;F[L]=1,N[L]===0&&(n.enableVertexAttribArray(L),N[L]=1),H[L]!==U&&(n.vertexAttribDivisor(L,U),H[L]=U)}function T(){let L=r.newAttributes,U=r.enabledAttributes;for(let F=0,N=U.length;F<N;F++)U[F]!==L[F]&&(n.disableVertexAttribArray(F),U[F]=0)}function R(L,U,F,N,H,Y,k){k===!0?n.vertexAttribIPointer(L,U,F,H,Y):n.vertexAttribPointer(L,U,F,N,H,Y)}function A(L,U,F,N){y();let H=N.attributes,Y=F.getAttributes(),k=U.defaultAttributeValues;for(let it in Y){let B=Y[it];if(B.location>=0){let G=H[it];if(G===void 0&&(it==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),it==="instanceColor"&&L.instanceColor&&(G=L.instanceColor)),G!==void 0){let Z=G.normalized,st=G.itemSize,Dt=t.get(G);if(Dt===void 0)continue;let W=Dt.buffer,ht=Dt.type,gt=Dt.bytesPerElement,Pt=ht===n.INT||ht===n.UNSIGNED_INT||G.gpuType===ca;if(G.isInterleavedBufferAttribute){let mt=G.data,ut=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Zt=G.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let ot=0;ot<B.locationSize;ot++)m(B.location+ot,mt.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let ot=0;ot<B.locationSize;ot++)p(B.location+ot);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ot=0;ot<B.locationSize;ot++)R(B.location+ot,st/B.locationSize,ht,Z,ut*gt,(Zt+st/B.locationSize*ot)*gt,Pt)}else{if(G.isInstancedBufferAttribute){for(let mt=0;mt<B.locationSize;mt++)m(B.location+mt,G.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let mt=0;mt<B.locationSize;mt++)p(B.location+mt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let mt=0;mt<B.locationSize;mt++)R(B.location+mt,st/B.locationSize,ht,Z,st*gt,st/B.locationSize*mt*gt,Pt)}}else if(k!==void 0){let Z=k[it];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(B.location,Z);break;case 3:n.vertexAttrib3fv(B.location,Z);break;case 4:n.vertexAttrib4fv(B.location,Z);break;default:n.vertexAttrib1fv(B.location,Z)}}}}T()}function b(){O();for(let L in i){let U=i[L];for(let F in U){let N=U[F];for(let H in N){let Y=N[H];for(let k in Y)h(Y[k].object),delete Y[k];delete N[H]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let F in U){let N=U[F];for(let H in N){let Y=N[H];for(let k in Y)h(Y[k].object),delete Y[k];delete N[H]}}delete i[L.id]}function M(L){for(let U in i){let F=i[U];for(let N in F){let H=F[N];if(H[L.id]===void 0)continue;let Y=H[L.id];for(let k in Y)h(Y[k].object),delete Y[k];delete H[L.id]}}}function S(L){for(let U in i){let F=i[U],N=L.isInstancedMesh===!0?L.id:0,H=F[N];if(H!==void 0){for(let Y in H){let k=H[Y];for(let it in k)h(k[it].object),delete k[it];delete H[Y]}delete F[N],Object.keys(F).length===0&&delete i[U]}}}function O(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:p,disableUnusedAttributes:T}}function np(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sp(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==mi&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let S=M===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==qe&&M!==ri&&!S&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:A,maxSamples:b,samples:E}}function rp(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ui,o=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let T=r?0:i,R=T*4,A=m.clippingState||null;c.value=A,A=h(g,u,R,d);for(let b=0;b!==R;++b)A[b]=e[b];m.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=c.value,g!==!0||p===null){let m=d+y*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,A=d;R!==y;++R,A+=4)a.copy(f[R]).applyMatrix4(T,o),a.normal.toArray(p,A),p[A+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var Js=class extends Ce{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Rs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Qi(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:yn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_e,blending:gn});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===di&&(e.minFilter=Pe),new Yn(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Xc=256,ap=3,op=20,mu=256,gu=16,lp=3,cp=new _,up=new Vt,es=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yn(1,10,null),this._boxMesh=new de(new Qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=cp}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(up));let p=new Yn(i,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xc,Hc(t))}_fromTexture(t,e){t.mapping===xn||t.mapping===Kn?this._setSize(t.image.length===0?Xc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qc(t,!1,!1),i=Math.log2(t)-ap;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xn||t.mapping===Kn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hp(),this._integrationMaterial=dp());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-lp)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(mu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fp());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function qc(n,t,e){return new Js(n,{minFilter:di,generateMipmaps:t,type:pi,colorSpace:ms,depthBuffer:e})}function $s(n,t,e){return new Ve({name:n,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:_e,blending:gn,depthTest:!1,depthWrite:!1})}function hp(){return $s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dp(){return $s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fp(){return $s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${op}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Qc(){return $s("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Yc(){return $s("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pp(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===aa||d===oa)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Js(g.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===aa||d===oa,y=d===xn||d===Kn;if(g||y){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new es(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let T=u.image;return g&&T&&T.height>0||y&&T&&c(T)?(i===null&&(i=new es(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===aa?u.mapping=xn:d===oa&&(u.mapping=Kn),u}function c(u){let d=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&d++;return d===g}function l(u){let d=u.target;d.removeEventListener("dispose",l);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function mp(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&hn("WebGLRenderer: "+i+" extension not supported."),s}}}function gp(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)t.update(y[p],n.ARRAY_BUFFER)}function f(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let T=y!==null?y.array.length:p.array.length/3-1,R=p.count>=65535?ys:Is,A=new R(Math.ceil(T/3)*6,1),b=A.array;if(y!==null){let M=y.array;m=y.version;for(let S=0,O=0;S<T;S+=3){let C=M[S+0],L=M[S+1],U=M[S+2];b[O++]=C,b[O++]=L,b[O++]=L,b[O++]=U,b[O++]=U,b[O++]=C}}else{m=p.version;for(let M=0,S=0;M<T;M+=3){let O=M+0,C=M+1,L=M+2;b[S++]=O,b[S++]=C,b[S++]=C,b[S++]=L,b[S++]=L,b[S++]=O}}A.version=m;let E=r.get(g);E&&t.remove(E),r.set(g,A)}function u(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function Mp(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function l(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let y=0;for(let p=0;p<d;p++)y+=u[p];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function xp(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ip(n,t,e){let i=new WeakMap,s=new xe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let O=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],R=0;d===!0&&(R=1),g===!0&&(R=2),y===!0&&(R=3);let A=o.attributes.position.count*R,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let E=new Float32Array(A*b*4*f),M=new Ms(E,A,b,f);M.type=ri,M.needsUpdate=!0;let S=R*4;for(let C=0;C<f;C++){let L=p[C],U=m[C],F=T[C],N=A*b*4*C;for(let H=0;H<L.count;H++){let Y=H*S;d===!0&&(s.fromBufferAttribute(L,H),E[N+Y+0]=s.x,E[N+Y+1]=s.y,E[N+Y+2]=s.z,E[N+Y+3]=0),g===!0&&(s.fromBufferAttribute(U,H),E[N+Y+4]=s.x,E[N+Y+5]=s.y,E[N+Y+6]=s.z,E[N+Y+7]=0),y===!0&&(s.fromBufferAttribute(F,H),E[N+Y+8]=s.x,E[N+Y+9]=s.y,E[N+Y+10]=s.z,E[N+Y+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:M,size:new Xt(A,b)},i.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function yp(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ap={[ko]:"LINEAR_TONE_MAPPING",[Vo]:"REINHARD_TONE_MAPPING",[Wo]:"CINEON_TONE_MAPPING",[Bs]:"ACES_FILMIC_TONE_MAPPING",[Xo]:"AGX_TONE_MAPPING",[js]:"NEUTRAL_TONE_MAPPING",[Go]:"CUSTOM_TONE_MAPPING"};function Ep(n,t,e,i,s,r){let a=new Ce(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ni;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let f=new Wr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new de(h,f),d=new Ki(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,T=null,R=[],A=!1;this.setSize=function(b,E){a.setSize(b,E),o!==null&&o.setSize(b,E),c!==null&&c.setSize(b,E);for(let M=0;M<R.length;M++){let S=R[M];S.setSize&&S.setSize(b,E)}},this.setEffects=function(b){R=b,A=R.length>0&&R[0].isRenderPass===!0;let E=a.width,M=a.height;R.length>0&&o===null&&(o=new Ce(E,M,{type:pi,depthBuffer:!1,stencilBuffer:!1}),c=new Ce(E,M,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&R.some(O=>O.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new Oi(E,M),r===!0&&(l.format=zi,l.type=In)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let O=0;O<R.length;O++){let C=R[O];C.setSize&&C.setSize(E,M),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(b,E){if(p||b.toneMapping===Ei&&R.length===0)return!1;if(T=E,E!==null){let M=E.width,S=E.height;(a.width!==M||a.height!==S)&&this.setSize(M,S)}return A===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Ei,!0},this.hasRenderPass=function(){return A},this.end=function(b,E){b.toneMapping=m,p=!0;let M=a,S=o;for(let O=0;O<R.length;O++){let C=R[O];C.enabled!==!1&&(C.render(b,S,M,E),C.needsSwap!==!1&&(M=S,S=S===o?c:o))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,f.defines={},ee.getTransfer(g)===le&&(f.defines.SRGB_TRANSFER="");let O=Ap[y];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(T),b.render(u,d),T=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Mu=new je,xu=new Oi(1,1),Iu=new bs(1),yu=new Ms,Au=new jr,Eu=new Rs,Zc=[],Jc=[],Kc=new Float32Array(16),$c=new Float32Array(9),tu=new Float32Array(4);function is(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Zc[s];if(r===void 0&&(r=new Float32Array(s),Zc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Se(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ya(n,t){let e=Jc[t];e===void 0&&(e=new Int32Array(t),Jc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function vp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Tp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function Sp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function Rp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function bp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Se(e,i))return;tu.set(i),n.uniformMatrix2fv(this.addr,!1,tu),Re(e,i)}}function Np(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Se(e,i))return;$c.set(i),n.uniformMatrix3fv(this.addr,!1,$c),Re(e,i)}}function wp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Se(e,i))return;Kc.set(i),n.uniformMatrix4fv(this.addr,!1,Kc),Re(e,i)}}function Cp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Lp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function Dp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function Pp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function _p(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Op(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function zp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function Up(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function Za(n){return n.version===0&&(n.compareFunction=il,n.needsUpdate=!0),n}function Bp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Za(xu):r=Mu,e.setTexture2D(t||r,s)}function jp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Au,s)}function Fp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Za(Iu):r=Eu,e.setTextureCube(t||r,s)}function Hp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||yu,s)}function kp(n){switch(n){case 5126:return vp;case 35664:return Tp;case 35665:return Sp;case 35666:return Rp;case 35674:return bp;case 35675:return Np;case 35676:return wp;case 5124:case 35670:return Cp;case 35667:case 35671:return Lp;case 35668:case 35672:return Dp;case 35669:case 35673:return Pp;case 5125:return _p;case 36294:return Op;case 36295:return zp;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return jp;case 35680:case 36300:case 36308:case 36293:return Fp;case 36289:case 36303:case 36311:case 36292:return Hp}}function Vp(n,t){n.uniform1fv(this.addr,t)}function Wp(n,t){let e=is(t,this.size,2);n.uniform2fv(this.addr,e)}function Gp(n,t){let e=is(t,this.size,3);n.uniform3fv(this.addr,e)}function Xp(n,t){let e=is(t,this.size,4);n.uniform4fv(this.addr,e)}function qp(n,t){let e=is(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Qp(n,t){let e=is(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Yp(n,t){let e=is(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Zp(n,t){n.uniform1iv(this.addr,t)}function Jp(n,t){n.uniform2iv(this.addr,t)}function Kp(n,t){n.uniform3iv(this.addr,t)}function $p(n,t){n.uniform4iv(this.addr,t)}function tm(n,t){n.uniform1uiv(this.addr,t)}function em(n,t){n.uniform2uiv(this.addr,t)}function im(n,t){n.uniform3uiv(this.addr,t)}function nm(n,t){n.uniform4uiv(this.addr,t)}function sm(n,t,e){let i=this.cache,s=t.length,r=Ya(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Za(xu):a=Mu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function rm(n,t,e){let i=this.cache,s=t.length,r=Ya(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Au,r[a])}function am(n,t,e){let i=this.cache,s=t.length,r=Ya(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Za(Iu):a=Eu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function om(n,t,e){let i=this.cache,s=t.length,r=Ya(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yu,r[a])}function lm(n){switch(n){case 5126:return Vp;case 35664:return Wp;case 35665:return Gp;case 35666:return Xp;case 35674:return qp;case 35675:return Qp;case 35676:return Yp;case 5124:case 35670:return Zp;case 35667:case 35671:return Jp;case 35668:case 35672:return Kp;case 35669:case 35673:return $p;case 5125:return tm;case 36294:return em;case 36295:return im;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return rm;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return om}}var fl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=kp(e.type)}},pl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lm(e.type)}},ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},hl=/(\w+)(\])?(\[|\.)?/g;function eu(n,t){n.seq.push(t),n.map[t.id]=t}function cm(n,t,e){let i=n.name,s=i.length;for(hl.lastIndex=0;;){let r=hl.exec(i),a=hl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){eu(e,l===void 0?new fl(o,n,t):new pl(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new ml(o),eu(e,f)),e=f}}}var ts=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);cm(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function iu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var um=37297,hm=0;function dm(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var nu=new Ht;function fm(n){ee._getMatrix(nu,ee.workingColorSpace,n);let t=`mat3( ${nu.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case gs:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function su(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dm(n.getShaderSource(t),o)}else return r}function pm(n,t){let e=fm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mm={[ko]:"Linear",[Vo]:"Reinhard",[Wo]:"Cineon",[Bs]:"ACESFilmic",[Xo]:"AgX",[js]:"Neutral",[Go]:"Custom"};function gm(n,t){let e=mm[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qa=new _;function Mm(){ee.getLuminanceCoefficients(Qa);let n=Qa.x.toFixed(4),t=Qa.y.toFixed(4),e=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Im(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ym(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Zs(n){return n!==""}function ru(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function au(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Am=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(n){return n.replace(Am,Em)}function Em(n,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gl(e)}var vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(n){return n.replace(vm,Tm)}function Tm(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Sm={[Us]:"SHADOWMAP_TYPE_PCF",[Zn]:"SHADOWMAP_TYPE_VSM"};function Rm(n){return Sm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bm={[Kn]:"ENVMAP_MODE_REFRACTION"};function Nm(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bm[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wm={[ra]:"ENVMAP_BLENDING_MULTIPLY",[Sc]:"ENVMAP_BLENDING_MIX",[Rc]:"ENVMAP_BLENDING_ADD"};function Cm(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wm[n.combine]||"ENVMAP_BLENDING_NONE"}function Lm(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Rm(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nm(e),f=Cm(e),u=xm(e),d=Im(r),g=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zs).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zs).join(`
`),p.length>0&&(p+=`
`)):(y=[lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),p=[lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?gm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,pm("linearToOutputTexel",e.outputColorSpace),Mm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=gl(a),a=ru(a,e),a=au(a,e),o=gl(o),o=ru(o,e),o=au(o,e),a=ou(a),o=ou(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=m+y+a,R=m+p+o,A=iu(s,s.VERTEX_SHADER,T),b=iu(s,s.FRAGMENT_SHADER,R);s.attachShader(g,A),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(A)||"",F=s.getShaderInfoLog(b)||"",N=L.trim(),H=U.trim(),Y=F.trim(),k=!0,it=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,A,b);else{let B=su(s,A,"vertex"),G=su(s,b,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+B+`
`+G)}else N!==""?Ot("WebGLProgram: Program Info Log:",N):(H===""||Y==="")&&(it=!1);it&&(C.diagnostics={runnable:k,programLog:N,vertexShader:{log:H,prefix:y},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(A),s.deleteShader(b),M=new ts(s,g),S=ym(s,g)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,um)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=b,this}var Dm=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xl(t),e.set(t,i)),i}},xl=class{constructor(t){this.id=Dm++,this.code=t,this.usedTimes=0}};function Pm(n){return n===tn||n===Gs||n===Xs}function _m(n,t,e,i,s,r){let a=new xs,o=new Ml,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,O,C,L,U){let F=C.fog,N=L.geometry,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,k=t.get(M.envMap||H,Y),it=u[M.type],B=i.precision;M.precision!==null&&(B=i.getMaxPrecision(M.precision),B!==M.precision&&Ot("WebGLProgram.getParameters:",M.precision,"not supported, using",B,"instead."));let G=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=G!==void 0?G.length:0,st=0;N.morphAttributes.position!==void 0&&(st=1),N.morphAttributes.normal!==void 0&&(st=2),N.morphAttributes.color!==void 0&&(st=3);let Dt,W,ht,gt;if(it){let Et=Ti[it];Dt=Et.vertexShader,W=Et.fragmentShader}else{Dt=M.vertexShader,W=M.fragmentShader;let Et=o.getVertexShaderStage(M),re=o.getFragmentShaderStage(M);o.update(M,Et,re),ht=Et.id,gt=re.id}let Pt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),ut=L.isInstancedMesh===!0,Zt=L.isBatchedMesh===!0,ot=!!M.map,vt=!!M.matcap,At=!!k,Mt=At&&k.isPMREMTexture===!0,zt=!!M.aoMap,Ut=!!M.lightMap,Kt=!!M.bumpMap&&M.wireframe===!1,qt=!!M.normalMap,Ie=!!M.displacementMap,jt=!!M.emissiveMap,Me=!!M.metalnessMap,ie=!!M.roughnessMap,oe=M.anisotropy>0,P=M.clearcoat>0,me=M.diffuseRoughness>0,ne=M.dispersion>0,xt=M.retroreflectivity>0,tt=M.iridescence>0,Bt=M.sheen>0,pt=M.transmission>0,Rt=oe&&!!M.anisotropyMap,v=P&&!!M.clearcoatMap,x=P&&!!M.clearcoatNormalMap,z=P&&!!M.clearcoatRoughnessMap,et=me&&!!M.diffuseRoughnessMap,J=tt&&!!M.iridescenceMap,rt=tt&&!!M.iridescenceThicknessMap,ct=Bt&&!!M.sheenColorMap,Q=Bt&&!!M.sheenRoughnessMap,K=!!M.specularMap,ft=!!M.specularColorMap,w=!!M.specularIntensityMap,$=pt&&!!M.transmissionMap,q=pt&&!!M.thicknessMap,lt=!!M.gradientMap,at=!!M.alphaMap,dt=M.alphaTest>0,Nt=!!M.alphaHash,kt=!!M.extensions,nt=Ei;M.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(nt=n.toneMapping);let wt=Mt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Wt={shaderID:it,shaderType:M.type,shaderName:M.name,vertexShader:Dt,fragmentShader:W,defines:M.defines,customVertexShaderID:ht,customFragmentShaderID:gt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:B,batching:Zt,batchingColor:Zt&&L._colorsTexture!==null,instancing:ut,instancingColor:ut&&L.instanceColor!==null,instancingMorph:ut&&L.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ot,matcap:vt,envMap:At,envMapMode:At&&k.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?wt.length-1:null,envMapSize:Mt?wt[0].width:null,aoMap:zt,lightMap:Ut,bumpMap:Kt,normalMap:qt,displacementMap:Ie,emissiveMap:jt,normalMapObjectSpace:qt&&M.normalMapType===wc,normalMapTangentSpace:qt&&M.normalMapType===qs,packedNormalMap:qt&&M.normalMapType===qs&&Pm(M.normalMap.format),metalnessMap:Me,roughnessMap:ie,anisotropy:oe,anisotropyMap:Rt,clearcoat:P,clearcoatMap:v,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:me,diffuseRoughnessMap:et,dispersion:ne,retroreflection:xt,iridescence:tt,iridescenceMap:J,iridescenceThicknessMap:rt,sheen:Bt,sheenColorMap:ct,sheenRoughnessMap:Q,specularMap:K,specularColorMap:ft,specularIntensityMap:w,transmission:pt,transmissionMap:$,thicknessMap:q,gradientMap:lt,opaque:M.transparent===!1&&M.blending===Jn&&M.alphaToCoverage===!1,alphaMap:at,alphaTest:dt,alphaHash:Nt,combine:M.combine,mapUv:ot&&d(M.map.channel),aoMapUv:zt&&d(M.aoMap.channel),lightMapUv:Ut&&d(M.lightMap.channel),bumpMapUv:Kt&&d(M.bumpMap.channel),normalMapUv:qt&&d(M.normalMap.channel),displacementMapUv:Ie&&d(M.displacementMap.channel),emissiveMapUv:jt&&d(M.emissiveMap.channel),metalnessMapUv:Me&&d(M.metalnessMap.channel),roughnessMapUv:ie&&d(M.roughnessMap.channel),anisotropyMapUv:Rt&&d(M.anisotropyMap.channel),clearcoatMapUv:v&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(M.sheenRoughnessMap.channel),specularMapUv:K&&d(M.specularMap.channel),specularColorMapUv:ft&&d(M.specularColorMap.channel),specularIntensityMapUv:w&&d(M.specularIntensityMap.channel),transmissionMapUv:$&&d(M.transmissionMap.channel),thicknessMapUv:q&&d(M.thicknessMap.channel),alphaMapUv:at&&d(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(qt||oe),vertexNormals:!!N.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(ot||at),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||N.attributes.normal===void 0&&qt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:st,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:ot&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:jt&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xe,flipSided:M.side===_e,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:kt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&M.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function y(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)S.push(O),S.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(p(S,M),m(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function p(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function m(M,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function T(M){let S=u[M.type],O;if(S){let C=Ti[S];O=Vc.clone(C.uniforms)}else O=M.uniforms;return O}function R(M,S){let O=h.get(S);return O!==void 0?++O.usedTimes:(O=new Lm(n,S,M,s),l.push(O),h.set(S,O)),O}function A(M){if(--M.usedTimes===0){let S=l.indexOf(M);l[S]=l[l.length-1],l.pop(),h.delete(M.cacheKey),M.destroy()}}function b(M){o.remove(M)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:T,acquireProgram:R,releaseProgram:A,releaseShaderCache:b,programs:l,dispose:E}}function Om(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function zm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function cu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function uu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,y,p,m){let T=n[t];return T===void 0?(T={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},n[t]=T):(T.id=u.id,T.object=u,T.geometry=d,T.material=g,T.materialVariant=a(u),T.groupOrder=y,T.renderOrder=u.renderOrder,T.z=p,T.group=m),t++,T}function c(u,d,g,y,p,m,T){T.reversedDepth===!0&&(p=-p);let R=o(u,d,g,y,p,m);g.transmission>0?i.push(R):g.transparent===!0?s.push(R):e.push(R)}function l(u,d,g,y,p,m){let T=o(u,d,g,y,p,m);g.transmission>0?i.unshift(T):g.transparent===!0?s.unshift(T):e.unshift(T)}function h(u,d){e.length>1&&e.sort(u||zm),i.length>1&&i.sort(d||cu),s.length>1&&s.sort(d||cu)}function f(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Um(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new uu,n.set(i,[a])):s>=r.length?(a=new uu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Bm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new _,color:new Vt};break;case"SpotLight":e={position:new _,direction:new _,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new _,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new _,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new _,halfWidth:new _,halfHeight:new _};break}return n[t.id]=e,e}}}function jm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Fm=0;function Hm(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function km(n){let t=new Bm,e=jm(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new _);let s=new _,r=new ce,a=new ce;function o(l){let h=0,f=0,u=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,g=0,y=0,p=0,m=0,T=0,R=0,A=0,b=0,E=0,M=0,S=0,O=0,C=0;l.sort(Hm);for(let U=0,F=l.length;U<F;U++){let N=l[U],H=N.color,Y=N.intensity,k=N.distance,it=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===tn?it=N.shadow.map.texture:it=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=H.r*Y,f+=H.g*Y,u+=H.b*Y;else if(N.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(N.sh.coefficients[B],Y);C++}else if(N.isSunLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,Z=e.get(N);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=it;let st=G.getViewportCount();for(let Dt=0;Dt<st;Dt++)i.sunShadowMatrix[y+Dt]=G.getMatrix(Dt),i.sunShadowCascade[y+Dt]=G._cascadeData[Dt];y+=st,g++}i.sun[d]=B,d++}else if(N.isDirectionalLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,Z=e.get(N);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=it,i.directionalShadowMatrix[p]=N.shadow.matrix,b++}i.directional[p]=B,p++}else if(N.isSpotLight){let B=t.get(N);B.position.setFromMatrixPosition(N.matrixWorld),B.color.copy(H).multiplyScalar(Y),B.distance=k,B.coneCos=Math.cos(N.angle),B.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),B.decay=N.decay,i.spot[T]=B;let G=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,G.updateMatrices(N),N.castShadow&&O++),i.spotLightMatrix[T]=G.matrix,N.castShadow){let Z=e.get(N);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.spotShadow[T]=Z,i.spotShadowMap[T]=it,M++}T++}else if(N.isRectAreaLight){let B=t.get(N);B.color.copy(H).multiplyScalar(Y),B.halfWidth.set(N.width*.5,0,0),B.halfHeight.set(0,N.height*.5,0),i.rectArea[R]=B,R++}else if(N.isPointLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),B.distance=N.distance,B.decay=N.decay,N.castShadow){let G=N.shadow,Z=e.get(N);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=it,i.pointShadowMatrix[m]=N.shadow.matrix,E++}i.point[m]=B,m++}else if(N.isHemisphereLight){let B=t.get(N);B.skyColor.copy(N.color).multiplyScalar(Y),B.groundColor.copy(N.groundColor).multiplyScalar(Y),i.hemi[A]=B,A++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let L=i.hash;(L.sunLength!==d||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==T||L.rectAreaLength!==R||L.hemiLength!==A||L.numSunShadows!==g||L.numDirectionalShadows!==b||L.numPointShadows!==E||L.numSpotShadows!==M||L.numSpotMaps!==S||L.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=p,i.spot.length=T,i.rectArea.length=R,i.point.length=m,i.hemi.length=A,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+S-O,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=C,L.sunLength=d,L.directionalLength=p,L.pointLength=m,L.spotLength=T,L.rectAreaLength=R,L.hemiLength=A,L.numSunShadows=g,L.numDirectionalShadows=b,L.numPointShadows=E,L.numSpotShadows=M,L.numSpotMaps=S,L.numLightProbes=C,i.version=Fm++)}function c(l,h){let f=0,u=0,d=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let T=0,R=l.length;T<R;T++){let A=l[T];if(A.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(m),f++}else if(A.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(A.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(A.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),d++}else if(A.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:i}}function hu(n){let t=new km(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Vm(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new hu(n),t.set(s,[o])):r>=a.length?(o=new hu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Wm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Xm=[new _(1,0,0),new _(-1,0,0),new _(0,1,0),new _(0,-1,0),new _(0,0,1),new _(0,0,-1)],qm=[new _(0,-1,0),new _(0,-1,0),new _(0,0,1),new _(0,0,-1),new _(0,-1,0),new _(0,-1,0)],du=new ce,Ys=new _,dl=new _;function Qm(n,t,e){let i=new qi,s=new Xt,r=new Xt,a=new xe,o=new Gr,c=new Xr,l={},h=e.maxTextureSize,f={[$i]:_e,[_e]:$i,[Xe]:Xe},u=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Wm,fragmentShader:Gm}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ni;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new de(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let m=this.type;this.render=function(E,M,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===sa&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let O=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(gn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=m!==this.type;F&&M.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=E.length;N<H;N++){let Y=E[N],k=Y.shadow;if(k===void 0){Ot("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let it=k.getFrameExtents();s.multiply(it),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,k.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Zn){if(Y.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ce(s.x,s.y,{format:tn,type:pi,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new Oi(s.x,s.y,ri),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=Di,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=we,k.map.depthTexture.magFilter=we}else Y.isPointLight?(k.map=new Js(s.x),k.map.depthTexture=new bs(s.x,fi)):(k.map=new Ce(s.x,s.y),k.map.depthTexture=new Oi(s.x,s.y,fi)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=Di,this.type===Us?(k.map.depthTexture.compareFunction=B?el:tl,k.map.depthTexture.minFilter=Pe,k.map.depthTexture.magFilter=Pe):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=we,k.map.depthTexture.magFilter=we);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let G=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,S);let Z=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let st=0;st<G;st++){let Dt=k.getCamera(st);if(Y.isPointLight){let W=k.camera,ht=k.matrix,gt=Y.distance||W.far;gt!==W.far&&(W.far=gt,W.updateProjectionMatrix()),Ys.setFromMatrixPosition(Y.matrixWorld),W.position.copy(Ys),dl.copy(W.position),dl.add(Xm[st]),W.up.copy(qm[st]),W.lookAt(dl),W.updateMatrixWorld(),ht.makeTranslation(-Ys.x,-Ys.y,-Ys.z),du.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix(du,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,st),n.clear();else{st===0&&(n.setRenderTarget(k.map),n.clear());let W=k.getViewport(st);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),U.viewport(a)}i=k.getFrustum(st),A(M,S,Dt,Y,Z,this.type)}k.isPointLightShadow!==!0&&this.type===Zn&&T(k,S),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(O,C,L)};function T(E,M){let S=t.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ce(s.x,s.y,{format:tn,type:pi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(M,null,S,u,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(M,null,S,d,y,null)}function R(E,M,S,O){let C=null,L=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?c:o,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let U=C.uuid,F=M.uuid,N=l[U];N===void 0&&(N={},l[U]=N);let H=N[F];H===void 0&&(H=C.clone(),N[F]=H,M.addEventListener("dispose",b)),C=H}if(C.visible=M.visible,C.wireframe=M.wireframe,O===Zn?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:f[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=S}return C}function A(E,M,S,O,C,L){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Zn)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let N=t.update(E),H=E.material;if(Array.isArray(H)){let Y=N.groups;for(let k=0,it=Y.length;k<it;k++){let B=Y[k],G=H[B.materialIndex];if(G&&G.visible){let Z=R(E,G,O,L);E.onBeforeShadow(n,E,M,S,N,Z,B),n.renderBufferDirect(S,null,N,Z,E,B),E.onAfterShadow(n,E,M,S,N,Z,B)}}}else if(H.visible){let Y=R(E,H,O,L);E.onBeforeShadow(n,E,M,S,N,Y,null),n.renderBufferDirect(S,null,N,Y,E,null),E.onAfterShadow(n,E,M,S,N,Y,null)}}let F=E.children;for(let N=0,H=F.length;N<H;N++)A(F[N],M,S,O,C,L)}function b(E){E.target.removeEventListener("dispose",b);for(let S in l){let O=l[S],C=E.target.uuid;C in O&&(O[C].dispose(),delete O[C])}}}function Ym(n,t){function e(){let w=!1,$=new xe,q=null,lt=new xe(0,0,0,0);return{setMask:function(at){q!==at&&!w&&(n.colorMask(at,at,at,at),q=at)},setLocked:function(at){w=at},setClear:function(at,dt,Nt,kt,nt){nt===!0&&(at*=kt,dt*=kt,Nt*=kt),$.set(at,dt,Nt,kt),lt.equals($)===!1&&(n.clearColor(at,dt,Nt,kt),lt.copy($))},reset:function(){w=!1,q=null,lt.set(-1,0,0,0)}}}function i(){let w=!1,$=!1,q=null,lt=null,at=null;return{setReversed:function(dt){if($!==dt){let Nt=t.get("EXT_clip_control");dt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),$=dt;let kt=at;at=null,this.setClear(kt)}},getReversed:function(){return $},setTest:function(dt){dt?mt(n.DEPTH_TEST):ut(n.DEPTH_TEST)},setMask:function(dt){q!==dt&&!w&&(n.depthMask(dt),q=dt)},setFunc:function(dt){if($&&(dt=Fc[dt]),lt!==dt){switch(dt){case br:n.depthFunc(n.NEVER);break;case Nr:n.depthFunc(n.ALWAYS);break;case wr:n.depthFunc(n.LESS);break;case Bn:n.depthFunc(n.LEQUAL);break;case Cr:n.depthFunc(n.EQUAL);break;case Lr:n.depthFunc(n.GEQUAL);break;case Dr:n.depthFunc(n.GREATER);break;case Pr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=dt}},setLocked:function(dt){w=dt},setClear:function(dt){at!==dt&&(at=dt,$&&(dt=1-dt),n.clearDepth(dt))},reset:function(){w=!1,q=null,lt=null,at=null,$=!1}}}function s(){let w=!1,$=null,q=null,lt=null,at=null,dt=null,Nt=null,kt=null,nt=null;return{setTest:function(wt){w||(wt?mt(n.STENCIL_TEST):ut(n.STENCIL_TEST))},setMask:function(wt){$!==wt&&!w&&(n.stencilMask(wt),$=wt)},setFunc:function(wt,Wt,Et){(q!==wt||lt!==Wt||at!==Et)&&(n.stencilFunc(wt,Wt,Et),q=wt,lt=Wt,at=Et)},setOp:function(wt,Wt,Et){(dt!==wt||Nt!==Wt||kt!==Et)&&(n.stencilOp(wt,Wt,Et),dt=wt,Nt=Wt,kt=Et)},setLocked:function(wt){w=wt},setClear:function(wt){nt!==wt&&(n.clearStencil(wt),nt=wt)},reset:function(){w=!1,$=null,q=null,lt=null,at=null,dt=null,Nt=null,kt=null,nt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],y=null,p=!1,m=null,T=null,R=null,A=null,b=null,E=null,M=null,S=new Vt(0,0,0),O=0,C=!1,L=null,U=null,F=null,N=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,it=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=it>=1):B.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=it>=2);let G=null,Z={},st=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),W=new xe().fromArray(st),ht=new xe().fromArray(Dt);function gt(w,$,q,lt){let at=new Uint8Array(4),dt=n.createTexture();n.bindTexture(w,dt),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<q;Nt++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D($+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return dt}let Pt={};Pt[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc(Bn),Kt(!1),qt(zo),mt(n.CULL_FACE),zt(gn);function mt(w){h[w]!==!0&&(n.enable(w),h[w]=!0)}function ut(w){h[w]!==!1&&(n.disable(w),h[w]=!1)}function Zt(w,$){return u[w]!==$?(n.bindFramebuffer(w,$),u[w]=$,w===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=$),w===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=$),!0):!1}function ot(w,$){let q=g,lt=!1;if(w){q=d.get($),q===void 0&&(q=[],d.set($,q));let at=w.textures;if(q.length!==at.length||q[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Nt=at.length;dt<Nt;dt++)q[dt]=n.COLOR_ATTACHMENT0+dt;q.length=at.length,lt=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,lt=!0);lt&&n.drawBuffers(q)}function vt(w){return y!==w?(n.useProgram(w),y=w,!0):!1}let At={[Mn]:n.FUNC_ADD,[lc]:n.FUNC_SUBTRACT,[cc]:n.FUNC_REVERSE_SUBTRACT};At[uc]=n.MIN,At[hc]=n.MAX;let Mt={[dc]:n.ZERO,[fc]:n.ONE,[pc]:n.SRC_COLOR,[Fo]:n.SRC_ALPHA,[yc]:n.SRC_ALPHA_SATURATE,[xc]:n.DST_COLOR,[gc]:n.DST_ALPHA,[mc]:n.ONE_MINUS_SRC_COLOR,[Ho]:n.ONE_MINUS_SRC_ALPHA,[Ic]:n.ONE_MINUS_DST_COLOR,[Mc]:n.ONE_MINUS_DST_ALPHA,[Ac]:n.CONSTANT_COLOR,[Ec]:n.ONE_MINUS_CONSTANT_COLOR,[vc]:n.CONSTANT_ALPHA,[Tc]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(w,$,q,lt,at,dt,Nt,kt,nt,wt){if(w===gn){p===!0&&(ut(n.BLEND),p=!1);return}if(p===!1&&(mt(n.BLEND),p=!0),w!==oc){if(w!==m||wt!==C){if((T!==Mn||b!==Mn)&&(n.blendEquation(n.FUNC_ADD),T=Mn,b=Mn),wt)switch(w){case Jn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uo:n.blendFunc(n.ONE,n.ONE);break;case Bo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ft("WebGLState: Invalid blending: ",w);break}else switch(w){case Jn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bo:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jo:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",w);break}R=null,A=null,E=null,M=null,S.set(0,0,0),O=0,m=w,C=wt}return}at=at||$,dt=dt||q,Nt=Nt||lt,($!==T||at!==b)&&(n.blendEquationSeparate(At[$],At[at]),T=$,b=at),(q!==R||lt!==A||dt!==E||Nt!==M)&&(n.blendFuncSeparate(Mt[q],Mt[lt],Mt[dt],Mt[Nt]),R=q,A=lt,E=dt,M=Nt),(kt.equals(S)===!1||nt!==O)&&(n.blendColor(kt.r,kt.g,kt.b,nt),S.copy(kt),O=nt),m=w,C=!1}function Ut(w,$){w.side===Xe?ut(n.CULL_FACE):mt(n.CULL_FACE);let q=w.side===_e;$&&(q=!q),Kt(q),w.blending===Jn&&w.transparent===!1?zt(gn):zt(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let lt=w.stencilWrite;o.setTest(lt),lt&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),jt(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(w){L!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),L=w)}function qt(w){w!==rc?(mt(n.CULL_FACE),w!==U&&(w===zo?n.cullFace(n.BACK):w===ac?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ut(n.CULL_FACE),U=w}function Ie(w){w!==F&&(k&&n.lineWidth(w),F=w)}function jt(w,$,q){w?(mt(n.POLYGON_OFFSET_FILL),(N!==$||H!==q)&&(N=$,H=q,a.getReversed()&&($=-$,q=-q),n.polygonOffset($,q))):ut(n.POLYGON_OFFSET_FILL)}function Me(w){w?mt(n.SCISSOR_TEST):ut(n.SCISSOR_TEST)}function ie(w){w===void 0&&(w=n.TEXTURE0+Y-1),G!==w&&(n.activeTexture(w),G=w)}function oe(w,$,q){q===void 0&&(G===null?q=n.TEXTURE0+Y-1:q=G);let lt=Z[q];lt===void 0&&(lt={type:void 0,texture:void 0},Z[q]=lt),(lt.type!==w||lt.texture!==$)&&(G!==q&&(n.activeTexture(q),G=q),n.bindTexture(w,$||Pt[w]),lt.type=w,lt.texture=$)}function P(){let w=Z[G];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function me(){try{n.compressedTexImage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function ne(){try{n.compressedTexImage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function xt(){try{n.texSubImage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function tt(){try{n.texSubImage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function Bt(){try{n.compressedTexSubImage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function pt(){try{n.compressedTexSubImage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function Rt(){try{n.texStorage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function v(){try{n.texStorage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function x(){try{n.texImage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function z(){try{n.texImage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function et(w){return f[w]!==void 0?f[w]:n.getParameter(w)}function J(w,$){f[w]!==$&&(n.pixelStorei(w,$),f[w]=$)}function rt(w){W.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),W.copy(w))}function ct(w){ht.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),ht.copy(w))}function Q(w,$){let q=l.get($);q===void 0&&(q=new WeakMap,l.set($,q));let lt=q.get(w);lt===void 0&&(lt=n.getUniformBlockIndex($,w.name),n.uniformBlockBinding($,lt,lt),q.set(w,lt))}function K(w,$,q){let at=l.get($).get(w);c[at]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,at,q),c[at]=q)}function ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,Z={},u={},c={},d=new WeakMap,g=[],y=null,p=!1,m=null,T=null,R=null,A=null,b=null,E=null,M=null,S=new Vt(0,0,0),O=0,C=!1,L=null,U=null,F=null,N=null,H=null,W.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:ut,bindFramebuffer:Zt,drawBuffers:ot,useProgram:vt,setBlending:zt,setMaterial:Ut,setFlipSided:Kt,setCullFace:qt,setLineWidth:Ie,setPolygonOffset:jt,setScissorTest:Me,activeTexture:ie,bindTexture:oe,unbindTexture:P,compressedTexImage2D:me,compressedTexImage3D:ne,texImage2D:x,texImage3D:z,pixelStorei:J,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:K,texStorage2D:Rt,texStorage3D:v,texSubImage2D:xt,texSubImage3D:tt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:pt,scissor:rt,viewport:ct,reset:ft}}function Zm(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,y=new FinalizationRegistry(v=>g.delete(v)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(v,x){return p?new OffscreenCanvas(v,x):Hn("canvas")}function T(v,x,z){let et=1,J=Rt(v);if((J.width>z||J.height>z)&&(et=z/Math.max(J.width,J.height)),et<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let rt=Math.floor(et*J.width),ct=Math.floor(et*J.height);u===void 0&&(u=m(rt,ct));let Q=x?m(rt,ct):u;return Q.width=rt,Q.height=ct,Q.getContext("2d").drawImage(v,0,0,rt,ct),Ot("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+rt+"x"+ct+")."),Q}else return"data"in v&&Ot("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),v;return v}function R(v){return v.generateMipmaps}function A(v){n.generateMipmap(v)}function b(v){return v.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?n.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(v,x,z,et,J,rt=!1){if(v!==null){if(n[v]!==void 0)return n[v];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let ct;et&&(ct=t.get("EXT_texture_norm16"),ct||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===n.RED&&(z===n.FLOAT&&(Q=n.R32F),z===n.HALF_FLOAT&&(Q=n.R16F),z===n.UNSIGNED_BYTE&&(Q=n.R8),z===n.UNSIGNED_SHORT&&ct&&(Q=ct.R16_EXT),z===n.SHORT&&ct&&(Q=ct.R16_SNORM_EXT)),x===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.R8UI),z===n.UNSIGNED_SHORT&&(Q=n.R16UI),z===n.UNSIGNED_INT&&(Q=n.R32UI),z===n.BYTE&&(Q=n.R8I),z===n.SHORT&&(Q=n.R16I),z===n.INT&&(Q=n.R32I)),x===n.RG&&(z===n.FLOAT&&(Q=n.RG32F),z===n.HALF_FLOAT&&(Q=n.RG16F),z===n.UNSIGNED_BYTE&&(Q=n.RG8),z===n.UNSIGNED_SHORT&&ct&&(Q=ct.RG16_EXT),z===n.SHORT&&ct&&(Q=ct.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RG8UI),z===n.UNSIGNED_SHORT&&(Q=n.RG16UI),z===n.UNSIGNED_INT&&(Q=n.RG32UI),z===n.BYTE&&(Q=n.RG8I),z===n.SHORT&&(Q=n.RG16I),z===n.INT&&(Q=n.RG32I)),x===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),z===n.UNSIGNED_INT&&(Q=n.RGB32UI),z===n.BYTE&&(Q=n.RGB8I),z===n.SHORT&&(Q=n.RGB16I),z===n.INT&&(Q=n.RGB32I)),x===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),z===n.UNSIGNED_INT&&(Q=n.RGBA32UI),z===n.BYTE&&(Q=n.RGBA8I),z===n.SHORT&&(Q=n.RGBA16I),z===n.INT&&(Q=n.RGBA32I)),x===n.RGB&&(z===n.UNSIGNED_SHORT&&ct&&(Q=ct.RGB16_EXT),z===n.SHORT&&ct&&(Q=ct.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),x===n.RGBA){let K=rt?gs:ee.getTransfer(J);z===n.FLOAT&&(Q=n.RGBA32F),z===n.HALF_FLOAT&&(Q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Q=K===le?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ct&&(Q=ct.RGBA16_EXT),z===n.SHORT&&ct&&(Q=ct.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(v,x){let z;return v?x===null||x===fi||x===In?z=n.DEPTH24_STENCIL8:x===ri?z=n.DEPTH32F_STENCIL8:x===$n&&(z=n.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===fi||x===In?z=n.DEPTH_COMPONENT24:x===ri?z=n.DEPTH_COMPONENT32F:x===$n&&(z=n.DEPTH_COMPONENT16),z}function S(v,x){return R(v)===!0||v.isFramebufferTexture&&v.minFilter!==we&&v.minFilter!==Pe?Math.log2(Math.max(x.width,x.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?x.mipmaps.length:1}function O(v){let x=new WeakRef(v);i.get(v).__ref=x,g.add(x),y.register(v,x,x)}function C(v){let x=i.get(v).__ref;x!==void 0&&(g.delete(x),y.unregister(x))}function L(v){F(v.target)}function U(v){N(v.target)}function F(v){v.removeEventListener("dispose",L),C(v),Y(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&f.delete(v)}function N(v){v.removeEventListener("dispose",U),C(v),it(v)}function H(){for(let v of g){let x=v.deref();x!==void 0&&(x.isRenderTarget===!0?N(x):F(x))}g.clear(),f.clear()}function Y(v){let x=i.get(v);if(x.__webglInit===void 0)return;let z=v.source,et=d.get(z);if(et){let J=et[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&k(v),Object.keys(et).length===0&&d.delete(z)}i.remove(v)}function k(v){let x=i.get(v);n.deleteTexture(x.__webglTexture);let z=v.source,et=d.get(z);delete et[x.__cacheKey],a.memory.textures--}function it(v){let x=i.get(v);x.__depthDisposeCallback&&x.__depthDisposeCallback();let z=v.depthTexture;if(z&&z.renderTarget===v&&F(z),v.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let rt=0;rt<x.__webglFramebuffer[J].length;rt++)n.deleteFramebuffer(x.__webglFramebuffer[J][rt]);else n.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)n.deleteFramebuffer(x.__webglFramebuffer[J]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let et=v.textures;for(let J=0,rt=et.length;J<rt;J++){let ct=i.get(et[J]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),a.memory.textures--),i.remove(et[J])}i.remove(v)}let B=0;function G(){B=0}function Z(){return B}function st(v){B=v}function Dt(){let v=B;return v>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,v}function W(v){let x=[];return x.push(v.wrapS),x.push(v.wrapT),x.push(v.wrapR||0),x.push(v.magFilter),x.push(v.minFilter),x.push(v.anisotropy),x.push(v.internalFormat),x.push(v.format),x.push(v.type),x.push(v.generateMipmaps),x.push(v.mipmapsAutoUpdate),x.push(v.premultiplyAlpha),x.push(v.flipY),x.push(v.unpackAlignment),x.push(v.colorSpace),x.join()}function ht(v,x){let z=i.get(v);if(v.isVideoTexture&&Bt(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&z.__version!==v.version){let et=v.image;if(et===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(z,v,x);return}}else v.isExternalTexture&&(z.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+x)}function gt(v,x){let z=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&z.__version!==v.version){Ut(z,v,x);return}else v.isExternalTexture&&(z.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+x)}function Pt(v,x){let z=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&z.__version!==v.version){Ut(z,v,x);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+x)}function mt(v,x){let z=i.get(v);if(v.version>0&&z.__version!==v.version){Kt(z,v,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+x)}let ut={[jn]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[_r]:n.MIRRORED_REPEAT},Zt={[we]:n.NEAREST,[bc]:n.NEAREST_MIPMAP_NEAREST,[Fs]:n.NEAREST_MIPMAP_LINEAR,[Pe]:n.LINEAR,[la]:n.LINEAR_MIPMAP_NEAREST,[di]:n.LINEAR_MIPMAP_LINEAR},ot={[Lc]:n.NEVER,[il]:n.ALWAYS,[Dc]:n.LESS,[tl]:n.LEQUAL,[Pc]:n.EQUAL,[el]:n.GEQUAL,[_c]:n.GREATER,[Oc]:n.NOTEQUAL};function vt(v,x){if(x.type===ri&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Pe||x.magFilter===la||x.magFilter===Fs||x.magFilter===di||x.minFilter===Pe||x.minFilter===la||x.minFilter===Fs||x.minFilter===di)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(v,n.TEXTURE_WRAP_S,ut[x.wrapS]),n.texParameteri(v,n.TEXTURE_WRAP_T,ut[x.wrapT]),(v===n.TEXTURE_3D||v===n.TEXTURE_2D_ARRAY)&&n.texParameteri(v,n.TEXTURE_WRAP_R,ut[x.wrapR]),n.texParameteri(v,n.TEXTURE_MAG_FILTER,Zt[x.magFilter]),n.texParameteri(v,n.TEXTURE_MIN_FILTER,Zt[x.minFilter]),x.compareFunction&&(n.texParameteri(v,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(v,n.TEXTURE_COMPARE_FUNC,ot[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===we||x.minFilter!==Fs&&x.minFilter!==di||x.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(v,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function At(v,x){let z=!1;v.__webglInit===void 0&&(v.__webglInit=!0,x.addEventListener("dispose",L),O(x));let et=x.source,J=d.get(et);J===void 0&&(J={},d.set(et,J));let rt=W(x);if(rt!==v.__cacheKey){J[rt]===void 0&&(J[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[rt].usedTimes++;let ct=J[v.__cacheKey];ct!==void 0&&(J[v.__cacheKey].usedTimes--,ct.usedTimes===0&&k(x)),v.__cacheKey=rt,v.__webglTexture=J[rt].texture}return z}function Mt(v,x,z){return Math.floor(Math.floor(v/z)/x)}function zt(v,x,z,et){let rt=v.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,z,et,x.data);else{rt.sort((w,$)=>w.start-$.start);let ct=0;for(let w=1;w<rt.length;w++){let $=rt[ct],q=rt[w],lt=$.start+$.count,at=Mt(q.start,x.width,4),dt=Mt($.start,x.width,4);q.start<=lt+1&&at===dt&&Mt(q.start+q.count-1,x.width,4)===at?$.count=Math.max($.count,q.start+q.count-$.start):(++ct,rt[ct]=q)}rt.length=ct+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let w=0,$=rt.length;w<$;w++){let q=rt[w],lt=Math.floor(q.start/4),at=Math.ceil(q.count/4),dt=lt%x.width,Nt=Math.floor(lt/x.width),kt=at,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(n.TEXTURE_2D,0,dt,Nt,kt,nt,z,et,x.data)}v.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft)}}function Ut(v,x,z){let et=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(et=n.TEXTURE_3D);let J=At(v,x),rt=x.source;e.bindTexture(et,v.__webglTexture,n.TEXTURE0+z);let ct=i.get(rt);if(rt.version!==ct.__version||J===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let nt=ee.getPrimaries(ee.workingColorSpace),wt=x.colorSpace===gi?null:ee.getPrimaries(x.colorSpace),Wt=x.colorSpace===gi||nt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let K=T(x.image,!1,s.maxTextureSize);K=pt(x,K);let ft=r.convert(x.format,x.colorSpace),w=r.convert(x.type),$=E(x.internalFormat,ft,w,x.normalized,x.colorSpace,x.isVideoTexture);vt(et,x);let q,lt=x.mipmaps,at=x.isVideoTexture!==!0,dt=ct.__version===void 0||J===!0,Nt=rt.dataReady,kt=S(x,K);if(x.isDepthTexture)$=M(x.format===zi,x.type),dt&&(at?e.texStorage2D(n.TEXTURE_2D,1,$,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,$,K.width,K.height,0,ft,w,null));else if(x.isDataTexture)if(lt.length>0){at&&dt&&e.texStorage2D(n.TEXTURE_2D,kt,$,lt[0].width,lt[0].height);for(let nt=0,wt=lt.length;nt<wt;nt++)q=lt[nt],at?Nt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,q.width,q.height,ft,w,q.data):e.texImage2D(n.TEXTURE_2D,nt,$,q.width,q.height,0,ft,w,q.data);x.generateMipmaps=!1}else at?(dt&&e.texStorage2D(n.TEXTURE_2D,kt,$,K.width,K.height),Nt&&zt(x,K,ft,w)):e.texImage2D(n.TEXTURE_2D,0,$,K.width,K.height,0,ft,w,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){at&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,$,lt[0].width,lt[0].height,K.depth);for(let nt=0,wt=lt.length;nt<wt;nt++)if(q=lt[nt],x.format!==mi)if(ft!==null)if(at){if(Nt)if(x.layerUpdates.size>0){let Wt=ul(q.width,q.height,x.format,x.type);for(let Et of x.layerUpdates){let re=q.data.subarray(Et*Wt/q.data.BYTES_PER_ELEMENT,(Et+1)*Wt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,Et,q.width,q.height,1,ft,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,K.depth,ft,q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,$,q.width,q.height,K.depth,0,q.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,K.depth,ft,w,q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,$,q.width,q.height,K.depth,0,ft,w,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{at&&dt&&e.texStorage2D(n.TEXTURE_2D,kt,$,lt[0].width,lt[0].height);for(let nt=0,wt=lt.length;nt<wt;nt++)q=lt[nt],x.format!==mi?ft!==null?at?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,q.width,q.height,ft,q.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,$,q.width,q.height,0,q.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Nt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,q.width,q.height,ft,w,q.data):e.texImage2D(n.TEXTURE_2D,nt,$,q.width,q.height,0,ft,w,q.data)}else if(x.isDataArrayTexture)if(at){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,$,K.width,K.height,K.depth),Nt)if(x.layerUpdates.size>0){let nt=ul(K.width,K.height,x.format,x.type);for(let wt of x.layerUpdates){let Wt=K.data.subarray(wt*nt/K.data.BYTES_PER_ELEMENT,(wt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,wt,K.width,K.height,1,ft,w,Wt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,w,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,$,K.width,K.height,K.depth,0,ft,w,K.data);else if(x.isData3DTexture)at?(dt&&e.texStorage3D(n.TEXTURE_3D,kt,$,K.width,K.height,K.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,w,K.data)):e.texImage3D(n.TEXTURE_3D,0,$,K.width,K.height,K.depth,0,ft,w,K.data);else if(x.isFramebufferTexture){if(dt)if(at)e.texStorage2D(n.TEXTURE_2D,kt,$,K.width,K.height);else{let nt=K.width,wt=K.height;for(let Wt=0;Wt<kt;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,$,nt,wt,0,ft,w,null),nt>>=1,wt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let nt=n.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),K.parentNode!==nt){nt.appendChild(K),f.add(x),nt.onpaint=wt=>{let Wt=wt.changedElements;for(let Et of f)Wt.includes(Et.image)&&(Et.needsUpdate=!0)},nt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let Wt=n.RGBA,Et=n.RGBA,re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Wt,Et,re,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(at&&dt){let nt=Rt(lt[0]);e.texStorage2D(n.TEXTURE_2D,kt,$,nt.width,nt.height)}for(let nt=0,wt=lt.length;nt<wt;nt++)q=lt[nt],at?Nt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ft,w,q):e.texImage2D(n.TEXTURE_2D,nt,$,ft,w,q);x.generateMipmaps=!1}else if(at){if(dt){let nt=Rt(K);e.texStorage2D(n.TEXTURE_2D,kt,$,nt.width,nt.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,w,K)}else e.texImage2D(n.TEXTURE_2D,0,$,ft,w,K);R(x)&&x.mipmapsAutoUpdate===!0&&A(et),ct.__version=rt.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function Kt(v,x,z){if(x.image.length!==6)return;let et=At(v,x),J=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+z);let rt=i.get(J);if(J.version!==rt.__version||et===!0){e.activeTexture(n.TEXTURE0+z);let ct=ee.getPrimaries(ee.workingColorSpace),Q=x.colorSpace===gi?null:ee.getPrimaries(x.colorSpace),K=x.colorSpace===gi||ct===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ft=x.isCompressedTexture||x.image[0].isCompressedTexture,w=x.image[0]&&x.image[0].isDataTexture,$=[];for(let Et=0;Et<6;Et++)!ft&&!w?$[Et]=T(x.image[Et],!0,s.maxCubemapSize):$[Et]=w?x.image[Et].image:x.image[Et],$[Et]=pt(x,$[Et]);let q=$[0],lt=r.convert(x.format,x.colorSpace),at=r.convert(x.type),dt=E(x.internalFormat,lt,at,x.normalized,x.colorSpace),Nt=x.isVideoTexture!==!0,kt=rt.__version===void 0||et===!0,nt=J.dataReady,wt=S(x,q);vt(n.TEXTURE_CUBE_MAP,x);let Wt;if(x.isDepthTexture){if(dt=M(x.format===zi,x.type),kt)if(Nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,dt,q.width,q.height);else for(let Et=0;Et<6;Et++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,dt,q.width,q.height,0,lt,at,null)}else if(ft){Nt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,dt,q.width,q.height);for(let Et=0;Et<6;Et++){Wt=$[Et].mipmaps;for(let re=0;re<Wt.length;re++){let ue=Wt[re];x.format!==mi?lt!==null?Nt?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re,0,0,ue.width,ue.height,lt,ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re,dt,ue.width,ue.height,0,ue.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re,0,0,ue.width,ue.height,lt,at,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re,dt,ue.width,ue.height,0,lt,at,ue.data)}}}else{if(Wt=x.mipmaps,Nt&&kt){Wt.length>0&&wt++;let Et=Rt($[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,dt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(w){Nt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,$[Et].width,$[Et].height,lt,at,$[Et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,dt,$[Et].width,$[Et].height,0,lt,at,$[Et].data);for(let re=0;re<Wt.length;re++){let Qe=Wt[re].image[Et].image;Nt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re+1,0,0,Qe.width,Qe.height,lt,at,Qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re+1,dt,Qe.width,Qe.height,0,lt,at,Qe.data)}}else{Nt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,lt,at,$[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,dt,lt,at,$[Et]);for(let re=0;re<Wt.length;re++){let ue=Wt[re];Nt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re+1,0,0,lt,at,ue.image[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re+1,dt,lt,at,ue.image[Et])}}}R(x)&&x.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),rt.__version=J.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function qt(v,x,z,et,J,rt){let ct=r.convert(z.format,z.colorSpace),Q=r.convert(z.type),K=E(z.internalFormat,ct,Q,z.normalized,z.colorSpace),ft=i.get(x),w=i.get(z);if(w.__renderTarget=x,!ft.__hasExternalTextures){let $=Math.max(1,x.width>>rt),q=Math.max(1,x.height>>rt);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,rt,K,$,q,x.depth,0,ct,Q,null):e.texImage2D(J,rt,K,$,q,0,ct,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,v),tt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,J,w.__webglTexture,0,xt(x)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,J,w.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(v,x,z){if(n.bindRenderbuffer(n.RENDERBUFFER,v),x.depthBuffer){let et=x.depthTexture,J=et&&et.isDepthTexture?et.type:null,rt=M(x.stencilBuffer,J),ct=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;tt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(x),rt,x.width,x.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(x),rt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,rt,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,v)}else{let et=x.textures;for(let J=0;J<et.length;J++){let rt=et[J],ct=r.convert(rt.format,rt.colorSpace),Q=r.convert(rt.type),K=E(rt.internalFormat,ct,Q,rt.normalized,rt.colorSpace);tt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(x),K,x.width,x.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(x),K,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,K,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(v,x,z){let et=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,v),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(x.depthTexture);J.__renderTarget=x;let rt=et?x.depthTexture.image[0]:x.depthTexture.image;(!J.__webglTexture||rt.width!==x.width||rt.height!==x.height)&&(rt.width=x.width,rt.height=x.height,x.depthTexture.needsUpdate=!0),et?mt(x.depthTexture,0):ht(x.depthTexture,0);let ct=J.__webglTexture,Q=xt(x),K=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ft=x.depthTexture.format===zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Di)tt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,K,ct,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ft,K,ct,0);else if(x.depthTexture.format===zi)tt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,K,ct,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ft,K,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(v){let x=i.get(v),z=v.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==v.depthTexture){let et=v.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),et){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,et.removeEventListener("dispose",J)};et.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=et}if(v.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)jt(x.__webglFramebuffer[et],v,et);else v.texture.mipmaps.length>0?jt(x.__webglFramebuffer[0],v,0):jt(x.__webglFramebuffer,v,0);else if(z){x.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[et]),x.__webglDepthbuffer[et]===void 0)x.__webglDepthbuffer[et]=n.createRenderbuffer(),Ie(x.__webglDepthbuffer[et],v,!1);else{let J=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=x.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,rt)}}else if(v.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ie(x.__webglDepthbuffer,v,!1);else{let J=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(v,x,z){let et=i.get(v);x!==void 0&&qt(et.__webglFramebuffer,v,v.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Me(v)}function oe(v){let x=v.texture,z=i.get(v),et=i.get(x);v.addEventListener("dispose",U),O(v);let J=v.textures,rt=v.isWebGLCubeRenderTarget===!0,ct=J.length>1;if(ct||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=x.version,a.memory.textures++),rt){z.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0){z.__webglFramebuffer[Q]=[];for(let K=0;K<x.mipmaps.length;K++)z.__webglFramebuffer[Q][K]=n.createFramebuffer()}else z.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)z.__webglFramebuffer[Q]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ct)for(let Q=0,K=J.length;Q<K;Q++){let ft=i.get(J[Q]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),a.memory.textures++)}if(v.samples>0&&tt(v)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Q=0;Q<J.length;Q++){let K=J[Q];z.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Q]);let ft=r.convert(K.format,K.colorSpace),w=r.convert(K.type),$=E(K.internalFormat,ft,w,K.normalized,K.colorSpace,v.isXRRenderTarget===!0),q=xt(v);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,$,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,z.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),v.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(z.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),vt(n.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)qt(z.__webglFramebuffer[Q][K],v,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,K);else qt(z.__webglFramebuffer[Q],v,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);R(x)?A(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Q=0,K=J.length;Q<K;Q++){let ft=J[Q],w=i.get(ft),$=n.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&($=v.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,w.__webglTexture),vt($,ft),qt(z.__webglFramebuffer,v,ft,n.COLOR_ATTACHMENT0+Q,$,0),R(ft)&&A($)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(Q=v.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,et.__webglTexture),vt(Q,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)qt(z.__webglFramebuffer[K],v,x,n.COLOR_ATTACHMENT0,Q,K);else qt(z.__webglFramebuffer,v,x,n.COLOR_ATTACHMENT0,Q,0);R(x)?A(Q):x.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}v.depthBuffer&&Me(v)}function P(v){let x=v.textures;for(let z=0,et=x.length;z<et;z++){let J=x[z];if(R(J)&&J.mipmapsAutoUpdate===!0){let rt=b(v),ct=i.get(J).__webglTexture;e.bindTexture(rt,ct),A(rt),e.unbindTexture()}}}let me=[];function ne(v){if(v.samples>0){if(tt(v)===!1){let x=v.textures,z=v.width,et=v.height,J=n.COLOR_BUFFER_BIT,rt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=i.get(v),Q=x.length>1;if(Q)for(let ft=0;ft<x.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ct.__webglColorRenderbuffer[ft]);let w=i.get(x[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,w,0)}n.blitFramebuffer(0,0,z,et,0,0,z,et,J,n.NEAREST),c===!0&&(me.length=0,me.push(n.COLOR_ATTACHMENT0+ft),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&me.push(rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ft=0;ft<x.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,ct.__webglColorRenderbuffer[ft]);let w=i.get(x[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,w,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&c){let x=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function xt(v){return Math.min(s.maxSamples,v.samples)}function tt(v){let x=i.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Bt(v){let x=a.render.frame;h.get(v)!==x&&(h.set(v,x),v.update())}function pt(v,x){let z=v.colorSpace,et=v.format,J=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||z!==ms&&z!==gi&&(ee.getTransfer(z)===le?(et!==mi||J!==qe)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",z)),x}function Rt(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=Dt,this.resetTextureUnits=G,this.getTextureUnits=Z,this.setTextureUnits=st,this.setTexture2D=ht,this.setTexture2DArray=gt,this.setTexture3D=Pt,this.setTextureCube=mt,this.rebindTextures=ie,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=tt,this.dispose=H}function Jm(n,t){function e(i,s=gi){let r,a=ee.getTransfer(s);if(i===qe)return n.UNSIGNED_BYTE;if(i===ua)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ha)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zo)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jo)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qo)return n.BYTE;if(i===Yo)return n.SHORT;if(i===$n)return n.UNSIGNED_SHORT;if(i===ca)return n.INT;if(i===fi)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===pi)return n.HALF_FLOAT;if(i===Ko)return n.ALPHA;if(i===$o)return n.RGB;if(i===mi)return n.RGBA;if(i===Di)return n.DEPTH_COMPONENT;if(i===zi)return n.DEPTH_STENCIL;if(i===da)return n.RED;if(i===fa)return n.RED_INTEGER;if(i===tn)return n.RG;if(i===pa)return n.RG_INTEGER;if(i===ma)return n.RGBA_INTEGER;if(i===Hs||i===ks||i===Vs||i===Ws)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ws)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ga||i===Ma||i===xa||i===Ia)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ya||i===Aa||i===Ea||i===va||i===Ta||i===Gs||i===Sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ya||i===Aa)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ea)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===va)return r.COMPRESSED_R11_EAC;if(i===Ta)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Gs)return r.COMPRESSED_RG11_EAC;if(i===Sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ra||i===ba||i===Na||i===wa||i===Ca||i===La||i===Da||i===Pa||i===_a||i===Oa||i===za||i===Ua||i===Ba||i===ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ra)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ba)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Na)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ca)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===La)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Da)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_a)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===za)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ua)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ba)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ja)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fa||i===Ha||i===ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fa)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Va||i===Wa||i===Xs||i===Ga)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===In?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$m=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ns(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ve({vertexShader:Km,fragmentShader:$m,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yl=class extends xi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,y=typeof XRWebGLBinding<"u",p=new Il,m={},T=e.getContextAttributes(),R=null,A=null,b=[],E=[],M=new Xt,S=null,O=null,C=new We;C.viewport=new xe;let L=new We;L.viewport=new xe;let U=[C,L],F=new na,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ht=b[W];return ht===void 0&&(ht=new Wn,b[W]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(W){let ht=b[W];return ht===void 0&&(ht=new Wn,b[W]=ht),ht.getGripSpace()},this.getHand=function(W){let ht=b[W];return ht===void 0&&(ht=new Wn,b[W]=ht),ht.getHandSpace()};function Y(W){let ht=E.indexOf(W.inputSource);if(ht===-1)return;let gt=b[ht];gt!==void 0&&(gt.update(W.inputSource,W.frame,l||a),gt.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",it);for(let W=0;W<b.length;W++){let ht=E[W];ht!==null&&(E[W]=null,b[W].disconnect(ht))}N=null,H=null,p.reset();for(let W in m)delete m[W];if(t.setRenderTarget(R),d=null,u=null,f=null,s=null,A=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(M.width,M.height,!1),O!==null){let W=O.camera;W.fov=O.fov,W.zoom=O.zoom,W.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",k),s.addEventListener("inputsourceschange",it),T.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(M),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Pt=null,mt=null;T.depth&&(mt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=T.stencil?zi:Di,Pt=T.stencil?In:fi);let ut={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new Ce(u.textureWidth,u.textureHeight,{format:mi,type:qe,depthTexture:new Oi(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Ce(d.framebufferWidth,d.framebufferHeight,{format:mi,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function it(W){for(let ht=0;ht<W.removed.length;ht++){let gt=W.removed[ht],Pt=E.indexOf(gt);Pt>=0&&(E[Pt]=null,b[Pt].disconnect(gt))}for(let ht=0;ht<W.added.length;ht++){let gt=W.added[ht],Pt=E.indexOf(gt);if(Pt===-1){for(let ut=0;ut<b.length;ut++)if(ut>=E.length){E.push(gt),Pt=ut;break}else if(E[ut]===null){E[ut]=gt,Pt=ut;break}if(Pt===-1)break}let mt=b[Pt];mt&&mt.connect(gt)}}function B(W,ht){ht===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ht.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ht=W.near,gt=W.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(gt=p.depthFar)),F.near=L.near=C.near=ht,F.far=L.far=C.far=gt,(N!==F.near||H!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),N=F.near,H=F.far),F.layers.mask=W.layers.mask|6,C.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let Pt=W.parent,mt=F.cameras;B(F,Pt);for(let ut=0;ut<mt.length;ut++)B(mt[ut],Pt);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),O===null&&W.isPerspectiveCamera&&(O={camera:W,fov:W.fov,zoom:W.zoom}),G(W,F,Pt)};function G(W,ht,gt){gt===null?W.matrix.copy(ht.matrixWorld):(W.matrix.copy(gt.matrixWorld),W.matrix.invert(),W.matrix.multiply(ht.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ht.projectionMatrix),W.projectionMatrixInverse.copy(ht.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=zr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(W){return m[W]};let Z=null;function st(W,ht){if(h=ht.getViewerPose(l||a),g=ht,h!==null){let gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let Pt=!1;gt.length!==F.cameras.length&&(F.cameras.length=0,Pt=!0);for(let ot=0;ot<gt.length;ot++){let vt=gt[ot],At=null;if(d!==null)At=d.getViewport(vt);else{let zt=f.getViewSubImage(u,vt);At=zt.viewport,ot===0&&(t.setRenderTargetTextures(A,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(A))}let Mt=U[ot];Mt===void 0&&(Mt=new We,Mt.layers.enable(ot),Mt.viewport=new xe,U[ot]=Mt),Mt.matrix.fromArray(vt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(vt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(At.x,At.y,At.width,At.height),ot===0&&(F.matrix.copy(Mt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pt===!0&&F.cameras.push(Mt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let ot=f.getDepthInformation(gt[0]);ot&&ot.isValid&&ot.texture&&p.init(ot,s.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),f=i.getBinding();for(let ot=0;ot<gt.length;ot++){let vt=gt[ot].camera;if(vt){let At=m[vt];At||(At=new Ns,m[vt]=At);let Mt=f.getCameraImage(vt);At.sourceTexture=Mt}}}}for(let gt=0;gt<b.length;gt++){let Pt=E[gt],mt=b[gt];Pt!==null&&mt!==void 0&&mt.update(Pt,ht,l||a)}Z&&Z(W,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),g=null}let Dt=new fu;Dt.setAnimationLoop(st),this.setAnimationLoop=function(W){Z=W},this.dispose=function(){}}},tg=new ce,vu=new Ht;vu.set(-1,0,0,0,1,0,0,0,1);function eg(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,ol(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,T,R,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,A)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,T,R):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===_e&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===_e&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let T=t.get(m),R=T.envMap,A=T.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(tg.makeRotationFromEuler(A)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(vu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,T,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*T,p.scale.value=R*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,T){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_e&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let T=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ig(n,t,e,i){let s={},r={};function a(T,R){let A=R.program;i.uniformBlockBinding(T,A,s[T.id])}function o(T,R){let A=s[T.id];A===void 0&&(g(T),A=c(T),s[T.id]=A,T.addEventListener("dispose",p));let b=R.program;i.updateUBOMapping(T,b);let E=t.render.frame;r[T.id]!==E&&(l(T),r[T.id]=E)}function c(T){let R=n.createBuffer(),A=T.__size,b=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,A,b),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function l(T){let R=s[T.id],A=T.uniforms,b=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let E=0,M=A.length;E<M;E++){let S=A[E];if(Array.isArray(S))for(let O=0,C=S.length;O<C;O++)h(S[O],E,O,b);else h(S,E,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(T,R,A,b){if(u(T,R,A,b)===!0){let E=T.__offset,M=T.value;if(Array.isArray(M)){let S=0;for(let O=0;O<M.length;O++){let C=M[O],L=y(C,!0);f(C,T.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,T.__data)}}function f(T,R,A){typeof T=="number"||typeof T=="boolean"?R[A]=T:T.isMatrix3?(R[A]=T.elements[0],R[A+1]=T.elements[1],R[A+2]=T.elements[2],R[A+3]=0,R[A+4]=T.elements[3],R[A+5]=T.elements[4],R[A+6]=T.elements[5],R[A+7]=0,R[A+8]=T.elements[6],R[A+9]=T.elements[7],R[A+10]=T.elements[8],R[A+11]=0):ArrayBuffer.isView(T)?R.set(T.subarray(0,R.length-A),A):T.toArray(R,A)}function u(T,R,A,b){let E=T.value,M=R+"_"+A;if(Array.isArray(E)){b[M]===void 0&&(b[M]=[]);let S=b[M],O=!1;for(let C=0;C<E.length;C++)d(E[C],S,C)===!0&&(O=!0);return O}return d(E,b,M)}function d(T,R,A){if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:ArrayBuffer.isView(T)?R[A]=T.slice():R[A]=T.clone(),!0;{let b=R[A];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return R[A]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(b.equals(T)===!1)return b.copy(T),!0}}return!1}function g(T){let R=T.uniforms,A=0,b=16;for(let M=0,S=R.length;M<S;M++){let O=Array.isArray(R[M])?R[M]:[R[M]];for(let C=0,L=O.length;C<L;C++){let U=O[C],F=Array.isArray(U.value)?U.value:[U.value],N=Array.isArray(R[M])||Array.isArray(U.value),H=A;for(let k=0,it=F.length;k<it;k++){let B=F[k],G=y(B,N),Z=A%b,st=Z%G.boundary,Dt=Z+st;A+=st,Dt!==0&&b-Dt<G.storage&&(A+=b-Dt),k===0&&(H=A),A+=G.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((A-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let E=A%b;return E>0&&(A+=b-E),T.__size=A,T.__cache={},this}function y(T,R){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=16,A.storage=48):T.isMatrix4?(A.boundary=16,A.storage=64):T.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(A.boundary=16,A.storage=T.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",T),R===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function p(T){let R=T.target;R.removeEventListener("dispose",p),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let T in s)n.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:m}}var ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function sg(){return vi===null&&(vi=new Es(ng,16,16,tn,pi),vi.name="DFG_LUT",vi.minFilter=Pe,vi.magFilter=Pe,vi.wrapS=ei,vi.wrapT=ei,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Ks=class{constructor(t={}){let{canvas:e=Uc(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=qe}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=d,p=new Set([ma,pa,fa]),m=new Set([qe,fi,$n,In,ua,ha]),T=new Uint32Array(4),R=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},b=null,E=null,M=[],S=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,U=null,F=null,N=null,H=null;this._outputColorSpace=Te;let Y=0,k=0,it=null,B=-1,G=null,Z=new xe,st=new xe,Dt=null,W=new Vt(0),ht=0,gt=e.width,Pt=e.height,mt=1,ut=null,Zt=null,ot=new xe(0,0,gt,Pt),vt=new xe(0,0,gt,Pt),At=!1,Mt=new qi,zt=new Fr,Ut=!1,Kt=!1,qt=new ce,Ie=new _,jt=new xe,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function oe(){return it===null?mt:1}let P=i;function me(I,D){return e.getContext(I,D)}let ne,xt,tt,Bt,pt,Rt,v,x,z,et,J,rt,ct,Q,K,ft,w,$,q,lt,at,dt,Nt;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),P===null){let D="webgl2";if(P=me(D,I),P===null)throw me(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(I){throw e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Ft("WebGLRenderer: "+I.message),I}function kt(){ne=new mp(P),ne.init(),at=new Jm(P,ne),xt=new sp(P,ne,t,at),tt=new Ym(P,ne),xt.reversedDepthBuffer&&u&&tt.buffers.depth.setReversed(!0),F=P.createFramebuffer(),N=P.createFramebuffer(),H=P.createFramebuffer(),Bt=new xp(P),pt=new Om,Rt=new Zm(P,ne,tt,pt,xt,at,Bt),v=new pp(C),x=new Ih(P),dt=new ip(P,x),z=new gp(P,x,Bt,dt),et=new yp(P,z,x,dt,Bt),$=new Ip(P,xt,Rt),K=new rp(pt),J=new _m(C,v,ne,xt,dt,K),rt=new eg(C,pt),ct=new Um,Q=new Vm(ne),w=new ep(C,v,tt,et,g,c),ft=new Qm(C,et,xt),Nt=new ig(P,Bt,xt,tt),q=new np(P,ne,Bt),lt=new Mp(P,ne,Bt),Bt.programs=J.programs,C.capabilities=xt,C.extensions=ne,C.properties=pt,C.renderLists=ct,C.shadowMap=ft,C.state=tt,C.info=Bt}y!==qe&&(O=new Ep(y,e.width,e.height,o,s,r));let nt=new yl(C,P);this.xr=nt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=ne.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ne.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(I){I!==void 0&&(mt=I,this.setSize(gt,Pt,!1))},this.getSize=function(I){return I.set(gt,Pt)},this.setSize=function(I,D,X=!0){if(nt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=I,Pt=D,e.width=Math.floor(I*mt),e.height=Math.floor(D*mt),X===!0&&(e.style.width=I+"px",e.style.height=D+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,I,D)},this.getDrawingBufferSize=function(I){return I.set(gt*mt,Pt*mt).floor()},this.setDrawingBufferSize=function(I,D,X){gt=I,Pt=D,mt=X,e.width=Math.floor(I*X),e.height=Math.floor(D*X),this.setViewport(0,0,I,D)},this.setEffects=function(I){if(y===qe){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let D=0;D<I.length;D++)if(I[D].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(Z)},this.getViewport=function(I){return I.copy(ot)},this.setViewport=function(I,D,X,j){I.isVector4?ot.set(I.x,I.y,I.z,I.w):ot.set(I,D,X,j),tt.viewport(Z.copy(ot).multiplyScalar(oe()).round())},this.getScissor=function(I){return I.copy(vt)},this.setScissor=function(I,D,X,j){I.isVector4?vt.set(I.x,I.y,I.z,I.w):vt.set(I,D,X,j),tt.scissor(st.copy(vt).multiplyScalar(oe()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(I){tt.setScissorTest(At=I)},this.setOpaqueSort=function(I){ut=I},this.setTransparentSort=function(I){Zt=I},this.getClearColor=function(I){return I.copy(w.getClearColor())},this.setClearColor=function(){w.setClearColor(...arguments)},this.getClearAlpha=function(){return w.getClearAlpha()},this.setClearAlpha=function(){w.setClearAlpha(...arguments)},this.clear=function(I=!0,D=!0,X=!0){let j=0;if(I){let V=!1;if(it!==null){let yt=it.texture.format;V=p.has(yt)}if(V){let yt=it.texture.type,bt=m.has(yt),It=w.getClearColor(),St=w.getClearAlpha(),_t=It.r,Gt=It.g,$t=It.b;bt?(T[0]=_t,T[1]=Gt,T[2]=$t,T[3]=St,P.clearBufferuiv(P.COLOR,0,T)):(R[0]=_t,R[1]=Gt,R[2]=$t,R[3]=St,P.clearBufferiv(P.COLOR,0,R))}else j|=P.COLOR_BUFFER_BIT}D&&(j|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),U=I},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),w.dispose(),ct.dispose(),Q.dispose(),Rt.dispose(),pt.dispose(),v.dispose(),et.dispose(),z.dispose(),dt.dispose(),Nt.dispose(),J.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",nn),nt.removeEventListener("sessionend",Yt),he.stop()};function wt(I){I.preventDefault(),sl("WebGLRenderer: Context Lost."),L=!0}function Wt(){sl("WebGLRenderer: Context Restored."),L=!1;let I=Bt.autoReset,D=ft.enabled,X=ft.autoUpdate,j=ft.needsUpdate,V=ft.type;kt(),Bt.autoReset=I,ft.enabled=D,ft.autoUpdate=X,ft.needsUpdate=j,ft.type=V}function Et(I){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function re(I){let D=I.target;D.removeEventListener("dispose",re),ue(D)}function ue(I){Qe(I),pt.remove(I)}function Qe(I){let D=pt.get(I).programs;D!==void 0&&(D.forEach(function(X){J.releaseProgram(X)}),I.isShaderMaterial&&J.releaseShaderCache(I))}this.renderBufferDirect=function(I,D,X,j,V,yt){D===null&&(D=Me);let bt=V.isMesh&&V.matrixWorld.determinantAffine()<0,It=Ru(I,D,X,j,V);tt.setMaterial(j,bt);let St=X.index,_t=1;if(j.wireframe===!0){if(St=z.getWireframeAttribute(X),St===void 0)return;_t=2}let Gt=X.drawRange,$t=X.attributes.position,Ct=Gt.start*_t,te=(Gt.start+Gt.count)*_t;yt!==null&&(Ct=Math.max(Ct,yt.start*_t),te=Math.min(te,(yt.start+yt.count)*_t)),St!==null?(Ct=Math.max(Ct,0),te=Math.min(te,St.count)):$t!=null&&(Ct=Math.max(Ct,0),te=Math.min(te,$t.count));let Ee=te-Ct;if(Ee<0||Ee===1/0)return;dt.setup(V,j,It,X,St);let pe,fe=q;if(St!==null&&(pe=x.get(St),fe=lt,fe.setIndex(pe)),V.isMesh)j.wireframe===!0?(tt.setLineWidth(j.wireframeLinewidth*oe()),fe.setMode(P.LINES)):fe.setMode(P.TRIANGLES);else if(V.isLine){let Oe=j.linewidth;Oe===void 0&&(Oe=1),tt.setLineWidth(Oe*oe()),V.isLineSegments?fe.setMode(P.LINES):V.isLineLoop?fe.setMode(P.LINE_LOOP):fe.setMode(P.LINE_STRIP)}else V.isPoints?fe.setMode(P.POINTS):V.isSprite&&fe.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Oe=V._multiDrawStarts,Lt=V._multiDrawCounts,He=V._multiDrawCount,ae=St?x.get(St).bytesPerElement:1,rn=pt.get(j).currentProgram.getUniforms();for(let ze=0;ze<He;ze++)rn.setValue(P,"_gl_DrawID",ze),fe.render(Oe[ze]/ae,Lt[ze])}else if(V.isInstancedMesh)fe.renderInstances(Ct,Ee,V.count);else if(X.isInstancedBufferGeometry){let Oe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Lt=Math.min(X.instanceCount,Oe);fe.renderInstances(Ct,Ee,Lt)}else fe.render(Ct,Ee)};function Ui(I,D,X,j){U!==null&&I.isNodeMaterial&&U.setObject(j,I),Ut===!0&&K.setState(I,X,!1),I.transparent===!0&&I.side===Xe&&I.forceSinglePass===!1?(I.side=_e,I.needsUpdate=!0,as(I,D,j),I.side=$i,I.needsUpdate=!0,as(I,D,j),I.side=Xe):as(I,D,j)}this.compile=function(I,D,X=null){X===null&&(X=I),U!==null&&U.renderStart(I,D,X),E=Q.get(X),E.init(D),S.push(E),X.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),I!==X&&I.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),Kt=this.localClippingEnabled,Ut=K.init(this.clippingPlanes,Kt),Ut===!0&&K.setGlobalState(this.clippingPlanes,D),U!==null&&ft.render(E.state.shadowsArray,X,D);let j=new Set;return I.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let yt=V.material;if(yt)if(Array.isArray(yt))for(let bt=0;bt<yt.length;bt++){let It=yt[bt];Ui(It,X,D,V),j.add(It)}else Ui(yt,X,D,V),j.add(yt)}),E=S.pop(),U!==null&&U.renderEnd(),j},this.compileAsync=function(I,D,X=null){let j=this.compile(I,D,X);return new Promise(V=>{function yt(){if(j.forEach(function(bt){let St=pt.get(bt).currentProgram;(St===void 0||St.isReady())&&j.delete(bt)}),j.size===0){V(I);return}setTimeout(yt,10)}ne.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let rs=null;function en(I){rs&&rs(I)}function nn(){he.stop()}function Yt(){he.start()}let he=new fu;he.setAnimationLoop(en),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(I){rs=I,nt.setAnimationLoop(I),I===null?he.stop():he.start()},nt.addEventListener("sessionstart",nn),nt.addEventListener("sessionend",Yt),this.render=function(I,D){if(D!==void 0&&D.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(I,D);let X=nt.enabled===!0&&nt.isPresenting===!0,j=O!==null&&(it===null||X)&&O.begin(C,it);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(D),D=nt.getCamera()),I.isScene===!0&&I.onBeforeRender(C,I,D,it),E=Q.get(I,S.length),E.init(D),E.state.textureUnits=Rt.getTextureUnits(),S.push(E),qt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?zt.setFromArrayCamera(D):Mt.setFromProjectionMatrix(qt,ii,D.reversedDepth),Kt=this.localClippingEnabled,Ut=K.init(this.clippingPlanes,Kt),b=ct.get(I,M.length),b.init(),M.push(b),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let bt=C.xr.getDepthSensingMesh();bt!==null&&Ae(bt,D,-1/0,C.sortObjects)}Ae(I,D,0,C.sortObjects),b.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&b.sort(ut,Zt),ie=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ie&&w.addToRenderList(b,I),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&K.beginShadows();let V=E.state.shadowsArray;if(ft.render(V,I,D),Ut===!0&&K.endShadows(),(j&&O.hasRenderPass())===!1){let bt=b.opaque,It=b.transmissive;if(E.setupLights(),D.isArrayCamera){let St=D.cameras;if(It.length>0)for(let _t=0,Gt=St.length;_t<Gt;_t++){let $t=St[_t];sn(bt,It,I,$t)}ie&&w.render(I);for(let _t=0,Gt=St.length;_t<Gt;_t++){let $t=St[_t];Ye(b,I,$t,$t.viewport)}}else It.length>0&&sn(bt,It,I,D),ie&&w.render(I),Ye(b,I,D)}it!==null&&k===0&&(Rt.updateMultisampleRenderTarget(it),Rt.updateRenderTargetMipmap(it)),j&&O.end(C),I.isScene===!0&&I.onAfterRender(C,I,D),dt.resetDefaultState(),B=-1,G=null,S.pop(),S.length>0?(E=S[S.length-1],Rt.setTextureUnits(E.state.textureUnits),Ut===!0&&K.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,U!==null&&U.renderEnd()};function Ae(I,D,X,j){if(I.visible===!1)return;if(I.layers.test(D.layers)){if(I.isGroup)X=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(D);else if(I.isLight)E.pushLight(I),I.castShadow&&E.pushShadow(I);else if(I.isSprite){let bt=D.isArrayCamera?zt:Mt;if(!I.frustumCulled||I.intersectsFrustum(bt)){j&&jt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(qt);let It=et.update(I),St=I.material;St.visible&&b.push(I,It,St,X,jt.z,null,D)}}else if(I.isMesh||I.isLine||I.isPoints){let bt=D.isArrayCamera?zt:Mt;if(!I.frustumCulled||I.intersectsFrustum(bt)){let It=et.update(I),St=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),jt.copy(I.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),jt.copy(It.boundingSphere.center)),jt.applyMatrix4(I.matrixWorld).applyMatrix4(qt)),Array.isArray(St)){let _t=It.groups;for(let Gt=0,$t=_t.length;Gt<$t;Gt++){let Ct=_t[Gt],te=St[Ct.materialIndex];te&&te.visible&&b.push(I,It,te,X,jt.z,Ct,D)}}else St.visible&&b.push(I,It,St,X,jt.z,null,D)}}}let yt=I.children;for(let bt=0,It=yt.length;bt<It;bt++)Ae(yt[bt],D,X,j)}function Ye(I,D,X,j){let{opaque:V,transmissive:yt,transparent:bt}=I;E.setupLightsView(X),Ut===!0&&K.setGlobalState(C.clippingPlanes,X),j&&tt.viewport(Z.copy(j)),V.length>0&&Bi(V,D,X),yt.length>0&&Bi(yt,D,X),bt.length>0&&Bi(bt,D,X),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function sn(I,D,X,j){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[j.id]===void 0){let Ct=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[j.id]=new Ce(1,1,{generateMipmaps:!0,type:Ct?pi:qe,minFilter:di,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let yt=E.state.transmissionRenderTarget[j.id],bt=j.viewport||Z;yt.setSize(bt.z*C.transmissionResolutionScale,bt.w*C.transmissionResolutionScale);let It=C.getRenderTarget(),St=C.getActiveCubeFace(),_t=C.getActiveMipmapLevel();C.setRenderTarget(yt),C.getClearColor(W),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),ie&&w.render(X);let Gt=C.toneMapping;C.toneMapping=Ei;let $t=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),E.setupLightsView(j),Ut===!0&&K.setGlobalState(C.clippingPlanes,j),Bi(I,X,j),Rt.updateMultisampleRenderTarget(yt),Rt.updateRenderTargetMipmap(yt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let te=0,Ee=D.length;te<Ee;te++){let pe=D[te],{object:fe,geometry:Oe,material:Lt,group:He}=pe;if(Lt.side===Xe&&fe.layers.test(j.layers)){let ae=Lt.side;Lt.side=_e,Lt.needsUpdate=!0,An(fe,X,j,Oe,Lt,He),Lt.side=ae,Lt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Rt.updateMultisampleRenderTarget(yt),Rt.updateRenderTargetMipmap(yt))}C.setRenderTarget(It,St,_t),C.setClearColor(W,ht),$t!==void 0&&(j.viewport=$t),C.toneMapping=Gt}function Bi(I,D,X){let j=D.isScene===!0?D.overrideMaterial:null;for(let V=0,yt=I.length;V<yt;V++){let bt=I[V],{object:It,geometry:St,group:_t}=bt,Gt=bt.material;Gt.allowOverride===!0&&j!==null&&(Gt=j),It.layers.test(X.layers)&&An(It,D,X,St,Gt,_t)}}function An(I,D,X,j,V,yt){U!==null&&V.isNodeMaterial&&U.setObject(I,V),I.onBeforeRender(C,D,X,j,V,yt),I.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),V.onBeforeRender(C,D,X,j,I,yt),V.transparent===!0&&V.side===Xe&&V.forceSinglePass===!1?(V.side=_e,V.needsUpdate=!0,C.renderBufferDirect(X,D,j,V,I,yt),V.side=$i,V.needsUpdate=!0,C.renderBufferDirect(X,D,j,V,I,yt),V.side=Xe):C.renderBufferDirect(X,D,j,V,I,yt),I.onAfterRender(C,D,X,j,V,yt)}function El(I){let D=0;for(let X of I)X.texture!==null&&D++;return D}function as(I,D,X){D.isScene!==!0&&(D=Me);let j=pt.get(I),V=E.state.lights,yt=E.state.shadowsArray,bt=V.state.version,It=J.getParameters(I,V.state,yt,D,X,E.state.lightProbeGridArray),St=J.getProgramCacheKey(It),_t=j.programs;j.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?D.environment:null,j.fog=D.fog;let Gt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;j.envMap=v.get(I.envMap||j.environment,Gt),j.envMapRotation=j.environment!==null&&I.envMap===null?D.environmentRotation:I.envMapRotation,_t===void 0&&(I.addEventListener("dispose",re),_t=new Map,j.programs=_t,j.programVariants=new Map);let $t=_t.get(St);if($t!==void 0){if(j.currentProgram===$t&&j.lightsStateVersion===bt)return Tl(I,It),$t}else It.uniforms=J.getUniforms(I),U!==null&&I.isNodeMaterial&&U.build(I,X,It),I.onBeforeCompile(It,C),$t=J.acquireProgram(It,St),_t.set(St,$t),j.uniforms=It.uniforms;let Ct=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ct.clippingPlanes=K.uniform),Tl(I,It),j.needsLights=Nu(I),j.lightsStateVersion=bt,j.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.lightProbe.value=V.state.probe,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),j.numLightProbeGrids=El(E.state.lightProbeGridArray),j.currentProgram=$t,j.uniformsList=null,$t}function Su(I,D,X,j,V){let yt=pt.get(I),bt=yt.currentProgram.id+","+j+","+V,It=yt.programVariants.get(bt);return It===void 0?(It=as(I,D,X),yt.programVariants.set(bt,It)):(yt.currentProgram=It,yt.uniformsList=null,yt.outputColorSpace=j,yt.toneMapping=V),It}function vl(I){if(I.uniformsList===null){let D=I.currentProgram.getUniforms();I.uniformsList=ts.seqWithValue(D.seq,I.uniforms)}return I.uniformsList}function Tl(I,D){let X=pt.get(I);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function Ru(I,D,X,j,V){D.isScene!==!0&&(D=Me),Rt.resetTextureUnits();let yt=D.fog,bt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?D.environment:null,It=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ee.workingColorSpace,St=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,_t=v.get(j.envMap||bt,St),Gt=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$t=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ct=!!X.morphAttributes.position,te=!!X.morphAttributes.normal,Ee=!!X.morphAttributes.color,pe=Ei;j.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(pe=C.toneMapping);let fe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Oe=fe!==void 0?fe.length:0,Lt=pt.get(j),He=E.state.lights;if(Ut===!0&&(Kt===!0||I!==G)){let ye=I===G&&j.id===B;K.setState(j,I,ye)}let ae=!1,rn=!1;j.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==He.state.version||V.isBatchedMesh&&Lt.batching===!1||!V.isBatchedMesh&&Lt.batching===!0||V.isBatchedMesh&&Lt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Lt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Lt.instancing===!1||!V.isInstancedMesh&&Lt.instancing===!0||V.isSkinnedMesh&&Lt.skinning===!1||!V.isSkinnedMesh&&Lt.skinning===!0||V.isInstancedMesh&&Lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Lt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Lt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Lt.instancingMorph===!1&&V.morphTexture!==null||Lt.envMap!==_t||j.fog===!0&&Lt.fog!==yt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==K.numPlanes||Lt.numIntersection!==K.numIntersection)||Lt.vertexAlphas!==Gt||Lt.vertexTangents!==$t||Lt.morphTargets!==Ct||Lt.morphNormals!==te||Lt.morphColors!==Ee||Lt.morphTargetsCount!==Oe||Lt.numLightProbeGrids!==El(E.state.lightProbeGridArray)?ae=!0:(Lt.outputColorSpace!==It||Lt.toneMapping!==pe)&&(rn=!0):(ae=!0,Lt.__version=j.version);let ze=Lt.currentProgram;(ae===!0||rn===!0)&&(ze=rn===!0?Su(j,D,V,It,pe):as(j,D,V),U&&j.isNodeMaterial&&U.onUpdateProgram(j,ze,Lt));let tr=!1,ji=!1,an=!1,se=ze.getUniforms(),De=Lt.uniforms;if(tt.useProgram(ze.program)&&(tr=!0,ji=!0,an=!0),j.id!==B&&(B=j.id,ji=!0),tr||G!==I){tt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),se.setValue(P,"projectionMatrix",I.projectionMatrix),se.setValue(P,"viewMatrix",I.matrixWorldInverse);let be=se.map.cameraPosition;be!==void 0&&be.setValue(P,Ie.setFromMatrixPosition(I.matrixWorld)),xt.logarithmicDepthBuffer&&se.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&se.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),G!==I&&(G=I,ji=!0,an=!0)}if(Lt.needsLights&&(He.state.sunShadowMap.length>0&&se.setValue(P,"sunShadowMap",He.state.sunShadowMap,Rt),He.state.directionalShadowMap.length>0&&se.setValue(P,"directionalShadowMap",He.state.directionalShadowMap,Rt),He.state.spotShadowMap.length>0&&se.setValue(P,"spotShadowMap",He.state.spotShadowMap,Rt),He.state.pointShadowMap.length>0&&se.setValue(P,"pointShadowMap",He.state.pointShadowMap,Rt)),V.isSkinnedMesh){se.setOptional(P,V,"bindMatrix"),se.setOptional(P,V,"bindMatrixInverse");let ye=V.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),se.setValue(P,"boneTexture",ye.boneTexture,Rt))}V.isBatchedMesh&&(se.setOptional(P,V,"batchingTexture"),se.setValue(P,"batchingTexture",V._matricesTexture,Rt),se.setOptional(P,V,"batchingIdTexture"),se.setValue(P,"batchingIdTexture",V._indirectTexture,Rt),se.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&se.setValue(P,"batchingColorTexture",V._colorsTexture,Rt));let ai=X.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&$.update(V,X,ze),(ji||Lt.receiveShadow!==V.receiveShadow)&&(Lt.receiveShadow=V.receiveShadow,se.setValue(P,"receiveShadow",V.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&D.environment!==null&&(De.envMapIntensity.value=D.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=sg()),ji){if(se.setValue(P,"toneMappingExposure",C.toneMappingExposure),Lt.needsLights&&bu(De,an),yt&&j.fog===!0&&rt.refreshFogUniforms(De,yt),rt.refreshMaterialUniforms(De,j,mt,Pt,E.state.transmissionRenderTarget[I.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let ye=A,be=0;for(let Si of E.state.lightProbeGridArray)Si.texture!==null&&(ye.textures[be]=Si.texture,ye.min[be]=Si.boundingBox.min,ye.max[be]=Si.boundingBox.max,ye.resolution[be]=Si.resolution,be++);for(let Si in ye)ye[Si].length=be;De.probesSH.value=ye.textures,De.probesMin.value=ye.min,De.probesMax.value=ye.max,De.probesResolution.value=ye.resolution}ts.upload(P,vl(Lt),De,Rt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ts.upload(P,vl(Lt),De,Rt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&se.setValue(P,"center",V.center),se.setValue(P,"modelViewMatrix",V.modelViewMatrix),se.setValue(P,"normalMatrix",V.normalMatrix),se.setValue(P,"modelMatrix",V.matrixWorld),j.uniformsGroups!==void 0){let ye=j.uniformsGroups;for(let be=0,Si=ye.length;be<Si;be++){let Rl=ye[be];Nt.update(Rl,ze),Nt.bind(Rl,ze)}}return ze}function bu(I,D){I.ambientLightColor.needsUpdate=D,I.lightProbe.needsUpdate=D,I.sunLights.needsUpdate=D,I.sunLightShadows.needsUpdate=D,I.directionalLights.needsUpdate=D,I.directionalLightShadows.needsUpdate=D,I.pointLights.needsUpdate=D,I.pointLightShadows.needsUpdate=D,I.spotLights.needsUpdate=D,I.spotLightShadows.needsUpdate=D,I.rectAreaLights.needsUpdate=D,I.hemisphereLights.needsUpdate=D}function Nu(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(I,D,X){let j=pt.get(I);j.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),pt.get(I.texture).__webglTexture=D,pt.get(I.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:X,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,D){let X=pt.get(I);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(I,D=0,X=0){it=I,Y=D,k=X;let j=null,V=!1,yt=!1;if(I){let It=pt.get(I);if(It.__useDefaultFramebuffer!==void 0){tt.bindFramebuffer(P.FRAMEBUFFER,It.__webglFramebuffer),Z.copy(I.viewport),st.copy(I.scissor),Dt=I.scissorTest,tt.viewport(Z),tt.scissor(st),tt.setScissorTest(Dt),B=-1;return}else if(It.__webglFramebuffer===void 0)Rt.setupRenderTarget(I);else if(It.__hasExternalTextures)Rt.rebindTextures(I,pt.get(I.texture).__webglTexture,pt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Gt=I.depthTexture;if(It.__boundDepthTexture!==Gt){if(Gt!==null&&pt.has(Gt)&&(I.width!==Gt.image.width||I.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(I)}}let St=I.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(yt=!0);let _t=pt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(_t[D])?j=_t[D][X]:j=_t[D],V=!0):I.samples>0&&Rt.useMultisampledRTT(I)===!1?j=pt.get(I).__webglMultisampledFramebuffer:Array.isArray(_t)?j=_t[X]:j=_t,Z.copy(I.viewport),st.copy(I.scissor),Dt=I.scissorTest}else Z.copy(ot).multiplyScalar(mt).floor(),st.copy(vt).multiplyScalar(mt).floor(),Dt=At;if(X!==0&&(j=F),tt.bindFramebuffer(P.FRAMEBUFFER,j)&&tt.drawBuffers(I,j),tt.viewport(Z),tt.scissor(st),tt.setScissorTest(Dt),V){let It=pt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,It.__webglTexture,X)}else if(yt){let It=D;for(let St=0;St<I.textures.length;St++){let _t=pt.get(I.textures[St]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+St,_t.__webglTexture,X,It)}}else if(I!==null&&X!==0){let It=pt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,It.__webglTexture,X)}B=-1};function Sl(I){let D=pt.get(I);return(D.__readFormat!==I.format||D.__readType!==I.type)&&(D.__readFormat=I.format,D.__readType=I.type,D.__formatReadable=xt.textureFormatReadable(I.format),D.__typeReadable=xt.textureTypeReadable(I.type)),D}this.readRenderTargetPixels=function(I,D,X,j,V,yt,bt,It=0){if(!(I&&I.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&bt!==void 0&&(St=St[bt],Array.isArray(St)&&(St=St[0])),St){tt.bindFramebuffer(P.FRAMEBUFFER,St);try{let _t=I.textures[It],Gt=_t.format,$t=_t.type;I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+It);let Ct=Sl(_t);if(Ct.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=I.width-j&&X>=0&&X<=I.height-V&&P.readPixels(D,X,j,V,at.convert(Gt),at.convert($t),yt)}finally{let _t=it!==null?pt.get(it).__webglFramebuffer:null;tt.bindFramebuffer(P.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(I,D,X,j,V,yt,bt,It=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&bt!==void 0&&(St=St[bt],Array.isArray(St)&&(St=St[0])),St)if(D>=0&&D<=I.width-j&&X>=0&&X<=I.height-V){tt.bindFramebuffer(P.FRAMEBUFFER,St);let _t=I.textures[It],Gt=_t.format,$t=_t.type;I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+It);let Ct=Sl(_t);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,te),P.bufferData(P.PIXEL_PACK_BUFFER,yt.byteLength,P.STREAM_READ),P.readPixels(D,X,j,V,at.convert(Gt),at.convert($t),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let Ee=it!==null?pt.get(it).__webglFramebuffer:null;tt.bindFramebuffer(P.FRAMEBUFFER,Ee);let pe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await jc(P,pe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,te),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,yt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(te),P.deleteSync(pe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,D=null,X=0){let j=Math.pow(2,-X),V=Math.floor(I.image.width*j),yt=Math.floor(I.image.height*j),bt=D!==null?D.x:0,It=D!==null?D.y:0;Rt.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,bt,It,V,yt),tt.unbindTexture()},this.copyTextureToTexture=function(I,D,X=null,j=null,V=0,yt=0){let bt,It,St,_t,Gt,$t,Ct,te,Ee,pe=I.isCompressedTexture?I.mipmaps[yt]:I.image;if(X!==null)bt=X.max.x-X.min.x,It=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,_t=X.min.x,Gt=X.min.y,$t=X.isBox3?X.min.z:0;else{let se=Math.pow(2,-V);bt=Math.floor(pe.width*se),It=Math.floor(pe.height*se),I.isDataArrayTexture?St=pe.depth:I.isData3DTexture?St=Math.floor(pe.depth*se):St=1,_t=0,Gt=0,$t=0}j!==null?(Ct=j.x,te=j.y,Ee=j.z):(Ct=0,te=0,Ee=0);let fe=at.convert(D.format),Oe=at.convert(D.type),Lt;D.isData3DTexture?(Rt.setTexture3D(D,0),Lt=P.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Rt.setTexture2DArray(D,0),Lt=P.TEXTURE_2D_ARRAY):(Rt.setTexture2D(D,0),Lt=P.TEXTURE_2D),tt.activeTexture(P.TEXTURE0),tt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),tt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),tt.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);let He=tt.getParameter(P.UNPACK_ROW_LENGTH),ae=tt.getParameter(P.UNPACK_IMAGE_HEIGHT),rn=tt.getParameter(P.UNPACK_SKIP_PIXELS),ze=tt.getParameter(P.UNPACK_SKIP_ROWS),tr=tt.getParameter(P.UNPACK_SKIP_IMAGES);tt.pixelStorei(P.UNPACK_ROW_LENGTH,pe.width),tt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pe.height),tt.pixelStorei(P.UNPACK_SKIP_PIXELS,_t),tt.pixelStorei(P.UNPACK_SKIP_ROWS,Gt),tt.pixelStorei(P.UNPACK_SKIP_IMAGES,$t);let ji=I.isDataArrayTexture||I.isData3DTexture,an=D.isDataArrayTexture||D.isData3DTexture;if(I.isDepthTexture){let se=pt.get(I),De=pt.get(D),ai=pt.get(se.__renderTarget),ye=pt.get(De.__renderTarget);tt.bindFramebuffer(P.READ_FRAMEBUFFER,ai.__webglFramebuffer),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let be=0;be<St;be++)ji&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(I).__webglTexture,V,$t+be),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(D).__webglTexture,yt,Ee+be)),P.blitFramebuffer(_t,Gt,_t+bt,Gt+It,Ct,te,Ct+bt,te+It,P.DEPTH_BUFFER_BIT,P.NEAREST);tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||I.isRenderTargetTexture||pt.has(I)){let se=pt.get(I),De=pt.get(D);tt.bindFramebuffer(P.READ_FRAMEBUFFER,N),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,H);for(let ai=0;ai<St;ai++)ji?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,se.__webglTexture,V,$t+ai):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,se.__webglTexture,V),an?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,De.__webglTexture,yt,Ee+ai):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,De.__webglTexture,yt),V!==0?P.blitFramebuffer(_t,Gt,_t+bt,Gt+It,Ct,te,Ct+bt,te+It,P.COLOR_BUFFER_BIT,P.NEAREST):an?P.copyTexSubImage3D(Lt,yt,Ct,te,Ee+ai,_t,Gt,bt,It):P.copyTexSubImage2D(Lt,yt,Ct,te,_t,Gt,bt,It);tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else an?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(Lt,yt,Ct,te,Ee,bt,It,St,fe,Oe,pe.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(Lt,yt,Ct,te,Ee,bt,It,St,fe,pe.data):P.texSubImage3D(Lt,yt,Ct,te,Ee,bt,It,St,fe,Oe,pe):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,yt,Ct,te,bt,It,fe,Oe,pe.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,yt,Ct,te,pe.width,pe.height,fe,pe.data):P.texSubImage2D(P.TEXTURE_2D,yt,Ct,te,bt,It,fe,Oe,pe);tt.pixelStorei(P.UNPACK_ROW_LENGTH,He),tt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ae),tt.pixelStorei(P.UNPACK_SKIP_PIXELS,rn),tt.pixelStorei(P.UNPACK_SKIP_ROWS,ze),tt.pixelStorei(P.UNPACK_SKIP_IMAGES,tr),yt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&P.generateMipmap(Lt),tt.unbindTexture()},this.initRenderTarget=function(I){pt.get(I).__webglFramebuffer===void 0&&Rt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Rt.setTextureCube(I,0):I.isData3DTexture?Rt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Rt.setTexture2DArray(I,0):Rt.setTexture2D(I,0),tt.unbindTexture()},this.resetState=function(){Y=0,k=0,it=null,tt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Ja=class extends Pi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Qi;t.deleteAttribute("uv");let e=new pn({side:_e}),i=new pn,s=new zs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new de(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ts(t,i,6),o=new Le;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new de(t,ns(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new de(t,ns(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new de(t,ns(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new de(t,ns(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new de(t,ns(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new de(t,ns(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ns(n){return new Ls({color:0,emissive:16777215,emissiveIntensity:n})}var ss={silkNormal:"/assets/li/silkNormal.jpg",silkRoughness:"/assets/li/silkRoughness.jpg",silkColor:"/assets/li/silkColor.jpg",paperColor:"/assets/li/paperColor.jpg",paperBump:"/assets/li/paperBump.jpg",logo:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NTIyLjQiIGhlaWdodD0iMTQwNy40IiB2aWV3Qm94PSItMTE4LjIgLTk1Mi4yIDQ1MjIuNCAxNDA3LjQiPjxwYXRoIGNsYXNzPSJjbHMtMSIgZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTM2NSAxMTVRMTM1MCAxMTMgMTMyNC4wIDEwNy41UTEyOTggMTAyIDEyNzEuMCA4Ni4wUTEyNDQgNzAgMTIyNS4wIDM3LjVRMTIwNiA1IDEyMDYgLTQ5UTEyMDYgLTExMSAxMjMxLjUgLTE4NS41UTEyNTcgLTI2MCAxMjk0LjAgLTM0MS4wUTEzMzEgLTQyMiAxMzY1IC01MDFRMTM5MiAtNTY0IDEzOTIgLTU5N1ExMzkyIC02MzAgMTM2NyAtNjMwUTEzMzkgLTYzMCAxMjgzLjUgLTU4NS41UTEyMjggLTU0MSAxMTU1IC00NTFRMTEzNiAtNDI3IDExMDYuMCAtMzg0LjVRMTA3NiAtMzQyIDEwNDIuMCAtMjkwLjVRMTAwOCAtMjM5IDk3NS41IC0xODYuNVE5NDMgLTEzNCA5MTguNSAtOTAuMFE4OTQgLTQ2IDg4MyAtMjBRODcwIDExIDg1My4wIDIyLjVRODM2IDM0IDgyMSAzNFE4MDggMzQgNzk5IDI3UTc4OSAyMCA3ODkgMTBRNzg5IDQgNzkyIDBRNzk4IC0xMiA4MjIuMCAtNTUuMFE4NDYgLTk4IDg3OC4wIC0xNjkuMFE5MTAgLTI0MCA5MzkgLTMzNFE5NDggLTM2MyA5NTcuNSAtNDAxLjBROTY3IC00MzkgOTc1LjAgLTQ3OS41UTk4MyAtNTIwIDk4OC41IC01NTUuNVE5OTQgLTU5MSA5OTQgLTYxM1E5OTQgLTY0OCA5ODIuMCAtNjY0LjVROTcwIC02ODEgOTUwIC02ODFROTI4IC02ODEgOTAwLjAgLTY2Mi4wUTg3MiAtNjQzIDg0MyAtNjA3UTc5MyAtNTQ0IDc1NS4wIC00OTAuNVE3MTcgLTQzNyA2ODUuNSAtMzg0LjBRNjU0IC0zMzEgNjIzLjUgLTI3MS4wUTU5MyAtMjExIDU1OS4wIC0xMzYuNVE1MjUgLTYyIDQ4MSAzNlE0NzQgNTIgNDU3LjUgNTkuMFE0NDEgNjYgNDI3IDY2UTQxMyA2NiA0MDQuMCA2MC4wUTM5NSA1NCAzOTggNDNRNDIwIDggNDQ3LjAgLTQ0LjVRNDc0IC05NyA1MDIuMCAtMTYxLjBRNTMwIC0yMjUgNTU2LjAgLTI5NC4wUTU4MiAtMzYzIDYwMi41IC00MjkuMFE2MjMgLTQ5NSA2MzUuMCAtNTUzLjBRNjQ3IC02MTEgNjQ3IC02NTJRNjQ3IC03MjkgNjE0LjUgLTc2Mi4wUTU4MiAtNzk1IDUzMSAtNzk1UTQ4NiAtNzk1IDQzMi4wIC03NzMuMFEzNzggLTc1MSAzMjMuNSAtNzEzLjBRMjY5IC02NzUgMjIxIC02MjdRMTUyIC01NTggMTEyLjUgLTQ3Ny4wUTczIC0zOTYgNzMgLTMxM1E3MyAtMjU3IDk0LjAgLTIxOC4wUTExNSAtMTc5IDE0OS41IC0xNTkuMFExODQgLTEzOSAyMjYgLTEzOVEyNjkgLTEzOSAzMDYuNSAtMTYwLjVRMzQ0IC0xODIgMzcyLjUgLTIxNi41UTQwMSAtMjUxIDQxNy4wIC0yODkuNVE0MzMgLTMyOCA0MzMgLTM2MlE0MzMgLTM5MSA0MTcuMCAtNDEwLjBRNDAxIC00MjkgMzY2IC00MjlRMzYyIC00MjkgMzU3LjUgLTQyOC41UTM1MyAtNDI4IDM0OCAtNDI4SDM0NVEzMzggLTQyOCAzMzIuMCAtNDMwLjVRMzI2IC00MzMgMzI2IC00MzdRMzI2IC00NDEgMzM2LjUgLTQ0Ni4wUTM0NyAtNDUxIDM3NSAtNDUxUTQyMCAtNDUxIDQ0Mi41IC00MjQuNVE0NjUgLTM5OCA0NjUgLTM1N1E0NjUgLTMxNyA0NDQuNSAtMjc1LjBRNDI0IC0yMzMgMzg5LjAgLTE5Ny4wUTM1NCAtMTYxIDMxMC41IC0xMzkuMFEyNjcgLTExNyAyMjEgLTExN1ExNjcgLTExNyAxMjAuNSAtMTQyLjBRNzQgLTE2NyA0Ni4wIC0yMTQuNVExOCAtMjYyIDE4IC0zMjhRMTggLTM5MSA0NC4wIC00NTIuNVE3MCAtNTE0IDExMS41IC01NjguNVExNTMgLTYyMyAyMDAgLTY2NVEyNTIgLTcxMiAzMTAuMCAtNzQ1LjVRMzY4IC03NzkgNDI1LjUgLTc5Ny41UTQ4MyAtODE2IDUzMyAtODE2UTYwNyAtODE2IDY1NS41IC03NzIuMFE3MDQgLTcyOCA3MDQgLTYzMFE3MDQgLTU5MCA2OTMuMCAtNTM4LjVRNjgyIC00ODcgNjY3LjAgLTQzNS41UTY1MiAtMzg0IDYzOCAtMzQ0SDY0MFE2NzYgLTQwOSA3MDQuNSAtNDU1LjVRNzMzIC01MDIgNzYyLjAgLTU0Mi4wUTc5MSAtNTgyIDgyNyAtNjI2UTg1OCAtNjYzIDg5OC4wIC02ODUuMFE5MzggLTcwNyA5NzUgLTcwN1ExMDA4IC03MDcgMTAzMS4wIC02ODUuMFExMDU0IC02NjMgMTA1NCAtNjEwUTEwNTQgLTYwNCAxMDU0LjAgLTYwMC4wUTEwNTQgLTU5NiAxMDUzIC01ODhRMTA0NCAtNDkyIDEwMTUuMCAtMzk5LjVROTg2IC0zMDcgOTU1IC0yMTNROTg2IC0yNjEgMTAzOS4wIC0zMzUuMFExMDkyIC00MDkgMTE1NSAtNDg4UTEyMzIgLTU4NCAxMjk4LjAgLTYzMi4wUTEzNjQgLTY4MCAxNDA3IC02ODBRMTQ2MSAtNjgwIDE0NjEgLTYxNFExNDYxIC01ODkgMTQ1MS41IC01NTQuMFExNDQyIC01MTkgMTQyMiAtNDgwUTE0MDAgLTQzNiAxMzczLjUgLTM3OC41UTEzNDcgLTMyMSAxMzIzLjAgLTI1OC4wUTEyOTkgLTE5NSAxMjgzLjUgLTEzNC41UTEyNjggLTc0IDEyNjggLTIzUTEyNjggMzIgMTI5My41IDY1LjVRMTMxOSA5OSAxMzgyIDk5SDEzODhRMTQwMyA5OSAxNDAzIDEwNVExNDAzIDEwOSAxMzkzLjAgMTEzLjBRMTM4MyAxMTcgMTM2NSAxMTVaTTEyOTkgOFExMzM1IC02NSAxMzY4LjAgLTEzNi41UTE0MDEgLTIwOCAxNDM2IC0yNzNRMTQ1NiAtMzA5IDE0NzAuMCAtMzIzLjVRMTQ4NCAtMzM4IDE1MDcgLTMzOFExNTE1IC0zMzggMTUyNC4wIC0zMzUuNVExNTMzIC0zMzMgMTU0MiAtMzMzUTE1NDggLTMzMyAxNTUxIC0zMzRRMTUzNyAtMzI2IDE1MTQuNSAtMjk0LjVRMTQ5MiAtMjYzIDE0NjkuMCAtMjIyLjBRMTQ0NiAtMTgxIDE0MjggLTE0NVExNDQ3IC0xNjggMTQ2OC4wIC0xOTEuMFExNDg5IC0yMTQgMTUxNCAtMjM1UTE1MzggLTI1NiAxNTcxLjUgLTI3OC41UTE2MDUgLTMwMSAxNjM3LjAgLTMxNi4wUTE2NjkgLTMzMSAxNjg4IC0zMzFRMTY5NSAtMzMxIDE2OTggLTMzMFExNjk4IC0zMzAgMTY4Ny4wIC0zMTAuNVExNjc2IC0yOTEgMTY1OS41IC0yNTkuNVExNjQzIC0yMjggMTYyNi4wIC0xOTIuNVExNjA5IC0xNTcgMTU5NS41IC0xMjQuNVExNTgyIC05MiAxNTc4IC03MFExNTc1IC01NyAxNTc1IC00NlExNTc1IC0zMCAxNTgxLjAgLTI1LjBRMTU4NyAtMjAgMTU5NCAtMjBRMTYxMyAtMjAgMTYzMy4wIC0zNy4wUTE2NTMgLTU0IDE2NzEuNSAtODAuNVExNjkwIC0xMDcgMTcwNi4wIC0xMzcuMFExNzIyIC0xNjcgMTczMyAtMTkzUTE3NDUgLTE5MyAxNzQ1IC0xODRRMTczNCAtMTU3IDE3MTcuNSAtMTI0LjVRMTcwMSAtOTIgMTY4MC41IC02My4wUTE2NjAgLTM0IDE2MzUuMCAtMTUuMFExNjEwIDQgMTU4MSA0UTE1NjEgNCAxNTM5LjUgLTEwLjBRMTUxOCAtMjQgMTUxOCAtNjJRMTUxOCAtNzMgMTUyMC4wIC04NS41UTE1MjIgLTk4IDE1MjcgLTExM1ExNTM1IC0xMzMgMTU0Ni4wIC0xNTYuMFExNTU3IC0xNzkgMTU4MiAtMjE5UTE1ODkgLTIzMCAxNTkwLjUgLTIzNi4wUTE1OTIgLTI0MiAxNTkyIC0yNDZRMTU5MiAtMjU4IDE1ODEgLTI1OFExNTcyIC0yNTggMTU1NC41IC0yNDguMFExNTM3IC0yMzggMTUxMSAtMjEzUTE0ODYgLTE4OSAxNDUxLjUgLTE0NS4wUTE0MTcgLTEwMSAxMzcyIC0xNVExMzY1IC0yIDEzNTYuNSAtMS4wUTEzNDggMCAxMzMzIDFRMTMyMyAyIDEzMTQuMCAyLjVRMTMwNSAzIDEyOTkgOFpNMTM3MiAzMTlRMTMyMCAzMTkgMTI5OC41IDI5OC41UTEyNzcgMjc4IDEyNzcgMjUwUTEyNzcgMjIzIDEyOTIgMTk2UTEzMDYgMTY3IDEzMzEuMCAxNDYuNVExMzU2IDEyNiAxMzg2IDExMlExNDM3IDg4IDE1MDMuNSA3My4wUTE1NzAgNTggMTYzMSA0MFExNjM5IDI2IDE2NDcuNSAxMS4wUTE2NTYgLTQgMTY2MyAtMThRMTY4MyAtNTggMTcwMC4wIC05Ny41UTE3MTcgLTEzNyAxNzQyIC0xODNRMTczMyAtMTgzIDE3MzMgLTE5M0wxNzc3IC0yOTRRMTc3OCAtMjk2IDE3NzkuMCAtMjk5LjVRMTc4MCAtMzAzIDE3ODAgLTMwN1ExNzgwIC0zMTggMTc3NS4wIC0zMjUuNVExNzcwIC0zMzMgMTc2OCAtMzM2TDE4MjMgLTMzOEgxODI4UTE4NTAgLTMzOCAxODUwIC0zMjRRMTg1MCAtMzE3IDE4NDQgLTMwMkwxNzY0IC0xMTRRMTc1MCAtODEgMTczNC4wIC00OC4wUTE3MTggLTE1IDE3MDEgMTlRMTc3MSAtOCAxODEyLjUgLTQ3LjVRMTg1NCAtODcgMTg3Ni41IC0xMjYuNVExODk5IC0xNjYgMTkxMSAtMTkzUTE5MjMgLTE5MyAxOTIzIC0xODRRMTkxMyAtMTYyIDE4OTcuMCAtMTMxLjVRMTg4MSAtMTAxIDE4NTUuMCAtNjcuNVExODI5IC0zNCAxNzg4LjAgLTMuMFExNzQ3IDI4IDE2ODUgNTFRMTY2MSA5NCAxNjMwLjAgMTQwLjVRMTU5OSAxODcgMTU2MC4wIDIyNy41UTE1MjEgMjY4IDE0NzQuNSAyOTMuNVExNDI4IDMxOSAxMzcyIDMxOVpNMTM0OCAyOTlRMTM4MSAyOTkgMTQxNi41IDI3OS4wUTE0NTIgMjU5IDE0ODUuMCAyMjguNVExNTE4IDE5OCAxNTQ1LjUgMTY2LjBRMTU3MyAxMzQgMTU5MCAxMTBRMTU5NiAxMDIgMTYwMS4wIDkyLjBRMTYwNiA4MiAxNjExIDcyUTE1NjMgODUgMTUwNS4wIDEwMC41UTE0NDcgMTE2IDE0MDMgMTM1UTEzNTUgMTU1IDEzMjguMCAxOTEuNVExMzAxIDIyOCAxMzAxIDI1N1ExMzAxIDI3NiAxMzEyLjUgMjg3LjVRMTMyNCAyOTkgMTM0OCAyOTlaTTE4NTIgLTQwMFExODM5IC00MDAgMTgyOS41IC00MTAuMFExODIwIC00MjAgMTgyMCAtNDM0UTE4MjAgLTQ1MSAxODM0LjAgLTQ2NC41UTE4NDggLTQ3OCAxODY1IC00NzhRMTg3OSAtNDc4IDE4ODkuMCAtNDY5LjBRMTg5OSAtNDYwIDE4OTkgLTQ0NlExODk5IC00MjggMTg4NS4wIC00MTQuMFExODcxIC00MDAgMTg1MiAtNDAwWk0yMTI4IDNRMjEwNSAzIDIwODcuNSAtMTAuMFEyMDcwIC0yMyAyMDcwIC02M1EyMDcwIC04MCAyMDcyLjUgLTk1LjBRMjA3NSAtMTEwIDIwNzkgLTEyN1EyMDcwIC0xMTIgMjA1NC4wIC05MC4wUTIwMzggLTY4IDIwMTguNSAtNDcuMFExOTk5IC0yNiAxOTc4LjUgLTEyLjBRMTk1OCAyIDE5NDAgMlExOTE0IDIgMTg5OC4wIC0yMS41UTE4ODIgLTQ1IDE4ODIgLTgzUTE4ODIgLTEyNCAxOTAxLjAgLTE3MS4wUTE5MjAgLTIxOCAxOTUzLjAgLTI2MS4wUTE5ODYgLTMwNCAyMDI5LjAgLTMzMS4wUTIwNzIgLTM1OCAyMTE5IC0zNThRMjE0MiAtMzU4IDIxNjMuMCAtMzUwLjVRMjE4NCAtMzQzIDIyMDAgLTMyNlEyMjA3IC0zMTkgMjIwNyAtMzEwUTIyMDcgLTMwNCAyMjAyLjAgLTMwMC4wUTIxOTcgLTI5NiAyMTg5IC0yOThRMjE3OCAtMzMzIDIxNDIgLTMzM1EyMTI1IC0zMzMgMjEwMyAtMzIyUTIwNzYgLTMwOCAyMDQ1LjUgLTI3Ny41UTIwMTUgLTI0NyAxOTg4LjUgLTIwOC41UTE5NjIgLTE3MCAxOTQ1LjAgLTEzMS4wUTE5MjggLTkyIDE5MjggLTYwUTE5MjggLTI3IDE5NTMgLTI3UTE5NzUgLTI3IDE5OTguNSAtNDguMFEyMDIyIC02OSAyMDQzLjUgLTEwMC41UTIwNjUgLTEzMiAyMDgzLjAgLTE2My4wUTIxMDEgLTE5NCAyMTExIC0yMTNRMjEyNiAtMjQwIDIxMzkuMCAtMjU4LjBRMjE1MiAtMjc2IDIxNzYgLTI3NlEyMTg3IC0yNzYgMjE5OC4wIC0yNzMuMFEyMjA5IC0yNzAgMjIyMSAtMjcyUTIxOTEgLTI0MiAyMTY4LjUgLTIwMS4wUTIxNDYgLTE2MCAyMTM0LjAgLTEyMC41UTIxMjIgLTgxIDIxMjIgLTU0UTIxMjIgLTI0IDIxNDIgLTI0UTIxNTggLTI0IDIxNzYuNSAtNDIuMFEyMTk1IC02MCAyMjEyLjUgLTg3LjVRMjIzMCAtMTE1IDIyNDUuMCAtMTQzLjVRMjI2MCAtMTcyIDIyNjkgLTE5M1EyMjc0IC0xOTMgMjI3Ny41IC0xOTIuMFEyMjgxIC0xOTEgMjI4MSAtMTg0UTIyODAgLTE4MCAyMjc3LjUgLTE3NS41UTIyNzUgLTE3MSAyMjcwIC0xNjBRMjI2MiAtMTQ0IDIyNDguMCAtMTE3LjBRMjIzNCAtOTAgMjIxNS4wIC02Mi41UTIxOTYgLTM1IDIxNzQuMCAtMTYuMFEyMTUyIDMgMjEyOCAzWk0yMjk4IDBRMjI4NyAwIDIyNzEuNSAtNS4wUTIyNTYgLTEwIDIyNDQuNSAtMjMuNVEyMjMzIC0zNyAyMjMzIC02NFEyMjMzIC05MCAyMjUwLjAgLTEyNC4wUTIyNjcgLTE1OCAyMjgwIC0xODRRMjI2OSAtMTg0IDIyNjkgLTE5M1EyMjcwIC0xOTYgMjI3OC4wIC0yMTIuMFEyMjg2IC0yMjggMjI5Ny4wIC0yNTAuMFEyMzA4IC0yNzIgMjMxOC41IC0yOTIuNVEyMzI5IC0zMTMgMjMzNSAtMzI0UTIzNDcgLTM0NiAyMzczIC0zNDZIMjQzNVEyNDE4IC0zMzMgMjQwNC41IC0zMTcuNVEyMzkxIC0zMDIgMjM3MSAtMjYxUTIzNzEgLTI2MSAyMzY0LjAgLTI0Ny4wUTIzNTcgLTIzMyAyMzQ2LjUgLTIxMS41UTIzMzYgLTE5MCAyMzI1LjUgLTE2OC4wUTIzMTUgLTE0NiAyMzA4IC0xMzFRMjI5NSAtMTAzIDIyOTEuMCAtODYuNVEyMjg3IC03MCAyMjg3IC01NlEyMjg3IC0yMyAyMzA5IC0yM1EyMzMzIC0yMyAyMzY3IC02MlEyMzk1IC05NSAyNDIyLjAgLTE0MS4wUTI0NDkgLTE4NyAyNDczLjUgLTIzNi4wUTI0OTggLTI4NSAyNTE3IC0zMjRRMjUyOCAtMzQ2IDI1NTYgLTM0NkgyNjExUTI1ODkgLTMyOCAyNTY2LjUgLTI5Mi4wUTI1NDQgLTI1NiAyNTE3IC0yMDBRMjUxMCAtMTg1IDI0OTkuMCAtMTYyLjBRMjQ4OCAtMTM5IDI0NzkuNSAtMTEzLjBRMjQ3MSAtODcgMjQ3MSAtNjFRMjQ3MSAtMjYgMjQ5NiAtMjZRMjUzMCAtMjYgMjU2Mi4wIC03My4wUTI1OTQgLTEyMCAyNjI1IC0xOTNRMjYzMyAtMTkzIDI2MzQuNSAtMTkyLjBRMjYzNiAtMTkxIDI2MzcgLTE4NFEyNjI2IC0xNTcgMjYxMC41IC0xMjUuNVEyNTk1IC05NCAyNTc1LjUgLTY1LjBRMjU1NiAtMzYgMjUzMi41IC0xOC4wUTI1MDkgMCAyNDgxIDBRMjQ1NiAwIDI0NDAuMCAtMTguNVEyNDI0IC0zNyAyNDI0IC03MVEyNDI0IC05OCAyNDM0IC0xMjlRMjQxNyAtOTkgMjM5NS4wIC02OS4wUTIzNzMgLTM5IDIzNDguMCAtMTkuNVEyMzIzIDAgMjI5OCAwWk0yNDY4IDI3M1EyNDU2IDI3MyAyNDQzLjUgMjY5LjVRMjQzMSAyNjYgMjQxOCAyNjhRMjQyNCAyNjIgMjQ0MS4wIDIzMy41UTI0NTggMjA1IDI0ODEuMCAxNjIuNVEyNTA0IDEyMCAyNTI4LjUgNzAuNVEyNTUzIDIxIDI1NzYuMCAtMjcuNVEyNTk5IC03NiAyNjE1LjUgLTExNy41UTI2MzIgLTE1OSAyNjM3IC0xODRRMjYzMiAtMTg0IDI2MjguMCAtMTg2LjBRMjYyNCAtMTg4IDI2MjUgLTE5M1EyNjI1IC0xOTMgMjYzMS4wIC0yMTEuMFEyNjM3IC0yMjkgMjY0My4wIC0yNTQuNVEyNjQ5IC0yODAgMjY0OSAtMzAxUTI2NDkgLTMxNSAyNjQ2LjAgLTMyNS4wUTI2NDMgLTMzNSAyNjM1IC0zMzZMMjY4NSAtMzQ0UTI2OTEgLTM0NSAyNjk2LjAgLTM0NS41UTI3MDEgLTM0NiAyNzA1IC0zNDZRMjcxNCAtMzQ2IDI3MTcuNSAtMzM5LjVRMjcyMSAtMzMzIDI3MjEgLTMxM1EyNzIxIC0yODggMjcxMi41IC0yNDkuNVEyNzA0IC0yMTEgMjY5MyAtMTgyUTI3MDQgLTIwMCAyNzIxLjUgLTIyOC4wUTI3MzkgLTI1NiAyNzYyLjAgLTI4NS4wUTI3ODUgLTMxNCAyODEwLjAgLTMzMy41UTI4MzUgLTM1MyAyODU5IC0zNTNRMjg2NCAtMzUzIDI4NzIgLTM1MVEyOTAwIC0zNDQgMjkxMS41IC0zMjMuNVEyOTIzIC0zMDMgMjkyMyAtMjc1UTI5MjMgLTI0NSAyOTExLjUgLTIwOS4wUTI5MDAgLTE3MyAyODgxLjAgLTEzOC41UTI4NjIgLTEwNCAyODM5IC03NlEyODExIC00MSAyNzcyLjAgLTIwLjBRMjczMyAxIDI2OTIgMVEyNjU1IDEgMjYyMyAtMThMMjUyOCAyMjFRMjUxNCAyNTEgMjUwMS4wIDI2Mi4wUTI0ODggMjczIDI0NjggMjczWk0yNjYwIC0yMFEyNjg4IC0yMCAyNzIzLjAgLTQ2LjBRMjc1OCAtNzIgMjc5MC41IC0xMTIuNVEyODIzIC0xNTMgMjg0NSAtMTk0UTI4NjAgLTIyMiAyODY3LjAgLTI0NS41UTI4NzQgLTI2OSAyODc0IC0yODZRMjg3NCAtMzI1IDI4NDYgLTMyNVEyODMzIC0zMjUgMjgxMi41IC0zMTEuMFEyNzkyIC0yOTcgMjc2NSAtMjYwUTI3MzYgLTIyMCAyNzAxLjUgLTE1OS41UTI2NjcgLTk5IDI2MzEgLTMyUTI2NDMgLTIwIDI2NjAgLTIwWk0yOTYyIC0xOTZRMjk3MCAtMjEzIDI5ODMuMCAtMjUwLjVRMjk5NiAtMjg4IDMwMTAuMCAtMzM0LjBRMzAyNCAtMzgwIDMwMzEgLTQyMVEzMDM0IC00MzcgMzA0Mi4wIC00NDQuNVEzMDUwIC00NTIgMzA1OSAtNDUyUTMwNzIgLTQ1MiAzMDgzLjAgLTQzOS41UTMwOTQgLTQyNyAzMDk0IC00MDRRMzA5NCAtMzc2IDMwNzcuNSAtMzU2LjBRMzA2MSAtMzM2IDMwMzcgLTMxOFEzMDQ3IC0zMTcgMzA1OC4wIC0zMTYuNVEzMDY5IC0zMTYgMzA4MiAtMzE2UTMxMjkgLTMxNiAzMTc1IC0zMjJRMzE3NyAtMzE2IDMxNzcgLTMxM1EzMTc3IC0zMDAgMzE2OS41IC0yODAuMFEzMTYyIC0yNjAgMzE1NCAtMjQ0UTMxNTAgLTIzNSAzMTM4LjAgLTIxMS41UTMxMjYgLTE4OCAzMTEyLjAgLTE1OC41UTMwOTggLTEyOSAzMDg4LjUgLTEwMC41UTMwNzkgLTcyIDMwNzkgLTUyUTMwNzkgLTI2IDMwOTkgLTI2UTMxMTggLTI2IDMxNTIuMCAtNzAuNVEzMTg2IC0xMTUgMzIyMCAtMTkzUTMyMzIgLTE5MyAzMjMyIC0xODRRMzIyMSAtMTU3IDMyMDQuNSAtMTI1LjBRMzE4OCAtOTMgMzE2OC4wIC02NC41UTMxNDggLTM2IDMxMjUuMCAtMTcuNVEzMTAyIDEgMzA3NyAxUTMwNTggMSAzMDM5LjAgLTE0LjVRMzAyMCAtMzAgMzAyMCAtNjVRMzAyMCAtOTYgMzAzMi4wIC0xMjUuNVEzMDQ0IC0xNTUgMzA1OS4wIC0xODEuMFEzMDc0IC0yMDcgMzA4Ni4wIC0yMjcuMFEzMDk4IC0yNDcgMzA5OCAtMjU5UTMwOTggLTI3NyAzMDc1LjUgLTI4NS4wUTMwNTMgLTI5MyAzMDE3IC0yOTRRMjk5OSAtMjQ4IDI5OTAuMCAtMjI2LjBRMjk4MSAtMjA0IDI5NzMgLTE4NFEyOTU3IC0xODQgMjk2MiAtMTk2Wk0zMjIxIC0xOTZRMzIyOSAtMjEzIDMyNDIuMCAtMjUwLjVRMzI1NSAtMjg4IDMyNjkuMCAtMzM0LjBRMzI4MyAtMzgwIDMyOTAgLTQyMVEzMjkzIC00MzcgMzMwMS4wIC00NDQuNVEzMzA5IC00NTIgMzMxOCAtNDUyUTMzMzEgLTQ1MiAzMzQyLjAgLTQzOS41UTMzNTMgLTQyNyAzMzUzIC00MDRRMzM1MyAtMzc2IDMzMzYuNSAtMzU2LjBRMzMyMCAtMzM2IDMyOTYgLTMxOFEzMzA2IC0zMTcgMzMxNy4wIC0zMTYuNVEzMzI4IC0zMTYgMzM0MSAtMzE2UTMzODggLTMxNiAzNDM0IC0zMjJRMzQzNiAtMzE2IDM0MzYgLTMxM1EzNDM2IC0zMDAgMzQyOC41IC0yODAuMFEzNDIxIC0yNjAgMzQxMyAtMjQ0UTM0MDkgLTIzNSAzMzk3LjAgLTIxMS41UTMzODUgLTE4OCAzMzcxLjAgLTE1OC41UTMzNTcgLTEyOSAzMzQ3LjUgLTEwMC41UTMzMzggLTcyIDMzMzggLTUyUTMzMzggLTI2IDMzNTggLTI2UTMzNzcgLTI2IDM0MTEuMCAtNzAuNVEzNDQ1IC0xMTUgMzQ3OSAtMTkzUTM0OTEgLTE5MyAzNDkxIC0xODRRMzQ4MCAtMTU3IDM0NjMuNSAtMTI1LjBRMzQ0NyAtOTMgMzQyNy4wIC02NC41UTM0MDcgLTM2IDMzODQuMCAtMTcuNVEzMzYxIDEgMzMzNiAxUTMzMTcgMSAzMjk4LjAgLTE0LjVRMzI3OSAtMzAgMzI3OSAtNjVRMzI3OSAtOTYgMzI5MS4wIC0xMjUuNVEzMzAzIC0xNTUgMzMxOC4wIC0xODEuMFEzMzMzIC0yMDcgMzM0NS4wIC0yMjcuMFEzMzU3IC0yNDcgMzM1NyAtMjU5UTMzNTcgLTI3NyAzMzM0LjUgLTI4NS4wUTMzMTIgLTI5MyAzMjc2IC0yOTRRMzI1OCAtMjQ4IDMyNDkuMCAtMjI2LjBRMzI0MCAtMjA0IDMyMzIgLTE4NFEzMjE2IC0xODQgMzIyMSAtMTk2Wk0zNDgwIC0xOTZRMzQ4OCAtMjEzIDM1MDEuMCAtMjUwLjVRMzUxNCAtMjg4IDM1MjguMCAtMzM0LjBRMzU0MiAtMzgwIDM1NDkgLTQyMVEzNTUyIC00MzcgMzU2MC4wIC00NDQuNVEzNTY4IC00NTIgMzU3NyAtNDUyUTM1OTAgLTQ1MiAzNjAxLjAgLTQzOS41UTM2MTIgLTQyNyAzNjEyIC00MDRRMzYxMiAtMzc2IDM1OTUuNSAtMzU2LjBRMzU3OSAtMzM2IDM1NTUgLTMxOFEzNTY1IC0zMTcgMzU3Ni4wIC0zMTYuNVEzNTg3IC0zMTYgMzYwMCAtMzE2UTM2NDcgLTMxNiAzNjkzIC0zMjJRMzY5NSAtMzE2IDM2OTUgLTMxM1EzNjk1IC0zMDAgMzY4Ny41IC0yODAuMFEzNjgwIC0yNjAgMzY3MiAtMjQ0UTM2NjggLTIzNSAzNjU2LjAgLTIxMS41UTM2NDQgLTE4OCAzNjMwLjAgLTE1OC41UTM2MTYgLTEyOSAzNjA2LjUgLTEwMC41UTM1OTcgLTcyIDM1OTcgLTUyUTM1OTcgLTI2IDM2MTcgLTI2UTM2MzYgLTI2IDM2NzAuMCAtNzAuNVEzNzA0IC0xMTUgMzczOCAtMTkzUTM3NTAgLTE5MyAzNzUwIC0xODRRMzczOSAtMTU3IDM3MjIuNSAtMTI1LjBRMzcwNiAtOTMgMzY4Ni4wIC02NC41UTM2NjYgLTM2IDM2NDMuMCAtMTcuNVEzNjIwIDEgMzU5NSAxUTM1NzYgMSAzNTU3LjAgLTE0LjVRMzUzOCAtMzAgMzUzOCAtNjVRMzUzOCAtOTYgMzU1MC4wIC0xMjUuNVEzNTYyIC0xNTUgMzU3Ny4wIC0xODEuMFEzNTkyIC0yMDcgMzYwNC4wIC0yMjcuMFEzNjE2IC0yNDcgMzYxNiAtMjU5UTM2MTYgLTI3NyAzNTkzLjUgLTI4NS4wUTM1NzEgLTI5MyAzNTM1IC0yOTRRMzUxNyAtMjQ4IDM1MDguMCAtMjI2LjBRMzQ5OSAtMjA0IDM0OTEgLTE4NFEzNDc1IC0xODQgMzQ4MCAtMTk2Wk0zNzM5IC0xOTZRMzc0NyAtMjEzIDM3NjAuMCAtMjUwLjVRMzc3MyAtMjg4IDM3ODcuMCAtMzM0LjBRMzgwMSAtMzgwIDM4MDggLTQyMVEzODExIC00MzcgMzgxOS4wIC00NDQuNVEzODI3IC00NTIgMzgzNiAtNDUyUTM4NDkgLTQ1MiAzODYwLjAgLTQzOS41UTM4NzEgLTQyNyAzODcxIC00MDRRMzg3MSAtMzc2IDM4NTQuNSAtMzU2LjBRMzgzOCAtMzM2IDM4MTQgLTMxOFEzODI0IC0zMTcgMzgzNS4wIC0zMTYuNVEzODQ2IC0zMTYgMzg1OSAtMzE2UTM5MDYgLTMxNiAzOTUyIC0zMjJRMzk1NCAtMzE2IDM5NTQgLTMxM1EzOTU0IC0zMDAgMzk0Ni41IC0yODAuMFEzOTM5IC0yNjAgMzkzMSAtMjQ0UTM5MjcgLTIzNSAzOTE1LjAgLTIxMS41UTM5MDMgLTE4OCAzODg5LjAgLTE1OC41UTM4NzUgLTEyOSAzODY1LjUgLTEwMC41UTM4NTYgLTcyIDM4NTYgLTUyUTM4NTYgLTI2IDM4NzYgLTI2UTM4OTUgLTI2IDM5MjkuMCAtNzAuNVEzOTYzIC0xMTUgMzk5NyAtMTkzUTQwMDkgLTE5MyA0MDA5IC0xODRRMzk5OCAtMTU3IDM5ODEuNSAtMTI1LjBRMzk2NSAtOTMgMzk0NS4wIC02NC41UTM5MjUgLTM2IDM5MDIuMCAtMTcuNVEzODc5IDEgMzg1NCAxUTM4MzUgMSAzODE2LjAgLTE0LjVRMzc5NyAtMzAgMzc5NyAtNjVRMzc5NyAtOTYgMzgwOS4wIC0xMjUuNVEzODIxIC0xNTUgMzgzNi4wIC0xODEuMFEzODUxIC0yMDcgMzg2My4wIC0yMjcuMFEzODc1IC0yNDcgMzg3NSAtMjU5UTM4NzUgLTI3NyAzODUyLjUgLTI4NS4wUTM4MzAgLTI5MyAzNzk0IC0yOTRRMzc3NiAtMjQ4IDM3NjcuMCAtMjI2LjBRMzc1OCAtMjA0IDM3NTAgLTE4NFEzNzM0IC0xODQgMzczOSAtMTk2Wk0zOTk4IC0xOTZRNDAwNiAtMjEzIDQwMTkuMCAtMjUwLjVRNDAzMiAtMjg4IDQwNDYuMCAtMzM0LjBRNDA2MCAtMzgwIDQwNjcgLTQyMVE0MDcwIC00MzcgNDA3OC4wIC00NDQuNVE0MDg2IC00NTIgNDA5NSAtNDUyUTQxMDggLTQ1MiA0MTE5LjAgLTQzOS41UTQxMzAgLTQyNyA0MTMwIC00MDRRNDEzMCAtMzc2IDQxMTMuNSAtMzU2LjBRNDA5NyAtMzM2IDQwNzMgLTMxOFE0MDgzIC0zMTcgNDA5NC4wIC0zMTYuNVE0MTA1IC0zMTYgNDExOCAtMzE2UTQxNjUgLTMxNiA0MjExIC0zMjJRNDIxMyAtMzE2IDQyMTMgLTMxM1E0MjEzIC0zMDAgNDIwNS41IC0yODAuMFE0MTk4IC0yNjAgNDE5MCAtMjQ0UTQxODYgLTIzNSA0MTc0LjAgLTIxMS41UTQxNjIgLTE4OCA0MTQ4LjAgLTE1OC41UTQxMzQgLTEyOSA0MTI0LjUgLTEwMC41UTQxMTUgLTcyIDQxMTUgLTUyUTQxMTUgLTI2IDQxMzUgLTI2UTQxNTQgLTI2IDQxODguMCAtNzAuNVE0MjIyIC0xMTUgNDI1NiAtMTkzUTQyNjggLTE5MyA0MjY4IC0xODRRNDI1NyAtMTU3IDQyNDAuNSAtMTI1LjBRNDIyNCAtOTMgNDIwNC4wIC02NC41UTQxODQgLTM2IDQxNjEuMCAtMTcuNVE0MTM4IDEgNDExMyAxUTQwOTQgMSA0MDc1LjAgLTE0LjVRNDA1NiAtMzAgNDA1NiAtNjVRNDA1NiAtOTYgNDA2OC4wIC0xMjUuNVE0MDgwIC0xNTUgNDA5NS4wIC0xODEuMFE0MTEwIC0yMDcgNDEyMi4wIC0yMjcuMFE0MTM0IC0yNDcgNDEzNCAtMjU5UTQxMzQgLTI3NyA0MTExLjUgLTI4NS4wUTQwODkgLTI5MyA0MDUzIC0yOTRRNDAzNSAtMjQ4IDQwMjYuMCAtMjI2LjBRNDAxNyAtMjA0IDQwMDkgLTE4NFEzOTkzIC0xODQgMzk5OCAtMTk2WiIvPjwvc3ZnPg==",emboss:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xMTguMiAtOTUyLjIgNDUyMi40IDE0MDcuNCI+PGRlZnM+PGZpbHRlciBpZD0icGFwZXItcmVsaWVmIiB4PSItMTAlIiB5PSItMjUlIiB3aWR0aD0iMTIwJSIgaGVpZ2h0PSIxNjAlIiBjb2xvci1pbnRlcnBvbGF0aW9uLWZpbHRlcnM9InNSR0IiPgo8ZmVHYXVzc2lhbkJsdXIgaW49IlNvdXJjZUFscGhhIiBzdGREZXZpYXRpb249Ii4zMiIgcmVzdWx0PSJzb2Z0Ii8+CjxmZU9mZnNldCBpbj0ic29mdCIgZHg9Ii41IiBkeT0iLjg1IiByZXN1bHQ9ImNhc3QiLz4KPGZlRmxvb2QgZmxvb2QtY29sb3I9IiM4ZTgwNjYiIGZsb29kLW9wYWNpdHk9Ii41NSIgcmVzdWx0PSJzaGFkZSIvPgo8ZmVDb21wb3NpdGUgaW49InNoYWRlIiBpbjI9ImNhc3QiIG9wZXJhdG9yPSJpbiIgcmVzdWx0PSJzaGFkb3ciLz4KPGZlT2Zmc2V0IGluPSJTb3VyY2VBbHBoYSIgZHg9Ii40NSIgZHk9Ii42NSIgcmVzdWx0PSJkb3duIi8+CjxmZUNvbXBvc2l0ZSBpbj0iU291cmNlQWxwaGEiIGluMj0iZG93biIgb3BlcmF0b3I9Im91dCIgcmVzdWx0PSJ1cHBlckVkZ2UiLz4KPGZlRmxvb2QgZmxvb2QtY29sb3I9IiNmZmZlZjciIGZsb29kLW9wYWNpdHk9IjEiIHJlc3VsdD0ibGlnaHQiLz4KPGZlQ29tcG9zaXRlIGluPSJsaWdodCIgaW4yPSJ1cHBlckVkZ2UiIG9wZXJhdG9yPSJpbiIgcmVzdWx0PSJoaWdobGlnaHQiLz4KPGZlT2Zmc2V0IGluPSJTb3VyY2VBbHBoYSIgZHg9Ii0uNCIgZHk9Ii0uNiIgcmVzdWx0PSJ1cCIvPgo8ZmVDb21wb3NpdGUgaW49IlNvdXJjZUFscGhhIiBpbjI9InVwIiBvcGVyYXRvcj0ib3V0IiByZXN1bHQ9Imxvd2VyRWRnZSIvPgo8ZmVGbG9vZCBmbG9vZC1jb2xvcj0iI2IyYTU4YiIgZmxvb2Qtb3BhY2l0eT0iLjY1IiByZXN1bHQ9Imxvd2VyU2hhZGUiLz4KPGZlQ29tcG9zaXRlIGluPSJsb3dlclNoYWRlIiBpbjI9Imxvd2VyRWRnZSIgb3BlcmF0b3I9ImluIiByZXN1bHQ9Imxvd2VyIi8+CjxmZU1lcmdlPjxmZU1lcmdlTm9kZSBpbj0ic2hhZG93Ii8+PGZlTWVyZ2VOb2RlIGluPSJTb3VyY2VHcmFwaGljIi8+PGZlTWVyZ2VOb2RlIGluPSJoaWdobGlnaHQiLz48ZmVNZXJnZU5vZGUgaW49Imxvd2VyIi8+PC9mZU1lcmdlPgo8L2ZpbHRlcj48L2RlZnM+PGcgZmlsbD0iI2U4ZTFjZiIgZmlsdGVyPSJ1cmwoI3BhcGVyLXJlbGllZikiPjxwYXRoIGQ9Ik0xMzY1IDExNVExMzUwIDExMyAxMzI0LjAgMTA3LjVRMTI5OCAxMDIgMTI3MS4wIDg2LjBRMTI0NCA3MCAxMjI1LjAgMzcuNVExMjA2IDUgMTIwNiAtNDlRMTIwNiAtMTExIDEyMzEuNSAtMTg1LjVRMTI1NyAtMjYwIDEyOTQuMCAtMzQxLjBRMTMzMSAtNDIyIDEzNjUgLTUwMVExMzkyIC01NjQgMTM5MiAtNTk3UTEzOTIgLTYzMCAxMzY3IC02MzBRMTMzOSAtNjMwIDEyODMuNSAtNTg1LjVRMTIyOCAtNTQxIDExNTUgLTQ1MVExMTM2IC00MjcgMTEwNi4wIC0zODQuNVExMDc2IC0zNDIgMTA0Mi4wIC0yOTAuNVExMDA4IC0yMzkgOTc1LjUgLTE4Ni41UTk0MyAtMTM0IDkxOC41IC05MC4wUTg5NCAtNDYgODgzIC0yMFE4NzAgMTEgODUzLjAgMjIuNVE4MzYgMzQgODIxIDM0UTgwOCAzNCA3OTkgMjdRNzg5IDIwIDc4OSAxMFE3ODkgNCA3OTIgMFE3OTggLTEyIDgyMi4wIC01NS4wUTg0NiAtOTggODc4LjAgLTE2OS4wUTkxMCAtMjQwIDkzOSAtMzM0UTk0OCAtMzYzIDk1Ny41IC00MDEuMFE5NjcgLTQzOSA5NzUuMCAtNDc5LjVROTgzIC01MjAgOTg4LjUgLTU1NS41UTk5NCAtNTkxIDk5NCAtNjEzUTk5NCAtNjQ4IDk4Mi4wIC02NjQuNVE5NzAgLTY4MSA5NTAgLTY4MVE5MjggLTY4MSA5MDAuMCAtNjYyLjBRODcyIC02NDMgODQzIC02MDdRNzkzIC01NDQgNzU1LjAgLTQ5MC41UTcxNyAtNDM3IDY4NS41IC0zODQuMFE2NTQgLTMzMSA2MjMuNSAtMjcxLjBRNTkzIC0yMTEgNTU5LjAgLTEzNi41UTUyNSAtNjIgNDgxIDM2UTQ3NCA1MiA0NTcuNSA1OS4wUTQ0MSA2NiA0MjcgNjZRNDEzIDY2IDQwNC4wIDYwLjBRMzk1IDU0IDM5OCA0M1E0MjAgOCA0NDcuMCAtNDQuNVE0NzQgLTk3IDUwMi4wIC0xNjEuMFE1MzAgLTIyNSA1NTYuMCAtMjk0LjBRNTgyIC0zNjMgNjAyLjUgLTQyOS4wUTYyMyAtNDk1IDYzNS4wIC01NTMuMFE2NDcgLTYxMSA2NDcgLTY1MlE2NDcgLTcyOSA2MTQuNSAtNzYyLjBRNTgyIC03OTUgNTMxIC03OTVRNDg2IC03OTUgNDMyLjAgLTc3My4wUTM3OCAtNzUxIDMyMy41IC03MTMuMFEyNjkgLTY3NSAyMjEgLTYyN1ExNTIgLTU1OCAxMTIuNSAtNDc3LjBRNzMgLTM5NiA3MyAtMzEzUTczIC0yNTcgOTQuMCAtMjE4LjBRMTE1IC0xNzkgMTQ5LjUgLTE1OS4wUTE4NCAtMTM5IDIyNiAtMTM5UTI2OSAtMTM5IDMwNi41IC0xNjAuNVEzNDQgLTE4MiAzNzIuNSAtMjE2LjVRNDAxIC0yNTEgNDE3LjAgLTI4OS41UTQzMyAtMzI4IDQzMyAtMzYyUTQzMyAtMzkxIDQxNy4wIC00MTAuMFE0MDEgLTQyOSAzNjYgLTQyOVEzNjIgLTQyOSAzNTcuNSAtNDI4LjVRMzUzIC00MjggMzQ4IC00MjhIMzQ1UTMzOCAtNDI4IDMzMi4wIC00MzAuNVEzMjYgLTQzMyAzMjYgLTQzN1EzMjYgLTQ0MSAzMzYuNSAtNDQ2LjBRMzQ3IC00NTEgMzc1IC00NTFRNDIwIC00NTEgNDQyLjUgLTQyNC41UTQ2NSAtMzk4IDQ2NSAtMzU3UTQ2NSAtMzE3IDQ0NC41IC0yNzUuMFE0MjQgLTIzMyAzODkuMCAtMTk3LjBRMzU0IC0xNjEgMzEwLjUgLTEzOS4wUTI2NyAtMTE3IDIyMSAtMTE3UTE2NyAtMTE3IDEyMC41IC0xNDIuMFE3NCAtMTY3IDQ2LjAgLTIxNC41UTE4IC0yNjIgMTggLTMyOFExOCAtMzkxIDQ0LjAgLTQ1Mi41UTcwIC01MTQgMTExLjUgLTU2OC41UTE1MyAtNjIzIDIwMCAtNjY1UTI1MiAtNzEyIDMxMC4wIC03NDUuNVEzNjggLTc3OSA0MjUuNSAtNzk3LjVRNDgzIC04MTYgNTMzIC04MTZRNjA3IC04MTYgNjU1LjUgLTc3Mi4wUTcwNCAtNzI4IDcwNCAtNjMwUTcwNCAtNTkwIDY5My4wIC01MzguNVE2ODIgLTQ4NyA2NjcuMCAtNDM1LjVRNjUyIC0zODQgNjM4IC0zNDRINjQwUTY3NiAtNDA5IDcwNC41IC00NTUuNVE3MzMgLTUwMiA3NjIuMCAtNTQyLjBRNzkxIC01ODIgODI3IC02MjZRODU4IC02NjMgODk4LjAgLTY4NS4wUTkzOCAtNzA3IDk3NSAtNzA3UTEwMDggLTcwNyAxMDMxLjAgLTY4NS4wUTEwNTQgLTY2MyAxMDU0IC02MTBRMTA1NCAtNjA0IDEwNTQuMCAtNjAwLjBRMTA1NCAtNTk2IDEwNTMgLTU4OFExMDQ0IC00OTIgMTAxNS4wIC0zOTkuNVE5ODYgLTMwNyA5NTUgLTIxM1E5ODYgLTI2MSAxMDM5LjAgLTMzNS4wUTEwOTIgLTQwOSAxMTU1IC00ODhRMTIzMiAtNTg0IDEyOTguMCAtNjMyLjBRMTM2NCAtNjgwIDE0MDcgLTY4MFExNDYxIC02ODAgMTQ2MSAtNjE0UTE0NjEgLTU4OSAxNDUxLjUgLTU1NC4wUTE0NDIgLTUxOSAxNDIyIC00ODBRMTQwMCAtNDM2IDEzNzMuNSAtMzc4LjVRMTM0NyAtMzIxIDEzMjMuMCAtMjU4LjBRMTI5OSAtMTk1IDEyODMuNSAtMTM0LjVRMTI2OCAtNzQgMTI2OCAtMjNRMTI2OCAzMiAxMjkzLjUgNjUuNVExMzE5IDk5IDEzODIgOTlIMTM4OFExNDAzIDk5IDE0MDMgMTA1UTE0MDMgMTA5IDEzOTMuMCAxMTMuMFExMzgzIDExNyAxMzY1IDExNVpNMTI5OSA4UTEzMzUgLTY1IDEzNjguMCAtMTM2LjVRMTQwMSAtMjA4IDE0MzYgLTI3M1ExNDU2IC0zMDkgMTQ3MC4wIC0zMjMuNVExNDg0IC0zMzggMTUwNyAtMzM4UTE1MTUgLTMzOCAxNTI0LjAgLTMzNS41UTE1MzMgLTMzMyAxNTQyIC0zMzNRMTU0OCAtMzMzIDE1NTEgLTMzNFExNTM3IC0zMjYgMTUxNC41IC0yOTQuNVExNDkyIC0yNjMgMTQ2OS4wIC0yMjIuMFExNDQ2IC0xODEgMTQyOCAtMTQ1UTE0NDcgLTE2OCAxNDY4LjAgLTE5MS4wUTE0ODkgLTIxNCAxNTE0IC0yMzVRMTUzOCAtMjU2IDE1NzEuNSAtMjc4LjVRMTYwNSAtMzAxIDE2MzcuMCAtMzE2LjBRMTY2OSAtMzMxIDE2ODggLTMzMVExNjk1IC0zMzEgMTY5OCAtMzMwUTE2OTggLTMzMCAxNjg3LjAgLTMxMC41UTE2NzYgLTI5MSAxNjU5LjUgLTI1OS41UTE2NDMgLTIyOCAxNjI2LjAgLTE5Mi41UTE2MDkgLTE1NyAxNTk1LjUgLTEyNC41UTE1ODIgLTkyIDE1NzggLTcwUTE1NzUgLTU3IDE1NzUgLTQ2UTE1NzUgLTMwIDE1ODEuMCAtMjUuMFExNTg3IC0yMCAxNTk0IC0yMFExNjEzIC0yMCAxNjMzLjAgLTM3LjBRMTY1MyAtNTQgMTY3MS41IC04MC41UTE2OTAgLTEwNyAxNzA2LjAgLTEzNy4wUTE3MjIgLTE2NyAxNzMzIC0xOTNRMTc0NSAtMTkzIDE3NDUgLTE4NFExNzM0IC0xNTcgMTcxNy41IC0xMjQuNVExNzAxIC05MiAxNjgwLjUgLTYzLjBRMTY2MCAtMzQgMTYzNS4wIC0xNS4wUTE2MTAgNCAxNTgxIDRRMTU2MSA0IDE1MzkuNSAtMTAuMFExNTE4IC0yNCAxNTE4IC02MlExNTE4IC03MyAxNTIwLjAgLTg1LjVRMTUyMiAtOTggMTUyNyAtMTEzUTE1MzUgLTEzMyAxNTQ2LjAgLTE1Ni4wUTE1NTcgLTE3OSAxNTgyIC0yMTlRMTU4OSAtMjMwIDE1OTAuNSAtMjM2LjBRMTU5MiAtMjQyIDE1OTIgLTI0NlExNTkyIC0yNTggMTU4MSAtMjU4UTE1NzIgLTI1OCAxNTU0LjUgLTI0OC4wUTE1MzcgLTIzOCAxNTExIC0yMTNRMTQ4NiAtMTg5IDE0NTEuNSAtMTQ1LjBRMTQxNyAtMTAxIDEzNzIgLTE1UTEzNjUgLTIgMTM1Ni41IC0xLjBRMTM0OCAwIDEzMzMgMVExMzIzIDIgMTMxNC4wIDIuNVExMzA1IDMgMTI5OSA4Wk0xMzcyIDMxOVExMzIwIDMxOSAxMjk4LjUgMjk4LjVRMTI3NyAyNzggMTI3NyAyNTBRMTI3NyAyMjMgMTI5MiAxOTZRMTMwNiAxNjcgMTMzMS4wIDE0Ni41UTEzNTYgMTI2IDEzODYgMTEyUTE0MzcgODggMTUwMy41IDczLjBRMTU3MCA1OCAxNjMxIDQwUTE2MzkgMjYgMTY0Ny41IDExLjBRMTY1NiAtNCAxNjYzIC0xOFExNjgzIC01OCAxNzAwLjAgLTk3LjVRMTcxNyAtMTM3IDE3NDIgLTE4M1ExNzMzIC0xODMgMTczMyAtMTkzTDE3NzcgLTI5NFExNzc4IC0yOTYgMTc3OS4wIC0yOTkuNVExNzgwIC0zMDMgMTc4MCAtMzA3UTE3ODAgLTMxOCAxNzc1LjAgLTMyNS41UTE3NzAgLTMzMyAxNzY4IC0zMzZMMTgyMyAtMzM4SDE4MjhRMTg1MCAtMzM4IDE4NTAgLTMyNFExODUwIC0zMTcgMTg0NCAtMzAyTDE3NjQgLTExNFExNzUwIC04MSAxNzM0LjAgLTQ4LjBRMTcxOCAtMTUgMTcwMSAxOVExNzcxIC04IDE4MTIuNSAtNDcuNVExODU0IC04NyAxODc2LjUgLTEyNi41UTE4OTkgLTE2NiAxOTExIC0xOTNRMTkyMyAtMTkzIDE5MjMgLTE4NFExOTEzIC0xNjIgMTg5Ny4wIC0xMzEuNVExODgxIC0xMDEgMTg1NS4wIC02Ny41UTE4MjkgLTM0IDE3ODguMCAtMy4wUTE3NDcgMjggMTY4NSA1MVExNjYxIDk0IDE2MzAuMCAxNDAuNVExNTk5IDE4NyAxNTYwLjAgMjI3LjVRMTUyMSAyNjggMTQ3NC41IDI5My41UTE0MjggMzE5IDEzNzIgMzE5Wk0xMzQ4IDI5OVExMzgxIDI5OSAxNDE2LjUgMjc5LjBRMTQ1MiAyNTkgMTQ4NS4wIDIyOC41UTE1MTggMTk4IDE1NDUuNSAxNjYuMFExNTczIDEzNCAxNTkwIDExMFExNTk2IDEwMiAxNjAxLjAgOTIuMFExNjA2IDgyIDE2MTEgNzJRMTU2MyA4NSAxNTA1LjAgMTAwLjVRMTQ0NyAxMTYgMTQwMyAxMzVRMTM1NSAxNTUgMTMyOC4wIDE5MS41UTEzMDEgMjI4IDEzMDEgMjU3UTEzMDEgMjc2IDEzMTIuNSAyODcuNVExMzI0IDI5OSAxMzQ4IDI5OVpNMTg1MiAtNDAwUTE4MzkgLTQwMCAxODI5LjUgLTQxMC4wUTE4MjAgLTQyMCAxODIwIC00MzRRMTgyMCAtNDUxIDE4MzQuMCAtNDY0LjVRMTg0OCAtNDc4IDE4NjUgLTQ3OFExODc5IC00NzggMTg4OS4wIC00NjkuMFExODk5IC00NjAgMTg5OSAtNDQ2UTE4OTkgLTQyOCAxODg1LjAgLTQxNC4wUTE4NzEgLTQwMCAxODUyIC00MDBaTTIxMjggM1EyMTA1IDMgMjA4Ny41IC0xMC4wUTIwNzAgLTIzIDIwNzAgLTYzUTIwNzAgLTgwIDIwNzIuNSAtOTUuMFEyMDc1IC0xMTAgMjA3OSAtMTI3UTIwNzAgLTExMiAyMDU0LjAgLTkwLjBRMjAzOCAtNjggMjAxOC41IC00Ny4wUTE5OTkgLTI2IDE5NzguNSAtMTIuMFExOTU4IDIgMTk0MCAyUTE5MTQgMiAxODk4LjAgLTIxLjVRMTg4MiAtNDUgMTg4MiAtODNRMTg4MiAtMTI0IDE5MDEuMCAtMTcxLjBRMTkyMCAtMjE4IDE5NTMuMCAtMjYxLjBRMTk4NiAtMzA0IDIwMjkuMCAtMzMxLjBRMjA3MiAtMzU4IDIxMTkgLTM1OFEyMTQyIC0zNTggMjE2My4wIC0zNTAuNVEyMTg0IC0zNDMgMjIwMCAtMzI2UTIyMDcgLTMxOSAyMjA3IC0zMTBRMjIwNyAtMzA0IDIyMDIuMCAtMzAwLjBRMjE5NyAtMjk2IDIxODkgLTI5OFEyMTc4IC0zMzMgMjE0MiAtMzMzUTIxMjUgLTMzMyAyMTAzIC0zMjJRMjA3NiAtMzA4IDIwNDUuNSAtMjc3LjVRMjAxNSAtMjQ3IDE5ODguNSAtMjA4LjVRMTk2MiAtMTcwIDE5NDUuMCAtMTMxLjBRMTkyOCAtOTIgMTkyOCAtNjBRMTkyOCAtMjcgMTk1MyAtMjdRMTk3NSAtMjcgMTk5OC41IC00OC4wUTIwMjIgLTY5IDIwNDMuNSAtMTAwLjVRMjA2NSAtMTMyIDIwODMuMCAtMTYzLjBRMjEwMSAtMTk0IDIxMTEgLTIxM1EyMTI2IC0yNDAgMjEzOS4wIC0yNTguMFEyMTUyIC0yNzYgMjE3NiAtMjc2UTIxODcgLTI3NiAyMTk4LjAgLTI3My4wUTIyMDkgLTI3MCAyMjIxIC0yNzJRMjE5MSAtMjQyIDIxNjguNSAtMjAxLjBRMjE0NiAtMTYwIDIxMzQuMCAtMTIwLjVRMjEyMiAtODEgMjEyMiAtNTRRMjEyMiAtMjQgMjE0MiAtMjRRMjE1OCAtMjQgMjE3Ni41IC00Mi4wUTIxOTUgLTYwIDIyMTIuNSAtODcuNVEyMjMwIC0xMTUgMjI0NS4wIC0xNDMuNVEyMjYwIC0xNzIgMjI2OSAtMTkzUTIyNzQgLTE5MyAyMjc3LjUgLTE5Mi4wUTIyODEgLTE5MSAyMjgxIC0xODRRMjI4MCAtMTgwIDIyNzcuNSAtMTc1LjVRMjI3NSAtMTcxIDIyNzAgLTE2MFEyMjYyIC0xNDQgMjI0OC4wIC0xMTcuMFEyMjM0IC05MCAyMjE1LjAgLTYyLjVRMjE5NiAtMzUgMjE3NC4wIC0xNi4wUTIxNTIgMyAyMTI4IDNaTTIyOTggMFEyMjg3IDAgMjI3MS41IC01LjBRMjI1NiAtMTAgMjI0NC41IC0yMy41UTIyMzMgLTM3IDIyMzMgLTY0UTIyMzMgLTkwIDIyNTAuMCAtMTI0LjBRMjI2NyAtMTU4IDIyODAgLTE4NFEyMjY5IC0xODQgMjI2OSAtMTkzUTIyNzAgLTE5NiAyMjc4LjAgLTIxMi4wUTIyODYgLTIyOCAyMjk3LjAgLTI1MC4wUTIzMDggLTI3MiAyMzE4LjUgLTI5Mi41UTIzMjkgLTMxMyAyMzM1IC0zMjRRMjM0NyAtMzQ2IDIzNzMgLTM0NkgyNDM1UTI0MTggLTMzMyAyNDA0LjUgLTMxNy41UTIzOTEgLTMwMiAyMzcxIC0yNjFRMjM3MSAtMjYxIDIzNjQuMCAtMjQ3LjBRMjM1NyAtMjMzIDIzNDYuNSAtMjExLjVRMjMzNiAtMTkwIDIzMjUuNSAtMTY4LjBRMjMxNSAtMTQ2IDIzMDggLTEzMVEyMjk1IC0xMDMgMjI5MS4wIC04Ni41UTIyODcgLTcwIDIyODcgLTU2UTIyODcgLTIzIDIzMDkgLTIzUTIzMzMgLTIzIDIzNjcgLTYyUTIzOTUgLTk1IDI0MjIuMCAtMTQxLjBRMjQ0OSAtMTg3IDI0NzMuNSAtMjM2LjBRMjQ5OCAtMjg1IDI1MTcgLTMyNFEyNTI4IC0zNDYgMjU1NiAtMzQ2SDI2MTFRMjU4OSAtMzI4IDI1NjYuNSAtMjkyLjBRMjU0NCAtMjU2IDI1MTcgLTIwMFEyNTEwIC0xODUgMjQ5OS4wIC0xNjIuMFEyNDg4IC0xMzkgMjQ3OS41IC0xMTMuMFEyNDcxIC04NyAyNDcxIC02MVEyNDcxIC0yNiAyNDk2IC0yNlEyNTMwIC0yNiAyNTYyLjAgLTczLjBRMjU5NCAtMTIwIDI2MjUgLTE5M1EyNjMzIC0xOTMgMjYzNC41IC0xOTIuMFEyNjM2IC0xOTEgMjYzNyAtMTg0UTI2MjYgLTE1NyAyNjEwLjUgLTEyNS41UTI1OTUgLTk0IDI1NzUuNSAtNjUuMFEyNTU2IC0zNiAyNTMyLjUgLTE4LjBRMjUwOSAwIDI0ODEgMFEyNDU2IDAgMjQ0MC4wIC0xOC41UTI0MjQgLTM3IDI0MjQgLTcxUTI0MjQgLTk4IDI0MzQgLTEyOVEyNDE3IC05OSAyMzk1LjAgLTY5LjBRMjM3MyAtMzkgMjM0OC4wIC0xOS41UTIzMjMgMCAyMjk4IDBaTTI0NjggMjczUTI0NTYgMjczIDI0NDMuNSAyNjkuNVEyNDMxIDI2NiAyNDE4IDI2OFEyNDI0IDI2MiAyNDQxLjAgMjMzLjVRMjQ1OCAyMDUgMjQ4MS4wIDE2Mi41UTI1MDQgMTIwIDI1MjguNSA3MC41UTI1NTMgMjEgMjU3Ni4wIC0yNy41UTI1OTkgLTc2IDI2MTUuNSAtMTE3LjVRMjYzMiAtMTU5IDI2MzcgLTE4NFEyNjMyIC0xODQgMjYyOC4wIC0xODYuMFEyNjI0IC0xODggMjYyNSAtMTkzUTI2MjUgLTE5MyAyNjMxLjAgLTIxMS4wUTI2MzcgLTIyOSAyNjQzLjAgLTI1NC41UTI2NDkgLTI4MCAyNjQ5IC0zMDFRMjY0OSAtMzE1IDI2NDYuMCAtMzI1LjBRMjY0MyAtMzM1IDI2MzUgLTMzNkwyNjg1IC0zNDRRMjY5MSAtMzQ1IDI2OTYuMCAtMzQ1LjVRMjcwMSAtMzQ2IDI3MDUgLTM0NlEyNzE0IC0zNDYgMjcxNy41IC0zMzkuNVEyNzIxIC0zMzMgMjcyMSAtMzEzUTI3MjEgLTI4OCAyNzEyLjUgLTI0OS41UTI3MDQgLTIxMSAyNjkzIC0xODJRMjcwNCAtMjAwIDI3MjEuNSAtMjI4LjBRMjczOSAtMjU2IDI3NjIuMCAtMjg1LjBRMjc4NSAtMzE0IDI4MTAuMCAtMzMzLjVRMjgzNSAtMzUzIDI4NTkgLTM1M1EyODY0IC0zNTMgMjg3MiAtMzUxUTI5MDAgLTM0NCAyOTExLjUgLTMyMy41UTI5MjMgLTMwMyAyOTIzIC0yNzVRMjkyMyAtMjQ1IDI5MTEuNSAtMjA5LjBRMjkwMCAtMTczIDI4ODEuMCAtMTM4LjVRMjg2MiAtMTA0IDI4MzkgLTc2UTI4MTEgLTQxIDI3NzIuMCAtMjAuMFEyNzMzIDEgMjY5MiAxUTI2NTUgMSAyNjIzIC0xOEwyNTI4IDIyMVEyNTE0IDI1MSAyNTAxLjAgMjYyLjBRMjQ4OCAyNzMgMjQ2OCAyNzNaTTI2NjAgLTIwUTI2ODggLTIwIDI3MjMuMCAtNDYuMFEyNzU4IC03MiAyNzkwLjUgLTExMi41UTI4MjMgLTE1MyAyODQ1IC0xOTRRMjg2MCAtMjIyIDI4NjcuMCAtMjQ1LjVRMjg3NCAtMjY5IDI4NzQgLTI4NlEyODc0IC0zMjUgMjg0NiAtMzI1UTI4MzMgLTMyNSAyODEyLjUgLTMxMS4wUTI3OTIgLTI5NyAyNzY1IC0yNjBRMjczNiAtMjIwIDI3MDEuNSAtMTU5LjVRMjY2NyAtOTkgMjYzMSAtMzJRMjY0MyAtMjAgMjY2MCAtMjBaTTI5NjIgLTE5NlEyOTcwIC0yMTMgMjk4My4wIC0yNTAuNVEyOTk2IC0yODggMzAxMC4wIC0zMzQuMFEzMDI0IC0zODAgMzAzMSAtNDIxUTMwMzQgLTQzNyAzMDQyLjAgLTQ0NC41UTMwNTAgLTQ1MiAzMDU5IC00NTJRMzA3MiAtNDUyIDMwODMuMCAtNDM5LjVRMzA5NCAtNDI3IDMwOTQgLTQwNFEzMDk0IC0zNzYgMzA3Ny41IC0zNTYuMFEzMDYxIC0zMzYgMzAzNyAtMzE4UTMwNDcgLTMxNyAzMDU4LjAgLTMxNi41UTMwNjkgLTMxNiAzMDgyIC0zMTZRMzEyOSAtMzE2IDMxNzUgLTMyMlEzMTc3IC0zMTYgMzE3NyAtMzEzUTMxNzcgLTMwMCAzMTY5LjUgLTI4MC4wUTMxNjIgLTI2MCAzMTU0IC0yNDRRMzE1MCAtMjM1IDMxMzguMCAtMjExLjVRMzEyNiAtMTg4IDMxMTIuMCAtMTU4LjVRMzA5OCAtMTI5IDMwODguNSAtMTAwLjVRMzA3OSAtNzIgMzA3OSAtNTJRMzA3OSAtMjYgMzA5OSAtMjZRMzExOCAtMjYgMzE1Mi4wIC03MC41UTMxODYgLTExNSAzMjIwIC0xOTNRMzIzMiAtMTkzIDMyMzIgLTE4NFEzMjIxIC0xNTcgMzIwNC41IC0xMjUuMFEzMTg4IC05MyAzMTY4LjAgLTY0LjVRMzE0OCAtMzYgMzEyNS4wIC0xNy41UTMxMDIgMSAzMDc3IDFRMzA1OCAxIDMwMzkuMCAtMTQuNVEzMDIwIC0zMCAzMDIwIC02NVEzMDIwIC05NiAzMDMyLjAgLTEyNS41UTMwNDQgLTE1NSAzMDU5LjAgLTE4MS4wUTMwNzQgLTIwNyAzMDg2LjAgLTIyNy4wUTMwOTggLTI0NyAzMDk4IC0yNTlRMzA5OCAtMjc3IDMwNzUuNSAtMjg1LjBRMzA1MyAtMjkzIDMwMTcgLTI5NFEyOTk5IC0yNDggMjk5MC4wIC0yMjYuMFEyOTgxIC0yMDQgMjk3MyAtMTg0UTI5NTcgLTE4NCAyOTYyIC0xOTZaTTMyMjEgLTE5NlEzMjI5IC0yMTMgMzI0Mi4wIC0yNTAuNVEzMjU1IC0yODggMzI2OS4wIC0zMzQuMFEzMjgzIC0zODAgMzI5MCAtNDIxUTMyOTMgLTQzNyAzMzAxLjAgLTQ0NC41UTMzMDkgLTQ1MiAzMzE4IC00NTJRMzMzMSAtNDUyIDMzNDIuMCAtNDM5LjVRMzM1MyAtNDI3IDMzNTMgLTQwNFEzMzUzIC0zNzYgMzMzNi41IC0zNTYuMFEzMzIwIC0zMzYgMzI5NiAtMzE4UTMzMDYgLTMxNyAzMzE3LjAgLTMxNi41UTMzMjggLTMxNiAzMzQxIC0zMTZRMzM4OCAtMzE2IDM0MzQgLTMyMlEzNDM2IC0zMTYgMzQzNiAtMzEzUTM0MzYgLTMwMCAzNDI4LjUgLTI4MC4wUTM0MjEgLTI2MCAzNDEzIC0yNDRRMzQwOSAtMjM1IDMzOTcuMCAtMjExLjVRMzM4NSAtMTg4IDMzNzEuMCAtMTU4LjVRMzM1NyAtMTI5IDMzNDcuNSAtMTAwLjVRMzMzOCAtNzIgMzMzOCAtNTJRMzMzOCAtMjYgMzM1OCAtMjZRMzM3NyAtMjYgMzQxMS4wIC03MC41UTM0NDUgLTExNSAzNDc5IC0xOTNRMzQ5MSAtMTkzIDM0OTEgLTE4NFEzNDgwIC0xNTcgMzQ2My41IC0xMjUuMFEzNDQ3IC05MyAzNDI3LjAgLTY0LjVRMzQwNyAtMzYgMzM4NC4wIC0xNy41UTMzNjEgMSAzMzM2IDFRMzMxNyAxIDMyOTguMCAtMTQuNVEzMjc5IC0zMCAzMjc5IC02NVEzMjc5IC05NiAzMjkxLjAgLTEyNS41UTMzMDMgLTE1NSAzMzE4LjAgLTE4MS4wUTMzMzMgLTIwNyAzMzQ1LjAgLTIyNy4wUTMzNTcgLTI0NyAzMzU3IC0yNTlRMzM1NyAtMjc3IDMzMzQuNSAtMjg1LjBRMzMxMiAtMjkzIDMyNzYgLTI5NFEzMjU4IC0yNDggMzI0OS4wIC0yMjYuMFEzMjQwIC0yMDQgMzIzMiAtMTg0UTMyMTYgLTE4NCAzMjIxIC0xOTZaTTM0ODAgLTE5NlEzNDg4IC0yMTMgMzUwMS4wIC0yNTAuNVEzNTE0IC0yODggMzUyOC4wIC0zMzQuMFEzNTQyIC0zODAgMzU0OSAtNDIxUTM1NTIgLTQzNyAzNTYwLjAgLTQ0NC41UTM1NjggLTQ1MiAzNTc3IC00NTJRMzU5MCAtNDUyIDM2MDEuMCAtNDM5LjVRMzYxMiAtNDI3IDM2MTIgLTQwNFEzNjEyIC0zNzYgMzU5NS41IC0zNTYuMFEzNTc5IC0zMzYgMzU1NSAtMzE4UTM1NjUgLTMxNyAzNTc2LjAgLTMxNi41UTM1ODcgLTMxNiAzNjAwIC0zMTZRMzY0NyAtMzE2IDM2OTMgLTMyMlEzNjk1IC0zMTYgMzY5NSAtMzEzUTM2OTUgLTMwMCAzNjg3LjUgLTI4MC4wUTM2ODAgLTI2MCAzNjcyIC0yNDRRMzY2OCAtMjM1IDM2NTYuMCAtMjExLjVRMzY0NCAtMTg4IDM2MzAuMCAtMTU4LjVRMzYxNiAtMTI5IDM2MDYuNSAtMTAwLjVRMzU5NyAtNzIgMzU5NyAtNTJRMzU5NyAtMjYgMzYxNyAtMjZRMzYzNiAtMjYgMzY3MC4wIC03MC41UTM3MDQgLTExNSAzNzM4IC0xOTNRMzc1MCAtMTkzIDM3NTAgLTE4NFEzNzM5IC0xNTcgMzcyMi41IC0xMjUuMFEzNzA2IC05MyAzNjg2LjAgLTY0LjVRMzY2NiAtMzYgMzY0My4wIC0xNy41UTM2MjAgMSAzNTk1IDFRMzU3NiAxIDM1NTcuMCAtMTQuNVEzNTM4IC0zMCAzNTM4IC02NVEzNTM4IC05NiAzNTUwLjAgLTEyNS41UTM1NjIgLTE1NSAzNTc3LjAgLTE4MS4wUTM1OTIgLTIwNyAzNjA0LjAgLTIyNy4wUTM2MTYgLTI0NyAzNjE2IC0yNTlRMzYxNiAtMjc3IDM1OTMuNSAtMjg1LjBRMzU3MSAtMjkzIDM1MzUgLTI5NFEzNTE3IC0yNDggMzUwOC4wIC0yMjYuMFEzNDk5IC0yMDQgMzQ5MSAtMTg0UTM0NzUgLTE4NCAzNDgwIC0xOTZaTTM3MzkgLTE5NlEzNzQ3IC0yMTMgMzc2MC4wIC0yNTAuNVEzNzczIC0yODggMzc4Ny4wIC0zMzQuMFEzODAxIC0zODAgMzgwOCAtNDIxUTM4MTEgLTQzNyAzODE5LjAgLTQ0NC41UTM4MjcgLTQ1MiAzODM2IC00NTJRMzg0OSAtNDUyIDM4NjAuMCAtNDM5LjVRMzg3MSAtNDI3IDM4NzEgLTQwNFEzODcxIC0zNzYgMzg1NC41IC0zNTYuMFEzODM4IC0zMzYgMzgxNCAtMzE4UTM4MjQgLTMxNyAzODM1LjAgLTMxNi41UTM4NDYgLTMxNiAzODU5IC0zMTZRMzkwNiAtMzE2IDM5NTIgLTMyMlEzOTU0IC0zMTYgMzk1NCAtMzEzUTM5NTQgLTMwMCAzOTQ2LjUgLTI4MC4wUTM5MzkgLTI2MCAzOTMxIC0yNDRRMzkyNyAtMjM1IDM5MTUuMCAtMjExLjVRMzkwMyAtMTg4IDM4ODkuMCAtMTU4LjVRMzg3NSAtMTI5IDM4NjUuNSAtMTAwLjVRMzg1NiAtNzIgMzg1NiAtNTJRMzg1NiAtMjYgMzg3NiAtMjZRMzg5NSAtMjYgMzkyOS4wIC03MC41UTM5NjMgLTExNSAzOTk3IC0xOTNRNDAwOSAtMTkzIDQwMDkgLTE4NFEzOTk4IC0xNTcgMzk4MS41IC0xMjUuMFEzOTY1IC05MyAzOTQ1LjAgLTY0LjVRMzkyNSAtMzYgMzkwMi4wIC0xNy41UTM4NzkgMSAzODU0IDFRMzgzNSAxIDM4MTYuMCAtMTQuNVEzNzk3IC0zMCAzNzk3IC02NVEzNzk3IC05NiAzODA5LjAgLTEyNS41UTM4MjEgLTE1NSAzODM2LjAgLTE4MS4wUTM4NTEgLTIwNyAzODYzLjAgLTIyNy4wUTM4NzUgLTI0NyAzODc1IC0yNTlRMzg3NSAtMjc3IDM4NTIuNSAtMjg1LjBRMzgzMCAtMjkzIDM3OTQgLTI5NFEzNzc2IC0yNDggMzc2Ny4wIC0yMjYuMFEzNzU4IC0yMDQgMzc1MCAtMTg0UTM3MzQgLTE4NCAzNzM5IC0xOTZaTTM5OTggLTE5NlE0MDA2IC0yMTMgNDAxOS4wIC0yNTAuNVE0MDMyIC0yODggNDA0Ni4wIC0zMzQuMFE0MDYwIC0zODAgNDA2NyAtNDIxUTQwNzAgLTQzNyA0MDc4LjAgLTQ0NC41UTQwODYgLTQ1MiA0MDk1IC00NTJRNDEwOCAtNDUyIDQxMTkuMCAtNDM5LjVRNDEzMCAtNDI3IDQxMzAgLTQwNFE0MTMwIC0zNzYgNDExMy41IC0zNTYuMFE0MDk3IC0zMzYgNDA3MyAtMzE4UTQwODMgLTMxNyA0MDk0LjAgLTMxNi41UTQxMDUgLTMxNiA0MTE4IC0zMTZRNDE2NSAtMzE2IDQyMTEgLTMyMlE0MjEzIC0zMTYgNDIxMyAtMzEzUTQyMTMgLTMwMCA0MjA1LjUgLTI4MC4wUTQxOTggLTI2MCA0MTkwIC0yNDRRNDE4NiAtMjM1IDQxNzQuMCAtMjExLjVRNDE2MiAtMTg4IDQxNDguMCAtMTU4LjVRNDEzNCAtMTI5IDQxMjQuNSAtMTAwLjVRNDExNSAtNzIgNDExNSAtNTJRNDExNSAtMjYgNDEzNSAtMjZRNDE1NCAtMjYgNDE4OC4wIC03MC41UTQyMjIgLTExNSA0MjU2IC0xOTNRNDI2OCAtMTkzIDQyNjggLTE4NFE0MjU3IC0xNTcgNDI0MC41IC0xMjUuMFE0MjI0IC05MyA0MjA0LjAgLTY0LjVRNDE4NCAtMzYgNDE2MS4wIC0xNy41UTQxMzggMSA0MTEzIDFRNDA5NCAxIDQwNzUuMCAtMTQuNVE0MDU2IC0zMCA0MDU2IC02NVE0MDU2IC05NiA0MDY4LjAgLTEyNS41UTQwODAgLTE1NSA0MDk1LjAgLTE4MS4wUTQxMTAgLTIwNyA0MTIyLjAgLTIyNy4wUTQxMzQgLTI0NyA0MTM0IC0yNTlRNDEzNCAtMjc3IDQxMTEuNSAtMjg1LjBRNDA4OSAtMjkzIDQwNTMgLTI5NFE0MDM1IC0yNDggNDAyNi4wIC0yMjYuMFE0MDE3IC0yMDQgNDAwOSAtMTg0UTM5OTMgLTE4NCAzOTk4IC0xOTZaIi8+PC9nPjwvc3ZnPg=="},ag=`
/* Keep host-page resets from changing the approved stationery. */
.li-opening,.li-opening *,.li-opening *::before,.li-opening *::after{box-sizing:border-box}
.li-opening{font-size:16px;line-height:normal;text-align:left}
.li-opening button,.li-opening a{-webkit-tap-highlight-color:transparent}
.li-opening button{font:inherit}
.li-opening a{color:inherit}
.li-opening button:focus-visible,.li-opening a:focus-visible{outline:2px solid #65523e;outline-offset:8px}
.li-opening{font-family:var(--li-font-family,Arial,sans-serif);color:#343430;background:#f5f3e8;font-synthesis:none;font-weight:400}
.li-opening{--li-paper-texture:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNDAiIGhlaWdodD0iMjQwIiB2aWV3Qm94PSIwIDAgMjQwIDI0MCI+PGZpbHRlciBpZD0iZ3JhaW4iIHg9IjAiIHk9IjAiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIuODIgLjQ1IiBudW1PY3RhdmVzPSIzIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjxmZUNvbXBvbmVudFRyYW5zZmVyPjxmZUZ1bmNSIHR5cGU9ImxpbmVhciIgc2xvcGU9Ii4yIiBpbnRlcmNlcHQ9Ii43OSIvPjxmZUZ1bmNHIHR5cGU9ImxpbmVhciIgc2xvcGU9Ii4yIiBpbnRlcmNlcHQ9Ii43OSIvPjxmZUZ1bmNCIHR5cGU9ImxpbmVhciIgc2xvcGU9Ii4yIiBpbnRlcmNlcHQ9Ii43OSIvPjwvZmVDb21wb25lbnRUcmFuc2Zlcj48L2ZpbHRlcj48cGF0aCBmaWxsPSIjZjlmN2VmIiBkPSJNMCAwaDI0MHYyNDBIMHoiLz48cGF0aCBmaWx0ZXI9InVybCgjZ3JhaW4pIiBvcGFjaXR5PSIuNiIgZD0iTTAgMGgyNDB2MjQwSDB6Ii8+PC9zdmc+Cg==");height:380svh;position:relative;background:#f5f3e8}
.li-stage{height:100svh;min-height:480px;position:sticky;top:0;overflow:hidden;isolation:isolate;perspective:1600px;background:radial-gradient(ellipse at 50% 40%,var(--li-stage-center) 0%,var(--li-stage-edge) 70%)}
.li-stage:after{content:'';position:absolute;inset:0;z-index:10;background:var(--li-paper-texture);opacity:.16;pointer-events:none}
.li-stage-heading{position:absolute;left:6%;right:6%;top:32px;display:flex;justify-content:space-between;align-items:center;color:#7d796c;z-index:11;font-size:14px}
.li-stage-heading>span{font-size:20px;letter-spacing:-.04em}
.li-stage-heading p{margin:0}
.li-envelope{position:absolute;width:680px;height:440px;left:50%;top:56%;transform:translate(-50%,-50%);transform-origin:center;will-change:transform;pointer-events:none}
.li-paper:after{content:'';position:absolute;inset:0;background:var(--li-paper-texture);mix-blend-mode:multiply;opacity:.52;pointer-events:none}
.li-back{z-index:1;filter:drop-shadow(0 0 .7px #8a7248) drop-shadow(1px 3px 2px #50433024) drop-shadow(16px 25px 22px #53442b18)}
.li-envelope-paper{position:absolute;inset:0;background:linear-gradient(120deg,#e4ddca,#d8cdb6 100%);border-radius:3px;box-shadow:inset 0 1px 1px #fff9e6,inset 0 -1px 2px #93816944}
.li-liner{position:absolute;inset:5px 5px 1px;background:repeating-linear-gradient(90deg,transparent 0 3px,#877d6810 3px 4px),linear-gradient(120deg,#c8c1a9,#d7d0ba 64%,#c0b69d);border-radius:2px;box-shadow:inset 0 4px 7px #59493421}
.li-mouth{height:3px;position:absolute;top:1px;left:3px;right:3px;background:linear-gradient(#998d7170,#e8dfc9);border-radius:2px}
.li-flap-layer{z-index:6;perspective:1300px;filter:drop-shadow(0 3px 2px #71624523)}
.li-flap{width:680px;height:340px;position:absolute;top:0;left:0;transform-origin:50% 0;transform-style:preserve-3d;will-change:transform;transform:rotateX(0deg)}
.li-flap-face{position:absolute;inset:0;clip-path:polygon(0 0,100% 0,53% 96%,51% 98.3%,49% 98.3%,47% 96%);backface-visibility:hidden;-webkit-backface-visibility:hidden}
.li-flap-front{background:linear-gradient(160deg,#f0ebdc 1%,#e9e1d0 46%,#e3d8c2 100%);border-top:1px solid #fdf8eb}
.li-flap-inside{transform:rotateY(180deg);background:linear-gradient(180deg,#c5baa1,#e8dfc9 68%);box-shadow:inset 0 2px 4px #56493030}
.li-emboss{position:absolute;left:50%;top:79px;width:176px;transform:translateX(-50%);z-index:1}
.li-emboss img{display:block;width:100%;height:auto;overflow:visible}
.li-front{z-index:4;overflow:hidden;border-radius:3px;filter:drop-shadow(0 1px 1px #604c2c23)}
.li-side{position:absolute;inset:0}
.li-left{clip-path:polygon(0 0,54% 72%,0 100%);background:linear-gradient(100deg,#e7dfcd,#d4c8ae)}
.li-right{clip-path:polygon(100% 0,46% 72%,100% 100%);background:linear-gradient(260deg,#ede5d3,#d9ceb8)}
.li-pocket{position:absolute;inset:0;clip-path:polygon(0 100%,0 99%,45.4% 71%,47% 69.5%,49% 68.7%,51% 68.7%,53% 69.5%,54.6% 71%,100% 99%,100% 100%);background:linear-gradient(160deg,#f1e9d8,#e6dcc6 70%,#e0d4bb);box-shadow:inset 0 -2px 2px #9c8a6759}
.li-pocket-shadow{position:absolute;inset:0;clip-path:polygon(0 100%,0 97.5%,45.4% 69.5%,47% 68%,49% 67.2%,51% 67.2%,53% 68%,54.6% 69.5%,100% 97.5%,100% 100%);background:#85765b;opacity:.16}
.li-seams{position:absolute;inset:0;width:100%;height:100%}
.li-envelope-imprint{position:absolute;bottom:37px;left:0;right:0;text-align:center;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#a19379;text-shadow:0 1px #fdf6e5aa}
.li-table-shadow{position:absolute;left:50%;top:56%;width:640px;height:350px;transform:translate(-50%,-50%);background:#877c6144;border-radius:35%;filter:blur(28px);z-index:0;will-change:transform,opacity}
.li-card{position:absolute;width:400px;height:620px;left:50%;top:56%;margin:0;z-index:2;transform:translate(-50%,-50%) rotate(90deg);transform-origin:50% 50%;will-change:transform;box-shadow:0 2px 2px #65563820,2px 7px 10px #65563812,14px 26px 40px #65563817;border-radius:1px;background:#f9f6ed;color:#3c3a32}
.li-card-stock{position:absolute;inset:0;background:radial-gradient(ellipse at 10% 0%,#fffdf5aa,transparent 65%),linear-gradient(110deg,#f7f4e9,#fcfaf2 43%,#f3efe2);border-top:1px solid #fffef8;border-right:1px solid #e3dccb;border-bottom:2px solid #d9d0bc;box-shadow:inset 1px 0 1px #fffef7}
.li-card-rule{position:absolute;inset:15px;border:1px solid #d4c7ad77;box-shadow:0 1px 0 #fffdf4,inset 0 1px 0 #fffdf4;pointer-events:none}
.li-card-content{position:relative;height:100%;padding:49px 40px 40px;display:flex;flex-direction:column;text-align:center;justify-content:space-between}
.li-card-wordmark{font-size:26px;letter-spacing:-.06em;font-weight:400;color:#8f8168;text-shadow:0 1px #fffdf7}
.li-card-message{margin-top:12px}
.li-card h2{font-family:var(--li-font-family,Arial,sans-serif);font-size:45px;font-weight:400;letter-spacing:-.035em;line-height:1.08;margin:0}
.li-card-divider{height:1px;width:32px;background:#ad997677;margin:28px auto}
.li-card-message>p{font-size:15.5px;line-height:1.55;max-width:240px;margin:0 auto;color:#686254;font-weight:300;text-wrap:pretty}
.li-card-signature{font-size:14px;letter-spacing:.02em;color:#a38c6e;margin:20px 0 0;font-weight:400}
.li-stage-footer{position:absolute;left:6%;right:6%;bottom:34px;z-index:12;display:flex;justify-content:space-between;align-items:center;gap:16px;color:#756e5e;font-size:14px}
.li-scroll-cue{display:flex;align-items:center;gap:18px}
.li-cue-line{display:block;position:relative;width:46px;height:1px;background:#d4cebb;overflow:hidden}
.li-cue-line i{position:absolute;inset:0;background:#9b8a6c;transform:translateX(-100%);animation:li-pulse 2.6s ease-in-out infinite}
.li-stage-footer button{border:0;border-bottom:1px solid #b9ad9677;background:transparent;color:inherit;padding:8px 0;font-size:14px;cursor:pointer}
.li-stage-footer .li-replay{display:none}
.li-opening[data-complete="true"] .li-scroll-cue,.li-opening[data-complete="true"] .li-skip{display:none}
.li-opening[data-complete="true"] .li-stage-footer{justify-content:center}
.li-opening[data-complete="true"] .li-replay{display:block}
@keyframes li-pulse{0%,20%{transform:translateX(-100%)}70%,100%{transform:translateX(100%)}}
@media(max-width:700px){.li-stage-heading{left:24px;right:24px;top:24px}
.li-stage-heading p{font-size:13px}
.li-stage-footer{left:24px;right:24px;bottom:25px;font-size:13px}
.li-stage-footer button{font-size:13px}
.li-scroll-cue{gap:10px}
.li-cue-line{width:25px}}
@media(prefers-reduced-motion:reduce){.li-opening{height:auto}
.li-stage{position:relative;height:100svh;min-height:560px}
.li-envelope,.li-table-shadow,.li-stage-heading p,.li-scroll-cue,.li-skip,.li-replay{display:none!important}
.li-cue-line i{animation:none}}
.li-opening[data-complete="true"] .li-card{will-change:auto}
.li-paper:after{background-image:var(--li-paper-surface);background-size:680px 400px;background-repeat:repeat;opacity:.82;mix-blend-mode:multiply}
.li-flap-front{background:#f4f0e5;border-top:1px solid #fffdf4}
.li-left{background:linear-gradient(100deg,#e9e4d7,#ece7da)}
.li-right{background:linear-gradient(260deg,#f1ece0,#ece7db)}
.li-pocket{background:#f1ecdf;box-shadow:inset 0 -1px 0 #cfc6b5}
.li-back{filter:drop-shadow(0 1px 1px #554b3826) drop-shadow(4px 7px 8px #554b381c)}
.li-pocket-shadow{opacity:.07}
.li-seams{opacity:.35}
.li-front{filter:drop-shadow(0 0 .6px #7d6840) drop-shadow(0 1px 1px #604c2c33)}
.li-stage-heading,.li-envelope-imprint{visibility:hidden}
.li-card h2{font-size:36px;letter-spacing:0}
.li-card-message>p{font-size:15.5px;line-height:1.55;max-width:240px;margin:0 auto}
.li-card-signature{font-size:11px;letter-spacing:0}
.li-opening{height:460svh}
.li-vellum{position:absolute;left:-4px;top:-4px;width:408px;height:628px;z-index:9;perspective:1100px;transform-style:preserve-3d;pointer-events:none}
.li-vellum-flat,.li-vellum-strip{background:rgba(247,245,237,.88);backdrop-filter:blur(.6px);-webkit-backdrop-filter:blur(.6px)}
.li-vellum-flat{position:absolute;inset:0;box-shadow:0 1px 2px #6c61491a;border:1px solid #ddd8cb55}
.li-vellum-strip{position:absolute;top:0;left:0;height:628px;overflow:hidden;transform-origin:50% 50%;backface-visibility:visible;will-change:transform}
.li-vellum-art{position:absolute;top:0;width:408px;height:628px;color:#4b483f;text-align:center}
.li-vellum-art img{position:absolute;left:146px;top:298px;width:116px;height:auto;opacity:.8}
.li-vellum-art span{position:absolute;top:347px;left:0;width:100%;font-size:10.5px;line-height:1.4;font-weight:400;letter-spacing:0}
.li-vellum-fold-shadow{position:absolute;top:0;height:100%;width:70px;z-index:8;background:linear-gradient(90deg,transparent,#50483120,transparent);pointer-events:none}
@media(prefers-reduced-motion:reduce){.li-vellum,.li-vellum-fold-shadow{display:none}}
.li-paper:after{background-size:cover;background-repeat:no-repeat}
.li-card-stock:after{background-image:var(--li-paper-texture);opacity:.28}
.li-vellum-flat,.li-vellum-strip{backdrop-filter:none;-webkit-backdrop-filter:none}
.li-vellum-strip{background:#f4f1e9}
.li-card-wordmark{background:url("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTAwJSIgaWQ9IkxheWVyXzEiIGRhdGEtbmFtZT0iTGF5ZXIgMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgMTY1LjQzIDQ1LjkiPgogIDxkZWZzPgogICAgPHN0eWxlPgogICAgICAuY2xzLTEgewogICAgICAgIGZpbGw6IGN1cnJlbnRDb2xvcjsKICAgICAgfQogICAgPC9zdHlsZT4KICA8L2RlZnM+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMy4zNiw1LjQ1aDMuODV2MjcuNDhsLTEuNDQtMS40MWgxNC4yNnYzLjA5SDMuMzZWNS40NVoiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik0yNi4zOCwzMy42OXEtMi41MS0xLjQxLTMuOTMtMy45M3QtMS40Mi01LjczLDEuNC01LjYsMy44Ny0zLjg5LDUuNTQtMS40LDUuNDMsMS41LDMuNDksNC4wMywxLjA2LDUuNTJoLTE5LjE1di0yLjMyaDE2Ljk4bC0xLjQ0LDEuMzZxLjA0LTIuMi0uNjYtMy45Ni0uNy0xLjc3LTIuMTYtMi43OS0xLjQ2LTEuMDItMy41NS0xLjAyLTIuMDQsMC0zLjY4LDEuMDItMS42NCwxLjAyLTIuNTgsMi45My0uOTUsMS45LS45NSw0LjQ2LDAsMi40OSwxLjAzLDQuMzcsMS4wMiwxLjg4LDIuOCwyLjksMS43OCwxLjAzLDQuMDIsMS4wMiwyLjQ5LDAsNC40OS0xLjE2LDItMS4xNiwzLjI5LTMuMTZsMS42NC45MnEtLjYsMS41Mi0xLjk2LDIuOTgtMS4zNywxLjQ3LTMuNDMsMi40MS0yLjA2Ljk0LTQuNTUuOTRRMjguODgsMzUuMDksMjYuMzgsMzMuNjlaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNTUuODQsNS40NWgzLjg0djI5LjE2aC0zLjg0VjUuNDVaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNjUuODUsMTMuNjJoMy40NHY0LjMzbC0uNTYtLjg1cTEuMTItMS44NCwzLjA1LTIuOXQ0LjUyLTEuMDZxMi4yNSwwLDQuMDEuODQsMS43Ni44NCwyLjgyLDIuNzIsMS4wNiwxLjg5LDEuMDYsNC44NXYxMy4wNmgtMy42NHYtMTIuNjZxMC0yLS42LTMuMzItLjYtMS4zMy0xLjc0LTEuOTctMS4xNC0uNjQtMi43OS0uNjQtMS45MiwwLTMuMjQuODItMS4zMi44Mi0yLDIuMTctLjY5LDEuMzQtLjY5LDIuOTR2MTIuNjZoLTMuNjRWMTMuNjJaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNODcuMjgsMTMuNjJoMy44OWw3LjUzLDE5LjU5aC0yLjA5bDcuNTMtMTkuNTloMy4yMWwtOC40NSwyMC45OWgtMy4xN0w4Ny4yOCwxMy42MloiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik0xMTEuNDEsOC43OXEtLjY2LS42Ni0uNjYtMS42MnQuNjYtMS42MiwxLjYyLS42NiwxLjYzLjY2LjY2LDEuNjItLjY2LDEuNjItMS42My42NlQxMTEuNDEsOC43OVpNMTExLjE5LDEzLjYyaDMuNjV2MjAuOTloLTMuNjVWMTMuNjJaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMTIzLjcxLDMzLjM3cS0xLjYyLTEuNzItMS42Mi00LjYxdi0xNC4wNmwxLjY0LDEuNjRoLTUuMDl2LTEuODRsMS4zMi0uMjRxMS4zMy0uMjQsMi4wMS0xLjAydC45Mi0yLjQ2bC4zNi0yLjUzaDIuNDh2Ni42MWwtMS42NC0xLjI0aDguNjV2Mi43MmgtOC42NWwxLjY0LTEuMjR2MTMuNXEwLDEuODQuOTgsMi44Ni45OCwxLjAzLDIuNzEsMS4wMi44NCwwLDEuNzItLjE5Ljg4LS4yMSwxLjY4LS41M2wuMzIsMi4wOXEtLjkyLjU2LTIuMjYuOS0xLjM0LjM0LTIuNzUuMzRRMTI1LjMzLDM1LjA5LDEyMy43MSwzMy4zN1oiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik0xNDAuNDUsMzMuNjlxLTIuNS0xLjQxLTMuOTItMy45M3QtMS40My01LjczLDEuNDEtNS42LDMuODYtMy44OSw1LjU1LTEuNCw1LjQzLDEuNSwzLjQ4LDQuMDMsMS4wNiw1LjUyaC0xOS4xNHYtMi4zMmgxNi45OGwtMS40NCwxLjM2cS4wNC0yLjItLjY2LTMuOTYtLjctMS43Ny0yLjE3LTIuNzktMS40Ni0xLjAyLTMuNTQtMS4wMi0yLjA0LDAtMy42OSwxLjAyLTEuNjQsMS4wMi0yLjU4LDIuOTMtLjk0LDEuOS0uOTQsNC40NiwwLDIuNDksMS4wMiw0LjM3LDEuMDIsMS44OCwyLjgxLDIuOSwxLjc4LDEuMDMsNC4wMiwxLjAyLDIuNDgsMCw0LjQ5LTEuMTYsMi0xLjE2LDMuMjgtMy4xNmwxLjY0LjkycS0uNiwxLjUyLTEuOTYsMi45OC0xLjM2LDEuNDctMy40MiwyLjQxLTIuMDcuOTQtNC41NS45NFExNDIuOTYsMzUuMDksMTQwLjQ1LDMzLjY5WiIvPgogIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTE2MC4xNCwzNC4zM3EtLjY4LS42OC0uNjgtMS42NHQuNjgtMS42MywxLjY0LS43LDEuNjQuNy42OCwxLjYzLS42OCwxLjY0LTEuNjQuNjhUMTYwLjE0LDM0LjMzWiIvPgo8L3N2Zz4=") center no-repeat;background-size:92px auto;color:transparent;text-shadow:none;opacity:.65}
/* Additional unwrap interval; the selected paper styles remain untouched. */
.li-opening{height:576.1svh}
@media(prefers-reduced-motion:no-preference){.li-opening{height:calc(400svh + 130svh)}}
.li-ribbon-canvas{position:absolute;inset:0;width:100%;height:100%;z-index:8;pointer-events:none}
@media(prefers-reduced-motion:reduce){.li-opening{height:auto}.li-ribbon-canvas{display:none}}

/* Only the tabletop and controls follow the host theme; the stationery stays ivory. */
.li-opening{--li-stage-center:#faf9f0;--li-stage-edge:#f5f3e8}
.li-opening[data-li-ready="false"] .li-stage > *{visibility:hidden}
.li-opening[data-li-theme="dark"]{--li-stage-center:#302e2a;--li-stage-edge:#1b1b19;background:#1b1b19;color:#e9e2d5}
.li-opening[data-li-theme="dark"] .li-stage-footer{color:#d6ccba}
.li-opening[data-li-theme="dark"] .li-stage-footer button{border-bottom-color:#8c806c}
.li-opening[data-li-theme="dark"] .li-cue-line{background:#605848}
.li-opening[data-li-theme="dark"] .li-cue-line i{background:#d0bea0}
.li-opening[data-li-theme="dark"] .li-stage:after{opacity:.06}
.li-opening[data-li-theme="dark"] button:focus-visible{outline-color:#d4bd96}
.li-card-photo{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover}
.li-shop{display:none;color:#6b5a3c;text-decoration:none;border-bottom:1px solid #C5A059;padding-bottom:2px;letter-spacing:.06em;font-size:14px}
.li-opening[data-complete="true"] .li-shop{display:inline-block}
.li-opening .li-stage{background:transparent!important}
.li-stage-heading,.li-stage-footer{display:none!important}
.li-envelope-imprint{visibility:visible!important;font-size:15px!important;letter-spacing:.14em!important;white-space:nowrap}
.li-opening .li-stage:after{display:none}
.li-opening{background:transparent!important}
.li-stage-heading>span{font-family:"WindSong",cursive;font-size:30px;letter-spacing:0;color:#54402F}
.li-envelope-paper{background:linear-gradient(120deg,#ead9bd,#dcc8a4 100%)!important}
.li-flap-front{background:linear-gradient(160deg,#f3e7d0 1%,#ecdcc0 46%,#e4d1b0 100%)!important}
.li-left{background:linear-gradient(100deg,#eadbc0,#d8c4a0)!important}
.li-right{background:linear-gradient(260deg,#f0e3cb,#ddcaa7)!important}
.li-pocket{background:linear-gradient(160deg,#f4e8d2,#e8d8bb 70%)!important}


.li-seal{position:absolute;left:50%;top:190px;width:122px;height:122px;transform:translateX(-50%) translateZ(1px);backface-visibility:hidden;-webkit-backface-visibility:hidden;z-index:3;filter:drop-shadow(0 3px 3px rgba(70,45,10,.4))}
.li-envelope-paper,.li-left,.li-right,.li-pocket,.li-flap-front{background:linear-gradient(rgba(255,250,240,.3),rgba(255,250,240,.3)),url("/assets/li/lace.jpg") 0 0/300px auto!important}
.li-envelope-paper:after,.li-left:after,.li-right:after,.li-pocket:after,.li-flap-front:after{opacity:.1!important}
.li-envelope-imprint{left:50%!important;right:auto!important;transform:translateX(-50%);bottom:30px!important;padding:7px 18px;background:#f8f1e2;border:1px solid #C5A059;color:#6b5230!important;text-shadow:none!important;font-size:13px!important}
.li-opening .li-stage{top:84px!important;height:calc(100svh - 84px)!important}
.li-opening{margin-bottom:0}
@media(max-width:860px){.li-opening .li-stage{top:62px!important;height:calc(100svh - 62px)!important}}

.li-envelope-imprint{display:none!important}
.li-flap-edge{position:absolute;left:0;top:0;width:680px;height:340px;overflow:visible;transform:translateZ(.5px);backface-visibility:hidden;-webkit-backface-visibility:hidden;pointer-events:none;z-index:2}
.li-sub{position:absolute;left:0;right:0;top:20px;text-align:center;z-index:12;pointer-events:none;transform:translateY(-100%);will-change:opacity;line-height:1}
.li-sub .a{display:block;font-family:Montserrat,ui-sans-serif,system-ui,sans-serif;font-weight:300;text-transform:uppercase;letter-spacing:.22em;padding-left:.22em;color:#1D1A17;font-size:clamp(12px,1.1vw,16px);line-height:1.3}
.li-sub .b{display:block;margin-top:.35em;font-family:'Instrument Serif',Georgia,serif;font-weight:400;text-transform:uppercase;letter-spacing:.07em;color:#1D1A17;font-size:clamp(22px,2.4vw,34px);line-height:1.1}
@font-face{font-family:'Instrument Serif';font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-ext-400-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+1E00-1E9F}
@font-face{font-family:'Instrument Serif';font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-400-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+2000-206F}
@font-face{font-family:'WindSong';font-weight:400;font-display:swap;src:url(/fonts/windsong-latin-400-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+2000-206F}
@font-face{font-family:'Montserrat';font-weight:500;font-display:swap;src:url(/fonts/montserrat-latin-ext-500-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+1E00-1E9F}
@font-face{font-family:'Montserrat';font-weight:500;font-display:swap;src:url(/fonts/montserrat-latin-500-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+2000-206F}
@media(max-width:860px){.li-sub .a{font-size:clamp(11px,3vw,14px)}.li-sub .b{font-size:clamp(20px,5.2vw,26px)}}
.li-seal{width:96px;height:96px;top:262px}
.li-envelope-paper,.li-left,.li-right,.li-pocket,.li-flap-front,.li-liner,.li-flap-inside{-webkit-mask:radial-gradient(circle,#000 13.4px,transparent 14px) 0 0/27px 27px repeat-x,radial-gradient(circle,#000 13.4px,transparent 14px) 0 100%/27px 27px repeat-x,radial-gradient(circle,#000 13.4px,transparent 14px) 0 0/27px 27px repeat-y,radial-gradient(circle,#000 13.4px,transparent 14px) 100% 0/27px 27px repeat-y,linear-gradient(#000,#000) 50% 50%/calc(100% - 22px) calc(100% - 22px) no-repeat;mask:radial-gradient(circle,#000 13.4px,transparent 14px) 0 0/27px 27px repeat-x,radial-gradient(circle,#000 13.4px,transparent 14px) 0 100%/27px 27px repeat-x,radial-gradient(circle,#000 13.4px,transparent 14px) 0 0/27px 27px repeat-y,radial-gradient(circle,#000 13.4px,transparent 14px) 100% 0/27px 27px repeat-y,linear-gradient(#000,#000) 50% 50%/calc(100% - 22px) calc(100% - 22px) no-repeat}
`,og='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="2048" height="1201" viewBox="0 0 2048 1201"><defs><filter id="grain" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="linear" slope="2.4" intercept="-1.37"/><feFuncG type="linear" slope="2.4" intercept="-1.37"/><feFuncB type="linear" slope="2.4" intercept="-1.37"/></feComponentTransfer></filter></defs><image width="2048" height="1201" filter="url(#grain)" xlink:href="__PAPER_JPEG__"/></svg>',Ka;function lg(){return Ka||(Ka=(async()=>{let n=await fetch(ss.paperColor,{mode:"cors"});if(!n.ok)throw new Error(`Paper texture failed to load (${n.status}).`);let t=await n.arrayBuffer(),e=await new Promise((r,a)=>{let o=new FileReader;o.onload=()=>r(String(o.result)),o.onerror=()=>a(o.error||new Error("Paper texture could not be read.")),o.readAsDataURL(new Blob([t],{type:"image/jpeg"}))}),i=og.replace("__PAPER_JPEG__",e),s=URL.createObjectURL(new Blob([i],{type:"image/svg+xml"}));try{let r=new Image;return r.src=s,await r.decode(),s}catch(r){throw URL.revokeObjectURL(s),r}})().catch(n=>{throw Ka=void 0,n})),Ka}var{SCROLL_EXTENSION:Al,authoredClock:cg,scrollClock:ug}=(()=>{let t=.1637489716078054,e=.245,i=e-t,s=i+.035;function r(o){if(o<=t)return o;if(o>=e+.035)return o-.035;let c=(o-t)/s;return t+i*c+.035*c*(1-c)*(1-2*c)}function a(o){if(o<=t)return o;if(o>=e)return o+.035;let c=t,l=e+.035;for(let h=0;h<32;h++){let f=(c+l)/2;r(f)<o?c=f:l=f}return(c+l)/2}return{SCROLL_EXTENSION:.035,authoredClock:r,scrollClock:a}})(),{applyRibbonWithdrawal:hg}=(()=>{let n=h=>Math.max(0,Math.min(1,h)),t=(h,f,u)=>{let d=n((u-h)/(f-h));return d*d*(3-2*d)},e=new _,i=new _,s=new _,r=new _,a=new _,o=new Ge;function c(h,f,u){let d=h.x,g=h.y,y=h.z;if(u.set(0,0,0),f<=.72)return u;let p=n((d+1.38)/4.8);if(p<=0||p>=1)return u;let m=t(-.1,.025,y),T=1-t(.18,.45,Math.abs(g+.2)),R=t(.72,.88,f),A=-1.38+4.8*t(.725,.875,f),b=.35+.65*t(d-.85,d+.85,A),E=Math.pow(Math.sin(Math.PI*p),2)*m*T*R*b;return u.set(-.055*E,-.42*E,.46*E),u}function l(h,f,u,d){d<=.72||(e.copy(f),s.copy(h).addScaledVector(e,5e-4),r.copy(h).addScaledVector(e,-5e-4),c(s,d,s),c(r,d,r),i.copy(e).addScaledVector(s.sub(r),1e3).normalize(),c(h,d,a),h.add(a),o.setFromUnitVectors(e,i),u.applyQuaternion(o).normalize(),f.copy(i))}return{applyRibbonWithdrawal:l}})(),{createRibbonStrips:dg}=(()=>{let a=R=>Math.max(0,Math.min(1,R)),o=(R,A,b)=>{let E=a((b-R)/(A-R));return E*E*(3-2*E)},c=(R,A,b)=>R+(A-R)*b,l=[0,0,1],h=[0,0,-1],f=[];function u(R,A,b,E=0,M=0,S=l){f.push({p:new _(R,A,b),roll:E,fold:M,n:new _(...S)})}function d(R,A,b,E=0,M=0){u(-1.7+R,-.2+A,b,E,M)}d(-.43,-.95,.065,-.25),d(-.37,-.74,.065,-.15),d(-.24,-.48,.18,.15,.12),d(-.08,-.15,.19,.5,.6),d(.08,-.08,.15,.55,.65),d(.38,-.09,.14,.24,.12),d(.7,-.02,.2,.4),d(.84,.18,.3,1.15),d(.79,.37,.24,2.45),d(.56,.39,.18,2),d(.32,.24,.18,1.1,.12),d(.03,.01,.16,.5,.6),d(.04,-.015,.09,.15,.3),d(.32,0,.045),u(2.8,-.2,.043),u(3.25,-.2,.043),u(3.39,-.2,.043),u(3.411,-.2,.005,0,0,[.7,0,.7]),u(3.416,-.2,-.045,0,0,[1,0,0]),u(3.408,-.2,-.105,0,0,[.6,0,-.8]),u(3.28,-.2,-.13,0,0,h),u(2.9,-.2,-.13,0,0,h),u(1.8,.55,-.13,0,0,h),u(-.7,1.65,-.13,0,0,h),u(-1.7,1.94,-.13,0,0,h),u(-1.7,2.16,-.13,0,0,h),u(-1.7,2.208,-.1,0,0,[0,.6,-.8]),u(-1.7,2.216,-.045,0,0,[0,1,0]),u(-1.7,2.211,.015,0,0,[0,.6,.8]),u(-1.7,2.19,.036),u(-1.7,1.93,.036),u(-1.7,1.2,.036),u(-1.7,-.2,.036),u(-1.7,-1.4,.036),u(-1.7,-2.1,.036),u(-1.7,-2.19,.036),u(-1.7,-2.211,.015,0,0,[0,-.6,.8]),u(-1.7,-2.216,-.045,0,0,[0,-1,0]),u(-1.7,-2.208,-.1,0,0,[0,-.6,-.8]),u(-1.7,-2.16,-.13,0,0,h),u(-1.7,-1.93,-.13,0,0,h),u(-2.65,-1.05,-.13,0,0,h),u(-3.14,-.2,-.13,0,0,h),u(-3.32,-.2,-.13,0,0,h),u(-3.408,-.2,-.105,0,0,[-.6,0,-.8]),u(-3.416,-.2,-.045,0,0,[-1,0,0]),u(-3.411,-.2,.005,0,0,[-.7,0,.7]),u(-3.39,-.2,.043),u(-3.15,-.2,.043),u(-1.7-.4,-.2,.043),u(-1.7-.12,-.2-.01,.08,.2,.2),d(-.06,-.12,.1,.05,.3),d(-.04,-.16,.18,.05,.25),d(.015,-.11,.3,.06,.25),d(.025,.09,.3,.06,.22),d(-.01,.145,.2,.05,.2),d(-.045,.11,.085,.15,.35),d(-.12,0,.1,.35,.5),d(-.38,-.09,.22,.35,.1),d(-.68,-.04,.27,.75),d(-.86,.14,.25,1.6),d(-.79,.33,.18,2.55),d(-.58,.35,.14,2.85),d(-.31,.2,.12,2.95,.1),d(-.06,.02,.11,2.55,.55),d(.05,-.15,.15,1,.55),d(.19,-.37,.15,.2,.12),d(.38,-.69,.09,-.25),d(.46,-.92,.095,-.6);function g(R=0,A=0,b=0){let E=f.map(ut=>({...ut,p:ut.p.clone(),n:ut.n.clone()}));E[4].p.z=c(E[4].p.z,.12,b);for(let ut=5;ut<=10;ut++){let Zt=[.72,1,1,1,1,.75][ut-5],ot=R*Zt;E[ut].p.x=-1.7+.12+(E[ut].p.x- -1.7-.12)*(1-.34*ot),E[ut].p.y=-.2+.025+(E[ut].p.y- -.2-.025)*(1-.25*ot),E[ut].p.z=.11+(E[ut].p.z-.11)*(1-.2*ot),E[ut].fold*=1-.35*R}for(let ut=51;ut<=57;ut++){let Zt=Math.sin((ut-50)/8*Math.PI);E[ut].p.z+=.075*A*Zt,E[ut].p.y+=.045*A*Zt*(ut<54?-1:1),E[ut].fold*=1-.7*A}for(let ut=58;ut<=64;ut++){let Zt=Math.sin((ut-57)/8*Math.PI),ot=A*Zt;E[ut].p.x=-1.7-.1+(E[ut].p.x- -1.7+.1)*(1-.21*ot),E[ut].p.y=-.2+.015+(E[ut].p.y- -.2-.015)*(1-.3*ot),E[ut].p.z=.065+(E[ut].p.z-.065)*(1-.55*ot),E[ut].roll*=1-.25*ot,E[ut].fold*=1-.55*ot}let M=new ws(E.map(ut=>ut.p),!1,"centripetal");M.arcLengthDivisions=6e3;let S=M.getLength(),O=[],C=[],L=[],U=[],F=[],N=new _,H=new _,Y=new Ge,k=new _;for(let ut=0;ut<=3600;ut++){let Zt=ut/3600,ot=M.getUtoTmapping(Zt),vt=M.getPoint(ot),At=M.getTangent(ot).normalize(),Mt=ot*(f.length-1),zt=Math.min(f.length-2,Math.floor(Mt)),Ut=Mt-zt,Kt=E[zt].n.clone().lerp(E[zt+1].n,Ut).normalize(),qt=new _().crossVectors(Kt,At);ut&&(Y.setFromUnitVectors(H,At),k.copy(N).applyQuaternion(Y)),qt.lengthSq()<.015&&qt.copy(ut?k:new _(1,0,0)),qt.normalize(),ut&&qt.dot(k)<0&&qt.negate(),N.copy(qt),H.copy(At),O.push(vt),C.push(qt),F.push(At),L.push(c(E[zt].roll,E[zt+1].roll,Ut)),U.push(c(E[zt].fold,E[zt+1].fold,Ut))}let it=O[0],B=F[0].clone().negate(),G=it.clone().addScaledVector(B,2);G.z=Math.max(it.z,G.z);let Z=new Xn(it.clone(),G,new _(-9,-5,.2),new _(-S-64,-14,.26));Z.arcLengthDivisions=4e3;let st=M.getLengths(),Dt=st[Math.round(M.arcLengthDivisions*13/(f.length-1))],W=st[Math.round(M.arcLengthDivisions*4/(f.length-1))],ht=st[Math.round(M.arcLengthDivisions*51/(f.length-1))],gt=st[Math.round(M.arcLengthDivisions*57/(f.length-1))],Pt=st[Math.round(M.arcLengthDivisions*57/(f.length-1))],mt=st[Math.round(M.arcLengthDivisions*65/(f.length-1))];return{length:S,points:O,sides:C,rolls:L,folds:U,tangents:F,releaseLength:Dt,bightStartLength:W,collarStartLength:ht,collarEndLength:gt,leftLoopStartLength:Pt,leftLoopEndLength:mt,exitCurve:Z,exitLength:Z.getLength()}}let y=g(),p=y.length;class m extends fn{constructor(A){super(),this.controls=A}getPoint(A,b=new _){let E=1-A,M=this.controls;return b.set(0,0,0).addScaledVector(M[0],E*E*E*E).addScaledVector(M[1],4*E*E*E*A).addScaledVector(M[2],6*E*E*A*A).addScaledVector(M[3],4*E*A*A*A).addScaledVector(M[4],A*A*A*A)}}function T(R){let A=new hi;A.name="one-continuous-cross-wrap";let b=new ni,E=new ke(new Float32Array(1281*21*3),3),M=new ke(new Float32Array(1281*21*2),2);E.setUsage(Xa),b.setAttribute("position",E),b.setAttribute("uv",M);let S=[];for(let ot=0;ot<1280;ot++)for(let vt=0;vt<20;vt++){let At=ot*21+vt,Mt=At+20+1;S.push(At,Mt,At+1,At+1,Mt,Mt+1)}b.setIndex(S);for(let ot=0;ot<=1280;ot++)for(let vt=0;vt<=20;vt++)M.setXY(ot*21+vt,ot/1280*p,vt/20*.235);let O=new de(b,R);O.name="single-material-ribbon",O.castShadow=!0,O.receiveShadow=!0,O.frustumCulled=!1,A.add(O);let C=new _,L=new _,U=new _,F=new _,N=new _,H=new Float64Array(21),Y=new Float64Array(21),k=-1,it=-1,B=!1,G=y,Z=0,st=new _(-.9,-.435,0).normalize(),Dt=.72,W=null,ht=0;function gt(ot,vt=G){let At=a(ot/vt.length)*3600,Mt=Math.min(3599,Math.floor(At)),zt=At-Mt;return{p:vt.points[Mt].clone().lerp(vt.points[Mt+1],zt),t:vt.tangents[Mt].clone().lerp(vt.tangents[Mt+1],zt).normalize(),s:vt.sides[Mt].clone().lerp(vt.sides[Mt+1],zt).normalize(),roll:c(vt.rolls[Mt],vt.rolls[Mt+1],zt),fold:c(vt.folds[Mt],vt.folds[Mt+1],zt)}}function Pt(ot,vt,At){if(ot<1e-7)return null;let Mt=gt(vt),zt=gt(G.bightStartLength),Ut=new _(-1.7-.03,-.2-.1,.11),Kt=new _(-1.7-.15,-.2-.23,.12),qt=new _(-.93,-.37,0).normalize(),Ie=new _(-.45,-.89,0).normalize(),jt=Mt.p.distanceTo(Ut),Me=Ut.clone().sub(Mt.p).normalize(),ie=o(-.1,.8,Mt.t.dot(Me)),oe=Math.max(Math.min(.18,jt*.28),.24*ie);At>.535&&Mt.t.z<0&&(oe=Math.min(oe,.04/-Mt.t.z));let P=Mt.p.clone().addScaledVector(Mt.t,-oe);P.z=Math.max(.07,P.z);let me=Mt.p.clone().lerp(Ut,.42);me.z+=(.5-.25*o(.535,.565,At))*ie;let ne=new m([Mt.p.clone(),P,me,Ut.clone().addScaledVector(qt,-oe),Ut.clone()]);ne.arcLengthDivisions=500;let xt=Ut.clone().addScaledVector(qt,.05);xt.z=.1;let tt=Kt.clone().addScaledVector(Ie,-.045);tt.z=.1;let Bt=new Xn(Ut.clone(),xt,tt,Kt.clone());Bt.arcLengthDivisions=300;let pt=jt<.003?0:ne.getLength(),Rt=Bt.getLength(),v=Math.max(.001,ot-pt-Rt),x=G.points[0].clone();x.z+=.14*o(.02,.28,At);let z=Mt.p.clone().sub(x),et=z.dot(st),J=Math.max(0,z.lengthSq()-et*et),ct=Math.max(0,et+Math.sqrt(Math.max(0,ot*ot-J)))*(.82+.12*o(.5,.66,At)),Q=x.clone().addScaledVector(st,ct),K=Math.min(.36,v*.2),ft=Kt.clone().lerp(Q,.45);function w(Yt){let he=Kt.clone().addScaledVector(Ie,K*Yt),Ae=Q.clone().addScaledVector(st,-K*Yt),Ye=ft.clone();Ye.z+=Math.min(.18,v*.12)*Yt;let sn=new m([Kt.clone(),he,Ye,Ae,Q.clone()]);return sn.arcLengthDivisions=180,sn}let $=Math.max(v,w(.12).getLength()),q=.12,lt=1,at;for(;w(lt).getLength()<$&&lt<8;)lt*=1.5;for(let Yt=0;Yt<20;Yt++){let he=(q+lt)/2;at=w(he),at.getLength()<$?q=he:lt=he}at=w((q+lt)/2),at.arcLengthDivisions=800,at.updateArcLengths();let dt=at.getLength(),Nt=pt+Rt+dt,kt=[],nt=[],wt=[],Wt=new Ge,Et=Mt.t.clone(),re=Mt.s.clone().applyAxisAngle(Mt.t,Mt.roll),ue=640;for(let Yt=0;Yt<=ue;Yt++){let he=Yt/ue*Nt,Ae,Ye;he<pt?(Ae=ne,Ye=he/pt):he<pt+Rt?(Ae=Bt,Ye=(he-pt)/Rt):(Ae=at,Ye=(he-pt-Rt)/dt);let sn=Ae.getPointAt(a(Ye)),Bi=Ae.getTangentAt(a(Ye)).negate().normalize(),An=re.clone();Yt&&(Wt.setFromUnitVectors(Et,Bi),An.applyQuaternion(Wt).normalize()),kt.push(sn),nt.push(An),wt.push(Bi),re=An,Et=Bi}let Qe=null,Ui=new _,rs=new _;for(let Yt=0;Yt<=ue;Yt++){if(Ui.crossVectors(new _(0,0,1),wt[Yt]),Ui.lengthSq()<1e-6)continue;Ui.normalize();let he=Math.atan2(wt[Yt].dot(rs.crossVectors(nt[Yt],Ui)),nt[Yt].dot(Ui));if(Qe!==null){for(;he-Qe>Math.PI;)he-=Math.PI*2;for(;he-Qe<-Math.PI;)he+=Math.PI*2}Qe=he;let Ae=Yt/ue*Nt;nt[Yt].applyAxisAngle(wt[Yt],he*o(0,Math.max(.02,pt*(.85-.25*o(.535,.565,At))),Ae))}let en=o(0,.08,At),nn=[];for(let Yt=0;Yt<=ue;Yt++){let he=Yt/ue*Nt;if(nn[Yt]=Mt.fold*(1-o(0,Math.max(.02,pt*.8),he)),en<1){let Ae=gt(y.bightStartLength*(1-Yt/ue),y);kt[Yt].lerp(Ae.p,1-en),wt[Yt].lerp(Ae.t,1-en).normalize();let Ye=Ae.s.applyAxisAngle(Ae.t,Ae.roll);nt[Yt].lerp(Ye,1-en),nt[Yt].addScaledVector(wt[Yt],-nt[Yt].dot(wt[Yt])).normalize(),nn[Yt]=c(Ae.fold,nn[Yt],en)}}return{points:kt,sides:nt,tangents:wt,folds:nn,N:ue,length:ot,fold:Mt.fold,head:kt[ue].clone(),connectorLength:pt,throatLength:Rt,drawnLength:dt/Nt*ot,actualLength:Nt,throatIn:Ut.toArray(),throatOut:Kt.toArray()}}function mt(ot){if(ot<-Z){let At=W?W.head:G.points[0];return C.copy(At).addScaledVector(st,-Z-ot),L.copy(st).negate(),U.copy(W?W.sides[W.N]:G.sides[0]),{roll:0,fold:0}}if(W&&ot<ht){let At=ht-ot,Mt=a(At/W.length)*W.N,zt=Math.min(W.N-1,Math.floor(Mt)),Ut=Mt-zt;return C.copy(W.points[zt]).lerp(W.points[zt+1],Ut),L.copy(W.tangents[zt]).lerp(W.tangents[zt+1],Ut).normalize(),U.copy(W.sides[zt]).lerp(W.sides[zt+1],Ut).normalize(),{roll:0,fold:c(W.folds[zt],W.folds[zt+1],Ut)}}let vt=gt(ot);return C.copy(vt.p),L.copy(vt.t),U.copy(vt.s),{roll:vt.roll,fold:vt.fold}}function ut(ot){if(ot>=.08)return;let vt=21,At=p/1280;function Mt(xt,tt){let Bt=[],pt=Math.max(0,Math.floor((Z+xt)/At)),Rt=Math.min(1280,Math.ceil((Z+tt)/At));function v(et,J,rt){let ct=E.getX(et),Q=E.getY(et),K=E.getZ(et),ft=E.getX(J),w=E.getY(J),$=E.getZ(J),q=E.getX(rt),lt=E.getY(rt),at=E.getZ(rt),dt=(w-lt)*(ct-q)+(q-ft)*(Q-lt);Math.abs(dt)<1e-10||Bt.push({ax:ct,ay:Q,az:K,bx:ft,by:w,bz:$,cx:q,cy:lt,cz:at,den:dt,x0:Math.min(ct,ft,q),x1:Math.max(ct,ft,q),y0:Math.min(Q,w,lt),y1:Math.max(Q,w,lt)})}for(let et=pt;et<Rt;et++)for(let J=0;J<20;J++){let rt=et*vt+J,ct=rt+vt;v(rt,ct,rt+1),v(rt+1,ct,ct+1)}let x=new Map,z=.12;for(let et of Bt)for(let J=Math.floor(et.x0/z);J<=Math.floor(et.x1/z);J++)for(let rt=Math.floor(et.y0/z);rt<=Math.floor(et.y1/z);rt++){let ct=J+","+rt,Q=x.get(ct);Q||(Q=[],x.set(ct,Q)),Q.push(et)}return x}let zt=Mt(G.leftLoopStartLength,G.leftLoopEndLength),Ut=Mt(G.collarStartLength,G.collarEndLength);function Kt(xt,tt,Bt){let pt=-1/0,Rt=xt.get(Math.floor(tt/.12)+","+Math.floor(Bt/.12))||[];for(let v of Rt){if(tt<v.x0||tt>v.x1||Bt<v.y0||Bt>v.y1)continue;let x=((v.by-v.cy)*(tt-v.cx)+(v.cx-v.bx)*(Bt-v.cy))/v.den,z=((v.cy-v.ay)*(tt-v.cx)+(v.ax-v.cx)*(Bt-v.cy))/v.den;x>=-1e-7&&z>=-1e-7&&x+z<=1.0000001&&(pt=Math.max(pt,x*v.az+z*v.bz+(1-x-z)*v.cz))}return pt}let qt=Math.floor(.6/At),Ie=Math.ceil((Z+G.bightStartLength+.15)/At),jt=[],Me=.05,ie=.006;for(let xt=qt;xt<=Ie;xt++){let tt=[];for(let x=0;x<=20;x++)tt.push(new _().fromBufferAttribute(E,xt*vt+x));let Bt=tt[20/2].clone(),pt=tt[20].clone().sub(tt[0]),Rt=new _(-pt.y,pt.x,0).normalize(),v=Math.atan2(pt.z,Math.hypot(pt.x,pt.y));jt.push({row:xt,points:tt,centre:Bt,axis:Rt,angle:v,flatten:0,drop:0})}function oe(xt,tt,Bt=!1){let pt=0,Rt=1/0;for(let v=0;v<=20;v++){let x=xt.points[v].clone().sub(xt.centre).applyAxisAngle(xt.axis,xt.angle*tt).add(xt.centre);Rt=Math.min(Rt,x.z);let z=Kt(zt,x.x,x.y);z>-1/0&&Kt(Ut,x.x,x.y)<=x.z+.002&&(pt=Math.max(pt,x.z-z+ie)),Bt&&E.setXYZ(xt.row*vt+v,x.x,x.y,x.z)}return{required:Math.max(0,pt),available:Math.max(0,Rt-Me)}}for(let xt of jt){let tt=oe(xt,0);if(tt.required>tt.available){let Bt=0,pt=1;for(let Rt=0;Rt<12;Rt++){let v=(Bt+pt)/2,x=oe(xt,v);x.required<=x.available?pt=v:Bt=v}xt.flatten=Math.min(1,pt+.015)}}let P=At/.1;for(let xt=1;xt<jt.length;xt++)jt[xt].flatten=Math.max(jt[xt].flatten,jt[xt-1].flatten-P);for(let xt=jt.length-2;xt>=0;xt--)jt[xt].flatten=Math.max(jt[xt].flatten,jt[xt+1].flatten-P);let me=1-o(.06,.08,ot);for(let xt of jt){let tt=oe(xt,xt.flatten*me,!0);xt.drop=tt.required,xt.available=tt.available}let ne=At*.8;for(let xt=1;xt<jt.length;xt++)jt[xt].drop=Math.max(jt[xt].drop,jt[xt-1].drop-ne);for(let xt=jt.length-2;xt>=0;xt--)jt[xt].drop=Math.max(jt[xt].drop,jt[xt+1].drop-ne);for(let xt of jt){let tt=Math.min(xt.drop,xt.available)*me;if(!(tt<=0))for(let Bt=0;Bt<=20;Bt++){let pt=xt.row*vt+Bt;E.setZ(pt,E.getZ(pt)-tt)}}}function Zt(ot=0,vt=16){if(B)return;let At=a(ot);if(At===k&&vt===it)return;k=At,it=vt;let Mt=o(.02,.46,At),zt=o(.48,.7,At);G=At===0?y:g(Mt,zt,o(0,.08,At)),Z=p-G.length,ht=c(G.bightStartLength,G.releaseLength,o(.34,.67,At)),W=At===0?null:Pt(Math.max(0,Z+ht),ht,At);let Ut=(p+vt)*o(Dt,1,At);for(let Kt=0;Kt<=1280;Kt++){let qt=Kt/1280,Ie=qt*p-Ut,{roll:jt,fold:Me}=mt(Ie-Z);hg(C,L,U,At),U.applyAxisAngle(L,jt),F.crossVectors(L,U).normalize(),H[0]=0,Y[0]=0;for(let ie=1;ie<=20;ie++){let oe=(ie-.5)/20,P=.12*Math.sin(oe*Math.PI*2+Ie*.65)*(1-Me),me=.86*Me*Math.sin(oe*Math.PI*4+.4)+P+.07*(oe-.5);H[ie]=H[ie-1]+Math.cos(me)*.235/20,Y[ie]=Y[ie-1]+Math.sin(me)*.235/20}for(let ie=0;ie<=20;ie++){let oe=ie/20,me=45e-5*Math.pow(Math.abs(oe*2-1),8)*(Math.sin(Ie*48+oe*5)+.4*Math.sin(Ie*97));N.copy(C).addScaledVector(U,H[ie]-H[20/2]).addScaledVector(F,Y[ie]-Y[20/2]+me),E.setXYZ(Kt*21+ie,N.x,N.y,N.z)}}ut(At),E.needsUpdate=!0,b.computeVertexNormals(),A.visible=At<.9999,A.userData.ribbonMetrics={progress:At,materialLength:p,width:.235,meshCount:1,freeEnds:2,pull:ht+Ut,tailDistance:p-Ut,guideLength:p,anchoredUntil:Dt,bowReleased:ht>=G.releaseLength-1e-4,heldUntil:Dt,bightStart:Z+Math.max(ht,G.bightStartLength)+Ut,bightEnd:Z+G.releaseLength+Ut,bightLength:Math.max(0,G.releaseLength-Math.max(ht,G.bightStartLength)),freeTailLength:Math.max(0,Z+ht),contraction:Mt,relaxation:zt,connectorLength:W?.connectorLength||0,throatLength:W?.throatLength||0,drawnMaterialEnd:Ut+(W?.drawnLength||0),throatIn:W?.throatIn,throatOut:W?.throatOut}}return Zt(0),{group:A,update:Zt,dispose(){B||(B=!0,b.dispose(),A.clear())}}}return{createRibbonStrips:T}})(),{createRibbonContact:fg}=(()=>{function n(t,e,i,s){let a=new Ce(1536,1536),o=new Ce(1536,1536),c=new Ce(1536,1536,{depthBuffer:!1});for(let p of[a,o,c])p.texture.generateMipmaps=!1;let l=new mn,h=new Ve({uniforms:{castPass:{value:0}},vertexShader:`
      uniform float castPass;varying float height;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);height=p.z;
        vec2 direction=mix(vec2(.12,-.16),vec2(.90,-1.20),castPass);
        vec2 xy=p.xy+direction*max(0.,p.z);
        gl_Position=vec4(xy/vec2(3.4,2.2),clamp(p.z/4.,-.999,.999),1.);
      }`,fragmentShader:`
      uniform float castPass;varying float height;
      void main(){
        if(height<.001)discard;
        float closeShadow=.43*exp(-height*11.);
        float raisedShadow=.36*exp(-height*.90)*smoothstep(.005,.055,height);
        gl_FragColor=vec4(.20,.15,.10,mix(closeShadow,raisedShadow,castPass));
      }`,side:Xe}),f=new Pi,u=new Ve({uniforms:{source:{value:a.texture},direction:{value:new Xt(1/1536,0)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D source;uniform vec2 direction;varying vec2 vUv;void main(){vec4 c=texture2D(source,vUv)*.227027;c+=texture2D(source,vUv+direction*1.384615)*.316216;c+=texture2D(source,vUv-direction*1.384615)*.316216;c+=texture2D(source,vUv+direction*3.230769)*.070270;c+=texture2D(source,vUv-direction*3.230769)*.070270;gl_FragColor=c;}",depthTest:!1,depthWrite:!1}),d=new de(new si(2,2),u);f.add(d);let g=[o,a].map((p,m)=>{let T=new Xi({map:p.texture,transparent:!0,depthWrite:!1,toneMapped:!1}),R=new de(new si(6.8,4.4),T);return R.position.z=.001+m*2e-4,R.renderOrder=m,i.add(R),R});function y(p,m,T){h.uniforms.castPass.value=m,e.overrideMaterial=h,t.setRenderTarget(p),t.render(e,l),e.overrideMaterial=null,u.uniforms.source.value=p.texture,u.uniforms.direction.value.set(T/1536,0),t.setRenderTarget(c),t.render(f,l),u.uniforms.source.value=c.texture,u.uniforms.direction.value.set(0,T/1536),t.setRenderTarget(p),t.render(f,l)}return{update(){let p=t.getRenderTarget(),m=e.overrideMaterial;for(let T of g)T.visible=!1;s.visible=!1;try{y(a,0,1.5),y(o,1,5.5)}finally{e.overrideMaterial=m;for(let T of g)T.visible=!0;s.visible=!0,t.setRenderTarget(p)}},dispose(){a.dispose(),o.dispose(),c.dispose(),h.dispose(),u.dispose(),d.geometry.dispose();for(let p of g)p.geometry.dispose(),p.material.dispose(),i.remove(p)}}}return{createRibbonContact:n}})(),{createVellum:pg}=(()=>{let i=a=>Math.max(0,Math.min(1,a)),s=(a,o,c)=>{let l=i((c-a)/(o-a));return l*l*(3-2*l)};function r({bumpMap:a=null,map:o=null,inkMap:c=null}={}){let l=new si(4.08,6.28,30,54),h=l.getAttribute("position"),f=new Float32Array(h.array);h.setUsage(Xa);let u=new Ve({uniforms:{tScene:{value:null},uResolution:{value:new Xt(1,1)},uHasScene:{value:0},uPaperMap:{value:o},uBump:{value:a},uInkMap:{value:c},uHasPaperMap:{value:o?1:0},uHasBump:{value:a?1:0},uHasInkMap:{value:c?1:0},uPaperColor:{value:new Vt(16776437)},uPeel:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vViewNormal;
      varying float vLift;

      void main() {
        vUv = uv;
        vViewNormal = normalize(normalMatrix * normal);
        vLift = max(position.z, 0.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D tScene;
      uniform sampler2D uPaperMap;
      uniform sampler2D uBump;
      uniform sampler2D uInkMap;
      uniform vec2 uResolution;
      uniform vec3 uPaperColor;
      uniform float uHasScene;
      uniform float uHasPaperMap;
      uniform float uHasBump;
      uniform float uHasInkMap;
      uniform float uPeel;
      varying vec2 vUv;
      varying vec3 vViewNormal;
      varying float vLift;

      vec3 sceneSample(vec2 uv) {
        return texture2D(tScene, clamp(uv, vec2(0.001), vec2(0.999))).rgb;
      }

      void main() {
        vec2 screenUv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
        float raised = clamp(vLift / 2.4, 0.0, 1.0);
        float blurPx = mix(0.35, 1.0, max(raised, uPeel * 0.35));
        vec2 stepUv = vec2(blurPx) / max(uResolution, vec2(1.0));
        vec3 underneath = uPaperColor;

        if (uHasScene > 0.5) {
          // Nine samples, separable-Gaussian weights summing to sixteen.
          underneath = sceneSample(screenUv) * 4.0;
          underneath += sceneSample(screenUv + vec2(stepUv.x, 0.0)) * 2.0;
          underneath += sceneSample(screenUv - vec2(stepUv.x, 0.0)) * 2.0;
          underneath += sceneSample(screenUv + vec2(0.0, stepUv.y)) * 2.0;
          underneath += sceneSample(screenUv - vec2(0.0, stepUv.y)) * 2.0;
          underneath += sceneSample(screenUv + stepUv);
          underneath += sceneSample(screenUv - stepUv);
          underneath += sceneSample(screenUv + vec2(stepUv.x, -stepUv.y));
          underneath += sceneSample(screenUv + vec2(-stepUv.x, stepUv.y));
          underneath /= 16.0;
        }

        float fibre = 0.0;
        if (uHasPaperMap > 0.5) {
          fibre += (dot(texture2D(uPaperMap, vUv).rgb, vec3(0.333333)) - 0.5) * 0.014;
        }
        if (uHasBump > 0.5) {
          fibre += (texture2D(uBump, vUv).r - 0.5) * 0.012;
        }

        vec3 n = normalize(vViewNormal);
        if (!gl_FrontFacing) n = -n;
        vec3 keyLight = normalize(vec3(-0.45, 0.68, 1.0));
        float diffuse = 0.90 + 0.10 * max(dot(n, keyLight), 0.0);
        float paperAmount = clamp(mix(0.76, 0.84, raised) + fibre, 0.74, 0.86);
        vec3 paper = uPaperColor * diffuse + vec3(fibre * 0.35);
        vec3 outgoing = mix(underneath, paper, paperAmount);
        // A gentle diffuse contour keeps the curl legible without glass glare.
        outgoing *= 0.97 + 0.03 * max(dot(n, keyLight), 0.0);
        if (uHasInkMap > 0.5) {
          // Printing belongs to the sheet's UVs, so it follows the curl and
          // stays crisp instead of going through the background blur pass.
          vec4 ink = texture2D(uInkMap, vUv);
          float inkLuma = dot(ink.rgb, vec3(0.2126, 0.7152, 0.0722));
          float inkAlpha = ink.a * (gl_FrontFacing ? 1.0 : 0.65);
          outgoing = mix(outgoing, vec3(inkLuma), clamp(inkAlpha, 0.0, 1.0));
        }
        gl_FragColor = vec4(max(outgoing, vec3(0.0)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!1,side:Xe,depthTest:!0,depthWrite:!0}),d=new de(l,u);d.name="vellum-sheet",d.position.z=.016,d.castShadow=!1,d.receiveShadow=!0,d.frustumCulled=!1;let g=[];for(let F=0;F<h.count;F++){let N=f[F*3],H=f[F*3+1];(Math.abs(Math.abs(N)-4.08/2)<1e-4||Math.abs(Math.abs(H)-6.28/2)<1e-4)&&g.push(F)}g.sort((F,N)=>Math.atan2(f[F*3+1],f[F*3])-Math.atan2(f[N*3+1],f[N*3]));let y=new ni,p=new ke(new Float32Array(g.length*3),3);y.setAttribute("position",p);let m=new Gn({color:11970699,transparent:!0,opacity:.2,depthWrite:!1}),T=new Ss(y,m);T.frustumCulled=!1,d.add(T);let R=Math.cos(Math.PI/8),A=Math.sin(Math.PI/8),b=-A,E=R,M=4.08*.5*R+6.28*.5*A,S=-1,O=!1;function C(F=0,N=0){if(O)return;let H=i(Number.isFinite(F)?F:0);if(H===S)return;S=H,u.uniforms.uPeel.value=H;let Y=s(.015,.87,H),k=s(.49,.97,H),it=M-(M*2+.12)*Y,B=.82+.2*s(.25,.85,H),G=2.55,Z=B*G;for(let st=0;st<h.count;st++){let Dt=st*3,W=f[Dt],ht=f[Dt+1],gt=W*R+ht*A,Pt=W*b+ht*E,mt=Math.max(0,gt-it);if(mt===0){h.setXYZ(st,W,ht,0);continue}let ut=Math.min(mt,Z),Zt=ut/B,ot=mt-ut,vt=it+B*Math.sin(Zt)+ot*Math.cos(G),At=B*(1-Math.cos(Zt))+ot*Math.sin(G);h.setXYZ(st,R*vt+b*Pt,A*vt+E*Pt,At)}h.needsUpdate=!0,g.forEach((st,Dt)=>p.setXYZ(Dt,h.getX(st),h.getY(st),h.getZ(st)+.001)),p.needsUpdate=!0,l.computeVertexNormals(),d.position.set(5.6*k,6.6*k,.016+1.15*k),d.rotation.set(-.07*k,.1*k,-.1*k),d.visible=H<.995}function L(F,N,H){O||(u.uniforms.tScene.value=F,u.uniforms.uHasScene.value=F?1:0,u.uniforms.uResolution.value.set(Math.max(1,N),Math.max(1,H)))}function U(){O||(O=!0,l.dispose(),u.dispose(),y.dispose(),m.dispose())}return C(0,0),{mesh:d,update:C,setBackground:L,dispose:U}}return{createVellum:r}})(),{createVellumMaterials:mg}=(()=>{function t(l){return()=>{l|=0,l=l+1831565813|0;let h=Math.imul(l^l>>>15,1|l);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296}}function e(l,h){let f=document.createElement("canvas");return f.width=l,f.height=h,{canvas:f,context:f.getContext("2d",{alpha:!0})}}async function i(){let l=await fetch(ss.logo);if(!l.ok)throw new Error(`Le Invite logo failed to load (${l.status}).`);let h=(await l.text()).replace(/width="100%"/,'width="165.43" height="45.9"').replaceAll("currentColor","#000000"),f=URL.createObjectURL(new Blob([h],{type:"image/svg+xml"}));try{let u=new Image;return u.src=f,await u.decode(),u}finally{URL.revokeObjectURL(f)}}function s(l,h){let{canvas:f,context:u}=e(660,Math.round(205.39632153860518));return u.drawImage(l,0,0,f.width,f.height),u.globalCompositeOperation="source-in",u.fillStyle=h,u.fillRect(0,0,f.width,f.height),f}function r(l,h,f,u,d){l.drawImage(h,f,u,d,d/3.2133)}function a(){let{canvas:l,context:h}=e(800,1240),f=t(67),u=h.createImageData(800,1240);for(let d=0;d<u.data.length;d+=4){let g=f()*4;u.data[d]=250+g,u.data[d+1]=247+g,u.data[d+2]=234+g,u.data[d+3]=255}h.putImageData(u,0,0);for(let d=0;d<3800;d++){let g=f()*800,y=f()*1240;h.strokeStyle=f()>.5?"rgba(255,255,249,.16)":"rgba(206,192,158,.085)",h.lineWidth=.4+f()*.65,h.beginPath(),h.moveTo(g,y),h.quadraticCurveTo(g+4,y+1,g+1+f()*11,y+(f()-.5)*7),h.stroke()}return l}function o(l,h){let{canvas:f,context:u}=e(1200,1860);return u.scale(3,3),u.textAlign="center",u.textBaseline="alphabetic",u.fillStyle="#1D1A17",(()=>{let fs=100;u.font=`400 ${fs}px WindSong`;let w=u.measureText("Mnjauprrrrr").width;if(w>300){fs=fs*300/w;u.font=`400 ${fs}px WindSong`}u.fillText("Mnjauprrrrr",200,312)})(),u.font="500 21px Montserrat, sans-serif",u.fillStyle="#1D1A17",u.fillText("Jak kao hirur\u0161ki \u010Delik.",200,380),f}async function c(l="Arial, sans-serif"){await Promise.all([document.fonts.load("400 80px WindSong"),document.fonts.load("500 21px Montserrat")]).catch(()=>{});let[,h,f]=await Promise.all([document.fonts.load(`400 24px ${l}`),i(),(async()=>{let g=new Image;return g.crossOrigin="anonymous",g.src=ss.paperBump,await g.decode(),g})()]),u=[],d=(g,y=!1)=>{let p=new dn(g);return p.colorSpace=y?gi:Te,p.wrapS=p.wrapT=ei,p.magFilter=Pe,p.minFilter=di,p.generateMipmaps=!0,p.anisotropy=8,u.push(p),p};return{paperBump:d(f,!0),vellumMap:d(a()),vellumInkMap:d(o(h,l)),dispose(){u.forEach(g=>g.dispose())}}}return{createVellumMaterials:c}})(),{createVellumOverlay:gg}=(()=>{async function n(e){await document.fonts.ready;let i=e.cloneNode(!0),s=[e,...e.querySelectorAll("*")],r=[i,...i.querySelectorAll("*")],a=(d,g,y)=>{let p=getComputedStyle(d,y),m=["display","position","width","height","top","right","bottom","left","box-sizing","margin","padding","border","border-top","border-right","border-bottom","border-left","border-radius","box-shadow","background","background-size","background-repeat","background-position","opacity","mix-blend-mode","z-index","overflow","font-family","font-size","font-weight","font-style","font-kerning","line-height","letter-spacing","color","text-align","text-shadow","text-transform","text-wrap","white-space","flex-direction","justify-content","align-items","gap","max-width","min-width","transform","transform-origin"];for(let T of m)g.style.setProperty(T,p.getPropertyValue(T));return p};s.forEach((d,g)=>{let y=r[g];a(d,y);for(let p of["::before","::after"]){let m=getComputedStyle(d,p);if(m.content==="none"||m.content==="normal")continue;let T=document.createElement("span");a(d,T,p),p==="::before"?y.prepend(T):y.append(T)}}),Object.assign(i.style,{position:"absolute",left:"0px",top:"0px",transform:"none",margin:"0",boxShadow:"none",willChange:"auto"});let o=[];for(let d of document.styleSheets)try{for(let g of d.cssRules)g.type===CSSRule.FONT_FACE_RULE&&o.push(g.cssText)}catch{}let c=new XMLSerializer().serializeToString(i),l=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1860" viewBox="0 0 400 620"><foreignObject width="400" height="620"><div xmlns="http://www.w3.org/1999/xhtml"><style>${o.join(`
`)}</style>${c}</div></foreignObject></svg>`,h=new Image;h.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(l),await h.decode();let f=document.createElement("canvas");f.width=1200,f.height=1860,f.getContext("2d").drawImage(h,0,0);let u=new dn(f);return u.colorSpace=Te,u.anisotropy=8,u}async function t(e){let i=e.querySelector(".li-stage"),s=e.querySelector(".li-card"),[r,a]=await Promise.all([mg(getComputedStyle(e).fontFamily),n(s)]),o;try{o=new Ks({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch(C){throw r.dispose(),a.dispose(),C}o.setPixelRatio(Math.min(devicePixelRatio,2)),o.outputColorSpace=Te,o.toneMapping=js,o.toneMappingExposure=1.1,o.setClearColor(0,0);let c=o.domElement;c.className="li-webgl-vellum",c.setAttribute("aria-hidden","true"),Object.assign(c.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:"2"}),s.after(c);let l=new Pi,h=new Ki(-8,8,4.5,-4.5,.1,60);h.position.z=22;let f=new hi;l.add(f);let u=new Xi({map:a,toneMapped:!1}),d=new de(new si(4,6.2),u);f.add(d);let g=new Ve({uniforms:{peel:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float peel;varying vec2 vUv;void main(){vec2 p=(vUv-.5)*vec2(4.,6.2);float t=smoothstep(.015,.87,peel);float edge=3.09-(6.18+.12)*t;float d=dot(p,vec2(.92388,.38268))-edge;float a=exp(-d*d/.22)*.18*sin(peel*3.14159265);gl_FragColor=vec4(.22,.17,.10,a);}",transparent:!0,depthWrite:!1}),y=new de(new si(4,6.2),g);y.position.z=.007,f.add(y);let p=pg({bumpMap:r.paperBump,map:r.vellumMap,inkMap:r.vellumInkMap});f.add(p.mesh);let m=new Ce(1,1,{depthBuffer:!0}),T=0,R=0,A=null,b=!1;function E(C,L){T=C,R=L,h.left=-C/200,h.right=C/200,h.top=L/200,h.bottom=-L/200,h.updateProjectionMatrix(),o.setSize(C,L,!1);let U=o.getDrawingBufferSize(new Xt);m.setSize(U.x,U.y),p.setBackground(m.texture,U.x,U.y),A?.dispose();let F=document.createElement("canvas");F.width=C,F.height=L;let N=F.getContext("2d");N.save(),N.translate(C*.5,L*.4),N.scale(C,L);let H=N.createRadialGradient(0,0,0,0,0,.6),Y=getComputedStyle(i);H.addColorStop(0,Y.getPropertyValue("--li-stage-center").trim()||"#faf9f0"),H.addColorStop(.7,Y.getPropertyValue("--li-stage-edge").trim()||"#f5f3e8"),N.fillStyle=H,N.fillRect(-.5,-.4,1,1),N.restore(),A=new dn(F),A.colorSpace=Te}function M(C){if(b)return;(C.width!==T||C.height!==R)&&E(C.width,C.height),f.position.set(C.cardX/100,(-R*.06-C.cardY)/100,0),f.rotation.z=-C.angle*Math.PI/180,f.scale.setScalar(C.cardScale),c.style.zIndex=String(C.zIndex),p.update(C.peel,0),g.uniforms.peel.value=C.peel;let L=p.mesh.visible;c.style.visibility=L?"visible":"hidden",L&&(p.mesh.visible=!1,d.visible=!0,l.background=A,o.setRenderTarget(m),o.render(l,h),o.setRenderTarget(null),d.visible=!1,l.background=null,p.mesh.visible=!0,o.render(l,h),e.dataset.vellum="ready")}function S(C){C.preventDefault(),O(),e.dataset.vellum="unavailable"}c.addEventListener("webglcontextlost",S);function O(){b||(b=!0,c.removeEventListener("webglcontextlost",S),p.dispose(),r.dispose(),a.dispose(),A?.dispose(),d.geometry.dispose(),u.dispose(),y.geometry.dispose(),g.dispose(),m.dispose(),o.dispose(),c.remove())}return{render:M,dispose:O}}return{createVellumOverlay:t}})(),{createRibbonOverlay:Mg}=(()=>{function n(e,i){let s=new Ps,r=l=>(l.wrapS=l.wrapT=jn,l.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),l),a=r(s.load(ss.silkNormal,i)),o=r(s.load(ss.silkRoughness,i)),c=r(s.load(ss.silkColor,i));return c.colorSpace=Te,a.repeat.set(.35,.35),o.repeat.copy(a.repeat),c.repeat.copy(a.repeat),{normal:a,rough:o,color:c,dispose(){a.dispose(),o.dispose(),c.dispose()}}}function t(e){let i=e.querySelector(".li-stage"),s=new Ks({alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,2)),s.outputColorSpace=Te,s.toneMapping=Bs,s.toneMappingExposure=.94,s.shadowMap.enabled=!0,s.shadowMap.type=sa,s.setClearColor(0,0);let r=s.domElement;r.className="li-ribbon-canvas",r.setAttribute("aria-hidden","true"),i.append(r);let a=new Pi,o=new hi;a.add(o);let c=new Ki(-8,8,4.5,-4.5,.1,80);c.position.set(0,0,24);let l=new Ja,h=new es(s),f=h.fromScene(l,.04);a.environment=f.texture,a.environmentIntensity=.38,a.environmentRotation.set(.1,.85,-.52),l.dispose(),h.dispose();let u=new Qn(16774633,1.36);u.position.set(-4.5,6,4.2),a.add(u),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-4,right:4,top:3,bottom:-3,near:.1,far:24}),u.shadow.camera.updateProjectionMatrix(),u.shadow.bias=-1e-5,u.shadow.normalBias=.0015,u.shadow.radius=2;let d=new Qn(16054015,.17);d.position.set(4,-2,6),a.add(d);let g,y=!1,p=n(s,()=>{g&&!y&&S(g)}),m=new Cs({color:16773590,emissive:9075294,emissiveIntensity:.55,map:p.color,normalMap:p.normal,normalScale:new Xt(.32,.32),roughnessMap:p.rough,roughness:.35,metalness:0,sheen:.48,sheenColor:new Vt(16774372),sheenRoughness:.46,anisotropy:.88,anisotropyRotation:Math.PI/2,specularIntensity:.66,side:Xe});m.onBeforeCompile=L=>{L.vertexShader=`varying vec2 silkUV;
`+L.vertexShader,L.vertexShader=L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
silkUV=uv;`),L.fragmentShader=`varying vec2 silkUV;
`+L.fragmentShader,L.fragmentShader=L.fragmentShader.replace("#include <map_fragment>",`
#ifdef USE_MAP
vec4 sampledDiffuseColor=texture2D(map,vMapUv);
float fibreLuminance=dot(sampledDiffuseColor.rgb,vec3(.2126,.7152,.0722));
diffuseColor.rgb*=clamp(.91+fibreLuminance*.18+(fibreLuminance-.36)*.60,.90,1.06);
#endif
`),L.fragmentShader=L.fragmentShader.replace("#include <roughnessmap_fragment>",`
float roughnessFactor=roughness;
#ifdef USE_ROUGHNESSMAP
roughnessFactor=.34+.14*texture2D(roughnessMap,vRoughnessMapUv).g;
#endif
`)};let T=dg(m);T.group.position.y=0,o.add(T.group);let R=new de(new si(6.8,4.4),new Xi({colorWrite:!1}));R.renderOrder=-1,o.add(R);let A=fg(s,a,o,R),b=0,E=0,M=-1;function S(L){if(y)return;g=L;let{width:U,height:F,scale:N,angle:H,y:Y,progress:k}=L,it=k<1;r.style.visibility=it?"visible":"hidden",it&&((U!==b||F!==E)&&(b=U,E=F,s.setSize(U,F,!1),c.left=-U/200,c.right=U/200,c.top=F/200,c.bottom=-F/200,c.updateProjectionMatrix()),T.update(k,Math.max(16,U/(100*N)+4)),k!==M&&(o.position.set(0,0,0),o.rotation.set(0,0,0),o.scale.setScalar(1),A.update(),M=k),o.position.set(0,(-E*.06-Y)/100,0),o.rotation.z=-H*Math.PI/180,o.scale.setScalar(N),s.render(a,c),e.dataset.ribbon="ready")}function O(){y||(y=!0,T.dispose(),p.dispose(),m.dispose(),A.dispose(),R.geometry.dispose(),R.material.dispose(),f.dispose(),u.shadow.dispose(),s.dispose(),r.remove())}function C(L){L.preventDefault(),O(),e.dataset.ribbon="unavailable"}return r.addEventListener("webglcontextlost",C),{update:S,dispose(){r.removeEventListener("webglcontextlost",C),O()}}}return{createRibbonOverlay:t}})(),{mountEnvelope:xg}=(()=>{function n(t){let e=t.querySelector(".li-stage"),i=[...t.querySelectorAll(".li-envelope")],s=t.querySelector(".li-flap-layer"),r=t.querySelector(".li-flap"),a=t.querySelector(".li-card"),o=null,c=!1;(window.innerWidth<=860?Promise.reject(new Error("vellum off on phones")):gg(t)).then(B=>{c?B.dispose():(o=B,U())}).catch(B=>{t.dataset.vellum="unavailable",console.error("Vellum could not start",B)});let l=t.querySelector(".li-table-shadow"),h=t.querySelector(".li-scroll-cue"),f=t.querySelector(".li-stage-heading p"),u=t.querySelector(".li-skip"),d=t.querySelector(".li-replay"),g=matchMedia("(prefers-reduced-motion: reduce)"),y=null;try{y=Mg(t)}catch(B){console.error("Ribbon could not start",B)}let p=t.querySelector(".li-sub"),m=()=>g.matches?0:window.innerHeight*1.3,T=0,R=0,A=0,b=0,E=1,M=1,S=(B,G=0,Z=1)=>Math.min(Z,Math.max(G,B)),O=(B,G,Z)=>{let st=S((Z-B)/(G-B));return st*st*(3-2*st)},C=(B,G,Z)=>B+(G-B)*Z;function L(){T=0;{let tt=F(),Bt=e.clientWidth;(tt.h!==A||Bt!==R||Math.abs(tt.z-M)>.01)&&N()}let B=g.matches?1:S(cg((window.scrollY-b)/E/.94)),G=O(.012,.245,B),Z=S((B-.19)/.81),st=O(.08,.28,Z),Dt=O(.28,.48,Z),W=O(.48,.65,Z),ht=O(.72,.91,Z),gt=Math.min(R<700?.88:1.15,R*(R<700?.88:.7)/680,A/(R<700?820:740)),Pt=Math.min(1.04,(R-32)/400,(A-142)/620),mt=b+E*.94*(.9514+Al),ut=b+E*(1+Al)+m()*M-300*M,Zt=S((window.scrollY-mt)/(ut-mt)),ot=O(0,.1,Zt),vt=O(.1,1,Zt),At=26,Mt=Math.min(2.6,(R-40)/400,(A-2*At)/620),zt=Math.max(0,38-(A*.56-560*gt))*st,Ut=zt+(390*Dt+380*W)*gt,Kt=0,qt=`translate(-50%,-50%) translateY(${Ut}px) rotate(${Kt}deg) scale(${gt})`,Ie=1-O(.48,.65,Z);i.forEach(tt=>{tt.style.transform=qt,tt.style.opacity=Ie}),y?.update({width:R,height:A,scale:gt,angle:Kt,y:Ut,progress:G}),r.style.transform=`rotateX(${-178*st}deg)`,p&&(p.style.opacity=String(1-O(0,.3,Z)),p.style.top=`${A*.56-220*gt-50}px`),s.style.zIndex=st<.505?"6":"1",s.style.filter=`drop-shadow(0 0 .7px #7d6840) drop-shadow(0 ${3+7*Math.sin(Math.PI*st)}px ${2+6*Math.sin(Math.PI*st)}px #716245${st<.6?"25":"08"})`;let jt=C(90+Kt,0,W),Me=jt*Math.PI/180,ie=Math.abs(Math.sin(Me))*400+Math.abs(Math.cos(Me))*620,oe=Math.abs(Math.cos(Me))*400+Math.abs(Math.sin(Me))*620,P=Math.min(C(gt,Pt,W),(A-124)/ie,(R-30)/oe),me=zt-145*gt*Dt,ne=C(me,-A*.06,W),xt=C(-Math.sin(Kt*Math.PI/180)*(-145*gt*Dt),0,W);if(a.style.transform=`translate(-50%,-50%) translate(${xt}px,${ne}px) rotate(${jt}deg) scale(${P})`,Z>=.94){let tt=C(P,Math.max(P,Mt),ot),Bt=620*tt,pt=Bt<=A-2*At?A/2:C(At+Bt/2,A-At-Bt/2,vt);a.style.left=`${(R-400)/2}px`,a.style.top=`${(A-620)/2+(pt-A/2)}px`,a.style.transform=`scale(${tt})`}else a.style.left="50%",a.style.top="56%";a.style.zIndex=Dt>.85?"7":"2",o?.render({width:R,height:A,cardScale:P,cardX:xt,cardY:ne,angle:jt,peel:ht,zIndex:Dt>.85?7:2}),l.style.transform=`translate(-50%,-50%) translateY(${Ut+20*gt}px) rotate(${Kt}deg) scale(${gt})`,l.style.opacity=Ie*(1-.35*Dt),h.style.opacity=1-O(.08,.23,Z),f.style.opacity=1-O(.1,.3,Z),t.dataset.complete=String(Z>=.94),t.dataset.progress=Z.toFixed(4),t.dataset.stageProgress=B.toFixed(4),t.dataset.ribbonProgress=G.toFixed(4),h.firstChild&&(h.firstChild.textContent=(B<.245,"Skroluj polako da otvori\u0161"))}function U(){T||(T=requestAnimationFrame(L))}function F(){let B=parseFloat(getComputedStyle(e).top)||0,G=e.clientHeight,Z=G&&e.getBoundingClientRect().height/G||1,st=Math.floor(document.documentElement.clientHeight/Z-B);return st>=300&&Math.abs(G-st)>1&&(e.style.setProperty("height",st+"px","important"),G=e.clientHeight,Z=G&&e.getBoundingClientRect().height/G||1),{sh:G,z:Z,h:G}}function N(){let B=F();R=e.clientWidth,A=B.h,M=B.z,b=t.getBoundingClientRect().top+window.scrollY,E=Math.max(1,(t.offsetHeight-m()-B.sh)/(1+Al)*M),U()}function H(B){window.scrollTo({top:b+E*ug(B),behavior:g.matches?"instant":"smooth"})}let Y=()=>H(.965),k=()=>H(0);u.addEventListener("click",Y),d.addEventListener("click",k),window.addEventListener("scroll",U,{passive:!0}),window.addEventListener("resize",N,{passive:!0}),g.addEventListener("change",N);let it=new ResizeObserver(N);return it.observe(t),it.observe(e),N(),()=>{c=!0,o?.dispose(),y?.dispose(),cancelAnimationFrame(T),it.disconnect(),window.removeEventListener("scroll",U),window.removeEventListener("resize",N),g.removeEventListener("change",N),u.removeEventListener("click",Y),d.removeEventListener("click",k)}}return{mountEnvelope:n}})();function Tu({id:n="the-opening",className:t="",theme:e="auto",fontFamily:i="Arial, sans-serif"}){let s=bl(null),[r,a]=Nl(e==="dark"?"dark":"light");return $a(()=>{if(e!=="auto"){a(e);return}let o=matchMedia("(prefers-color-scheme: dark)"),c=()=>{let h=s.current?.parentElement?.closest('.dark, .light, [data-theme="dark"], [data-theme="light"]'),f=h?h.classList.contains("dark")||h.getAttribute("data-theme")==="dark"?"dark":"light":o.matches?"dark":"light";a(f)},l=new MutationObserver(c);return l.observe(document.documentElement,{attributes:!0,subtree:!0,attributeFilter:["class","data-theme"]}),o.addEventListener("change",c),c(),()=>{l.disconnect(),o.removeEventListener("change",c)}},[e]),$a(()=>{let o=s.current;if(!o)return;let c=!1,l,h=0;return o.dataset.liReady="false",(async()=>{let f=getComputedStyle(o).fontFamily,[u]=await Promise.all([lg(),document.fonts.load(`400 24px ${f}`)]);await document.fonts.ready,!c&&(o.style.setProperty("--li-paper-surface",`url("${u}")`),l=xg(o),h=requestAnimationFrame(()=>{c||(o.dataset.liReady="true")}))})().catch(f=>{c||console.error("Le Invite could not initialise",f)}),()=>{c=!0,cancelAnimationFrame(h),l?.()}},[i,r]),React.createElement("section",{ref:s,className:`li-opening ${t}`.trim(),id:n,"aria-label":"Otvori kovertu","data-li-theme":r,"data-li-ready":"false",style:{"--li-font-family":i}},React.createElement("style",null,ag),React.createElement("div",{className:"li-stage"},React.createElement("div",{className:"li-sub"},React.createElement("span",{className:"a"},"Jak kao"),React.createElement("span",{className:"b"},"hirur\u0161ki \u010Delik")),React.createElement("div",{className:"li-stage-heading"},React.createElement("span",null,"Mnjauprrrrr"),React.createElement("p",null,"Malo i\u0161\u010Dekivanja.")),React.createElement("div",{className:"li-table-shadow","aria-hidden":"true"}),React.createElement("div",{className:"li-envelope li-back","aria-hidden":"true"},React.createElement("div",{className:"li-envelope-paper li-paper"}),React.createElement("div",{className:"li-liner li-paper"}),React.createElement("div",{className:"li-mouth"})),React.createElement("div",{className:"li-envelope li-flap-layer","aria-hidden":"true"},React.createElement("div",{className:"li-flap"},React.createElement("div",{className:"li-flap-face li-flap-front li-paper"}),React.createElement("div",{className:"li-flap-face li-flap-inside li-paper"}),React.createElement("svg",{className:"li-flap-edge",viewBox:"0 0 680 340","aria-hidden":"true"},React.createElement("path",{d:"M0 1 L320 326 Q333 334 340 334 Q347 334 360 326 L680 1",fill:"none",stroke:"rgba(70,48,18,.30)",strokeWidth:"7",style:{filter:"blur(3px)"},transform:"translate(0 4)"}),React.createElement("path",{d:"M0 1 L320 326 Q333 334 340 334 Q347 334 360 326 L680 1",fill:"none",stroke:"#9b835a",strokeWidth:"1.7",strokeLinejoin:"round"})),React.createElement("img",{className:"li-seal",src:"/assets/li/seal.png",alt:""}))),React.createElement("article",{className:"li-card","aria-label":"Hirur\u0161ki \u010Delik"},React.createElement("div",{className:"li-card-stock li-paper"}),React.createElement("img",{className:"li-card-photo",src:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAQDAwMDAgQDAwMEBAQFBgoGBgUFBgwICQcKDgwPDg4MDQ0PERYTDxAVEQ0NExoTFRcYGRkZDxIbHRsYHRYYGRj/2wBDAQQEBAYFBgsGBgsYEA0QGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBj/wAARCAYOA+gDASIAAhEBAxEB/8QAHQABAAIDAQEBAQAAAAAAAAAAAAYHBAUIAwIJAf/EAGoQAAEDBAECBAMDBgcKCAkBGQEAAgMEBQYRBxIhCBMxQRQiURUyYRYjOEJxgQlSdXaRs7QXMzc5YnJzdLGyGCQ1NlOCodM0Q1eDkpWiwcIlVpOWtcPSGSdFWGOElKXE1CZEVNHh8EZVZP/EABgBAQEBAQEAAAAAAAAAAAAAAAABAgME/8QAIREBAQEAAwEBAAIDAQAAAAAAAAERITFBAlESYTJCcSL/2gAMAwEAAhEDEQA/AO6ERF43YREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERBzNzlZOU+L8yq+buKrvWXChkDHZBjlU508DmMaG+cxm9hoaB1dOnN9QekuAmPD/iY4+5WtXlOrIrBfoYjJU2uvma3s0bc+KQ6EjAASfQgAkgDurnIDmlrgCCNEH3XFPN/guul2zd+RcSC3QUda4vqbTUy+S2nkPcuhOiOg+vT26T6diA3Uy8VEn5R8W0tdkkfHnAtB+UWQ1kvwzLqGdcLXnt+Zae0hHc9bvkAG/mHcXLwrxxeuPsMqH5Zk1dkGT3eYVt0q6iodJG2XWhHED6NaO29Df4AACJeHTw523hqxvu15dTXHL6xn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QNLjuPQ6QR33tVZ4SecMM4humTUWaOrKelvApnRVlPCZmxOi83Ye1vzaIlGiAfun6rcl/ij9HJoYaimkp6iJksUjSx8bxtrmkaIIPqCF+XfJeNXvw2eK5tZj/XHBR1LbpZ5Hk9MtM4n804+4A64nfUAn3X6YYtlFjzTEKHKMbrDWWquYZKecxPi62hxaT0vAcO4PqFxN40OTeLc4tFrsWOXCSvyqy3OWGoeKSSJtPF0ubLGXPa3qPmNi107Hyu7/AFnx3hXaeGZZas6wC05dZJeuhuVO2oj2dlhP3mO/ymuBafxBW9X55+FXxJWTi+0XDC89nq47FLL8VQ1UMRm+FkPaRjmt+bodoEaB0ert82x3vjOS2XMMTocmx2s+MtddH5tPP5b4+tuyN9LwHDuD6gLNmK2qIigIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgLWXTHMevb2PvVhtlxcz7rqylZMW/s6gdLZog86enp6SljpqWCOCGMdLIomhrWj6ADsAvREQFr7pYbHfIxHerLb7kxvo2spmTAfucCtgiDDt1qtdopjTWm20dBCTsx0sLYm7/Y0ALMREBERAREQFi19stt1pDS3S30tdATsxVMTZW/0OBCykQYVss1oslIaWzWqit0BOzFRwNhaT9dNACzURB41dHSV9I+lrqWGpgeNOimYHtd+0HsVp6PCMLt1R59vxGw0ku9+ZBb4o3b+uw1b5EBERAREQEREBERAREQEREBERAREQYdxtFpu8Ahu1ro6+MejKqBsoH7nArU02AYJR1TamkwrHaeZvcSxW2Fjh+8N2pEiAAANAaA9kREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQFi11yt1rphUXOvpaKFzugSVMrY2l2idbcR37Ht+CylWXMP2Z8bx79sfCfA/lXF53xfT5Wvgqv73V21vXqgnFNk2N1lS2npMhtVRM46bHFVxvc4/gAVtVX90puFKq0zxXWLBpKToJkEvw2gPrv2P4juvbiB90k4ppTchXeSKqqbbjcA74g0IqJBSmTr+bq8ny+7u5Gie+0Esr7zZ7U6Nt0utDQmTZYKmdsXVr111Eb9QsVmW4pJI2OPJrO97iA1ra2Mkn6AdSr3N6fFqnxI4tHl0FomoRj1yLG3VsbovM+Io9ECTt1a6vx1tSGisfDk1xhjt1nwaSrLgYm09PSmTqHcdIA3vt7IJrPPBS00lRUzRwwxtLnySODWtA9SSewC1P5YYl/8ANTZf/wAui/8ArltKqkpa6hloq2mhqaaZhjlhmYHskaexa5p7EH6FQLLrDxVh2LTXq5YDjsvS5sNPSwWmB01XO89McMTen5nudoAfvOgCUE0oL3ZbrI+O13egrXsHU5tNUMkLR9SGk6XrX3O22uBs1zuFLRRud0tfUytjBProFxHfsoPxdx3BiNNX5BcLXbaLI725s1bFboWxwUjB/e6WINAHSwHu7W3u6nH1AGFyt9k/lvxp9ufB/Afb0/m/G9Plf8nVWurq7euvX30gndLkuOVtS2nor/a6mZx02OGqje4/sAO1tFXt4puEqqzTx3eLCH0gYS/q+G20fVpHcO+hHffp3WZxHJeZeHbO++CtE/54Q/HhwqDTCZ4pjL1fN1+T5W+rvv177QSevvdmtUjI7pd6Cie8bY2pqGRlw+o6iNrGjyzFppmQw5LZ5JHuDWsZWRkuJ7AAdXcqu8spsSqvE5a2ZhT2WakGL1JjbdmROjEnxcPdvmdurW/TvraktusfD8t1gbabRhD64PD4RS09KZQ5vcFvSN7Gt9vTSom60xy7FGvLHZPZg4HRBrYtg/8ApLcqneGsFwm58HWKuuWHWCsqpmSulnqLfDI9585/dznNJP71BbtPUU9XTtqKWeKeJ33ZInBzT+wheqqbL8Lt/HVjruQuOKSOxT2qJ1dcLRQNEVHdKeMdUsb4RpjZOgOLJGgODtA7BIVp0lVDW0EFbTP64Z42yxu+rXDYP9BQf2eppqVrHVNRFC172xtMjw0Oc46DRv1JPYD3XqqlzWww8scg1eHS1EsNpx2jM0s8R0WXSeMincP8qCMmX/OliPsplx7klTlGBUtZc42Q3ime+gukDfSKrhcY5QP8kub1N+rXNPugkk9RBSwOnqZ44Ym63JI4NaNnQ7n8SAvRVxz1TQ1nh8yCkqWdcMxpo5G7I201MQI2PwK9MKu9yxzIzxlldZLVVUMTprJdJzt1zo26Ba93vURbDX+7m9L/AHdq4J/8RB8X8L58fn9HmeV1Dq6d66teut9tr0VfM/Srn/mnH/bHqwVB8ySRwwvlle2ONgLnPcdBoHqSfYLT/lhiX/zU2X/8ui/+uW3mhhqKaSnqImSwyNLHxyNDmvaRogg+oI9lBslxvifEsWq8gvWE41FR0rdu6LTA58jidNYxobtz3OIa1o7kkBBLKC/WO6VLqe2Xm31szW9Zjpqlkjg3YG9NJ7bI7/itgq04u4+gsdbX5xdMfttnyC8sDPgKCBkcdtpQdsph0ABz/R0j/wBZ/YfK1qnl8vNvx3Gbhf7tMIaGgp31U8n8VjGlx19Todh7oMplTTS1MtNHURPmh6fNja8F0exsdQ9Rv22vVUXZbbc8Gu1h5SvjHwVmUVPw+URuJ1TfEuHwW/oKd3l0+/pK4q9EBec1RBT+X588cXmPEbOtwb1uPo0b9T2PZeir3lX+/wCCfzsov9yVBYS8oKmmqfM+GqIpvKeYpPLeHdDx6tOvQjfooNkGRXHJMlqcCwiuFPVU4b9tXmPTvsuNw2I4wezql430g9mD53fqtdLLDYbVjOPU1kstI2mo6cENbsuc4k7c9zj3c9xJc5xJJJJJ2UGfLLFBE6WaRkcbRtz3nQH7SV40dyt1xjc+319LVtadF0ErZAP6CqrxTGbZyu88i5xSx3ejlqZRYrRVDrpKOmZI6Nkroj8r5pOkvLnA9Ic1o1rvIci4jw+7MbX2a202N5BTN3Q3uzwtp56d4+71dAAlZ9Y37aRsa91RPFEsmzOC0sbJablYa2emm6au2zV8UE72Ds4Ruc8NbID36X6B1oub6r745yatyzjukul1gip7rFJNQ3CGHfQypgldDL0779JfGSPwIXvW4LgNRPUXG5Ydjcsr3Omnqai3wuc4nu57nFvc+pJKgxsYzGC7xl91uVio6ipm1SW2CvinnjZ6BsjmvLXSH1IZsDegXa6jKJ6iClpn1NVPHBDGOp8kjg1rR9ST2CpzC8NxfM89p+RaLFLRa8dtj3DHmU1DHA+uk9HV7+loPR6iFp9tyfrN1Jedf0b8z/kuX/YqLCXn8RB8X8L58fn9HmeV1Dq6d66teut9tr0Ven9Kxn803f2wKCwkWoyCvvlvpKN9hsAvMstZDDPGaplP5EDnakm2773QO/QO59lt0BERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQFWvLtBQ3O5cd0FyoqespZcribJT1EYkjePgqs6LXAg+ispay+Y5j2T25lvyWw2y80jJBM2nuNKyoja8AgODXggO05w369z9UGjruOeLm0EjrlguJMpgNvdPbKdrQPqSW9lpuH6mGe25JBZqh9Ti1NeXwWGdz3SNdTiGIyNieSeuJs5nawgkaGh2AW4i4l4rglEsPGeHxvHo5lmpgR+8MUujjjhhZFExscbAGtY0aDQPQAewVFWZhbseufiVxenyWhtlZSDHbm9sdxiZJGH/EUQBAeCN6J/HuVKaHHuMrbcIq622PE6SriPVHPT01PHIw/VrgNg/sWxv2G4hlUkD8oxWyXt1OHCF1yoYqkxB2thvW063ob19AtQOIuJ2uDm8YYaCDsEWWm7f+wgldbW0ltttRcLhUxU1JTxummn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CO4IUtUEbw7M7Rl2H0t5pqmKKYxgVlJI8NlopgB5kMrT3Y5rtgg/7CFGsYrIcr57v2VWpzaizW22RWOGujcHR1NR5r5pxGR2c1n5ppI7dXUPUFSS98d4Bkt1FzyHCcfutaNf8ZrbfFNIdDQBc5pJH4Hst/S0tLQ0UVHRU0NNTQtDIoYWBjI2j0DWjsAPoFR519zttqiiludwpaJk0zaeJ1TK2MSSOOmsaXEbcT2AHcrKWJcLVbLtFDFdLdSVzIJmVETamFsojlYdtkaHA6cD3BHcLLUBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQFAOScM5AyyW2uwflSfCG0wkFS2K1R1vxRd09JPW9vT09LvTe+r8FP0QUL/AHHefP8A76Ku/wDoXp/+9VUXOr55Z4irdxPh/PNdlFewCe91IstPTQWuLYJ63Av6naP3e3dzBvZOrw565dqsAsVHi2H0/wBpZ7kLvhbPQRgPdGXHpM7x6Bre+t9iR37NdrZcH8Q0nE+Cviq6j7Rye6P+Lvd1eS59ROdktDj3LGlx1v1Jc493Fa30Qnxg1FRTcTYm+nnkhc7LqFpMbi0keXP27ey6FXNfjbqpaLgfH62CLzZYMopJWR9/mLYaggdvrpZ9t8NdNnNqgyHm/I8gyHI6xgmno4651PR0DnDfkwxs1oN9N77kb0niOhUXLWR0F58KmQWLIbDkV3u/GtxrmUF2tF2n+INsc/fTPA/W2t7O2PcgAklwLZ3z3yPk+Pz4xx1x4+KPLsvqjTU1ZI3rbQwN15k+tEEgO7b9g499KYq6kXP8XhD44q4PicoveWZBfHjqmvFXdHiZ0nu5oHYD6A9WvqVh4ffMr4a8RFt4byjIa7JMVyGnfNjt1ub+uqppGAl1NI/9cdtD6dTNaBIDPwdGIueuWsjzPPeebdwJgt7qMepzQfauQ3ukJE8VP1aEUZHdpO2bIPfzG+wcDkReELiynjE9Lcsvguo7i8R3h7aoO/jb10733+6mfov1Fx7h9JnFm/hELHjGc3g3ua1Y/UQW+7yM6Za2kd5j43y/V4LnsJ9yz39T2ElmAiiPJGJ33NcFfYLBmNfik808ZmuFA0GYwg/nI2u2CwkejgQQQPbYNY/8ELip0BfNX5bNcenTbpJeJDUMOvvAgdO/f7ukF+IqC8O+RZVR5ln3EOX36e+1GJVkPwNzq3F089NK1xaHk9yWhrDskn5yNkAKEc/Oy6Txtce27BqyOhvlws01FDWyM6/hGPdKJZg33LI+tw/EBM5HWiLn6fwg8bV9EZbtfsxr724bde57s51SX67uGwW+vsQf2rw8PN/yzH+T844MzG91N9lxt0VVbLlUuLpZKWQAhr3E77B8RA2dFzhvQCYLDz3lP8h+VMAwz7C+P/K6qqKb4v4ryvhPKEXzdHQ7zN+b6bbrXvvtYq4r5p4G40tXiS4wtlFZ6hlNl10rjeGmslcZtGFw6SXfJ3lf93Xr+C6S434T484nrbhVYRap6KWvYyOoMtVJN1BhJbrrJ194+iWTBj2vimtt3iTu/Kj84u1RS3CibStsDwfIhIawdQd16LfkJDekaLidlWUudsW/xl+c/wA1Kf8A3qZTzk3iWu5OyK2Cuz/ILPjVNC8VVmtEopzVy9QLXulHfp1sFpB9ARo7KUWai5xyXwq4pYsTr7zxrfsnxzKKSF9TS10N0lf50rGkhsgJ7h2tHWv39wbD4Bz2v5K8PWPZXd3Mdc5Y5KescwaDpYpHRl+vQFwaHaHYdSYIN4campqOWOb2T1EsrYsumbG17y4MHmTdhv0C6EXO3hr/AMLnOf8AO+b+smXndZ8h5+5yyXA6PIrjj+AYnIykub7VL5VTdqw76oTJ6tjb0uBA3vXf7w6bZyjo1FQl08LWKWi3vufE93vmF5RA0yUtfBcp5o5pB6NnZI5wcx3oQNfsI7GX8FclVvJvFYuV7pGUd/tlXLarvTx9mtqYtdRA9g4OadexJHfSmKsxFwrwlguUcq3PO8Omyu549hNBk1XXVzbS/wAqpuNRKQwRF/fUbGw9RGiCXjsexbevIt3pfDT4Y6SzYFS1FXXS1YtdmjrX+c81NQ+SQvedfNr844D0J6R6FM8TV6oudbR4T7BerdFduXMoyTLcmqGiWrnfcXxwQyHuWwtbohrSdDvrt2DR2FS+J3j3J+KOF32zH8pu16wO6VUUM1uvM3xMtsna7zI3QyaBEbgxzS09gdepOxZJR2dlNlkyTCLvj8NzqbZJcKOWlbXUp1LTl7C0PadjuN79R6LQ8U4HU8a8WW/EKvJazIpqV0jnV9U0tLup5cGtaXOLWgHQHUf/AHLKzr/Alkv8h1X9ncoJ4Uv0P8M/0VT/AGqZTxW74t4preOMiy651ecXbIm3+uFXFBXAgUYBeekbe7qcesAuAbsMb27Kylzr4Zv8JnOP89ar+tlUaxmzUXPniC5GtnJ2S3N9Jjt0fb7ZiVPXvpIjTsc5vnuYwhz+rpaeoH1Pc6LQLYjq9c9eIuoqIeZeDmQzyRtkyljXtY4gPHXD2OvUKSWHw5Yhh+a2vIMIv+U2CGjm8ya1QXSWWkq2aP5t7JC49O9H19Af2iL+I/8Aw0cFfzrZ/vwpOyuiUVL8tc0VtkyGHjLi+gZkHIdwGmU7fmhtjCP7/UH0Ggdhp/AntoO3fEfD9HxxR1d5u9wff80u58273+p+aSZx7+XHvu2IHWh76BPoA2Yr7xLimtxjnXK+Q5s4utzp77GGR2aoB8qk+Zrtg9ZDtdOm6a3pa4jvvagXJtRUR+Pbh2nZPI2KSkuHXG1xDXahk1se68+Kf08+af8AQW/+paov4kzlf/C34phwioipr9UU1VS0tTMzrbTmXcbpS336GPc//q+h9FZ2jrNFz/J4Q+OrjR+dkOQZheL44dUl7qLq7zy/XdzRotHf0BB19SsLgK8ZXiHNeZ8C5Xf6vII7NBHc7RcatxfKaV3QCxziSTrzY+3sQ8DtrUxXRqIucvEHfrpXc2cecWVOW1eJYtf/AD5blcqSf4eSoLB8sAl/V2eluvQmVuwdAJJo6NRUbUeE/iltM59hfktguJGxdLdeqjz+r2cetzmk/uCjnPeL3Pj7HMC5ftFZXXe74JLDTXKrqHdVRcKGTUcpkPuSSf2CV59kwdKosS2XKivNko7vbahtRRVkDKmnmZ6SRvaHNcP2ggqgsRc3lfxkZBn0xEmN4FE6x2pzvuSVrgfiJR7fKC5u/oYymDohFyzjFBevFXeb3kuQ5DeLPxtQ1r6G0Wa1TmnNxLNdU879bcO7dD2JIBHSS7dXzwz0+EWSpyTg3JMix3JaKMzwUhrnVFLXlo6vJljfvq6taGzrZ7j6MHRM0fnU0kPmPj62lvXGdObsa2D7FV3w1xbW8UYhX2SuzS5ZTJV1z6wVNc0tMQc1o6AC9/fsSTvuT6Be3CnJcfLPDNsy80zKWtf1U9dTMJ6YqiM6cBv2PZwHsHAHuq38GpI4IvZAJIyWt7D3+WJB0Si5D4Ww+w+IyyXnNOXL/c79dvtGWA4225S01Pa42kdDRDG5rhvZ7nsde7uoq6MK4JsHHmeRX7FMmymmt7YXxSWGe4vno5HO0Gv6X7O299dz7emjtZgz8x5U/JPm3B+PfsL4z8qDUD474ry/hfKaHf3voPXvf8ZuvxViriflDgDjC1eKzjXGaKzVLLbkstbJc4zWSkyua0OGnF229yfTS6a424ZwDiV9zdg9rnojchEKnzaqSfr8vr6NdZOteY70+qWTBPkVEVXhjtWVZBcrzybneVZTNVVUj4KX4w0tLTwFxLImxs9w0gEggE+gHvBsyxSo8MudYZleB5HefySut4hs13sFwq3VEAEgd0yR9XdpDWvP12B30SEwdYIud/EjRVWE5VhvP1mge+bG6xtFeGRDvNb5j0uB/wA0vcB+Mu/ZdA0dZS3C3U9fRTsnpqiNs0MrDtr2OG2uH4EEFMHui5445/8Atr+LTKuUpfz1hxRpxuwu9WPm9aiZv1PzEA+7ZG/RZj/C7ZskudbdeUM5yvL6ypqJHtjfWupaaKIuJZG2Jn3dN1vRA3vQCYL7RcqZDjVX4a+XcEuWGZLeZMNyG7R2W52O5VTqiGF0mg2WPfoQOp312zWyDodVpYCjnILnM4jyp7HFrhZ6sgg6IPkvUjUb5E/wQZX/ACPV/wBQ9QQLwrzTVHhFw6aeV8sjoqnb3uLif+NTepKuFcX+HbiS58tcC2epz7JbzBiNCZqS02K11Jpo6gCZ7pJ53Du8+Y57QO2gz8TvZcq8SzeHTHIuW+HsivdFBaquE3Kx1dY6alqYHyBmtHv95zQQd9jsEFvfVnKOrr9bHXvFbnZmV1RQOrqSWlFXTO6ZYC9hb5jD7ObvYP1AUV4i48q+L+MKbE63Kq3JJoppJTXVbSw6cdhjWl7y1o+nUe5J99La3O50974frLzSBwp66zvqog716XwFw3+Oiqx8H36H2Mf6Ws/tcqnirzRcSYtjOX8heKflzA7Rk9bjWOy3k117rrcemqma1zmR08b/ANQO6nknv2bogjsemMb42x7izhu9Y3jctfLSvjqap8lfP50r5HRdJJdoezB20lmCw0VEeDv9ELHf9PWf2mRb3xOfol5t/qTP65iZzgtpFBuPP0asV/mzSf2Vi5M8NvGV/wCZeGYLfkmW3ezYNZamamgtlnl8h9wqHu82SSZ5B21okY0DR99dJ2SkHbORWKjybGKyxV81XBBVRmMzUdQ6CaM+zmSNILXA6IP9OxsKlouP+frp8PgeR8gULMPppj52QW50kV6uNMNdEDzrpjcfR0jTsge+zvVc/VtdxhxNgHHmI5BV4xY7jdaeyVd98387RUuu583t0nW3F3Y6Ye4G1vY/Cnw9UW6OppjkLq+RgcL3FfJ3VMux2f1dRYd+vZulehdtHSQUFugoaVrmwwRtjYHvc89IGhtziST+JJJ91QPgxqKip8Nb5ameSZ/2xVDqkcXHXye5Vx4Ni02GYNR45PkV2yB9MXgXC7TebUSNLyWhzvfpBDR+AXP/AIVMqx/CvB1XZLk9zht1spLtVvlnlP8Amaa0ernE9g0dyewSdUdRKv8AmPjWs5V45bjFDl1fjEzayOqFbRtLy4MDh0OaHsLmnq394ac1p760qnsdkyXxOZFTZfnNHVWbi6jlE1nxyQlkl4cPu1FTr9T6N9D6Dttzth4y4IKXwjVlNTQxwwxVtGyOKNoa1jQ/QAA7AAdtKZyi/rZRm3WWjt7qqeqNNAyE1E7uqSXpaB1OPu462T9SspeFF/ybT/6Jv+wL3UUREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQFDuT+SLBxVxvW5dkEm44R5dPStdqSrnIPREz8TrufYAn0CmKq3lvgjF+ZLhZ6vI79klvdaes0zLTVRxNDnFpLyHxv+YdI0RpWf2ItwRxtf6i/VvN/KUfmZrfm7paSRva0UhHyxMafuuLdA+4HY9y/d9qhf+CxZ/wDyx8v/AP0Qt/7lP+CxZ/8Ayx8v/wD0Qt/7lW8jSeN2rNv4EsFe1geafJ6WYNPo7phqDr/sV84hltiznC6DKMbro6u31sQkY9jgSwkd2PH6r2nsWnuCFpc/4wsPI2L2axX2uukUFpuEFyhlpZWNkklha5rQ8uY4Fp6zvQB/EKIX/wANeFXC+1l6xW+ZTgtdWv8AMqnYtcnUcc7j6l0ei0e/3dev7VOMEV8W1zpsiw+x8N2aVlVlGTXWnbDRx/O+CFri50zwO7WggdzrsHH0aV588CPAfEDxJyvXiQ49a5prRcKgtLhSiaMsZI78NPeSf8j6kKx+NuCcE4yutTe7XHX3a/1QInvl6n+Jq3g+oDtAN376AJ7bJ0p5e7HZ8lx+qsV/ttPcbbVs8uelqGB7JG/iP26IPqCAR3V0ZdNU01bRxVdHURVFPMwSRzRPD2PaRsOaR2II9wucM9raXkfxz8dYzjszKsYW2qul4qYfmZTF4Z0xOcP1uqNgI/y/wIG0/wCCbi9GJaLHOSOR8es0riXWe23rppwD6hocwnX+d1FWfx3xdhXFmOvtGG2htIyZwfUVMjjJPUuHo6SQ9z6nQ9Bs6A2pxBTOWV7eIPHLHyJkw8jEcutLbRJdXf3qiqmdBaJT+qCIm9z2+Yn9U66LddrUyyG8uudG22iPzTWmZoh6P43Xvp1+O9KE8k55xZY6u3YRybV2+OnyFkjY4blD10zwwt35jiOlndw0Xa7j1GlBY/DX4Y6V35SHH7Z8GD5gklvEzqUe++8vSR+B7fgr/wBEBsGe0HIn8JVarxZGvks1NYJ6GhrSwtZWsYZS+WMn7zPMdIwOHY9C66XLnG9TaORvHFX5bhMEP5G4fjzLFS1VLGGU8krnEhkQGh0gPl9PZoPo4LqNPoUV4oMxyPHMMxixY9fJMeOSX2C01V7jPS6ihfvqc13bpPvsEHTXa+o9o/Cpxa6Fpus+U3aq1+crK2+VBkkPuXdLmjZ9ewVoZnhWNcgYdVYxllrjuFtqNF0byQ5jh6PY4d2uHsR/sJVZ0fhstENN9l1/J3JlysIHQLLU35zacs/6N3Q1rizWgG9Q0m8CuPDLRYrbfFTy1bsKqHVFjpWUsFNK6d0/V0ktf+ccSXDrD9HZ7a120pRnAB/hIOMO3pYq7+rqFZeFcO4dx/n18yrGI6qkku9PTUslACwUtOyBgYwRNDA4bA2S5ztnZWZdeMrDd+bLFyhU1dxZd7LSS0dNBHIwU72SB4cXtLC4n847WnD27JvKJmudsM/xkfJH83aP/dp10SoZbOM7Daubb3yjT1dxdeLxRR0NRBJIw07GRhgBY0MDg7823e3EevZSKqfxAvZT+JvgOsnc2OBt3rInSOOgHP8Ahg0b+pIXRah/I/GWJcqYiMey6ikmgjlE9PPTyGKamkAID43D0OiRogg+4K0XHvCtqwDI3345lmeS3D4d1JFJf7q6pbBC5zSWMYA1v6jfUH07aTwQPFv8ZfnP81Kf/epljcjT3jkfxiW/hutyy7Y5jFNYzdpYbXUmmmuspfry/MHfpA76+jH++iLfoOMrDbucrryrBV3F15udvZbZoHyMNO2NpYQWtDOoO/Nt7lxHc9licj8P4fyc6hq72K+gu9uJNDerTUGmrKbfsyQA9t99EHR7jSuornKvDjwdi+E3XIr0LzT0tDSvnlqZ75Vezff5+5J0AB6kgD1Xp4Mf0TLT/rtX/WlSS1eHzHY6+lrMvy7M84fSSCWmgyS6OqKeF4+68QgNa5w+rg7v3Us4y44sfFPHlPhuO1VwqaCCWSVsle9j5SXu6jssY0a2e3ZN4VU3hr/wuc5/zvm/rJlA8V46wd3i15HwfkKou1Dc7rcXXyyPp7pPRR10M7nPc1vQ9oe9pdr3Pyv/AIpXSOEcZWHAciyu9WeruM8+T3J10rW1cjHMjlc5xIjDWNIb857EuPp3XnyRxJg3K1ohosvtRmmpiXUtfTvMVTTH6skHfXv0nbSQDrsE3lEUn8OPFtLTSVNTU5LDDG0vfJJklY1rGjuSSZdAD6qT8T4Vx5iGHS1HGs3xFpvE5r3VTa59Y2oeQGl4e5x393R7+oO+6r3/AIJ+MVojpMm5I5IyO0xOBZarnei+nIB9HAMB1/mlqvGz2e1Y/YqWy2S309Bb6SMRQU1OwMZG0ewAUtVQHhDa38luRXaHUczrQTrufkj/AP5lbbxV4vfrzxLaskxqhdX12K3mC+OpGbLpYow7rAHuRtrv2NcrC454xsPGFvvVHYKu41Md3ukt2nNdIx5bLIGhzWdDG6b8o0Ds+vdbjMMssuC4RccsyKd8Fst8fmTvjjMjtEhoAaO5JJA/em8jEwTkDFOR8RpsixO7QVtNKxrpI2vHm07iO8crN7Y4dxo/Ttsd1zX41uSbJV8Ynj2xVMdzuLauKquhpT5jLfEwkNErh2a9z3NAae+gd+o3Pjw94XuYJTl1stlluD6n89LNaq+Sm6ie5MkUb29LvXe2h31Vac22bjWPHMe8PHDdvtgu1+vMEtdDbJPOdBDGDt9RJtziQCHfMSQ1rj27bszUdPZ1/gSyX+Q6r+zuUE8KX6H+Gf6Kp/tUyta8WmmvWM19iqXSR01bSyUkjoiA5rHsLCWkgjej22Co5gWPYnxhgFJgNpvnmUtlhc9xuFTEZ445JHydUvSGgDbnaPSBoKeKqfwzf4TOcf561X9bKpjlnDPDXLt6myGqpKeovFNK6lmutlrjFPHJGekskMbtF7da+YEjWlC/CtLHdb5y7lFC7zrVdcxqpaOpb92ZnW5/U0+41I3+lb+++FrjyvyaqyLGbpk+E3OqeZJpsauLqZsjiSSS0hwHc+jekK3tFeZ9a8q8N1/xG9Yjybkd/tV1vEdrnxjIqv4wyMf3LoDoFvTrWwOxczZOyDn+Lulv1dlvEdFi9dHQXue/OjoauX7sMxMQY89j2DtH0Pp6KwsS8OGD43mVLl94uuSZjf6M9VLX5NcDVup3A7DmN0BsHuCd6Pcd+6lubcZWHPMnxO+3eruMFRjFwFyomUkjGskkBadSBzHEt+Qdmlp9e6byKIyXw0XPj7ELbn3Fd4uFfyRY5X3CsrKuR0jr71d5o3NJPqN9LQdkEgkuIcLx4m5PsfLPG9Lk9n/MTb8muoHnclHUAfNG7/aD7gg9u4E5UAsfEONYzzJduRcerrrbaq8M6bja6eSMUNU//pXRlhcJNknqa4dyf4ztzd7VWfFP6efNP+gt/wDUtTlAA+P7hrY//dLh/UyK18f4xsON8t5PyJQ1dxkumRshZVwzSMMEYiaGt8toYHDsO+3H9yX7jGw5Dy/jPI9bV3GO647HNFSQwyMEEgla5rvMaWFxOnHWnD96uiaLnXH/APGdZX/MyP8ArqZdFKF0fGVhoudrhyxFV3E3qutgtMtO6RnwwiDmO6mt6Orq3G3uXEdz2Ugmihmd4pxvyJFFhOc0lruU72Gqp6Gaby6lrR8pli6XB4HsS39hUzVcclcG8fcqV1Lc8koKqC8UjBHT3a3VDqepiYCSG9Q2CASSOoHWzrWykFbZT4d6HA8KuuR8b8pZnh8ttpJKuOCS6mWg/NtLumSNw+7213J19D6KdcRX+q5q8KttuOb0MTpL3RVFFXsjb0NnaHyQl4Ht1BvV27Ant20o0PCli9d0U2V8i8j5Ra43BzbVdr2X05AOwHBrQf6CFd9ptNtsVjpLNZ6GGioKSJsNPTQN6WRsA0AAraOScV5YufEHhxzrji71DpMvw6tNms7dbfVtqSfhZGN9XAbe/X8RrR7hX5xBxtFx9wDa8LnOq2SmdJcpmnbn1Mw3Kd++iekH6NCxcm4DwLLOcrRyrdWV/wBs2zyi2nikYKaofESY3ytLC5zmkjRDh9xv072glo5x8I92p7Fgt44fvMjKTKMYulQyeik+V8sTn9TZmA93NJJGx7dJ9HDd4ZnmNhwLB7hlWR1sdLQUURkcXuAMjtfLGwfrPcewA9SojyRwTgfJl2p75c46+0ZBTACG+WWo+Fq2AegLtEO17dQJHsQoxavCzhLcipbzmeTZfnk1I7qp4MmuRqoIyPQ9Gh1e3YktOu4Ti8j58I+OXSw+G6mrbvTupp75Xz3hsDgQWRydLWdvYFrA4fg4LV+DVwbwPe3OIAGS1pJPt8sSvWqyDHbXQV81VebdS09sb/xwunY0UoDQ7Txv5PlIOj7EfVUV4PKBtV4arhLW0gkobreq2aNkzNtmhd0MOwfUEtcP3FOxIr1wDwryVcTnNridT1tduX7axq4uh84n1eCwmMuJ7l2tk+u1BGuzHg3xL4LhFDyLeswx3K3SwS2u/wA/xVVQhmtStk0CG/N27AHoeNehEpqPChgtHc5q7CMqzbB3TO63wY/d3QxEn17ODnf+1ofRSjj/AIDwXj/KX5VBLeL/AJI9hj+2r/WGrqWtI0Q06Absdtgb1sb0TtqIJzS9lL4z+DaupcIoHzV8LZHnQLyxjQ39pL2j94XRE8hhppJWxukLGlwY31doegUP5K4sxDlfGIrLllLO4U8vn0tXSS+VPSya11Rv767exBB7dtga1XHfDVr49v098/LDMcluUtOaRs+QXR1UIoeoO6GM0Gju1vcgnt21shTxVKcMYNT+IfDK7knk/LchulVVXGeGOy0lykpqS2sYRqMRsIO9EHe/Qt3s7JiviQ4s4s4yosNixk1sOQVt/p3Np6m5TVJdTN6ut/Q9xA+cxjevcge6vy8eHPFp8wrcmxLKcuwatuEnmVzMZuPw0NS4nZc6MtcOo/hob76XlX+GPjq6WhkFfXZHV3L46CvmvtXX/E19Q6Hq6I3yytcBH8xJa0N2QPorvKLRyfHrbluGXTGLxF5lDcqWSlmb79L2kbH0I3sH2IC5Qx/l698d+FLKeObhK9+eYxcPyUtsbP75P55cKaVg9+lgkLfwiZ9V2KqvvPAmBX3n+38vVzK/7cohG4U7JGClmkjaWxyyNLC4vaC3RDgPkZ27Hcl/VbDjXDIeI/D/AG7HKWnFRU22gdPUiP1qKkgySEH328kD8ND2VHcL8d0XPvG55M5PzDIb5X3Gsnb9l01zkpqS3tZIWiJscZGjrTvX0c3tvZPWKpq4eG/FhlVbfsOy3MsFlr5PNrKbGrl8NTzuPq4xlrgD+zsN9grKKJ574x4w4zy7jejxZ1ZFfa3I6aR9PU3GapPwzXgF/S9xDfnLQD76dr0K7Sr7lbrXSipudfTUUBcGCWplbG0uJ0BtxA2fYKpKrwzcdVlLQuqKrIJrnTXWC7y3mprvia2slhDgxkssrXfm/nO2tDe+itN4t8Zocu4hsOPSCY3S4ZHRUVrMb9Bs8pc1xcP1miPzT+Gt79U74RfqjfIn+CDK/wCR6v8AqHre0VLHQ22noonPdHBE2JpeduIaABs+57LwvNrp75jdwslW+VlPXU0lLK6IgPa17S0lpII3onWwVlVUeFEAeD7DND/xVT/a5l6eKj9ELNP9BB/aYlO+PsHtPG3G9swmx1FbUW+3Ne2GWte18rg+R0h6i1rQe7z6AdtL+5/hNq5G44ueFXuorKeguLGMmlontZK0Ne146S5rgO7R6g9tq7zo0ti/Rbtn81Yv7IFC/B9+h9jH+lrP7XKrbpMcoaPAYMRilqDRQ29ttbI5w80xiPywSda6tD11rfstZxvx/ZuLuN6DCbBU11Tb6J0ro5a57HynzJHSHqLGtHq860B20m8CoPD41v8AwkOen9I6jfacb131uoV/3WkdX2KtoWODXVEEkQJ9AXNI/wDeovh3GVhwjNcuye1VdxmrMpq2VlayqkY6ON7evQiDWAgfnD94u9u6maWjnXwaXukk8PzsOle2G849camlrqN51JGXSueCR9Nuc3f1aR7LP8XuYWjH/DNebJU1Uf2nexHS0dIDt8gEjXyP6fXpaxriT6bIHuFus48OGD5jmsmZ2+5X/EsjlH565Y5WfCvnP1eNEE9hsjROhslYNB4WOOabHL5Q3CvyK83S80xpKm/3OsbUV0cZIJETnMLWb169JJGwSVdm6ibcefo1Yr/Nmk/srFW3gva0eE62EAAmuqyde/50q7bNj9HY8Ht+K0ks76OhoY7fFJK4GQxsjEYLiAB1aA3oAb9lpOMeN7HxRx5T4bjtVcKmgglkmbJcJGPlJe7qOyxjRrfp2U3hWZmdswjJLRHiOcRWqrprq4xw0FfI1rqh7e/5oEh3WPXbe49VU9R4V8Us8Ek/H2dZvg8zQXRi23d5p2n/AC2P7ub9R1BWLyRxJgvK9ppqLMrSal9I5zqSrgldDPTF2uose369I2Dsdh27BVx/wUrBNAbdceU+T6+yEaNoqL5uBzf4rgGd2/gNftSDa+GPkHJ+QuIq6fLKuC411ou01pF0gaGtrmRtY4S9tAn59bAG9A+pK598MvB0fKeA/a+fXietw+grqmO347DI6NjqlwAknlLddwCA3RJ7eoHZ3aOJ4ljuD4nS41itqhttrpQRFBFs9ydlznEkucT3JJJK0vF/GVh4mwY4pjlXcaqiNTJV+ZcJGPk6n62NsY0a7DXZXexTXFt/vPBPKcfA+e10lTj1e90mIXyf0e0u/wDBHu9A4EgAeziAOz2a2vjS/RQuH8oUv9YrT5L4yxflbCXY1lMU4hErZ4KukeGVFLI09nxvIIB1sHYIIJWBmvElm5B4dh46ye/X6qo4/JLriJohWTGI7a57/K6CT7noG/2pvOonNF/ybT/6Jv8AsC918RRtigZE0ktY0NG/XsvtZUREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERBpsmxPGcysb7PlVioLxQuO/IrIRIGn+M3fdrvxGiqrPhH8P5uBq/wAhD3O/J+0qvy9/s83/ALPT8FdqK7Rq8exuwYlj8Fjxm0Udqt0A1HTUsYY0fUnXqT7k9z7raIigIiICIiAiIgIiICIiAiIgIiICIiAviaGGoppKeoiZLDI0sfHI0Oa9pGiCD6gj2X2iCnb34WOB79XvrarAaamme7qd8BUzUrD37jojeGAfsCluC8R8ccaec7CcTorXLMOmSoBfNM4fxfMkc5+vw3pTVFdoKts44C4l5GyX8oMuxKOtuZDWvqWVM0DpGtGg13lvaHDQA79+yslFBrbBj1kxXHaWw45a6a2W2lb0Q0tMzpYwe/7ST3JPckknutkiICIiAiIgIiICIiAiIgIiICIiAiIgq3KfDnw1meXyZPkWFw1Vzmk82eZlVPEJ3a1t7WPDT6D2VkW622+z2mntdqoqeioqaMRQU1PGI44mD0a1o7ALKRNBERAREQEREBERAREQF8Philcx0kTHljuphc0HpP1H0K+0QEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAXxM+RlNI+GLzZGtJbH1BvWddhs+m/qvtafKcqx/CsTrMlye5w262UjeqWeXfbvoAAd3OJ0ABsknsggFP4huO4sbvVfktXUY1crJJ5Nwsd0aG1schPyCONpPmh/YtcwkEHewp7il8q8lxKjvlZYLhYn1TfMbQXHpE8bD90va0kNJHfp3sb76OwOea7kmrzXJaPO7H4TbrkcdKGuob9c/JpaosadsfExzHEjZ23Tj67CtvjDmCx8mPuVsZa7lYMitLg242K7ReVUU+/uuA/WYfr+zYGxu2CxUVVZ1zhb8ZzRuC4pjN1zbL+gSy2m1aa2kYdadUTO+WIEEa3v1G9bG9EPEFeMYu1JBzBxTecEt9XIIYrx8ZFcaON59BNJEB5e/wB/v7AkMoue6Vwtljrbk6MyClgfOWA66ulpdrf7lFeJuRKflXia25zTWuS2RVzpmilklErmeXK6P7wA3vo36e63mTyRzce3mWJ7ZI326dzXtOw4GJ2iD7hVL4Pv0PsX/wBLWf2uVPBKeO+YaLkLkfMsRpsau1tlxiq+Flqato6Jz1Obsa+6T0EgH1aQfwWVceUqe3+JG0cSOs0kk1ytL7qLiJgGxhrpG9HRrZP5r137ry495T/LvkbPcU+wvs/8k6+Oi+J+K834vq8z5unob0a8v02719eyrrJf8Zrhv80Jv6ypTB0UijWd57jHG+FVWU5ZcWUdDANNHrJO8/djjb+s867D9pOgCRg8Z5dk2cYYzI8iwp2KR1LuuipJ6zz6iSE+kkrfLb5RPYhu3H6695gmarXGuYqLJPEHkvFMWN3alqbFTiokuMzR5MoJYNAeo35gLT+sA49tKylXWPcp/b3iKy/iv7C+H/J2lpqn7S+K6/ifOjjf0+V0Do15mt9R3r22rBYqKD8lcq4xxfaKWe9CsrbjXyeTbrPbovOq66Tt8sbPw2Nk6A2PcgGA1HOnJlnoPtzJvDrktDYGDzJaukuUFXUxR+pe6maA4aHc7I1336JgvZFpMRy7Hs6w+jyjFrlHcLZVt6o5mbBBHYtcD3a4HYIPcFbtQVrcuYqK2+JS1cPOxq7S1VxonVjbmxo8hgDXu7j1LfzZBd7OIGvdWUq6uXKf2d4mrNxF9heZ9pWd91+1PiteV0ukb5fldHf+9fe6h6+nbvueQuR8U4ww9+R5ZXOgp+sRQQQt8yaqlI7RxM/WcdfgB6kgd1cEsVf3nlGns/iIxzil1mklmvdBNXNuAmAbCIxIeks1s78v12PVQGLnvlCeL7Sh8NOXus5+YTOq2Nqiz6/DFnVvXttQqk5Cxzkrx6cZ5BjktQI2WSupqmkq4jFUUkzWVHVFKw/deNj6jv2JVwdZoo5nOdYzxzhtRk+WXFtHQwkMbodUk0h+7HG0d3POjoftJ0ASqtj5w5TrKH7btnhuyeaxEdbJ57lBDWOj9iKQgv2R30Cfb6qYL1RQ/jnkzFuUMYfeManna+CQwVlBVx+VU0Uo9Y5Y9/Kf6Qe+j2KhGV8+VNu5BuWF4PxhlOZ3S1uayvkpIvh6ane5oc1pleD3IIPpojuCUwXOsS6Vwtljrbk6MyClgfOWA66ulpdrf7lSVH4kKqzZRbLNyzxffcBbc5RT0txqJ2VdGZCdBr5Whob+3R16nQ7q4cr/AOYV7/k+f+rcmDQ8TciU/KvE1tzmmtclsirnTNFLJKJXM8uV0f3gBvfRv091NVRng+/Q+xf/AEtZ/a5V4y+Iy+Xu61tPxlwvlmW0lJO+mdcpSLfTySMcWuDXSNJ7EaOwCPcBLORfKKmsN8QFNd+R6bj/ADrCL1guS1jC+ip7kWyQVegSRHMNAnsfbRI1vfZTjk/N/wC5xxJe83+zPtP7MhbL8H53k+bt7W66+l3T97fofRMEtRUIzxJ1mQRQQ8Z8WX3NattNDJXvo52w0VHM+MPNP8S5unvbvR+Uf7QMvC/EdT3jkyl4+z3A73geQ1w/4lFciJIKk/xWS9Ldk60O2ie296BZReCItJl12vdjwuvuuOY2/I7pAxrqe1MqW05qCXAECRwIboEnuPZQbtFQv92Lnz/712u/+iin/wC6WTw9z1kfKPJd8xO4cYPx9lkjcK6ubd21rIpw8NEB6YmjqPzns466D2VwXiipzMeeZrLyHXYPhvGmU5nebc1hrvgofJp6YvaHMDpXA9yCD6a+hPfWnj8Sddj19t1Dy5xVf8DpbhMKeC6SzsrKRshPYSSNDent399aPbQJDKL7RfwEOaCCCD3BC/qgIqgzjny3Y/msuD4Vid4zzKYGh9Vb7O3UdGD/ANPNohh7jto699dlpIfEfdMfuVPHy5xJkWCW6okbCy8OlbXUcb3HsJZGNb0b/Yf2aBKuUX0i0t/yzH8ZwarzC8XOGGy0tP8AFSVbT1tMZ10lvTvq6tgDXqSNeqqOh535EyS2R37C/D5kd0x+UeZDXVtzp6GWaP2eyF2y4HsRo9wmC9kUH425Fm5AobkazC8ixauts7aeppLzTiPbi3q/NuB+ca0d6HqPqo3l/OtNa87mwTAsPu2eZPTAOrKS2PbFT0QPtPUO21jvw0foSD2TBbiKkqLxAV1kyWis3L/Gt34+FfIIaS5zVUddQOkPox9RGAGE+2xr3Oh3W+5syrNMcweSHEeO5sthraOqjrZo7iykFAwRgB5DmnzNhzjoa+5+KYLPUI5b5Gp+KOJ7hnFVapLnFRvhYaWOUROf5kjY/vEHWurfp7Lm/wAOXI/LNi8PON2XG+CqrI7PG+oEV5ZfYaZsodVSOcfKdGSOlxc3179O/dWh4xP0Qsj/ANPR/wBpjVznBblwySO38cVWXOoKqojp7a64mjph1yyBsRk8tg7bcdaH1K0XEvJNLyzxfSZpRWattUNRLJEKeqIJPQ7pLmuHZzT9e3cEey21FcPsnienuvk+d8JaW1Hl9XT19EIdrejrevXS1PEPIf8AdV4ctGefY/2T9oGYfBfEfEeX5cz4vv8AS3e+jf3RrevxU8Gt475houQuR8yxGmxq7W2XGKr4WWpq2jonPU5uxr7pPQSAfVpB/BWUq5wHlR+d8hZ/isdgbQvxKuZRNqHVfmCsLvM04joHl/3v0271/Du4h5WbyjZb0ayxOsF7slyktlxtL6n4h0D2ejuvobsHTh90d2u+m0sFjIsK73WgsWPV17uk7aehoaeSqqJXejI2NLnH9wBVVUPOFfP4VK3mqtwh1FHFE+ppbS+4dTqiESCNr3SeUOjq7kDpd20dnamC4kWmxG/flVx9Ysn+E+E+1bdT1/w/meZ5XmxNk6OrQ6tdWt6G9egUU5j5T/uS4hab59hfbH2hd4LV5PxXw/l+a17vM6uh29dH3dDe/UJgsRERBX/DfKVPy/xuctprNJamCslpPh5JhMds183UAPXfppWAudfBV+jM/wDlmr/+BTbPeaafGs/tvHmH4/JmOZVrg59qp6kU8dFD6mWom6XiMaIOtE679tt3bOcgtRFFc15Ax3jjBHZRm1bFb4WBrDFC4zOlmI2IohoGRxIOuw7DZ0AdVU3n3k+rh+07X4asuns5+Zk89YyGpez1BFP0F2yPYE/tTBf6hnIHI1v43goLnkFpuT7FPMIau70rBLFbiezXztB6wwk66mggH11sb8uNeVsV5Ss1TVWF9VS11DJ5NwtNwi8mroZO/wAssft6HRBI7EeoIERznkLlejyW645avDvLldi15La599ghjrI3MHVuJ8Z0O7mkEnevxSQSWm5fxm88mUuE4g2bJqt0Iqa6ttj2SUluhcNtdNN1a279Vjepx+gHdWCuR5+bsk4TtFLRt8K1NitNdawRU9LRX2APq5yANNjigLnnWhvXbYHuFd3KvKtVxZwYOQK7FzV1TPh2zWk1gi8p8pAc3zQxwPSSRvp769ksFlIvKlm+JoYajp6fMja/p3vWxvSgHI/KX9z7M8FsH2F9o/lVdm2vzvivJ+E25g6+nod1/f8ATbfT1UFiIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgLm3xE07Mm8Q/DGBXgdWP11yqK2qp3/AHKmSEMLGO+o0XN19JCuklVnOXF1y5GxW2V+L3KO2ZdjtY25WWsk+4JRrcbzo6a7pb7erW72NhWdi0wAAABoD2Cx2UVFBXVFfBRQMqpw0TTMjaJJQ0fKHO9TrZ1v02qCpPEXm9movsvOeAM+ZkMY6HCx0PxlHUP+rJQewP0HXr6lTriq+cs5PVXe/wDIGOUWMWeoLBaLK4mStiaN9T5nggDfb5ekH9gHzMFAeGrN8yt+C33JaHiC+ZRc79eairuF5paymiEj9/3rUjw4BpLjrXq86Vp5Zmmd5hg12xe7eHPJpqO5Ur6aRr7jRHXUNBw/OeoOiD7EArRSWbknw98g3664ViNVmvHl+rHXGa0253/HbVUP++YmAHrYe2gAezWg9Otu2FXz5yJlcQs/GXBuYQ3Wf82LhlNH8DR0hPq952esD16dtJ/H0Or+o3vEdqzGw+DeGw53QTUV4t9trKV0Mz2vcIm+Z5XdpI7M6QO/oAsPwffofYv/AKWs/tcqta7Q3SfjSugrY4prnJbJGSso2uLHzGIhwjB+Ygu3oHv6Kt/CvZLzj3hWxy03+0V1quEUlWZKSup3wSs6qqVw6mPAI2CCNj0IWd4VG/D5+kbz1/L1P/tqFE+a8/s3GXjwxvL75HUzU9NiEjI6emZ1yTyvmqWsjaPqSQNnsFPeDMfv1o575ruF1slxoaO43qCWiqKqmfFHVMBn26JzgA8DqHdu/UfVY2V4hcbt/CGYdkVRjFVW2Sixt4NxfRukpoKgSVBYDJrpbIOppHffcEey16iscWul1yvxeWas8SViqbTPW0oqsNtNS4fAU7y77j2+8/3fvd+rQIB8sDs9QHl/iuzct8dzY/cX/C10LviLbcox+coqgfdeCO+j6OHuPoQCNNwblme3bGKrF+TsbutvyWxSfCy3KalkbS3RgOmzxTFoY8nXzaPfs4euhm8qtdc68e/4xXl/+S7b/ZqddFLnXj3/ABivL/8AJdt/s1Ok9Ki1xyK/xfwhuWXKmwC5ZjUWCzU1HbaekqIYjRRyxxyPlHmuA2XSSN2O+nEFWp/dY5M/+96yn/1lRf8AeLV8rYFnVn5XoOa+JaanuF8p6T7Pu9hnkEbbrS72Ol3oJG9vU/qt1vXS7B/4S2RSUnwdN4eeTXX7WjRyW4spw78Z9b6d/rdGle0f3w8Y5meO8h8izXXCK3FMZvFZFc7Zb6maGTyZXBwmDfLcQAfk7emg0ey6AUS45q8/r8GiruSbda7bep5nyiit7i9tPCTtkb3EkOkA7EtOvT8VLVKrnXJf8Zrhv80Jv6ypWNllLHlX8JFidlvgEtusOPPu1DTSd2OqTI8eZr6ghh/bEFusgx+/Tfwh2J5JDZLjJZoMWlp5bkymeaaOUyVBDHSgdId8zexO+4+qz+beNstuuUY7ytxg+n/LTGupjaOocGx3KldvqgcTrR+Z2tkD53dwdEVF1Lly/wCO2qzfwo+H3K3RMhmu9kqKqrY0a6pWw1EfX+9rGj9rSfdSWi8RmWVFP9mzeHnkduRgadSNowKTq9N/Eu1pm/1unSg+NYXy7L46MS5G5BtUnVX2+qM0VvgfLR2WMQysipn1A2wvO9nv3c863tJMGy55udzk8Y3GNqbi1ZlNJb6Kou1PZqaWOMz1I6wH7kIaejy2P7/Q69SrF/uscmf/AHvWU/8ArKi/7xffN3GeQ5b9gZrgFZBRZti1Q6ptzqjtFVMcAJKeQ/RwGhvt3IOg4kRin8SGWUFL9nZT4fORob+wdBhtdB8VSyv+rJu3yn8A7X1PqnYw8BtWfzeMivz1/GlzxGwXqzfDXRlXU08rZaqN22S6jee5aGt9PUuJ9VK8g57o6TkW6YRgOBX/ADe921w+0ja2MipqZ5GgySZx119ta1+qRvbSBIuLL/ydk9Jc73yBitFjFHPK37KtQkdJWRRgEONQ77uydEAAEd9j0VSY/Jl3h65Tzj7UwHIcqxTJrrJeaW7Y5S/FzU73lxdHPHsEAbA3vXYkb6iA7EZ8SGdchZP4cL5b8m4KueP0LH0032tUXWnnbSuE7AHdDR1Hq2Wdv466RgqZq3w+R1lQ7qmmx4Svd9XOptk/0lUNzvf+UOXuDLxasO4xya0WNjYp6p13o+mvuJbMwshp6Rhc/XVqRzzrsw9lfVBRVjOAKW3PpJ21jceZCaYxkSCT4YDo6fXq32167S9CvPB+QPB7jBJ0BJWdz/rcqQ+ImXIblXU3FHFWSZpQ0VQ6CW607oqOjkkB27y5Hn5/XfoPUH3BPt4aMYu9v8HtoxjI7ZcbNXSNroZqesgfBPEJKiXRLHgEdnAjY9wVCuK8ny7w/YaOLs24uy27wUFVMbffMXt/x0FZHJIXjq0QWP24gA99aBA13e0RXnDNs5vuT8YXDJOJK/DpLfldI6luNVcIKkPcXAmIBncb6A76fKry8T36JWbf6mz+ujVQ8zu5Z5QueDXmm44vlnxm3ZLSOjoKin864TEkl1VNHF1eRFG1vTpx9ZCT7K6vEVarpe/DBl9qsttq7jXz0rGw0lHC6aWU+aw6axoJJ0Cew9k/BmcE2C3434bsKt9tgZEyS0U9XKWjXXLNGJZHH8S55/7FWXjHpIoeOsNyaAeVc7XlNIaWpaPnjDmvLgD7bdHGf2sCufjSkqqDhXD6Guppqaqp7JRRTQTMLHxPbAwOa5p7ggggg9wQqw8WWP37I+G7NRY9ZLjdqmPIqSd8FBTPne2NrZOp5awEho2Nn0Gwk7PF8Iii/I2S3jEOLrzkWP45W5DdaWEfCWyihdNJPI5wY35GAuLQXdTtd+lrllVcc5ckX6K6UHDvGLxLnWQt6XTsPy2ikP36iQj7p1vp9x3Pr0h0+4w44sXFnHFFiViaXti/OVNW8akq53a65X/iSOw9gAPZc28MZnV4DHdsnzHhnma+Z5f5jNdbrHi5LA3fywwl0gIjAA7aG9DtprQL6wjmD8tsqFk/uXclY7uJ0vx2Q2T4SmHTr5fM6z8x32Gu+itWDT5PzxQ2vkivwTCMGv2bZDRBr7hHaWMZBSkgaEszjoO1oentrewQKo8QOe8i5N4dMjtWScDXSyW90cUjrpPdqaZtK5szHNf0tHUe46e38Yrf278r+Aub87u9Zgd+yzEstuBu0Vxx2n+KqKOUl5dHLFsHpBeQDvWgCNkkDF5qyfkzlzhC+WXCeMcntFnMAlq6m9UXl1laGva5sFNStLpHFzg0l50A1ru3cJO0X3xrUzVvC2IVlQ7qmnslFK931c6BhJ/pK3F+rai24pc7jSs656aklmjZrfU5rCQP6QtPxrSVVBwtiFDXU01NVQWSiimgmYWPie2Bgc1zT3BBBBB9FJyA5pa4Ag9iD7rKufvBxaaSLw3xZUXefd8huFVWXKqf3kkkbM+MBx/Y3q19XuPurqyvHrVlmD3bGr3EyS33ClfTzh/oGuH3h9CDog+xAK55tdByP4aMjutusOFXHOONLjVuraSG0DzK60vf96Pytbez9nbsDtpJByck5U5V5bstRhfF3FWT4224xmnq8iyqn+Cjo4nDpeY29+p2iRtpJHs33GrNuoj/ABDjF35m/g4qjBJ7kIKgyyUlDVTbLdQ1DZomu136OodHp2A7DsFKbBy3y7gOL0Vj5D4FyGsFugZTOueLvjrWTMY0NDxE0/L2GyOr9w9BOWYrk/EXhxoMY4js1DfrtamRhsFwl8gVe39c797A63bfoFwA2O51oxODxJZDTRijv/h75OprvrQp6G3fFQPd/ky/LsfiGlOxNsU5nxTkPAL/AHrDKic3G0QSmptddD5NTTStY4tbJGT7lpGwSNgjewVRHhozHL8f4LgrbPw3f8lmu9bU11bfKeupWCtlMzmk6e8O+UN6e/uHEeqsLg/DM0quYc45jzbG48XdkjYaeksZeHyMiYADJLrsHHob69yS8kAa3orbQ8leGu/3S2Y/hNwzrjWuq31tJDaPnrrQ5526MRa29n0127bJaSQX9DacjZJn3IfFl8w24eHfJei40j4o5JLhROEMutxyf3z1a8Nd+5THCaTKbf4PaW3ZrSy0t8pLBPS1MUz2ve3y43sZ1OaSCSxrTvfuonNzlydmk8Nm4u4VyW31U7w193zGlNFSUg/WcQCTJrv2Dt/gfRXpX0BumN1Vsq3taaqmfBK6MHQ6mlpI3+0pVU94Q/0OcS/zq3+2zrH8Yn6IWR/6ej/tMag3FGZ8gcG4C3ifJOGcyvlbbqidtsr7FSiekrGPkdIC6XemDbyd9yARsAgqf+Ju2ZFlvhCulJasaudRd6v4KU2mkiNVPG7z43PZqPq6i3vst2OxPonqLCrP8AlR/IDv7Oq/8If6HOJf51b/AG2dWHcYpIOC6uGaN8cjLC9r2PGi0inIIIPoVXnhD/Q5xL/Orf7bOp4rS+Hz9I3nr+Xqf/bULzyEf3IfG9acoZ+ZxvkSEWuv12ZFcI9CJ59gXbaB/nyFbXgzH79aOe+a7hdbJcaGjuN6gloqiqpnxR1TAZ9uic4APA6h3bv1H1Uu5549fyVwXeLFRtP2vTtFwtcjDpzKqLbmdJ9i4dTN+3WVfUQ7xKXKuyNmL8H2GodHcsyrmtrZI+7qe3wkPmefpvQ/aGvC3XiDtlFZvBnldntlM2noqK0x09PCz0jjY5jWtH4AAKJeHyy5zl/It75n5Tx+us16NFBYrbQ11M+B8UUbGunlax4BAkkOx27bkHcK8c0xejzXju94lXvMdPdKKWkdIBsx9bSA8D3LToj9idK1PELg7w94I5pBBx236I/1aNVR4yHtbxJiLS4Auy+h0Pr+bnWiwTkbk7g/E6fjfkLibKsihtINNbb5jVMayKphBPltd6Buhpo2Q7Wtt2O8V5kpeaOYbPjuWVXH12sNjt15p20OPNgfU185eSX1dQxrdxMYGhoBA11nfsTZOUdooiLCuA+E+VsxoeBJOLOILDUXbOKqtrKuWpLAILZTnpAkLnaaXnWmg9tkb2SGm9PCMzCp+MK+42xtU7NX1LmZTLdHddd8V1Hs8nuIyeotH16t7cHL38IGIXHE+Capl9xiqsl3qbrO+ZtdRupqiWMdIYXB4Di0bdrfbude68eWsCyjA+UKfnfiO1T19xJbBkeO0bC43anJAMjGNBJlHbegT2DtdnB27zcRicjU0eVfwhXHOL3xvnWi12aa9U9NJ3ZJVdcoB17lvkxO/wCr+PfpJUdytg+R59QYjy3xmya2ZrYAaqjorvA6ldUwyN/OUszH6LHere+h8zxsdQcNbF4lMopqL4C8eHvkiPIWjpNLR0BmpXv+rZ/4u/cNI/ap2rAyamjxj+ElwqtsbfJflFlqoLvFH2EwijkcyR347ijG/wD8Gr7ynJ7JhmH3DKMjrmUdsoIjNPM76ewA93EkAAdySAqg4pwLOb3y7X838s0cFtvU9J9n2awwyCUWul3s9bh6yO2fQ/rv3rYa2uuab5k2YeIajsGVcW8i3TjbHZhP8NYrJJVNvNUACHPcS1vkjZA0SSA7+N8rNEz4gxi98p8h/wDCC5EonwMc0x4lZJu7aClPpUOHvI8dwfxLh26OnI8ZoJ8Jd27elbSf1wWyZ4i2Rxtjj4E5rYxo01rcW0APoPzqlvImIRczeHqux6SGqtEl6oYqiBlxh8uajm+WWNsrASWua4BrmgnXzDunvKJtaiHWKic0ggwRkEe/yhUB4j3NHNPBTC4dRytpA+oD4d/7QtbivNfJnHeJ0uF8j8KZrdbxbIW0cFysNJ8ZT17WDpY4vHYEgd9dR99DehF8ts/MvIPOXFvI2S4XXWe10uQQR0lip4n1UlvphIx8lVVva3UZeQ0aIGgzvrWykyjsRFWnM+eZ3gWO2muwTAajLqmqr201RBCHnyWEepDASNnt1H5W+/srJYXOja5zCxxGy0nevwWVfSIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgrnkbJ+WccvFJJgXG1FmFrdAfiWm6soqiObq0NdY0Wa+myd+2u8a4U48zW2Z5mHKnJUVFR5JlD4mC10cglZQwRN6WMLxsOdoMHYkaaDvZIF1oroIiKAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiCgs4yDxJXanv2F2XiezMhuBnpKTI/tuPyYaZ5LA98J+fzAwg9vfuGkdlZXE+Bs4y4asODtqm1T7dAWyztb0tkle90khA+nW92t99aUzRXQREUBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQFHMmveUWmenZj+Ez5CyRpMr46+Cm8ogjQ1IRvf4fRSNEERwrNKzKbhfbZdMbnsVws1RHT1FNLUx1GzJC2VpDoyR917VLlXuD/AOGblD+UqH/6XQLackZFXY9gkosvS6+3KZlrtLHdwaqY9LHH/JYOqR3+TG5UeOL8k2rKc9veL0tHUwPtxJp6qXXl17GSGGZ0WvURzNMbt+5afQqaKqcsxmn4+4/xnIrBFLIcJAdNodUlTQOaGVgd/GcW/n/xfEPqrSgnhqqWOpppWSwysD45GHbXtI2CD7ghBprbk8Fyzy+4uylkZNaIaWaSZzgWyCcSEAD215Z3+1eWTZbTY/VUFsp6SW53q5SdFHbadwD3tBHXK4nsyJgO3PPb0A25zQa5qMujxjn7OqWioX3W/XCktUVstMLg19S8MqCS4nsyJoO3yHs0fUkA73h99Hd7RX5LcpJZsyml+FvzapgZLQzM7ikYzZ6IWdW2aJDw7rJcXEpgssb13REUGituTwXLPL7i7KWRk1oipZZJi4FsgnEhAA9teWd/tW9Ve4t+kTyF/qVo/wByoVhIC0WG5NBmWD0GS01LJSxVjXObDI4Oc3pe5vcj/NW9Ve8G/wCADHf9HL/XyINlfMlza332aks/G1TeKNnT5day6U0Ak20E/I9wcNEkd/ptRq8cq5hYaq2U914nr4pbnWMoqWKO70ssksju50xridNaHOcfRoBJIViX6+2rGcarb/e6xlJb6OMyzTP9gPYD1JJ0AB3JIA7lRHCLHdbtfZeSMwpH093rIjDbbZL/APcijJBEZH/TSaa6V316WDszvROqmYU1HNUOaXCNheQPfQ2q0sfJmc5Fi9vyG1cQ181BcKaOrp3m80jXPje0OaelzhokEdjpWLdP+Q63/QP/AN0qJcM/o6YJ/IFD/UMUHrj/ACNQXTI48ZvlmueL5BKx0kNturWf8Za37xgljc6OXQ7kNd1AdyAFM1XXOUcUPCV1vjWsFwspjudum180VTFI10fSfYuPyH6h5B7FWKgrCz8m5hkNs+1bFxTX1tudPNDFUfa1LGZPKldE4hrnAj5mO9VIsdz6ivWSS4zcrRc8ev8AFB8T9mXRrOqWLfSZIpI3vjlaCQD0uJGxsDahfEGcYVaeIqSguuX2Ghqoa24eZBVXCKJ7N1s5HU1zgR2IPf6rYuuVDnnNuLXXFJ2XC2Y/DWSVt3px1UzzNG2NkEUo+WVxPzu6SQ3y27IJANE2yW6X21W6KewYxLf53SdD6eOripixuievqkIB7gDQ791U5psqtla65VHGV9jstJI6vbaJ8koRb6aQfMZdE9Qa0guDHPMbT8waCAReSrC8OdyrmM+KUricMs84be52ntc6lpBFC0+8TDoyn3Oo/wCOkEo4/wAtnznAaLKJrFVWZlZ1Php6p7XPdHvTZO36rh3H1BB91lUWTwVnIt3xFtLI2a20VLWvnLh0vE7pmhoHrseQd/5wW8a1rGBjGhrQNAAaACr6xfpO5p/INo/ra5QWEo9k96ya0upRj2GTZCJA7zTHXQ03k61rfmEdW9n09NfipCiCH4Zmtdk17vlmu2MVFhuFndAJoJaqOoDhKwvaQ6MkegWzyjJ4MXprXNPSyVAuFzprY0McB0OnkDA479hvZUaxD/D1yR+22f2Ypy5/yXiX87LV/aAqJLmOSsw7Ca7Jp6CespqBrZqmOA/OyHqAkkA9wxpc8j3DSt1FLHPAyaGRskb2hzHsOw4HuCD7hfyop4KuklpaqJk0EzDHJG8ba9pGiCPcEFQDieontdqunHNwle+sxSoFHC+Q7dNQPHXSSb9/zf5sn+NC5QSW75RBbMxsONR0slVXXd0zgGOAFPBEzqfM/wDyQ50TB9XSN/Fb5V1x9/8AtTmeRclS7dTVMhs9m36Cip3uD5W/6WfzHb92siUurLCKzL7Zf/ti7QGgimi+AgqOmlqfMDR1TR6+ct6dtOxrZ9UG3REQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQFDr3kGb2LIKvyMJmyS0StYaJ9oqIY6iF+gHMnbUSMaWl3cPYToHRb26jMUQQnjuxX6hOQZJlNLT0d4yG4Ctloqebzm0kTIY4Ioi/QD3BkQLiO3U467d1iXzChm/LLJ8wsFFXYtZ6HpoKWvZFURVlXMfzkzozv+9sY1jeoDvI8j0BVgomiGf3IOJv8AyX4Z/wCpKb/6xf3jWzXvGMWqMUusDvg7TVyU1oq3Steaih7OhB0SQ6NrvKPUBvygRsHamSIIRYsZq6TnXMMqq7bE2CuorfTUdaSxz3iMS+awaPU0bMe96B7euu3ll+L3ejyaLkDBoGPv0LGwV9tLxHHeaUH+9OcdBszNkxyH0JLXHpcdTxE0fMT3SQMe+J8TnNBMb9bafodEjY/AkL6REENsNjulFzPmV9qaXot9xprdHSzdbT5jomzCQdIOxrrb6gb322pkiICh3FVjumN8QWWyXql+Fr6Zkglh62v6SZXuHdpIPYj0KmKIKezNud3PmKmfU8bXW+YnZPLqbfHRV9DGytrSN+fK2adjtRb0xhb97b/ZqkP5d55/5Esm/wDWlr//AFpWAiujHro5J7TUwxt3I+FzWt36ktIAVTYFeuRcU4uxvF63hrIJqi122noZZYrpbOhzo42sLm7qd62PorhRQVxUWTLeQbtRDL7TBYMZoqiOsNo+JbU1Nwmjd1x+e5n5tkTXBr+hrnlzmjZABBsdEQQPjHEH2PjSktuQWWliuDaqskka9scp6X1UsjD1N2Dtjmn17b16r7sePXbD+RaqlstH52I3gyVj4mSMb9k1nq/paSCYptl3S0Hpk6jrTyWzlEEG5Vqc7jwgUPH9lqq6vrZm09RUUlRBFLRU535ksfnPY10muze/YkOPpo6XH75k+L4zRWCycEZJS0FHGI4om3S1nt6kkmq25xJJLj3JJJ7lWmiDU47dLrd7Q6qvGM1uP1AkLBR1k8Ezy0Aaf1Qve3R2Rre+3p6KCXH8ssb50vuRWvALnkVtudpoKVk1DW0cPlyQyVLnhzZ5mH0mZogEeqtFEENs2W5dcb5T0Vy4rvtnpZCRJXVNfQSRw6BIJbFUOedkAdmn1+i+77fs1sWQzPpcMlySzSxN+H+yaiGOqgl7hzZWzyMa5h7EOa7Y7gt91L0QQfj6yZBT3HI8syqigt90v9XHKLdDMJhRwRRNiijdIBpz+znOI7bfob1te3Itjul9oMdjtVL8Q6kyG310462s6IYpg57vmI3oDeh3PsCpkiAqs5SxPM6u/wBFkHHYjZc66kkx+5yulbH5NJKeptUNkdT4H9TmtHc+Y7W1aaIMGy2igx/HKCxWuEQ0NBTx0tPGP1WMaGtH9ACx6yvvUOW2230mPmqtdRHK6runxTGfCOaB5bfKPzP6ySNj7uu/qtsiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICLQZNnOG4XTsmyzKbRZWvG2CuqmROk/zWk7d+4LU47y/wAXZZcW2/Hc+sFfWPOmU0dYwSvP+SwkF37gmCaoiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIih+fck47xxDZJchZWubeLlHa6b4WIP1M/fT1bI03se/f8AYgmCIiAiIgIiICIiAiKH59yTjvHENklyFla5t4uUdrpvhYg/Uz99PVsjTex79/2IJgiIgIiICL5kkZFC+WQ6Yxpc4/QBQrjPljDeW7FW3fDaqpnp6KpNLN8RA6FwdoEEA+oIII9/qAgm6IiAiIgIofYuScdyLlPJOP7eytF2x5sT610sQbERI0Ob0O2Sex79gpggIiICL5kkZFC+WQ6Yxpc4/QBQrjPljDeW7FW3fDaqpnp6KpNLN8RA6FwdoEEA+oIII9/qAgm6IiAih+Cck47yHNf4rAyta6x3KS11fxUQZuZnr0aJ238e37FMEBERAREQEUGynlvC8O5Lx3BL5V1Md4yB4ZRMjp3PZtz+hvW4em3dvf8AHQ7r35K5PxTifEIckzCoqYqKaqZRx/DQmV7pHNc4DQ9B0scdn6fXQTBMkWPQ1tNcrXTXGjk8ymqYmzRP0R1McAQdHuOxCyEBERAREQEREBERAREQEREBERAREQEREBERAREQEWly7KLZhWD3PK7yJzQW2A1E4gYHv6R69IJGz+9fVgyW2ZHgluy6gMrLbX0TK+IzM08RPYHjqaN6Oj6d0G4RQnjPlbD+W8erL1htTUzU1JUmkl+JgdC4PADgQD6gggj/ALdKbICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAqs585TquLuMmVNkpRW5Nd6ltss1L09XVUP9Hke4aO+vclo91aa5u8Rnl03iJ4IulxIba4b5NFI9/ZjJnOp/KJPp6tJH06SrOxtMB8MOMU8H5Tctj8uszrgJa6qujzNBC4+sccZ+Utb6bIPp2DR2Ujyvw08L5VaJKQ4PbbNOW/mq2yxNo5YXezh0ANJH+UCFbSJtHPHC+X5hhnL1y8P/JV1ku9ZSU3x+P3uXfXXUn8R5PcuaAe5JPyPGyGtJhfPnPdxoeT8Qs9jsvItoZZ8oYy4OhpnU8N6hjlaHQwFsn/GA/R01wAcHD6qU8k9FZ/CIcTU1uINdS26snqyz1ZAY5g3q+gOpAP2/isjxO/8/wDhP+etJ/WRrXqLB465koeR8gqrTS4JnOPup6c1BqMgtYpInjqa3pa4SO275t616Ar0vPNuDY5yfdsJyCpqLXNarOL1VXGqaxtIITIyMNDurrMhdI0BvR39ASdA2KuTcjwm05x/CdRUl8hZU0Fux+K5SUko2yodG4BjXg/eaHva/R7Ho79lmZVTaTxccdtYauHF88qLQD/yzFZT8J0/xuovDte/3Vb+I5ljGeYtBkeJXinultm2GzQkgtcPVrmnTmOHu1wBW8AAaGgAADWlzZYrfFxp/CFVOM461tNYsxsRulRbovlihqY3PHmNaOw35Tv/AJ44ewTii5+QOTMK4wx5t4zO9RUEUriyCENMk1Q7+LHG3bne2z6DY2Qqyh8WvHLJ4XXvHc4x+3yuDW3S62ZzKbv6HqY5x1/1Vo+NKCLkbxrclZnkjW1bsQmhs1mpZh1Mpfvh0rQfRxMbiD9ZHfQLpCrpKSvoJqGupoamlnYY5YJmB7JGkaLXNPYgj2KcQedsuduvNoprraa6nrqGpjEsFTTyB8cjT6Frh2IVY3HxF8a2S65lQ3+srbV+SdRT0tXLUxNLaqWZryxlO1jnPkOo3b21uvX0BIg/hxbLh3M3KnENLPLLYbJXxVtrje8u+FZOHOdECfYAs/eHH1JUa4wwe0ZN/CA8qZBeaKGtjsc0L6aGdoexk8g02XpPYua1j9H2LtjvpXEXTjXO2B5DxXcuRamS44/j9vqTTSVF6p/IMh6WODo2tLi8HzABruSCAFEG+LXj6oZ8RbcUz65UHq64Ulkc6Brf4xJcDr9ytvN6rD6HBK+tz024Y9AGy1f2iwPh+V4c3bSD1HqDdDRJOtBVfD4ocCqoGyWDFM9vNDrUdVbMflfC4DsOknXb9yirGwHkbDuTcWGQYZeI7hSB/lyjpLJIX6B6HscAWnR/YfYkLAzDlbF8Hz/G8TvzauKe/MqZIKwCMU1OyBnXI6Z7ngtGj6gH076VE8DZDbLn43ORnY5ZLrYrVdbTDcZLdcqQ0kjZ2uia55iJ7dTpJHb9+o/Ve3ibxeizPxM8L4xc+o0NbUVbKlgJHmRAwuezY9OprS396ucol9Z4t+NonTT2qxZrfLZC4tfdrbZy6lGvU9b3NOv3Ky+O+TsM5Txl98wu7Ctp4n+VPG9hjlgfrfS9ju47eh9D7EqU0tLS0NDDRUVNFTU0LBHFDCwMZG0DQa1o7AAewXN2IW2mw3+EgyiyWKKOjtl9xtlzqKSJvTH54kYOsD2O/MP/AJxynFV0uodyfyVYuJ+PZsxyKkuNVQxTRwOjt8bHylzzoaD3tGvr3UxXPfjS/RQuH8oUv9Yk7EhyjxMcd47lFZj1vo8iyq40JLKyLG7easU7h6tc8ua3Y770Togg6IIW24056475VulTZ8drqumvFMwyS2u505p6hrQdEgbIdokb0SRvupHxvhtowLjCz4zZ6aOKKnpmGWRrdOnmLQZJXn3c52yT/wC4Kk+frbTY94neF85tETKW7Vt9ZZ6yeNunVEEjo2ad9dNkkG/o78ArxReeb55ifHOKSZHmV4htlva8Rte8FzpHkEhjGNBc5xAJ0B6An0BKqY+Lbj8QGt/JLPza2jqfdBZD8MwfUu696139FZ/It5wDHcN+3eSJLbHZ6KojnY+vh84NnG+gsZol0nrrpBPqVXrfE9hlXCJbdhPIlzpJBtlTSY9K+KRp9wSRsEfgpILSxDMsZz3E6fJcSu0Nztk5IbNECNOHq1zXAFrh7ggFb1ct+FG60NRyxzBb7Ha6602Q3Kmr6S21sBp5KUy+d1NMR+591o19GhdSJZghON8oWDJeVcm48ho7lQ3zHxG+eKujYxtRE/u2WEte4uZos7kNPzt7eupsudOeYn8ac04Tz3RMLaKGYWHIgwfepJSeiRwHr0Eu/aRGPZWVzNyJFxvwbecup5GSVghENta35vNqZfli0P1gCeoj6NKZ+DOw7kyxZzmGU2CxUlxd+TdWKGrr5Y2Cmln79TInB5c4tIIdto129dhQ/KfEzxvjmV1GNW6G/ZZdaYltTTYzQGs8h3p0ud1Nbv2IBOiCDoqvsltd34D/AIO6vgoZZYclrIo33Csa4iRtVVyMbM7qHfqa1xYHevytKunh3BbLx5wzYsfs9PEwikjmqp2tHVUzvaHPkcffZJ19AAB2AV4Gt4+57485GvsmP2yrrrXfmNLzZ71TGkqS0d9taSQ7t300kgDZGlY9VVUtDQzVtbUxU1NAwySzTPDGRtA2XOcewAHfZVE+LTGKap4Nmz6gf8DkuKzwV9uuUPyyx/nWtczq9en5urX8ZoUY59yC553x3w9h/wAQ+3Umf3Cidc3QktPlObE50f7NzA6PuxqZoltT4suN3XKenx+yZllFNTu6JbhY7Q6anaR6/M5zSQPqBr6bVdc6cn4XyhifG9yw+7iq+GzaijqqWVhinpXkP02SN2i3ejo+h0dE6K6us9ntdgsVJZbLQwUNvpIxDBTQNDWRtHoAFyx4sMHs9Lyfxpn9DBHTXCpyGlt1aYwG/EgPD43uA9XN6Xt366cB7BJmpXSec5hbMA49uuY3mCrnobbF500dI1rpXDqDflDnNBOyPUhZ2OXykyfDrTklBHNHSXSihroWTgCRrJWB7Q4AkB2nDeiRv3KrvxL/AKJ2b/6gP6xikvEX6PmCfzet/wDZo1PFfzkrkyw8WY5b71kFJcamnr7lFa4m0EbHvbLIHFpcHvaOn5Dsgk+nZTNc7eMcgcRYn39cvof6uddEp4C855m09LLUPBLY2F5A9dAbXosW5/8AIlZ/oH/7pUFLO8WXEsXHdpyuomu8Lrs6UUdo+GbJXSCOQxucWMe5rWlzTolw3o67g6tixZVbb5gFHmDmT2u31NIKwi5hsD6ePWz5o2QzQ9e/Zc3+B3B7RR8N1GdT0UM14r62WnhqntDnwU8eh5bCe7QXmQnXrsb9FIfFZUV15bx5xfDWS0dBl2QRUlwlidpzoGOYCz8QTIHa9ywLVk3Eajkbm7hDkuiGP1OPZ7ltroKrzzXY1RTNhZIGubsyB7HFoDj7EHsRvsVTnI2M8EXnGMLuvGFXcpjVZVS2y50tZX1Jnp2PD9tfHI7cZPSdOH0Oj2K73s9ntdgsVJZbLQwUNvpIxDBTQNDWRtHoAFyx4sMHs9Lyfxpn9DBHTXCpyGlt1aYwG/EgPD43uA9XN6Xt366cB7BX5vJV2NocI8PPDF5ulvorq6yUL3XCohbO6qnc53Qw9JlePo3t1AeqmuOXykyfDrTklBHNHSXSihroWTgCRrJWB7Q4AkB2nDeiRv3KrvxL/onZv/qA/rGKS8Rfo+YJ/N63/wBmjWfNV/OSuTLDxZjlvvWQUlxqaevuUVribQRse9ssgcWlwe9o6fkOyCT6dlM1zt4xyBxFiff1y+h/q510SngKu+G8twTMsMuVy4+xn7At8F1npKin+ChpfMqGhhfJ0xOIOw5vzHudd1Yi528G3+BfJf5113+5Cng6JUWzzkbDeNMa+3MzvUNupnO6ImEF8s7/AOLGxu3OP7B29ToKUrmjC6GLknx5Z5f8ka2qgweKnt9nopvmZA+QOJmDT26txyHev1x/FCSDeR+LfjpkkUt3xrOrJbZHAC63GyltNo+/U1zna/Y1XdaLxa7/AGOlvNkuFPcLfVRiWCqp3h7JGn3BCyaingq6SWlqoI54JWlkkUrQ5r2kaIIPYgj2XOPAkL8F8S3KnEFvke7HqGSC7W6nLiW0nnsa90bfoNSsGv8AI37lOx78U/p580/6C3/1LVcmfcg4txphVRk+WXAUtHF8rI2jqlqJD6RxN/Wefp7dySACRzJFyljXFHi/5qv2QPkmmljt8NDbqcdU9bMYW6jjH9Gz6AfiQDm8KFnNXPF8yzl2SVmWY1N0W3DKuExw2qI6InDHf3x+9DqI7HpcfWPpueo6Fi5IsVPxS3kHKaevxK1GITPjvrGRTxtJ03qZG5+nO2NM31dwNb7Kvh4o8PlpxcKPBeSKyzuHU28wY+80jh7EPLgdfuXv4oMEyXO+GqOHFbey6Vlpu8F2fanO18dFG2Rroh9T84OvfRA2dLXW/wAWHHVHFBS5zY8pwWs0GPp7xaZQyN38VrmNJI/EtH7AkgtbBc9xfkjEI8mxGvfW290joS98L4nMkbrqaWvAOxsfh+K0HDeW4JmWGXK5cfYz9gW+C6z0lRT/AAUNL5lQ0ML5OmJxB2HN+Y9zrupZjF7xrIsahvWJV9BXWuqLpWVFEQWPcSS4nX63UTvffe991R3g2/wL5L/Ouu/3IVFWVyRzNgPFjKaLKLpI64VY3S2uhiNRVT99bbGPQb93EAkEA7URs/il43rr3TWy/W/KMQdVPEdPPklsNJDI4+n5wOc1oP1dofior4W7fDmeQZ1zVf2tq7/cL5Pb6Z8o6jRU0bWkRx77t7PDf2Mb9Sug8kxyzZbitdjmQUEVbbq2J0M0MjQQQR6j6OHqCO4IBCcQUP4UyDcOWiDsflnV/wC1TbOfERxrgWWOxatq7jdr7GA6W2WWjdVSxbAID9aaDojtvfcbHcKtfBdajYca5CsbpzUGgyaWkMx9ZPLYG9X79bVjZby9xHxtyHW26WGSry+vaySspLHbXVVZK1rAGeaWD2b06Dnb1o60Vb2jDx3xO8b3vKaPHbrTZFidxrXeXSxZJbjSCdxIAa1wLmgkka2R669eyuZce+Ivl3EuQfD9eLQ/j3PKSthMVTRV9zsL4IqWRsjduMhPybb1N3/lK0OSM8vdg8BEmbUNRLHd58eodVDXHrjkqRDG6QO9Q4eaXA/UBMGzy/xJ8cYplc2MUrb1lF5pyW1FDjdEax8B/iudtrd77EAkg9jpZWBeITjzP8rGLUcl0st+cwvjtd8pDSTSgAk9HctcQAToHegTrsVncFYLZsC4Jx622uCMT1VFFW11UAOupnkYHve53qe7iBv0AAUsvOIYxkN8tF4vdko66vs85qbfUTM2+nk1rqaf6D37bAPqAROFRXNMvwOy8zYNjmRYybhkN3knFmuPwUMvwRY1pefMe4Pj2CPuA7919c05dg2E8Vy33kTGzkFkZUxRuoRRw1e5HH5HdEzg3sffex7Kt+af0zuDP9PX/wC4xenjV/RTrP5Spf8AeKudIvS+XmjxvDblkNXFK6jttFLWyxwNBeY42F5DQSBvTToEgfiFgYJmdr5C47teZ2WCrgoLlGZYY6xrWytAcW/MGucAdtPoSsHlD/ABmf8AN+u/sz1FPDD+iVhP+pv/AK6RTxUv5J5CsvFvHFbmuQUtfU2+jdEySKgYx8pMkjWDQe5o9XDff0UkoauO4Wumr4WvbHURNmYHjRAcARvXv3VI+MQj/gg5H3/8fR/2qNXFjP8AzJs/+ow/1bU8G0REUFMDxQcWsxavvVbPdKN1LeJ7JFb5KZslVWTwtY55hjjc7bPzjR1OLe/Y62N62k8W/GAvlPbcitmW4p8Q4NiqL9azBE7fodtc4gd/UgAe+lCvCJhtokyrkbPKmmjnuTMiqbbTSSN2adgPW8s+hf1tBP0YB9VevMeL2nL+C8ps93pIp4zbZ5oXPbswzMjc6ORp9i1wB/7Pda4RN45I5YmyxPa+N4DmvadhwPoQfcKs8355wTCcqbirm3fIciLet1mx2idW1MbfXbwCA327E70QdaO1DuGszutB/B5UOZyONTXWmw18kPWN7FK6dkTT+AbEwfuUF8PHJWG4RxBT1dbi+b3LI7zJJX3e7wWCoqfjJXvcRqYA9bQND11vqPqSmKufDefsFy/Lm4nPT3zGMhkHVDacloXUM84/yNktcfXtvZ0dA6KtJcq8559iXJvE9XbrfhOfsyOiIrLLXfk3UxyU1SwhzemTp20O1o/tB9QNdCcdXa7X7iTGrxfqWalutVbYJayGaMxvZMYx1gtIBb82+xUsEmVR5n4j+OcOyyXFovtnJb5CdT27HKI1kkB+jzsNB9i3ex7gLdc65TccL8OmXZJaJHRV9NQllPK370T5HCMPH4t6+ofiFrfDvg9pwnw+Y42ghjdW3SihudwrNbkqJpmCQlzvVwb1dI/AfiUn6P5gniG46zzJxjEEtzsN/cNx2m/0ho55R/kbJa4/5Idvse2gp3leW45g+K1OSZXdoLZbKYDzKibfqewa0DZc4+zQCSqy8UOHW7I/Dzeb24CnvGOxfa1tuMfyTU8kRDiGvHcdQBGt+vSfUBQfku1ZnzB4TOOMzs9nbfLpQTUN9rrM49IuAbERI1oPqSSfl92udrZ0DciJd/wo8QdTC4R4JyRJZ3DqbeGY+/4RzfYh/VvWu/opJW86YiOJKPkXHLXkeWWmrq/g2RWK3OlqGv04uLo5CwhrSwgn6keu1FKHxZca0/k02a2zKMIrHaa+C92mVoa73AcwO2PxIH4gK48bu2PXzGqa7YrWUNZaqrqlhnoS0xvLnEuPy+/UXb997332pVckcG+JKutONZJFlGL8pZdNNf6manqKSiNeKSEsj6adznygsc0hxMY7DqH1XUN85HxTFuM6fOssrn2G1zwRTBtfGWztdI3qbEY27Jk9dtbs9j7AlVB4P/8AmBnv89a7+rgVxcg3PBLLg8135GfbWWOkljnc64RCVgla4GMtZolz+oDQAJVvYqz/AIW2AOhNZDiWfzWwN6nXOOyE07W+uy7r3rXf0VsYdnWL8gYezJsNukd2t7yWh0QLXNeACY3Nfotd3HZ2vUH0O1WbPFBhVXC2a04byFdaN43HVUWPSvikHsWkkbH7lBvDDebfVeInl6jsFpr7PZaqakuEFtr6Y00tM9wf1gxb+TZce30DfZMRenGfJ+P8qYxV3mw01wozRVslvq6K5RsjqKeZmtte1rnAeo13/wC0FS6qqqehoJ62smZBTwRullledNYxo2XE+wABK54gH9yDxzywf3nGeS4DIz2ZFdIvUftf1H9rph9Fu/E1kFykwe0cV41L03/Oa1tqjI9YqXYNRKf8kNIaf8lzvopnKsbkHkG1coeBrM8wsduulHbai31EdP8AaMTI3zNY7pMjQ17vlLg4DZB7Hsp9wh+jVgP836L+oYo1zJj9txTwUZNjNni8qgtth+Fgb79LA0An6k62T7klSXhD9GrAf5v0X9QxXxHhw1luCZngtbdOPca+wLZFc5qaam+ChpeudoaXydMTi076m/MTs67rTZh4kuM8Qy6oxXzrtf73TEtqKGw0Lqt8Lh+q49m9XsQDsHsdKKeDT/ATe/5zVv8AuxKT5BzPxDx5nt0sNFSVFfk9TIKi5UWOWt1TUOf0gB0zmDRdrpGi7Y99bTOVfWI+JLjnKsvpsVqY77jN7qyG01BkVA6kfO4nQa07c3ZPYAkbPYbKt9cWeJvlrG874W6aTBs5tV4ttbBV0F0ulkfSx0zusB350n5dg+nuQ36Bdj2mrfX2GhrpGhr6injlcB6AuaCf9qlgzERFAREQEREBERAREQEREBERAREQEREBERAREQEREBQHmPi628u8WVeKVs/wlUHtqaCuDdmlqGb6X6+miWkfRx1o6KnyIOabX4hMk4ot8GLeIHDr1TVlI0QMye2Q/FUVwaOwkLtjpeRrYGzs7LW70s6p8X+DXR/2bxvjWUZpepBqGjoqF0bOo+nmOd3a38Q0rodzQ5pa4Ag9iD7r4hggp4/Lp4Y4mb30xtDR/wBiuwUpwtxXlFtzW98u8pTU82bX5ojbRwHritVN21Aw7IJ01oOiQA31O3E6/wAVFnvhx7Cs6stoqrs3Esip7tWUdIwvlMDSHOcAPUAsaD9AdnsCr/RN50VZgniF425Jyqlx7Dqm7XCslhfNMfs2aOOk6Rvpme5oa0n0GiQT23sjdHchVub2j+EVmyDBLOL3V2vG4qqstIk6JK2k6gySOPt3kHW17R7lnudNPYTI44+ry2Nb1Hqd0jWz9T+Koegx+/M/hFbpkr7JcW2V+ItpmXM0zxTOl86I+WJddJdoE9O99irKj+1Hi94eobeRcpchorw0adYqi0TMrA/+Jojo6t9vvrH4fx7Ls45su3Ped2KawiehFqx6zVQ1PT0nV1GWQHu1zjvQI/Xf210k386GF8zZnRMdIwaa8tBLf2Ffamq5ry6nyXgfxC3rlaz45XX/AAfKYohfqa2M8yooKiMECcM38zTtx32G3uBI+Xe0rvGFxPLbWsw8XzKr5ONU1loLbM2aST2aS5oAH1Leo/QFdALyjpqeKV8sUETHv+85rQC79p9039FO+H7j/J8do8kz3P4o4MuzCtFdWUsZ2KOJvV5UG9nuA53v2HSDshRvhD9MHnf/AFug/wB2VdFomikvFRh+SZjwOyDGba+6z226U9zqLZH3dWwRh4fEB+sfmDtep6e2zoL+WrxUcL1Fmgihulwprk1gjFgZaah1XG8DXlBjIy0kenY6/EK7l8CKITmYRMEhHSX9I2R9Npo5X4eu2QX/AMfmZ3zIrDLYp63GY5YLdUEedDT+bA2LzQPuyFrQ4t/V6teoUg5p/TO4M/09f/uMXRaJoLnWP/GeTfzL/wDq4XRSJKC578aX6KFw/lCl/rF0Iik4HhRf8m0/+ib/ALAufPEv/hQ4N/npTf1sS6KRWXBQPiix2+11swnL7dYZshteL3yO53WzwN8x88ALSXBn6/SGuGu/Z5JGtrbQeKfh64UDfsK63W8XV7dR2SgtNTJWPf8A9H0dHSDvtsu1+KuhfDYomSvkZExr366nBoBdr6n3TRzB4Zqm/V3iP5orsntjLXdamegnmoWSCT4brEzmxlw7FzWloJHbYOl1EiJbojueYhb8+40vWHXQD4a50r4C8jflv9WSAfVrg1w/FoXJPFdTlXLvI+E8YZhQyx0fFxlnvRlO21dXDIYaVp+vS1o9fvASfULthElwRHlDBaXkviK+4TVzCAXGn6IpyNiKVrg+N5HuA9rSR7gEKlML8Q8HGNgo+P8An213TGb5aoW0kd0+EkqKS4xsAayWN8YJJLQN6BG++wSWjplfE0MNREY54mSsPq17Q4f0FJRyvm+dV/ihp4eMuLLVdGYjUVMUl+yuspjBAIY3h/lQh3dzy4NOjo7brXTtwsfnTim5ZXxZZRgQipsjxGrguNjY4gNcYQAIdk6GwGkE+7GgkAkq42taxgYxoa0dgANAL+po57svi748hoRb+RqO9Ybk8ADKq01dunkPmeh8ssaSWk+nUGn/AGmo+b8yy7knLOPcqZjFwx/BqTJ6SjoDdmGGquNRI7qM4i/Via2IgEnv1777Ib26+GGSVkj4mOezu1zmglv7D7L7VlkEY5GxIZ3xLkWH+a2F90oJaaOV33WSFvyOOvYODSf2LnzjLxEWbirBKHjLm233bGL9j8AoY5n0Uk0FZDGOmN0bowd/KGt3rpPYg99DqpecsEFQ0NnhjlaDsB7Q4A/XupKOIOfuR7zy3j2L5BYceuNtwK33+lbFcLpH5Mlzqn9Qa6KPZ/NMYJPmPqX69iuouZOVqHhzjluXXCyV12hdWR0nk0hA6C8OPW9x7Nb8ut+5LR7qwfZV7zLhN35F46gw+2ywRUlbc6T7VdLIWH4JkoklDNA7cehoA7A79Vd0Ta03KG8Y/Q3enZIyGsp46mNko05rXtDgCPY6K+rn/wAiVn+gf/ulZLWtYwMY0Na0aDQNABf1ZHP3gw/RNtf+vVf9aVJfEHxve8+wC3XHD5GR5ZjVwjvFoLyAJJIzsxbPYb0CN9tsaCQCSrcRXedHPdl8XfHkNCLfyNR3rDcngAZVWmrt08h8z0PlljSS0n06g0/7TUfN+ZZdyTlnHuVMxi4Y/g1Jk9JR0BuzDDVXGokd1GcRfqxNbEQCT36999kN7dfDDJKyR8THPZ3a5zQS39h9l9qyyCMcjYkM74lyLD/NbC+6UEtNHK77rJC35HHXsHBpP7Fz5xl4iLNxVglDxlzbb7tjF+x+AUMcz6KSaCshjHTG6N0YO/lDW710nsQe+h1UvOWCCoaGzwxytB2A9ocAfr3UlHEHP3I955bx7F8gsOPXG24Fb7/StiuF0j8mS51T+oNdFHs/mmMEnzH1L9exXcaeyJaC528G3+BfJf5113+5CuiUTQXOGd0GUcLeIev5mx3HK3IsTyCmjp8joLczrqaSSMAMqGM/WGh39u79kbBXR6JKOf6vxicQyWxoxqS+ZFeph009lobZMJ5JPZhLmhvr69Jd+AK2nAWB5Vba7KOUOQ6RlHlWX1LJ5KBp38BTMBEUJP8AG0RseoDWg9wQrnZTU8czpo4ImSP+89rQC79pXqm/g5d49xewXr+ER5TvN2tkFZW2iOiloJJh1fDvfAwF7R6dWgNH1HtpSznbi++z3ah5k4ub8PnlgHW6GNva7UwHzQPaPvO6dge5G2+vSW3siaKOZ4jqW4cL2bkXGMHvWSU0tT8Ne6G16kqLQWsJf1M9X6PTrsAWnqJb2Bwp/F1wPXWeSCpuFzqal4LHWaSzzPmkP8TpLfLJ320XK/l5+RB8T8R5Mfna15nSOrX02nAoHwpYpfLFiuXX+4Y9UYza8gvclwtNjqAWOpKc/d2w/d2C1o2BsRg60QvDwbf4F8l/nXXf7kK6JRNHLFJdLt4WeTcmZeMfuNx4vyKvddaa522HzTaZ36D2StHo3s0bPqGNI2eoCWV/ifxzJKB1q4Ys95zfJKhvl08UNvlgpqZ5HZ9RJK1oawb2frrWxvavsgEaI2F8RQxQR+XDEyNmyeljQB/2Jo5l8GdBc7VYeRrZe6iOpudJlE0FXPGSWyTMaGvcCQCQXAn0H7AsHHcotnAfiP5HqeVKOrt9BlVx+0LVkwpXzwvhLnkU7nsaS0t6mjWvbv26Seq18yRsljdHKxr2OGi1w2D+5NHKfiA5mtvIXh8yOzcY2+uvluNO2S6X6Sklp6KkhZI13S18jW+ZK5wa0NaD2JJPZW1bcNo+QvBrZcLr5PKiueLUcAm11eU/4eMsfr36Xhrte+labWta0NaAGgaAHYBf1NHMOD88niDHaHjbny03OwXC0RNo6S+R0r6mjuMDB0xva6MEl3SGg6B9NnR20THGfEGOSeSLbZOLcQuV7sLZCbvkNax1HTU0ejryi4Evk3+qQN+nptzbqlhiniMU0TJGH1a9oIP7ivpjGxsDGNDWgaDWjQCbBzrzT+mdwZ/p6/8A3GL08av6KdZ/KVL/ALxV7ZBcay0Yrcbpb7TUXerpaZ80Nvp3BslS9rSWxtJ7Ak6G/wDauYeTb7m3iLs9s4xsfE+X41SvuMNRebrkdJ8LDTRR7JbGdnzCd7GtE6Gh32LPEdO3a1U9+xGusdWSKevo5KSUt9Q2RhadfuJXLXFPL0Hh7xv+5BzbQXGzOtU8otl5ipHz0tZTveXgtLAXHRc7WgexAOiCF1sAAAB2AXzLDDPEY54mSsPq17Q4f0FSVXE/iN5areYeBLpLgVhuUWFWqeCouN+uMJgbWSGZsUcFO093AOkD3E610AdtjfTuRZvT8ceHf8tqu2Vdyhtlsp5HUtIPnfsMZ6+wHVsn2AJ9lPWtDWhrQAB2AHsojypZMhybhnI8cxWWniu1yon0cMlRIY2NEnyPJcASNMLtaHrpNRl4BmNHyBxnZszoKSekp7nTidkE+uuPuQQddj3B7+40VJFq8bsVHi+G2rG7eNUlto4qOHtr5Y2BoP7ey2iiudPCH/zU5E/npW/7kSu3OP8ABhkn8l1X9U5b5FdFEeFy20d68DWN2e4RebSVtPcKaeP+NG+rqGuH7wSodhPI1y8NFu/uY8vWm6HHKKZ4seWUVMZqeanc8ubHKG7LXgk9hsjYGtAOPVC/jmtewse0OaexBGwU0UOPFFjeU3+jx/iDHLznNznmY2R8VO+jpaaLqHW+SWVoLdN3rbdb139jfK+IoYYIhHBEyJg9GsaGgfuC+0o0ObYrQ5xx1esQuTiymulJJSukA2Yy4fK8D3LTpw/Yue8C5sk4Qx6j4u54tVys0tnYKO3ZBBSvqKKvpmdo9OYCeoN0NAHsO/SdhdRL4liimiMc0bJGH1a8bB/cko5bz3lSs8RNlk4s4TtdyqrfcpGRXjKaqlfBSUdOHAva3r0XPIGtEAkbAB3ttq5jlb+DOO8ZorLgV9ySw0UbKCpktLRJJQwRRhrZHM9Xk6H0HY7cDoG0GRsijEcbGsYOwa0aAX0mjn+r8W/A1xsclNNWXK5VErSw2R1nmkmlP/R9Lm+WT7aLtL08KGIZBjHGV+rr1Y6jH6W93qa426yVGw+jp3BoaC092ntrRAOmg+6vgQQCoNQIYxKRoyBo6iPpteiaOROL+Sce8O+UZ5gPKkdxsvxeQVF3tlf8FLNDXRShrR0FjSSdRtPprbiCQQQpTz9Fc+SuFcJ5BxbGrnd7VarzBeq2wVVM6KoqqZhcHbhPc9ge3fbXkjYXSD445OnzGNd0kOHUN6P1H4r6V30UtSeKjhuvt7Psq7XWvubm6ZY6S0VMlaXj/wAWGBnT1e33un8VA/D3W5Bc/F7y5csntAtFzqoKGd9v6w91MxzOqJjyOxeIyzq1+ttdRNiibK6VsTGyP0HPDQC7Xps+6+1NFSeI7BKvNeD6yosnWzIbBK292maMfO2aH5i1v4ub1AD+N0n2VecB3Sv5x5nuPOt6oHUtDabfDY7PSv7tjnMYfVSN/wCs9zQfdsmj3aunkTeMFZeIn9FjOf5Kk/8Acthwh+jVgP8AN+i/qGKeqms15wyTFMkuuP0fCed3mqjd5dsrKCjE1HWnoB6nSNO4x1Ej0J0N9vQO+BHPBp/gJvf85q3/AHYlFeN8ysnh85Hz3HuXaeps897vkt1ockfSSTQXCF5+VhkY1xBb3do+he4HXva/hv49vvG/BlPacoZHFea2smuVZBG4OEL5CNM2CQSGtbvXbex39TbEkUU0RjmjZIw+rXjYP7lbeRx/4nOXKXkbw8Xai49tVwuWOwS089zyGopJKalDfOY2OKAyNaZZDI5hOhoNafXY11hjf/My0f6lD/VhbP0GgimgiIoCIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgKLcjZ7Z+MeNLlnF+pq6ot9v8rzYqFjXzO8yVkTekPc0H5pATsjtv8AYpSuX/GHgNVU8O5JnwznKIaemho4TjsVYRbZiaqNnW+H0Lvn6t/VrT7KzmjpW13CG72KiutM2RsNZAyojbIAHBr2hwB0SN6P1WWqK4s4VuNkZi+WScw8iXKKOkhqPseuurpKJ4dD/ezH7sHV2HtoKPeKXP8ALcB5D4srMUnuE0tRV1rHWmnqnxRXGTUDYY5WtID29b/Q/U61tM24OlkVO8b8a8p2vL4cy5I5buF6rHxPEtgo4/Jt8Lnj0ABAf0+x6B/71pn8Qcz5bc6245tzpdrLHJUSCntuJM+EiihDj0fnCeokjR77I9OopgvtFzLVXDkvgPl/DrbfM+r82wjKK9tpc68NaaugqH6ax3m+rm7IP001w0Dom0+beUmcS8XPv8FB9o3arqGW+10PfU9TID0h2u/SA1xOu51rtvaYLHRc72vhHmHJaGO9cg8+ZVbLtUN811txuQUtNSE9xH8p1Jr0J0PT1Pqa154vHOPEWG0GN3DO6++We43CH7Pyamc6hr6Z7Dt9NOY3fO1zSSHb2ek7+gSaO0kUR5N5AtXF/Ft1zW7xumhoYx5dOxwDp5XENZGD7bcRs99DZ9lT9h435m5TsdNmWecv5BiJuEYqKXH8XPwjaOJw6mNfJvqe7RGw4Ej037BIOjkXNVfkXI/hyymyflxmNRnPHt3qxQvudfEGVtpmdstL3gnzGEAkkn0adaIAduMgyC/8b+NSyOud9uVThmc0vwMNNU1L5KeguEfSG+WwkiPr+QaGtmR38VMF+oviaaKnp5J55GxxRtL3vedBrQNkk+wXPXE+dXC70XI3P+VXu6x4eZZYrLbXzv8AIjoqYEOmZCT0+ZI5oHpvqDxvumDohFzlimP8qc7WWHPco5Dv+C49cB51psGLyimnbTk/JLNUEEuc4aOtEaII6d6XxfLnyF4crvbb1fs0uWc8c1tUyjrn3cNfX2l7zps3mj++M2O4P7AATssHSCL+Nc17A9jg5pGwQdghaDO6ioo+LMmq6SeWCohtVVJFNE4tfG4QuIc0juCCAQQoJAi4/wCEoOaebeIbZJWcl3nFsetwfSGupXme5XicPLnyOneepjG9QYNE76Tv0Gs/P7dy/wCHKkpOQ7byjfM4xSnq4obtab+7zpWxPd09TZXE+5DQR06Jb2cNha/j4OsUWkuVZc7rx5U3HC6ijNxqqAz2uasYTCXuZ1RF4BB6SSNqm6XgjlO7UzK3MfEXmDbm/wDOSRWEto6eN/r0tA11NHp6N39AoL/Rc98c5TyHg3iRm4T5DyP8qaSutpuljvUsTY6gsa5wdHLr7x+V/ckn5QfR2h0IlgrPxC3q7Y94ZstvVjuNRb7hTUrHwVVM8skjPmsG2kenYkfvUl42rau5cM4jcbhUyVNXU2Wjnnnld1Pke6BjnOcfckkklQvxPfolZt/qbP66Ne9lz7F+NvChiWU5ZcW0dDBj9AGtHeSd/wAMzUcbf1nnXYftJ0ASHgtRFQ/GlDybyfmcPK2c3G74vjrBuxYhR1clOJYz3bPWdJHmb7EMd2P0DezvLOM+zvPOcKrhfie6Q2H7Mp21GQZO+ETupA4AthhYexeQ4dz33vRb0kpgv1Fz/LwNyhaaf7SxXxF5lJeYx1sjvbhV0crx+q6JxIa0+m9O166KlHC3KNbyhiN6tGRUH2Ll9hqHWy80sB0I5fmAlj7khrul2voWnuRolg9M2k5bxHOY8pw2mkzTHqsCGuxiSSKCekdrtNTTOA20/rMeT+HY/LtOM6HkmeGryjku5Mp6646NPjdH0GmtMXswvA6pZT+s4kjfZo0oIfDbd2tLneIjl4AdyTfndlW/DmP5dlviOqbjjHLnIN547xmcRz113vEs0d2qm+sUbdhrohsEkg7AH8caqL55CxTlK+cl4bdcJzenslht1V5l6oJAeqsj62khoDCH7aHN04tA3sHaspUNzhkF+tPiG4TttqvdxoaK43aqjraalqXxR1TR5GmytaQHgdTtB2/U/VXypelERFAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBUn4uGud4N8xDQSdUR7fhWwK7Fpstxa0ZthFzxS/Qult1ygdTzNYelwB9HNPs4EAg/UBWdjywdzXcYY25pBabXSkEe/5pqpDxCwxT+JXgJkzGvaL3UvAP1aaZwP7iAf3Lb4jwbyRitVa7THz7fJsRtcsclNam22Fk5jY4FsLqgkuMegGka0RsaAUx5A4s/Lrk3Acu+3fgPySrZav4X4Xzfi/M8v5evrb5evL9dO9fTsrOKJ5cK2K22iquMzXOipoXzPDBskNaSdfj2XNPGdBynz7hf90a98uXjFrXcKmZtvsuNsjh+Hijkcz55SC5zttPr7AHffQ6ec1r2Fj2hzXDRaRsEKiaTgPLsIu1aOHOWarErHWzmoksdZa4rlBA933jCXuBYO3p76GydKQVLz3x9WYPdOOJLjypluUS1WU0oioL5Vsla1rT80rGhoOwXNbv8Ay/xVleLOmrqHGsGzyKjmrLdi2S0tyuMMberUIcPnI+m2hv8A1175D4ZH5VW2e/ZDyPdLvk9Ddaevku1fSMc0wxFxNLBBG5jIGOc4OJHUdtHqrpyi6Y3ZsRrq/LqqhprI2Py6uSv6fI6HkM6X9XYglwGj67V3pGXabtbb7Y6W82auhraCriE0FTA7qZIwjYIK5g8beYWWDAcfwds8c14qrtDXmBp26CCMOb1u/i7c9rRv1+b6KZReGfEA91w485IzzEbTWuFR8FjN9MdG/ffqYNO9d/Uj6BVbzpxxhOJWjFeL8Q+KueY5XkdLPWVtwqDV188MYc0yTSHu1oL2kDQb2efYpM0WZ4yLVW3HwxVNZRwGojtdypq+piH60TXFjt/gDICfwBPsrvsV7tmSYzQX+y1TKm310DKinmYdhzHDY/f9R7FZNZR0lxt1Rb6+miqaWojdDNBK0OZIxw05rgfUEEjSoOPw65hhldUN4Z5lu2I2eokdIbLW0TLlTwOce/leYfkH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CIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICLDut1oLJaJrpdJ/Io4B1SzdDnCNu9FztA6aPUuPYDZJABK8aa/wBmrL260UdwiqaxtO2qeyDcgZG77jnOG2t6vVoJBcASNgFBskREBERAREQEXlVVMVHRTVcwkMcLDI/y43SO0Bs6a0EuP4AElaulyzHK+qt1NQXemrJbjC6ppW0x83zIh6yfLvpZvt1HQ2QN7OkG5REQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAURzbIblYrxhtPb3RtZdb+y31XWzq3EaaokIH0PVEzv+1S5VfzNTXKrn4+prRcmW2tflUQiq3wCcRH4Kr79BIDu2x6+6QWgoli+QXG68hZxZ6x0ZpbPcKanpA1miGPooJndR9z1yO/dpaz8luVv/KxRf8A0OR/96tbxTSXai5C5Lpr5dmXWvZd6TzaxlMKcSbt1MR+bBIboED17637qiSZ1kFxsEuLttz42i436mt9R1s6txPa8uA+h+Ud1LlXvKv9/wAF/nZRf7kqsJQVFibuUc0s1XfafkOhtkH2pX0kVH9hMm8tkFXLA3bzIC7YjBPYeq3tuyXL7ByJa8QzYWu4w3hkv2bebZC+mDpYmeY+GaB739JLA5wc15B6D2Ci3FuW11qwetoocGya5sjvt31VUMdOYn7uNQflL5mntvR2B3BW2sVbV8n8i0GRTW2WzW3EquojFBWvb8a+udCYj5sbSWxsbHK4t+Zxf5jXDQA6qJNyhkFxxThzI8jtDo211BRPngdIzraHD02PdS1QLm6CWo8OWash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+GzhXGrtFcrfhEE08D+uD4+pmrGQEHY6GSvc0aPcHW9+6aK28GE1DUWHkWotdA6goZMnlfT0bo/LMEZaC2Mt/VLRoa9tK/rBnWIZTfbvZceyGhuNfZ5fIr6eB/U6nfsjTv3tcNjY2CPVMXwbFsMqbzUY1a/gpLzXPuVe7z5JPOqHnbn/ADuPTv6N0PwWJi3GmEYXk18yDGbDDQXG+TefXzse93mu2T2DiQwdTnHTQBs/sS3RLERFAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAWjyLC8Qy+JkeVYvZ702P7n2hRxzlnv8pcDr9y3iIMS2Wu2WW1Q2yz26kt9FCOmKlpIWxRRje9Na0AD9yy0RAREQEREBERAUPu3FHGF9uBrrzx5i9dVOd1OnntkLnvPr8zi3Z/epgiDX2aw2LHLd9n49ZbfaaTq6vh6CmZBHv69LABvstgiICIiAiIgIiICIiCP5DgmE5a8PyjELHeXgdLZK+hinc0fg5zSR+5MdwTCcRe5+LYjY7LI5vQ6S30MUD3j6Oc1oJ/epAiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICLDu1TX0dnnqrZbftGpjHU2kEwiMo33DXO7dWt6B0CdAlo7jU4/lFRkddK6mx260FuijAdVXWnfRyPmOtxshe0OcGje3nTSddJeNkBIkREBERAREQEXlVOqWUUz6OGOaoawmKKSQxte7XYFwB6QT76OvoVG7Jl1dfbxHQxYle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DQaAKnQAHbSm6INDjuGYzij6mWx2tsFRVEGoq5ZHz1E+vQPmkc57gO+gXHWzpb4gEaI2ERBCJeJsNNS+SgZerPFJIZJaWy3qst9PI49yTDBK1g2TskAbUksOO2TGLQLXYLZBQUocZDHE3u95+89xPdzj7uJJPuVs0QaLJMPx/LGUxvNHI6opHOfS1lLUSUtTTFw0THNE5r2bGtgHR0N7XxiuE41hlPVR4/b3Qy1kglq6qeeSoqKp4Gg6WaRznv131s6GzrSkCIMC+WS2ZJjddYL1TfE26vgfTVMHW5nmRuGnN6mkEbB9QQVnNaGMDWjQA0Av6iDU2HGrLjFLV01jozSxVlZLXztMr5OuaV3U93zE62fYaA9gFtkRAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQERV7zlm14464ByHM7AylfcbeyF0LaphfGeueOM9QBBPZ59/VBYSLS4ddqq/cdWC+VojFTX22nq5hGNND5ImudoEnQ2St0gIiICIiAioy/5RkVP/CB4tiUF5rI7HU4vLVTW5shEMkoknAeW+hdpre/4BXmrYCIigIiICKi+D8nyG+c5czWy8XmtrqO13uKCggnlL2UrCZttYD90fK3sPoFeiWYCIiAiIgIiICIqLy/J8ho/Hlx7i9Lea2Gy1tmq5qm3slIhme1k5a5zfQkdLf6AgvRERAREQEREBERAREQEVN+KXIr7ivhgvt7xu7VdruMM1KI6qkkMcjA6oY12nD6gkfvVp4/NLUYla6ieR0kslHE973HZcSwEkoNiiKtb/inKVb4iceyezZvT0WEUlKY7jZHA9c8nz9wOgh29x9y4FvSdA77hZSIqz8Ql6u2O+GfLb1YrjUW+401Kx8FVTvLJIz5rBsEenYkfvSCzEUY43rau5cM4jcbhUSVNXU2Wjnnnld1Oke6BjnOcfckkkqToCIiAiovwq5PkOVcT3+vyS81t1qYckq6aOarlMjmRNZEWsBPoBs9vxV6K2YCIigIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgKmvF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JB0Nt2N6B2CARYSJvopnLOCrvlrrFkEnKN+tGbWuiFC6+2hpp4apgcTt9L1kAknZ6XgE+o1oDRVnA/LmT26Sw534ibtcLBKPLnpLbZ4KGWojPq10rSTojYIIcD77XQaJo0mMYnYcPwagxCxULYbRRQfDxQP+fbTsu6t/eLiSST6klUq7w3ZNiN+r6vhbly5YTba6UzTWWWiZXU0bj6mIPcA3+gn079guhUTRzde/CZHkuJVAyXke6XvLqmeF78judN5/kwxu6vIgg8wCJjjon5j6fuVnc08a3Plni9+GW7L5cajnqWSVdRHS/E/EQtDtwlvWzQLix29/qa1oqw0TaKFs/DfOdgsFHZLN4kIqK30cLYKeniwmhDY2NGgB86n2AYryVjtfWy53yv8AlpBLG1tPD9hU9u+HcCdu6oiS7Y0NH00p4iaK6494s/ITkbPcr+3ftD8rK+Ot+G+F8r4Tp8z5errd178z10309O6sVEUFd8McWf3IuPqnGPt37Z8+4zV/xHwvw/T5gb8nT1v3rp9d99+i0nIfAtDlebtz7DsqueD5kGCOS7W0dbKpoAAE8RIEmgAPUbAG96GrfRXRz3UeHjO8zmhpOX+b7vk9ije177Pb6GO2x1PSdgSujPzDt6a39HA91auW4JBfeGa/j7H7hLjMEtEKKkqKBujSNbrpDQCPl0OkjY2Ce49VL0TRF+OcSqcF4ts2JVl9qr5Pb4PKfcKkafMS4u9CToDfSBs6AA2VKERQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREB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kzydW+3bQ0s2Sgvbs1hubL+GWZlG6GS0fCMPmTl4LZvO31DTQW9GtHe1BtkREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQERUP4n8vyCgxXHeN8QqTSX7OLiLVHUtJBhg20SuBHp/fGAn2a5xHfSsmjMzHxQ8e43k8uMWGjvWaXuIlstHjlL8SInA6Ic/YGx79PVo9jpaam8WuN2+4Q0+f8e5zhMMzg1tbdrY4QDf8Y9nf0NKtXjbjPE+LMJp8cxW3xwsY0fEVbmjzquQDvJI73J+noPQABSa5W233i1T2u7UNPXUVQwxzU1TGJI5Gn1DmnsQnA+LTd7XfrJTXiy3CmuFvqmCSCqppBJHI0+4cOxWauYMApJeCfF/JxHQTyuwrLqV90s9NK8u+BqWBxfG0n21G4fiDH3JB3aXKvMVDx1VWvHbVZanJsxvJLbZYKN4a+UD1kkcQfLjGj8xHfpPsHEMFmqraPk+71Pi8uHEr7fRC2UtgF2bVjq88yGSNvSe/T06efbfZRRuV+LSji+1K7jHBq6lb87rVRXJ8dXr3Akc8x7/YCoRxRnVu5E/hA7rkdvo6ygd+SDqaqoK1nRNSVEdRC2SJ4+rXD/Z6eiuI60RFVviD5KvvE/CVVmOO0luqq6KqggbHcI3viLXu0dhj2nf07rKrSRUCzlXm7kDzbtw7x7Ym4wHuZSXnKKl8ZuAadGSKFjmuawkHRPqO/buB7YHzlmH92ODirmLCafGL/WwunttXRT+bS1vSCS1pJOjprtfMe40QDrdwXwijed51jnHGCVuW5TWGnoKUDswdUkrz2bHG39ZxPoP2k6AJVV0OYeJ7K6IX7HuPcKx61yjzKegySsqHV0rPYnytNYT69LgCPQ/VMF8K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26StcCyN8o6YoYgfmIJJJaB7q0fgc/x3ws0FrxKgpTmdvsFLTQUlU9jmCoZExr29W+kkadrv0kgd9Kx0TRF+OZs1qOLbNNyLTUtNk74N18VMQWNf1HX3SRvp6d6Ot712UoRFAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBEUcya95RaZ6dmP4TPkLJGkyvjr4KbyiCNDUhG9/h9EEjRRHCs0rMpuF9tl0xuexXCzVEdPUU0tTHUbMkLZWkOjJH3XtXrnWXzYdabdUUtkmvFXcbhFbaekimZCXSSBxBLn9gPlPqglKKv/yy5J/8jtb/AOu6P/65Tigmqam1U1RW0bqKpkiY+Wlc9shheQC5hc3s7R2NjsdIMhFXlZyJkcmc37Hcb48q722yzQwVFW25U9O0vkgZMAGyEHs2QD9y+Xcpz2SVjuQMJvOJ0L3Bgus0sFXRsJOh5skL3GIEkDqe0N7+oTBYqL+Nc17A9jg5pGwQdghQ2Tkqx0/NZ40rI56evkoYqymqXj8zO55k/Mg+0nTC9wB+8Gu191BM0XlVTiloZqlzS4RMc8ge+htazFL/AA5Xgdlyinp308N1oYa5kMhBdG2WMPDSR6kdWkG4RRXLc9teJ1dFbDQ3K83qu2aWz2mETVMrR2dIQS1rIwSNve5rfx2tTX8iZDZKP7Rv/F2SQW4d5Z6CWmrn07fd0kUcheQPU9AfoJgsBFh2q626+WWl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O2j3ni2XMPq4dTP1hqV5NeLbkGacRXuzVkdZQVl3qJoJ4ztr2G11ZB/D9h7j0KkvGdnuOPcL4nYbxT/DXCgtFLS1MPW1/lyMia1zeppIOiCNgkKFV3G9/tXO2LXXGmxSYg26VN1rqJzw026pfRzxOfCCRuOV0oLmDfS/bgNOdoLfVe8of8u8c/zsh/sdWpRk9Rk9JaIqrFaCiuFVFO101FVSmIzw6Ic2N/o2TuCC75Tog631CGOiy7PeQcdq7nh9XjNgsFW+5E3Opgkqayp8mSGNrWQPka2NvmvcXOdskN0PUpBZqovinJ84oOL6aktPGdVdqOOurxHWsutNCJf+OzEnoe4OGiSO/wBFeipvBbjyHhWFR43UcQ32vfT1VW8VNNc7cI5GyVMsrSA+pDh8rx6gILKxq6X2626We/4xLYJ2ydDKeSriqS9ugevqjJA7kjR79l91FhFRmtFkf2xdojSU0tN9nxVHTSTdZaeuSPXzPb0/Kd9tlYONZFkd5rZob1gF2xyJjOpk9bV0czZTvXSBBM8g++yAFn1FwvUeY0Vtgx8zWiWnkkqLt8Uxvw8jSOiLyj8zuoEnqHYdPf1UG2REQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAWvvl9s2NWGoveQXOmttupgDNV1Ugjjj24NG3HsNkgfvWwVM+K/9D7M/wDRU39rhVnYkX93rhf/AMqGLf8ArCP/APmpFj2fYPlsnl4vmFivMvT1GKgropngfUta4kfvCg/HvEnFNbxFitZWcZYdUVM9npJZZprLTPfI90LCXOcWbJJJJJ9V4Zj4ZeJMpt//AMnY1TYtdIiX0t0x9go5YH+zulmmu767EfsI9U4FwoqG4S5BzCl5Fv3B/KFWyuyWxRCpobwO32nRnp6XuHu8BzNnuTsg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nkVHAKXIPD3ybTXXWhBQ274qF7vfpl+XY/ENK1+J41yLy94g7NyvyHi0uI47jcUrbHY6uTqqZZn9jNK3QLPY9wO7GAAjbj0giugvKWmp53NdPBFIWHbS9oPSfw2vVFAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEULxzk2w5PytlPH9BSXGO542ITWTTxsEMnmt6m+WQ8uPb121v71NEBERAREQEREBERAREQEREBERAREQEREBERAREQEREBEVa8T4ryjjVblEnJGbU+SRVtf5tqbCD/xaH5tg7Y3pJ2z5BtrensTsoLKREQEREBERARQTl3Hs/wAn4xntXGmUQ47fnTRvZWTOcxpjB+ZnW1rnN32OwD6a9CVLLHTXKixe20d5rxX3GGliiqqtrAwTytYA+QNHp1OBOvxQZ6IiAiIgIiivJ1dWWvhHMbnbqmSlrKWx1s8E8Tul8Ujad7muafYggEH8EEqRVt4f7zdch8NWI3q+XCouFwqqMvnqqh5e+R3mPGyT69gFZKAiKp/EvfbzjPhayq+Y/c6q2XKmbTGGrpZDHJH1VUTTpw7jbXEfsJSC2EWjwupqK3jXHqyrmfNUT2ymlllkO3Pc6JpLifckklbxAREQEREBERAREQEREBEVF41k+Q1Pj+zPFai81stkpcdgqYLc6UmGKQmDb2t9AT1O7/iUwXoiIgIiICIiAiIgIiICIiAihHMVyuFm8P2Z3a1Vk1HXUtmqZoKiFxa+J7Y3EOaR6EFY/B91uV88OuHXe8V09dX1VsilnqZ3l75XEd3OJ9Srgn6IigIirrmXGOS8rwakoOLcwgxm7R10c01TOXNbLCA7bOprHEdy061o60TooLFReVLHPFQwxVM/nzsja2SbpDfMcB3doemz30vVAREQERRzPc1tXHfHV0zS909ZPQW2Nsk0VGxrpXBz2sHSHOaD3cPUhBI0WvsV4pshxa2X+iZLHTXGkirImTAB7WSMD2hwBIB04b0T+1QXlfFeUcluOLS8b5vT45BQ1/m3VkwP/GoSW6A0x3UWgP8AkOmu6+5GggspERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAVGeLi/33G/DNXXTHb1cbRXNrqZjaq31L6eUNL9EB7CDo+/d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1lf8zI/66mXRSIlo508KP/hPK/8APSs/2rotES3RzB4ises+VeKrhWwX+iZW22qmrRPTPJDZA0ROAOvbbRse/orb5a4hx/lLjL8mJmR26qowJLRXU7Ol1vmaNMLNa0zsAWj29NEAixETRSnA/Kd4v/2hxlyPH8FyDjf5qsjef/D4RoNqWfxtgt6iOx6muHZ2hoPDX/hc5z/nfN/WTLopE0Q3l39HzO/5vXD+zSLm3w/cs3fifgmxUPJWPXQ4jUxPq7Tkltp3VUNPG6RxdBUho6mOD+sg6Ow7Q7Da6Y5Ro6u4cG5nQUFLNVVdRYq6GGngYXySvdTvDWtaO7nEkAAdySo94ebXc7L4Y8PtV5t1Xbq6CjLZqSshdDLEfMedOY4Ag6I9QrOhWObeIaHlGw1nHnAVrueS3q7QupJbqaWSmpLdE8Fr5HvkAIPSTrYA332SA02FLwbaX+Ej+4k2raIxbhA2sLO3xXX53ndP0875tb9DrataKGGCPy4ImRM/isaGj+gL7U38HM2F+IeDjGwUfH/PtrumM3y1QtpI7p8JJUUlxjYA1ksb4wSSWgb0CN99gktGtzfOq/xQ08PGXFlqujMRqKmKS/ZXWUxggEMbw/yoQ7u55cGnR0dt1rp24dUTQw1ERjniZKw+rXtDh/QV9Na1jAxjQ1o7AAaATfRSHikoaW2eCbKbbRRCKmpaeighjHoxjauBrR+4AKz8B/wT4x/JNJ/UtUhRN4HOviY/wo8G/wA86b+thXRSImjnR/8AjPYv5l//AFYqwL7zHQWPxGWHiOTHLrPVXelNUy5RNHkxj5+xHqQPLPU4dm7Hr31Za/ha0vDy0dQBAdruAfX/AGBNH9REUBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEUJzPl3jjAH+RlGWUFLWEgMt8TjPVPJ9AIYwX9+wHbSi7eXM6yPtgHCuR1ETvu1+Syx2eDXs4Nf1Svb+xgKuC3kVTtx7n3IO975BxnE4T6wY5anVkuvp51UdA/iI17Dg22VjQMlz/kPIGnu+Kqv8tPE8/wCjpvKGkFoue1jC97g1o9SToBecFVTVIJpqiKYDsfLeHa/oVat8O/C3UHTYDQVbh+tWSy1JP7TI92143Hw3cK18LhFgtFbJy3TKq1PfSSxH+M10bh3/AG7H12nAtVFx1hHIma8H+K5vCGb5JW5LjNzmjjtNfcJDLUU4m7QEvPcjq/NuaewI6m6HY9ipZgIiKAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiIC/hIa0ucQAO5J9lWvK/OWD8R29rb3Vurb1OP+KWSh1JUzk9m7b+o0n9Z3462eyrCDBuaef2NruVLlNgWEzaczFLU8irqmH2qZCNgEezh/wBRp7q4JjmHiUw+05B+SmCUFbyDlTiWttlgHmRxkeplnALWge+uot9wFqo8B515QPn8m5q3B7G8g/k5iUmql7f4s1WdkH2Ib1NO/ZWzhXH+G8d2EWfDMeo7TTdusws3JMR+tJIduefxcSpKm/ghWE8R8c8eMDsTxWho6oj56+RpmqpCfUumft5337b139FNURQEREBEWPXV1JbLXU3KvqGU9JSxOnmmedNjY0FznH8AASg4j5yiGXfwl+D2KgAfLQG2x1IZ6tDJn1TyfxET9/s0u5Fxn4WrTWcn+I/NufbvTubTColpraHj7r5BrQP/AODg6WH/AEiuO85flvLF+qsS4luJtGPUkpgu+bBgeC4fep6AHs+T2Mv3W99bOidX8RJOQuc+M+MZhR5PkUf2m7XTa6JpqKo79Nxt+6D7F2gfZR3jHxP8Zcr5qcUx83ejubo3yQR3KnbGKgNG3dBa93cAE6OjoH6KZ4HxVhHHNGW47Z2Gvk26pu9YfPrapx7udLO75nEnZ12HfsAuMOH6Gnyj+E4vF2sUbWW6gud0rnGEaaYwJIQ4a9nPkaf+skko/QNF8TTQ09NJUVErIoY2l75JHBrWNA2SSfQAe65yvmWZn4h73V4fxXXT2LAKeQ094zENIfXkdnQUfpsexf8A7BoPkisXnHxf43x9PU41gsdNkWRx7ZLOX7o6N/0cWncjx7taQB7uBGlv/Clypm/K/F91u2bMgmmorgaWCuhhEInb0NeWlrfl23qA2AOxHuCTy7mOBWPkDxB23gXhi1U9JZrG5zLjdnNEkk8rSBUVM0nq8M30Nb2HUSG6Dwu/cIwyw8fYHbsRxulFPb6GIMbv70jvV0jz7ucdkn6n6LVyREgREWFEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBc38u+IW7OzP+5HwfQfb+bVDjDPWRgPgtx/W7n5XPb7l3yM99nbRrPE/zle7VdqXhri6SWbMLs5kNVNS95KVsnZkTD+rK8EHq/Vb39SCLJ4G4NsfDOEiJojrckrmNddLmRsvd6+VGT3EbT6fxj3PsBrM5o1PDPh1tHH9U7MMxrPyqz2rd51Td6smUQPPqIevvv28w/MfbpB0rwRFm3QREQEREBERAXNni+zuvosEtnFGLNfUZHmM7aQQRH5xT9YBH4dbi1n4jr+i6Lr6+jtdpqrncKhlPR0sT555pDpscbQXOcfwABK/OuxZDlnP/ivu17xcy091ruqjt1Y8EtsNtA6H1H4S9Duluv15XnbT0la+Z6lX3huNOveN03AWA3GSlxDH2eTmGTUZ6XXCrd80tHTP+riT1u/Vbpv4O6Ts1mtWO4/SWOx0EFBbqOMQ09NA3pZG0ewH/v8AUnuVrsKw2xYBgtvxPG6X4egoo+hu+75HHu6R593uOyT9St+paquOduQ4+MOB77k7JhHX+T8Lbx7uqZNtYR9enu8/gwqmvBTx23FOJblyXfemnqb6SYZJyGiKjiJ+ck+ge7qcd9uljD7qL87V83PniusvDFnrPLx7HXPqb3WNcAyJzQDO8n0Hlt1GCfR73AqxIJHeIK5tw3ExNaeG7CWUdXV0xMZvz4gA2lhPqKZoA6nDu7sB9Rrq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VVMd1yRzf+L2SlkBk2R2dKRvy2fie59gV4XTB+fcteae9cs2bFqAjT4sUtT/ADpB/pp5C5h/Fv8AQs3AfDlxdgFxbeKazyXq/B/muvN7k+KqDJ6l42Olrt7PU1oPf1KvHooXjThPOeduR2cxc8tmgtvWH0FhlYY/OjB2xnlnvHAPofmf3J7Hqd2hHGyKJsUTGsYwBrWtGg0D0AC+kS3QREUBERAUdzXNLLgOMtyDITUMtwqoaaWeGPrFP5rwwSSdx0sBcNn2+hUiWuv9iteT4vcMevdK2qt1fA+mqIXfrMcNHv7H6EdwdFBsQQRsHYRVdi9/q+NqGDCuRa0x0VIRS2jJ6khtPWwAARR1EnpFUNHynq0JOkOaSSWizopYp4GTQyMkjeA5r2HYcD6EEeoQfaLBut6s9ioHV17u1DbaVoJdPWzshYNeu3OIC57zrxXW6S4uxPhGw1ee5NIOlstJA99JB/lEgbk1+Gm/5fbSsmizeYOZcT4cwx93v1Q2e4TNcKC1RPAmq3j6fxWA66nnsPxJAPOHD3FGW8+8jM5y5qDn2jrD7TZ5GkR1DAds0w/dp2nuAe8h2TsEl0o458MeRZNnv91HxE3Nl9vUhEkVk6hJDCR3a2XXyFrfaJnyfUu2Quq2taxjWMaGtaNBoGgB9FdzpH9AAAAAAHoAiIsqIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiDyqKanrKSSlq4Ip4JWlkkUrQ5rwfUEHsQq2r/D7xRWhwhx2otjXEu8u03KqoYgT66iikawf+irORNFP0vhd4Pgrm1lRhhuVQBrzLlcKmq7f5r5C3/sVm2PHMfxi2Nt2OWS32mkb6QUNOyFn9DQO/4rZomgiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiD/9k=",alt:"Hirur\u0161ki \u010Delik"})),React.createElement("div",{className:"li-envelope li-front","aria-hidden":"true"},React.createElement("div",{className:"li-side li-left li-paper"}),React.createElement("div",{className:"li-side li-right li-paper"}),React.createElement("div",{className:"li-pocket-shadow"}),React.createElement("div",{className:"li-pocket li-paper"}),React.createElement("svg",{className:"li-seams",viewBox:"0 0 680 440",fill:"none"},React.createElement("path",{d:"M1 438 309 218Q340 199 371 218L679 438",stroke:"#fffdf7",strokeOpacity:".8"}),React.createElement("path",{d:"M1 435 309 215Q340 196 371 215L679 435",stroke:"#87745b",strokeOpacity:".16"})),React.createElement("div",{className:"li-envelope-imprint"},"Jak kao hirur\u0161ki \u010Delik")),React.createElement("div",{className:"li-stage-footer"},React.createElement("span",{className:"li-scroll-cue"},"Skroluj polako da otvori\u0161",React.createElement("span",{className:"li-cue-line","aria-hidden":"true"},React.createElement("i",null))),React.createElement("button",{className:"li-skip",type:"button"},"Presko\u010Di"),React.createElement("button",{className:"li-replay",type:"button"},"Otvori ponovo"),React.createElement("a",{className:"li-shop",href:"/nakit/prsten-riznica/"},"Pogledaj prsten"))))}window.MJKoverta={mount(n){let t=window.ReactDOM.createRoot(n);return t.render(window.React.createElement(Tu,{theme:"light",fontFamily:"Montserrat, Arial, sans-serif"})),t}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/


;(function(){function upd(){var fl=document.querySelectorAll('.li-flap');for(var i=0;i<fl.length;i++){var f=fl[i],m=/rotateX\((-?[\d.]+)deg\)/.exec(f.getAttribute('style')||'');if(!m)continue;var a=Math.abs(parseFloat(m[1]))%360,back=a>90&&a<270,fr=f.querySelector('.li-flap-front'),ins=f.querySelector('.li-flap-inside'),v1=back?'hidden':'visible',v2=back?'visible':'hidden';if(fr&&fr.style.visibility!==v1)fr.style.visibility=v1;if(ins&&ins.style.visibility!==v2)ins.style.visibility=v2}requestAnimationFrame(upd)}requestAnimationFrame(upd)})();
