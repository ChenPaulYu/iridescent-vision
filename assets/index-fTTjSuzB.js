(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const oc="188",$d=0,tu=1,Yd=2,Qr=1,Kd=2,Hs=3,gi=0,Kt=1,en=2,cs=0,Ks=1,hs=2,nu=3,iu=4,Da=5,ss=100,Zd=101,Jd=102,Qd=103,jd=104,ep=200,er=201,tp=202,np=203,nf=204,fs=205,ip=206,sp=207,rp=208,ap=209,op=210,lp=211,cp=212,up=213,hp=214,Zo=0,Jo=1,Qo=2,tr=3,jo=4,el=5,tl=6,nl=7,sf=0,fp=1,dp=2,ii=0,rf=1,af=2,of=3,lf=4,cf=5,uf=6,hf=7,ff=300,vi=301,Ni=302,jr=303,ea=304,Ii=1e3,ti=1001,il=1002,Tt=1003,Ga=1004,su=1005,rn=1006,pp=1007,ds=1008,gn=1009,df=1010,pf=1011,nr=1012,lc=1013,Cn=1014,hn=1015,Jt=1016,cc=1017,uc=1018,ps=1020,mf=35902,gf=35899,vf=1021,_f=1022,An=1023,ri=1026,Qn=1027,hc=1028,fc=1029,Ui=1030,dc=1031,pc=1033,ta=33776,na=33777,ia=33778,sa=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,ul=37496,hl=37488,fl=37489,ca=37490,dl=37491,pl=37808,ml=37809,gl=37810,vl=37811,_l=37812,xl=37813,yl=37814,Ml=37815,Sl=37816,wl=37817,bl=37818,El=37819,Tl=37820,Al=37821,Rl=36492,Cl=36494,Pl=36495,Ll=36283,Dl=36284,ua=36285,Nl=36286,mp=3200,ru=0,gp=1,di="",nn="srgb",ha="srgb-linear",fa="linear",pt="srgb",Ha=7680,vp=519,_p=512,xp=513,yp=514,xf=515,Mp=516,Sp=517,yf=518,Mf=519,wp=35044,da=35048,au="300 es",Rn=2e3,pa=2001;function bp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ep(){const n=ir("canvas");return n.style.display="block",n}const ou={};function lu(...n){const e="THREE."+n.shift();console.log(e,...n)}function Sf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=Sf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function lt(...n){n=Sf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ni(...n){const e=n.join(" ");e in ou||(ou[e]=!0,We(...n))}function Tp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Ap={[Zo]:Zo,[Qo]:tl,[jo]:jo,[tr]:el,[Jo]:Jo,[tl]:Qo,[nl]:nl,[el]:tr};class Oi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Va=Math.PI/180,Il=180/Math.PI;function cr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Rp(n,e){return(n%e+e)%e}function Wa(n,e,t){return(1-t)*n+t*e}function Ul(n){return Math.pow(2,Math.floor(Math.log2(n)))}function mc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Pp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class Be{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==m){let v=l*d+c*f+h*m+u*_;v<0&&(d=-d,f=-f,m=-m,_=-_,v=-v);let g=1-o;if(v<.9995){const x=Math.acos(v),S=Math.sin(x);g=Math.sin(g*x)/S,o=Math.sin(o*x)/S,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+_*o;const x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qa.copy(this).projectOnVector(e),this.sub(qa)}reflect(e){return this.sub(qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qa=new O,cu=new Bt;class Xe{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],v=s[3],g=s[6],x=s[1],S=s[4],w=s[7],E=s[2],M=s[5],p=s[8];return r[0]=a*_+o*x+l*E,r[3]=a*v+o*S+l*M,r[6]=a*g+o*w+l*p,r[1]=c*_+h*x+u*E,r[4]=c*v+h*S+u*M,r[7]=c*g+h*w+u*p,r[2]=d*_+f*x+m*E,r[5]=d*v+f*S+m*M,r[8]=d*g+f*w+m*p,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xa.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xa.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xa=new Xe,uu=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){const n={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ha]:{primaries:e,whitePoint:i,transfer:fa,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}const st=Lp();function si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let zi;class Dp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{zi===void 0&&(zi=ir("canvas")),zi.width=e.width,zi.height=e.height;const s=zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=zi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ir("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(si(t[i]/255)*255):t[i]=si(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Np=0;class gc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($a(s[a].image)):r.push($a(s[a]))}else r=$a(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function $a(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let Ip=0;const Ya=new O;class Gt extends Oi{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,i=ti,s=ti,r=rn,a=ds,o=An,l=gn,c=Gt.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=cr(),this.name="",this.source=new gc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ya).x}get height(){return this.source.getSize(Ya).y}get depth(){return this.source.getSize(Ya).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case il:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case il:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=ff;Gt.DEFAULT_ANISOTROPY=1;class ht{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=je(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],v=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+v)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,w=(f+1)/2,E=(g+1)/2,M=(h+d)/4,p=(u+_)/4,y=(m+v)/4;return S>w&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=p/i):w>E?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=M/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=p/r,s=y/r),this.set(i,s,r,t),this}let x=Math.sqrt((v-m)*(v-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(v-m)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Up extends Oi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Gt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new gc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nt extends Up{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class wf extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fp extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class nt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,m,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,m,_,v)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,m,_,v){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Bi.setFromMatrixColumn(e,0).length(),r=1/Bi.setFromMatrixColumn(e,1).length(),a=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Op,e,kp)}lookAt(e,t,i){const s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ci.crossVectors(i,ln),ci.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ci.crossVectors(i,ln)),ci.normalize(),yr.crossVectors(ln,ci),s[0]=ci.x,s[4]=yr.x,s[8]=ln.x,s[1]=ci.y,s[5]=yr.y,s[9]=ln.y,s[2]=ci.z,s[6]=yr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],v=i[10],g=i[14],x=i[3],S=i[7],w=i[11],E=i[15],M=s[0],p=s[4],y=s[8],R=s[12],b=s[1],C=s[5],L=s[9],N=s[13],U=s[2],k=s[6],V=s[10],z=s[14],q=s[3],H=s[7],W=s[11],te=s[15];return r[0]=a*M+o*b+l*U+c*q,r[4]=a*p+o*C+l*k+c*H,r[8]=a*y+o*L+l*V+c*W,r[12]=a*R+o*N+l*z+c*te,r[1]=h*M+u*b+d*U+f*q,r[5]=h*p+u*C+d*k+f*H,r[9]=h*y+u*L+d*V+f*W,r[13]=h*R+u*N+d*z+f*te,r[2]=m*M+_*b+v*U+g*q,r[6]=m*p+_*C+v*k+g*H,r[10]=m*y+_*L+v*V+g*W,r[14]=m*R+_*N+v*z+g*te,r[3]=x*M+S*b+w*U+E*q,r[7]=x*p+S*C+w*k+E*H,r[11]=x*y+S*L+w*V+E*W,r[15]=x*R+S*N+w*z+E*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],v=e[11],g=e[15],x=l*f-c*d,S=o*f-c*u,w=o*d-l*u,E=a*f-c*h,M=a*d-l*h,p=a*u-o*h;return t*(_*x-v*S+g*w)-i*(m*x-v*E+g*M)+s*(m*S-_*E+g*p)-r*(m*w-_*M+v*p)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],v=e[14],g=e[15],x=t*o-i*a,S=t*l-s*a,w=t*c-r*a,E=i*l-s*o,M=i*c-r*o,p=s*c-r*l,y=h*_-u*m,R=h*v-d*m,b=h*g-f*m,C=u*v-d*_,L=u*g-f*_,N=d*g-f*v,U=x*N-S*L+w*C+E*b-M*R+p*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/U;return e[0]=(o*N-l*L+c*C)*k,e[1]=(s*L-i*N-r*C)*k,e[2]=(_*p-v*M+g*E)*k,e[3]=(d*M-u*p-f*E)*k,e[4]=(l*b-a*N-c*R)*k,e[5]=(t*N-s*b+r*R)*k,e[6]=(v*w-m*p-g*S)*k,e[7]=(h*p-d*w+f*S)*k,e[8]=(a*L-o*b+c*y)*k,e[9]=(i*b-t*L-r*y)*k,e[10]=(m*M-_*w+g*x)*k,e[11]=(u*w-h*M-f*x)*k,e[12]=(o*R-a*C-l*y)*k,e[13]=(t*C-i*R+s*y)*k,e[14]=(_*S-m*E-v*x)*k,e[15]=(h*E-u*S+d*x)*k,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,_=a*h,v=a*u,g=o*u,x=l*c,S=l*h,w=l*u,E=i.x,M=i.y,p=i.z;return s[0]=(1-(_+g))*E,s[1]=(f+w)*E,s[2]=(m-S)*E,s[3]=0,s[4]=(f-w)*M,s[5]=(1-(d+g))*M,s[6]=(v+x)*M,s[7]=0,s[8]=(m+S)*p,s[9]=(v-x)*p,s[10]=(1-(d+_))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Bi.set(s[0],s[1],s[2]).length();const o=Bi.set(s[4],s[5],s[6]).length(),l=Bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);const c=1/a,h=1/o,u=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Rn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Rn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===pa)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Rn,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Rn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===pa)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Bi=new O,Sn=new nt,Op=new O(0,0,0),kp=new O(1,1,1),ci=new O,yr=new O,ln=new O,fu=new nt,du=new Bt;class ai{constructor(e=0,t=0,i=0,s=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class vc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zp=0;const pu=new O,Gi=new Bt,$n=new nt,Mr=new O,Ts=new O,Bp=new O,Gp=new Bt,mu=new O(1,0,0),gu=new O(0,1,0),vu=new O(0,0,1),_u={type:"added"},Hp={type:"removed"},Hi={type:"childadded",child:null},Ka={type:"childremoved",child:null};let Za=!0,Ja=!0;class Dn extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dn.DEFAULT_UP.clone();const e=new O,t=new ai,i=new Bt,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new Xe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=Za,this.matrixWorldAutoUpdate=Ja,this.matrixWorldNeedsUpdate=!1,this.layers=new vc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(mu,e)}rotateY(e){return this.rotateOnAxis(gu,e)}rotateZ(e){return this.rotateOnAxis(vu,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mu,e)}translateY(e){return this.translateOnAxis(gu,e)}translateZ(e){return this.translateOnAxis(vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mr.copy(e):Mr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ts,Mr,this.up):$n.lookAt(Mr,Ts,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix($n),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_u),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hp),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_u),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Za}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Za=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ja}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ja=e}}Dn.DEFAULT_UP=new O(0,1,0);class Vn extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vp={type:"move"};class Qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),g=this._getHandJoint(c,_);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Vn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},bi={h:0,s:0,l:0};function ja(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class He{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=Rp(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ja(a,r,e+1/3),this.g=ja(a,r,e),this.b=ja(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){const i=bf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return st.workingToColorSpace($t.copy(this),e),Math.round(je($t.r*255,0,255))*65536+Math.round(je($t.g*255,0,255))*256+Math.round(je($t.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace($t.copy(this),t);const i=$t.r,s=$t.g,r=$t.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=nn){st.workingToColorSpace($t.copy(this),e);const t=$t.r,i=$t.g,s=$t.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(bi),wn.s===0&&(wn.h=bi.h),bi.s===0&&(bi.h=wn.h);const i=Wa(wn.h,bi.h,t),s=Wa(wn.s,bi.s,t),r=Wa(wn.l,bi.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new He;He.NAMES=bf;class Na extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bn=new O,Yn=new O,eo=new O,Kn=new O,Vi=new O,Wi=new O,xu=new O,to=new O,no=new O,io=new O,so=new ht,ro=new ht,ao=new ht;class pi{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bn.subVectors(e,t),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bn.subVectors(s,t),Yn.subVectors(i,t),eo.subVectors(e,t);const a=bn.dot(bn),o=bn.dot(Yn),l=bn.dot(eo),c=Yn.dot(Yn),h=Yn.dot(eo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return so.setScalar(0),ro.setScalar(0),ao.setScalar(0),so.fromBufferAttribute(e,t),ro.fromBufferAttribute(e,i),ao.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(so,r.x),a.addScaledVector(ro,r.y),a.addScaledVector(ao,r.z),a}static isFrontFacing(e,t,i,s){return bn.subVectors(i,t),Yn.subVectors(e,t),bn.cross(Yn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),bn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return pi.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Vi.subVectors(s,i),Wi.subVectors(r,i),to.subVectors(e,i);const l=Vi.dot(to),c=Wi.dot(to);if(l<=0&&c<=0)return t.copy(i);no.subVectors(e,s);const h=Vi.dot(no),u=Wi.dot(no);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Vi,a);io.subVectors(e,r);const f=Vi.dot(io),m=Wi.dot(io);if(m>=0&&f<=m)return t.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Wi,o);const v=h*m-f*u;if(v<=0&&u-h>=0&&f-m>=0)return xu.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(xu,o);const g=1/(v+_+d);return a=_*g,o=d*g,t.copy(i).addScaledVector(Vi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class yi{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sr.copy(i.boundingBox)),Sr.applyMatrix4(e.matrixWorld),this.union(Sr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(As),wr.subVectors(this.max,As),qi.subVectors(e.a,As),Xi.subVectors(e.b,As),$i.subVectors(e.c,As),!oo(Wp,qi,Xi,$i,wr)))return!1;ui.subVectors(Xi,qi),hi.subVectors($i,Xi),Ei.subVectors(qi,$i);let t=[0,-ui.z,ui.y,0,-hi.z,hi.y,0,-Ei.z,Ei.y,ui.z,0,-ui.x,hi.z,0,-hi.x,Ei.z,0,-Ei.x,-ui.y,ui.x,0,-hi.y,hi.x,0,-Ei.y,Ei.x,0];return oo(t,qi,Xi,$i,wr)?(br.crossVectors(ui,hi),t=[br.x,br.y,br.z],oo(t,qi,Xi,$i,wr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zn=[new O,new O,new O,new O,new O,new O,new O,new O],En=new O,Sr=new yi,qi=new O,Xi=new O,$i=new O,ui=new O,hi=new O,Ei=new O,As=new O,wr=new O,br=new O,Ti=new O,Wp=[1,0,0,0,1,0,0,0,1];function oo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ti.fromArray(n,r);const o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=e.dot(Ti),c=t.dot(Ti),h=i.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Pt=new O,Er=new Be;let qp=0;class et extends Oi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wp,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e!==void 0?mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXY(t,Er.x,Er.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cp(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pp(e,this.array)}}class Ef extends et{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Tf extends et{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends et{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Xp=new yi,Rs=new O,lo=new O;class oi{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Xp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);const t=Rs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Rs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(lo)),this.expandByPoint(Rs.copy(e.center).sub(lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let $p=0;const dn=new nt,co=new Dn,Yi=new O,cn=new yi,Cs=new yi,Un=new O,Tr=new O,Ar=new O;class St extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bp(e)?Tf:Ef)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,i){return dn.makeTranslation(e,t,i),this.applyMatrix4(dn),this}scale(e,t,i){return dn.makeScale(e,t,i),this.applyMatrix4(dn),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tr.addVectors(this.boundingBox.min,cn.min),Ar.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Tr),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Tr.addVectors(cn.min,Cs.min),Ar.addVectors(cn.max,Cs.max),cn.expandByPoint(Tr),cn.expandByPoint(Ar)):(cn.expandByPoint(Cs.min),cn.expandByPoint(Cs.max))}cn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Un));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Un.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(e,c),Un.add(Yi)),s=Math.max(s,i.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new et(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new O,l[R]=new O;const h=new O,u=new O,d=new O,f=new Be,m=new Be,_=new Be,v=new O,g=new O;function x(R,b,C){c[R]=c[b]=c[C]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,b),_.fromBufferAttribute(r,C),u.sub(h),d.sub(h),m.sub(f),_.sub(f);const L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(L),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(L),o[R].add(v),o[b].add(v),o[C].add(v),l[R].add(g),l[b].add(g),l[C].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,b=S.length;R<b;++R){const C=S[R],L=C.start,N=C.count;for(let U=L,k=Math.min(e.count,L+N);U<k;U+=3)x(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const w=new O,E=new O,M=new O,p=new O;function y(R){M.fromBufferAttribute(s,R),p.copy(M);const b=o[R];w.copy(b),w.sub(M.multiplyScalar(M.dot(b))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),E.crossVectors(p,b);const L=E.dot(l[R])<0?-1:1;a.setXYZW(R,w.x,w.y,w.z,L)}for(let R=0,b=i.count;R<b;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),_=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,v),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,v=l.length;_<v;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new et(d,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new St,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uo=new O,Yp=new O,Kp=new Xe;class Tn{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=uo.subVectors(i,t).cross(Yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(uo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Kp.getNormalMatrix(e),s=this.coplanarPoint(uo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Zp=0;class ur extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=Ks,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nf,this.blendDst=fs,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Tn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Jn=new O,ho=new O,Rr=new O,Cr=new O;class _c{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ho.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(ho);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Rr),o=Cr.dot(this.direction),l=-Cr.dot(Rr),c=Cr.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ho).addScaledVector(Rr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Jn.subVectors(e.center,this.origin);const i=Jn.dot(this.direction),s=Jn.dot(Jn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,_=t.y-a.y,v=t.z-a.z,g=i.x-a.x,x=i.y-a.y,S=i.z-a.z,w=Math.abs(l),E=Math.abs(c),M=Math.abs(h);let p,y,R,b,C,L,N,U,k,V,z,q;if(w>=E&&w>=M?(R=l,L=u,k=m,q=g,l>=0?(p=c,y=h,b=d,C=f,N=_,U=v,V=x,z=S):(p=h,y=c,b=f,C=d,N=v,U=_,V=S,z=x)):E>=M?(R=c,L=d,k=_,q=x,c>=0?(p=h,y=l,b=f,C=u,N=v,U=m,V=S,z=g):(p=l,y=h,b=u,C=f,N=m,U=v,V=g,z=S)):(R=h,L=f,k=v,q=S,h>=0?(p=l,y=c,b=u,C=d,N=m,U=_,V=g,z=x):(p=c,y=l,b=d,C=u,N=_,U=m,V=x,z=g)),R===0)return null;const H=p/R,W=y/R,te=1/R,oe=b-H*L,Pe=C-W*L,X=N-H*k,re=U-W*k,de=V-H*q,we=z-W*q,I=de*re-we*X,G=oe*we-Pe*de,ae=X*Pe-re*oe;if(s){if(I<0||G<0||ae<0)return null}else if((I<0||G<0||ae<0)&&(I>0||G>0||ae>0))return null;const J=I+G+ae;if(J===0)return null;const ie=te*(I*L+G*k+ae*q);return(J>0?ie<0:ie>0)?null:this.at(ie/J,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Af extends ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yu=new nt,Ai=new _c,Pr=new oi,Mu=new O,Lr=new O,Dr=new O,Nr=new O,Su=new O,wu=new O,bu=new O,Ir=new Be,Ur=new Be,Fr=new Be,fo=new ht,Or=new ht,Eu=new O,kr=new O;class xt extends Dn{constructor(e=new St,t=new Af){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){Or.setScalar(0);for(let c=0,h=a.length;c<h;c++){const u=l[c];u!==0&&(fo.fromBufferAttribute(a[c],t),o?Or.addScaledVector(fo,u):Or.addScaledVector(fo.sub(i),u))}i.add(Or)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(Pr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Pr,Mu)===null||Ai.origin.distanceToSquared(Mu)>(e.far-e.near)**2))&&(yu.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(yu),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const v=d[m],g=a[v.materialIndex],x=Math.max(v.start,f.start),S=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let w=x,E=S;w<E;w+=3){const M=o.getX(w),p=o.getX(w+1),y=o.getX(w+2);s=zr(this,g,e,i,c,h,u,M,p,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let v=m,g=_;v<g;v+=3){const x=o.getX(v),S=o.getX(v+1),w=o.getX(v+2);s=zr(this,a,e,i,c,h,u,x,S,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const v=d[m],g=a[v.materialIndex],x=Math.max(v.start,f.start),S=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let w=x,E=S;w<E;w+=3){const M=w,p=w+1,y=w+2;s=zr(this,g,e,i,c,h,u,M,p,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let v=m,g=_;v<g;v+=3){const x=v,S=v+1,w=v+2;s=zr(this,a,e,i,c,h,u,x,S,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function Jp(n,e,t,i,s,r,a,o){let l;if(e.side===Kt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===gi,o),l===null)return null;kr.copy(o),kr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(kr);return c<t.near||c>t.far?null:{distance:c,point:kr.clone(),object:n}}function zr(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Lr),n.getVertexAttribute("position",l,Dr),n.getVertexAttribute("position",c,Nr);const h=Jp(n,e,t,i,Lr,Dr,Nr,Eu);if(h){const u=new O;pi.getBarycoord(Eu,Lr,Dr,Nr,u),s&&(n.getVertexAttribute("uv",o,Ir),n.getVertexAttribute("uv",l,Ur),n.getVertexAttribute("uv",c,Fr),h.uv=new Be().addScaledVector(Ir,u.x).addScaledVector(Ur,u.y).addScaledVector(Fr,u.z)),r&&(n.getVertexAttribute("uv1",o,Ir),n.getVertexAttribute("uv1",l,Ur),n.getVertexAttribute("uv1",c,Fr),h.uv1=new Be().addScaledVector(Ir,u.x).addScaledVector(Ur,u.y).addScaledVector(Fr,u.z)),a&&(n.getVertexAttribute("normal",o,Su),n.getVertexAttribute("normal",l,wu),n.getVertexAttribute("normal",c,bu),h.normal=new O().addScaledVector(Su,u.x).addScaledVector(wu,u.y).addScaledVector(bu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new O,materialIndex:0};pi.getNormal(Lr,Dr,Nr,d.normal),h.face=d,h.barycoord=u}return h}class xc extends Gt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Tt,h=Tt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ma extends et{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ki=new nt,Tu=new nt,Br=[],Au=new yi,Qp=new nt,Ps=new xt,Ls=new oi;class yc extends xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ki),Au.copy(e.boundingBox).applyMatrix4(Ki),this.boundingBox.union(Au)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ki),Ls.copy(e.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(i),e.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),Tu.multiplyMatrices(i,Ki),Ps.matrixWorld=Tu,Ps.raycast(e,Br);for(let a=0,o=Br.length;a<o;a++){const l=Br[a];l.instanceId=r,l.object=this,t.push(l)}Br.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xc(new Float32Array(s*this.count),s,this.count,hc,hn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ri=new oi,jp=new Be(.5,.5),Gr=new O;class ga{constructor(e=new Tn,t=new Tn,i=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],v=r[10],g=r[11],x=r[12],S=r[13],w=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,g-m,E-x).normalize(),s[1].setComponents(c+a,f+h,g+m,E+x).normalize(),s[2].setComponents(c+o,f+u,g+_,E+S).normalize(),s[3].setComponents(c-o,f-u,g-_,E-S).normalize(),i)s[4].setComponents(l,d,v,w).normalize(),s[5].setComponents(c-l,f-d,g-v,E-w).normalize();else if(s[4].setComponents(c-l,f-d,g-v,E-w).normalize(),t===Rn)s[5].setComponents(c+l,f+d,g+v,E+w).normalize();else if(t===pa)s[5].setComponents(l,d,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);const t=jp.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Gr.x=s.normal.x>0?e.max.x:e.min.x,Gr.y=s.normal.y>0?e.max.y:e.min.y,Gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ru=new nt;class Mc{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ga),i[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ga),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Mc().copy(this)}}class em extends ur{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cu=new nt,Fl=new _c,Hr=new oi,Vr=new O;class hr extends Dn{constructor(e=new St,t=new em){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(s),Hr.radius+=r,e.ray.intersectsSphere(Hr)===!1)return;Cu.copy(s).invert(),Fl.copy(e.ray).applyMatrix4(Cu);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){const v=c.getX(m);Vr.fromBufferAttribute(u,v),Pu(Vr,v,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)Vr.fromBufferAttribute(u,m),Pu(Vr,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Pu(n,e,t,i,s,r,a){const o=Fl.distanceSqToPoint(n);if(o<t){const l=new O;Fl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Rf extends Gt{constructor(e=[],t=vi,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Cf extends Gt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fi extends Gt{constructor(e,t,i=Cn,s,r,a,o=Tt,l=Tt,c,h=ri,u=1){if(h!==ri&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Pf extends Fi{constructor(e,t=Cn,i=vi,s,r,a=Tt,o=Tt,l,c=ri){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lf extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ms extends St{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function m(_,v,g,x,S,w,E,M,p,y,R){const b=w/p,C=E/y,L=w/2,N=E/2,U=M/2,k=p+1,V=y+1;let z=0,q=0;const H=new O;for(let W=0;W<V;W++){const te=W*C-N;for(let oe=0;oe<k;oe++){const Pe=oe*b-L;H[_]=Pe*x,H[v]=te*S,H[g]=U,c.push(H.x,H.y,H.z),H[_]=0,H[v]=0,H[g]=M>0?1:-1,h.push(H.x,H.y,H.z),u.push(oe/p),u.push(1-W/y),z+=1}}for(let W=0;W<y;W++)for(let te=0;te<p;te++){const oe=d+te+k*W,Pe=d+te+k*(W+1),X=d+(te+1)+k*(W+1),re=d+(te+1)+k*W;l.push(oe,Pe,re),l.push(Pe,X,re),q+=6}o.addGroup(f,q,R),f+=q,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Sc extends St{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new O,h=new Be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class wc extends St{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const S=new O,w=new O,E=new O;for(let M=0;M<t.length;M+=3)f(t[M+0],S),f(t[M+1],w),f(t[M+2],E),l(S,w,E,x)}function l(x,S,w,E){const M=E+1,p=[];for(let y=0;y<=M;y++){p[y]=[];const R=x.clone().lerp(w,y/M),b=S.clone().lerp(w,y/M),C=M-y;for(let L=0;L<=C;L++)L===0&&y===M?p[y][L]=R:p[y][L]=R.clone().lerp(b,L/C)}for(let y=0;y<M;y++)for(let R=0;R<2*(M-y)-1;R++){const b=Math.floor(R/2);R%2===0?(d(p[y][b+1]),d(p[y+1][b]),d(p[y][b])):(d(p[y][b+1]),d(p[y+1][b+1]),d(p[y+1][b]))}}function c(x){const S=new O;for(let w=0;w<r.length;w+=3)S.x=r[w+0],S.y=r[w+1],S.z=r[w+2],S.normalize().multiplyScalar(x),r[w+0]=S.x,r[w+1]=S.y,r[w+2]=S.z}function h(){const x=new O;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];const w=v(x)/2/Math.PI+.5,E=g(x)/Math.PI+.5;a.push(w,1-E)}m(),u()}function u(){for(let x=0;x<a.length;x+=6){const S=a[x+0],w=a[x+2],E=a[x+4],M=Math.max(S,w,E),p=Math.min(S,w,E);M>.9&&p<.1&&(S<.2&&(a[x+0]+=1),w<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,S){const w=x*3;S.x=e[w+0],S.y=e[w+1],S.z=e[w+2]}function m(){const x=new O,S=new O,w=new O,E=new O,M=new Be,p=new Be,y=new Be;for(let R=0,b=0;R<r.length;R+=9,b+=6){x.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),w.set(r[R+6],r[R+7],r[R+8]),M.set(a[b+0],a[b+1]),p.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),E.copy(x).add(S).add(w).divideScalar(3);const C=v(E);_(M,b+0,x,C),_(p,b+2,S,C),_(y,b+4,w,C)}}function _(x,S,w,E){E<0&&x.x===1&&(a[S]=x.x-1),w.x===0&&w.z===0&&(a[S]=E/2/Math.PI+.5)}function v(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.vertices,e.indices,e.radius,e.detail)}}class tm{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Be:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new O,s=[],r=[],a=[],o=new O,l=new nt;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function bc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Lu=new O,Du=new O,po=new bc,mo=new bc,go=new bc;class nm extends tm{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Du.subVectors(s[0],s[1]).add(s[0]),c=Du);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lu),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),v<1e-4&&(v=_),po.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,v),mo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,v),go.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,v)}else this.curveType==="catmullrom"&&(po.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),mo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),go.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(po.calc(l),mo.calc(l),go.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Ec extends wc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ec(e.radius,e.detail)}}class Wn extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],_=[],v=[];for(let g=0;g<h;g++){const x=g*d-a;for(let S=0;S<c;S++){const w=S*u-r;m.push(w,-x,0),_.push(0,0,1),v.push(S/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const S=x+c*g,w=x+c*(g+1),E=x+1+c*(g+1),M=x+1+c*g;f.push(S,w,M),f.push(w,E,M)}this.setIndex(f),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Tc extends St{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,f=new O,m=new Be;for(let _=0;_<=s;_++){for(let v=0;v<=i;v++){const g=r+v/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){const v=_*(i+1);for(let g=0;g<i;g++){const x=g+v,S=x,w=x+i+1,E=x+i+2,M=x+1;o.push(S,w,M),o.push(w,E,M)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class fr extends St{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new O,d=new O,f=[],m=[],_=[],v=[];for(let g=0;g<=i;g++){const x=[],S=g/i,w=a+S*o,E=e*Math.cos(w),M=Math.sqrt(e*e-E*E);let p=0;g===0&&a===0?p=.5/t:g===i&&l===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){const R=y/t,b=s+R*r;u.x=-M*Math.cos(b),u.y=E,u.z=M*Math.sin(b),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),v.push(R+p,1-S),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){const S=h[g][x+1],w=h[g][x],E=h[g+1][x],M=h[g+1][x+1];(g!==0||a>0)&&f.push(S,w,M),(g!==i-1||l<Math.PI)&&f.push(w,E,M)}this.setIndex(f),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ms(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Nu(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Nu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function jt(n){const e={};for(let t=0;t<n.length;t++){const i=ms(n[t]);for(const s in i)e[s]=i[s]}return e}function Nu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function im(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Df(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const sm={clone:ms,merge:jt};var rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mt extends ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(s.value);break;case"v2":this.uniforms[i].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class om extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class lm extends ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cm extends ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Iu(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Iu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Iu(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class um{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const hm=new um;class Ac{constructor(e){this.manager=e!==void 0?e:hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";const Zi=new WeakMap;class fm extends Ac{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=vo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Zi.get(a);u===void 0&&(u=[],Zi.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=ir("img");function l(){h(),t&&t(this);const u=Zi.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Zi.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),vo.remove(`image:${e}`);const d=Zi.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(u)}Zi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class dm extends Ac{constructor(e){super(e)}load(e,t,i,s){const r=new Gt,a=new fm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}const Wr=new O,qr=new Bt,Fn=new O;class Nf extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wr,qr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,qr,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Wr,qr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,qr,Fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const fi=new O,Uu=new Be,Fu=new Be;class pn extends Nf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Il*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Fu),t.subVectors(Fu,Uu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Va*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ia extends Nf{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ji=-90,Qi=1;class Rc extends Dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(Ji,Qi,e,t);s.layers=this.layers,this.add(s);const r=new pn(Ji,Qi,e,t);r.layers=this.layers,this.add(r);const a=new pn(Ji,Qi,e,t);a.layers=this.layers,this.add(a);const o=new pn(Ji,Qi,e,t);o.layers=this.layers,this.add(o);const l=new pn(Ji,Qi,e,t);l.layers=this.layers,this.add(l);const c=new pn(Ji,Qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class pm extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Ou=new nt;class mm{constructor(e,t,i=0,s=1/0){this.ray=new _c(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new vc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ou.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ou),this}intersectObject(e,t=!0,i=[]){return Ol(e,this,i,t),i.sort(ku),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ol(e[s],this,i,t);return i.sort(ku),i}}function ku(n,e){return n.distance-e.distance}function Ol(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Ol(r[a],e,t,!0)}}function zu(n,e,t,i){const s=gm(i);switch(t){case vf:return n*e;case hc:return n*e/s.components*s.byteLength;case fc:return n*e/s.components*s.byteLength;case Ui:return n*e*2/s.components*s.byteLength;case dc:return n*e*2/s.components*s.byteLength;case _f:return n*e*3/s.components*s.byteLength;case An:return n*e*4/s.components*s.byteLength;case pc:return n*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rl:case ol:return Math.max(n,16)*Math.max(e,8)/4;case sl:case al:return Math.max(n,8)*Math.max(e,8)/2;case ll:case cl:case hl:case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ul:case ca:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Cl:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ua:case Nl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gm(n){switch(n){case gn:case df:return{byteLength:1,components:1};case nr:case pf:case Jt:return{byteLength:2,components:1};case cc:case uc:return{byteLength:2,components:4};case Cn:case lc:case hn:return{byteLength:4,components:1};case mf:case gf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);function If(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function vm(n){const e=new WeakMap;function t(l,c){const h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){const u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){const _=d[f],v=d[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){const v=d[m];n.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Hm=`vec3 transformedNormal = objectNormal;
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
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,c0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,m0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,g0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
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
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Ig=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,kg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,Gg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,qg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:_m,alphahash_pars_fragment:xm,alphamap_fragment:ym,alphamap_pars_fragment:Mm,alphatest_fragment:Sm,alphatest_pars_fragment:wm,aomap_fragment:bm,aomap_pars_fragment:Em,batching_pars_vertex:Tm,batching_vertex:Am,begin_vertex:Rm,beginnormal_vertex:Cm,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Fm,color_fragment:Om,color_pars_fragment:km,color_pars_vertex:zm,color_vertex:Bm,common:Gm,defaultnormal_vertex:Hm,displacementmap_pars_vertex:Vm,displacementmap_vertex:Wm,emissivemap_fragment:qm,emissivemap_pars_fragment:Xm,colorspace_fragment:$m,colorspace_pars_fragment:Ym,envmap_fragment:Km,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:c0,envmap_vertex:jm,fog_vertex:e0,fog_pars_vertex:t0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:o0,lights_pars_begin:l0,lights_toon_fragment:u0,lights_toon_pars_fragment:h0,lights_phong_fragment:f0,lights_phong_pars_fragment:d0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:v0,lights_fragment_end:_0,lightprobes_pars_fragment:x0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:w0,map_fragment:b0,map_pars_fragment:E0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:C0,morphinstance_vertex:P0,morphcolor_vertex:L0,morphnormal_vertex:D0,morphtarget_pars_vertex:N0,morphtarget_vertex:I0,normal_fragment_begin:U0,normal_fragment_maps:F0,normal_pars_fragment:O0,normal_pars_vertex:k0,normal_vertex:z0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:W0,opaque_fragment:q0,packing:X0,premultiplied_alpha_fragment:$0,project_vertex:Y0,dithering_fragment:K0,dithering_pars_fragment:Z0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:eg,shadowmap_vertex:tg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:ag,specularmap_fragment:og,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:ug,transmission_fragment:hg,transmission_pars_fragment:fg,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:vg,background_frag:_g,backgroundCube_vert:xg,backgroundCube_frag:yg,cube_vert:Mg,cube_frag:Sg,depth_vert:wg,depth_frag:bg,distance_vert:Eg,distance_frag:Tg,equirect_vert:Ag,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Pg,meshbasic_vert:Lg,meshbasic_frag:Dg,meshlambert_vert:Ng,meshlambert_frag:Ig,meshmatcap_vert:Ug,meshmatcap_frag:Fg,meshnormal_vert:Og,meshnormal_frag:kg,meshphong_vert:zg,meshphong_frag:Bg,meshphysical_vert:Gg,meshphysical_frag:Hg,meshtoon_vert:Vg,meshtoon_frag:Wg,points_vert:qg,points_frag:Xg,shadow_vert:$g,shadow_frag:Yg,sprite_vert:Kg,sprite_frag:Zg};class Cc extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Rf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),r=new mt({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:cs});r.uniforms.tEquirect.value=t;const a=new xt(s,r),o=t.minFilter;return t.minFilter===ds&&(t.minFilter=rn),new Rc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Uf{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Rc(1,10,null),this._boxMesh=new xt(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===vi||e.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function va(n,e,t){return new Cc(n,{minFilter:ds,generateMipmaps:e,type:Jt,colorSpace:ha,depthBuffer:t})}function Ss(n,e,t){return new mt({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Kt,blending:cs,depthTest:!1,depthWrite:!1})}function Bu(n){return Ss(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gu(n){return Ss(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Jg=256,Hu=256,Qg=512;class jg{constructor(e){this._cubeMapGenerator=new Uf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ul(6/r),16),Jg),o=Math.min(2*a,Hu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=va(a,!1,!1),i.texture.minFilter=rn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ev());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===vi||e.mapping===Ni?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ul(s),Hu),Qg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=va(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function ev(){return Ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Te={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Gn={basic:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:jt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:jt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new He(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:jt([Te.points,Te.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:jt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:jt([Te.common,Te.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:jt([Te.sprite,Te.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:jt([Te.common,Te.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:jt([Te.lights,Te.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Gn.physical={uniforms:jt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Xr={r:0,b:0,g:0},tv=new nt,Ff=new Xe;Ff.set(-1,0,0,0,1,0,0,0,1);function nv(n,e,t,i,s,r){const a=new He(0);let o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function _(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){const p=M.mapping;(p===vi||p===Ni||p===jr||p===ea)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=v(E):M=e.get(M)}return M}function v(E){const M=E.background;let p=f.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(E,p));const y=E.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==y){const R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new jg(n)),p.renderTarget=m.fromTexture(M,y,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function g(E){let M=!1;const p=_(E);p===null?S(a,o):p&&p.isColor&&(S(p,1),M=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(E,M){const p=_(M);p&&p.isCubeTexture?(c===void 0&&(c=new xt(new Ms(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:ms(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ff),c.material.toneMapped=st.getTransfer(p.colorSpace)!==pt,(h!==p||u!==p.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new xt(new Wn(2,2),new mt({name:"BackgroundMaterial",uniforms:ms(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=st.getTransfer(p.colorSpace)!==pt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,M){E.getRGB(Xr,Df(n)),t.buffers.color.setClear(Xr.r,Xr.g,Xr.b,M,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:g,addToRenderList:x,dispose:w}}function iv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(C,L,N,U,k){let V=!1;const z=u(C,U,N,L);r!==z&&(r=z,c(r.object)),V=f(C,U,N,k),V&&m(C,U,N,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,w(C,L,N,U),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,L,N,U){const k=U.wireframe===!0;let V=i[L.id];V===void 0&&(V={},i[L.id]=V);const z=C.isInstancedMesh===!0?C.id:0;let q=V[z];q===void 0&&(q={},V[z]=q);let H=q[N.id];H===void 0&&(H={},q[N.id]=H);let W=H[k];return W===void 0&&(W=d(l()),H[k]=W),W}function d(C){const L=[],N=[],U=[];for(let k=0;k<t;k++)L[k]=0,N[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:U,object:C,attributes:{},index:null}}function f(C,L,N,U){const k=r.attributes,V=L.attributes;let z=0;const q=N.getAttributes();for(const H in q)if(q[H].location>=0){const te=k[H];let oe=V[H];if(oe===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(oe=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(oe=C.instanceColor)),te===void 0||te.attribute!==oe||oe&&te.data!==oe.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function m(C,L,N,U){const k={},V=L.attributes;let z=0;const q=N.getAttributes();for(const H in q)if(q[H].location>=0){let te=V[H];te===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(te=C.instanceColor));const oe={};oe.attribute=te,te&&te.data&&(oe.data=te.data),k[H]=oe,z++}r.attributes=k,r.attributesNum=z,r.index=U}function _(){const C=r.newAttributes;for(let L=0,N=C.length;L<N;L++)C[L]=0}function v(C){g(C,0)}function g(C,L){const N=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;N[C]=1,U[C]===0&&(n.enableVertexAttribArray(C),U[C]=1),k[C]!==L&&(n.vertexAttribDivisor(C,L),k[C]=L)}function x(){const C=r.newAttributes,L=r.enabledAttributes;for(let N=0,U=L.length;N<U;N++)L[N]!==C[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function S(C,L,N,U,k,V,z){z===!0?n.vertexAttribIPointer(C,L,N,k,V):n.vertexAttribPointer(C,L,N,U,k,V)}function w(C,L,N,U){_();const k=U.attributes,V=N.getAttributes(),z=L.defaultAttributeValues;for(const q in V){const H=V[q];if(H.location>=0){let W=k[q];if(W===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){const te=W.normalized,oe=W.itemSize,Pe=e.get(W);if(Pe===void 0)continue;const X=Pe.buffer,re=Pe.type,de=Pe.bytesPerElement,we=re===n.INT||re===n.UNSIGNED_INT||W.gpuType===lc;if(W.isInterleavedBufferAttribute){const I=W.data,G=I.isInterleavedBuffer===!0?I.stride:I.itemSize,ae=W.offset;if(I.isInstancedInterleavedBuffer||I.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)g(H.location+J,I.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let J=0;J<H.locationSize;J++)v(H.location+J);n.bindBuffer(n.ARRAY_BUFFER,X);for(let J=0;J<H.locationSize;J++)S(H.location+J,oe/H.locationSize,re,te,G*de,(ae+oe/H.locationSize*J)*de,we)}else{if(W.isInstancedBufferAttribute){for(let I=0;I<H.locationSize;I++)g(H.location+I,W.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let I=0;I<H.locationSize;I++)v(H.location+I);n.bindBuffer(n.ARRAY_BUFFER,X);for(let I=0;I<H.locationSize;I++)S(H.location+I,oe/H.locationSize,re,te,oe*de,oe/H.locationSize*I*de,we)}}else if(z!==void 0){const te=z[q];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(H.location,te);break;case 3:n.vertexAttrib3fv(H.location,te);break;case 4:n.vertexAttrib4fv(H.location,te);break;default:n.vertexAttrib1fv(H.location,te)}}}}x()}function E(){R();for(const C in i){const L=i[C];for(const N in L){const U=L[N];for(const k in U){const V=U[k];for(const z in V)h(V[z].object),delete V[z];delete U[k]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;const L=i[C.id];for(const N in L){const U=L[N];for(const k in U){const V=U[k];for(const z in V)h(V[z].object),delete V[z];delete U[k]}}delete i[C.id]}function p(C){for(const L in i){const N=i[L];for(const U in N){const k=N[U];if(k[C.id]===void 0)continue;const V=k[C.id];for(const z in V)h(V[z].object),delete V[z];delete k[C.id]}}}function y(C){for(const L in i){const N=i[L],U=C.isInstancedMesh===!0?C.id:0,k=N[U];if(k!==void 0){for(const V in k){const z=k[V];for(const q in z)h(z[q].object),delete z[q];delete k[V]}delete N[U],Object.keys(N).length===0&&delete i[L]}}}function R(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:v,disableUnusedAttributes:x}}function sv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==An&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){const y=p===Jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==gn&&p!==hn&&!y&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:w,maxSamples:E,samples:M}}function av(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Tn,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,v=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!v)r?h(null):c();else{const x=r?0:i,S=x*4;let w=g.clippingState||null;l.value=w,w=h(m,d,S,f);for(let E=0;E!==S;++E)w[E]=t[E];g.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let v=null;if(_!==0){if(v=l.value,m!==!0||v===null){const g=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<g)&&(v=new Float32Array(g));for(let S=0,w=f;S!==_;++S,w+=4)a.copy(u[S]).applyMatrix4(x,o),a.normal.toArray(v,w),v[w+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}const Vu=256,ov=3,lv=20,Of=256,kf=16,cv=3,uv=new O,hv=new He;class _a{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=uv}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(hv));const v=new Rc(i,s,h);return v.position.copy(o),v.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vu,Ul(e))}_fromTexture(e,t){e.mapping===vi||e.mapping===Ni?this._setSize(e.image.length===0?Vu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=va(e,!1,!1),i=Math.log2(e)-ov;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=va(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fv(),this._integrationMaterial=dv());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kf);for(let a=0;a<=i;a++){const o=_a.lodToRoughness(a,i);if(a>i-cv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pv());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function fv(){return Ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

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
	`)}function dv(){return Ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function pv(){return Ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lv}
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
	`)}function mv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===jr||f===ea)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new Cc(m.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===jr||f===ea,_=f===vi||f===Ni;if(m||_){let v=t.get(d);const g=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new _a(n)),v=m?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{const x=d.image;return m&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new _a(n)),v=m?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",h),v.texture):null}}}return d}function o(d,f){return f===jr?d.mapping=vi:f===ea&&(d.mapping=Ni),d}function l(d){let f=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function gv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ni("WebGLRenderer: "+i+" extension not supported."),s}}}function vv(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const _=r.get(m);_&&(e.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(m){const _=m.attributes;for(const v in _)e.update(_[v],n.ARRAY_BUFFER)}function u(m){const _=m.index,v=m.attributes.position;let g=0;if(v===void 0)return;const x=_!==null?_.count:v.count-1,S=v.count>=65535?Tf:Ef,w=new S(Math.ceil(x/3)*6,1),E=w.array;if(_!==null){const p=_.array;g=_.version;for(let y=0,R=0;y<x;y+=3){const b=p[y+0],C=p[y+1],L=p[y+2];E[R++]=b,E[R++]=C,E[R++]=C,E[R++]=L,E[R++]=L,E[R++]=b}}else{g=v.version;for(let p=0,y=0;p<x;p+=3){const R=p+0,b=p+1,C=p+2;E[y++]=R,E[y++]=b,E[y++]=b,E[y++]=C,E[y++]=C,E[y++]=R}}w.version=g;const M=r.get(m);M&&e.remove(M),r.set(m,w)}function d(m){const _=r.get(m);if(_){const v=m.index;v!==null&&_.version<v.version&&u(m)}else u(m);return r.get(m)}function f(){for(const m in s){const _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function _v(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let v=0;v<f;v++)_+=d[v];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function yv(n,e,t){const i=new WeakMap,s=new ht;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let R=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let S=0;f===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let w=o.attributes.position.count*S,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const M=new Float32Array(w*E*4*u),p=new wf(M,w,E,u);p.type=hn,p.needsUpdate=!0;const y=S*4;for(let b=0;b<u;b++){const C=v[b],L=g[b],N=x[b],U=w*E*4*b;for(let k=0;k<C.count;k++){const V=k*y;f===!0&&(s.fromBufferAttribute(C,k),M[U+V+0]=s.x,M[U+V+1]=s.y,M[U+V+2]=s.z,M[U+V+3]=0),m===!0&&(s.fromBufferAttribute(L,k),M[U+V+4]=s.x,M[U+V+5]=s.y,M[U+V+6]=s.z,M[U+V+7]=0),_===!0&&(s.fromBufferAttribute(N,k),M[U+V+8]=s.x,M[U+V+9]=s.y,M[U+V+10]=s.z,M[U+V+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new Be(w,E)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Mv(n,e,t,i,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Sv={[rf]:"LINEAR_TONE_MAPPING",[af]:"REINHARD_TONE_MAPPING",[of]:"CINEON_TONE_MAPPING",[lf]:"ACES_FILMIC_TONE_MAPPING",[uf]:"AGX_TONE_MAPPING",[hf]:"NEUTRAL_TONE_MAPPING",[cf]:"CUSTOM_TONE_MAPPING"};function wv(n,e,t,i,s,r){const a=new Nt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new St;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));const u=new om({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xt(h,u),f=new Ia(-1,1,1,-1,0,1);let m=null,_=null,v=!1,g,x=null,S=[],w=!1,E=performance.now();this.setSize=function(M,p){a.setSize(M,p),o!==null&&o.setSize(M,p),l!==null&&l.setSize(M,p);for(let y=0;y<S.length;y++){const R=S[y];R.setSize&&R.setSize(M,p)}},this.setEffects=function(M){S=M,w=S.length>0&&S[0].isRenderPass===!0;const p=a.width,y=a.height;S.length>0&&o===null&&(o=new Nt(p,y,{type:Jt,depthBuffer:!1,stencilBuffer:!1}),l=new Nt(p,y,{type:Jt,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&S.some(b=>b.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Fi(p,y),r===!0&&(c.format=Qn,c.type=ps)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let b=0;b<S.length;b++){const C=S[b];C.setSize&&C.setSize(p,y),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,p){if(v||M.toneMapping===ii&&S.length===0)return!1;if(x=p,p!==null){const y=p.width,R=p.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return w===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=ii,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=g,v=!0;const p=performance.now(),y=(p-E)/1e3;E=p;let R=a,b=o;for(let C=0;C<S.length;C++){const L=S[C];L.enabled!==!1&&(L.render(M,b,R,y),L.needsSwap!==!1&&(R=b,b=b===o?l:o))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,u.defines={},st.getTransfer(m)===pt&&(u.defines.SRGB_TRANSFER="");const C=Sv[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(x),M.render(d,f),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const zf=new Gt,Bf=new Fi(1,1),Gf=new Pf(1),Hf=new wf,Vf=new Fp,Wf=new Rf,Wu=[],qu=[],Xu=new Float32Array(16),$u=new Float32Array(9),Yu=new Float32Array(4);function ws(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ua(n,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function bv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ev(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function Tv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function Av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function Rv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,i))return;Yu.set(i),n.uniformMatrix2fv(this.addr,!1,Yu),Ut(t,i)}}function Cv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,i))return;$u.set(i),n.uniformMatrix3fv(this.addr,!1,$u),Ut(t,i)}}function Pv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,i))return;Xu.set(i),n.uniformMatrix4fv(this.addr,!1,Xu),Ut(t,i)}}function Lv(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function Nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function Iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function Uv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function Ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function Fa(n){return n.version===0&&(n.compareFunction=Mf,n.needsUpdate=!0),n}function zv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Fa(Bf):r=zf,t.setTexture2D(e||r,s)}function Bv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vf,s)}function Gv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Fa(Gf):r=Wf,t.setTextureCube(e||r,s)}function Hv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Hf,s)}function Vv(n){switch(n){case 5126:return bv;case 35664:return Ev;case 35665:return Tv;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Iv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Wv(n,e){n.uniform1fv(this.addr,e)}function qv(n,e){const t=ws(e,this.size,2);n.uniform2fv(this.addr,t)}function Xv(n,e){const t=ws(e,this.size,3);n.uniform3fv(this.addr,t)}function $v(n,e){const t=ws(e,this.size,4);n.uniform4fv(this.addr,t)}function Yv(n,e){const t=ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Kv(n,e){const t=ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zv(n,e){const t=ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jv(n,e){n.uniform1iv(this.addr,e)}function Qv(n,e){n.uniform2iv(this.addr,e)}function jv(n,e){n.uniform3iv(this.addr,e)}function e_(n,e){n.uniform4iv(this.addr,e)}function t_(n,e){n.uniform1uiv(this.addr,e)}function n_(n,e){n.uniform2uiv(this.addr,e)}function i_(n,e){n.uniform3uiv(this.addr,e)}function s_(n,e){n.uniform4uiv(this.addr,e)}function r_(n,e,t){const i=this.cache,s=e.length,r=Ua(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Fa(Bf):a=zf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function a_(n,e,t){const i=this.cache,s=e.length,r=Ua(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vf,r[a])}function o_(n,e,t){const i=this.cache,s=e.length,r=Ua(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Fa(Gf):a=Wf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function l_(n,e,t){const i=this.cache,s=e.length,r=Ua(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hf,r[a])}function c_(n){switch(n){case 5126:return Wv;case 35664:return qv;case 35665:return Xv;case 35666:return $v;case 35674:return Yv;case 35675:return Kv;case 35676:return Zv;case 5124:case 35670:return Jv;case 35667:case 35671:return Qv;case 35668:case 35672:return jv;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}class u_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vv(t.type)}}class h_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c_(t.type)}}class f_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const _o=/(\w+)(\])?(\[|\.)?/g;function Ku(n,e){n.seq.push(e),n.map[e.id]=e}function d_(n,e,t){const i=n.name,s=i.length;for(_o.lastIndex=0;;){const r=_o.exec(i),a=_o.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ku(t,c===void 0?new u_(o,n,e):new h_(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new f_(o),Ku(t,u)),t=u}}}class ra{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);d_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Zu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const p_=37297;let m_=0;function g_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ju=new Xe;function v_(n){st._getMatrix(Ju,st.workingColorSpace,n);const e=`mat3( ${Ju.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case fa:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+g_(n.getShaderSource(e),o)}else return r}function __(n,e){const t=v_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const x_={[rf]:"Linear",[af]:"Reinhard",[of]:"Cineon",[lf]:"ACESFilmic",[uf]:"AgX",[hf]:"Neutral",[cf]:"Custom"};function y_(n,e){const t=x_[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $r=new O;function M_(){st.getLuminanceCoefficients($r);const n=$r.x.toFixed(4),e=$r.y.toFixed(4),t=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function w_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function b_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Vs(n){return n!==""}function ju(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function eh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(n){return n.replace(E_,T_)}function T_(n,e){const t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kl(t)}const A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function th(n){return n.replace(A_,R_)}function R_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nh(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const C_={[Qr]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function P_(n){return C_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const L_={[Ni]:"ENVMAP_MODE_REFRACTION"};function D_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":L_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const N_={[sf]:"ENVMAP_BLENDING_MULTIPLY",[fp]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function I_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":N_[n.combine]||"ENVMAP_BLENDING_NONE"}function U_(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=P_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=D_(t),u=I_(t),d=S_(t),f=w_(r),m=s.createProgram();let _,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vs).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vs).join(`
`),v.length>0&&(v+=`
`)):(_=[nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),v=[nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?Je.tonemapping_pars_fragment:"",t.toneMapping!==ii?y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,__("linearToOutputTexel",t.outputColorSpace),M_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),a=kl(a),a=ju(a,t),a=eh(a,t),o=kl(o),o=ju(o,t),o=eh(o,t),a=th(a),o=th(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const x=g+_+a,S=g+v+o,w=Zu(s,s.VERTEX_SHADER,x),E=Zu(s,s.FRAGMENT_SHADER,S);s.attachShader(m,w),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(b){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(E)||"",U=C.trim(),k=L.trim(),V=N.trim();let z=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,E);else{const H=Qu(s,w,"vertex"),W=Qu(s,E,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+H+`
`+W)}else U!==""?We("WebGLProgram: Program Info Log:",U):(k===""||V==="")&&(q=!1);q&&(b.diagnostics={runnable:z,programLog:U,vertexShader:{log:k,prefix:_},fragmentShader:{log:V,prefix:v}})}s.deleteShader(w),s.deleteShader(E),p=new ra(s,m),y=b_(s,m)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,p_)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}let F_=0;class O_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new k_(e),t.set(e,i)),i}}class k_{constructor(e){this.id=F_++,this.code=e,this.usedTimes=0}}function z_(n){return n===Ui||n===ca||n===ua}function B_(n,e,t,i,s,r){const a=new vc,o=new O_,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,y,R,b,C,L){const N=b.fog,U=C.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?b.environment:null,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||k,V),q=d[p.type];let H=i.precision;p.precision!==null&&(H=i.getMaxPrecision(p.precision),H!==p.precision&&We("WebGLProgram.getParameters:",p.precision,"not supported, using",H,"instead."));const W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,te=W!==void 0?W.length:0;let oe=0;U.morphAttributes.position!==void 0&&(oe=1),U.morphAttributes.normal!==void 0&&(oe=2),U.morphAttributes.color!==void 0&&(oe=3);let Pe,X,re,de;if(q){const Ee=Gn[q];Pe=Ee.vertexShader,X=Ee.fragmentShader}else{Pe=p.vertexShader,X=p.fragmentShader;const Ee=o.getVertexShaderStage(p),Ze=o.getFragmentShaderStage(p);o.update(p,Ee,Ze),re=Ee.id,de=Ze.id}const we=n.getRenderTarget(),I=n.state.buffers.depth.getReversed(),G=C.isInstancedMesh===!0,ae=C.isBatchedMesh===!0,J=!!p.map,ie=!!p.matcap,pe=!!z,fe=pe&&z.isPMREMTexture===!0,Ce=!!p.aoMap,Re=!!p.lightMap,qe=!!p.bumpMap&&p.wireframe===!1,$e=!!p.normalMap,rt=!!p.displacementMap,at=!!p.emissiveMap,dt=!!p.metalnessMap,vt=!!p.roughnessMap,yt=p.anisotropy>0,D=p.clearcoat>0,Q=p.diffuseRoughness>0,De=p.dispersion>0,Ye=p.retroreflectivity>0,le=p.iridescence>0,ft=p.sheen>0,ke=p.transmission>0,Oe=yt&&!!p.anisotropyMap,P=D&&!!p.clearcoatMap,T=D&&!!p.clearcoatNormalMap,$=D&&!!p.clearcoatRoughnessMap,ce=Q&&!!p.diffuseRoughnessMap,se=le&&!!p.iridescenceMap,ge=le&&!!p.iridescenceThicknessMap,_e=ft&&!!p.sheenColorMap,ee=ft&&!!p.sheenRoughnessMap,ne=!!p.specularMap,ve=!!p.specularColorMap,Le=!!p.specularIntensityMap,F=ke&&!!p.transmissionMap,j=ke&&!!p.thicknessMap,ue=!!p.gradientMap,me=!!p.alphaMap,Me=p.alphaTest>0,be=!!p.alphaHash,Ge=!!p.extensions;let he=ii;p.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(he=n.toneMapping);const Ke=fe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Fe={shaderID:q,shaderType:p.type,shaderName:p.name,vertexShader:Pe,fragmentShader:X,defines:p.defines,customVertexShaderID:re,customFragmentShaderID:de,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:H,batching:ae,batchingColor:ae&&C._colorsTexture!==null,instancing:G,instancingColor:G&&C.instanceColor!==null,instancingMorph:G&&C.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:J,matcap:ie,envMap:pe,envMapMode:pe&&z.mapping,envMapPMREM:fe,envMapMaxLod:fe?Ke.length-1:null,envMapSize:fe?Ke[0].width:null,aoMap:Ce,lightMap:Re,bumpMap:qe,normalMap:$e,displacementMap:rt,emissiveMap:at,normalMapObjectSpace:$e&&p.normalMapType===gp,normalMapTangentSpace:$e&&p.normalMapType===ru,packedNormalMap:$e&&p.normalMapType===ru&&z_(p.normalMap.format),metalnessMap:dt,roughnessMap:vt,anisotropy:yt,anisotropyMap:Oe,clearcoat:D,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:Q,diffuseRoughnessMap:ce,dispersion:De,retroreflection:Ye,iridescence:le,iridescenceMap:se,iridescenceThicknessMap:ge,sheen:ft,sheenColorMap:_e,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:ve,specularIntensityMap:Le,transmission:ke,transmissionMap:F,thicknessMap:j,gradientMap:ue,opaque:p.transparent===!1&&p.blending===Ks&&p.alphaToCoverage===!1,alphaMap:me,alphaTest:Me,alphaHash:be,combine:p.combine,mapUv:J&&f(p.map.channel),aoMapUv:Ce&&f(p.aoMap.channel),lightMapUv:Re&&f(p.lightMap.channel),bumpMapUv:qe&&f(p.bumpMap.channel),normalMapUv:$e&&f(p.normalMap.channel),displacementMapUv:rt&&f(p.displacementMap.channel),emissiveMapUv:at&&f(p.emissiveMap.channel),metalnessMapUv:dt&&f(p.metalnessMap.channel),roughnessMapUv:vt&&f(p.roughnessMap.channel),anisotropyMapUv:Oe&&f(p.anisotropyMap.channel),clearcoatMapUv:P&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(p.sheenRoughnessMap.channel),specularMapUv:ne&&f(p.specularMap.channel),specularColorMapUv:ve&&f(p.specularColorMap.channel),specularIntensityMapUv:Le&&f(p.specularIntensityMap.channel),transmissionMapUv:F&&f(p.transmissionMap.channel),thicknessMapUv:j&&f(p.thicknessMap.channel),alphaMapUv:me&&f(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&($e||yt),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(J||me),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&$e===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:I,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:oe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:J&&p.map.isVideoTexture===!0&&st.getTransfer(p.map.colorSpace)===pt,decodeVideoTextureEmissive:at&&p.emissiveMap.isVideoTexture===!0&&st.getTransfer(p.emissiveMap.colorSpace)===pt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===en,flipSided:p.side===Kt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ge&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&p.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function _(p){const y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(const R in p.defines)y.push(R),y.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(v(y,p),g(y,p)),y.push(p.customProgramCacheKey),y.join()}function v(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function g(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function x(p){const y=d[p.type];let R;if(y){const b=Gn[y];R=sm.clone(b.uniforms)}else R=p.uniforms;return R}function S(p,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new U_(n,y,p,s),c.push(R),h.set(y,R)),R}function w(p){if(--p.usedTimes===0){const y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:M}}function G_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function H_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ih(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,_,v,g){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:v,group:g},n[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=v,x.group=g),e++,x}function l(d,f,m,_,v,g,x){x.reversedDepth===!0&&(v=-v);const S=o(d,f,m,_,v,g);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(d,f,m,_,v,g){const x=o(d,f,m,_,v,g);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||H_),i.length>1&&i.sort(f||ih),s.length>1&&s.sort(f||ih)}function u(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function V_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new sh,n.set(i,[a])):s>=r.length?(a=new sh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function W_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new He};break;case"SpotLight":t={position:new O,direction:new O,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function q_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let X_=0;function $_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Y_(n){const e=new W_,t=q_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new nt,a=new nt;function o(c){let h=0,u=0,d=0,f=0,m=0,_=0,v=0,g=0,x=0,S=0,w=0,E=0,M=0,p=0,y=0,R=0;c.sort($_);for(let C=0,L=c.length;C<L;C++){const N=c[C],U=N.color,k=N.intensity,V=N.distance;let z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ui?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=U.r*k,u+=U.g*k,d+=U.b*k;else if(N.isSunLight){const q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const H=N.shadow,W=t.get(N);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=W,i.sunShadowMap[m]=z;const te=H.getViewportCount();for(let oe=0;oe<te;oe++)i.sunShadowMatrix[_+oe]=H.getMatrix(oe),i.sunShadowCascade[_+oe]=H._cascadeData[oe];_+=te,m++}i.sun[f]=q,f++}else if(N.isDirectionalLight){const q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const H=N.shadow,W=t.get(N);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,i.directionalShadow[v]=W,i.directionalShadowMap[v]=z,i.directionalShadowMatrix[v]=N.shadow.matrix,E++}i.directional[v]=q,v++}else if(N.isSpotLight){const q=e.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(U).multiplyScalar(k),q.distance=V,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,i.spot[x]=q;const H=N.shadow;if(N.map&&(i.spotLightMap[y]=N.map,y++,H.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[x]=H.matrix,N.castShadow){const W=t.get(N);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=z,p++}x++}else if(N.isRectAreaLight){const q=e.get(N);q.color.copy(U).multiplyScalar(k),q.halfWidth.set(N.width*.5,0,0),q.halfHeight.set(0,N.height*.5,0),i.rectArea[S]=q,S++}else if(N.isPointLight){const q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),q.distance=N.distance,q.decay=N.decay,N.castShadow){const H=N.shadow,W=t.get(N);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=N.shadow.matrix,M++}i.point[g]=q,g++}else if(N.isHemisphereLight){const q=e.get(N);q.skyColor.copy(N.color).multiplyScalar(k),q.groundColor.copy(N.groundColor).multiplyScalar(k),i.hemi[w]=q,w++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const b=i.hash;(b.sunLength!==f||b.directionalLength!==v||b.pointLength!==g||b.spotLength!==x||b.rectAreaLength!==S||b.hemiLength!==w||b.numSunShadows!==m||b.numDirectionalShadows!==E||b.numPointShadows!==M||b.numSpotShadows!==p||b.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=v,i.spot.length=x,i.rectArea.length=S,i.point.length=g,i.hemi.length=w,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,b.sunLength=f,b.directionalLength=v,b.pointLength=g,b.spotLength=x,b.rectAreaLength=S,b.hemiLength=w,b.numSunShadows=m,b.numDirectionalShadows=E,b.numPointShadows=M,b.numSpotShadows=p,b.numSpotMaps=y,i.version=X_++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,v=0;const g=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){const w=c[x];if(w.isSunLight){const E=i.sun[u];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),u++}else if(w.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(w.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(w.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){const E=i.point[f];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function rh(n){const e=new Y_(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function K_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new rh(n),e.set(s,[o])):r>=a.length?(o=new rh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Q_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],j_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ah=new nt,Ds=new O,xo=new O;function ex(n,e,t){let i=new ga;const s=new Be,r=new Be,a=new ht,o=new lm,l=new cm,c={},h=t.maxTextureSize,u={[gi]:Kt,[Kt]:gi,[en]:en},d=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Z_,fragmentShader:J_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new St;m.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xt(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let g=this.type;this.render=function(M,p,y){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;this.type===Kd&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);const R=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(cs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=g!==this.type;N&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=M.length;U<k;U++){const V=M[U],z=V.shadow;if(z===void 0){We("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const q=z.getFrameExtents();s.multiply(q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,z.mapSize.y=r.y));const H=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Hs){if(V.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Nt(s.x,s.y,{format:Ui,type:Jt,minFilter:rn,magFilter:rn,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new Fi(s.x,s.y,hn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=ri,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt}else V.isPointLight?(z.map=new Cc(s.x),z.map.depthTexture=new Pf(s.x,Cn)):(z.map=new Nt(s.x,s.y),z.map.depthTexture=new Fi(s.x,s.y,Cn)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=ri,this.type===Qr?(z.map.depthTexture.compareFunction=H?yf:xf,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const W=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,y);const te=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let oe=0;oe<W;oe++){const Pe=z.getCamera(oe);if(V.isPointLight){const X=z.camera,re=z.matrix,de=V.distance||X.far;de!==X.far&&(X.far=de,X.updateProjectionMatrix()),Ds.setFromMatrixPosition(V.matrixWorld),X.position.copy(Ds),xo.copy(X.position),xo.add(Q_[oe]),X.up.copy(j_[oe]),X.lookAt(xo),X.updateMatrixWorld(),re.makeTranslation(-Ds.x,-Ds.y,-Ds.z),ah.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ah,X.coordinateSystem,X.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,oe),n.clear();else{oe===0&&(n.setRenderTarget(z.map),n.clear());const X=z.getViewport(oe);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),L.viewport(a)}i=z.getFrustum(oe),w(p,y,Pe,V,te,this.type)}z.isPointLightShadow!==!0&&this.type===Hs&&x(z,y),z.needsUpdate=!1}g=this.type,v.needsUpdate=!1,n.setRenderTarget(R,b,C)};function x(M,p){const y=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Nt(s.x,s.y,{format:Ui,type:Jt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(p,null,y,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(p,null,y,f,_,null)}function S(M,p,y,R){let b=null;const C=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=y.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const L=b.uuid,N=p.uuid;let U=c[L];U===void 0&&(U={},c[L]=U);let k=U[N];k===void 0&&(k=b.clone(),U[N]=k,p.addEventListener("dispose",E)),b=k}if(b.visible=p.visible,b.wireframe=p.wireframe,R===Hs?b.side=p.shadowSide!==null?p.shadowSide:p.side:b.side=p.shadowSide!==null?p.shadowSide:u[p.side],b.alphaMap=p.alphaMap,b.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,b.map=p.map,b.clipShadows=p.clipShadows,b.clippingPlanes=p.clippingPlanes,b.clipIntersection=p.clipIntersection,b.displacementMap=p.displacementMap,b.displacementScale=p.displacementScale,b.displacementBias=p.displacementBias,b.wireframeLinewidth=p.wireframeLinewidth,b.linewidth=p.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const L=n.properties.get(b);L.light=y}return b}function w(M,p,y,R,b,C){if(M.visible===!1)return;if(M.layers.test(b)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Hs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);const U=e.update(M),k=M.material;if(Array.isArray(k)){const V=U.groups;for(let z=0,q=V.length;z<q;z++){const H=V[z],W=k[H.materialIndex];if(W&&W.visible){const te=S(M,W,R,C);M.onBeforeShadow(n,M,p,y,U,te,H),n.renderBufferDirect(y,null,U,te,M,H),M.onAfterShadow(n,M,p,y,U,te,H)}}}else if(k.visible){const V=S(M,k,R,C);M.onBeforeShadow(n,M,p,y,U,V,null),n.renderBufferDirect(y,null,U,V,M,null),M.onAfterShadow(n,M,p,y,U,V,null)}}const N=M.children;for(let U=0,k=N.length;U<k;U++)w(N[U],p,y,R,b,C)}function E(M){M.target.removeEventListener("dispose",E);for(const y in c){const R=c[y],b=M.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}function tx(n,e){function t(){let F=!1;const j=new ht;let ue=null;const me=new ht(0,0,0,0);return{setMask:function(Me){ue!==Me&&!F&&(n.colorMask(Me,Me,Me,Me),ue=Me)},setLocked:function(Me){F=Me},setClear:function(Me,be,Ge,he,Ke){Ke===!0&&(Me*=he,be*=he,Ge*=he),j.set(Me,be,Ge,he),me.equals(j)===!1&&(n.clearColor(Me,be,Ge,he),me.copy(j))},reset:function(){F=!1,ue=null,me.set(-1,0,0,0)}}}function i(){let F=!1,j=!1,ue=null,me=null,Me=null;return{setReversed:function(be){if(j!==be){const Ge=e.get("EXT_clip_control");be?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),j=be;const he=Me;Me=null,this.setClear(he)}},getReversed:function(){return j},setTest:function(be){be?I(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(be){ue!==be&&!F&&(n.depthMask(be),ue=be)},setFunc:function(be){if(j&&(be=Ap[be]),me!==be){switch(be){case Zo:n.depthFunc(n.NEVER);break;case Jo:n.depthFunc(n.ALWAYS);break;case Qo:n.depthFunc(n.LESS);break;case tr:n.depthFunc(n.LEQUAL);break;case jo:n.depthFunc(n.EQUAL);break;case el:n.depthFunc(n.GEQUAL);break;case tl:n.depthFunc(n.GREATER);break;case nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=be}},setLocked:function(be){F=be},setClear:function(be){Me!==be&&(Me=be,j&&(be=1-be),n.clearDepth(be))},reset:function(){F=!1,ue=null,me=null,Me=null,j=!1}}}function s(){let F=!1,j=null,ue=null,me=null,Me=null,be=null,Ge=null,he=null,Ke=null;return{setTest:function(Fe){F||(Fe?I(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function(Fe){j!==Fe&&!F&&(n.stencilMask(Fe),j=Fe)},setFunc:function(Fe,Ee,Ze){(ue!==Fe||me!==Ee||Me!==Ze)&&(n.stencilFunc(Fe,Ee,Ze),ue=Fe,me=Ee,Me=Ze)},setOp:function(Fe,Ee,Ze){(be!==Fe||Ge!==Ee||he!==Ze)&&(n.stencilOp(Fe,Ee,Ze),be=Fe,Ge=Ee,he=Ze)},setLocked:function(Fe){F=Fe},setClear:function(Fe){Ke!==Fe&&(n.clearStencil(Fe),Ke=Fe)},reset:function(){F=!1,j=null,ue=null,me=null,Me=null,be=null,Ge=null,he=null,Ke=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],_=null,v=!1,g=null,x=null,S=null,w=null,E=null,M=null,p=null,y=new He(0,0,0),R=0,b=!1,C=null,L=null,N=null,U=null,k=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,q=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=q>=2);let W=null,te={};const oe=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),X=new ht().fromArray(oe),re=new ht().fromArray(Pe);function de(F,j,ue,me){const Me=new Uint8Array(4),be=n.createTexture();n.bindTexture(F,be),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<ue;Ge++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(j+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return be}const we={};we[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),I(n.DEPTH_TEST),a.setFunc(tr),$e(!1),rt(tu),I(n.CULL_FACE),Re(cs);function I(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function G(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function ae(F,j){return F===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===j&&d[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),d[n.DRAW_FRAMEBUFFER]=j,d[n.READ_FRAMEBUFFER]=j,!0):d[F]===j?!1:(n.bindFramebuffer(F,j),d[F]=j,!0)}function J(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),d[F]||null}function ie(F,j){let ue=m,me=!1;if(F){ue=f.get(j),ue===void 0&&(ue=[],f.set(j,ue));const Me=F.textures;if(ue.length!==Me.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Ge=Me.length;be<Ge;be++)ue[be]=n.COLOR_ATTACHMENT0+be;ue.length=Me.length,me=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,me=!0);me&&n.drawBuffers(ue)}function pe(F){return _!==F?(n.useProgram(F),_=F,!0):!1}const fe={[ss]:n.FUNC_ADD,[Zd]:n.FUNC_SUBTRACT,[Jd]:n.FUNC_REVERSE_SUBTRACT};fe[Qd]=n.MIN,fe[jd]=n.MAX;const Ce={[ep]:n.ZERO,[er]:n.ONE,[tp]:n.SRC_COLOR,[nf]:n.SRC_ALPHA,[op]:n.SRC_ALPHA_SATURATE,[rp]:n.DST_COLOR,[ip]:n.DST_ALPHA,[np]:n.ONE_MINUS_SRC_COLOR,[fs]:n.ONE_MINUS_SRC_ALPHA,[ap]:n.ONE_MINUS_DST_COLOR,[sp]:n.ONE_MINUS_DST_ALPHA,[lp]:n.CONSTANT_COLOR,[cp]:n.ONE_MINUS_CONSTANT_COLOR,[up]:n.CONSTANT_ALPHA,[hp]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(F,j,ue,me,Me,be,Ge,he,Ke,Fe){if(F===cs){v===!0&&(G(n.BLEND),v=!1);return}if(v===!1&&(I(n.BLEND),v=!0),F!==Da){if(F!==g||Fe!==b){if((x!==ss||E!==ss)&&(n.blendEquation(n.FUNC_ADD),x=ss,E=ss),Fe)switch(F){case Ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hs:n.blendFunc(n.ONE,n.ONE);break;case nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case iu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:lt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nu:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",F);break}S=null,w=null,M=null,p=null,y.set(0,0,0),R=0,g=F,b=Fe}return}Me=Me||j,be=be||ue,Ge=Ge||me,(j!==x||Me!==E)&&(n.blendEquationSeparate(fe[j],fe[Me]),x=j,E=Me),(ue!==S||me!==w||be!==M||Ge!==p)&&(n.blendFuncSeparate(Ce[ue],Ce[me],Ce[be],Ce[Ge]),S=ue,w=me,M=be,p=Ge),(he.equals(y)===!1||Ke!==R)&&(n.blendColor(he.r,he.g,he.b,Ke),y.copy(he),R=Ke),g=F,b=!1}function qe(F,j){F.side===en?G(n.CULL_FACE):I(n.CULL_FACE);let ue=F.side===Kt;j&&(ue=!ue),$e(ue),F.blending===Ks&&F.transparent===!1?Re(cs):Re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const me=F.stencilWrite;o.setTest(me),me&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),dt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?I(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)}function $e(F){C!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),C=F)}function rt(F){F!==$d?(I(n.CULL_FACE),F!==L&&(F===tu?n.cullFace(n.BACK):F===Yd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),L=F}function at(F){F!==N&&(z&&n.lineWidth(F),N=F)}function dt(F,j,ue){F?(I(n.POLYGON_OFFSET_FILL),(U!==j||k!==ue)&&(U=j,k=ue,a.getReversed()&&(j=-j,ue=-ue),n.polygonOffset(j,ue))):G(n.POLYGON_OFFSET_FILL)}function vt(F){F?I(n.SCISSOR_TEST):G(n.SCISSOR_TEST)}function yt(F){F===void 0&&(F=n.TEXTURE0+V-1),W!==F&&(n.activeTexture(F),W=F)}function D(F,j,ue){ue===void 0&&(W===null?ue=n.TEXTURE0+V-1:ue=W);let me=te[ue];me===void 0&&(me={type:void 0,texture:void 0},te[ue]=me),(me.type!==F||me.texture!==j)&&(W!==ue&&(n.activeTexture(ue),W=ue),n.bindTexture(F,j||we[F]),me.type=F,me.texture=j)}function Q(){const F=te[W];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function De(){try{n.compressedTexImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function Ye(){try{n.compressedTexImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function le(){try{n.texSubImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function ft(){try{n.texSubImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function ke(){try{n.compressedTexSubImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function P(){try{n.texStorage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function T(){try{n.texStorage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function $(){try{n.texImage2D(...arguments)}catch(F){lt("WebGLState:",F)}}function ce(){try{n.texImage3D(...arguments)}catch(F){lt("WebGLState:",F)}}function se(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function ge(F,j){u[F]!==j&&(n.pixelStorei(F,j),u[F]=j)}function _e(F){X.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),X.copy(F))}function ee(F){re.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),re.copy(F))}function ne(F,j){let ue=c.get(j);ue===void 0&&(ue=new WeakMap,c.set(j,ue));let me=ue.get(F);me===void 0&&(me=n.getUniformBlockIndex(j,F.name),n.uniformBlockBinding(j,me,me),ue.set(F,me))}function ve(F,j,ue){const Me=c.get(j).get(F);l[Me]!==ue&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,ue),l[Me]=ue)}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,te={},d={},l={},f=new WeakMap,m=[],_=null,v=!1,g=null,x=null,S=null,w=null,E=null,M=null,p=null,y=new He(0,0,0),R=0,b=!1,C=null,L=null,N=null,U=null,k=null,X.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:I,disable:G,bindFramebuffer:ae,getBoundFramebuffer:J,drawBuffers:ie,useProgram:pe,setBlending:Re,setMaterial:qe,setFlipSided:$e,setCullFace:rt,setLineWidth:at,setPolygonOffset:dt,setScissorTest:vt,activeTexture:yt,bindTexture:D,unbindTexture:Q,compressedTexImage2D:De,compressedTexImage3D:Ye,texImage2D:$,texImage3D:ce,pixelStorei:ge,getParameter:se,updateUBOMapping:ne,uniformBlockBinding:ve,texStorage2D:P,texStorage3D:T,texSubImage2D:le,texSubImage3D:ft,compressedTexSubImage2D:ke,compressedTexSubImage3D:Oe,scissor:_e,viewport:ee,reset:Le}}function nx(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return v?new OffscreenCanvas(P,T):ir("canvas")}function x(P,T,$){let ce=1;const se=Oe(P);if((se.width>$||se.height>$)&&(ce=$/Math.max(se.width,se.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ge=Math.floor(ce*se.width),_e=Math.floor(ce*se.height);d===void 0&&(d=g(ge,_e));const ee=T?g(ge,_e):d;return ee.width=ge,ee.height=_e,ee.getContext("2d").drawImage(P,0,0,ge,_e),We("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ge+"x"+_e+")."),ee}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function S(P){return P.type===hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function w(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,T,$,ce,se,ge=!1){if(P!==null){if(n[P]!==void 0)return n[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;ce&&(_e=e.get("EXT_texture_norm16"),_e||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===n.RED&&($===n.FLOAT&&(ee=n.R32F),$===n.HALF_FLOAT&&(ee=n.R16F),$===n.UNSIGNED_BYTE&&(ee=n.R8),$===n.UNSIGNED_SHORT&&_e&&(ee=_e.R16_EXT),$===n.SHORT&&_e&&(ee=_e.R16_SNORM_EXT)),T===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ee=n.R8UI),$===n.UNSIGNED_SHORT&&(ee=n.R16UI),$===n.UNSIGNED_INT&&(ee=n.R32UI),$===n.BYTE&&(ee=n.R8I),$===n.SHORT&&(ee=n.R16I),$===n.INT&&(ee=n.R32I)),T===n.RG&&($===n.FLOAT&&(ee=n.RG32F),$===n.HALF_FLOAT&&(ee=n.RG16F),$===n.UNSIGNED_BYTE&&(ee=n.RG8),$===n.UNSIGNED_SHORT&&_e&&(ee=_e.RG16_EXT),$===n.SHORT&&_e&&(ee=_e.RG16_SNORM_EXT)),T===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ee=n.RG8UI),$===n.UNSIGNED_SHORT&&(ee=n.RG16UI),$===n.UNSIGNED_INT&&(ee=n.RG32UI),$===n.BYTE&&(ee=n.RG8I),$===n.SHORT&&(ee=n.RG16I),$===n.INT&&(ee=n.RG32I)),T===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),$===n.UNSIGNED_INT&&(ee=n.RGB32UI),$===n.BYTE&&(ee=n.RGB8I),$===n.SHORT&&(ee=n.RGB16I),$===n.INT&&(ee=n.RGB32I)),T===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),$===n.UNSIGNED_INT&&(ee=n.RGBA32UI),$===n.BYTE&&(ee=n.RGBA8I),$===n.SHORT&&(ee=n.RGBA16I),$===n.INT&&(ee=n.RGBA32I)),T===n.RGB&&($===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGB16_EXT),$===n.SHORT&&_e&&(ee=_e.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),T===n.RGBA){const ne=ge?fa:st.getTransfer(se);$===n.FLOAT&&(ee=n.RGBA32F),$===n.HALF_FLOAT&&(ee=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ee=ne===pt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGBA16_EXT),$===n.SHORT&&_e&&(ee=_e.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function p(P,T){let $;return P?T===null||T===Cn||T===ps?$=n.DEPTH24_STENCIL8:T===hn?$=n.DEPTH32F_STENCIL8:T===nr&&($=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Cn||T===ps?$=n.DEPTH_COMPONENT24:T===hn?$=n.DEPTH_COMPONENT32F:T===nr&&($=n.DEPTH_COMPONENT16),$}function y(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Tt&&P.minFilter!==rn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){const T=new WeakRef(P);i.get(P).__ref=T,m.add(T),_.register(P,T,T)}function b(P){const T=i.get(P).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function C(P){N(P.target)}function L(P){U(P.target)}function N(P){P.removeEventListener("dispose",C),b(P),V(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function U(P){P.removeEventListener("dispose",L),b(P),q(P)}function k(){for(const P of m){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):N(T))}m.clear(),u.clear()}function V(P){const T=i.get(P);if(T.__webglInit===void 0)return;const $=P.source,ce=f.get($);if(ce){const se=ce[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&z(P),Object.keys(ce).length===0&&f.delete($)}i.remove(P)}function z(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const $=P.source,ce=f.get($);delete ce[T.__cacheKey],a.memory.textures--}function q(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const $=P.depthTexture;if($&&$.renderTarget===P&&N($),P.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let ge=0;ge<T.__webglFramebuffer[se].length;ge++)n.deleteFramebuffer(T.__webglFramebuffer[se][ge]);else n.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)n.deleteFramebuffer(T.__webglFramebuffer[se]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ce=P.textures;for(let se=0,ge=ce.length;se<ge;se++){const _e=i.get(ce[se]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(ce[se])}i.remove(P)}let H=0;function W(){H=0}function te(){return H}function oe(P){H=P}function Pe(){const P=H;return P>=s.maxTextures&&We("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function X(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function re(P,T){const $=i.get(P);if(P.isVideoTexture&&ft(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){const ce=P.image;if(ce===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Re($,P,T);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+T)}function de(P,T){const $=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){Re($,P,T);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+T)}function we(P,T){const $=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){Re($,P,T);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+T)}function I(P,T){const $=i.get(P);if(P.version>0&&$.__version!==P.version){qe($,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+T)}const G={[Ii]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[il]:n.MIRRORED_REPEAT},ae={[Tt]:n.NEAREST,[Ga]:n.NEAREST_MIPMAP_NEAREST,[su]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[pp]:n.LINEAR_MIPMAP_NEAREST,[ds]:n.LINEAR_MIPMAP_LINEAR},J={[_p]:n.NEVER,[Mf]:n.ALWAYS,[xp]:n.LESS,[xf]:n.LEQUAL,[yp]:n.EQUAL,[yf]:n.GEQUAL,[Mp]:n.GREATER,[Sp]:n.NOTEQUAL};function ie(P,T){let $=T.magFilter,ce=T.minFilter;if(T.type===hn&&T.format!==ri&&T.format!==Qn&&e.has("OES_texture_float_linear")===!1&&(($!==Tt||ce!==Tt&&ce!==Ga)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Tt,ce=ce!==Tt&&ce!==rn&&T.mipmaps.length>0?Ga:Tt),n.texParameteri(P,n.TEXTURE_WRAP_S,G[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,G[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,G[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ae[$]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ae[ce]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Tt||T.minFilter!==su&&T.minFilter!==ds||T.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function pe(P,T){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C),R(T));const ce=T.source;let se=f.get(ce);se===void 0&&(se={},f.set(ce,se));const ge=X(T);if(ge!==P.__cacheKey){se[ge]===void 0&&(se[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),se[ge].usedTimes++;const _e=se[P.__cacheKey];_e!==void 0&&(se[P.__cacheKey].usedTimes--,_e.usedTimes===0&&z(T)),P.__cacheKey=ge,P.__webglTexture=se[ge].texture}return $}function fe(P,T,$){return Math.floor(Math.floor(P/$)/T)}function Ce(P,T,$,ce){const ge=P.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,$,ce,T.data);else{ge.sort((Le,F)=>Le.start-F.start);let _e=0;for(let Le=1;Le<ge.length;Le++){const F=ge[_e],j=ge[Le],ue=F.start+F.count,me=fe(j.start,T.width,4),Me=fe(F.start,T.width,4);j.start<=ue+1&&me===Me&&fe(j.start+j.count-1,T.width,4)===me?F.count=Math.max(F.count,j.start+j.count-F.start):(++_e,ge[_e]=j)}ge.length=_e+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Le=0,F=ge.length;Le<F;Le++){const j=ge[Le],ue=Math.floor(j.start/4),me=Math.ceil(j.count/4),Me=ue%T.width,be=Math.floor(ue/T.width),Ge=me,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,be),t.texSubImage2D(n.TEXTURE_2D,0,Me,be,Ge,he,$,ce,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function Re(P,T,$){let ce=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=n.TEXTURE_3D);const se=pe(P,T),ge=T.source;t.bindTexture(ce,P.__webglTexture,n.TEXTURE0+$);const _e=i.get(ge);if(ge.version!==_e.__version||se===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const he=st.getPrimaries(st.workingColorSpace),Ke=T.colorSpace===di?null:st.getPrimaries(T.colorSpace),Fe=T.colorSpace===di||he===Ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ne=x(T.image,!1,s.maxTextureSize);ne=ke(T,ne);const ve=r.convert(T.format,T.colorSpace),Le=r.convert(T.type);let F=M(T.internalFormat,ve,Le,T.normalized,T.colorSpace,T.isVideoTexture);ie(ce,T);let j;const ue=T.mipmaps,me=T.isVideoTexture!==!0,Me=_e.__version===void 0||se===!0,be=ge.dataReady,Ge=y(T,ne);if(T.isDepthTexture)F=p(T.format===Qn,T.type),Me&&(me?t.texStorage2D(n.TEXTURE_2D,1,F,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,F,ne.width,ne.height,0,ve,Le,null));else if(T.isDataTexture)if(ue.length>0){me&&Me&&t.texStorage2D(n.TEXTURE_2D,Ge,F,ue[0].width,ue[0].height);for(let he=0,Ke=ue.length;he<Ke;he++)j=ue[he],me?be&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,ve,Le,j.data):t.texImage2D(n.TEXTURE_2D,he,F,j.width,j.height,0,ve,Le,j.data);T.generateMipmaps=!1}else me?(Me&&t.texStorage2D(n.TEXTURE_2D,Ge,F,ne.width,ne.height),be&&Ce(T,ne,ve,Le)):t.texImage2D(n.TEXTURE_2D,0,F,ne.width,ne.height,0,ve,Le,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){me&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,F,ue[0].width,ue[0].height,ne.depth);for(let he=0,Ke=ue.length;he<Ke;he++)if(j=ue[he],T.format!==An)if(ve!==null)if(me){if(be)if(T.layerUpdates.size>0){const Fe=zu(j.width,j.height,T.format,T.type);for(const Ee of T.layerUpdates){const Ze=j.data.subarray(Ee*Fe/j.data.BYTES_PER_ELEMENT,(Ee+1)*Fe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ee,j.width,j.height,1,ve,Ze)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,ne.depth,ve,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,F,j.width,j.height,ne.depth,0,j.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,ne.depth,ve,Le,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,F,j.width,j.height,ne.depth,0,ve,Le,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{me&&Me&&t.texStorage2D(n.TEXTURE_2D,Ge,F,ue[0].width,ue[0].height);for(let he=0,Ke=ue.length;he<Ke;he++)j=ue[he],T.format!==An?ve!==null?me?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,ve,j.data):t.compressedTexImage2D(n.TEXTURE_2D,he,F,j.width,j.height,0,j.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?be&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,ve,Le,j.data):t.texImage2D(n.TEXTURE_2D,he,F,j.width,j.height,0,ve,Le,j.data)}else if(T.isDataArrayTexture)if(me){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,F,ne.width,ne.height,ne.depth),be)if(T.layerUpdates.size>0){const he=zu(ne.width,ne.height,T.format,T.type);for(const Ke of T.layerUpdates){const Fe=ne.data.subarray(Ke*he/ne.data.BYTES_PER_ELEMENT,(Ke+1)*he/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ke,ne.width,ne.height,1,ve,Le,Fe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ve,Le,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,ne.width,ne.height,ne.depth,0,ve,Le,ne.data);else if(T.isData3DTexture)me?(Me&&t.texStorage3D(n.TEXTURE_3D,Ge,F,ne.width,ne.height,ne.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ve,Le,ne.data)):t.texImage3D(n.TEXTURE_3D,0,F,ne.width,ne.height,ne.depth,0,ve,Le,ne.data);else if(T.isFramebufferTexture){if(Me)if(me)t.texStorage2D(n.TEXTURE_2D,Ge,F,ne.width,ne.height);else{let he=ne.width,Ke=ne.height;for(let Fe=0;Fe<Ge;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,F,he,Ke,0,ve,Le,null),he>>=1,Ke>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const he=n.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==he){he.appendChild(ne),u.add(T),he.onpaint=Ze=>{const Ct=Ze.changedElements;for(const yn of u)Ct.includes(yn.image)&&(yn.needsUpdate=!0)},he.requestPaint();return}let Ke;try{Ke=he.getElementImageDefaultSize(ne)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;he.requestPaint();return}const Fe=Math.ceil(Ke.width),Ee=Math.ceil(Ke.height);if(Fe===0||Ee===0)return;(Me||P.__width!==Fe||P.__height!==Ee)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Fe,Ee,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Fe,P.__height=Ee),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ne,{width:Fe,height:Ee}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(me&&Me){const he=Oe(ue[0]);t.texStorage2D(n.TEXTURE_2D,Ge,F,he.width,he.height)}for(let he=0,Ke=ue.length;he<Ke;he++)j=ue[he],me?be&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ve,Le,j):t.texImage2D(n.TEXTURE_2D,he,F,ve,Le,j);T.generateMipmaps=!1}else if(me){if(Me){const he=Oe(ne);t.texStorage2D(n.TEXTURE_2D,Ge,F,he.width,he.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Le,ne)}else t.texImage2D(n.TEXTURE_2D,0,F,ve,Le,ne);S(T)&&T.mipmapsAutoUpdate===!0&&w(ce),_e.__version=ge.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function qe(P,T,$){if(T.image.length!==6)return;const ce=pe(P,T),se=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+$);const ge=i.get(se);if(se.version!==ge.__version||ce===!0){t.activeTexture(n.TEXTURE0+$);const _e=st.getPrimaries(st.workingColorSpace),ee=T.colorSpace===di?null:st.getPrimaries(T.colorSpace),ne=T.colorSpace===di||_e===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const ve=T.isCompressedTexture||T.image[0].isCompressedTexture,Le=T.image[0]&&T.image[0].isDataTexture,F=[];for(let Ee=0;Ee<6;Ee++)!ve&&!Le?F[Ee]=x(T.image[Ee],!0,s.maxCubemapSize):F[Ee]=Le?T.image[Ee].image:T.image[Ee],F[Ee]=ke(T,F[Ee]);const j=F[0],ue=r.convert(T.format,T.colorSpace),me=r.convert(T.type);let Me=M(T.internalFormat,ue,me,T.normalized,T.colorSpace);const be=T.isVideoTexture!==!0,Ge=ge.__version===void 0||ce===!0,he=se.dataReady;let Ke=y(T,j);ie(n.TEXTURE_CUBE_MAP,T);let Fe;if(T.isDepthTexture){if(Me=p(T.format===Qn,T.type),Ge)if(be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,j.width,j.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,j.width,j.height,0,ue,me,null)}else if(ve){be&&Ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,Me,j.width,j.height);for(let Ee=0;Ee<6;Ee++){Fe=F[Ee].mipmaps;for(let Ze=0;Ze<Fe.length;Ze++){const Ct=Fe[Ze];T.format!==An?ue!==null?be?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze,0,0,Ct.width,Ct.height,ue,Ct.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze,Me,Ct.width,Ct.height,0,Ct.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze,0,0,Ct.width,Ct.height,ue,me,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze,Me,Ct.width,Ct.height,0,ue,me,Ct.data)}}}else{if(Fe=T.mipmaps,be&&Ge){Fe.length>0&&Ke++;const Ee=Oe(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,Me,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Le){be?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,F[Ee].width,F[Ee].height,ue,me,F[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,F[Ee].width,F[Ee].height,0,ue,me,F[Ee].data);for(let Ze=0;Ze<Fe.length;Ze++){const yn=Fe[Ze].image[Ee].image;be?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze+1,0,0,yn.width,yn.height,ue,me,yn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze+1,Me,yn.width,yn.height,0,ue,me,yn.data)}}else{be?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ue,me,F[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,ue,me,F[Ee]);for(let Ze=0;Ze<Fe.length;Ze++){const Ct=Fe[Ze];be?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze+1,0,0,ue,me,Ct.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ze+1,Me,ue,me,Ct.image[Ee])}}}S(T)&&T.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ge.__version=se.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function $e(P,T,$,ce,se,ge){const _e=r.convert($.format,$.colorSpace),ee=r.convert($.type),ne=M($.internalFormat,_e,ee,$.normalized,$.colorSpace),ve=i.get(T),Le=i.get($);if(Le.__renderTarget=T,!ve.__hasExternalTextures){const F=Math.max(1,T.width>>ge),j=Math.max(1,T.height>>ge);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ge,ne,F,j,T.depth,0,_e,ee,null):t.texImage2D(se,ge,ne,F,j,0,_e,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),le(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,se,Le.__webglTexture,0,Ye(T)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,se,Le.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(P,T,$){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const ce=T.depthTexture,se=ce&&ce.isDepthTexture?ce.type:null,ge=p(T.stencilBuffer,se),_e=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(T),ge,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(T),ge,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ge,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,P)}else{const ce=T.textures;for(let se=0;se<ce.length;se++){const ge=ce[se],_e=r.convert(ge.format,ge.colorSpace),ee=r.convert(ge.type),ne=M(ge.internalFormat,_e,ee,ge.normalized,ge.colorSpace);le(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(T),ne,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(T),ne,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ne,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(P,T,$){const ce=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(T.depthTexture);se.__renderTarget=T;const ge=ce?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||ge.width!==T.width||ge.height!==T.height)&&(ge.width=T.width,ge.height=T.height,T.depthTexture.needsUpdate=!0),ce?I(T.depthTexture,0):re(T.depthTexture,0);const _e=se.__webglTexture,ee=Ye(T),ne=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,ve=T.depthTexture.format===Qn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ri)le(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ne,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ne,_e,0);else if(T.depthTexture.format===Qn)le(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ne,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ne,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(P){const T=i.get(P),$=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ce=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",se)};ce.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=ce}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let ce=0;ce<6;ce++)at(T.__webglFramebuffer[ce],P,ce);else P.texture.mipmaps.length>0?at(T.__webglFramebuffer[0],P,0):at(T.__webglFramebuffer,P,0);else if($){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=n.createRenderbuffer(),rt(T.__webglDepthbuffer[ce],P,!1);else{const se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ge)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),rt(T.__webglDepthbuffer,P,!1);else{const se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(P,T,$){const ce=i.get(P);T!==void 0&&$e(ce.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&dt(P)}function yt(P){const T=P.texture,$=i.get(P),ce=i.get(T);P.addEventListener("dispose",L),R(P);const se=P.textures,ge=P.isWebGLCubeRenderTarget===!0,_e=se.length>1;if(_e||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=T.version,a.memory.textures++),ge){$.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){$.__webglFramebuffer[ee]=[];for(let ne=0;ne<T.mipmaps.length;ne++)$.__webglFramebuffer[ee][ne]=n.createFramebuffer()}else $.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)$.__webglFramebuffer[ee]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(_e)for(let ee=0,ne=se.length;ee<ne;ee++){const ve=i.get(se[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&le(P)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){const ne=se[ee];$.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ee]);const ve=r.convert(ne.format,ne.colorSpace),Le=r.convert(ne.type),F=M(ne.internalFormat,ve,Le,ne.normalized,ne.colorSpace,P.isXRRenderTarget===!0),j=Ye(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,F,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,$.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),rt($.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),ie(n.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)$e($.__webglFramebuffer[ee][ne],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else $e($.__webglFramebuffer[ee],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);S(T)?w(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ee=0,ne=se.length;ee<ne;ee++){const ve=se[ee],Le=i.get(ve);let F=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Le.__webglTexture),ie(F,ve),$e($.__webglFramebuffer,P,ve,n.COLOR_ATTACHMENT0+ee,F,0),S(ve)&&w(F)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ce.__webglTexture),ie(ee,T),T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)$e($.__webglFramebuffer[ne],P,T,n.COLOR_ATTACHMENT0,ee,ne);else $e($.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,ee,0);S(T)?w(ee):T.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&dt(P)}function D(P){const T=P.textures;for(let $=0,ce=T.length;$<ce;$++){const se=T[$];if(S(se)&&se.mipmapsAutoUpdate===!0){const ge=E(P),_e=i.get(se).__webglTexture;t.bindTexture(ge,_e),w(ge),t.unbindTexture()}}}const Q=[];function De(P){if(P.samples>0){if(le(P)===!1){const T=P.textures,$=P.width,ce=P.height;let se=n.COLOR_BUFFER_BIT;const ge=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(P),ee=T.length>1;if(ee)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);const Le=i.get(T[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Le,0)}n.blitFramebuffer(0,0,$,ce,0,0,$,ce,se,n.NEAREST),l===!0&&(Q.length=0,Q.push(n.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Q.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);const Le=i.get(T[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ye(P){return Math.min(s.maxSamples,P.samples)}function le(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ft(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function ke(P,T){const $=P.colorSpace,ce=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==ha&&$!==di&&(st.getTransfer($)===pt?(ce!==An||se!==gn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",$)),T}function Oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=W,this.getTextureUnits=te,this.setTextureUnits=oe,this.setTexture2D=re,this.setTexture2DArray=de,this.setTexture3D=we,this.setTextureCube=I,this.rebindTextures=vt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=le,this.dispose=k}function ix(n,e){function t(i,s=di){let r;const a=st.getTransfer(s);if(i===gn)return n.UNSIGNED_BYTE;if(i===cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===df)return n.BYTE;if(i===pf)return n.SHORT;if(i===nr)return n.UNSIGNED_SHORT;if(i===lc)return n.INT;if(i===Cn)return n.UNSIGNED_INT;if(i===hn)return n.FLOAT;if(i===Jt)return n.HALF_FLOAT;if(i===vf)return n.ALPHA;if(i===_f)return n.RGB;if(i===An)return n.RGBA;if(i===ri)return n.DEPTH_COMPONENT;if(i===Qn)return n.DEPTH_STENCIL;if(i===hc)return n.RED;if(i===fc)return n.RED_INTEGER;if(i===Ui)return n.RG;if(i===dc)return n.RG_INTEGER;if(i===pc)return n.RGBA_INTEGER;if(i===ta||i===na||i===ia||i===sa)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===rl||i===al||i===ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===cl||i===ul||i===hl||i===fl||i===ca||i===dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ll||i===cl)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ul)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hl)return r.COMPRESSED_R11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ca)return r.COMPRESSED_RG11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pl||i===ml||i===gl||i===vl||i===_l||i===xl||i===yl||i===Ml||i===Sl||i===wl||i===bl||i===El||i===Tl||i===Al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ml)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===El)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Al)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Cl||i===Pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Rl)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ll||i===Dl||i===ua||i===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rx=`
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

}`;class ax{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Lf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new mt({vertexShader:sx,fragmentShader:rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ox extends Oi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",v=new ax,g={},x=t.getContextAttributes();let S=null,w=null;const E=[],M=[],p=new Be;let y=null,R=null;const b=new pn;b.viewport=new ht;const C=new pn;C.viewport=new ht;const L=[b,C],N=new pm;let U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let re=E[X];return re===void 0&&(re=new Qa,E[X]=re),re.getTargetRaySpace()},this.getControllerGrip=function(X){let re=E[X];return re===void 0&&(re=new Qa,E[X]=re),re.getGripSpace()},this.getHand=function(X){let re=E[X];return re===void 0&&(re=new Qa,E[X]=re),re.getHandSpace()};function V(X){const re=M.indexOf(X.inputSource);if(re===-1)return;const de=E[re];de!==void 0&&(de.update(X.inputSource,X.frame,c||a),de.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let X=0;X<E.length;X++){const re=M[X];re!==null&&(M[X]=null,E[X].disconnect(re))}U=null,k=null,v.reset();for(const X in g)delete g[X];if(e.setRenderTarget(S),f=null,d=null,u=null,s=null,w=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),R!==null){const X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,we=null,I=null;x.depth&&(I=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=x.stencil?Qn:ri,we=x.stencil?ps:Cn);const G={colorFormat:t.RGBA8,depthFormat:I,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(G),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Nt(d.textureWidth,d.textureHeight,{format:An,type:gn,depthTexture:new Fi(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const de={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Nt(f.framebufferWidth,f.framebufferHeight,{format:An,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(X){for(let re=0;re<X.removed.length;re++){const de=X.removed[re],we=M.indexOf(de);we>=0&&(M[we]=null,E[we].disconnect(de))}for(let re=0;re<X.added.length;re++){const de=X.added[re];let we=M.indexOf(de);if(we===-1){for(let G=0;G<E.length;G++)if(G>=M.length){M.push(de),we=G;break}else if(M[G]===null){M[G]=de,we=G;break}if(we===-1)break}const I=E[we];I&&I.connect(de)}}function H(X,re){re===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(re.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let re=X.near,de=X.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(de=v.depthFar)),N.near=C.near=b.near=re,N.far=C.far=b.far=de,(U!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,k=N.far),N.layers.mask=X.layers.mask|6,b.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;const we=X.parent,I=N.cameras;H(N,we);for(let G=0;G<I.length;G++)H(I[G],we);N.projectionMatrix.copy(b.projectionMatrix),N.projectionMatrixInverse.copy(b.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),W(X,N,we)};function W(X,re,de){de===null?X.matrix.copy(re.matrixWorld):(X.matrix.copy(de.matrixWorld),X.matrix.invert(),X.matrix.multiply(re.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Il*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(X){return g[X]};let te=null;function oe(X,re){if(h=re.getViewerPose(c||a),m=re,h!==null){const de=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let we=!1;de.length!==N.cameras.length&&(N.cameras.length=0,we=!0);for(let J=0;J<de.length;J++){const ie=de[J];let pe=null;if(f!==null)pe=f.getViewport(ie);else{const Ce=u.getViewSubImage(d,ie);pe=Ce.viewport,J===0&&(e.setRenderTargetTextures(w,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(w))}let fe=L[J];fe===void 0&&(fe=new pn,fe.layers.enable(J),fe.viewport=new ht,L[J]=fe),fe.matrix.fromArray(ie.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ie.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(pe.x,pe.y,pe.width,pe.height),J===0&&(N.matrix.copy(fe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),we===!0&&N.cameras.push(fe)}const I=s.enabledFeatures;if(I&&I.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const J=u.getDepthInformation(de[0]);J&&J.isValid&&J.texture&&v.init(J,s.renderState)}if(I&&I.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let J=0;J<de.length;J++){const ie=de[J].camera;if(ie){let pe=g[ie];pe||(pe=new Lf,g[ie]=pe);const fe=u.getCameraImage(ie);pe.sourceTexture=fe}}}}for(let de=0;de<E.length;de++){const we=M[de],I=E[de];we!==null&&I!==void 0&&I.update(we,re,c||a)}te&&te(X,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),m=null}const Pe=new If;Pe.setAnimationLoop(oe),this.setAnimationLoop=function(X){te=X},this.dispose=function(){}}}const lx=new nt,qf=new Xe;qf.set(-1,0,0,0,1,0,0,0,1);function cx(n,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function i(v,g){g.color.getRGB(v.fogColor.value,Df(n)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,x,S,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),u(v,g)):g.isMeshPhongMaterial?(r(v,g),h(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),d(v,g),g.isMeshPhysicalMaterial&&f(v,g,w)):g.isMeshMatcapMaterial?(r(v,g),m(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),_(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,x,S):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===Kt&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===Kt&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);const x=e.get(g),S=x.envMap,w=x.envMapRotation;S&&(v.envMap.value=S,v.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(qf),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,x,S){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*x,v.scale.value=S*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function u(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function d(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function f(v,g,x){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Kt&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function _(v,g){const x=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ux(n,e,t,i){let s={},r={};function a(x,S){const w=S.program;i.uniformBlockBinding(x,w,s[x.id])}function o(x,S){let w=s[x.id];w===void 0&&(m(x),w=l(x),s[x.id]=w,x.addEventListener("dispose",v));const E=S.program;i.updateUBOMapping(x,E);const M=e.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){const S=n.createBuffer(),w=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(x){const S=s[x.id],w=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,p=w.length;M<p;M++){const y=w[M];if(Array.isArray(y))for(let R=0,b=y.length;R<b;R++)h(y[R],M,R,E);else h(y,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,S,w,E){if(d(x,S,w,E)===!0){const M=x.__offset,p=x.value;if(Array.isArray(p)){let y=0;for(let R=0;R<p.length;R++){const b=p[R],C=_(b,!0);u(b,x.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,x.__data)}}function u(x,S,w){typeof x=="number"||typeof x=="boolean"?S[w]=x:x.isMatrix3?(S[w]=x.elements[0],S[w+1]=x.elements[1],S[w+2]=x.elements[2],S[w+3]=0,S[w+4]=x.elements[3],S[w+5]=x.elements[4],S[w+6]=x.elements[5],S[w+7]=0,S[w+8]=x.elements[6],S[w+9]=x.elements[7],S[w+10]=x.elements[8],S[w+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-w),w):x.toArray(S,w)}function d(x,S,w,E){const M=x.value,p=S+"_"+w;if(Array.isArray(M)){E[p]===void 0&&(E[p]=[]);const y=E[p];let R=!1;for(let b=0;b<M.length;b++)f(M[b],y,b)===!0&&(R=!0);return R}return f(M,E,p)}function f(x,S,w){if(S[w]===void 0)return typeof x=="number"||typeof x=="boolean"?S[w]=x:ArrayBuffer.isView(x)?S[w]=x.slice():S[w]=x.clone(),!0;{const E=S[w];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return S[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function m(x){const S=x.uniforms;let w=0;const E=16;for(let p=0,y=S.length;p<y;p++){const R=Array.isArray(S[p])?S[p]:[S[p]];for(let b=0,C=R.length;b<C;b++){const L=R[b],N=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(S[p])||Array.isArray(L.value);let k=w;for(let z=0,q=N.length;z<q;z++){const H=N[z],W=_(H,U),te=w%E,oe=te%W.boundary,Pe=te+oe;w+=oe,Pe!==0&&E-Pe<W.storage&&(w+=E-Pe),z===0&&(k=w),w+=W.storage}const V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((w-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}const M=w%E;return M>0&&(w+=E-M),x.__size=w,x.__cache={},this}function _(x,S){const w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):We("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function v(x){const S=x.target;S.removeEventListener("dispose",v),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(const x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let On=null;function fx(){return On===null&&(On=new xc(hx,16,16,Ui,Jt),On.name="DFG_LUT",On.minFilter=rn,On.magFilter=rn,On.wrapS=ti,On.wrapT=ti,On.generateMipmaps=!1,On.needsUpdate=!0),On}class dx{constructor(e={}){const{canvas:t=Ep(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=f,v=new Set([pc,dc,fc]),g=new Set([gn,Cn,nr,ps,cc,uc]),x=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,M=null;const p=[],y=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let C=!1,L=null,N=null,U=null,k=null;this._outputColorSpace=nn;let V=0,z=0,q=null,H=-1,W=null;const te=new ht,oe=new ht;let Pe=null;const X=new He(0);let re=0,de=t.width,we=t.height,I=1,G=null,ae=null;const J=new ht(0,0,de,we),ie=new ht(0,0,de,we);let pe=!1;const fe=new ga,Ce=new Mc;let Re=!1,qe=!1;const $e=new nt,rt=new O,at=new ht,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function yt(){return q===null?I:1}let D=i;function Q(A,B){return t.getContext(A,B)}let De,Ye,le,ft,ke,Oe,P,T,$,ce,se,ge,_e,ee,ne,ve,Le,F,j,ue,me,Me,be;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oc}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),D===null){const B="webgl2";if(D=Q(B,A),D===null)throw Q(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(A){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),lt("WebGLRenderer: "+A.message),A}function Ge(){De=new gv(D),De.init(),me=new ix(D,De),Ye=new rv(D,De,e,me),le=new tx(D,De),Ye.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),N=D.createFramebuffer(),U=D.createFramebuffer(),k=D.createFramebuffer(),ft=new xv(D),ke=new G_,Oe=new nx(D,De,le,ke,Ye,me,ft),P=new mv(b),T=new vm(D),Me=new iv(D,T),$=new vv(D,T,ft,Me),ce=new Mv(D,$,T,Me,ft),F=new yv(D,Ye,Oe),ne=new av(ke),se=new B_(b,P,De,Ye,Me,ne),ge=new cx(b,ke),_e=new V_,ee=new K_(De),Le=new nv(b,P,le,ce,m,l),ve=new ex(b,ce,Ye),be=new ux(D,ft,Ye,le),j=new sv(D,De,ft),ue=new _v(D,De,ft),ft.programs=se.programs,b.capabilities=Ye,b.extensions=De,b.properties=ke,b.renderLists=_e,b.shadowMap=ve,b.state=le,b.info=ft}_!==gn&&(R=new wv(_,t.width,t.height,o,s,r));const he=new ox(b,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=De.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=De.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(A){A===void 0||A===I||(I=A,this.setSize(de,we,!1))},this.getSize=function(A){return A.set(de,we)},this.setSize=function(A,B,Z=!0){if(he.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}de=A,we=B,t.width=Math.floor(A*I),t.height=Math.floor(B*I),Z===!0&&(t.style.width=A+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(de*I,we*I).floor()},this.setDrawingBufferSize=function(A,B,Z){de=A,we=B,I=Z,t.width=Math.floor(A*Z),t.height=Math.floor(B*Z),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(_===gn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(te)},this.getViewport=function(A){return A.copy(J)},this.setViewport=function(A,B,Z,Y){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,B,Z,Y),le.viewport(te.copy(J).multiplyScalar(yt()).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,B,Z,Y){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,B,Z,Y),le.scissor(oe.copy(ie).multiplyScalar(yt()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(A){le.setScissorTest(pe=A)},this.setOpaqueSort=function(A){G=A},this.setTransparentSort=function(A){ae=A},this.getClearColor=function(A){return A.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Z=!0){let Y=0;if(A){let K=!1;if(q!==null){const xe=q.texture.format;K=v.has(xe)}if(K){const xe=q.texture.type,Ne=g.has(xe),ye=Le.getClearColor(),Ae=Le.getClearAlpha(),ze=ye.r,Ve=ye.g,tt=ye.b;Ne?(x[0]=ze,x[1]=Ve,x[2]=tt,x[3]=Ae,D.clearBufferuiv(D.COLOR,0,x)):(S[0]=ze,S[1]=Ve,S[2]=tt,S[3]=Ae,D.clearBufferiv(D.COLOR,0,S))}else Y|=D.COLOR_BUFFER_BIT}B&&(Y|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),R!==null&&R.dispose(),Le.dispose(),_e.dispose(),ee.dispose(),Oe.dispose(),ke.dispose(),P.dispose(),ce.dispose(),$.dispose(),Me.dispose(),be.dispose(),se.dispose(),he.dispose(),he.removeEventListener("sessionstart",qc),he.removeEventListener("sessionend",Xc),Mi.stop()};function Ke(A){A.preventDefault(),lu("WebGLRenderer: Context Lost."),C=!0}function Fe(){lu("WebGLRenderer: Context Restored."),C=!1;const A=ft.autoReset,B=ve.enabled,Z=ve.autoUpdate,Y=ve.needsUpdate,K=ve.type;Ge(),ft.autoReset=A,ve.enabled=B,ve.autoUpdate=Z,ve.needsUpdate=Y,ve.type=K}function Ee(A){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ze(A){const B=A.target;B.removeEventListener("dispose",Ze),Ct(B)}function Ct(A){yn(A),ke.remove(A)}function yn(A){const B=ke.get(A).programs;B!==void 0&&(B.forEach(function(Z){se.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Z,Y,K,xe){B===null&&(B=dt);const Ne=K.isMesh&&K.matrixWorld.determinantAffine()<0,ye=Wd(A,B,Z,Y,K);le.setMaterial(Y,Ne);let Ae=Z.index,ze=1;if(Y.wireframe===!0){if(Ae=$.getWireframeAttribute(Z),Ae===void 0)return;ze=2}const Ve=Z.drawRange,tt=Z.attributes.position;let Ue=Ve.start*ze,Qe=(Ve.start+Ve.count)*ze;xe!==null&&(Ue=Math.max(Ue,xe.start*ze),Qe=Math.min(Qe,(xe.start+xe.count)*ze)),Ae!==null?(Ue=Math.max(Ue,0),Qe=Math.min(Qe,Ae.count)):tt!=null&&(Ue=Math.max(Ue,0),Qe=Math.min(Qe,tt.count));const Et=Qe-Ue;if(Et<0||Et===1/0)return;Me.setup(K,Y,ye,Z,Ae);let _t,gt=j;if(Ae!==null&&(_t=T.get(Ae),gt=ue,gt.setIndex(_t)),K.isMesh)Y.wireframe===!0?(le.setLineWidth(Y.wireframeLinewidth*yt()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(K.isLine){let Wt=Y.linewidth;Wt===void 0&&(Wt=1),le.setLineWidth(Wt*yt()),K.isLineSegments?gt.setMode(D.LINES):K.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else K.isPoints?gt.setMode(D.POINTS):K.isSprite&&gt.setMode(D.TRIANGLES);if(K.isBatchedMesh)if(De.get("WEBGL_multi_draw"))gt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Wt=K._multiDrawStarts,Ie=K._multiDrawCounts,Qt=K._multiDrawCount,ut=Ae?T.get(Ae).bytesPerElement:1,Si=ke.get(Y).currentProgram.getUniforms();for(let qt=0;qt<Qt;qt++)Si.setValue(D,"_gl_DrawID",qt),gt.render(Wt[qt]/ut,Ie[qt])}else if(K.isInstancedMesh)gt.renderInstances(Ue,Et,K.count);else if(Z.isInstancedBufferGeometry){const Wt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ie=Math.min(Z.instanceCount,Wt);gt.renderInstances(Ue,Et,Ie)}else gt.render(Ue,Et)};function Wc(A,B,Z,Y){L!==null&&A.isNodeMaterial&&L.setObject(Y,A),Re===!0&&ne.setState(A,Z,!1),A.transparent===!0&&A.side===en&&A.forceSinglePass===!1?(A.side=Kt,A.needsUpdate=!0,Es(A,B,Y),A.side=gi,A.needsUpdate=!0,Es(A,B,Y),A.side=en):Es(A,B,Y)}this.compile=function(A,B,Z=null){Z===null&&(Z=A),L!==null&&L.renderStart(A,B,Z),M=ee.get(Z),M.init(B),y.push(M),Z.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),A!==Z&&A.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),qe=this.localClippingEnabled,Re=ne.init(this.clippingPlanes,qe),Re===!0&&ne.setGlobalState(this.clippingPlanes,B),L!==null&&ve.render(M.state.shadowsArray,Z,B);const Y=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const xe=K.material;if(xe)if(Array.isArray(xe))for(let Ne=0;Ne<xe.length;Ne++){const ye=xe[Ne];Wc(ye,Z,B,K),Y.add(ye)}else Wc(xe,Z,B,K),Y.add(xe)}),M=y.pop(),L!==null&&L.renderEnd(),Y},this.compileAsync=function(A,B,Z=null){const Y=this.compile(A,B,Z);return new Promise(K=>{function xe(){if(Y.forEach(function(Ne){const Ae=ke.get(Ne).currentProgram;(Ae===void 0||Ae.isReady())&&Y.delete(Ne)}),Y.size===0){K(A);return}setTimeout(xe,10)}De.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let za=null;function Hd(A){za&&za(A)}function qc(){Mi.stop()}function Xc(){Mi.start()}const Mi=new If;Mi.setAnimationLoop(Hd),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(A){za=A,he.setAnimationLoop(A),A===null?Mi.stop():Mi.start()},he.addEventListener("sessionstart",qc),he.addEventListener("sessionend",Xc),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(A,B);const Z=he.enabled===!0&&he.isPresenting===!0,Y=R!==null&&(q===null||Z)&&R.begin(b,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(B),B=he.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,B,q),M=ee.get(A,y.length),M.init(B),M.state.textureUnits=Oe.getTextureUnits(),y.push(M),$e.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Ce.setFromArrayCamera(B):fe.setFromProjectionMatrix($e,Rn,B.reversedDepth),qe=this.localClippingEnabled,Re=ne.init(this.clippingPlanes,qe),E=_e.get(A,p.length),E.init(),p.push(E),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){const Ne=b.xr.getDepthSensingMesh();Ne!==null&&Ba(Ne,B,-1/0,b.sortObjects)}Ba(A,B,0,b.sortObjects),E.finish(),L!==null&&L.updateLights(M.state.lightsArray),b.sortObjects===!0&&E.sort(G,ae),vt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,vt&&Le.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),Re===!0&&ne.beginShadows();const K=M.state.shadowsArray;if(ve.render(K,A,B),Re===!0&&ne.endShadows(),(Y&&R.hasRenderPass())===!1){const Ne=E.opaque,ye=E.transmissive;if(M.setupLights(),B.isArrayCamera){const Ae=B.cameras;if(ye.length>0)for(let ze=0,Ve=Ae.length;ze<Ve;ze++){const tt=Ae[ze];Yc(Ne,ye,A,tt)}vt&&Le.render(A);for(let ze=0,Ve=Ae.length;ze<Ve;ze++){const tt=Ae[ze];$c(E,A,tt,tt.viewport)}}else ye.length>0&&Yc(Ne,ye,A,B),vt&&Le.render(A),$c(E,A,B)}q!==null&&z===0&&(Oe.updateMultisampleRenderTarget(q),Oe.updateRenderTargetMipmap(q)),Y&&R.end(b),A.isScene===!0&&A.onAfterRender(b,A,B),Me.resetDefaultState(),H=-1,W=null,y.pop(),y.length>0?(M=y[y.length-1],Oe.setTextureUnits(M.state.textureUnits),Re===!0&&ne.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,L!==null&&L.renderEnd()};function Ba(A,B,Z,Y){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){const Ne=B.isArrayCamera?Ce:fe;if(!A.frustumCulled||A.intersectsFrustum(Ne)){Y&&at.setFromMatrixPosition(A.matrixWorld).applyMatrix4($e);const ye=ce.update(A),Ae=A.material;Ae.visible&&E.push(A,ye,Ae,Z,at.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const Ne=B.isArrayCamera?Ce:fe;if(!A.frustumCulled||A.intersectsFrustum(Ne)){const ye=ce.update(A),Ae=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),at.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),at.copy(ye.boundingSphere.center)),at.applyMatrix4(A.matrixWorld).applyMatrix4($e)),Array.isArray(Ae)){const ze=ye.groups;for(let Ve=0,tt=ze.length;Ve<tt;Ve++){const Ue=ze[Ve],Qe=Ae[Ue.materialIndex];Qe&&Qe.visible&&E.push(A,ye,Qe,Z,at.z,Ue,B)}}else Ae.visible&&E.push(A,ye,Ae,Z,at.z,null,B)}}}const xe=A.children;for(let Ne=0,ye=xe.length;Ne<ye;Ne++)Ba(xe[Ne],B,Z,Y)}function $c(A,B,Z,Y){const{opaque:K,transmissive:xe,transparent:Ne}=A;M.setupLightsView(Z),Re===!0&&ne.setGlobalState(b.clippingPlanes,Z),Y&&le.viewport(te.copy(Y)),K.length>0&&_r(K,B,Z),xe.length>0&&_r(xe,B,Z),Ne.length>0&&_r(Ne,B,Z),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Yc(A,B,Z,Y){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){const Ue=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new Nt(1,1,{generateMipmaps:!0,type:Ue?Jt:gn,minFilter:ds,samples:Math.max(4,Ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const xe=M.state.transmissionRenderTarget[Y.id],Ne=Y.viewport||te;xe.setSize(Ne.z*b.transmissionResolutionScale,Ne.w*b.transmissionResolutionScale);const ye=b.getRenderTarget(),Ae=b.getActiveCubeFace(),ze=b.getActiveMipmapLevel();b.setRenderTarget(xe),b.getClearColor(X),re=b.getClearAlpha(),re<1&&b.setClearColor(16777215,.5),b.clear(),vt&&Le.render(Z);const Ve=b.toneMapping;b.toneMapping=ii;const tt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),Re===!0&&ne.setGlobalState(b.clippingPlanes,Y),_r(A,Z,Y),Oe.updateMultisampleRenderTarget(xe),Oe.updateRenderTargetMipmap(xe),De.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Qe=0,Et=B.length;Qe<Et;Qe++){const _t=B[Qe],{object:gt,geometry:Wt,material:Ie,group:Qt}=_t;if(Ie.side===en&&gt.layers.test(Y.layers)){const ut=Ie.side;Ie.side=Kt,Ie.needsUpdate=!0,Kc(gt,Z,Y,Wt,Ie,Qt),Ie.side=ut,Ie.needsUpdate=!0,Ue=!0}}Ue===!0&&(Oe.updateMultisampleRenderTarget(xe),Oe.updateRenderTargetMipmap(xe))}b.setRenderTarget(ye,Ae,ze),b.setClearColor(X,re),tt!==void 0&&(Y.viewport=tt),b.toneMapping=Ve}function _r(A,B,Z){const Y=B.isScene===!0?B.overrideMaterial:null;for(let K=0,xe=A.length;K<xe;K++){const Ne=A[K],{object:ye,geometry:Ae,group:ze}=Ne;let Ve=Ne.material;Ve.allowOverride===!0&&Y!==null&&(Ve=Y),ye.layers.test(Z.layers)&&Kc(ye,B,Z,Ae,Ve,ze)}}function Kc(A,B,Z,Y,K,xe){L!==null&&K.isNodeMaterial&&L.setObject(A,K),A.onBeforeRender(b,B,Z,Y,K,xe),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(b,B,Z,Y,A,xe),K.transparent===!0&&K.side===en&&K.forceSinglePass===!1?(K.side=Kt,K.needsUpdate=!0,b.renderBufferDirect(Z,B,Y,K,A,xe),K.side=gi,K.needsUpdate=!0,b.renderBufferDirect(Z,B,Y,K,A,xe),K.side=en):b.renderBufferDirect(Z,B,Y,K,A,xe),A.onAfterRender(b,B,Z,Y,K,xe)}function Zc(A){let B=0;for(const Z of A)Z.texture!==null&&B++;return B}function Es(A,B,Z){B.isScene!==!0&&(B=dt);const Y=ke.get(A),K=M.state.lights,xe=M.state.shadowsArray,Ne=K.state.version,ye=se.getParameters(A,K.state,xe,B,Z,M.state.lightProbeGridArray),Ae=se.getProgramCacheKey(ye);let ze=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;const Ve=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=P.get(A.envMap||Y.environment,Ve),Y.envMapRotation=Y.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,ze===void 0&&(A.addEventListener("dispose",Ze),ze=new Map,Y.programs=ze,Y.programVariants=new Map);let tt=ze.get(Ae);if(tt!==void 0){if(Y.currentProgram===tt&&Y.lightsStateVersion===Ne)return Qc(A,ye),tt}else ye.uniforms=se.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Z,ye),A.onBeforeCompile(ye,b),tt=se.acquireProgram(ye,Ae),ze.set(Ae,tt),Y.uniforms=ye.uniforms;const Ue=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=ne.uniform),Qc(A,ye),Y.needsLights=Xd(A),Y.lightsStateVersion=Ne,Y.needsLights&&(Ue.ambientLightColor.value=K.state.ambient,Ue.sunLights.value=K.state.sun,Ue.sunLightShadows.value=K.state.sunShadow,Ue.directionalLights.value=K.state.directional,Ue.directionalLightShadows.value=K.state.directionalShadow,Ue.spotLights.value=K.state.spot,Ue.spotLightShadows.value=K.state.spotShadow,Ue.rectAreaLights.value=K.state.rectArea,Ue.ltc_1.value=K.state.rectAreaLTC1,Ue.ltc_2.value=K.state.rectAreaLTC2,Ue.pointLights.value=K.state.point,Ue.pointLightShadows.value=K.state.pointShadow,Ue.hemisphereLights.value=K.state.hemi,Ue.sunShadowMatrix.value=K.state.sunShadowMatrix,Ue.sunShadowCascade.value=K.state.sunShadowCascade,Ue.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ue.spotLightMatrix.value=K.state.spotLightMatrix,Ue.spotLightMap.value=K.state.spotLightMap,Ue.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=Zc(M.state.lightProbeGridArray),Y.currentProgram=tt,Y.uniformsList=null,tt}function Vd(A,B,Z,Y,K){const xe=ke.get(A),Ne=xe.currentProgram.id+","+Y+","+K;let ye=xe.programVariants.get(Ne);return ye===void 0?(ye=Es(A,B,Z),xe.programVariants.set(Ne,ye)):(xe.currentProgram=ye,xe.uniformsList=null,xe.outputColorSpace=Y,xe.toneMapping=K),ye}function Jc(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=ra.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Qc(A,B){const Z=ke.get(A);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Wd(A,B,Z,Y,K){B.isScene!==!0&&(B=dt),Oe.resetTextureUnits();const xe=B.fog,Ne=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,ye=q===null?b.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:st.workingColorSpace,Ae=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,ze=P.get(Y.envMap||Ne,Ae),Ve=Y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,tt=!!Z.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ue=!!Z.morphAttributes.position,Qe=!!Z.morphAttributes.normal,Et=!!Z.morphAttributes.color;let _t=ii;Y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(_t=b.toneMapping);const gt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Wt=gt!==void 0?gt.length:0,Ie=ke.get(Y),Qt=M.state.lights;if(Re===!0&&(qe===!0||A!==W)){const Mt=A===W&&Y.id===H;ne.setState(Y,A,Mt)}let ut=!1,Si=!1;Y.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Qt.state.version||K.isBatchedMesh&&Ie.batching===!1||!K.isBatchedMesh&&Ie.batching===!0||K.isBatchedMesh&&Ie.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ie.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ie.instancing===!1||!K.isInstancedMesh&&Ie.instancing===!0||K.isSkinnedMesh&&Ie.skinning===!1||!K.isSkinnedMesh&&Ie.skinning===!0||K.isInstancedMesh&&Ie.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ie.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ie.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ie.instancingMorph===!1&&K.morphTexture!==null||Ie.envMap!==ze||Y.fog===!0&&Ie.fog!==xe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ne.numPlanes||Ie.numIntersection!==ne.numIntersection)||Ie.vertexAlphas!==Ve||Ie.vertexTangents!==tt||Ie.morphTargets!==Ue||Ie.morphNormals!==Qe||Ie.morphColors!==Et||Ie.morphTargetsCount!==Wt||Ie.numLightProbeGrids!==Zc(M.state.lightProbeGridArray)?ut=!0:(Ie.outputColorSpace!==ye||Ie.toneMapping!==_t)&&(Si=!0):(ut=!0,Ie.__version=Y.version);let qt=Ie.currentProgram;(ut===!0||Si===!0)&&(qt=Si===!0?Vd(Y,B,K,ye,_t):Es(Y,B,K),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,qt,Ie));let xr=!1,li=!1,wi=!1;const ot=qt.getUniforms(),Ft=Ie.uniforms;if(le.useProgram(qt.program)&&(xr=!0,li=!0,wi=!0),Y.id!==H&&(H=Y.id,li=!0),xr||W!==A){le.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ot.setValue(D,"projectionMatrix",A.projectionMatrix),ot.setValue(D,"viewMatrix",A.matrixWorldInverse);const Dt=ot.map.cameraPosition;Dt!==void 0&&Dt.setValue(D,rt.setFromMatrixPosition(A.matrixWorld)),Ye.logarithmicDepthBuffer&&ot.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ot.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,li=!0,wi=!0)}if(Ie.needsLights&&(Qt.state.sunShadowMap.length>0&&ot.setValue(D,"sunShadowMap",Qt.state.sunShadowMap,Oe),Qt.state.directionalShadowMap.length>0&&ot.setValue(D,"directionalShadowMap",Qt.state.directionalShadowMap,Oe),Qt.state.spotShadowMap.length>0&&ot.setValue(D,"spotShadowMap",Qt.state.spotShadowMap,Oe),Qt.state.pointShadowMap.length>0&&ot.setValue(D,"pointShadowMap",Qt.state.pointShadowMap,Oe)),K.isSkinnedMesh){ot.setOptional(D,K,"bindMatrix"),ot.setOptional(D,K,"bindMatrixInverse");const Mt=K.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),ot.setValue(D,"boneTexture",Mt.boneTexture,Oe))}K.isBatchedMesh&&(ot.setOptional(D,K,"batchingTexture"),ot.setValue(D,"batchingTexture",K._matricesTexture,Oe),ot.setOptional(D,K,"batchingIdTexture"),ot.setValue(D,"batchingIdTexture",K._indirectTexture,Oe),ot.setOptional(D,K,"batchingColorTexture"),K._colorsTexture!==null&&ot.setValue(D,"batchingColorTexture",K._colorsTexture,Oe));const Mn=Z.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&F.update(K,Z,qt),(li||Ie.receiveShadow!==K.receiveShadow)&&(Ie.receiveShadow=K.receiveShadow,ot.setValue(D,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(Ft.envMapIntensity.value=B.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=fx()),li){if(ot.setValue(D,"toneMappingExposure",b.toneMappingExposure),Ie.needsLights&&qd(Ft,wi),xe&&Y.fog===!0&&ge.refreshFogUniforms(Ft,xe),ge.refreshMaterialUniforms(Ft,Y,I,we,M.state.transmissionRenderTarget[A.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const Mt=w;let Dt=0;for(const In of M.state.lightProbeGridArray)In.texture!==null&&(Mt.textures[Dt]=In.texture,Mt.min[Dt]=In.boundingBox.min,Mt.max[Dt]=In.boundingBox.max,Mt.resolution[Dt]=In.resolution,Mt.intensity[Dt]=In.intensity,Dt++);for(const In in Mt)Mt[In].length=Dt;Ft.probesSH.value=Mt.textures,Ft.probesMin.value=Mt.min,Ft.probesMax.value=Mt.max,Ft.probesResolution.value=Mt.resolution,Ft.probesIntensity.value=Mt.intensity}ra.upload(D,Jc(Ie),Ft,Oe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ra.upload(D,Jc(Ie),Ft,Oe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ot.setValue(D,"center",K.center),ot.setValue(D,"modelViewMatrix",K.modelViewMatrix),ot.setValue(D,"normalMatrix",K.normalMatrix),ot.setValue(D,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){const Mt=Y.uniformsGroups;for(let Dt=0,In=Mt.length;Dt<In;Dt++){const eu=Mt[Dt];be.update(eu,qt),be.bind(eu,qt)}}return qt}function qd(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Xd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,B,Z){const Y=ke.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ke.get(A.texture).__webglTexture=B,ke.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Z,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const Z=ke.get(A);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Z=0){q=A,V=B,z=Z;let Y=null,K=!1,xe=!1;if(A){const ye=ke.get(A);if(ye.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(D.FRAMEBUFFER,ye.__webglFramebuffer),te.copy(A.viewport),oe.copy(A.scissor),Pe=A.scissorTest,le.viewport(te),le.scissor(oe),le.setScissorTest(Pe),H=-1;return}else if(ye.__webglFramebuffer===void 0)Oe.setupRenderTarget(A);else if(ye.__hasExternalTextures)Oe.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ve=A.depthTexture;if(ye.__boundDepthTexture!==Ve){if(Ve!==null&&ke.has(Ve)&&(A.width!==Ve.image.width||A.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(A)}}const Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(xe=!0);const ze=ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?Y=ze[B][Z]:Y=ze[B],K=!0):A.samples>0&&Oe.useMultisampledRTT(A)===!1?Y=ke.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?Y=ze[Z]:Y=ze,te.copy(A.viewport),oe.copy(A.scissor),Pe=A.scissorTest}else te.copy(J).multiplyScalar(I).round(),oe.copy(ie).multiplyScalar(I).round(),Pe=pe;if(Z!==0&&(Y=N),le.bindFramebuffer(D.FRAMEBUFFER,Y)&&le.drawBuffers(A,Y),le.viewport(te),le.scissor(oe),le.setScissorTest(Pe),K){const ye=ke.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,Z)}else if(xe){const ye=B;for(let Ae=0;Ae<A.textures.length;Ae++){const ze=ke.get(A.textures[Ae]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ae,ze.__webglTexture,Z,ye)}}else if(A!==null&&Z!==0){const ye=ke.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ye.__webglTexture,Z)}H=-1};function jc(A){const B=ke.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Ye.textureFormatReadable(A.format),B.__typeReadable=Ye.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Z,Y,K,xe,Ne,ye=0){if(!(A&&A.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ae=Ae[Ne]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){const ze=le.getBoundFramebuffer(D.READ_FRAMEBUFFER);le.bindFramebuffer(D.READ_FRAMEBUFFER,Ae);try{const Ve=A.textures[ye],tt=Ve.format,Ue=Ve.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ye);const Qe=jc(Ve);if(Qe.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Y&&Z>=0&&Z<=A.height-K&&D.readPixels(B,Z,Y,K,me.convert(tt),me.convert(Ue),xe)}finally{le.bindFramebuffer(D.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,B,Z,Y,K,xe,Ne,ye=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ae=Ae[Ne]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(B>=0&&B<=A.width-Y&&Z>=0&&Z<=A.height-K){const ze=le.getBoundFramebuffer(D.READ_FRAMEBUFFER);le.bindFramebuffer(D.READ_FRAMEBUFFER,Ae);const Ve=A.textures[ye],tt=Ve.format,Ue=Ve.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ye);const Qe=jc(Ve);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Et=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Et),D.bufferData(D.PIXEL_PACK_BUFFER,xe.byteLength,D.STREAM_READ),D.readPixels(B,Z,Y,K,me.convert(tt),me.convert(Ue),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(D.READ_FRAMEBUFFER,ze);const _t=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Tp(D,_t,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Et),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Et),D.deleteSync(_t),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Z=0){const Y=Math.pow(2,-Z),K=Math.floor(A.image.width*Y),xe=Math.floor(A.image.height*Y),Ne=B!==null?B.x:0,ye=B!==null?B.y:0;Oe.setTexture2D(A,0),le.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Ne,ye,K,xe),le.unbindTexture()},this.copyTextureToTexture=function(A,B,Z=null,Y=null,K=0,xe=0){let Ne,ye,Ae,ze,Ve,tt,Ue,Qe,Et;const _t=A.isCompressedTexture?A.mipmaps[xe]:A.image;if(Z!==null)Ne=Z.max.x-Z.min.x,ye=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,Ve=Z.min.y,tt=Z.isBox3?Z.min.z:0;else{const ot=Math.pow(2,-K);Ne=Math.floor(A.width*ot),ye=Math.floor(A.height*ot),A.isDataArrayTexture?Ae=_t.depth:A.isData3DTexture?Ae=Math.floor(_t.depth*ot):Ae=1,ze=0,Ve=0,tt=0}Y!==null?(Ue=Y.x,Qe=Y.y,Et=Y.z):(Ue=0,Qe=0,Et=0);const gt=me.convert(B.format),Wt=me.convert(B.type);let Ie;B.isData3DTexture?(Oe.setTexture3D(B,0),Ie=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Oe.setTexture2DArray(B,0),Ie=D.TEXTURE_2D_ARRAY):(Oe.setTexture2D(B,0),Ie=D.TEXTURE_2D),le.activeTexture(D.TEXTURE0),le.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),le.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),le.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const Qt=le.getParameter(D.UNPACK_ROW_LENGTH),ut=le.getParameter(D.UNPACK_IMAGE_HEIGHT),Si=le.getParameter(D.UNPACK_SKIP_PIXELS),qt=le.getParameter(D.UNPACK_SKIP_ROWS),xr=le.getParameter(D.UNPACK_SKIP_IMAGES);le.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),le.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),le.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),le.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),le.pixelStorei(D.UNPACK_SKIP_IMAGES,tt);const li=A.isDataArrayTexture||A.isData3DTexture,wi=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const ot=ke.get(A),Ft=ke.get(B),Mn=ke.get(ot.__renderTarget),Mt=ke.get(Ft.__renderTarget);le.bindFramebuffer(D.READ_FRAMEBUFFER,Mn.__webglFramebuffer),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Dt=0;Dt<Ae;Dt++)li&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.get(A).__webglTexture,K,tt+Dt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.get(B).__webglTexture,xe,Et+Dt)),D.blitFramebuffer(ze,Ve,ze+Ne,Ve+ye,Ue,Qe,Ue+Ne,Qe+ye,D.DEPTH_BUFFER_BIT,D.NEAREST);le.bindFramebuffer(D.READ_FRAMEBUFFER,null),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||ke.has(A)){const ot=ke.get(A),Ft=ke.get(B);le.bindFramebuffer(D.READ_FRAMEBUFFER,U),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let Mn=0;Mn<Ae;Mn++)li?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.__webglTexture,K,tt+Mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ot.__webglTexture,K),wi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ft.__webglTexture,xe,Et+Mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ft.__webglTexture,xe),K!==0?D.blitFramebuffer(ze,Ve,ze+Ne,Ve+ye,Ue,Qe,Ue+Ne,Qe+ye,D.COLOR_BUFFER_BIT,D.NEAREST):wi?D.copyTexSubImage3D(Ie,xe,Ue,Qe,Et+Mn,ze,Ve,Ne,ye):D.copyTexSubImage2D(Ie,xe,Ue,Qe,ze,Ve,Ne,ye);le.bindFramebuffer(D.READ_FRAMEBUFFER,null),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else wi?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ie,xe,Ue,Qe,Et,Ne,ye,Ae,gt,Wt,_t.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,xe,Ue,Qe,Et,_t.width,_t.height,Ae,gt,_t.data):D.texSubImage3D(Ie,xe,Ue,Qe,Et,Ne,ye,Ae,gt,Wt,_t):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,xe,Ue,Qe,Ne,ye,gt,Wt,_t.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,xe,Ue,Qe,_t.width,_t.height,gt,_t.data):D.texSubImage2D(D.TEXTURE_2D,xe,Ue,Qe,Ne,ye,gt,Wt,_t);le.pixelStorei(D.UNPACK_ROW_LENGTH,Qt),le.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ut),le.pixelStorei(D.UNPACK_SKIP_PIXELS,Si),le.pixelStorei(D.UNPACK_SKIP_ROWS,qt),le.pixelStorei(D.UNPACK_SKIP_IMAGES,xr),xe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&D.generateMipmap(Ie),le.unbindTexture()},this.initRenderTarget=function(A){ke.get(A).__webglFramebuffer===void 0&&Oe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Oe.setTextureCube(A,0):A.isData3DTexture?Oe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Oe.setTexture2DArray(A,0):Oe.setTexture2D(A,0),le.unbindTexture()},this.resetState=function(){V=0,z=0,q=null,le.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}function px({update:n,notify:e,unwatched:t}){return{link:i,unlink:s,propagate:r,checkDirty:a,shallowPropagate:o};function i(c,h,u){const d=h.depsTail;if(d!==void 0&&d.dep===c)return;const f=d!==void 0?d.nextDep:h.deps;if(f!==void 0&&f.dep===c){f.version=u,h.depsTail=f;return}const m=c.subsTail;if(m!==void 0&&m.version===u&&m.sub===h)return;const _=h.depsTail=c.subsTail={version:u,dep:c,sub:h,prevDep:d,nextDep:f,prevSub:m,nextSub:void 0};f!==void 0&&(f.prevDep=_),d!==void 0?d.nextDep=_:h.deps=_,m!==void 0?m.nextSub=_:c.subs=_}function s(c,h=c.sub){const{dep:u,prevDep:d,nextDep:f,nextSub:m,prevSub:_}=c;return f!==void 0?f.prevDep=d:h.depsTail=d,d!==void 0?d.nextDep=f:h.deps=f,m!==void 0?m.prevSub=_:u.subsTail=_,_!==void 0?_.nextSub=m:(u.subs=m)===void 0&&t(u),f}function r(c,h){let u=c.nextSub,d;e:do{const f=c.sub;let m=f.flags;if(m&60?m&12?m&4?!(m&48)&&l(c,f)?(f.flags=m|40,m&=1):m=0:f.flags=m&-9|32:m=0:(f.flags=m|32,h&&(f.flags|=8)),m&2&&e(f),m&1){const _=f.subs;if(_!==void 0){const v=(c=_).nextSub;v!==void 0&&(d={value:u,prev:d},u=v);continue}}if((c=u)!==void 0){u=c.nextSub;continue}for(;d!==void 0;)if(c=d.value,d=d.prev,c!==void 0){u=c.nextSub;continue e}break}while(!0)}function a(c,h){let u,d=0,f=!1;e:do{const m=c.dep,_=m.flags;if(h.flags&16)f=!0;else if((_&17)===17){const v=m.subs;n(m)&&(v.nextSub!==void 0&&o(v),f=!0)}else if((_&33)===33){u={value:c,prev:u},c=m.deps,h=m,++d;continue}if(!f){const v=c.nextDep;if(v!==void 0){c=v;continue}}for(;d--;){if(c=u.value,u=u.prev,f){const g=h.subs;if(n(h)){g.nextSub!==void 0&&o(g),h=c.sub;continue}f=!1}else h.flags&=-33;h=c.sub;const v=c.nextDep;if(v!==void 0){c=v;continue e}}return f&&!!h.flags}while(!0)}function o(c){do{const h=c.sub,u=h.flags;(u&48)===32&&(h.flags=u|16,(u&6)===2&&e(h))}while((c=c.nextSub)!==void 0)}function l(c,h){let u=h.depsTail;for(;u!==void 0;){if(u===c)return!0;u=u.prevDep}return!1}}const xa=64;let Oa=0,sr=0,Pc=0,Ci=0,Zs=0,_n;const jn=[],{link:Lc,unlink:dr,propagate:mx,checkDirty:Xf,shallowPropagate:$f}=px({update(n){return"getter"in n?Jf(n):"currentValue"in n?Qf(n):(n.flags=1,!0)},notify(n){let e=Zs,t=e;do if(jn[e++]=n,n.flags&=-3,n=n.subs?.sub,n===void 0||!(n.flags&2))break;while(!0);for(Zs=e;t<--e;){const i=jn[t];jn[t++]=jn[e],jn[e]=i}},unwatched(n){"getter"in n?n.depsTail!==void 0&&(n.flags=17,id(n)):"currentValue"in n||("fn"in n?td.call(n):nd.call(n))}});function Yf(){return _n}function vn(n){const e=_n;return _n=n,e}function gx(){++Pc}function vx(){--Pc||jf()}function Kf(n){return yx.bind({currentValue:n,pendingValue:n,subs:void 0,subsTail:void 0,flags:1})}function Zf(n){return xx.bind({value:void 0,subs:void 0,subsTail:void 0,deps:void 0,depsTail:void 0,flags:0,getter:n})}function gs(n){const e={fn:n,cleanup:void 0,subs:void 0,subsTail:void 0,deps:void 0,depsTail:void 0,flags:6},t=vn(e);t!==void 0&&(Lc(e,t,0),t.flags|=xa);try{++sr,e.cleanup=e.fn()}finally{--sr,_n=t,e.flags&=-5}return td.bind(e)}function Jf(n){if(n.flags&xa){let t=n.depsTail;for(;t!==void 0;){const i=t.prevDep,s=t.dep;!("getter"in s)&&!("currentValue"in s)&&dr(t,n),t=i}}n.depsTail=void 0,n.flags=5;const e=vn(n);try{++Oa;const t=n.value;return t!==(n.value=n.getter(t))}finally{_n=e,n.flags&=-5,sd(n)}}function Qf(n){return n.flags=1,n.currentValue!==(n.currentValue=n.pendingValue)}function _x(n){const e=n.flags;if(e&16||e&32&&Xf(n.deps,n)){if(e&xa){let i=n.depsTail;for(;i!==void 0;){const s=i.prevDep,r=i.dep;!("getter"in r)&&!("currentValue"in r)&&dr(i,n),i=s}}if(n.cleanup&&(ed(n),!n.flags))return;n.depsTail=void 0,n.flags=6;const t=vn(n);try{++Oa,++sr,n.cleanup=n.fn()}finally{--sr,_n=t,n.flags&=-5,sd(n)}}else n.deps!==void 0&&(n.flags=2|e&xa)}function jf(){try{for(;Ci<Zs;){const n=jn[Ci];jn[Ci++]=void 0,_x(n)}}finally{for(;Ci<Zs;){const n=jn[Ci];jn[Ci++]=void 0,n.flags|=10}Ci=0,Zs=0}}function xx(){const n=this.flags;if(n&16||n&32&&(Xf(this.deps,this)||(this.flags=n&-33,!1))){if(Jf(this)){const t=this.subs;t!==void 0&&$f(t)}}else if(!n){this.flags=5;const t=vn(this);try{this.value=this.getter()}finally{_n=t,this.flags&=-5}}const e=_n;return e!==void 0&&Lc(this,e,Oa),this.value}function yx(...n){if(n.length){if(this.pendingValue!==(this.pendingValue=n[0])){this.flags=17;const e=this.subs;e!==void 0&&(mx(e,!!sr),Pc||jf())}}else{if(this.flags&16&&Qf(this)){const t=this.subs;t!==void 0&&$f(t)}const e=_n;return e!==void 0&&Lc(this,e,Oa),this.currentValue}}function ed(n){const e=n.cleanup;n.cleanup=void 0;const t=_n;_n=void 0;try{e()}finally{_n=t}}function td(){nd.call(this),this.cleanup&&ed(this)}function nd(){this.flags=0,id(this);const n=this.subs;n!==void 0&&dr(n)}function id(n){let e=n.depsTail;for(;e!==void 0;){const t=e.prevDep;dr(e,n),e=t}}function sd(n){const e=n.depsTail;let t=e!==void 0?e.nextDep:n.deps;for(;t!==void 0;)t=dr(t,n)}var rd=Symbol.for("immer-nothing"),oh=Symbol.for("immer-draftable"),Ht=Symbol.for("immer-state");function fn(n,...e){throw new Error(`[Immer] minified error nr: ${n}. Full error at: https://bit.ly/3cXEKWf`)}var wt=Object,_i=wt.getPrototypeOf,ya="constructor",ei="prototype",aa="configurable",Js="enumerable",Ws="writable",vs="value",qn=n=>!!n&&!!n[Ht];function Pn(n){return!n||typeof n!="object"&&typeof n!="function"?!1:pr(n)||ad(n)||!!n[oh]||!!n[ya]?.[oh]||mr(n)||gr(n)}var Mx=wt[ei][ya].toString(),lh=new WeakMap;function ad(n){if(!n||!Nc(n))return!1;const e=_i(n);if(e===null||e===wt[ei])return!0;const t=wt.hasOwnProperty.call(e,ya)&&e[ya];if(t===Object)return!0;if(!rs(t))return!1;let i=lh.get(t);return i===void 0&&(i=Function.toString.call(t),lh.set(t,i)),i===Mx}function Dc(n,e,t=!0){const i=ki(n);if(i===0){const s=t?Reflect.ownKeys(n):wt.keys(n);for(let r=0;r<s.length;r++){const a=s[r];e(a,n[a],n)}}else if(i===1)for(let s=0;s<n.length;s++)e(s,n[s],n);else n.forEach((s,r)=>e(r,s,n))}function ki(n){const e=n[Ht];return e?e.type_:pr(n)?1:mr(n)?2:gr(n)?3:0}var ch=(n,e,t=ki(n))=>t===2?n.has(e):wt[ei].hasOwnProperty.call(n,e),ka=(n,e,t=ki(n))=>t===2?n.get(e):n[e],Ma=(n,e,t,i=ki(n))=>{i===2?n.set(e,t):i===3?n.add(t):n[e]=t};function Sx(n,e){return n===e?n!==0||1/n===1/e:n!==n&&e!==e}var pr=Array.isArray,mr=n=>n instanceof Map,gr=n=>n instanceof Set,Nc=n=>typeof n=="object",rs=n=>typeof n=="function",yo=n=>typeof n=="boolean";function Ic(n){const e=+n;return e>>>0===e&&""+e==""+n}var mn=n=>n.copy_||n.base_,Qs=n=>n.modified_?n.copy_:n.base_,wx=Array[ei][Symbol.iterator],od=n=>typeof n=="string"&&n.charCodeAt(0)-48<10&&Ic(n);function oa(n,e,t){if(mr(n))return new Map(n);if(gr(n))return new Set(n);if(pr(n))return wt.isFrozen(n)&&wt.getPrototypeOf(n)===Array[ei]&&n[Symbol.iterator]===wx&&(e!==!0||!n.includes(void 0))?[...n]:Array[ei].slice.call(n);const i=ad(n);if(e===!0||e==="class_only"&&!i){const s=_i(n),r=s===wt[ei]||s===null,a=Reflect.ownKeys(n),o=s===wt[ei]?{}:wt.create(s);for(let l=0;l<a.length;l++){const c=a[l];if(c===Ht)continue;const h=wt.getOwnPropertyDescriptor(n,c);h.get||h.set?wt.defineProperty(o,c,{[aa]:!0,[Ws]:!0,[Js]:h[Js],[vs]:n[c]}):r&&h[Js]&&(h[aa]||h[Ws]===!1)&&c!=="__proto__"?o[c]=h[vs]:(h[Ws]===!1&&(h[Ws]=!0,h[aa]=!0),wt.defineProperty(o,c,h))}return o}else{const s=_i(n);if(s!==null&&i)return t&&!wt[ei].hasOwnProperty.call(n,"__proto__")?wt.assign({},n):{...n};const r=wt.create(s);return wt.assign(r,n)}}function Li(n,e=!1){if(!uh(n)||!e)return n;const t=[n];function i(s){uh(s)&&t.push(s)}for(;t.length;){const s=t.pop(),r=ki(s);if(r<2){const a=r===0?wt.keys(s):void 0,o=a?a.length:s.length;for(let l=0;l<o;l++)i(s[a?a[l]:l])}else s.forEach(i)}return n}function uh(n){return _s(n)||qn(n)||!Pn(n)?!1:(ki(n)>1&&(wt.defineProperties(n,{set:ji,add:ji,clear:ji,delete:ji}),mr(n)&&wt.defineProperties(n,{getOrInsert:ji,getOrInsertComputed:ji})),wt.freeze(n),!0)}function bx(){fn(2)}var ji={[vs]:bx};function _s(n){return n===null||!Nc(n)?!0:wt.isFrozen(n)}var zl="MapSet",Sa="Patches",Ex="ArrayMethods",ld={};function rr(n){const e=ld[n];return e||fn(0,n),e}function Bl(n){return ld[n]}var ar,cd=()=>ar,Tx=(n,e)=>({drafts_:[],parent_:n,immer_:e,unfinalizedDrafts_:0,handledSet_:void 0,processedForPatches_:void 0,mapSetPlugin_:Bl(zl),arrayMethodsPlugin_:Bl(Ex)});function hh(n,e){e&&(n.patchPlugin_=rr(Sa),n.patches_=[],n.inversePatches_=[],n.patchListener_=e)}function Gl(n){Hl(n),n.drafts_.forEach(Ax),n.drafts_=null}function Hl(n){n===ar&&(ar=n.parent_)}var fh=n=>ar=Tx(ar,n);function Ax(n){n.type_===0||n.type_===1?n.revoke_():n.revoked_=!0}function dh(n,e){e.unfinalizedDrafts_=e.drafts_.length;const t=e.drafts_[0].draft_;if(n!==void 0&&n!==t){t[Ht].modified_&&(Gl(e),fn(4)),Pn(n)&&(n=ph(e,n));const{patchPlugin_:s}=e;s&&s.generateReplacementPatches_(t[Ht].base_,n,e)}else n=ph(e,t);return ud(e)&&(Rx(e),Li(n,!0)),Gl(e),e.patches_&&e.patchListener_(e.patches_,e.inversePatches_),n!==rd?n:void 0}function ph(n,e){if(_s(e))return e;const t=e[Ht];return t?js(t,n)?t.modified_?(t.finalized_||(Lx(n,t.callbacks_),pd(t,n)),t.copy_):t.base_:e:Vl(e,n)}var ud=n=>!n.parent_&&n.immer_.autoFreeze_;function Rx(n){const e=n.drafts_;for(let t=e.length-1;t>=0;t--){const i=e[t],{copy_:s}=i;if(!i.modified_||!s||_s(s))continue;if(!_s(i.base_)||i.type_===3){Li(s,!0);continue}const{assigned_:r}=i;if(i.type_===1&&i.allIndicesReassigned_){if(Cx(r)){Li(s,!0);continue}}else r&&r.forEach((a,o)=>{a&&hd(i,s,o)&&Li(ka(s,o,i.type_),!0)});Li(s)}}function Cx(n){for(const[e,t]of n)if(t&&e!=="length")return!0;return!1}function hd(n,e,t){switch(n.type_){case 2:return!0;case 1:return Ic(t);default:return typeof t=="string"&&Object.prototype.propertyIsEnumerable.call(e,t)}}function fd(n){n.finalized_=!0,n.scope_.unfinalizedDrafts_--}function Mo(n,e){!n.finalized_&&!(n.modified_&&e.patches_)&&fd(n)}var js=(n,e)=>n.scope_===e,Px=[];function dd(n,e,t,i){const s=mn(n),r=n.type_;if(i!==void 0&&ka(s,i,r)===e){Ma(s,i,t,r);return}if(r===1&&!n.draftLocations_&&n.scope_.drafts_.length<=16&&(n.draftLocations_={values_:s,remaining_:4}),!n.draftLocations_&&r===0&&!n.scope_.immer_.useStrictShallowCopy_&&!Object.getOwnPropertySymbols(s).length&&(n.draftLocations_={values_:Object.values(s),remaining_:16}),n.draftLocations_&&!(n.draftLocations_ instanceof Map)){const o=n.draftLocations_;if(o.absent_===e)return;if(o.remaining_>0){if(o.remaining_--,r===1){let l=0;for(;(l=Array.prototype.indexOf.call(s,e,l))!==-1;)s[l++]=t;return}if(!o.values_.includes(e)){o.absent_=e;return}}else if(r===0&&!o.values_.some(qn)){n.draftLocations_=new Map;return}n.draftLocations_=void 0}if(!n.draftLocations_){const o=n.draftLocations_=new Map;Dc(s,(l,c)=>{if(qn(c)){const h=o.get(c)||[];h.push(l),o.set(c,h)}})}const a=n.draftLocations_.get(e)??Px;for(const o of a)Ma(s,o,t,r)}function Lx(n,e){const t=n.drafts_,i=n.mapSetPlugin_;for(let r=t.length-1;r>=0;r--){const a=t[r];i?.fixSetContents(a);const o=a.parent_;o?.copy_&&a.key_!==void 0&&dd(o,a.draft_,Qs(a),a.key_)}for(;e.length>0;)e.pop()(n);const{patchPlugin_:s}=n;for(let r=t.length-1;r>=0;r--){const a=t[r];a.parent_&&a.key_!==void 0?pd(a,n):a.modified_&&s&&s.generatePatches_(a,[],n)}}function pd(n,e){if(n.modified_&&!n.finalized_&&(n.type_===3||n.type_===1&&n.allIndicesReassigned_||(n.assigned_?.size??0)>0)){const{patchPlugin_:i}=e;if(i){const s=i.getPath(n);s&&i.generatePatches_(n,s,e)}fd(n)}}function Dx(n,e,t){const{scope_:i}=n;if(qn(t)){const s=t[Ht];js(s,i)&&s.callbacks_.push(function(){os(n,e);const a=Qs(s);dd(n,t,a,e)})}else Pn(t)&&n.callbacks_.push(function(){const r=mn(n);if(n.type_===3)r.has(t)&&Vl(t,i);else{if(i.drafts_.length<2||!n.copy_)return;const{assigned_:a,allIndicesReassigned_:o}=n;(ka(r,e,n.type_)===t?a.get(e)===!0:o&&r.includes(t))&&Vl(t,i,hd(n,n.copy_,e))}})}function Vl(n,e,t=!0){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return n;if(!qn(n)&&Pn(n)){const i=e.immer_.shouldUseStrictIteration(),s=t&&!i&&ud(e);Nx(n,e,s?void 0:e.handledSet_??(e.handledSet_=new Set),i,s)}return n}function Nx(n,e,t,i,s){const r=[n];for(;r.length;){const a=r.pop();if(_s(a)||t?.has(a))continue;if(!i){if(pr(a)){const c=a.length;let h=!1;for(let u=0;u<c;u++){const d=a[u];if(d===null||typeof d!="object")continue;h=!0;const f=d[Ht];if(f){if(js(f,e)){const m=Qs(f);a[u]=m,Mo(f,e),s&&!f.modified_&&r.push(m)}}else r.push(d)}t&&(h||c>8)&&t.add(a),s&&Object.freeze(a);continue}if(_i(a)===Object.prototype){let c=!1,h=0;for(const u in a){h++;const d=a[u];if(d===null||typeof d!="object")continue;c=!0;const f=d[Ht];if(f){if(js(f,e)){const m=Qs(f);a[u]=m,Mo(f,e),s&&!f.modified_&&r.push(m)}}else r.push(d)}t&&(c||h>8)&&t.add(a),s&&Object.freeze(a);continue}if(!Pn(a))continue}const o=ki(a);t?.add(a);const l=o===3?new Set(a):a;o===3&&a.clear(),Dc(l,(c,h)=>{if(h===null||typeof h!="object"&&typeof h!="function")o===3&&a.add(h);else if(qn(h)){const u=h[Ht];if(js(u,e)){const d=Qs(u);Ma(a,c,d,o),Mo(u,e),s&&!u.modified_&&r.push(d)}else o===3&&a.add(h)}else Pn(h)&&r.push(h),o===3&&a.add(h)},i),s&&Li(a)}}function Ix(n,e){const t=pr(n),i={type_:t?1:0,scope_:e?e.scope_:cd(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:e,base_:n,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0,childKey_:void 0,childDraft_:void 0,baseIsDraft_:!!n[Ht]};let s=i,r=or;t&&(s=[i],r=wa);const{revoke:a,proxy:o}=Proxy.revocable(s,r);return i.draft_=o,i.revoke_=a,[o,i]}var mh=Object.prototype.hasOwnProperty,or={get(n,e){if(e===Ht)return n;const t=mn(n);if(!mh.call(t,e)){if(n.type_===1&&typeof e=="string"){const s=n.scope_.arrayMethodsPlugin_;if(s?.isArrayOperationMethod(e))return s.createMethodInterceptor(n,e)}return Fx(n,t,e)}const i=t[e];if(n.finalized_||i===null||typeof i!="object"&&typeof i!="function")return i;if(i===(n.baseIsDraft_?So(n.base_,e):n.base_[e])||Ux(n,e,i)){if(!Pn(i)||n.type_===1&&n.operationMethod&&typeof e=="string"&&Ic(e))return i;const s=n.type_===1?+e:e;if(!n.copy_){if(n.childDraft_===void 0)return n.childKey_=s,n.childDraft_=ba(n.scope_,i,n,s);if(n.childKey_===s)return n.childDraft_}os(n,e);const r=ba(n.scope_,i,n,s);return n.copy_[s]=r}return i},has(n,e){return e in mn(n)},ownKeys(n){return Reflect.ownKeys(mn(n))},set(n,e,t){const i=mn(n),s=mh.call(i,e)?void 0:md(i,e);if(s?.set)return s.set.call(n.draft_,t),!0;if(!n.modified_){const r=Wl(n,e)??So(mn(n),e),a=r?.[Ht];if(a&&a.base_===t)return os(n,e),n.copy_[e]=t,n.assigned_.delete(e),!0;if(Sx(t,r)&&(t!==void 0||ch(n.base_,e,n.type_)))return!0;os(n,e),gh(n)}return n.copy_[e]===t&&(t!==void 0||ch(n.copy_,e,n.type_))||Number.isNaN(t)&&Number.isNaN(n.copy_[e])||(n.copy_[e]=t,n.assigned_.set(e,!0),Dx(n,e,t)),!0},deleteProperty(n,e){return os(n,e),So(n.base_,e)!==void 0||e in n.base_?(n.assigned_.set(e,!1),gh(n)):n.assigned_.delete(e),n.copy_&&delete n.copy_[e],!0},getOwnPropertyDescriptor(n,e){const t=mn(n),i=Reflect.getOwnPropertyDescriptor(t,e);return i&&{[Ws]:!0,[aa]:n.type_!==1||e!=="length",[Js]:i[Js],[vs]:Wl(n,e)??t[e]}},defineProperty(){fn(11)},getPrototypeOf(n){return _i(n.base_)},setPrototypeOf(){fn(12)}},wa={get(n,e,t){return or.get(n[0],e,t)},has(n,e){return e in mn(n[0])},ownKeys(n){return Reflect.ownKeys(mn(n[0]))},getOwnPropertyDescriptor(n,e){return or.getOwnPropertyDescriptor(n[0],e)},defineProperty(){fn(11)},getPrototypeOf(n){return _i(n[0].base_)},setPrototypeOf(){fn(12)}};wa.deleteProperty=function(n,e){return wa.set.call(this,n,e,void 0)};wa.set=function(n,e,t){const i=n[0];if(e!=="length"||!Bl(Sa))return or.set.call(this,i,e,t,i);const s=mn(i).length,r=or.set.call(this,i,e,t,i),a=Math.min(s,i.base_.length);for(let o=+t;o<a;o++)i.assigned_.set(""+o,!0);return r};function Wl(n,e){if(n.copy_||n.childDraft_===void 0)return;const t=n.type_===1?+e:e;return n.childKey_===t?n.childDraft_:void 0}function So(n,e){const t=n[Ht];return t?Wl(t,e)??mn(t)[e]:n[e]}function Ux(n,e,t){if(n.type_!==1||!n.allIndicesReassigned_||!Pn(t)||t[Ht])return!1;const i=n;return(i.baseRefs_??(i.baseRefs_=new Set(i.base_))).has(t)}function Fx(n,e,t){const i=md(e,t);return i?vs in i?i[vs]:i.get?.call(n.draft_):void 0}function md(n,e){if(!(e in n))return;let t=_i(n);for(;t;){const i=Object.getOwnPropertyDescriptor(t,e);if(i)return i;t=_i(t)}}function gh(n){let e=n;for(;e&&!e.modified_;){e.modified_=!0;const t=e.parent_;t&&!t.copy_&&t.type_<2&&os(t,e.key_),e=t}}function os(n,e){if(!n.copy_){n.assigned_=new Map,n.copy_=oa(n.base_,n.scope_.immer_.useStrictShallowCopy_,n.type_===0&&od(e));const t=n.childDraft_;if(t!==void 0){const i=n;n.copy_[i.childKey_]=t,i.childKey_=i.childDraft_=void 0}}}var Ox=class{constructor(n){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(t,i,s)=>{if(rs(t)&&!rs(i)){const a=i;i=t;const o=this;return function(c=a,...h){return o.produce(c,u=>i.call(this,u,...h))}}rs(i)||fn(6),s!==void 0&&!rs(s)&&fn(7);let r;if(Pn(t)){const a=fh(this),o=ba(a,t,void 0);let l=!0;try{r=i(o),l=!1}finally{l?Gl(a):Hl(a)}return hh(a,s),dh(r,a)}else if(!t||!Nc(t)){if(r=i(t),r===void 0&&(r=t),r===rd&&(r=void 0),this.autoFreeze_&&Li(r,!0),s){const a=[],o=[];rr(Sa).generateReplacementPatches_(t,r,{patches_:a,inversePatches_:o}),s(a,o)}return r}else fn(1,t)},this.produceWithPatches=(t,i)=>{if(rs(t)){const o=i,l=this;return function(h=o,...u){return l.produceWithPatches(h,d=>t.call(this,d,...u))}}let s,r;return[this.produce(t,i,(o,l)=>{s=o,r=l}),s,r]},yo(n?.autoFreeze)&&this.setAutoFreeze(n.autoFreeze);const e=n?.useStrictShallowCopy;(yo(e)||e==="class_only")&&this.setUseStrictShallowCopy(e),yo(n?.useStrictIteration)&&this.setUseStrictIteration(n.useStrictIteration)}createDraft(n){Pn(n)||fn(8),qn(n)&&(n=kx(n));const e=fh(this),t=ba(e,n,void 0);return t[Ht].isManual_=!0,Hl(e),t}finishDraft(n,e){const t=n&&n[Ht];(!t||!t.isManual_)&&fn(9);const{scope_:i}=t;return hh(i,e),dh(void 0,i)}setAutoFreeze(n){this.autoFreeze_=n}setUseStrictShallowCopy(n){this.useStrictShallowCopy_=n}setUseStrictIteration(n){this.useStrictIteration_=n}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(n,e){let t;for(t=e.length-1;t>=0;t--){const s=e[t];if(s.path.length===0&&s.op==="replace"){n=s.value;break}}t>-1&&(e=e.slice(t+1));const i=rr(Sa).applyPatches_;return qn(n)?i(n,e):this.produce(n,s=>i(s,e))}};function ba(n,e,t,i){const[s,r]=mr(e)?rr(zl).proxyMap_(e,t):gr(e)?rr(zl).proxySet_(e,t):Ix(e,t);return(t?.scope_??cd()).drafts_.push(r),r.callbacks_=t?.callbacks_??[],r.key_=i,s}function kx(n){return qn(n)||fn(10,n),ql(n)}function ql(n){if(!Pn(n)||_s(n))return n;const e=n[Ht],t=e&&qn(e.base_);let i,s=!0,r;if(e){if(!e.modified_)return t?ql(e.base_):e.base_;s=e.scope_.immer_.shouldUseStrictIteration();const{copy_:h}=e;e.type_===0?(r=s?Reflect.ownKeys(h):Object.keys(h),i=oa(h,e.scope_.immer_.useStrictShallowCopy_,od(r[0]))):i=oa(e.type_===3?n:h,e.scope_.immer_.useStrictShallowCopy_)}else i=oa(n,!0);const a=i,o=gr(i);o&&(i=new Set);const l=e&&!o&&!t?e.base_:void 0,c=(h,u)=>{if(l!==void 0&&u===ka(l,h,e.type_))return;const d=ql(u);(o||d!==u)&&Ma(i,h,d)};if(r)for(let h=0;h<r.length;h++)c(r[h],a[r[h]]);else Dc(a,c,s);return i}var zx=globalThis.Iterator;zx?.from;var Bx=new Ox,Gx=Bx.produce;function gd(n,e){return e?(e(n()),((...t)=>{if(t.length===0)return n();e(t[0]),n(t[0])})):n}function Uc(n,e,t){let i=!0;const s=Yf();vn(void 0);try{return gs(()=>{const r=n(),a=i;if(i=!1,a&&!t?.immediate)return;const o=vn(void 0);try{e(r)}finally{vn(o)}})}finally{vn(s)}}var Xl=class{$;constructor(n,e){this.$=gd(Kf(n),e?.validate)}subscribe=(n,e)=>Uc(()=>this.$(),n,e);get value(){return this.$()}set value(n){this.$(n)}update(n){this.$(Gx(this.$(),n))}};function on(n,e){return new Xl(n,e)}var vd=class{$;constructor(n){const e=Zf(typeof n=="function"?n:()=>n.$());this.$=()=>e()}subscribe=(n,e)=>Uc(()=>this.$(),n,e);get value(){return this.$()}};function Ln(n){return new vd(n)}function Lt(n){const e=vn(void 0);try{return n()}finally{vn(e)}}function $l(n){gx();try{return n()}finally{vx()}}function _d(n,e){if(n==="log"&&!(e!==void 0&&e>0))throw new RangeError(`Param scale "log" needs a positive min; got ${e}.`)}const Yl=(n,e)=>Number.isFinite(n)&&Number.isFinite(e)&&n<e;function xd(n){if(!Yl(n.min,n.max))throw new RangeError(`Normalized position needs a finite min below max; got ${n.min} to ${n.max}.`);_d(n.scale,n.min)}function Hx(n,e){if(xd(n),!Number.isFinite(e))return NaN;const{min:t,max:i}=n,s=n.scale==="log"?Math.log(Math.min(i,Math.max(t,e))/t)/Math.log(i/t):(e-t)/(i-t);return Math.min(1,Math.max(0,s))}const vh=n=>{const[e="",t="0"]=String(n).split("e");return Math.max(0,(e.split(".")[1]?.length??0)-Number(t))};function Vx(n,e){if(xd(n),!Number.isFinite(e))return NaN;const{min:t,max:i,step:s}=n,r=Math.min(1,Math.max(0,e)),a=r===0?t:r===1?i:n.scale==="log"?t*Math.exp(r*Math.log(i/t)):t+r*(i-t);if(s===void 0||!(s>0))return a;let o=Math.round((a-t)/s);return t+o*s>i&&(o-=1),Number((t+o*s).toFixed(Math.min(20,Math.max(vh(s),vh(t)))))}const Wx={hz:"Hz",hertz:"Hz",s:"s",sec:"s",seconds:"s",ms:"ms",milliseconds:"ms",db:"dB",decibel:"dB",decibels:"dB","%":"%",percent:"%",normalized:"normalized",st:"st",semitones:"st"};function Ns(n){return n===0?"0":String(Math.abs(n)>=100?Math.round(n):Number(n.toPrecision(3)))}function qx(n,e){if(Number.isNaN(n))return"NaN";const t=e===void 0||e===""?void 0:Wx[e.toLowerCase()]??e;return Number.isFinite(n)?t===void 0?Ns(n):t==="Hz"&&Math.abs(n)>=1e3?`${Ns(n/1e3)} kHz`:t==="s"&&Math.abs(n)<1?`${Ns(n*1e3)} ms`:t==="normalized"?`${Ns(n*100)} %`:`${Ns(n)} ${t}`:`${n<0?"-":""}∞${t===void 0||t==="normalized"?"":` ${t}`}`}const Is=n=>typeof n=="string"?JSON.stringify(n):String(n),wo=n=>n===null?"null":typeof n,yd=n=>n.map(e=>String(e)).join(", ");function Xx(n,e){return n?t=>{if(!n.includes(t))throw new RangeError(`${JSON.stringify(t)} is not one of the choices: ${yd(n)}.`);e?.(t)}:e}var qs=class{$;label;min;max;step;choices;unit;scale;defaultValue;display;_stopEffect;_validate;subscribe=(n,e)=>Uc(()=>this.$(),n,e);constructor(n){const e=n.bind?.get?.(),t=n.choices===void 0?void 0:Object.freeze([...n.choices]);if(t){if(t.length===0)throw new RangeError("Param choices must not be empty.");if(!t.includes(n.default))throw new RangeError(`Param default ${JSON.stringify(n.default)} is not one of its choices: ${yd(t)}.`)}_d(n.scale,n.min);const i=Xx(t,n.validate);if(this._validate=i,this.$=gd(Kf(e===void 0?n.default:e),i),this.defaultValue=n.default,this.unit=n.unit,this.scale=n.scale??"linear",this.choices=t,this.label=n.label,this.min=n.min,this.max=n.max,this.step=n.step,this.display=n.display,n.bind?.set){const s=n.bind.set,r=Yf();vn(void 0);try{this._stopEffect=gs(()=>{s(this.value)})}finally{vn(r)}}}get value(){return this.$()}set value(n){this.$(n)}get kind(){return this.choices?"choice":typeof this.defaultValue=="boolean"?"toggle":typeof this.defaultValue=="number"?"number":"other"}get position(){const n=this.$(),{min:e,max:t}=this;return typeof n!="number"||e===void 0||t===void 0||!Yl(e,t)?NaN:Hx({min:e,max:t,scale:this.scale},n)}set position(n){const{min:e,max:t}=this;if(typeof this.defaultValue!="number"||e===void 0||t===void 0||!Yl(e,t))throw new RangeError(`Param position needs a numeric param with a finite min below max; this one has min ${this.min}, max ${this.max}.`);if(typeof n!="number"||!Number.isFinite(n))throw new RangeError(`Param position must be a finite number between 0 and 1; got ${Is(n)}.`);this.$(Vx({min:e,max:t,scale:this.scale,step:this.step},n))}format(n=this.$()){return this.display?this.display(n):typeof n=="number"?qx(n,this.unit):typeof n=="boolean"?n?"on":"off":String(n)}reset(){this.$(this.defaultValue)}check(n){const e=t=>({ok:!1,message:t});if(this.choices){if(!this.choices.includes(n))return e(`${Is(n)} is not one of the choices: ${this.choices.map(Is).join(", ")}.`)}else{const t=wo(this.$());if(wo(n)!==t)return e(`expected a ${t}, got ${wo(n)}.`);if(typeof n=="number"){const{min:i,max:s}=this,r=i!==void 0&&s!==void 0?`${i} to ${s} (inclusive)`:i!==void 0?`at least ${i}`:s!==void 0?`at most ${s}`:"any finite number";if(!Number.isFinite(n))return e(`${Is(n)} is not a finite number; allowed: ${r}.`);if(i!==void 0&&n<i||s!==void 0&&n>s)return e(`${Is(n)} is outside ${r}; nothing is clamped.`)}}try{this._validate?.(n)}catch(t){return e(t instanceof Error?t.message:String(t))}return{ok:!0,value:n}}dispose(){this._stopEffect?.(),this._stopEffect=void 0}[Symbol.dispose](){this.dispose()}};const $x=100,_h=new WeakMap;var xh=class Md{_params=new Map;_rafId=null;static for(e){let t=_h.get(e);return t||(t=new Md,_h.set(e,t)),t}constructor(){}register(e,t=$x){this._params.set(e,{intervalMs:t,lastSyncTime:0}),this._params.size===1&&this._start()}unregister(e){this._params.delete(e),this._params.size===0&&this._stop()}get size(){return this._params.size}get running(){return this._rafId!==null}_start(){this._rafId===null&&this._loop()}_stop(){this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null)}_loop=()=>{try{const e=performance.now();for(const[t,i]of this._params)if(e-i.lastSyncTime>=i.intervalMs){i.lastSyncTime=e;try{t.syncFromAudio()}catch(s){queueMicrotask(()=>{throw s})}}}finally{this._rafId=this._params.size>0?requestAnimationFrame(this._loop):null}}};const yh=.01;var as=class extends qs{_audioParam;_audioContext;_signal;_ready=!1;_settleAt=0;_to;_from;smoothing=0;get audioParam(){return this._audioParam}constructor(n){super(n);const e=n.map?.to??(s=>s);this._to=e,this._from=n.map?.from??(s=>s);const t=this.$;this._signal=t;const i=((...s)=>{if(s.length===0)return t();t(s[0]),this.smoothing>0&&this._ready&&this._audioContext.currentTime>0?(this._audioParam.setTargetAtTime(e(s[0]),this._audioContext.currentTime+yh,this.smoothing/5),this._settleAt=this._audioContext.currentTime+yh+this.smoothing):(this._audioParam.value=e(s[0]),this._settleAt=0)});this.$=i,this._audioContext=n.audioContext,this._audioParam=n.audioParam,xh.for(this._audioContext).register(this,n.syncInterval),this.value=n.default,this.smoothing=n.smoothing??0,this._ready=!0}rebind(n,e){this._audioParam=n,(e?.reassert??!0)&&(this._audioParam.value=this._to(this.value))}read(){return this._from(this._audioParam.value)}syncFromAudio(){if(this._audioContext.currentTime<this._settleAt)return;const n=this._audioParam.value;Math.fround(this._to(this._signal()))!==n&&this._signal(this._from(n))}setValueAtTime(n,e){return this._settleAt=0,this._audioParam.setValueAtTime(this._to(n),e),this}linearRampToValueAtTime(n,e){return this._settleAt=0,this._audioParam.linearRampToValueAtTime(this._to(n),e),this}exponentialRampToValueAtTime(n,e){return this._settleAt=0,this._audioParam.exponentialRampToValueAtTime(this._to(n),e),this}setTargetAtTime(n,e,t){return this._settleAt=0,this._audioParam.setTargetAtTime(this._to(n),e,t),this}cancelScheduledValues(n){return this._settleAt=0,this._audioParam.cancelScheduledValues(n),this}cancelAndHoldAtTime(n){return this._settleAt=0,this._audioParam.cancelAndHoldAtTime(n),this}dispose(){super.dispose(),xh.for(this._audioContext).unregister(this)}};const bo={audioIn:(n={})=>({...n,direction:"in",signal:"audio"}),audioOut:(n={})=>({...n,direction:"out",signal:"audio"}),controlIn:(n={})=>({...n,direction:"in",signal:"control"}),controlOut:(n={})=>({...n,direction:"out",signal:"control"})};var xn=class{name;label;description;direction;signal;moves;depth;port;voices;copy;kind;spread;node;owner;connected;constructor(n){this.name=n.name,this.label=n.label,this.description=n.description,this.direction=n.direction,this.signal=n.signal,this.moves=n.moves,this.depth=n.depth,this.port=n.port,this.voices=n.voices===!0,this.copy=n.copy!==!1,this.kind=n.kind,this.spread=n.spread,this.node=n.node,this.owner=n.owner;const e={links:0,cell:on(!1),onLink:n.onLink};this.connected=Ln(e.cell),Sd.set(this,e),wd.set(this.node,this)}};const Sd=new WeakMap;function Mh(n,e){const t=Sd.get(n);t.links=Math.max(0,t.links+e);const i=t.links>0;i!==Lt(()=>t.cell.value)&&(t.cell.value=i,t.onLink?.(i))}const wd=new WeakMap;function Sh(n){return n instanceof AudioParam?void 0:wd.get(n)}const bd=Symbol.for("audiorective.module");var Fc=class extends Error{constructor(){super("defineGraph: node not present in the last solve"),this.name="NodeNotInSolveError"}};const Xs=new WeakMap,ls=new WeakMap,Oc=(n,e)=>e??n.constructor.name;function Ed(n,e){if(typeof AudioWorkletNode<"u"&&n instanceof AudioWorkletNode)throw new Error(`defineGraph: ${Oc(n,e)} is a bare AudioWorkletNode — it has unknowable latency; wrap it in an AudioProcessor that declares latency`)}const xs=n=>n instanceof Nn&&n[bd]===!0,wh=n=>typeof DelayNode<"u"&&n instanceof DelayNode,Kl=n=>n.id??n.title;function ys(n){return n instanceof xn?`${Kl(n.owner)}.${n.name}`:xs(n)?Kl(n):n.constructor.name}const Ea=(n,e,t)=>t||`${ys(n)} -> ${ys(e)}`,Yx=(n,e)=>{if(n instanceof xn)return{node:n.node,owner:n.owner};if(n instanceof Nn){const t=n.output;if(!t)throw new Error(`defineGraph: ${Oc(n,e)} used as source has no output`);return{node:t,owner:n}}return Ed(n,e),{node:n}},Kx=(n,e)=>{if(n instanceof xn)return{node:n.node,owner:n.owner};if(n instanceof Nn){const t=n.input;if(!t)throw new Error(`defineGraph: ${Oc(n,e)} used as sink has no input`);return{node:t,owner:n}}return n instanceof as?{node:n.audioParam}:n instanceof AudioParam?{node:n}:(Ed(n,e),{node:n})};function Eo(n,e,t){const i=Ea(n,e,t);if(n instanceof xn&&n.direction!=="out")return`defineGraph: ${i}: ${ys(n)} is an input jack, and an edge starts at an output jack`;if(e instanceof xn&&e.direction!=="in")return`defineGraph: ${i}: ${ys(e)} is an output jack, and an edge ends at an input jack`}function Ta(n,e){return n instanceof xn?n:xs(n)?Object.values(n.jacks).find(t=>t.direction===e):void 0}function To(n,e,t){const i=Ta(n,"out");if(!i||i.direction!=="out"||!i.voices)return;const s=Ta(e,"in");if(!s?.voices)return`defineGraph: ${Ea(n,e,t)}: ${ys(i)} carries one signal per voice and ${ys(s??e)} takes a single signal; fold the voices down first (a VoiceMix module sums them), or give the receiving jack voices: true`}function Zx(n,e){const t=Ta(e,"in");if(!t?.spread)return;const i=Ta(n,"out");return i?.voices&&i.owner.voices>1?void 0:t.spread}function Jx(n){return xs(n)?Object.values(n.jacks).filter(e=>e.direction==="in").map(e=>e.node):n.input?[n.input]:[]}function Ao(n){const e=[];for(const t of n){if(xs(t)){for(const r of t.paths){const a=t.jack(r.from),o=t.jack(r.to);a&&o&&e.push({fromNode:a.node,to:o.node,output:0,input:0,virtual:!0,delays:r.delays})}continue}const i=t.input,s=t.output;i&&s&&i!==s&&e.push({fromNode:i,to:s,output:0,input:0,virtual:!0,delays:!0})}return e}function Us(n,e){return`${e(n.fromNode)}>${e(n.to)}@${n.output},${n.input}`}function Qx(n,e,t){const i=new Map([[e,null]]),s=[e];for(;s.length>0;){const r=s.pop();if(r===t){const a=[];for(let o=r;o;o=i.get(o))a.unshift(o);return a}for(const a of n.get(r)??[])i.has(a)||(i.set(a,r),s.push(a))}}function Ro(n,e,t){const i=n.get(e);i?i.push(t):n.set(e,[t])}const Co=n=>!(n.to instanceof AudioParam)&&!n.breaks;function jx(n){n.to instanceof AudioParam?n.fromNode.connect(n.to,n.output):n.fromNode.connect(n.via??n.to,n.output,n.via?0:n.input)}function e1(n){try{n.to instanceof AudioParam?n.fromNode.disconnect(n.to,n.output):n.fromNode.disconnect(n.via??n.to,n.output,n.via?0:n.input)}catch{}}function Fs(n,e,t){const i=n.get(e);i?i.push(t):n.set(e,[t])}const Po=.003,t1=8;function n1(n,e,t,i){const s=new Set;for(const p of n)p.to instanceof AudioParam||(s.add(p.fromNode),s.add(p.to));for(const p of e)s.add(p.fromNode),s.add(p.to);const r=new Map,a=p=>{let y=r.get(p)??p;for(;r.get(y)&&r.get(y)!==y;)y=r.get(y);return r.set(p,y),y},o=(p,y)=>{const R=a(p),b=a(y);R!==b&&r.set(R,b)};for(const p of e)o(p.fromNode,p.to);const l=new Map,c=new Set;for(const p of n){if(p.to instanceof AudioParam)continue;const y=a(p.fromNode);c.add(y),c.add(a(p.to)),Fs(l,y,p)}const h=0,u=1,d=2,f=new Map,m=new Set;for(const p of c){if(f.has(p))continue;const y=[{node:p,edges:l.get(p)??[],idx:0}];for(f.set(p,u);y.length>0;){const R=y[y.length-1];if(R.idx<R.edges.length){const b=R.edges[R.idx++],C=a(b.to),L=f.get(C)??h;L===h?(f.set(C,u),y.push({node:C,edges:l.get(C)??[],idx:0})):L===u&&m.add(b)}else f.set(R.node,d),y.pop()}}const _=new Map,v=new Map;for(const p of n)p.to instanceof AudioParam||m.has(p)||(Fs(_,p.fromNode,p),Fs(v,p.to,p));for(const p of e)Fs(_,p.fromNode,p),Fs(v,p.to,p);const g=new Map;for(const p of s)g.set(p,(v.get(p)??[]).length);const x=[];for(const p of s)g.get(p)===0&&x.push(p);const S=[];for(;x.length>0;){const p=x.shift();S.push(p);for(const y of _.get(p)??[]){const R=y.to,b=(g.get(R)??0)-1;g.set(R,b),b===0&&x.push(R)}}const w=new Map;for(const p of S){if(p===i){w.set(p,0);continue}const y=v.get(p)??[];let R=0;for(const b of y){if(b.noComp)continue;const C=(w.get(b.fromNode)??0)+t(b.fromNode);C>R&&(R=C)}w.set(p,R)}const E=new Map;for(const p of S){const y=v.get(p)??[];if(y.length===0)continue;const R=w.get(p)??0;for(const b of y){if(b.noComp)continue;const C=(w.get(b.fromNode)??0)+t(b.fromNode);E.set(b,R-C)}}const M=new Map;for(const[p,y]of _)M.set(p,y.map(R=>R.to));return{arrival:w,diffs:E,backEdges:m,forwardAdj:M}}function Lo(n){return n instanceof xn?n.node:n instanceof Nn?n.output:n}function kc(n,e){const t=e.context,i=e.fade??0;if(!Number.isFinite(i)||i<0)throw new Error(`defineGraph: fade must be a finite number of seconds, 0 or more; got ${i}`);let s=new Map;const r=new WeakMap;let a=1;const o=I=>r.get(I)??(r.set(I,a),a++),l=128/t.sampleRate,c=new Map,h=new Set,u=new Set;let d=!1,f=new Map,m=new Map,_=new Map,v=[],g=new Set,x=new Map,S=new Map,w=new Set,E=0;const M=on([]);let p=[],y=new Set,R=new Set;function b(I){I.retire!==void 0&&(clearTimeout(I.retire),u.delete(I.retire),I.retire=void 0)}function C(I,G){b(G);try{I.wire.fromNode.disconnect(G.delay??G.gate,I.wire.output)}catch{}G.delay?.disconnect(),G.gate.disconnect(),I.branches.delete(G),I.branches.size===0&&h.delete(I)}function L(I,G,ae){const J=new GainNode(t,{gain:ae});J.gain.setValueAtTime(ae,t.currentTime);const ie=G>0?new DelayNode(t,{delayTime:G,maxDelayTime:G}):void 0,pe={gate:J,delay:ie,seconds:G};return I.wire.fromNode.connect(ie??J,I.wire.output),ie&&ie.connect(J),I.wire.to instanceof AudioParam?J.connect(I.wire.to):J.connect(I.wire.via??I.wire.to,0,I.wire.via?0:I.wire.input),I.branches.add(pe),pe}function N(I,G){const ae=t.currentTime;I.gate.gain.setValueAtTime(0,ae),I.gate.gain.linearRampToValueAtTime(1,ae+G)}function U(I,G,ae,J=!1){b(G);const ie=()=>{G.retire!==void 0&&u.delete(G.retire),G.retire=void 0,!(d||!I.branches.has(G))&&(t.state!=="closed"&&t.currentTime<ae?pe():(J||I.target!==G)&&C(I,G))},pe=()=>{G.retire=setTimeout(ie,Math.min(50,Math.max(1,(ae-t.currentTime)*1e3+5))),u.add(G.retire)};pe()}function k(I,G){const ae=Sh(I.fromNode);ae&&Mh(ae,G);const J=Sh(I.to);J&&Mh(J,G)}function V(I,G){k(G,1);const ae=G.fade??0;if(ae<=0&&(G.to instanceof AudioParam||G.noComp))return jx(G);const J={wire:G,branches:new Set,target:void 0,fresh:!0,fade:ae};J.target=L(J,0,ae>0?0:1),ae>0&&N(J.target,ae),c.set(I,J)}function z(I,G){k(G,-1);const ae=c.get(I);if(!ae)return e1(G);if(c.delete(I),ae.fade>0&&!d&&t.state!=="closed"){const J=t.currentTime,ie=J+ae.fade;ae.until=ie+2*l,h.add(ae);for(const pe of ae.branches)pe.gate.gain.cancelAndHoldAtTime(J),pe.gate.gain.setTargetAtTime(0,J,ae.fade/t1),pe.gate.gain.setValueAtTime(0,ie),U(ae,pe,ae.until,!0);return}for(const J of[...ae.branches])C(ae,J)}function q(I,G){for(const[ae,J]of I){const ie=c.get(ae);if(!ie)continue;const pe=Math.max(0,G.get(J)??0)/t.sampleRate;if(ie.target.seconds!==pe)if(ie.fresh||t.currentTime===0){for(const fe of[...ie.branches])C(ie,fe);ie.target=L(ie,pe,ie.fade>0?0:1),ie.fade>0&&N(ie.target,ie.fade)}else{const fe=t.currentTime+pe+256/t.sampleRate,Ce=fe+10*Po,Re=L(ie,pe,0);ie.target=Re;for(const qe of ie.branches)qe!==Re&&(qe.gate.gain.cancelAndHoldAtTime(fe),qe.gate.gain.setTargetAtTime(0,fe,Po),qe.gate.gain.setValueAtTime(0,Ce),U(ie,qe,Ce));Re.gate.gain.setValueAtTime(0,fe),Re.gate.gain.setTargetAtTime(1,fe,Po),Re.gate.gain.setValueAtTime(1,Ce)}ie.fresh=!1}}const H=I=>{const[G,ae,J]=I,ie=Yx(G,J?.label),pe=Kx(ae,J?.label),fe=J?.fade??i;if(!Number.isFinite(fe)||fe<0)throw new Error(`defineGraph: fade must be a finite number of seconds, 0 or more; got ${fe}`);const Ce=Re=>Re!==void 0&&!xs(Re);return{fromNode:ie.node,to:pe.node,output:J?.output??0,input:J?.input??0,label:J?.label,fromOwner:ie.owner,toOwner:pe.owner,via:Zx(G,ae),fade:fe,noComp:e.compensate===!1||J?.compensate===!1,breaks:wh(ie.node)||!(pe.node instanceof AudioParam)&&wh(pe.node)||Ce(ie.owner)||Ce(pe.owner)}},W=(I,G)=>Co(I)?Qx(G,I.to,I.fromNode):void 0,te=(I,G,ae)=>{const J=[],ie=[];for(const pe of G){const fe=ae.get(pe),Ce=fe?Kl(fe.owner):pe.constructor.name;fe&&J[J.length-1]!==fe.owner&&J.push(fe.owner),ie[ie.length-1]!==Ce&&ie.push(Ce)}return{ok:!1,reason:"delay-free-loop",message:`defineGraph: ${Ea(I[0],I[1],I[2]?.label)} would close a delay-free loop (${ie.join(" -> ")} -> ${ie[0]}). A feedback loop needs a DelayNode, a module path declared with delays: true, or an AudioProcessor in it.`,loop:J}},oe=I=>{const G=new Map;for(const ae of I)if(xs(ae))for(const J of Object.values(ae.jacks))G.set(J.node,J);return G},Pe=(I,G)=>{const ae=new Map;for(const J of G)J.delays||Ro(ae,J.fromNode,J.to);for(const J of I)Co(J)&&Ro(ae,J.fromNode,J.to);return ae},X={dispose(){if(!d){d=!0,we();for(const[I,G]of s)z(I,G);for(const I of[...h])for(const G of[...I.branches])C(I,G);h.clear();for(const I of u)clearTimeout(I);u.clear(),s=new Map,f=new Map,m=new Map,_=new Map,v=[],g=new Set,x=new Map,S=new Map,w=new Set;for(const I of R)Xs.get(I)?.delete(X);R=new Set}},refused:Ln(M),check(I,G){const ae=Eo(I[0],I[1],I[2]?.label);if(ae)return{ok:!1,reason:"direction",message:ae};const J=To(I[0],I[1],I[2]?.label);if(J)return{ok:!1,reason:"voices",message:J};const ie=H(I),pe=new Set((G?.without??[]).filter(Re=>!Eo(Re[0],Re[1],Re[2]?.label)&&!To(Re[0],Re[1],Re[2]?.label)).map(Re=>Us(H(Re),o)));if(s.has(Us(ie,o))&&!pe.has(Us(ie,o)))return{ok:!1,reason:"duplicate",message:`defineGraph: ${Ea(I[0],I[1],I[2]?.label)} is already in the graph`};const fe=new Set(w);ie.fromOwner&&fe.add(ie.fromOwner),ie.toOwner&&fe.add(ie.toOwner);const Ce=W(ie,Pe([...s].filter(([Re])=>!pe.has(Re)).map(([,Re])=>Re),Ao(fe)));return Ce?te(I,Ce,oe(fe)):{ok:!0}},arrivalOf(I){const G=Lo(I);if(!G||!f.has(G))throw new Fc;return(f.get(G)??0)+(m.get(G)?.latency.value??0)},snapshot(){const I=new Map,G=[],ae=ie=>m.get(ie)?.latency.value??0,J=ie=>{const pe=o(ie);if(I.has(pe))return pe;const fe=m.get(ie)??_.get(ie);return I.set(pe,{id:pe,kind:fe?"processor":"native",label:(fe??ie).constructor.name,latency:ae(ie),arrival:f.get(ie)??0}),pe};for(const ie of s.values()){const pe=J(ie.fromNode);if(ie.to instanceof AudioParam){const qe=o(ie.to);I.has(qe)||I.set(qe,{id:qe,kind:"native",label:"AudioParam",latency:0,arrival:0}),G.push({from:pe,to:qe,label:ie.label,kind:"param",compensationSamples:0});continue}const fe=J(ie.to),Ce=g.has(ie)?"back":"audio",Re=Ce==="audio"&&e.compensate!==!1&&!ie.noComp?x.get(ie)??0:0;G.push({from:pe,to:fe,label:ie.label,kind:Ce,compensationSamples:Re})}for(const ie of v){const pe=J(ie.fromNode),fe=J(ie.to);G.push({from:pe,to:fe,kind:"virtual",compensationSamples:0})}return{solveId:E,nodes:[...I.values()],edges:G}},idOf(I){if(I instanceof xn)return o(I.node);if(I instanceof Nn){const G=I.output;if(!G)throw new Error(`defineGraph: ${I.constructor.name} has no output`);return o(G)}return o(I)},reaches(I,G){const ae=Lo(I),J=Lo(G);if(!ae||!J)return!1;if(ae===J)return!0;const ie=new Set([ae]),pe=[ae];for(;pe.length>0;){const fe=pe.pop();for(const Ce of S.get(fe)??[]){if(Ce===J)return!0;ie.has(Ce)||(ie.add(Ce),pe.push(Ce))}}return!1}};ls.set(X,{wireCount:()=>s.size,busyUntil:I=>{let G=0;const ae=t.currentTime;for(const J of s.values())(J.fromOwner===I||J.toOwner===I)&&(J.fade??0)>0&&(G=Math.max(G,ae+J.fade+2*l));for(const J of h)(J.wire.fromOwner===I||J.wire.toOwner===I)&&J.until!==void 0&&(G=Math.max(G,J.until));return G}});const re=I=>{const G=new Set;for(const{edge:ae,message:J}of I){const ie=`${o(ae[0])}>${o(ae[1])}@${ae[2]?.output??0},${ae[2]?.input??0}`;if(!y.has(ie)&&!G.has(ie))try{Lt(()=>console.warn(`${J.replace(/\.$/,"")}. The edge is left out of the graph, and listed in \`refused\` on the graph's handle.`))}catch{}G.add(ie)}y=G},de=I=>{const G=[],ae=[],J=new Set,ie=new Set;for(const Q of I){if(!Q)continue;const De=Eo(Q[0],Q[1],Q[2]?.label);if(De){G.push({edge:Q,reason:"direction",message:De});continue}const Ye=To(Q[0],Q[1],Q[2]?.label);if(Ye){G.push({edge:Q,reason:"voices",message:Ye});continue}const le=H(Q),ft=Us(le,o);J.has(ft)||(J.add(ft),ae.push({edge:Q,wire:le}),le.fromOwner&&ie.add(le.fromOwner),le.toOwner&&ie.add(le.toOwner))}const pe=Pe([],Ao(ie)),fe=oe(ie),Ce=[];for(const Q of ae){const De=W(Q.wire,pe);if(De){const{reason:Ye,message:le,loop:ft}=te(Q.edge,De,fe);G.push({edge:Q.edge,reason:Ye,message:le,loop:ft});continue}Co(Q.wire)&&Ro(pe,Q.wire.fromNode,Q.wire.to),Ce.push(Q)}const Re=new Map,qe=new Map,$e=new Set,rt=new Set,at=e.owner??e.context.destination;for(const{wire:Q}of Ce){const De=Q.to instanceof AudioParam;Q.fromOwner&&(qe.set(Q.fromNode,Q.fromOwner),$e.add(Q.fromOwner),De||rt.add(Q.fromOwner)),Q.toOwner&&($e.add(Q.toOwner),rt.add(Q.toOwner)),Re.set(Us(Q,o),Q)}for(const Q of rt){let De=Xs.get(Q);De||(De=new Map,Xs.set(Q,De)),De.set(X,{owner:e.owner,sink:at})}for(const Q of R)rt.has(Q)||Xs.get(Q)?.delete(X);R=rt;for(const[Q,De]of s)Re.has(Q)||z(Q,De);for(const[Q,De]of Re)s.has(Q)||V(Q,De);s=Re,m=qe,w=$e;const dt=Ao($e),vt=new Map;for(const Q of $e)for(const De of Jx(Q))vt.set(De,Q);const yt=Q=>qe.get(Q)?.latency.value??0,D=n1([...s.values()],dt,yt,e.owner?.input);if(f=D.arrival,_=vt,v=dt,g=D.backEdges,x=D.diffs,S=D.forwardAdj,E++,e.compensate!==!1&&q(s,D.diffs),e.owner&&!e.owner.declaredLatency){const Q=e.owner.output;if(Q){const De=(f.get(Q)??0)+yt(Q);e.owner.latency.value!==De&&(e.owner.latency.value=De)}}re(G),G.length===p.length&&G.every((Q,De)=>Q.edge===p[De].edge&&Q.reason===p[De].reason)||(p=G,M.value=G),e.onSolve?.(X)},we=Lt(()=>gs(()=>de(n())));return X}const Aa=new WeakMap;function Td(n){let e=Aa.get(n);if(e)return e;const t=on([]),i=new Set;return e={edges:t,handle:Lt(()=>kc(()=>t.value,{context:n,onSolve:s=>{for(const r of[...i])r(s)}})),listeners:i},Aa.set(n,e),e}function i1(n,e,t,i,s){const r=Td(n),a=Lt(()=>r.edges.value);for(const o of a)if(o[0]===e&&o[1]===t&&(o[2]?.output??0)===i&&(o[2]?.input??0)===s)return;r.edges.value=[...a,[e,t,{output:i,input:s}]]}function Zl(n,e){const t=Aa.get(n);if(!t)return;const i=Lt(()=>t.edges.value),s=i.filter(r=>!e(r[0],r[1],{output:r[2]?.output??0,input:r[2]?.input??0}));s.length!==i.length&&(t.edges.value=s)}function s1(n,e){const t=Td(n);return t.listeners.add(e),e(t.handle),()=>{t.listeners.delete(e)}}function r1(n){const e=Aa.get(n);return e?ls.get(e.handle)?.wireCount()??0:0}const es=new WeakMap,Jl={add(n,e){let t=es.get(n);t||es.set(n,t=new Set),t.add(e)},remove(n,e){const t=es.get(n);t&&(t.delete(e),t.size===0&&es.delete(n))},releaseAll(n){const e=es.get(n);if(e){es.delete(n);for(const t of[...e])t.unregister(n)}}},Do=new WeakMap;var Nn=class Ql{context;params;cells;latency;declaredLatency;_silencer;_ownsLatency;_constantSources=new Set;_effects=[];_graphs=[];_worklets=new Set;_watched=new Map;_settleSeq=0;_settleWaiters=new Map;_workletError=new Xl(null);workletError=Ln(this._workletError);_nativeWires=[];_disposed=!1;constructor(e,t){this.context=e,this._silencer=new GainNode(e),this._silencer.gain.value=0,this._silencer.connect(e.destination);const i=t({param:(r=>{const{bind:a}=r;if(a&&"param"in a&&a.param instanceof AudioParam){const{bind:o,...l}=r;return new as({...l,audioContext:e,audioParam:a.param,map:{to:a.map,from:a.unmap}})}if(a instanceof AudioParam){const{bind:o,...l}=r;return new as({...l,audioContext:e,audioParam:a})}return new qs(r)}),schedulableParam:r=>{const{bind:a,...o}=r;if(a)return new as({...o,audioContext:e,audioParam:a});const l=e.createConstantSource();return l.connect(this._silencer),l.start(),this._constantSources.add(l),new as({...o,audioContext:e,audioParam:l.offset})},cell:(r,a)=>new Xl(r,a),worklet:(r,a,o)=>{const l=new AudioWorkletNode(e,r,a);return this._worklets.add(l),this.watchWorklet(l,{label:r,...o}),l}});this.params=Object.freeze(i.params??{}),this.cells=Object.freeze(i.cells??{});const s="latency"in i?i.latency:void 0;this.declaredLatency=s!==void 0,this._ownsLatency=!(s instanceof qs),this.latency=s instanceof qs?s:new qs({default:s??0})}get input(){}computed(e){return Zf(e)}effect(e){const t=Lt(()=>gs(e));return this._effects.push(t),t}watchWorklet(e,t={}){this.unwatch(e);const i=t.label??"worklet",s=l=>{const c=l.message?`: ${l.message}`:"",h=new Error(`${this.constructor.name}: AudioWorkletNode "${i}" threw in process() and is silent from now on${c}`);this._workletError.value=h,console.error(h)},r=e.onprocessorerror,a=function(l){s(l),r?.call(this,l)};e.onprocessorerror=a;const o={label:i,settles:t.settles===!0,handler:a,previous:r};if(o.settles){o.onMessage=c=>{const h=c.data?.settled;typeof h=="number"&&this._settleWaiters.get(h)?.()},e.port.addEventListener("message",o.onMessage),e.port.start();let l=Do.get(this.context);l||Do.set(this.context,l=new Set),l.add(this)}return this._watched.set(e,o),e}unwatch(e){const t=this._watched.get(e);t&&(e.onprocessorerror===t.handler&&(e.onprocessorerror=t.previous),t.onMessage&&e.port.removeEventListener("message",t.onMessage),this._watched.delete(e),[...this._watched.values()].some(i=>i.settles)||Do.get(this.context)?.delete(this))}async settled(e=2e3){const t=[...this._watched].filter(([,i])=>i.settles);await Promise.all(t.map(([i,s])=>new Promise((r,a)=>{const o=++this._settleSeq,l=()=>{clearTimeout(c),this._settleWaiters.delete(o),r()},c=setTimeout(()=>{this._settleWaiters.delete(o),a(new Error(`${this.constructor.name}.settled: worklet "${s.label}" did not answer { settle: ${o} } with { settled: ${o} } within ${e} ms`))},e);this._settleWaiters.set(o,l),i.port.postMessage({settle:o})})))}defineGraph(e,t){const i=kc(e,{context:this.context,compensate:t?.compensate,owner:this});return this._graphs.push(i),i}connect(e,t=0,i=0){const s=this.constructor.name;if(this._disposed)throw new Error(`${s} is disposed.`);const r=this.output;if(!r)throw new Error(`AudioProcessor.connect: ${s} has no output`);if(e instanceof Ql&&!e.input)throw new Error(`AudioProcessor.connect: ${e.constructor.name} has no input`);return typeof AudioWorkletNode<"u"&&e instanceof AudioWorkletNode?(this._nativeWires.some(a=>a.to===e&&a.output===t&&a.input===i)||(r.connect(e,t,i),this._nativeWires.push({to:e,output:t,input:i})),e):(i1(this.context,this,e,t,i),e)}disconnect(e,t,i){const s=c=>c instanceof xn?c.node:c instanceof Ql?c.input:c instanceof as?c.audioParam:c,r=e===void 0?void 0:s(e),a=(c,h)=>t!==void 0&&h.output!==t||i!==void 0&&h.input!==i?!1:e===void 0||c===e?!0:r!==void 0&&s(c)===r;Zl(this.context,(c,h,u)=>c===this&&a(h,u));const o=this.output,l=[];for(const c of this._nativeWires)if(a(c.to,c))try{o?.disconnect(c.to,c.output,c.input)}catch{}else l.push(c);this._nativeWires=l}dispose(){if(!this._disposed){this._disposed=!0,Jl.releaseAll(this),this.disconnect(),Zl(this.context,(e,t)=>t===this);for(const e of this._graphs)e.dispose();this._graphs=[];for(const e of this._effects)e();this._effects=[];for(const e of Object.values(this.params))e.dispose();this._ownsLatency&&this.latency.dispose();for(const e of this._constantSources){try{e.stop()}catch{}e.disconnect()}this._constantSources=new Set;for(const e of[...this._watched.keys()])this.unwatch(e);for(const e of[...this._settleWaiters.values()])e();for(const e of this._worklets)e.port.onmessage=null,e.port.postMessage({dispose:!0}),e.port.close(),e.disconnect();this._worklets=new Set,this._silencer.disconnect()}}[Symbol.dispose](){this.dispose()}},a1=class extends Error{constructor(n){super(`registerWorklet: this AudioContext has no audioWorklet, so "${n}" cannot be loaded. Run in a browser with AudioWorklet support.`),this.name="WorkletUnavailableError"}};const bh=new WeakMap;function jl(n,e,t){if(!n.audioWorklet)return Promise.reject(new a1(e));let i=bh.get(n);i||(i=new Map,bh.set(n,i));let s=i.get(e);if(!s){const r=URL.createObjectURL(new Blob([t],{type:"application/javascript"}));s=n.audioWorklet.addModule(r).finally(()=>URL.revokeObjectURL(r)).catch(a=>{throw i.delete(e),a}),i.set(e,s)}return s}const zc="ar-meter-bank",$s=32,o1=30,l1=.3,c1=`class ArMeterBank extends AudioWorkletProcessor {
  constructor(options) {
    super(options);
    this.slots = new Array(options.processorOptions.slots).fill(null);
    this.alive = true;
    this.port.onmessage = (e) => {
      const m = e.data;
      if (!m) return;
      if (m.dispose) this.alive = false;
      else if (m.add !== undefined) {
        const every = Math.max(1, Math.round(sampleRate / 128 / m.rate));
        this.slots[m.add] = {
          every: every, k: 0, frames: 0, n: 0, limit: m.limit0,
          decay: Math.pow(0.1, (every * 128 / sampleRate) / m.decay),
          peak: new Float64Array(16), ss: new Float64Array(16), hold: new Float64Array(16), last: new Float32Array(48), lastN: -1,
        };
      } else if (m.remove !== undefined) this.slots[m.remove] = null;
      else if (m.limit !== undefined && this.slots[m.limit]) { this.slots[m.limit].limit = m.n; this.slots[m.limit].lastN = -1; }
    };
  }
  process(inputs) {
    const slots = this.slots;
    let out = null;
    for (let s = 0; s < slots.length; s++) {
      const st = slots[s];
      if (!st) continue;
      const inp = inputs[s];
      const nch = inp ? inp.length : 0;
      let frames = 128;
      if (nch > 0) {
        st.n = nch > st.limit ? st.limit : nch;
        for (let c = 0; c < st.n; c++) {
          const x = inp[c];
          frames = x.length;
          let pk = st.peak[c], ss = st.ss[c];
          for (let i = 0; i < frames; i++) {
            const v = x[i];
            const a = v < 0 ? -v : v;
            if (a > pk) pk = a;
            ss += v * v;
          }
          st.peak[c] = pk;
          st.ss[c] = ss;
        }
      }
      st.frames += frames;
      if (++st.k < st.every) continue;
      if (st.n === 0) { st.k = 0; st.frames = 0; continue; }
      let changed = st.n !== st.lastN;
      const row = [s, st.n];
      for (let c = 0; c < st.n; c++) {
        const p = st.peak[c];
        const r = Math.sqrt(st.ss[c] / st.frames);
        let h = st.hold[c] * st.decay;
        if (p > h) h = p;
        if (h < 1e-6) h = 0;
        st.hold[c] = h;
        st.peak[c] = 0;
        st.ss[c] = 0;
        if (Math.fround(p) !== st.last[c * 3] || Math.fround(r) !== st.last[c * 3 + 1] || Math.fround(h) !== st.last[c * 3 + 2]) changed = true;
        st.last[c * 3] = p;
        st.last[c * 3 + 1] = r;
        st.last[c * 3 + 2] = h;
        row.push(p, r, h);
      }
      st.lastN = st.n;
      st.k = 0;
      st.frames = 0;
      if (changed) (out || (out = [])).push(row);
    }
    if (out) this.port.postMessage(out);
    return this.alive;
  }
}
registerProcessor(${JSON.stringify(zc)}, ArMeterBank);
`,u1=Object.freeze({peak:0,rms:0,hold:0}),ec=new WeakSet,tc=new WeakMap;async function h1(n){ec.has(n)||(await jl(n,zc,c1),ec.add(n))}function f1(n,e){let t=tc.get(n);t||tc.set(n,t=new Map);let i=t.get(e);i||t.set(e,i=[]);let s=i.find(r=>r.free.length>0);if(!s){const r=new AudioWorkletNode(n,zc,{numberOfInputs:$s,numberOfOutputs:0,...e===0?{channelCountMode:"max"}:{channelCount:e,channelCountMode:"explicit"},channelInterpretation:"discrete",processorOptions:{slots:$s}});s={width:e,node:r,free:Array.from({length:$s},(o,l)=>$s-1-l),taps:new Map};const a=s;r.port.onmessage=o=>{$l(()=>{for(const l of o.data){const c=a.taps.get(l[0]);if(!c)continue;const h=l[1],u=[];for(let d=0;d<h;d++)u.push({peak:l[2+d*3],rms:l[3+d*3],hold:l[4+d*3]});c(u)}})},i.push(s)}return{bank:s,slot:s.free.pop()}}function d1(n,e,t){if(e.taps.delete(t),e.node.port.postMessage({remove:t}),e.free.push(t),e.free.length===$s){e.node.port.postMessage({dispose:!0}),e.node.port.onmessage=null,e.node.port.close(),e.node.disconnect();const i=tc.get(n).get(e.width);i.splice(i.indexOf(e),1)}}var p1=class extends vd{_ready;_tap;_stop;constructor(n,e,t){super(n),this._tap=e,this._stop=t;const i=this.subscribe,s=this.$;Object.defineProperty(this,"subscribe",{value:(...r)=>(this.ready,i(...r))}),Object.defineProperty(this,"$",{value:()=>(this.ready,s())})}get ready(){return this._ready??=this._tap()}get value(){return this.ready,super.value}get peak(){let n=0;for(const e of this.value)e.hold>n&&(n=e.hold);return n}get rms(){let n=0;for(const e of this.value)e.rms>n&&(n=e.rms);return n}dispose(){this._stop()}[Symbol.dispose](){this.dispose()}};function m1(n,e,t={}){const i=t.rate??o1,s=t.decay??l1;if(!Number.isFinite(i)||i<1||i>120)throw new RangeError(`meter: rate must be from 1 to 120 per second; got ${i}`);if(!Number.isFinite(s)||s<=0)throw new RangeError(`meter: decay must be a positive number of seconds; got ${s}`);if(t.voices!==void 0&&(!Number.isInteger(t.voices)||t.voices<1||t.voices>16))throw new RangeError(`meter: voices must be a whole number from 1 to 16; got ${t.voices}`);let r,a=1,o;if(e instanceof xn)r=e.node,e.voices&&(a=e.owner.voices,t.voices===void 0&&(o=e.owner));else if(e instanceof Nn){const x=e.output;if(!x)throw new Error(`meter: ${e.constructor.name} has no output to listen to`);r=x}else r=e;let l=t.voices??(o?o.activeVoices:16);a=Math.min(a,l);const c=on(Array.from({length:a},()=>u1)),h=x=>typeof e=="object"&&e instanceof xn?e.voices?Math.min(16,2**Math.ceil(Math.log2(x))):1:0;let u=!1,d,f;const m=()=>{d=f1(n,h(l));const{bank:x,slot:S}=d;x.taps.set(S,w=>{c.value=w.length>l?w.slice(0,l):w}),x.node.port.postMessage({add:S,rate:i,decay:s,limit0:l}),r.connect(x.node,0,S)},_=()=>{if(d){try{r.disconnect(d.bank.node,0,d.slot)}catch{}d1(n,d.bank,d.slot),d=void 0}},v=()=>{u||(m(),o&&(f=o.onActiveVoices(x=>{l=x,c.value.length>x&&(c.value=c.value.slice(0,x)),d&&d.bank.width!==h(x)?(_(),m()):d&&d.bank.node.port.postMessage({limit:d.slot,n:x})})))},g=()=>{if(u)return Promise.resolve();if(ec.has(n))return v(),Promise.resolve();const x=h1(n).then(v);return x.catch(()=>{}),x};return new p1(c,g,()=>{u||(u=!0,f?.(),_())})}const Ra="__voices",Eh=["window","document","navigator","localStorage","sessionStorage","location","performance","requestAnimationFrame"];function No(n,e,t){if(typeof n!="function")throw new Error(`defineModule "${t}": dsp ${e} must be a function; got ${typeof n}`);const i=Function.prototype.toString.call(n).trim();if(/\{\s*\[native code\]\s*\}$/.test(i))throw new Error(`defineModule "${t}": dsp ${e} is a native or bound function and cannot be copied into the worklet; write it as a plain function`);return/^(async\s+)?function\b/.test(i)||i.startsWith("(")||/^(async\s+)?[A-Za-z_$][\w$]*\s*=>/.test(i)||i.startsWith("class")?`(${i})`:`(function ${i})`}const Yr=n=>JSON.stringify(n),Th=1048576,g1=.005,v1=`let __fi = 0;
function __tableMake(len, init) {
  const a = new Float32Array(len);
  if (init) for (let i = 0; i < len; i++) { const v = init(i, len); a[i] = v - v === 0 ? v : 0; }
  const T = { a: a, b: null, len: len, k: 0, step: 0, fs: 0, end: 0, pend: [] };
  T.api = {
    length: len,
    read: function (ph) {
      const x = (ph - Math.floor(ph)) * len;
      let i0 = x | 0;
      const f = x - i0;
      if (i0 >= len) i0 = 0;
      const i1 = i0 + 1 === len ? 0 : i0 + 1;
      const a = T.a;
      let v = a[i0] + (a[i1] - a[i0]) * f;
      const b = T.b;
      if (b !== null) v += (b[i0] + (b[i1] - b[i0]) * f - v) * (T.k + T.step * __fi);
      return v;
    },
    at: function (n) {
      n = Math.floor(n);
      if (!(n >= 0 && n < len)) return 0;
      let v = T.a[n];
      const b = T.b;
      if (b !== null) v += (b[n] - v) * (T.k + T.step * __fi);
      return v;
    }
  };
  return T;
}
// Applies what is due at \`frame\` and returns where the table next changes (an index in the quantum): the end of a fade or the frame of a queued replace.
function __tableStep(T, frame, frame0, s, n) {
  if (T.b !== null && frame >= T.end) { T.a = T.b; T.b = null; }
  while (T.pend.length > 0 && T.pend[0].at <= frame) {
    const e = T.pend.shift();
    if (e.fade <= 0) { T.a = e.data; T.b = null; continue; }
    if (T.b !== null) { // a replace that lands mid-fade bakes the running mix first, so nothing jumps
      const m = (frame - T.fs) / (T.end - T.fs), a = T.a, b = T.b;
      for (let k = 0; k < T.len; k++) a[k] += (b[k] - a[k]) * m;
    }
    T.b = e.data; T.fs = frame; T.end = frame + e.fade;
  }
  let stop = n;
  if (T.b !== null) {
    T.step = 1 / (T.end - T.fs);
    T.k = (frame - T.fs) * T.step - T.step * s;
    if (T.end - frame0 < stop) stop = T.end - frame0;
  }
  if (T.pend.length > 0 && T.pend[0].at - frame0 < stop) stop = T.pend[0].at - frame0;
  return stop > s ? stop : s + 1;
}`;function nc(n,e){const{type:t,kernel:i}=e,s=JSON.stringify,r=[...e.params.map(d=>({name:d.key,defaultValue:d.default,minValue:d.min,maxValue:d.max,automationRate:"k-rate"})),{name:Ra,defaultValue:16,minValue:1,maxValue:16,automationRate:"k-rate"}],a=d=>e.mods.filter(f=>f.param===d),o=i.reportRate??30,l=[],c=Object.entries(i.tables??{}),h=c.length>0;l.push(i.prelude??""),h&&l.push(v1),l.push(`const __sample = ${No(i.sample,"sample",t)};`),l.push(`const __state = ${i.state?No(i.state,"state",t):"null"};`),l.push(`class __Dsp extends AudioWorkletProcessor {
  static get parameterDescriptors() { return ${s(r)}; }
  constructor(options) {
    super(options);
    const po = (options && options.processorOptions) || {};
    this.nv = po.voices > 0 ? po.voices : 1;
    this.states = [];
    this.live = [];
    for (let v = 0; v < this.nv; v++) { this.states.push(__state ? __state() : undefined); this.live.push(true); }
    this.conn = ${s(Object.fromEntries(e.inputs.map(d=>[d.key,!1])))};
    this.rep = {};
    this.repDirty = false;
    this.frame = 0;
    this.repNext = 0;
    this.repEvery = Math.max(1, Math.round(sampleRate / ${Yr(o)}));
    const self = this;
    this.io = { inputs: {}, outputs: {}, params: {}, state: undefined, sampleRate: sampleRate, connected: this.conn, voice: 0,
      report: function (o) { const r = self.rep; for (const k in o) if (r[k] !== o[k]) { r[k] = o[k]; self.repDirty = true; } } };
    this.alive = true;
${h?`    this.tabs = {};
    this.io.tables = {};
${c.map(([d,f])=>`    { const T = __tableMake(${Yr(f.length)}, ${f.init?No(f.init,`table "${d}" init`,t):"null"}); this.tabs[${s(d)}] = T; this.io.tables[${s(d)}] = T.api; }`).join(`
`)}
`:""}    this.port.postMessage({ ready: true });
    this.port.onmessage = (e) => {
      const m = e.data;
      if (!m) return;
      if (m.dispose) this.alive = false;
      if (m.connected) for (const k in m.connected) this.conn[k] = m.connected[k];
      if (m.linkSeq) this.port.postMessage({ linkAck: m.linkSeq });
${h?`      if (m.table !== undefined) {
        const T = this.tabs[m.table];
        const late = m.at !== undefined && m.at < currentFrame;
        const at = m.at === undefined || late ? currentFrame : m.at;
        if (T) {
          let k = T.pend.length;
          while (k > 0 && T.pend[k - 1].at > at) k--;
          T.pend.splice(k, 0, { at: at, fade: m.fade, data: m.data });
        }
        this.port.postMessage({ tableAck: m.seq, frame: at, late: late });
      }
`:""}
      if (m.reset) {
        for (let v = 0; v < this.nv; v++) this.states[v] = __state ? __state() : undefined;
        this.rep = {};
        this.repDirty = true;
      }
    };
  }
  process(inputs, outputs, parameters) {
    const io = this.io, ins = io.inputs, outs = io.outputs, par = io.params;
    let n = 128;
    for (let k = 0; k < outputs.length; k++) if (outputs[k][0]) { n = outputs[k][0].length; break; }
    let act = parameters[${s(Ra)}][0] | 0;
    act = act < 1 ? 1 : act > this.nv ? this.nv : act;
    // a voice that is no longer computed lets go of its state, so it starts clean when it is switched on again
    for (let v = act; v < this.nv; v++) if (this.live[v]) { this.states[v] = __state ? __state() : undefined; this.live[v] = false; }`);for(const d of e.params)d.kind==="number"&&a(d.key).length>0?l.push(`    const b_${e.params.indexOf(d)} = parameters[${s(d.key)}][0];`):l.push(`    par[${s(d.key)}] = parameters[${s(d.key)}][0];`);h&&l.push(`    let __s = 0;
    while (__s < n) {
    let __e = n;
    for (const k in this.tabs) { const e = __tableStep(this.tabs[k], currentFrame + __s, currentFrame, __s, n); if (e < __e) __e = e; }`),l.push(`    for (let v = 0; v < act; v++) {
      this.live[v] = true;
      io.state = this.states[v];
      io.voice = v;`),e.inputs.forEach((d,f)=>l.push(`      const i${f} = inputs[${f}] ? inputs[${f}][${d.voices?"v":"0"}] : undefined;`)),e.outputs.forEach((d,f)=>l.push(`      const o${f} = outputs[${f}] ? ${d.voices?`outputs[${f}][v]`:`(v === 0 ? outputs[${f}][0] : undefined)`} : undefined;`)),l.push(h?`      for (let i = __s; i < __e; i++) {
        __fi = i;`:"      for (let i = 0; i < n; i++) {");const u=new Set(e.mods.map(d=>d.port));e.inputs.forEach((d,f)=>{u.has(f)||l.push(`        ins[${s(d.key)}] = i${f} ? i${f}[i] : 0;`)});for(const d of e.params){const f=a(d.key);if(d.kind!=="number"||f.length===0)continue;const m=f.filter(S=>typeof S.depth=="number"),_=f.filter(S=>typeof S.depth!="number"),v=S=>`(i${S.port} ? i${S.port}[i] : 0)`;let g=`b_${e.params.indexOf(d)}`;for(const S of m)g+=` + ${Yr(S.depth)} * ${v(S)}`;const x=_.map(S=>`${Yr(S.depth.octaves)} * ${v(S)}`).join(" + ");l.push(`        par[${s(d.key)}] = ${_.length?`(${g}) * Math.pow(2, ${x})`:g};`)}for(const d of e.outputs)l.push(`        outs[${s(d.key)}] = 0;`);return l.push("        __sample(io);"),e.outputs.forEach((d,f)=>l.push(`        if (o${f}) o${f}[i] = outs[${s(d.key)}];`)),l.push(`      }
    }${h?`
    __s = __e;
    }`:""}
    this.frame += n;
    if (this.repDirty && this.frame >= this.repNext) {
      this.repDirty = false;
      this.repNext = this.frame + this.repEvery;
      this.port.postMessage({ state: this.rep });
    }
    return this.alive;
  }
}
registerProcessor(${s(n)}, __Dsp);`),l.join(`
`)}function _1(n,e){const t=nc(n,e),i=l=>new Proxy({},{get(){throw new ReferenceError(`${l} is not defined`)}});let s;try{s=new Function("AudioWorkletProcessor","registerProcessor","sampleRate","currentFrame",...Eh,t)}catch(l){if(l instanceof EvalError)return;throw new Error(`defineModule "${e.type}": the dsp kernel does not compile as worklet code: ${l instanceof Error?l.message:String(l)}`)}let r;class a{port={onmessage:null,postMessage(){}}}const o=l=>{const c=l instanceof Error?l.message:String(l),h=/^(\w+) is not defined/.exec(c)?.[1];throw l instanceof ReferenceError&&h?new Error(`defineModule "${e.type}": the dsp kernel uses "${h}", which does not exist inside the worklet. The kernel functions are serialised into an AudioWorklet, so they cannot use variables from the surrounding code or the page; put constants and helpers in the kernel's prelude string, or inside the function.`):l};try{if(s(a,(u,d)=>{r=d},48e3,0,...Eh.map(i)),!r)return;const l=new r({processorOptions:{voices:1,...e.kernel.options?.processorOptions??{}}}),c=()=>[new Float32Array(128)],h={[Ra]:new Float32Array([1])};for(const u of e.params)h[u.key]=new Float32Array([u.default]);l.process(e.inputs.map(c),e.outputs.map(c),h)}catch(l){l instanceof ReferenceError&&o(l)}}const Bc="ar-octaves",x1=`class ArOctaves extends AudioWorkletProcessor {
  constructor(options) {
    super(options);
    this.k = (options && options.processorOptions && options.processorOptions.octaves) || 0;
    this.alive = true;
    this.port.onmessage = (e) => { if (e.data && e.data.dispose) this.alive = false; };
  }
  process(inputs, outputs) {
    const out = outputs[0][0];
    const base = inputs[0] && inputs[0][0];
    const cv = inputs[1] && inputs[1][0];
    const k = this.k;
    for (let i = 0; i < out.length; i++) out[i] = (base ? base[i] : 0) * Math.pow(2, (cv ? cv[i] : 0) * k);
    return this.alive;
  }
}
registerProcessor(${JSON.stringify(Bc)}, ArOctaves);
`,Ah=16,Rh={number:n=>({...n,kind:"number"}),choice:n=>({...n,kind:"choice"}),toggle:n=>({...n,kind:"toggle"})},y1=n=>Object.keys(n).join(", ");function Rt(n,e){throw new Error(`defineModule "${n}": ${e}`)}const M1=n=>(n.max-n.min)/2;function S1(n){const e=n.type;if(typeof e!="string"||e==="")throw new Error('defineModule: needs a type, a non-empty string such as "vcf"');if((typeof n.title!="string"||n.title==="")&&Rt(e,"needs a title"),[n.worklet,n.build,n.dsp].filter(f=>f!==void 0).length!==1&&Rt(e,"give exactly one of worklet, build and dsp"),n.dsp){(typeof n.dsp!="object"||typeof n.dsp.sample!="function")&&Rt(e,"dsp needs a kernel with a sample function (see dsp())");for(const m of Object.keys(n.params))m.startsWith("__")&&Rt(e,`param "${m}" starts with "__", which dsp modules reserve for the library`);const f=n.dsp.reportRate;f!==void 0&&(!Number.isFinite(f)||f<1||f>120)&&Rt(e,`dsp reportRate must be from 1 to 120 per second; got ${f}`);for(const[m,_]of Object.entries(n.dsp.tables??{}))(typeof _!="object"||_===null||!Number.isInteger(_.length)||_.length<2||_.length>Th)&&Rt(e,`dsp table "${m}" needs a length that is a whole number from 2 to ${Th}; got ${String(_===null||typeof _!="object"?_:_.length)}`),_.init!==void 0&&typeof _.init!="function"&&Rt(e,`dsp table "${m}" init must be a function; got ${typeof _.init}`)}const t=Object.entries(n.params).filter(([,f])=>f.kind==="number"),i=Object.entries(n.jacks),s={type:e,title:n.title,params:{},jacks:{},paths:[]};n.description!==void 0&&(s.description=n.description);for(const[f,m]of Object.entries(n.params)){const _={kind:m.kind,label:m.label??f,default:m.default};m.kind==="number"?(_.min=m.min,_.max=m.max,m.step!==void 0&&(_.step=m.step),m.unit!==void 0&&(_.unit=m.unit),_.scale=m.scale??"linear"):m.kind==="choice"&&(_.choices=[...m.choices]),s.params[f]=_}let r=!1;const a={in:new Map,out:new Map},o={in:0,out:0};for(const[f,m]of i){const _={label:m.label??f,direction:m.direction,signal:m.signal};if(m.description!==void 0&&(_.description=m.description),m.voices===!0&&(_.voices=!0),m.copy!==void 0&&!(m.voices===!0&&m.direction==="in")&&Rt(e,`jack "${f}" has copy but is not a voices input`),m.copy===!1&&(_.copy=!1),m.kind!==void 0&&((m.signal!=="control"||m.kind!=="pitch"&&m.kind!=="gate")&&Rt(e,`jack "${f}" has kind ${JSON.stringify(m.kind)}; only a control jack takes kind "pitch" or "gate"`),_.kind=m.kind),m.moves!==void 0){m.direction!=="in"&&Rt(e,`jack "${f}" is an output and cannot move a param`),m.port!==void 0&&Rt(e,`jack "${f}" has both port and moves; a moves jack feeds a param, not a worklet port`);const v=n.params[m.moves];(!v||v.kind!=="number")&&Rt(e,`jack "${f}" moves "${m.moves}", which is not a number param; number params: ${t.map(([S])=>S).join(", ")||"(none)"}`),m.voices===!0&&!n.dsp&&Rt(e,`jack "${f}" moves "${m.moves}" and carries voices; a voices control input that moves a param needs a dsp module (per-voice params)`);const g=m.depth,x=S=>typeof S=="number"&&Number.isFinite(S);g!==void 0&&!x(g)&&!(typeof g=="object"&&g!==null&&x(g.octaves))&&Rt(e,`jack "${f}" depth must be a finite number in the param's unit, or { octaves: number }`),typeof g=="object"&&g!==null&&(n.worklet&&Rt(e,`jack "${f}" has an octave depth { octaves }, which a custom worklet module cannot apply; use a dsp or build module`),r=!0),_.moves=m.moves,_.depth=g??M1(v)}else m.depth!==void 0&&Rt(e,`jack "${f}" has a depth but moves no param`);if(n.dsp&&m.port!==void 0&&Rt(e,`a dsp module wires its jacks by order, so jack "${f}" cannot have a port`),n.dsp||n.worklet&&m.moves===void 0){const v=m.direction,g=m.port??o[v];(!Number.isInteger(g)||g<0)&&Rt(e,`jack "${f}" needs a port that is a whole number from 0; got ${g}`);const x=a[v].get(g);x!==void 0&&Rt(e,`jacks "${x}" and "${f}" both use ${v==="in"?"input":"output"} port ${g}`),a[v].set(g,f),m.port!==void 0&&(_.port=m.port),o[v]++}else m.port!==void 0&&!n.worklet&&!n.dsp&&(_.port=m.port);s.jacks[f]=_}const l=i.filter(([,f])=>f.direction==="in").map(([f])=>f),c=i.filter(([,f])=>f.direction==="out").map(([f])=>f),h=[];if(n.paths)for(const f of n.paths){const m=`path ${f.from} -> ${f.to}`;l.includes(f.from)||Rt(e,`${m}: "${f.from}" is not an input jack; inputs: ${l.join(", ")||"(none)"}`),c.includes(f.to)||Rt(e,`${m}: "${f.to}" is not an output jack; outputs: ${c.join(", ")||"(none)"}`),h.push({from:f.from,to:f.to,delays:f.delays===!0})}else for(const f of l)for(const m of c)h.push({from:f,to:m,delays:!1});s.paths=h.map(f=>({...f}));let u=n.worklet,d;if(n.dsp){const f=n.dsp,m=S=>i.filter(([,w])=>w.direction===S).map(([w,E])=>({key:w,voices:E.voices===!0})),_=Object.entries(n.params).map(([S,w])=>w.kind==="number"?{key:S,kind:"number",default:w.default,min:w.min,max:w.max}:w.kind==="choice"?{key:S,kind:"choice",default:w.choices.indexOf(w.default),min:0,max:Math.max(0,w.choices.length-1)}:{key:S,kind:"toggle",default:w.default?1:0,min:0,max:1}),v=m("in").map(S=>S.key),g=[];for(const[S,w]of i)w.moves!==void 0&&g.push({port:v.indexOf(S),param:w.moves,depth:s.jacks[S].depth});d={type:e,kernel:f,inputs:m("in"),outputs:m("out"),params:_,mods:g};const x=`ar-dsp-${e}-${w1(nc("x",d))}`;_1(x,d),u={name:x,source:nc(x,d),latency:f.latency,options:f.options}}return{definition:n,description:s,paths:h,needsLoad:u!==void 0||n.load!==void 0||r,loaded:new WeakSet,worklet:u,dspSpec:d,needsOctaves:r}}function Ch(n,e,t){const i=new GainNode(n,{channelCount:1,channelCountMode:"explicit"});if(t.push(i),e.channelCount===1)e.connect(i);else{const s=new ChannelSplitterNode(n,{numberOfOutputs:e.channelCount});e.connect(s);for(let r=0;r<e.channelCount;r++)s.connect(i,r,0);t.push(s)}return i}function w1(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return(e>>>0).toString(36)}var b1=class extends Nn{type;title;id;voices;jacks;paths;worklet;[bd]=!0;state;_state=on(Object.freeze({}));tables;_tableSent=0;_tableAcked=0;_tableWaiters=new Map;_links={};_sent=0;_acked=0;_answers=!1;_settledWaiters=[];_make;_internals;_jackList;_extraNodes;_signals;_cleanups;_activeParam;_active;_activeListeners=new Set;_built;_moduleDisposed=!1;constructor(n,e,t){const{definition:i}=e,s=i.type;if(e.needsLoad&&!e.loaded.has(n))throw new Error(`Module "${s}" is not loaded for this context: await the module class's load(context) once before constructing it (a catalog's load(context) loads every type).`);const r=t?.voices??1;if(!Number.isInteger(r)||r<1||r>Ah)throw new Error(`Module "${s}": voices must be a whole number from 1 to ${Ah}; got ${r}`);const a={},o={},l=Object.entries(i.jacks),c=[];for(const[w,E]of l){const M=new GainNode(n,E.voices===!0?{channelCount:r,channelCountMode:"explicit",channelInterpretation:"discrete"}:void 0);if(a[w]=M,E.voices===!0&&E.direction==="in"&&E.copy!==!1&&r>1){const p=new GainNode(n,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete"}),y=new ChannelMergerNode(n,{numberOfInputs:r});for(let R=0;R<r;R++)p.connect(y,0,R);y.connect(M),o[w]=p,c.push(p,y)}}const h={},u=new Map,d=[];let f;const m=[];let _,v,g,x;super(n,w=>{v=w.worklet;const E=new Map;if(e.worklet){const p=e.worklet,y=e.dspSpec!==void 0,R=l.filter(([,V])=>V.direction==="in"&&(y||V.moves===void 0)),b=l.filter(([,V])=>V.direction==="out"),C=(V,z)=>{const q=V.findIndex(([H])=>H===z);return i.jacks[z].port??q},L=V=>V.reduce((z,[q])=>Math.max(z,C(V,q)+1),0),N={numberOfInputs:L(R),numberOfOutputs:b.length===0?0:L(b),...y?{channelInterpretation:"discrete"}:{},...p.options};if(y&&(N.processorOptions={...p.options?.processorOptions,voices:r}),N.outputChannelCount===void 0&&N.numberOfOutputs>0){const V=Array(N.numberOfOutputs).fill(1);for(const[z,q]of b)q.voices===!0&&(V[C(b,z)]=r);N.outputChannelCount=V}const U=w.worklet(p.name,N);_=U;for(const[V]of R)a[V].connect(U,0,C(R,V));for(const[V]of b)U.connect(a[V],C(b,V),0);const k=V=>U.parameters.get(V);for(const V of Object.keys(i.params)){if(!y&&i.params[V].kind!=="number")continue;const z=k(V);if(!z)throw new Error(`Module "${s}": worklet "${p.name}" has no AudioParam "${V}"; its AudioParams: ${[...U.parameters.keys()].join(", ")||"(none)"}`);i.params[V].kind==="number"?E.set(V,z):u.set(V,z)}y&&(f=k(Ra),f&&(f.value=r))}else{for(const[p,y]of Object.entries(i.params)){if(y.kind!=="number")continue;const R=new ConstantSourceNode(n,{offset:0});R.start(),h[p]=R,m.push(R),E.set(p,R.offset)}for(const p of Object.keys(h))for(const[y,R]of l){if(R.moves!==p||typeof R.depth!="object")continue;const b=w.worklet(Bc,{numberOfInputs:2,numberOfOutputs:1,outputChannelCount:[1],channelCount:1,channelCountMode:"explicit",processorOptions:{octaves:R.depth.octaves}});h[p].connect(b,0,0),a[y].connect(b,0,1),h[p]=b,c.push(b)}}const M={};for(const[p,y]of Object.entries(i.params))y.kind==="number"?M[p]=w.param({default:y.default,min:y.min,max:y.max,step:y.step,label:y.label??p,unit:y.unit,scale:y.scale,smoothing:y.smoothing,bind:E.get(p)}):y.kind==="choice"?M[p]=w.param({default:y.default,choices:y.choices,label:y.label??p}):M[p]=w.param({default:y.default,label:y.label??p});for(const[p,y]of u){const R=i.params[p],b=R.kind==="choice"?C=>R.choices.indexOf(C):C=>C?1:0;d.push(M[p].subscribe(C=>{y.value=b(C)},{immediate:!0}))}for(const[p,y]of l){if(y.moves===void 0||e.dspSpec)continue;const R=e.description.jacks[p].depth;if(typeof R!="number")continue;let b=a[p];if(R!==1){const C=new GainNode(n,{gain:R});b.connect(C),c.push(C),b=C}b.connect(E.get(y.moves))}if(t?.params)for(const[p,y]of Object.entries(t.params)){const R=M[p];if(!R)throw new Error(`Module "${s}" has no param "${p}"; it has: ${y1(M)}`);const b=R.check(y);if(!b.ok)throw new Error(`Module "${s}": param "${p}": ${b.message}`);R.value=y}if(i.build){const p=R=>Ch(n,R,c),y={context:n,id:t?.id,voices:r,params:M,jacks:a,signals:h,sum:p,worklet:w.worklet};g=i.build(y)||void 0,x=g?.latency}else x=e.worklet.latency;return{params:M,latency:x}}),this.type=s,this.voices=r,this.title=i.title,this.id=t?.id,this.paths=e.paths,this.worklet=_,this.state=Ln(this._state),this.tables=this.makeTables(e),_&&(_.port.addEventListener("message",w=>{const E=w.data;E&&(E.state&&(this._state.value=Object.freeze({...E.state})),E.ready&&this.sendLinks(),E.tableAck!==void 0&&(this._tableAcked=Math.max(this._tableAcked,E.tableAck),this._tableWaiters.get(E.tableAck)?.({frame:E.frame??0,late:E.late===!0}),this._tableWaiters.delete(E.tableAck),this.releaseSettled()),E.linkAck!==void 0&&(this._answers=!0,this._acked=Math.max(this._acked,E.linkAck),this.releaseSettled()))}),_.port.start()),this._internals=e,this._make=v,this._extraNodes=c,this._signals=m,this._built=g,this._cleanups=d,this._activeParam=f,this._active=r;const S={};for(const[w,E]of l){const M=e.description.jacks[w];S[w]=new xn({name:w,label:M.label,description:M.description,direction:E.direction,signal:E.signal,moves:M.moves,depth:M.depth,port:M.port,voices:E.voices===!0,copy:E.copy,kind:E.kind,spread:o[w],node:a[w],owner:this,onLink:this.worklet&&E.direction==="in"?p=>{this._links[w]=p,this.sendLinks()}:void 0})}this.jacks=Object.freeze(S),this._jackList=Object.values(S)}get input(){return this._jackList.find(n=>n.direction==="in")?.node}get output(){return this._jackList.find(n=>n.direction==="out")?.node}createWorklet(n,e){return this._make(n,e)}sendLinks(){!this.worklet||this._moduleDisposed||this.worklet.port.postMessage({connected:{...this._links},linkSeq:++this._sent})}makeTables(n){const e=n.dspSpec?.kernel.tables??{},t={};for(const[s,r]of Object.entries(e))t[s]=Object.freeze({length:r.length,set:(a,o)=>this.setTable(s,r.length,a,o)});const i=this.type;return new Proxy(Object.freeze(t),{get(s,r){if(typeof r=="symbol"||r in s)return Reflect.get(s,r);throw new Error(`Module "${i}" has no table "${r}"; its tables: ${Object.keys(s).join(", ")||"none"}`)}})}setTable(n,e,t,i){const s=this.type;if(t.length!==e)throw new RangeError(`Module "${s}": table "${n}" takes exactly ${e} samples; got ${t.length}`);const r=i?.fade??g1;if(!Number.isFinite(r)||r<0)throw new RangeError(`Module "${s}": table "${n}" fade must be a finite number of seconds, 0 or more; got ${r}`);const a=i?.at;if(a!==void 0&&!Number.isFinite(a))throw new RangeError(`Module "${s}": table "${n}" at must be a finite context time in seconds; got ${a}`);const o=i?.transfer===!0&&t instanceof Float32Array&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength,l=o?t:Float32Array.from(t);for(let u=0;u<l.length;u++)if(!Number.isFinite(l[u]))throw new RangeError(`Module "${s}": table "${n}" has a value that is not finite at index ${u}; got ${l[u]}`);if(!this.worklet||this._moduleDisposed)return Promise.resolve({frame:0,late:!1});const c=this.context.sampleRate,h=++this._tableSent;return new Promise(u=>{this._tableWaiters.set(h,u),this.worklet.port.postMessage({table:n,data:l,at:a===void 0?void 0:Math.round(a*c),fade:Math.round(r*c),seq:h},o?[l.buffer]:[])})}releaseSettled(){if(this._acked>=this._sent&&this._tableAcked>=this._tableSent)for(const n of this._settledWaiters.splice(0))n()}settled(){return!(this.worklet&&(this._internals.dspSpec!==void 0||this._answers))||this._answers&&this._acked>=this._sent&&this._tableAcked>=this._tableSent?Promise.resolve():new Promise(n=>{this._settledWaiters.push(n),setTimeout(n,2e3)})}get activeVoices(){return this._active}set activeVoices(n){if(!Number.isInteger(n)||n<1||n>this.voices)throw new Error(`Module "${this.type}": activeVoices must be a whole number from 1 to ${this.voices}; got ${n}`);this._active=n,this._activeParam&&(this._activeParam.value=n);for(const e of[...this._activeListeners])e(n)}onActiveVoices(n){return this._activeListeners.add(n),()=>{this._activeListeners.delete(n)}}sumVoices(n){if(n.owner!==this||!n.voices)throw new Error(`Module "${this.type}": sumVoices: jack "${n.name}" does not carry voices`);return Ch(this.context,n.node,this._extraNodes)}jack(n){return Object.prototype.hasOwnProperty.call(this.jacks,n)?this.jacks[n]:void 0}describe(){const n=this._internals.description,e={};for(const[i,s]of Object.entries(n.params))e[i]={...s,value:this.params[i].value};const t={...structuredClone({...n,params:{}}),params:e,voices:this.voices};return this.id!==void 0&&(t.id=this.id),t}reset(){this.worklet?.port.postMessage({reset:!0}),this._built?.reset?.()}dispose(){if(this._moduleDisposed)return;this._moduleDisposed=!0;for(const[,e]of this._tableWaiters)e({frame:0,late:!1});this._tableWaiters.clear();const n=new Set(this._jackList);Zl(this.context,(e,t)=>n.has(e)||n.has(t)),this._built?.dispose?.();for(const e of this._cleanups)e();for(const e of this._jackList)e.node.disconnect();for(const e of this._extraNodes)e.disconnect();for(const e of this._signals){try{e.stop()}catch{}e.disconnect()}super.dispose()}};function E1(n){const e=S1(n),t=e.definition;class i extends b1{static type=t.type;static title=t.title;constructor(r,a){super(r,e,a)}static describe(){return structuredClone(e.description)}static async load(r){e.loaded.has(r)||(e.worklet&&await jl(r,e.worklet.name,e.worklet.source),e.needsOctaves&&t.build&&await jl(r,Bc,x1),t.load&&await t.load(r),e.loaded.add(r))}}return e.dspSpec&&Object.defineProperty(i,T1,{value:e.dspSpec}),i}const T1=Symbol.for("audiorective.dspSpec");var A1=class extends Error{constructor(n){super(n),this.name="EngineEnvironmentError"}},Io=class extends Error{constructor(n){super(`${n}'s path latency is unknown: it hasn't appeared in a defineGraph or a connect edge. Place it in a defineGraph — either its own processor's or the engine's — or connect it with processor.connect(...) to make its path latency known.`),this.name="LatencyUnknownError"}};function R1(){if(!(typeof AudioContext<"u"))throw new A1(typeof window>"u"?"createEngine() is client-only: this environment has no AudioContext (a server or build-time render). audiorective does not run under SSR — render the audio subtree client-only (next/dynamic with ssr: false, Astro client:only) so its modules are never evaluated on the server. See the docs guide on server-rendered frameworks.":"createEngine() found no AudioContext constructor in this environment (a DOM without Web Audio, e.g. jsdom). Pass a context explicitly — createEngine(setup, { context }) — or run in a browser.")}const C1=50,P1=500,Kr=5,L1=4e3,D1=400,N1=100,I1=3e4,U1=320,F1=.006,O1=3,k1=.05,z1=.0015,Ph=1e3,Lh=1.5;function Zr(n){const e=[...n].sort((i,s)=>i-s),t=e.length>>1;return e.length%2?e[t]:(e[t-1]+e[t])/2}var B1=class{context;graphLatency;samples=[];history=[];steps=[];lastContextTime=NaN;lastPerformanceTime=NaN;deviantRun=0;sampler;pending=new Set;constructor(n,e={}){this.context=n,this.graphLatency=e.graphLatency??(()=>0);const t=()=>this.context.state==="running"?this.startSampling():this.stopSampling();n.addEventListener?.("statechange",t),t()}get heard(){return this.heardAt(performance.now())}heardAt(n){return this.outputAt(n)-this.graphLatency()}outputAt(n){const e=this.offset();if(e!==void 0)return e+n/1e3;const t=typeof this.context.outputLatency=="number"?this.context.outputLatency:0;return this.context.currentTime-t+(n-performance.now())/1e3}performanceAt(n){const e=this.offset();if(e!==void 0)return(n+this.graphLatency()-e)*1e3;const t=typeof this.context.outputLatency=="number"?this.context.outputLatency:0;return performance.now()+(n+this.graphLatency()-(this.context.currentTime-t))*1e3}atHeard(n,e){let t;const i=()=>{t!==void 0&&clearTimeout(t),t=void 0,this.pending.delete(i)},s=()=>{const r=this.performanceAt(n)-performance.now();if(r<=Lh){i(),e();return}t=setTimeout(s,Math.max(1,r-Lh))};return this.pending.add(i),t=setTimeout(s,0),i}watch(n={}){const e=n.since??performance.now();let t;const i=()=>t??this.report(e),s=()=>{t??=this.report(e),this.pending.delete(s)};return this.pending.add(s),{get stable(){return i().stable},get reason(){return i().reason},get stats(){return i().stats},dispose:s}}dispose(){for(const n of[...this.pending])n()}startSampling(){if(this.sampler!==void 0)return;const n=new WeakRef(this),e=setInterval(()=>{const t=n.deref();t?t.offset():clearInterval(e)},C1);e.unref?.(),this.sampler=e}stopSampling(){this.sampler!==void 0&&clearInterval(this.sampler),this.sampler=void 0}report(n){this.offset();const e=performance.now(),t=this.history.filter(m=>m.at>=n),i=this.steps.filter(m=>m.at>=n),s=t[0],r=t[t.length-1],a=s&&r?r.at-s.at:0;let o=0;if(a>=Ph){const m=Math.max(1,Math.min(8,t.length>>1)),_=t.slice(0,m),v=t.slice(-m),g=(Dh(v.map(x=>x.at))-Dh(_.map(x=>x.at)))/1e3;g>0&&(o=Math.abs(Zr(v.map(x=>x.offset))-Zr(_.map(x=>x.offset)))/g)}let l=0;if(t.length>=Kr){const m=t.map(_=>_.offset).sort((_,v)=>_-v);l=m[Math.floor(.9*(m.length-1))]-m[Math.floor(.1*(m.length-1))]}const c=i[i.length-1],h={pairs:t.length,duration:a/1e3,spread:l,step:i.reduce((m,_)=>Math.max(m,_.size),0),slew:o,sinceStep:c?(e-c.at)/1e3:Number.POSITIVE_INFINITY},u=m=>(m*1e3).toFixed(1);let d=!1,f;return this.context.state!=="running"?f=`context is not running (${this.context.state})`:c?f=`stepped ${u(h.step)} ms, ${h.sinceStep.toFixed(1)} s ago`:o>z1?f=`slewing ${u(o)} ms per second`:(d=!0,f=this.samples.length===0?"no output timestamp pair (the map reads currentTime minus outputLatency)":a<Ph?`steady so far: no step in ${h.duration.toFixed(1)} s (a slew needs 1 s to show)`:`steady: spread ${u(l)} ms, slew ${u(o)} ms per second over ${h.duration.toFixed(1)} s`),{stable:d,reason:f,stats:h}}offset(){const n=this.context.getOutputTimestamp?.(),e=performance.now();if(n&&typeof n.contextTime=="number"&&typeof n.performanceTime=="number"&&Number.isFinite(n.contextTime)&&Number.isFinite(n.performanceTime)&&n.contextTime>0&&n.performanceTime>0&&(n.contextTime!==this.lastContextTime||n.performanceTime!==this.lastPerformanceTime)&&(this.lastContextTime=n.contextTime,this.lastPerformanceTime=n.performanceTime,this.add({at:e,offset:n.contextTime-n.performanceTime/1e3})),this.samples.length===0)return;const t=this.samples.filter(i=>e-i.at<=P1);return Zr((t.length>=Kr?t:this.samples.slice(-1)).map(i=>i.offset))}add(n){const e=this.samples.slice(-21);if(e.length>=Kr){const r=Zr(e.map(l=>l.offset));Math.abs(n.offset-r)>F1?this.deviantRun++:this.deviantRun=0;const a=Math.abs(n.offset-r),o=a>k1;(this.deviantRun>=O1||o)&&(this.samples=o?[]:this.samples.slice(-2),this.steps.push({at:n.at,size:a}),this.deviantRun=0)}this.samples.push(n);const t=this.history[this.history.length-1];(!t||n.at-t.at>=N1)&&this.history.push(n);const i=n.at-I1;for(;this.history.length>U1||this.history.length>0&&this.history[0].at<i;)this.history.shift();for(;this.steps.length>0&&this.steps[0].at<i;)this.steps.shift();const s=n.at-L1;for(;this.samples.length>D1||this.samples.length>Kr&&this.samples[0].at<s;)this.samples.shift()}};function Dh(n){let e=0;for(const t of n)e+=t;return e/n.length}const Nh=new WeakMap;function G1(n,e){let t=Nh.get(n);return t?e?.graphLatency&&(t.graphLatency=e.graphLatency):(t=new B1(n,e),Nh.set(n,t)),t}const H1=["click","keydown","touchstart"];function Ad(n){const e=Xs.get(n);if(!e||e.size===0)throw new Io(n.constructor.name);let t,i=!1;for(const[s,{owner:r,sink:a}]of e){if(!s.reaches(n,a))continue;let o;try{o=s.arrivalOf(a)-s.arrivalOf(n)}catch(h){if(!(h instanceof Fc))throw h;continue}if(o<0)continue;let l;if(r)try{l=o+Ad(r)}catch(h){if(!(h instanceof Io))throw h;continue}else l=o;const c=r===void 0;(t===void 0||c&&!i||c===i&&l>t)&&(t=l,i=c)}if(t===void 0||t<0)throw new Io(n.constructor.name);return t}var V1=class{_context;_processors=[];_stateCell=on("suspended");state=Ln(this._stateCell);_waiters=[];_ownsContext;_onStateChange;_cachedPromise=null;_heldSuspended=!1;_disposed=!1;_abortSignal;_onAbort=()=>this.dispose();_stopWatchingConnections;_graphs=[];_keyeds=new Set;_meters=new Set;_time;_graphLatency=new Map;_latencyCell=on(0);latency=Ln(this._latencyCell);constructor(n,e){n===void 0&&R1(),this._ownsContext=n===void 0,this._context=n??new AudioContext,this._stateCell.value=this._contextState(),this._onStateChange=()=>this._syncState(),this._context.addEventListener("statechange",this._onStateChange);const t={};this._stopWatchingConnections=s1(this._context,i=>this._recordSolve(t,i)),this._abortSignal=e?.signal,this.time,this._abortSignal?.aborted?this.dispose():this._abortSignal?.addEventListener("abort",this._onAbort,{once:!0})}_contextState(){const n=this._context.state;return n==="running"||n==="closed"?n:"suspended"}_peek(){return Lt(()=>this._stateCell.value)}_syncState(){this._disposed||this._setState(this._contextState())}_rejectWaiters(){this._cachedPromise=null;const n=this._waiters;this._waiters=[];const e=new Error("AudioEngine disposed before it became ready");for(const t of n)t.reject(e)}_setState(n){if(this._stateCell.value=n,n==="closed"&&this._rejectWaiters(),n==="running"){this._cachedPromise=null;const e=this._waiters;this._waiters=[];for(const t of e)t.resolve()}}_recordSolve(n,e){try{this._graphLatency.set(n,e.arrivalOf(this._context.destination))}catch(t){if(!(t instanceof Fc))throw t;this._graphLatency.delete(n)}this._recomputeLatency()}get context(){return this._context}get time(){return this._time??=G1(this._context,{graphLatency:()=>this._latencyCell.value/this._context.sampleRate})}defineGraph(n,e){const t={},i=kc(n,{...e,context:this._context,onSolve:a=>{this._recordSolve(t,a),e?.onSolve?.(a)}}),s={dispose:()=>{i.dispose(),this._graphLatency.delete(t),this._recomputeLatency();const a=this._graphs.indexOf(s);a!==-1&&this._graphs.splice(a,1)},arrivalOf:a=>i.arrivalOf(a),snapshot:()=>i.snapshot(),idOf:a=>i.idOf(a),reaches:(a,o)=>i.reaches(a,o),check:(a,o)=>i.check(a,o),refused:i.refused},r=ls.get(i);return r&&ls.set(s,r),this._graphs.push(s),this._disposed&&s.dispose(),s}_recomputeLatency(){let n=0;for(const e of this._graphLatency.values())e>n&&(n=e);this._latencyCell.value=n}meter(n,e){this._assertLive();const t=m1(this._context,n,e);this._meters.add(t);const i=t.dispose.bind(t);return t.dispose=()=>{this._meters.delete(t),i()},t}resources(){let n=r1(this._context);for(const e of this._graphs)n+=ls.get(e)?.wireCount()??0;return{processors:this._processors.length,edges:n}}keyed(n,e){this._assertLive();const t=on(new Map);let i=new Map;const s=new Map;let r=!1;const a=f=>{let m=0;for(const _ of this._graphs)m=Math.max(m,ls.get(_)?.busyUntil(f)??0);return m},o=f=>{if(this._context.state==="closed"||a(f)<=this._context.currentTime)return f.dispose();const m=()=>{const _=a(f);this._disposed||this._context.state==="closed"||_<=this._context.currentTime?(s.delete(f),f.dispose()):s.set(f,setTimeout(m,Math.min(50,Math.max(1,(_-this._context.currentTime)*1e3+5))))};s.set(f,setTimeout(m,1))},l=f=>{const m=new Map;for(const g of f){const x=e.key(g);if(m.has(x))throw new Error(`AudioEngine.keyed: two items have the key "${x}"; keys must be unique`);let S=i.get(x);S===void 0&&(S=e.create(g),S instanceof Nn&&this.register(S)),m.set(x,S)}const _=[...i].filter(([g])=>!m.has(g)).map(([,g])=>g),v=m.size===i.size&&[...m].every(([g,x],S)=>[...i][S]?.[0]===g&&i.get(g)===x);i=m,v||(t.value=m);for(const g of _)o(g)};let c,h=!0;const u=Lt(()=>gs(()=>{if(r)return;const f=n();Lt(()=>{try{l(f)}catch(m){if(!h)throw m;c=m}})}));h=!1;const d={get:f=>t.value.get(f),values:()=>[...t.value.values()],dispose:()=>{if(r)return;r=!0,u(),this._keyeds.delete(d);for(const[m,_]of s)clearTimeout(_),m.dispose();s.clear();const f=[...i.values()];i=new Map,t.value=new Map;for(const m of f)m.dispose()}};if(this._keyeds.add(d),c!==void 0)throw d.dispose(),c;return d}getPathLatency(n){return Ad(n)}untilReady(){const n=this._peek();return n==="running"?Promise.resolve():n==="closed"?Promise.reject(new Error("AudioEngine disposed before it became ready")):(this._cachedPromise??=new Promise((e,t)=>{this._waiters.push({resolve:e,reject:t})}),this._cachedPromise)}_assertLive(){if(this._disposed)throw new DOMException("AudioEngine is disposed.","InvalidStateError")}async suspend(){this._assertLive(),this._heldSuspended=!0,this._context.state==="running"&&await this._context.suspend(),!(this._disposed||this._peek()==="closed")&&this._setState("suspended")}async resume(){this._assertLive(),this._heldSuspended=!1,this._context.state!=="running"&&await this._context.resume(),!(this._disposed||this._peek()==="closed")&&this._setState("running")}register(n){return this._disposed?n.dispose():this._processors.includes(n)||(this._processors.push(n),Jl.add(n,this)),n}unregister(n){const e=this._processors.indexOf(n);return e!==-1&&this._processors.splice(e,1),Jl.remove(n,this),n}autoStart(n,e){const t=e?.events??H1;let i=null;const s=()=>{if(i)return;const o=()=>{this._heldSuspended||(r(),this.resume().catch(()=>{}))};for(const l of t)n.addEventListener(l,o);i=()=>{for(const l of t)n.removeEventListener(l,o);i=null}},r=()=>{i?.()},a=gs(()=>{const o=this._stateCell.value;if(o==="closed"){r();return}o!=="running"?s():r()});return()=>{a(),r()}}dispose(){if(this._disposed)return;this._disposed=!0,this._abortSignal?.removeEventListener("abort",this._onAbort),this._stopWatchingConnections();for(const e of[...this._graphs])e.dispose();this._graphs=[],this._graphLatency.clear();for(const e of[...this._keyeds])e.dispose();this._keyeds.clear();for(const e of[...this._meters])e.dispose();this._meters.clear(),this.time.dispose();const n=this._processors;this._processors=[];for(const e of n)e.dispose();this._context.removeEventListener("statechange",this._onStateChange),this._ownsContext&&this._context.state!=="closed"&&this._context.close(),this._setState("closed")}[Symbol.dispose](){this.dispose()}};function W1(n,e){const t=new V1(e?.context,{signal:e?.signal}),i=n(t.context,{defineGraph:(s,r)=>t.defineGraph(s,r)});if("core"in i)throw new Error('createEngine: setup returned reserved key "core"');for(const s of Object.values(i))s instanceof Nn&&t.register(s);return{...i,core:t}}async function Rd(n,e){const t=await fetch(e);if(!t.ok)throw new Error(`loadAudioBuffer: failed to fetch ${e} (${t.status})`);const i=await t.arrayBuffer();return n.decodeAudioData(i)}var Uo=class{segments=[];constructor(n,e){this.param=n,this.initial=e}value(n){const e=this.segments.findLast(t=>t.start<=n);return e?n>=e.end?e.to:e.from+(e.to-e.from)*(n-e.start)/(e.end-e.start):this.initial}write(n,e,t,i){const s=this.value(e),r=this.segments.findLastIndex(a=>a.start<=n);for(r>0&&this.segments.splice(0,r);this.segments.length&&this.segments.at(-1).start>=e;)this.segments.pop();this.segments.push({start:e,end:t,from:s,to:i}),this.param.cancelAndHoldAtTime(e),t===e?this.param.setValueAtTime(i,e):(this.param.setValueAtTime(s,e),this.param.linearRampToValueAtTime(i,t))}freeze(n){this.param.cancelAndHoldAtTime(n),this.segments=this.segments.filter(t=>t.start<n);const e=this.segments.at(-1);e&&e.end>n&&(e.to=this.value(n),e.end=n)}},q1=class{pitch;gain;bend;level;constructor(n,e,t,i){this.source=n,this.output=e,this.destination=t,this.scoredPitch=i}apply(n,e,t){const i=this.source.context,s=i.currentTime,{when:r=s,ramp:a=0,gain:o,gainFactor:l,pitchCents:c}=n,h=Math.max(s,e,r);if(Number.isFinite(r)&&h>=t)return!1;const u=h+a;if(o!==void 0&&l!==void 0)throw new Error("Supply either gain or gainFactor.");const d=l===void 0?o:(this.gain?.value(h)??1)*l;if(c===void 0&&d===void 0||a<0||!Number.isFinite(u)||!Number.isFinite(r)||c!==void 0&&!Number.isFinite(Math.fround(c))||l!==void 0&&(!Number.isFinite(l)||l<0)||d!==void 0&&(!Number.isFinite(Math.fround(d))||d<0))throw new Error("Supply a finite pitchCents or nonnegative gain or gainFactor, finite when and nonnegative ramp seconds.");return c!==void 0&&(this.pitch||(this.scoredPitch?(this.bend=new ConstantSourceNode(i,{offset:0}),this.bend.connect(this.source.detune),this.bend.start(),this.pitch=new Uo(this.bend.offset,0)):this.pitch=new Uo(this.source.detune,0)),this.pitch.write(s,h,u,c),u>t&&this.pitch.freeze(t)),d!==void 0&&(this.gain||(this.level=new GainNode(i),this.output.disconnect(this.destination),this.output.connect(this.level).connect(this.destination),this.gain=new Uo(this.level.gain,1)),this.gain.write(s,h,u,d),u>t&&this.gain.freeze(t)),!0}freeze(n){this.pitch?.freeze(n),this.gain?.freeze(n)}dispose(){this.bend?.stop(),this.bend?.disconnect(),this.level?.disconnect()}};const X1='Sound needs a note name like "C4", an AudioBuffer or a sound factory function.',$1=/^([A-G])([#b]?)(-?\d+)$/,Y1={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function Cd(n){const e=$1.exec(n);if(!e)return;const t=12*(Number(e[3])+1)+Y1[e[1]]+(e[2]==="#"?1:e[2]==="b"?-1:0);return 440*Math.pow(2,(t-69)/12)}function ic(n){if(typeof n!="function"&&!(typeof n=="string"&&Cd(n)!==void 0)&&!(typeof AudioBuffer<"u"&&n instanceof AudioBuffer))throw new Error(X1)}const K1=/^([A-Ga-g])([#b]?)(-?\d+)$/,Z1={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function Fo(n){let e;if(typeof n=="number")e=n;else{const t=K1.exec(String(n));t&&(e=12*(Number(t[3])+1)+Z1[t[1].toUpperCase()]+(t[2]==="#"?1:t[2]==="b"?-1:0))}if(e===void 0||!Number.isFinite(e)||e<0||e>127)throw new Error('Note needs a MIDI number from 0 to 127 or a note name like "C4".');return e}const Ih=n=>typeof n=="object"&&n!==null&&typeof n.start=="function"&&typeof n.stop=="function",Uh=.5,J1=.004,Q1=.05,j1=.02;function Fh(n,e,t,i){n.setValueAtTime(i+e[0].value,t);for(const s of e)s.time>0&&n.linearRampToValueAtTime(i+s.value,t+s.time)}function ey(n,e,t,i){const s=(t.detune??0)!==0||!!t.expression?.pitch?.length,r=!!t.expression?.gain?.length,a=h=>{if(!r)return h;const u=new GainNode(n,{gain:0});return Fh(u.gain,t.expression.gain,t.when,0),h.connect(u),u},o=h=>{s&&Fh(h.detune,t.expression?.pitch?.length?t.expression.pitch:[{time:0,value:0}],t.when,t.detune??0)};if(typeof e=="string"){const h=new OscillatorNode(n,{type:"triangle",frequency:Cd(e)*2**(t.pitch/12)});o(h);const u=new GainNode(n);h.connect(u);const{when:d}=t,f=a(u);if(u.gain.setValueAtTime(0,d),u.gain.linearRampToValueAtTime(Uh,d+J1),!Number.isFinite(t.duration))return{output:f,sources:[h],own:void 0};const m=Math.max(t.duration,Q1);return u.gain.exponentialRampToValueAtTime(Math.max(Uh*.001,1e-5),d+m),u.gain.setValueAtTime(0,d+m+1e-4),{output:f,sources:[h],own:m+j1}}if(typeof e!="function"){const h=2**(t.pitch/12),u=new AudioBufferSourceNode(n,{buffer:e,playbackRate:h});return o(u),i.loop?(u.loop=!0,i.loop.start!==void 0&&(u.loopStart=i.loop.start),i.loop.end!==void 0&&(u.loopEnd=i.loop.end),{output:a(u),sources:[u],own:void 0,start:[i.offset,void 0]}):{output:a(u),sources:[u],own:void 0,start:[i.offset,i.span]}}const l=e(n,t);if(Ih(l))return{output:l,sources:[l],own:void 0};const c=l;if(c&&typeof c=="object"&&c.output instanceof AudioNode&&Array.isArray(c.sources)&&c.sources.length>0&&c.sources.every(Ih)){if(c.duration!==void 0&&(!Number.isFinite(c.duration)||c.duration<0))throw new Error("Sound factory duration needs finite seconds from 0.");return{output:c.output,sources:c.sources,own:c.duration}}throw new Error("Sound factory needs to return an AudioScheduledSourceNode or { output, sources } with at least one source.")}var ty=class{note;when;state=on(!0);playing=Ln(this.state);begun=on(!0);started=Ln(this.begun);gain;output;sources;velocity;release;onFree;startTimer;freed=!1;context;limit;heldEnd=1/0;explicit=null;open=0;done=!1;live;express;constructor(n,e,t,i,s,r){const a=r.hold??!0;this.onFree=r.onFree,this.context=n,this.note=r.note??null,this.when=i.when,this.release=s,this.velocity=i.velocity;const{output:o,sources:l,own:c,start:h}=ey(n,e,i,{offset:r.offset??0,span:r.span,loop:r.loop?{start:r.loopStart,end:r.loopEnd}:void 0});this.output=o,this.sources=l,this.limit=c===void 0?1/0:i.when+c,this.gain=new GainNode(n,{gain:i.velocity}),o.connect(this.gain),this.gain.connect(t),h&&(this.express=u=>{if(this.done||n.state==="closed")return!1;const d=Math.min(this.heldEnd,this.explicit??1/0);return n.currentTime>=d?!1:(this.live??=new q1(l[0],o,this.gain,!!(i.detune||i.expression?.pitch?.length)),this.live.apply(u,i.when,d))}),i.when>n.currentTime&&(this.begun.value=!1,this.awaitStart()),this.open=l.length;for(const u of l)u.addEventListener("ended",()=>this.ended(),{once:!0}),h&&u instanceof AudioBufferSourceNode?u.start(i.when,h[0],h[1]):u.start(i.when);if(c!==void 0)for(const u of l)u.stop(i.when+c);else(!h||r.loop)&&a&&Number.isFinite(i.duration)&&(this.heldEnd=i.when+Math.max(0,i.duration),this.fade())}fade(){const n=Math.min(this.heldEnd,this.explicit??1/0);if(!Number.isFinite(n))return;this.live?.freeze(n);const{gain:e}=this.gain;e.cancelScheduledValues(0),e.setValueAtTime(this.velocity,n);const t=Math.max(0,this.release());e.linearRampToValueAtTime(0,n+t);for(const i of this.sources)try{i.stop(Math.min(n+t,this.limit))}catch{}}awaitStart(){const n=Math.max(1,Math.ceil((this.when-this.context.currentTime)*1e3));this.startTimer=setTimeout(()=>{this.startTimer=void 0,!this.done&&(this.context.currentTime>=this.when?this.begun.value=!0:this.awaitStart())},n)}stop(n){if(this.done)return;const e=this.context.currentTime;if(this.explicit!==null&&this.explicit<=e)return;const t=Math.max(n??e,e);if(this.explicit=t,t<=this.when){for(const i of this.sources)try{i.stop(t)}catch{}this.cleanup(),this.finish();return}this.fade(),t<=e&&this.finish()}ended(){--this.open>0||(this.cleanup(),this.finish())}cleanup(){this.output.disconnect(),this.gain.disconnect(),!this.freed&&(this.freed=!0,this.live?.dispose(),this.onFree?.())}finish(){this.done||(this.done=!0,this.startTimer!==void 0&&clearTimeout(this.startTimer),this.startTimer=void 0,this.state.value=!1)}};function ny(n,e,t,i,s={}){if(ic(e),!Number.isFinite(i.when))throw new Error("Sound hit needs a finite time in seconds.");if(!Number.isFinite(i.velocity))throw new Error("Sound hit needs a velocity from 0 to 1.");if(!Number.isFinite(i.pitch))throw new Error("Sound hit needs finite semitones for pitch.");if(i.detune!==void 0&&!Number.isFinite(i.detune))throw new Error("Sound hit needs finite cents for detune.");for(const l of[i.expression?.pitch,i.expression?.gain,i.expression?.timbre])if(l!==void 0&&!(Array.isArray(l)&&l.every(c=>Number.isFinite(c?.time)&&c.time>=0&&Number.isFinite(c?.value))))throw new Error("Sound hit needs expression curves of finite points with times from 0.");for(const l of[s.offset,s.span])if(l!==void 0&&(!Number.isFinite(l)||l<0))throw new Error("Sound hit needs finite seconds from 0 for offset and duration.");for(const l of[s.loopStart,s.loopEnd])if(l!==void 0&&(!Number.isFinite(l)||l<0))throw new Error("Sound hit needs finite seconds from 0 for loopStart and loopEnd.");const r=s.release,a=typeof r=="function"?r:()=>r??.005,o=Math.max(i.when,n.currentTime);return new ty(n,e,t,{...i,when:o,velocity:Math.min(1,Math.max(0,i.velocity))},a,s)}var iy=class extends Nn{appliesExpression=!0;_output;_active;_held;_sound;_rootNote;_lowNote;_highNote;_polyphony;_steal;_signal;_onAbort=()=>this.dispose();_voices=[];_sustained=new Set;_released=new WeakMap;_closed=!1;constructor(n,e={}){const t=new GainNode(n,{gain:e.volume??1}),i=on(0),s=on([]);super(n,({param:r})=>({params:{volume:r({default:e.volume??1,bind:t.gain,min:0,max:1}),release:r({default:Math.max(0,e.release??.005),min:0}),sustain:r({default:!1})},cells:{activeVoices:Ln(i),heldNotes:Ln(s)}})),e.sound!==void 0&&ic(e.sound),this._output=t,this._active=i,this._held=s,this._sound=on(e.sound??null),this._rootNote=e.rootNote!==void 0?Fo(e.rootNote):60,this._lowNote=e.lowNote??0,this._highNote=e.highNote??127,this._polyphony=Math.max(1,e.polyphony??32),this._steal=e.steal??"oldest",this.effect(()=>{this.params.sustain.value||Lt(()=>this.releaseSustained())}),this._signal=e.signal,this._signal&&(this._signal.aborted?this.dispose():this._signal.addEventListener("abort",this._onAbort,{once:!0}))}get output(){return this._output}get sound(){return this._sound.value}set sound(n){n!==null&&ic(n),this._sound.value=n}trigger(n={}){return this.start(null,n.pitch??0,n)}noteOn(n,e={}){const t=Fo(n);return t<this._lowNote||t>this._highNote?null:this.start(t,t-this._rootNote+(e.pitch??0),e)}releaseSustained(){for(const n of[...this._sustained])this._sustained.delete(n),this._released.set(n,this.context.currentTime),n.stop()}noteOff(n,e){const t=Fo(n),i=e??this.context.currentTime,s=Lt(()=>this.params.sustain.value);for(const r of[...this._voices]){if(r.note!==t||this._sustained.has(r))continue;const a=this._released.get(r);if(a!==void 0){i<a&&(this._released.set(r,i),r.stop(i));continue}r.when>i||(s?this._sustained.add(r):(this._released.set(r,i),r.stop(e)))}}stopAll(n){for(const e of[...this._voices])e.stop(n)}dispose(){if(!this._closed){this._closed=!0,this._signal?.removeEventListener("abort",this._onAbort);for(const n of[...this._voices])n.stop();this._output.disconnect(),super.dispose()}}publish(){const n=this._voices.filter(t=>Lt(()=>t.started.value&&t.playing.value)),e=[...new Set(n.map(t=>t.note).filter(t=>t!==null))].sort((t,i)=>t-i);$l(()=>{this._active.value=n.length;const t=Lt(()=>this._held.value);(t.length!==e.length||t.some((i,s)=>i!==e[s]))&&(this._held.value=e)})}start(n,e,t){if(this._closed)throw new Error("Sampler is disposed.");const i=Lt(()=>this._sound.value);if(!i)return null;let s;if(this._voices.length>=this._polyphony){if(this._steal==="none")return null;s=this._voices[0]}const r=ny(this.context,i,this._output,{when:t.when??this.context.currentTime,velocity:t.velocity??1,pitch:e,duration:t.duration??1/0,...t.detune?{detune:t.detune}:{},...t.expression?{expression:t.expression}:{}},{release:()=>Lt(()=>this.params.release.value),note:n,offset:t.offset,span:t.duration,loop:t.loop,loopStart:t.loopStart,loopEnd:t.loopEnd});return $l(()=>{s&&this._voices.shift(),this._voices.push(r),r.started.subscribe(()=>this.publish());const a=r.playing.subscribe(o=>{if(o)return;a();const l=this._voices.indexOf(r);l!==-1&&this._voices.splice(l,1),this._sustained.delete(r),this.publish()});s?.stop(),this.publish()}),r}},sy=class extends Nn{_output;_baseRate;_playing;_source=null;constructor(n,e={}){const t=new GainNode(n,{gain:e.volume??1}),i=on(!1),s={};super(n,({param:r,schedulableParam:a})=>({params:{volume:r({default:e.volume??1,bind:t.gain,min:0,max:1}),rate:a({default:e.playbackRate??1}),buffer:r({default:e.buffer??null}),loop:r({default:e.loop??!1,bind:{set:o=>s.player?._applyLoop(o)}}),loopStart:r({default:e.loopStart??0,bind:{set:o=>s.player?._applyLoopStart(o)}}),loopEnd:r({default:e.loopEnd??0,bind:{set:o=>s.player?._applyLoopEnd(o)}})},cells:{isPlaying:Ln(i)}})),s.player=this,this._playing=i,this._output=t,this._baseRate=e.playbackRate??1}get output(){return this._output}get buffer(){return this.params.buffer.value}set buffer(n){this.params.buffer.value=n}start(n=this.context.currentTime,e=0){const{buffer:t,loop:i,loopStart:s,loopEnd:r}=Lt(()=>({buffer:this.params.buffer.value,loop:this.params.loop.value,loopStart:this.params.loopStart.value,loopEnd:this.params.loopEnd.value}));if(this._source||!t)return;const a=new AudioBufferSourceNode(this.context,{buffer:t,loop:i,playbackRate:this._baseRate});i&&(a.loopStart=s,a.loopEnd=r||t.duration),a.connect(this._output),a.onended=()=>{a===this._source&&this._finish()},this.params.rate.rebind(a.playbackRate,{reassert:!1}),this.params.rate.value=this._baseRate,a.start(n,e),this._source=a,this._playing.value=!0}stop(n){const e=this._source;if(e){if(n!=null&&n>this.context.currentTime){try{e.stop(n)}catch{}return}this._source=null;try{e.stop()}catch{}e.disconnect(),this._playing.value=!1}}get loop(){return this.params.loop.value}set loop(n){this.params.loop.value=n}get loopStart(){return this.params.loopStart.value}set loopStart(n){this.params.loopStart.value=n}get loopEnd(){return this.params.loopEnd.value}set loopEnd(n){this.params.loopEnd.value=n}_applyLoop(n){if(this._source&&(this._source.loop=n,n)){const{loopStart:e,loopEnd:t}=Lt(()=>({loopStart:this.params.loopStart.value,loopEnd:this.params.loopEnd.value}));this._source.loopStart=e,this._source.loopEnd=t||Lt(()=>this.params.buffer.value)?.duration||0}}_applyLoopStart(n){this._source&&(this._source.loopStart=n)}_applyLoopEnd(n){this._source&&(this._source.loopEnd=n||Lt(()=>this.params.buffer.value)?.duration||0)}dispose(){this.stop(),this._output.disconnect(),super.dispose()}_finish(){this._source?.disconnect(),this._source=null,this._playing.value=!1}};E1({type:"voice-mix",title:"Voice mix",description:"Sums the voices of a voices input into a stereo pair, spread across the stereo field.",params:{level:Rh.number({label:"Level",default:1,min:0,max:2,unit:"x"}),spread:Rh.number({label:"Spread",default:0,min:0,max:1,unit:"%"})},jacks:{in:bo.audioIn({label:"In",description:"The voices to fold down.",voices:!0}),left:bo.audioOut({label:"Left"}),right:bo.audioOut({label:"Right"})},build:({context:n,jacks:e,params:t,signals:i,voices:s,sum:r})=>{const a=new GainNode(n,{gain:0}),o=new GainNode(n,{gain:0});i.level.connect(a.gain),i.level.connect(o.gain),a.connect(e.left),o.connect(e.right);const l=[a,o];let c=()=>{};if(s===1){const h=r(e.in);h.connect(a),h.connect(o)}else{const h=new ChannelSplitterNode(n,{numberOfOutputs:s});e.in.connect(h);const u=[],d=[];for(let f=0;f<s;f++){const m=new GainNode(n),_=new GainNode(n);h.connect(m,f,0),h.connect(_,f,0),m.connect(a),_.connect(o),u.push(m),d.push(_)}l.push(h,...u,...d),c=t.spread.subscribe(f=>{for(let m=0;m<s;m++){const _=f*(2*m/(s-1)-1);u[m].gain.value=Math.min(1,1-_),d[m].gain.value=Math.min(1,1+_)}},{immediate:!0})}return{dispose:()=>{c();for(const h of l)h.disconnect()}}}});const Se={begin:0,gather:27.5,soften:29.5,light:45,surge:64,black:65.3,glass:67.5,handLight:69.8,shake:98.4,flake:113.5,shakeAgain:120,rise:124,turn:127,chamber:129},ry=[3.849,9.519,15.188,20.857,26.526],ay=[98.4,100.25,102.1,103.95,120,120.8,121.6,122.4,124],oy=.1,ly=128.52,zt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Yt=(n,e,t)=>n+(e-n)*t,kt=n=>{const e=zt(n);return e*e*(3-2*e)},Os=(n,e,t)=>kt((n-e)/t),Oh=(n,e,t)=>n<e?0:(1-zt((n-e)/t))**2;function tn(n,e){if(n<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(n<e[t][0])return Yt(e[t-1][1],e[t][1],kt((n-e[t-1][0])/(e[t][0]-e[t-1][0])));return e[e.length-1][1]}const Pd=n=>`./sounds/${n}.mp3`,kn=n=>10**(n/20),bt=W1((n,{defineGraph:e})=>{const t=new sy(n),i=(S,w=.02,E=1)=>new iy(n,{volume:Math.min(1,S),release:w,polyphony:E,steal:"none"}),s=i(1),r=i(1),a=i(1,.02,3),o=i(1),l=new GainNode(n,{gain:kn(15)}),c=Array.from({length:10},()=>i(kn(-5),.02,3)),h=Array.from({length:3},()=>i(kn(-10),1.5)),u={crack:Array.from({length:8},()=>i(kn(-7),.02,2)),break:Array.from({length:6},()=>i(kn(-5),.05,2)),water:Array.from({length:8},()=>i(kn(-9),.05,2)),shatter:Array.from({length:3},()=>i(kn(-1),.1,1))},d=(S,w,E=.05)=>Array.from({length:S},()=>i(kn(w),E,3)),f={knock:d(8,-9),litter:d(5,-11),creak:d(6,-7),ripple:d(8,-9),swirl:d(5,-9),breath:d(5,-8),stone:d(8,-7)},m=i(0,.3),_=i(kn(-5),.5),v=i(kn(-9),.6),g=Array.from({length:6},()=>i(1,.35)),x=new AnalyserNode(n,{fftSize:1024});for(const S of g)S.output.connect(x);x.connect(n.destination);for(const S of[t,s,r,a,...c,...h,...Object.values(u).flat(),...Object.values(f).flat(),_,v,m])S.output.connect(n.destination);return o.output.connect(l).connect(n.destination),{song:t,pull:s,letGo:r,fly:a,roll:o,hits:c,hum:h,glass:u,hand:f,charge:_,field:v,rustle:m,voice:g,ear:x}});let sc=null,rc=0;async function cy(n){const{song:e,pull:t,letGo:i,fly:s,roll:r,hits:a,hum:o,glass:l,hand:c,charge:h,field:u,rustle:d}=bt,f=[["bgm",_=>e.buffer=_],["mask_pull",_=>t.sound=_],["mask_release",_=>i.sound=_],["ball_fly2",_=>s.sound=_],["ball_roll",_=>r.sound=_],...a.map((_,v)=>[`collide/${v+1}`,g=>_.sound=g]),...o.map((_,v)=>[`light${v+1}`,g=>_.sound=g]),...Object.entries(l).flatMap(([_,v])=>v.map((g,x)=>[`glass/${_}${x+1}`,S=>g.sound=S])),...Object.entries(c).flatMap(([_,v])=>v.map((g,x)=>[`hand/${_}${x+1}`,S=>g.sound=S])),["hand/charge",_=>h.sound=_],["hand/field",_=>u.sound=_],["hand/rustle",_=>d.sound=_]];let m=0;await Promise.all(f.map(async([_,v])=>{try{v(await Rd(bt.core.context,Pd(_)))}catch(g){if(_==="bgm")throw g;console.warn(`no sound for ${_}`,g)}n(++m,f.length)}))}const uy=2.6;function hy(n,e){for(let t=0;t<e;t++)Rd(bt.core.context,Pd(`voice/${n+1}-${t+1}`)).then(i=>bt.voice[t].sound=i).catch(i=>console.warn(`no voice for line ${t+1}`,i))}function fy(n,e=!1){if(!e)for(const t of bt.voice)t.stopAll();bt.voice[n]?.trigger()}const dy=n=>{const e=bt.voice[n]?.sound;return e?e.duration-uy:3.4},Oo=new Float32Array(1024);function py(){bt.ear.getFloatTimeDomainData(Oo);let n=0;for(const e of Oo)n+=e*e;return Math.min(1,Math.sqrt(n/Oo.length)*7)}async function Ld(n=0,e=0){await bt.core.resume(),bt.song.stop();const t=bt.core.context.currentTime+.03,i=bt.song.params.volume;i.cancelScheduledValues(0),e?i.setValueAtTime(.03,t).linearRampToValueAtTime(.3,t+e*.5).linearRampToValueAtTime(1,t+e):i.setValueAtTime(1,t),n<ly&&bt.song.start(t,n),sc=t,rc=n}function Dd(){return sc===null?0:Math.max(rc,rc+bt.core.time.heard-sc)}const kh=new Map;function un(n,e=1,t=0){let i=Math.floor(Math.random()*(n.length-1));i>=(kh.get(n)??n.length)&&i++,kh.set(n,i),n[i].trigger({velocity:e,pitch:t})}function Jr(n){n.cells.activeVoices.value===0&&n.trigger()}const Zt=`
float h31(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 h33(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vnoise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + 1.), f.x), f.y), f.z); }
// the same noise with its slope in yzw, both from one look at the eight corners. The slope is taken in her own space, so that relief has no pixel steps in it
vec4 noised(vec3 p) { vec3 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.), du = 30. * f * f * (f * (f - 2.) + 1.);
  float a = h31(i), b = h31(i + vec3(1,0,0)), c = h31(i + vec3(0,1,0)), d = h31(i + vec3(1,1,0)), e = h31(i + vec3(0,0,1)), g = h31(i + vec3(1,0,1)), h = h31(i + vec3(0,1,1)), k = h31(i + 1.);
  float x = b - a, y = c - a, z = e - a, xy = a - b - c + d, yz = a - c - e + h, zx = a - b - e + g, w = -a + b + c - d + e - g - h + k;
  return vec4(a + x * u.x + y * u.y + z * u.z + xy * u.x * u.y + yz * u.y * u.z + zx * u.z * u.x + w * u.x * u.y * u.z, du * vec3(x + xy * u.y + zx * u.z + w * u.y * u.z, y + yz * u.z + xy * u.x + w * u.z * u.x, z + zx * u.x + yz * u.y + w * u.x * u.y)); }
vec3 dnoise(vec3 p) { return noised(p).yzw; }
vec4 fbm3d(vec3 p) { vec4 a = noised(p), b = noised(p * 2.03 + 11.7), c = noised(p * 4.1 + 23.); return vec4(.54 * a.x + .28 * b.x + .15 * c.x, .54 * a.yzw + .5684 * b.yzw + .615 * c.yzw); }
float fbm3(vec3 p) { return .54 * vnoise(p) + .28 * vnoise(p * 2.03 + 11.7) + .15 * vnoise(p * 4.1 + 23.); }
float fbm(vec3 p) { float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= .5; } return s; }
`,xi=`
uniform float uHaze, uWorldTime; uniform sampler2D uAir; uniform vec3 uBack; // the way from her to the light behind her
vec3 studio(vec3 d, float r) { // soft lights in a dark violet room
  float s = .02 + r * .55; vec3 c = mix(vec3(.010, .008, .026), vec3(.10, .08, .22), smoothstep(-.6, .9, d.y)) * (1. + r);
  float top = smoothstep(.62 - s, .62 + s, d.y) * smoothstep(-.75 - s, -.2 + s, d.z + .55); c += vec3(3.4, 3.1, 4.6) * top;
  float left = smoothstep(.55 + s, .28 - s, abs(d.y - .12)) * smoothstep(.80 - s, .90 + s, -d.x); c += vec3(1.25, .75, 2.9) * left;
  float right = smoothstep(.62 + s, .40 - s, abs(d.y - .05)) * smoothstep(.86 - s, .93 + s, d.x + d.z * .12); c += vec3(1.0, 1.7, 3.2) * right;
  float strip = smoothstep(.055 + s, .030 - s * .3, abs(d.x - .34)) * smoothstep(.75, .55, abs(d.y - .1)) * smoothstep(.1, .5, d.z); c += vec3(2.6, 2.3, 3.4) * strip * (1. - r);
  return c;
}
vec4 air_(vec3 d) { return texture2D(uAir, vec2(atan(d.x, -d.z + 1e-6) * .15915494 + .5, asin(clamp(d.y, -1., 1.)) * .31830989 + .5)); } // painted by stage/air.ts
vec3 haze(vec3 d) { return air_(d).rgb; }
vec3 world(vec3 d, float r) { vec3 night = studio(d, r); vec3 day = haze(d) + studio(d, r) * .28; return mix(night, day, uHaze); }
`,my=`
vec3 paint(vec3 d) { // backlit: hot behind her, deep violet at the edge of the picture
  float k = max(dot(d, uBack), 0.), a = atan(d.x, -d.z + 1e-4);
  float veil = fbm(d * vec3(2.1, 1.2, 2.1) + vec3(0., -uWorldTime * .025, uWorldTime * .012) + .8 * fbm(d * 3.3 + 7.)); float smoke = .45 + 1.1 * smoothstep(.28, .74, veil);
  vec3 c = vec3(.016, .010, .050) + vec3(.075, .046, .190) * smoothstep(-.7, .9, d.y) * smoke;
  c += (vec3(.17, .115, .36) * pow(k, 4.) + vec3(.34, .26, .58) * pow(k, 16.) + vec3(.40, .34, .52) * pow(k, 70.)) * (.62 + .38 * smoke);
  float shaft = .5 + .5 * sin(a * 9. + sin(a * 4. + uWorldTime * .05) * 2.); c += vec3(.40, .31, .66) * pow(shaft, 3.) * smoothstep(.05, .95, d.y) * (.35 + .65 * k);
  return c;
}
`;function Xn(n){let e=n;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const gy=()=>new fr(1,32,20),vy=Float32Array.from(Array.from({length:150},(n,e)=>{const t=1-(2*e+1)/150,i=Math.sqrt(1-t*t),s=e*2.39996323;return[Math.cos(s)*i,t,Math.sin(s)*i]}).flat()),_y=12,xy=9,yy='600 %px "Gelasio", Georgia, serif',ko="ABCDEFGHIJKLMNOPQRSTUVWXYZ,.:;?'-—",ts=8,ks=100,Gc=n=>Math.min(1,Math.max(0,n)),ns=n=>{const e=Gc(n);return e*e*(3-2*e)},zh=(n,e)=>Math.max(Math.exp(-(((Math.abs(n+.42)-5.65)/2.9)**4)-((e-8.7)/1.5)**4),.8*Math.exp(-(((n+1.1)/4.3)**4)-((e+2.9)/1.9)**4));function My(n,e,t,i,s=4400){const r=document.createElement("canvas");r.width=256,r.height=366;const a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0,256,366);const o=a.getImageData(0,0,256,366).data,l=Xn(41),c=t.length/3,h=new Float64Array(c+1),u=n,d=e;for(let v=0;v<c;v++){const[g,x,S]=[t[v*3]*3,t[v*3+1]*3,t[v*3+2]*3],w=d[g+2]>.18&&u[g+2]>0&&u[g+1]>-13;h[v+1]=h[v]+(w?Math.abs((u[x]-u[g])*(u[S+1]-u[g+1])-(u[x+1]-u[g+1])*(u[S]-u[g]))*(1+7*zh((u[g]+u[x]+u[S])/3,(u[g+1]+u[x+1]+u[S+1])/3)):0)}const f=new Float32Array(s*3),m=new Float32Array(s),_=new Float32Array(s);for(let v=0,g=0;v<s&&g<s*40;g++){const x=l()*h[c];let S=0,w=c;for(;w-S>1;){const z=S+w>>1;h[z]<=x?S=z:w=z}const[E,M,p]=[t[S*3]*3,t[S*3+1]*3,t[S*3+2]*3];let y=l(),R=l();y+R>1&&(y=1-y,R=1-R);const b=[0,1,2].map(z=>u[E+z]+(u[M+z]-u[E+z])*y+(u[p+z]-u[E+z])*R),C=(Math.min(365,Math.max(0,Math.round((20-b[1])/40*366)))*256+Math.min(255,Math.max(0,Math.round((b[0]+14)/28*256))))*4,L=Math.abs(b[0]+.5)<11.5&&b[1]<17&&b[1]>-10,N=L?(.3*o[C]+.55*o[C+1]+.15*o[C+2])/255:.33,U=zh(b[0],b[1]),k=U+(1-U)*(.34+.72*Math.max(0,-.3*d[E]+.34*d[E+1]+.89*d[E+2])),V=Gc((N*2.2-.26-.1*U)*k);l()>.05+.95*V||(f.set(b,v*3),_[v]=.95-.52*U+.25*V*(1-U),m[v++]=V)}return{at:f,light:m,size:_}}class Sy{constructor(e,t,i){this.heart=t,this.likeness=i;const s=document.createElement("canvas");s.width=s.height=1024;const r=s.getContext("2d"),a=1024/ts,o=a*.7;r.font=yy.replace("%",String(o));const l=x=>r.measureText(x).width/o,c=Xn(5),h=3.05;this.lines=e.map((x,S)=>{const w=13+S*(e.length>4?3.9:5.2),E=new xt(new Tc(w-1.9,w+2.2,64),new Af({side:en}));return E.visible=!1,{text:x,radius:w,mesh:E,caught:!1,since:0,open:0,near:0,angle:c()*6.28,way:(S%2?-1:1)*(.16-S*.012),tilt:.2,phase:S*.22}});let u=0;this.lines.forEach((x,S)=>{const w=l(x.text)+.02*x.text.length,E=Math.max(1,Math.floor(2*Math.PI*x.radius/h/(w+1.6))),M=2*Math.PI/E;u=Math.max(u,w);for(let p=0;p<E;p++){let y=0;for(const R of x.text){const b=l(R)+.02;R!==" "&&this.letters.push({line:S,copy:p,x:y+b/2-w/2,ring:p*M+(y+b/2)/(w+1.6)*M}),y+=b}}}),this.widest=u;const d=this.letters.length,f=this.n=Math.max(d,i.light.length+this.letters.filter(x=>x.copy===0).length),m=new Float32Array(f);this.at=new Float32Array(f*3),this.form=new Float32Array(f*3),this.seed=Float32Array.from({length:f*3},c);let _=0;for(const x of this.lines)for(let S=0;this.letters.filter(E=>E.line===this.lines.indexOf(x)&&E.copy===S).length;S++)for(const E of x.text)E!==" "&&(m[_++]=Math.max(0,ko.indexOf(E)));for(;_<f;_++)m[_]=Math.floor(c()*26);r.textAlign="center",r.textBaseline="alphabetic",r.fillStyle="#fff";for(let x=0;x<ko.length;x++)r.fillText(ko[x],(x%ts+.5)*a,(Math.floor(x/ts)+.5)*a+o*.34);const v=new Cf(s);v.flipY=!1,v.anisotropy=4;const g=new St;g.setAttribute("position",new et(this.at,3).setUsage(da)),g.setAttribute("aForm",new et(this.form,3).setUsage(da)),g.setAttribute("aSign",new et(m,1)),this.points=new hr(g,new mt({transparent:!0,depthWrite:!1,blending:hs,uniforms:{uSigns:{value:v},uPixel:{value:800}},vertexShader:`attribute vec3 aForm; attribute float aSign; uniform float uPixel; varying float vA, vTurn; varying vec2 vSign; void main() { vec4 mv = viewMatrix * vec4(position, 1.); gl_Position = aForm.z < .004 ? vec4(0., 0., 3., 1.) : projectionMatrix * mv; gl_PointSize = clamp(aForm.x * ${(1/.7).toFixed(3)} * uPixel / -mv.z, 2., 400.); vA = aForm.z; vTurn = aForm.y; vSign = vec2(mod(aSign, ${ts}.), floor(aSign / ${ts}.)); }`,fragmentShader:`varying float vA, vTurn; varying vec2 vSign; uniform sampler2D uSigns; void main() { vec2 q = vec2(gl_PointCoord.x - .5, .5 - gl_PointCoord.y); float c = cos(vTurn), s = sin(vTurn); q = vec2(q.x * c - q.y * s, q.x * s + q.y * c); if (max(abs(q.x), abs(q.y)) > .49) discard; vec2 u = (vSign + vec2(q.x, -q.y) + .5) / ${ts}.; float core = texture2D(uSigns, u).r, glow = textureLod(uSigns, u, 3.2).r; gl_FragColor = vec4((vec3(1.12, 1., 1.55) * core + vec3(.40, .25, 1.1) * glow * .32) * vA, 1.); }`})),this.points.frustumCulled=!1,this.points.renderOrder=6}heart;likeness;points;lines;letters=[];n;at;form;seed;widest;whole=-1;said=0;face=0;over=null;fit=1;voice=0;say=()=>{};length=()=>3.4;get reading(){return this.whole>=0}get free(){return this.reading?[]:this.lines.filter(e=>!e.caught).map(e=>e.mesh)}spot(e,t=2.2){const i=this.lines[e];return new O(Math.cos(t)*i.radius,Math.sin(t)*i.radius,0).applyMatrix4(i.mesh.matrixWorld)}pin(e,t){const i=this.lines.findIndex(r=>r.mesh===e),s=this.lines[i];!s||s.caught||this.reading||(s.caught=!0,s.since=t,this.lines.every(r=>r.caught)?this.gather(t):this.say(i,!1))}gather(e){if(!this.reading){this.whole=e,this.said=0;for(const t of this.lines)t.caught=!1,t.since=e}}begins(e){let t=2.6;for(let i=0;i<e;i++)t+=this.length(i)+.75;return t}right=new O;up=new O;to=new O;m=new nt;update(e,t,i,s){const{right:r,up:a,to:o,m:l,lines:c,at:h,form:u,seed:d}=this,f=this.whole<0?-1:e-this.whole,m=c.length,_=this.begins(m)+xy;if(f>_){this.whole=-1;for(const W of c)W.open=Math.min(W.open,1)}const v=this.whole>=0;v&&this.said<m&&f>=this.begins(this.said)&&this.say(this.said++,this.said>1),this.face=Math.min(1,Math.max(0,this.face+(v&&f<_-1.5?t/2.3:-t/1.8))),i.matrixWorld.extractBasis(r,a,o);const g=Math.tan(i.fov*Math.PI/360)*ks,x=g*i.aspect,S=i.position,w=Math.min(2.9,x*1.8/this.widest),E=w*1.5,M=this.heart.clone().sub(S).normalize(),p=S.clone().addScaledVector(M,ks/Math.max(.3,-M.dot(o))),y=this.fit=Math.min(1,x*(this.heart.distanceTo(S)/ks)*.97/(c[m-1].radius+2));c.forEach((W,te)=>{W.caught&&e-W.since>_y&&(W.caught=!1);const oe=v?f>this.begins(te)-.5&&f<_:W.caught;W.open=Gc(W.open+(oe?t/1.3:-t/1.6));const Pe=!v&&!W.caught&&this.over===W.mesh;W.near+=((Pe?1:0)-W.near)*(1-Math.exp(-t*7)),W.angle+=W.way*t*(1-.9*W.near);const X=W.tilt*Math.sin(e*.23+W.phase),re=W.tilt*Math.cos(e*.19+W.phase*1.7),de=o.clone().addScaledVector(r,X).addScaledVector(a,re).normalize(),we=a.clone().cross(de).normalize(),I=de.clone().cross(we);W.mesh.matrixAutoUpdate=!1,l.makeBasis(we.multiplyScalar(y),I.multiplyScalar(y),de).setPosition(this.heart),W.mesh.matrix.copy(l),W.mesh.matrixWorld.copy(l)});const R=.16*Math.sin(e*.4),b=Math.cos(R),C=Math.sin(R),L=g*1.02/40,N=new O,U=new O,k=new O,V=c.map(W=>{const te=new O,oe=new O,Pe=new O;return W.mesh.matrixWorld.extractBasis(te,oe,Pe),[te,oe]}),z=Math.max(...c.map(W=>ns(W.open))),q=-g*.3;let H=0;for(let W=0;W<this.n;W++){const te=d[W*3],oe=d[W*3+1],Pe=d[W*3+2],X=this.letters[W],re=X?.copy===0;let de=.9,we=0,I=0;if(X){const G=c[X.line],ae=ns((e-130.7-X.line*.45-te*.5)/2.2),J=Math.PI/2-G.angle-X.ring,ie=5+(G.radius-5)*ae,[pe,fe]=V[X.line],Ce=Math.cos(J),Re=Math.sin(J);k.set(pe.x*Ce+fe.x*Re,pe.y*Ce+fe.y*Re,pe.z*Ce+fe.z*Re),N.copy(this.heart).addScaledVector(k,ie),we=Math.atan2(k.dot(r),k.dot(a)),de=3.05*y,I=ae*(.5+.1*Math.sin(e*.7+G.phase)+.75*G.near)*(1-.82*this.face),k.copy(N).sub(S),z>0&&k.dot(a)/Math.max(1,-k.dot(o))*ks<q&&(I*=1-.88*z);const qe=ns(G.open*1.5-.5*oe);if(re){const $e=-g*.36-(X.line+(6-m)*.35)*E;k.copy(S).addScaledVector(o,-ks).addScaledVector(r,X.x*w).addScaledVector(a,$e);const rt=Math.sin(qe*Math.PI)*(4+7*Pe);N.lerp(k,qe).addScaledVector(a,rt*(te-.3)).addScaledVector(o,rt),we*=1-qe,de+=(w-de)*qe;const at=v&&this.said-1===X.line?.5*this.voice+.25:G.caught?.4*this.voice:0;I+=(1+at-I)*qe}else I*=1-ns(G.open*2)}else{const G=te*6.283+e*(.02+.03*oe),ae=38+26*oe**1.5;N.copy(this.heart).addScaledVector(r,Math.cos(G)*ae).addScaledVector(a,Math.sin(G)*ae*.92).addScaledVector(o,(Pe-.5)*30),we=Pe*6.28+e*.1*(oe-.5),de=.6+.9*Pe,I=.07*ns((e-133-3*oe)/3)*(.6+.4*Math.sin(e*.8+te*40))}if(!re&&this.face>0){const G=H++%this.likeness.light.length,ae=this.likeness.at,J=ae[G*3]+1,ie=ae[G*3+1]-3,pe=ae[G*3+2]-6,fe=ns(this.face*1.7-.7*oe),Ce=this.likeness.light[G];U.copy(p).addScaledVector(r,(J*b+pe*C)*L).addScaledVector(a,(ie+.15*Math.sin(e*1.3))*L+g*.1).addScaledVector(o,(pe*b-J*C)*L);const Re=Math.sin(fe*Math.PI)*14;N.lerp(U,fe).addScaledVector(r,Re*(te-.5)).addScaledVector(o,Re*Pe),we+=((Pe-.5)*.7-we%6.283)*fe,de+=(this.likeness.size[G]*L*1.2-de)*fe,I+=((.03+.46*Ce**1.6)*(.92+.1*Math.sin(e*3+te*50))*(1+.55*this.voice)-I)*fe}else re||H++;N.toArray(h,W*3),u[W*3]=de,u[W*3+1]=we,u[W*3+2]=I}this.points.geometry.attributes.position.needsUpdate=this.points.geometry.attributes.aForm.needsUpdate=!0,this.points.material.uniforms.uPixel.value=s}}const Bh=[["IN EVERY AGE WE CARVED A FACE","TO HOLD THE THINGS WE CHOSE TO TRUST,","FROM PRIMAL ROOT TO POST-TECH GRACE —","SHE ROSE FROM US, RETURNS TO DUST.","AND IF YOU ASK WHAT FUTURES GLEAM:","ONLY THE SAME RETURNING DREAM."],["FROM PRIMAL ROOT TO POST-TECH LIGHT","WE SHAPED HER FACE TO LEAD OUR FLIGHT,","AND ALL THE FUTURES WE PURSUE","ARE VISIONS DREAMING US ANEW."],["WHAT COMES NEXT? THE STONE REPLIES:","ANOTHER FACE, ANOTHER RISE —","FOR EVERY AGE MUST DREAM HER TRUE,","THE OLDEST VISION, EVER NEW."]],wy="https://www.facebook.com/events/1852794901530594/",zo=new O(400,280,400);class by{group=new Vn;portrait;which=Math.floor(Math.random()*Bh.length);verse;near=!1;last=0;lamps=Array.from({length:12},()=>new ht);touches=Array.from({length:5},()=>new ht);marks=0;touch(e){this.touches[this.marks++%5].set(e.x,e.y,e.z,1)}wall;constructor(e,t,i,s){for(const a of[e,t])a.wrapS=a.wrapT=Ii,a.anisotropy=16;this.wall=new mt({uniforms:{uStone:{value:e},uSlope:{value:t},uLamps:{value:this.lamps},uTouch:{value:this.touches},uTime:{value:0},uShow:{value:1},uPoem:{value:0}},side:Kt,vertexShader:"varying vec3 vP, vN; void main() { vP = position; vN = -normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vP, vN; uniform sampler2D uStone, uSlope; uniform vec4 uLamps[12], uTouch[5]; uniform float uTime, uShow, uPoem; ${Zt}
        void main() { vec3 n = normalize(vN), a = abs(n); vec3 T, B; vec2 uv; float k = 1. / 176.;
          if (a.x > .5) { T = vec3(0., 0., -n.x); B = vec3(0., 1., 0.); uv = vec2(dot(vP, T), vP.y + (n.x > 0. ? 33. : 91.)); } else if (a.z > .5) { T = vec3(n.z, 0., 0.); B = vec3(0., 1., 0.); uv = vec2(dot(vP, T) + 47., vP.y + (n.z > 0. ? 12. : 140.)); } else { T = vec3(1., 0., 0.); B = vec3(0., 0., n.y > 0. ? -1. : 1.); uv = vec2(vP.x + 20., dot(vP, B) + 60.); }
          bool floor_ = n.y > .5; vec4 st = texture2D(uStone, uv * k); vec3 sl = texture2D(uSlope, uv * k).rgb; float shade = sl.r; vec2 g = (sl.gb * 2. - 1.); // each face tells its own part of the story, and none of them starts at an edge
          vec3 m = normalize(n * sqrt(max(1. - dot(g, g), .05)) + (T * g.x + B * g.y) * 1.15); vec3 v = normalize(cameraPosition - vP);
          vec3 c = st.rgb * mix(vec3(.86, .80, 1.08), vec3(1.), .35); float damp = floor_ ? .75 : .25 * smoothstep(.45, .8, fbm(vP * vec3(.012, .03, .012))) ; float rough = mix(.55, .22, damp);
          vec3 edge = (SIZE_ * .5 - abs(vP)); float corner = 1.; vec3 e2 = max(edge, 0.); float near2 = a.x > .5 ? min(e2.y, e2.z) : a.y > .5 ? min(e2.x, e2.z) : min(e2.x, e2.y); corner = mix(.22, 1., smoothstep(0., 70., near2));
          vec3 light = vec3(.010, .008, .022); vec3 spec = vec3(0.);
          for (int i = 0; i < 12; i++) { vec4 q = uLamps[i]; vec3 L = q.xyz - vP; float d2 = dot(L, L); L *= inversesqrt(d2); float f = q.w / (1. + d2 * .00085); float d = max(dot(m, L), 0.); vec3 tint = i == 0 ? vec3(1.05, .82, 1.45) : vec3(.62, .46, 1.35); light += tint * f * d; vec3 h = normalize(L + v); spec += tint * f * pow(max(dot(m, h), 0.), mix(18., 90., damp)) * (damp * 1.2 + .06); }
          vec3 L = normalize(vec3(-20., 150., 30.) - vP); light += vec3(.30, .25, .52) * max(dot(m, L), 0.) * .10 * (floor_ ? 1.8 : 1.);
          vec3 col = c * light * shade * corner * 2.1 + spec * shade * .10 * corner; float warm = 0.; for (int i = 0; i < 5; i++) { vec3 o = vP - uTouch[i].xyz; warm += uTouch[i].w * exp(-dot(o, o) / 420.); } col += min(warm, 1.) * (vec3(1.7, 1.2, 3.6) * smoothstep(.035, .16, abs(shade - .5)) + c * vec3(.10, .08, .20)); // carving that was touched glows for a while
          gl_FragColor = vec4(col * uShow, 1.); }`.replace("SIZE_","vec3(400., 280., 400.)")});const r=new xt(new Ms(zo.x,zo.y,zo.z),this.wall);i.colorSpace=nn,this.portrait=new xt(new fr(8,64,48),new mt({uniforms:{uMap:{value:i},uTime:{value:0},uShow:{value:1},uSeen:{value:0}},vertexShader:"varying vec2 vUv; varying vec3 vN, vW; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec2 vUv; varying vec3 vN, vW; uniform sampler2D uMap; uniform float uTime, uShow, uSeen; ${Zt} void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); float f = pow(1. - max(dot(n, v), 0.), 2.6); vec3 smoke = mix(vec3(.05, .03, .12), vec3(.42, .32, .80), smoothstep(.3, .75, fbm(n * 1.6 + vec3(0., -uTime * .12, uTime * .05)))); vec2 q = vUv + (n.xy - v.xy) * .035; vec3 pic = texture2D(uMap, q).rgb; pic = mix(vec3(dot(pic, vec3(.3, .6, .1))) * vec3(.92, .82, 1.18), pic, .55); vec3 c = mix(smoke, pic * .85, uSeen * smoothstep(.0, .35, uSeen + fbm(n * 3.) - .5)) * (1.15 - .35 * f) + vec3(.55, .40, 1.15) * f * 1.5; vec3 h = normalize(normalize(vec3(-.35, .86, .5)) + v); c += vec3(.8, .75, 1.) * pow(max(dot(n, h), 0.), 120.) * 1.2; gl_FragColor = vec4(c * uShow, 1.); }`})),this.portrait.position.set(0,52,0),this.verse=new Sy(Bh[this.which],this.portrait.position,s),this.group.add(r,this.portrait,this.verse.points,...this.verse.lines.map(a=>a.mesh)),this.group.visible=!1}update(e,t,i){const s=Math.min(.05,Math.max(0,e-this.last)),r=this.verse;this.last=e;for(const h of this.touches)h.w*=Math.exp(-1.5*s);r.update(e,s,t,i);const a=this.portrait.position.y,o=Math.min(1,Math.max(0,(e-131)/3)),l=r.face;this.lamps[0].set(0,a,0,(1.75+.12*Math.sin(e*.8))*(1-.55*l));for(let h=1;h<12;h++){const u=h*2.4+e*.12,d=26+5*(h%4);this.lamps[h].set(Math.cos(u)*d,a-8+14*Math.sin(u*1.7),Math.sin(u)*d,o*(.2+.22*l*(1+r.voice)))}this.portrait.lookAt(t.position),this.portrait.rotateX(-.36),this.portrait.rotateY(-1.06+.1*Math.sin(e*.3)),this.wall.uniforms.uTime.value=e;const c=this.portrait.material.uniforms;c.uTime.value=e,c.uSeen.value+=((this.near||e>146?1:0)-c.uSeen.value)*Math.min(1,s*1.6),this.portrait.scale.setScalar(Math.max(.001,(1-l*1.6)*r.fit)),this.wall.uniforms.uShow.value=1-.62*l}}const ac=1.75,Nd="float order(vec3 p) { float eyes = exp(-dot(p.xy - vec2(-.4, 8.6), (p.xy - vec2(-.4, 8.6)) * vec2(.014, .05))) * smoothstep(4., 14., p.z); return clamp(.08 + .52 * (p.y + 16.) / 43. + .26 * (vnoise(p * .24 + 3.) - .3) + .14 * vnoise(p * .9) + .34 * eyes, .0, 1.); }",Gh="INEVERYAGEWECARVEDFACETOHLDSHPURMQBKXZJ",Hn=8;function Ey(){const n=document.createElement("canvas");n.width=n.height=1024;const e=n.getContext("2d"),t=1024/Hn;e.font=`600 ${t*.72}px "Gelasio", Georgia, serif`,e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff";for(let s=0;s<Hn*Hn;s++)e.fillText(Gh[s%Gh.length],(s%Hn+.5)*t,(Math.floor(s/Hn)+.54)*t);const i=new Cf(n);return i.flipY=!1,i}class Ty{points;constructor(e,t,i=1500){const s=Xn(29),r=new St,a=new Float32Array(i*3),o=new Float32Array(i*3),l=new Float32Array(i*4),c=e.length/3;for(let h=0;h<i;h++){let u=0;do u=Math.floor(s()*c);while(e[u*3+1]<-13);for(let d=0;d<3;d++)a[h*3+d]=e[u*3+d],o[h*3+d]=t[u*3+d];for(let d=0;d<4;d++)l[h*4+d]=s()}r.setAttribute("position",new et(a,3)),r.setAttribute("normal",new et(o,3)),r.setAttribute("aSeed",new et(l,4)),this.points=new hr(r,new mt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Da,blendSrc:er,blendDst:fs,uniforms:{uSigns:{value:Ey()},uT:{value:0},uPixel:{value:800},uHead:{value:new nt}},vertexShader:`attribute vec4 aSeed; uniform float uT, uPixel; uniform mat4 uHead; varying float vA, vTurn; varying vec2 vSign; ${Zt} ${Nd}
        vec3 at(float e, vec3 p, vec3 n) { float up = 3. * e + (9. + 17. * aSeed.x) * e * e; vec3 w = vec3(vnoise(p * .06 + e * .55) - .5, 0., vnoise(p * .06 + 31. + e * .55) - .5); return p + n * (3.5 + 7. * aSeed.y) * (1. - exp(-1.8 * e)) + vec3(0., up, 0.) + w * 30. * e; }
        void main() { float born = order(position) * ${ac.toFixed(2)}, e = uT - born, in_ = max(uT - ${(Se.chamber-Se.turn).toFixed(1)}, 0.); gl_Position = vec4(0., 0., 3., 1.); vA = 0.; if (e < 0.) return;
          vec3 p = at(e - in_, (uHead * vec4(position, 1.)).xyz, normalize(mat3(uHead) * normal)); float home = smoothstep(.0, 1., (in_ - .7 * aSeed.z) / 2.1); // in the chamber all of it is drawn into the portrait
          vec3 to = vec3(0., 52., 0.) - p; p += to * home * home + cross(normalize(to + .01), vec3(0., 1., 0.)) * sin(home * 3.1416) * 16.;
          vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = mix(1.7, 5.2, pow(aSeed.w, 2.4)) * (1. - .7 * home); gl_PointSize = clamp(s * uPixel / -mv.z, 2., 90.); vA = smoothstep(0., .10, e) * (1. - smoothstep(.80, 1., home)) * (.45 + .75 * aSeed.y) * (1. + 1.2 * exp(-e * 7.)) * smoothstep(8., 26., -mv.z); vTurn = (aSeed.z - .5) * (.5 + 1.6 * e); float k = floor(aSeed.x * ${Hn*Hn}.); vSign = vec2(mod(k, ${Hn}.), floor(k / ${Hn}.)); }`,fragmentShader:`varying float vA, vTurn; varying vec2 vSign; uniform sampler2D uSigns; void main() { vec2 q = gl_PointCoord - .5; float c = cos(vTurn), s = sin(vTurn); q = mat2(c, -s, s, c) * q * 1.25; if (max(abs(q.x), abs(q.y)) > .5 || vA < .01) discard; vec2 u = (vSign + q + .5) / ${Hn}.; float core = texture2D(uSigns, u).r, glow = textureLod(uSigns, u, 3.).r; gl_FragColor = vec4(vec3(1.0, .86, 1.42) * core * min(vA, 1.6) + vec3(.20, .12, .55) * glow * .30 * vA, min(core * vA, 1.) * .75); }`})),this.points.frustumCulled=!1,this.points.renderOrder=8,this.points.visible=!1}}const Ay=`
attribute vec3 aRest; attribute vec4 aInfo;
attribute float aShard; uniform highp sampler2D uPieces; varying vec2 vShard; uniform float uLid, uTime, uPixel;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI;
${Zt}
void main() {
  vO = normal; vec3 p = position; vR = aRest; vI = aInfo;
  float bust_ = step(.5, aInfo.z * 5.1) * step(aInfo.z * 5.1, 1.5);
  vec3 nn = normal;
  if (AGE == 0 && bust_ > .5 && aRest.z > 6.) { // the upper lid comes down over the eyeball, and the brow goes a little with it
    float sd = aRest.x > -.4 ? 1. : 0., ex = (aRest.x - mix(-4.35, 3.55, sd)) / 1.55, H = max(1. - pow(abs(ex), 2.8), 0.), yy = aRest.y - (1. - sd) * .07, w = smoothstep(20.12, 20.55, yy) * (1. - smoothstep(21.05, 22.9, yy)) * H; p.y -= 1.09 * uLid * w; p.z += .90 * uLid * w; nn = normalize(nn + vec3(0., -.35, 0.) * uLid * w); }
  if (AGE == 2) { int k = int(aShard + .5); vec4 T = texelFetch(uPieces, ivec2(0, k), 0), Q = texelFetch(uPieces, ivec2(1, k), 0); p += 2. * cross(Q.xyz, cross(Q.xyz, p) + Q.w * p) + T.xyz; nn += 2. * cross(Q.xyz, cross(Q.xyz, nn) + Q.w * nn); vShard = vec2(aShard, T.w); } // every piece where physics/shell.ts has put it
  float dist = length((viewMatrix * modelMatrix * vec4(p, 1.)).xyz); if (abs(aInfo.z * 5.1 - 3.) < .45) p += normal * max(0., dist * uPixel * .75 - .17); // rings never get thinner than the picture can hold
  vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vWN = normalize(mat3(modelMatrix) * nn);
  vec4 mv = viewMatrix * w; vP = mv.xyz; vN = normalMatrix * nn;
  gl_Position = projectionMatrix * mv;
}`,Ry=`
const vec2 EYE_L = vec2(-6.2, 9.15), EYE_R = vec2(5.85, 8.75);
uniform vec4 uBass; uniform highp sampler2D uMap; varying vec2 vShard; uniform float uShut, uLid, uCrack, uWhole; uniform float uMetal, uTime, uFlash, uAlpha, uCarved, uInner, uSeen, uField; uniform vec3 uHandLight; uniform vec2 uGaze; uniform vec3 uHandColor, uKey, uFill, uForestDim;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI; uniform float uWarm, uDusk, uSplit, uGone, uClear, uVein; uniform sampler2D uCap, uGrain, uCarve, uBehind, uSkin; uniform vec2 uScreen; uniform mat3 normalMatrix;
${Zt}
${xi}
${Nd}
const float PI = 3.14159265;
vec3 bumpN(vec3 n, vec3 p, float h, float k) { vec3 dx = dFdx(p), dy = dFdy(p); float a = dFdx(h), b = dFdy(h); vec3 r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1); vec3 g = sign(det) * (a * r1 + b * r2); return normalize(abs(det) * n - k * g); }
float ggx(float nh, float a) { float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (PI * d * d); }
vec2 cells(vec3 p) { vec3 i = floor(p), f = fract(p); float a = 8., b = 8.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), r = g + h33(i + g) - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(vec2(a, b)); }
void main() {
  float part = floor(vI.z * 5.1 + .5); bool pendant = part == 5., metal = part == 3. || pendant, eye = part == 2., inner = AGE == 3, bust = part == 1.;
  vec3 n = normalize(vN), v = normalize(-vP); if (!gl_FrontFacing) n = -n;
  // the carving lies on the front of the mask, like a drawing projected from the lens
  vec3 on = normalize(vO), cv = texture2D(uCarve, vec2((vR.x + 16.) / 32., (vR.y + 24.5) / 54.)).rgb; float cw = step(part, .5) * smoothstep(.12, .45, on.z), cut = (cv.b - .62) * cw, stud = cw * smoothstep(.70, .80, cv.b) * step(vR.y, -5.) * step(4.2, abs(vR.x + .42)); vec2 cg = (cv.rg - .5) / .085 * cw;
  vec3 cn = vec3(cg, 0.); n = normalize(n - normalMatrix * (cn - on * dot(cn, on)) * uCarved);
  float px = length(fwidth(vR)); vec3 nw = fwidth(n); float haste = min(dot(nw, nw) * .55, .20); /* where the surface turns within a pixel it is rougher, or it would sparkle */ float ao = mix(1., vI.x, .92), crease = mix(1., vI.y, .85);
  if (AGE == 0 && bust) { vec2 le = (vR.xy - vec2(vR.x > -.4 ? 3.55 : -4.35, 20.4)) / vec2(2.1, 1.7); float lit_ = smoothstep(.55, .95, uLid) * smoothstep(1., .7, length(le)) * step(6., vR.z); ao = mix(ao, .95, lit_); crease = mix(crease, .95 - .55 * smoothstep(20.95, 20.55, vR.y) * step(20.1, vR.y), lit_); }
  float ember = 0.; if (part == 4.) {
      // the casting is broken off at the neck
      float torn = vR.y + 14.5 + 4.5 * fbm3(vR * .28) + 1.2 * vnoise(vR * 1.3); torn += max(vR.z - 1., 0.) * 1.5; float cut_ = torn - 1.8 - 5. * (1. - smoothstep(.0, 1., uWhole)); if (cut_ < 0.) discard;
      if (uGone > 0.) { float left = order(vR) - uGone; if (left < 0.) discard; ember = smoothstep(.055, .0, left) + (gl_FrontFacing ? 0. : .5 * smoothstep(0., .3, uGone)); } } // and at the end she goes over into writing (letters.ts)
  vec3 toW = vec3(0.); vec3 wn, wv = normalize(cameraPosition - vW);
  mat3 iv = transpose(mat3(viewMatrix));
  vec3 col = vec3(0.); float alpha = 1.;
  // ---- ore: a block of magnetite, cut into her shape. Crystal faces catch the light one by one; only the eyes are not stone
#if AGE == 0
  {
    vec3 wg = iv * n, c = vec3(0.), L1 = normalize(vec3(-.52, .74, .60)), L2 = normalize(vec3(.94, .18, -.30)), L3 = normalize(vec3(-.88, .02, -.40)); float fine = 1. - smoothstep(.05, .24, px), mid = 1. - smoothstep(.25, .9, px);
    // the octahedra it is grown from: every cell of the crystal has its own flat face
    vec3 gp = vR * 1.05 + .5 * dnoise(vR * .7) * .4, gi = floor(gp), gf = fract(gp), gid = vec3(0.); float g1 = 9., g2 = 9.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), r = g + h33(gi + g) - gf; float d = dot(r, r); if (d < g1) { g2 = g1; g1 = d; gid = gi + g; } else if (d < g2) g2 = d; }
    float broken = smoothstep(.40, .62, fbm(vR * .17 + 2.)), seam = smoothstep(.0, .10, sqrt(g2) - sqrt(g1)); vec3 face = h33(gid + 3.) - .5; // where the skin of the block has come off, the crystals show
    vec3 dg = face * .62 * broken * mid + dnoise(vR * 1.5) * .10 * mid + dnoise(vR * 6.) * .10 * fine + dnoise(vR * 17.) * .05 * fine; vec3 m = normalize(n - normalMatrix * (dg - on * dot(dg, on))); wn = iv * m;
    float grain = vnoise(vR * 9.) * .5 + vnoise(vR * 23.) * .5, tone = h31(gid + 9.), rough = mix(.60, mix(.26, .44, tone), broken), a = min(rough * rough + haste, 1.);
    vec3 base = mix(vec3(.0052, .0050, .0062), vec3(.0118, .0112, .0135), grain) * mix(.30, 1., crease) * (1. + clamp(cut * 1.7, -.85, .6)) * mix(1., .55 + .45 * seam, broken), f0 = mix(vec3(.034, .033, .039), vec3(.19, .185, .215) * (.6 + .8 * tone), broken) * mix(.35, 1., crease);
    float rust = smoothstep(.55, .78, fbm(vR * .31 + 17.)) * (1. - broken) * smoothstep(1., .6, vI.y + .25); base = mix(base, vec3(.050, .020, .013) * (.5 + grain), rust * .55); // old weather in the hollows
    for (int i = 0; i < 3; i++) { vec3 L = i == 0 ? L1 : i == 1 ? L2 : L3, lc = i == 0 ? uKey : i == 1 ? uFill * 1.9 : uFill * 1.3, h = normalize(L + wv); float nl = max(dot(wn, L), 0.); c += (base + f0 * min(ggx(max(dot(wn, h), 0.), a), 5.) * .15) * lc * nl * ao * (i == 0 ? smoothstep(.1, .8, ao) : 1.); }
    float fr = pow(1. - max(dot(wn, wv), 0.), 5.); c += (f0 + (1. - f0) * fr * .5) * studio(reflect(-wv, wn), rough) * .13 * ao * crease + base * mix(vec3(.03, .025, .07), vec3(.22, .18, .36), wn.y * .5 + .5) * ao;
    vec3 hl = uHandLight - vW; float hd = length(hl); hl /= hd; c += (base * max(dot(wn, hl), 0.) * 1.6 + f0 * min(ggx(max(dot(wn, normalize(hl + wv)), 0.), a), 5.) * .12) * uHandColor / (1. + hd * hd * .0009) * ao;
    // what holds the iron glows a little in the cuts, and swells with the drums
    c += vec3(.060, .034, .190) * smoothstep(.05, .34, -cut) * (.10 + .9 * uField) * (.6 + .4 * sin(uTime * 1.4 - length(vR - vec3(-.4, 3.4, 10.)) * .35)) * ao;
    if (eye) { // a wet dark eye that follows the light in the visitor's hand
      float sd = vR.x > -.4 ? 1. : 0.; vec2 e0 = vec2(mix(-4.35, 3.55, sd), 20.47 + (1. - sd) * .07), q = (vR.xy - e0 - uGaze * .75) / .60; float rr = length(q), an2 = atan(q.y, q.x), iris = smoothstep(1.02, .92, rr), pupil = smoothstep(.44, .36, rr), ray = .45 + .55 * vnoise(vec3(an2 * 9., rr * 2.2, 2.)) + .3 * vnoise(vec3(an2 * 22., rr * 5., 7.));
      float exx = (vR.x - e0.x) / 1.5; vec3 white = mix(vec3(.060, .050, .056), vec3(.050, .018, .020), smoothstep(.45, 1., abs(exx)) * .8); vec3 ir = mix(vec3(.0035, .0018, .0040), vec3(.022, .010, .028), smoothstep(1., .5, rr) * ray); ir += vec3(.020, .011, .022) * smoothstep(.0, .9, -q.y) * ray * step(.4, rr) * smoothstep(1., .8, rr); vec3 e = mix(mix(white, ir, iris), vec3(.0008), pupil); e *= mix(1., .30, smoothstep(.80, 1., rr) * iris);
      float lidY = 20.99 + (1. - sd) * .07 - 1.10 * uLid * max(1. - pow(abs(exx), 4.), .4), shade = mix(.22, 1., smoothstep(.0, .42, lidY - vR.y)) * mix(.35, 1., smoothstep(1.02, .72, abs(exx)));
      vec3 en = normalize(wg); c = e * (uKey * (max(dot(en, L1), 0.) * .55 + .22) + uFill * .22 + uHandColor * .3) * shade; c += studio(reflect(-wv, en), .02) * (.010 + .5 * pow(1. - max(dot(en, wv), 0.), 5.)) * .30 * shade + uKey * (smoothstep(.20, .11, length(q - vec2(-.36, .34))) * .50 + smoothstep(.12, .05, length(q - vec2(.34, -.38))) * .07) * smoothstep(.02, .10, lidY - vR.y) + uKey * .012 * smoothstep(.10, .02, abs(vR.y - 19.98 - .06 * exx * exx)); }
    if (metal) { vec3 hg = dnoise(vR * .9) * (pendant ? .30 : .12), mm = iv * normalize(n - normalMatrix * (hg - on * dot(hg, on))); float mr = sqrt(.12 + haste); c = (pendant ? vec3(.44, .40, .47) : vec3(.26, .24, .29)) * studio(reflect(-wv, mm), mr) * (pendant ? .60 : .34) * ao + vec3(.03, .027, .035) * uKey * max(dot(mm, L1), 0.) * ao; }
    col += c * uForestDim;
  }
#endif
  // ---- rubber, as in the first release: dark plum, painted by the light that a photographed ball of it caught
#if AGE == 1
  {
    vec3 an = abs(vO) / (abs(vO.x) + abs(vO.y) + abs(vO.z) + 1e-4), x = normalize(vec3(v.z, 0., -v.x)), y = cross(v, x); float h = texture2D(uGrain, vR.yz * .24).r * an.x + texture2D(uGrain, vR.xz * .24).r * an.y + texture2D(uGrain, vR.xy * .24).r * an.z;
    vec3 c = texture2D(uCap, vec2(dot(x, n), dot(y, n)) * .495 + .5 + (h - .5) * .13).rgb * 1.55 * (.72 + .56 * h) * mix(.55, 1., crease) * (1. + clamp(cut, -.5, .3)); c = c / (1. + .16 * c * c * c) * .97; { float l = dot(c, vec3(.30, .45, .25)), hi = smoothstep(.10, .55, l); c = mix(vec3(1.34, .36, .56), vec3(1.34, .86, .80), hi) * l * mix(.78, 1.15, hi); } /* dyed: garnet in the depth, rose where the light lies */ c = min(c, .84);
    c = (1.7 * c - .5 + sqrt((.5 - 1.7 * c) * (.5 - 1.7 * c) + 1.488 * c * (1. - c))) / (12.4 * (1. - c)); // so that the print shows these very colours
    col += c;
  }
#endif
  // ---- glass, with liquid metal creeping over it
#if AGE > 1
  {
    vec3 mp = vec3(0.); float edge = 0., run = 0.;
    { // the metal is a height: its slope is taken in her space, and its border is as wide as a pixel
      vec4 sw = fbm3d(vR * .11 + vec3(0., -uTime * .045, uTime * .02)); vec3 ds = sw.yzw * .11; const vec3 K = vec3(.20, .085, .20);
      vec4 rn = fbm3d(vR * K + vec3(3., uTime * .09, 0.) + sw.x * 1.4); vec3 dr = rn.yzw * K + dot(rn.yzw, vec3(1.)) * 1.4 * ds;
      run = rn.x; edge = run + (sw.x - .5) * .35 - mix(.86, .30, uMetal); float k = clamp((edge + .01) / .095, 0., 1.); mp = .55 * 6. * k * (1. - k) / .095 * (dr + .35 * ds) + 1.5 * dr; }
    float torn_ = 0., rift = 9.;
    if (AGE == 2 && uSplit > .5) { // the triangle belongs to several pieces: here it is cut along the line where they meet
      int k = int(vShard.x + .5); vec3 x = vR + 1.1 * (vec3(vnoise(vR * .55 + 60.), vnoise(vR * .55 + 71.), vnoise(vR * .55 + 82.)) - .5) + .35 * (vec3(vnoise(vR * 2.1 + 60.), vnoise(vR * 2.1 + 71.), vnoise(vR * 2.1 + 82.)) - .5); vec3 s0 = texelFetch(uMap, ivec2(0, k), 0).xyz;
      for (int i = 1; i <= 12; i++) { vec4 s1 = texelFetch(uMap, ivec2(i, k), 0); if (s1.w < -.5) break; vec3 d = s1.xyz - s0; float b = dot((s0 + s1.xyz) * .5 - x, d) / length(d); if (b < 0.) discard; if (s1.w > .5 || vShard.y > .5) rift = min(rift, b); }
      if (rift < .035) discard; torn_ = smoothstep(.42, .0, rift); }
    float w = max(fwidth(edge) * .8, .002), cover = smoothstep(-w, w, edge); vec3 m = normalize(n - normalMatrix * (mp - on * dot(mp, on)) * 1.5); wn = iv * m; vec3 wg = iv * n; float nv = max(dot(wn, wv), 0.);
    vec3 mw = world(reflect(-wv, wn), .05 + haste); mw = mw / (1. + max(mw.r, max(mw.g, mw.b)) * .34); vec3 mc = vec3(.90, .89, .94) * mw * mix(.40, 1., ao) * (1. + clamp(cut * 1.2, -.65, .3));
    float film = nv * 3.1 + run * 2.4 + uTime * .05; vec3 rain = .5 + .5 * cos(6.2831 * (film * vec3(.85, 1., 1.18) + vec3(0., .33, .67))); mc *= mix(vec3(1.), .55 + .85 * rain, .26); mc *= mix(.35, 1., smoothstep(0., .05, edge)); // it curves away at its border
    float ng = max(dot(wg, wv), 0.), thick = 1. - ng, fr = .045 + .955 * pow(thick, 4.2);
    // what stands behind is bent by the thickness of the glass, each colour a little differently
    vec2 suv = gl_FragCoord.xy / uScreen, off = n.xy * vec2(1., uScreen.x / uScreen.y) * (.030 + .085 * thick * thick) + cg * .010; vec3 bent = vec3(texture2D(uBehind, suv - off * .92).r, texture2D(uBehind, suv - off).g, texture2D(uBehind, suv - off * 1.09).b);
    vec3 absorb = exp(-vec3(1.15, 1.45, .55) * (.18 + 2.6 * pow(thick, 1.7) + .5 * (1. - ao))); vec3 g = bent * absorb * (1. + clamp(cut * 1.2, -.55, .6)) + world(reflect(-wv, wg), .02) * fr * 1.25;
    // a few old fractures inside, seen only when one of them turns to the light
    vec3 cid = floor(vR * .16 + 3.), pl = normalize(h33(cid) - .5); float sheet = abs(dot(vR * .16 + 3. - cid - .5, pl)), flash_ = pow(max(dot(pl, normalize(normalize(vec3(-.52, .74, .60)) + wv)), 0.), 26.); g += vec3(.9, .85, 1.2) * smoothstep(.16, .0, sheet) * flash_ * 1.3;
    vec3 h1 = normalize(normalize(vec3(-.52, .74, .60)) + wv), h2 = normalize(normalize(vec3(.94, .18, -.30)) + wv); g += (vec3(1.) * min(ggx(max(dot(wg, h1), 0.), .012 + haste), 9.) * .10 + vec3(.6, .7, 1.2) * min(ggx(max(dot(wg, h2), 0.), .02 + haste), 9.) * .10) * uKey * .30 * ao;
    if (uCrack > .001 && !inner) {
      float reach = uCrack * 46., r0 = length(vR - vec3(3., -4., 12.)), grown = smoothstep(reach, reach - 12., r0 + 9. * (vnoise(vR * .2 + 5.) - .5)); vec3 cp = vR * .13 + .5 * (vec3(vnoise(vR * .3 + 60.), vnoise(vR * .3 + 71.), vnoise(vR * .3 + 82.)) - .5); vec2 ck = cells(cp); float seam = AGE == 2 ? rift * .10 : ck.y - ck.x, fw2 = fwidth(seam) + .001, line_ = smoothstep(.012 + fw2, .004, seam) * grown * 1.;
      vec3 side_ = h33(floor(cp + .5)) - .5; g *= 1. + grown * .55 * side_.x * (1. - smoothstep(0., 3., rift)); g += (vec3(.85, .80, 1.15) * (.35 + 1.6 * uBass.x) + uKey * .10) * line_; mc = mix(mc, vec3(.01, .008, .02), line_ * .85); }
    g += vec3(.80, .62, 1.0) * uKey * .035 * torn_;
    if (inner) { vec3 clear_ = g; // the head within: the skin of the first release, seen from the front; at the sides it goes over into plain skin
      vec2 fp = vR.xy, e0 = fp - (vR.x > 0. ? vec2(5.22, 8.38) : vec2(-6.07, 8.84)); fp -= vec2(1.6, 1.3) * uGaze * smoothstep(1., .32, length(e0 / vec2(2.5, 1.5))) * step(8., vR.z); // the eyes turn in their lids
      vec4 st = texture2D(uSkin, vec2((fp.x + 14.) / 28., (fp.y + 20.) / 40.)); float front = smoothstep(.02, .30, on.z) * step(1., vR.z); vec3 sk = pow(mix(vec3(.435, .318, .247), st.rgb, front * st.a), vec3(2.2)); sk *= mix(.86 + .28 * vnoise(vR * 1.3), 1., front * st.a);
      float white = smoothstep(1., .75, length(e0 / vec2(2.3, .95))) * front, lips = smoothstep(1., .7, length((vR.xy - vec2(-1.2, -2.9)) / vec2(4.1, 1.9))) * front;
      vec3 dg = dnoise(vR * 2.6) * .022 + dnoise(vR * 9.) * .012, bn = normalize(n - normalMatrix * (dg - on * dot(dg, on)));
      float bag = 0.; if (vR.z > 9.) { vec2 q = vR.xy - (vR.x > 0. ? EYE_R : EYE_L) - vec2(0., -1.9); bag = exp(-pow(length(q / vec2(3.4, 1.7)), 4.)); bn = normalize(mix(bn, normalMatrix * normalize(vec3(q.x * .10 + (vR.x > 0. ? .25 : -.25), .10, 1.)), bag * .62)); ao = mix(ao, 1., bag * .6); }
      if (white > 0.) { bn = normalize(mix(bn, normalMatrix * normalize(vec3(e0.x * .22, e0.y * .30, 1.)), white * .9)); ao = mix(ao, .9, white); }
      vec3 bm = iv * bn, K = normalize(vec3(-.52, .74, .60)), warm_ = mix(vec3(1.), vec3(1.12, .74, .62), uWarm); if (!gl_FrontFacing) sk *= .12;
      vec3 amb = world(bm, .9), key = uKey; amb = mix(vec3(dot(amb, vec3(.33))), amb, .55); key = mix(vec3(dot(key, vec3(.33))), key, .55); // her skin stays brown in violet light
      float nl = dot(bm, K), shade = mix(.16, 1., ao * ao); vec3 wrap = clamp((vec3(nl) + vec3(.42, .22, .16)) / vec3(1.42, 1.22, 1.16), 0., 1.); // the light goes a little way under it, the red the furthest
      g = pow(sk, vec3(1.22)) * (amb * .40 + key * (wrap * wrap * .34 + .012)) * shade * warm_;
      float bf = pow(1. - max(dot(bm, wv), 0.), 5.), ro = mix(mix(.40, .26, lips), .06, white), sp = min(ggx(max(dot(bm, normalize(K + wv)), 0.), ro * ro + haste), 12.); g += (.028 + .5 * bf) * (world(reflect(-wv, bm), ro) * mix(.42, .30, white) + key * sp * .16 * step(0., nl)) * mix(.2, 1., ao * ao) * (1. - .8 * bag * (1. - white)) * warm_;
      g += vec3(.9, .85, 1.) * white * smoothstep(.17, .07, length(e0 - vec2(-.28, .34) - uGaze * .4)) * .8;
      { float low = smoothstep(-6.5, -14., vR.y); g *= mix(1., mix(1., .10, low), uDusk); } // among the roots the neck goes down into the shade, with a clean edge
      g = mix(g, clear_, uClear);
      cover *= step(.001, uInner) * smoothstep(0., .4, uInner) * (vR.z > -4. ? smoothstep(.85, 1.25, length((vR.xy - vec2(-.2, -.6)) / vec2(5.4, 8.6))) : 1.) * (1. - smoothstep(6.6, 5.6, abs(vR.x + .2)) * smoothstep(-10.5, -9., vR.y) * smoothstep(1., 0., vR.y)); // it runs off her nose and mouth first, and none stands between her lips
    }
    if (metal || eye) { cover = 1.; vec3 hg = dnoise(vR * .8) * .30; vec3 hm = iv * normalize(n - normalMatrix * (hg - on * dot(hg, on))), wm = world(reflect(-wv, hm), .06 + haste); mc = vec3(.80, .74, .84) * wm / (1. + wm.b * .30) * mix(.25, 1., ao * vI.y); if (eye) mc *= .5; }
    vec3 c = mix(g, mc, cover); vec3 hl = uHandLight - vW; float hd = length(hl); c += uHandColor * (ggx(max(dot(wn, normalize(hl / hd + wv)), 0.), .16) * .030 + .05) / (1. + hd * hd * .0012);
    col = c;
  }
#endif
  col = mix(col, vec3(2.6, 1.9, 4.4), clamp(ember, 0., 1.)); { float vein = 1. - smoothstep(.0, .016, abs(fbm3(vR * .30 + 1.5 * vec3(vnoise(vR * .33 + 5.), vnoise(vR * .33 + 17.), vnoise(vR * .33 + 29.)) + 7.) - .47)); col += vec3(1.5, .95, 3.) * vein * uVein; }
  col += uFlash * vec3(.9, .82, 1.2) * (.25 + pow(1. - max(dot(n, v), 0.), 2.));
  
  if (uAlpha < .999 && h31(vec3(gl_FragCoord.xy, 1.)) > uAlpha) discard; // she gathers out of the light grain by grain
  gl_FragColor = vec4(col * alpha, alpha);
}`,Vt={uAir:{value:null},uHaze:{value:0},uWorldTime:{value:0},uBack:{value:new O(0,0,-1)},uNight:{value:0}};function Cy(){const n=e=>({value:e});return{...Vt,uMetal:n(0),uTime:n(0),uFlash:n(0),uAlpha:n(1),uCarved:n(.5),uGaze:{value:new Be},uCarve:{value:null},uSkin:{value:null},uInner:n(0),uSeen:n(1),uField:n(0),uPixel:n(.001),uLid:n(0),uShut:n(0),uPieces:{value:null},uMap:{value:null},uWhole:n(1),uCap:{value:null},uWarm:n(0),uDusk:n(0),uGone:n(0),uClear:n(0),uVein:n(0),uSplit:n(1),uGrain:{value:null},uCrack:n(0),uBass:{value:new ht},uBehind:{value:null},uScreen:{value:new Be(1,1)},uHandLight:{value:new O(0,0,60)},uHandColor:{value:new He(0,0,0)},uKey:{value:new He(3.1,2.7,4.6)},uFill:{value:new He(.9,1,2.6)},uForestDim:{value:new He(1,1,1)}}}const Bo=0,Go=1,Hh=2,Py=3;function Vh(...n){const e=Cy();return n.map(t=>new mt({defines:{AGE:t},vertexShader:Ay,fragmentShader:Ry,uniforms:e,blending:Da,blendSrc:er,blendDst:fs,blendSrcAlpha:er,blendDstAlpha:fs,transparent:!0,depthWrite:!0,side:en}))}const an=-35,Ca=`
uniform float uNight;
vec3 night(vec3 d) { float k = max(dot(d, uBack), 0.), veil = .5 + .8 * air_(d).a; float h = exp(-abs(d.y - .02) * 9.); return vec3(.0025, .002, .007) + uNight * (vec3(.030, .023, .075) + vec3(.13, .10, .27) * pow(k, 10.)) * h * veil; }
vec3 deep(vec3 d) { float k = max(dot(d, uBack), 0.); return haze(d) * mix(vec3(.20, .17, .25), vec3(1.02, .98, 1.), smoothstep(.78, .995, k)); }
vec3 air(vec3 d) { return mix(night(d), deep(d), uHaze); }`,Id=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};class Ly{pos=[];nor=[];uv=[];idx=[];stand=[];at=[0,0,0];tube(e,t,i,s,r){const a=this.pos.length/3,o=new O(1,0,.2);for(let l=0;l<=t;l++){const c=l/t,[h,u,d,f]=e(c),m=e(Math.max(0,c-.012)),_=e(c+.012),v=new O(_[0]-m[0],_[1]-m[1],_[2]-m[2]).normalize(),g=o.addScaledVector(v,-o.dot(v)).normalize(),x=v.clone().cross(g);for(let S=0;S<=i;S++){const w=S%i/i*Math.PI*2,E=f*(1+s*(Math.sin(w*2+c*9+r)*.5+Math.sin(w*3-c*15+r*2)*.35+Math.sin(c*40+r)*.2)),M=o.clone().multiplyScalar(Math.cos(w)).addScaledVector(x,Math.sin(w));this.pos.push(h+M.x*E,u+M.y*E,d+M.z*E),this.nor.push(M.x,M.y,M.z),this.uv.push(S/i*Math.max(1,Math.round(f/3.2)),l/t*11+r),this.stand.push(...this.at)}}for(let l=0;l<t;l++)for(let c=0;c<i;c++){const h=a+l*(i+1)+c,u=h+i+1;this.idx.push(h,h+1,u,u,h+1,u+1)}}parts=[];sorted(){return this.parts.map(([t,i],s)=>({far:i,own:this.idx.slice(t,this.parts[s+1]?.[0])})).sort((t,i)=>t.far-i.far).flatMap(t=>t.own)}done(){const e=new St;return e.setAttribute("position",new ct(this.pos,3)),e.setAttribute("normal",new ct(this.nor,3)),e.setAttribute("uv",new ct(this.uv,2)),e.setAttribute("aStand",new ct(this.stand,3)),e.setIndex(this.sorted()),e.computeVertexNormals(),e}}function*Dy(){const n=new Ly,e=Id(7),t=function*(i,s,r){const a=Math.hypot(i,s-110),o=a>420,l=Math.sign(i),c=26,h=(e()-.5)*2.4;n.at=[i,s,r+24],n.parts.push([n.idx.length,a]);for(let u=0;u<c;u++){const d=u/c*6.283+e()*.5,f=u%5===0?.25:1,m=r*(.09+.17*e()**1.5),_=e()*6,v=e()*6,g=e(),x=330+90*e(),S=.8+.5*e(),w=e()**2;yield,n.tube(E=>{const M=an-14+x*E**2.1,p=Math.max(0,M-an),y=1+(.9+1.3*w)*S*Math.exp(-p/19)+.5*Math.exp(-p/90),R=Math.max(0,p-110)/200,b=d+h*E+.4*Math.sin(E*7+_),C=r*.62*f*y*(1+.9*R*R);return[i+Math.cos(b)*C+5*Math.sin(p*.02+v)-l*R*R*(30+60*g),M,s+Math.sin(b)*C+5*Math.sin(p*.017+_),m*(1-.45*E)*(1+.25*Math.exp(-p/30))]},o?30:46,o?6:8,.13,u*1.7+i)}for(let u=0;u<9;u++){const d=i-l*r*(.4+2.2*e()),f=s+(e()-.5)*r*5,m=.5+1.3*e()*e(),_=e()*6,v=e()<.6?an-4:an+20+90*e();n.at=[d,f,24],n.tube(g=>{const x=v+(300-v)*g;return[d+3*Math.sin(x*.03+_),x,f+3*Math.cos(x*.024+_),m*(.7+.8*g)]},26,5,.1,u)}};for(let i=0;i<9;i++)for(const s of[-1,1]){const r=300-i*122+(e()-.5)*46;yield*t(s*(128+e()*26+Math.max(0,i-5)*-7),r,25+12*e()),i>1&&(yield*t(s*(250+e()*90),r-60,32+14*e()))}return yield,n.done()}const Ho=640;function Wh(n){const e=new St,t=new Float32Array(Ho*4*4),i=Id(3),s=new Float32Array(Ho*4);for(let o=0;o<t.length;o++)t[o]=i();for(let o=0;o<s.length;o++)s[o]=o%4;e.setAttribute("position",new et(new Float32Array(Ho*12),3)),e.setAttribute("aSeed",new et(t,4)),e.setAttribute("aWho",new et(s,1));const r=new mt({transparent:!0,depthWrite:!1,uniforms:{...Vt,uTime:{value:0},uPixel:{value:800},uDrop:{value:Array.from({length:4},()=>new ht(0,0,-99,0))}},vertexShader:`attribute vec4 aSeed; attribute float aWho; uniform float uTime, uPixel; uniform vec4 uDrop[4]; varying float vA; void main() {${n?" vec4 d = uDrop[int(aWho + .5)]; float e = uTime - d.z - aSeed.w * .10, f = abs(d.w), s_ = sign(d.w); vec3 v = vec3(s_ * (16. + 44. * aSeed.x * aSeed.x), 20. * (aSeed.y - .25), 30. * (aSeed.z - .4)) * (.5 + .7 * f); vec3 p = vec3(d.x + s_ * 7. + 5. * (aSeed.w - .5), d.y + (aSeed.y - .45) * 40., 2. + 10. * aSeed.z) + v * (e + .02) - vec3(0., 26. * e * e, 0.); vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = (.20 + .95 * pow(fract(aSeed.x * 17.3 + aSeed.y * 5.), 6.)) * step(fract(aSeed.z * 31.), .22 + .4 * f); gl_PointSize = clamp(s * uPixel / -mv.z, 0., 14.); vA = step(0., e) * step(LEVEL_, p.y) * step(.02, f) * step(.01, s) * smoothstep(1.7, 1.2, e) * clamp(s * uPixel / -mv.z, .25, 1.); } void unused() {".replace("LEVEL_",an.toFixed(1)):""} vec4 d = uDrop[int(aWho + .5)]; float e = uTime - d.z - aSeed.w * .07, a = aSeed.x * 6.2832, pow_ = d.w * (.45 + .75 * aSeed.y * aSeed.y); vec3 v = vec3(cos(a) * (9. + 13. * aSeed.z), 52. * (.35 + .65 * aSeed.w), sin(a) * (9. + 13. * aSeed.z)) * pow_; vec3 p = vec3(d.x, ${an.toFixed(1)}, d.y) + vec3(cos(a), 0., sin(a)) * (4. + 5. * d.w) + v * e - vec3(0., 34. * e * e, 0.); vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = (.22 + 1.15 * pow(aSeed.z, 4.)); gl_PointSize = clamp(s * uPixel / -mv.z, 1., 14.); vA = step(0., e) * step(${an.toFixed(1)}, p.y) * step(.02, d.w) * clamp(s * uPixel / -mv.z, .25, 1.); }`,fragmentShader:`varying float vA; ${Zt} ${xi} ${Ca} void main() { vec2 q = (gl_PointCoord - .5) * 2.; float r = dot(q, q); if (r > 1. || vA < .01) discard; vec3 n = vec3(q.x, -q.y, sqrt(1. - r)); float k = pow(max(dot(n, normalize(vec3(-.5, .7, .5))), 0.), 12.); vec3 c = mix(vec3(.05, .04, .11), vec3(.55, .45, .85), pow(1. - n.z, 1.5)) * (.6 + .8 * uHaze) + vec3(2.6, 2.4, 3.2) * k; gl_FragColor = vec4(c, vA * smoothstep(1., .8, r)); }`}),a=new hr(e,r);return a.frustumCulled=!1,a.renderOrder=5,a}class Ny{drops=Wh(!1);spray=Wh(!0);plain=!1;group=new Vn;water;giants;mirror=new Nt(4,4,{type:Jt,samples:2});eye=new pn;constructor(e,t,i){this.giants=new xt(i,new mt({side:en,uniforms:{...Vt,uMap:{value:e},uSlope:{value:t}},vertexShader:"attribute vec3 aStand; varying vec3 vW, vN; varying vec2 vUv; varying float vClear; void main() { vec2 a = cameraPosition.xz, d = -a; float l = length(d), k = dot(aStand.xy - a, d) / (l * l); vClear = k > 1. - 30. / l || k < -.2 ? 99. : length(aStand.xy - a - d * max(k, 0.)) - aStand.z; /* whole roots give way when they come between the lens and her */ vW = position; vN = normal; vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vW, vN; varying vec2 vUv; uniform sampler2D uMap, uSlope; varying float vClear; ${Zt} ${xi} ${Ca}
        void main() {
          vec3 V = vW - cameraPosition; float dist = length(V); V /= dist; if (dist < 90. && vnoise(vW * .16) > (dist - 28.) / 62.) discard; if (vClear < 5. && vClear < 5. * vnoise(vW * .16)) discard; vec3 n = normalize(vN); if (dot(n, V) > 0.) n = -n;
          vec3 dx = dFdx(vW), dy = dFdy(vW); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 a = cross(dy, n), b = cross(n, dx), T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float q = max(dot(T, T), dot(B, B)); vec3 s = texture2D(uSlope, vUv).xyz * 2. - 1.; if (q > 1e-14) n = normalize(n + (T * s.x + B * s.y) * inversesqrt(q) * 2.6 * (1. - smoothstep(250., 700., dist)));
          vec3 al = pow(texture2D(uMap, vUv).rgb, vec3(1.6)); al = mix(vec3(dot(al, vec3(.33))), al, .4) * 1.25; float h = vW.y - (${an.toFixed(1)}); float wet = exp(-max(h, 0.) / 13.); al *= mix(1., .35, wet); float ao = mix(.45, 1., smoothstep(0., 60., h)) * mix(1., .55 + .45 * smoothstep(-.4, .6, n.y + dot(n, -V)), .8);
          float day = uHaze, rim = pow(1. - max(dot(n, -V), 0.), 2.6);
          vec3 back = normalize(vec3(uBack.x, .25, uBack.z)); float graze = pow(max(dot(n, back) * .5 + .5, 0.), 3.);
          vec3 key = normalize(vec3(-.55, .75, .35)); vec3 L = mix(vec3(.10, .085, .21), vec3(.36, .27, .74), day) * (.35 + .65 * n.y * .5 + .3) + mix(vec3(.60, .54, 1.05), vec3(1.0, .82, 1.55), day) * max(dot(n, key), 0.) * .8 + vec3(1.1, .85, 1.9) * graze * mix(.5, 1.2, day);
          vec3 c = al * L * ao + (rim * .20 + pow(max(dot(reflect(V, n), back), 0.), mix(14., 40., wet)) * (.10 + .5 * wet)) * mix(vec3(.18, .15, .36), vec3(.75, .6, 1.25), day) * ao;
          float f = 1. - exp(-pow(dist / mix(620., 640., uHaze), 1.6)); f = max(f, (1. - exp(-dist / 260.)) * exp(-max(h, 0.) / 20.) * .42); // mist lies on the water
          gl_FragColor = vec4(mix(c, air(normalize(vec3(V.x, V.y, V.z))), clamp(f, 0., 1.)), 1.); }`})),this.giants.frustumCulled=!1;const s=new Sc(1500,96);s.rotateX(-Math.PI/2),this.water=new xt(s,new mt({side:en,uniforms:{...Vt,uMirror:{value:this.mirror.texture},uMat:{value:new nt},uDrop:{value:Array.from({length:8},()=>new ht(0,0,-99,0))},uTime:{value:0}},vertexShader:"varying vec3 vW; varying vec4 vM; uniform mat4 uMat; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vM = uMat * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW; varying vec4 vM; uniform sampler2D uMirror; uniform vec4 uDrop[8]; uniform float uTime; ${Zt} ${xi} ${Ca}
        float wave(vec2 p) { float h = 0.; if (dot(p, p) > 90000.) return h; for (int i = 0; i < 8; i++) { float e = uTime - uDrop[i].z; if (e < 0. || e > 9.) continue; float r = length(p - uDrop[i].xy), x = r - 34. * e - 2.; h += uDrop[i].w * 1.25 * exp(-x * x / (50. + 60. * e)) * cos(x * .62) * exp(-e * .42) / (1. + r * .008); } return h; }
        void main() {
          vec3 V = vW - cameraPosition; float dist = length(V); V /= dist; vec2 p = vW.xz; float calm = 1. / (1. + dist * .004);
          const float E = .35; float h0 = wave(p); vec2 g = vec2(wave(p + vec2(E, 0.)) - h0, wave(p + vec2(0., E)) - h0) / E;
          vec3 q = vec3(p.x * .055, uTime * .16, p.y * .055); g += (dnoise(q).xz * .030 + dnoise(q * vec3(3.7, 1.7, 3.7) + 9.).xz * .016) * calm;
          vec3 n = normalize(vec3(-g.x, 1., -g.y)); float nv = max(dot(n, -V), 0.02);
          vec2 m = vM.xy / vM.w * .5 + .5; vec3 vn = mat3(viewMatrix) * vec3(n.x, 0., n.z); vec2 o = vec2(vn.x, vn.y - vn.z * .6) * .55 / (1. + dist * .002);
          vec3 r = vec3(0.); float ws = 0.; for (int i = -3; i <= 3; i++) { float w = exp(-float(i * i) * .22); r += min(texture2D(uMirror, clamp(m + o + vec2(0., float(i) * .0028 * (.4 + dist * .004)), .002, .998)).rgb, vec3(12.)) * w; ws += w; } r /= ws;
          float fr = .02 + .98 * pow(1. - nv, 5.); fr = mix(.17, .85, pow(fr, .85)); // blacker and brighter than water: a mirror of ink
          vec3 c = vec3(.004, .003, .012) + r * fr * vec3(.86, .84, .98);
          vec3 R = reflect(V, n); c += world(R, .1) * .05 * length(g) * 3.;
          float f = 1. - exp(-pow(dist / 900., 2.4)); vec3 hd = normalize(vec3(V.x, max(V.y, 0.) + .004, V.z)); gl_FragColor = vec4(mix(c, air(hd), clamp(f, 0., 1.)), 1.); }`})),this.water.position.y=an,this.water.renderOrder=-4,this.water.frustumCulled=!1,this.group.add(this.drops,this.spray,this.water,this.giants)}touches=[];touch(e,t,i,s){this.touches.push([e,s,t,i]),this.touches.length>10&&this.touches.shift()}resize(e,t){const i=this.plain?.28:.5;this.mirror.setSize(Math.ceil(e*i),Math.ceil(t*i))}reflect(e){const t=this.eye;t.position.copy(e.position),t.position.y=2*an-t.position.y;const i=new O(0,0,-1).applyQuaternion(e.quaternion),s=new O(0,1,0).applyQuaternion(e.quaternion);i.y*=-1,s.y*=-1,t.up.copy(s),t.lookAt(t.position.clone().add(i)),t.updateMatrixWorld(),t.projectionMatrix.copy(e.projectionMatrix),t.near=e.near,t.far=e.far,this.water.material.uniforms.uMat.value.copy(t.projectionMatrix).multiply(t.matrixWorldInverse);const r=new Tn(new O(0,1,0),-an+.05).applyMatrix4(t.matrixWorldInverse),a=new ht(r.normal.x,r.normal.y,r.normal.z,r.constant),o=t.projectionMatrix.elements,l=new ht((Math.sign(a.x)+o[8])/o[0],(Math.sign(a.y)+o[9])/o[5],-1,(1+o[10])/o[14]);a.multiplyScalar(2/a.dot(l)),o[2]=a.x,o[6]=a.y,o[10]=a.z+1,o[14]=a.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}set(e,t,i,s,r){const a=this.water.material.uniforms,o=[];for(const[f,m,_,v]of r)o.push([f,.1+.1*v,m,_]);o.push(...this.touches),a.uTime.value=e;for(let f=25;f<34;f++)(f<26||f>29)&&o.push([.07+f*480/127,.42,0]);for(const f of i)o.push([f[0]+.06,.45+.6*Math.abs(f[1]),13*f[1]]);const l=this.drops.material.uniforms,c=i.filter(f=>f[0]+.05<=e&&e-f[0]<3).slice(-4);l.uTime.value=e,l.uPixel.value=t,l.uDrop.value.forEach((f,m)=>{const _=c[m];_?f.set(13*_[1],0,_[0]+.05,.35+.75*Math.abs(_[1])):f.set(0,0,-99,0)});const h=this.spray.material.uniforms,u=s.filter(f=>f.at<=e&&e-f.at<2.2).slice(-4);h.uTime.value=e,h.uPixel.value=t,h.uDrop.value.forEach((f,m)=>{const _=u[m];_?f.set(_.x*.4,1+_.y,_.at,_.force):f.set(0,0,-99,0)});const d=o.filter(f=>f[0]<=e&&e-f[0]<9).sort((f,m)=>m[0]-f[0]).slice(0,8);a.uDrop.value.forEach((f,m)=>{const _=d[m];_?f.set(_[2],_[3]??0,_[0],_[1]):f.set(0,0,-99,0)})}}function Iy(n,e){const t=new Be(0,0),i=new mm,s=new Tn,r=new O,a=new nt,o=new Map;let l=!1,c=!1,h=0,u=!1,d=!1,f=0,m=0,_=0;const v=D=>{t.set(D.clientX/innerWidth*2-1,-(D.clientY/innerHeight)*2+1),i.setFromCamera(t,n.camera)},g=()=>n.time<Se.soften,x=()=>n.time>=Se.soften&&n.time<Se.glass,S=()=>n.time>=Se.chamber,{pull:w,letGo:E,fly:M,hum:p,hits:y,roll:R,glass:b,hand:C,field:L,rustle:N}=bt,U=()=>{const D=n.camera.position.clone().sub(n.mask.position).normalize();if(s.setFromNormalAndCoplanarPoint(D,n.mask.position.clone().addScaledVector(D,10)),!c){const Q=n.meets(i);if(!Q)return;c=!0,n.springs.grab(Q.clone().applyMatrix4(a.copy(n.mask.matrixWorld).invert())),Jr(w),e.style.cursor="grabbing"}i.ray.intersectPlane(s,r)&&n.springs.drag(r.clone().applyMatrix4(a.copy(n.mask.matrixWorld).invert()))},k=()=>{c&&(n.springs.release(),w.stopAll(),Jr(E)),c=l=!1,e.style.cursor=""},V=D=>{n.swarm.scatter(D),M.trigger()},z=()=>n.time>=Se.handLight&&n.time<Se.flake+2.6,q=()=>{const D=n.meets(i);D&&(a.copy(n.mask.matrixWorld).invert(),n.shell.strike(D.applyMatrix4(a),i.ray.direction.clone().transformDirection(a))&&un(b.crack,.7+.3*Math.random()))},H=new Be,W=new Be,te=new Be,oe=new O,Pe=new Tn(new O(0,1,0),-an),X=new yi(new O(-200,-140,-200),new O(200,140,200));let re=0,de=-9,we=0,I=0,G=0,ae=0,J=0,ie=0,pe=0,fe=0;const Ce=(D,Q)=>re-D>Q,Re=()=>n.time>=Se.glass+1&&n.time<Se.chamber,qe=D=>{te.set((t.x-H.x)*n.camera.aspect,t.y-H.y);const Q=te.length();if(Q<D)return null;const De=Q/Math.max(.016,re-we);return H.copy(t),we=re,De},$e=()=>{if(!Ce(I,.2))return;const D=qe(.05);if(D===null||D<.2)return;const Q=Math.min(1,D/3);if(I=re,x()){n.forest.brush(i.ray.direction,te.normalize().multiplyScalar(1.4+2.2*Q),n.time,!1),Q>.15&&Ce(G,1.5+Math.random())&&(G=re,un(C.creak,.35+.5*Q,-11+4*Math.random())),Ce(fe,5)&&(fe=re,un(C.breath,.55,-7+2*Math.random()));return}n.forest.brush(i.ray.direction,te.normalize().multiplyScalar(2.5+9*Q),n.time),Q>.3&&Ce(ae,.45+.5*Math.random())&&(ae=re,un(C.knock,.3+.7*Q,-3+5*Math.random())),Q>.45&&Ce(G,2.6)&&(G=re,un(C.creak,.3+.5*Q,-3+4*Math.random())),Q>.5&&Ce(J,1.8)&&(J=re,un(C.litter,.4+.6*Q,-2+4*Math.random()))},rt=(D,Q=0)=>{!i.ray.intersectPlane(Pe,oe)||oe.length()>420||(n.lake.touch(n.time,oe.x,oe.z,D),Q>2.4&&Ce(G,.7)?(G=I=re,un(C.swirl,Math.min(1,Q/6))):Ce(I,.13)&&(I=re,un(C.ripple,Math.min(1,.35+D),-4+8*Math.random())))},at=()=>{qe(.09)===null||!i.ray.intersectBox(X,oe)||(n.chamber.touch(oe),Ce(I,.24)&&(I=re,un(C.stone,.5+.5*Math.random(),-3+6*Math.random())))};e.addEventListener("pointerdown",D=>{if(e.setPointerCapture(D.pointerId),o.set(D.pointerId,{x:D.clientX,y:D.clientY}),v(D),n.handSeen=Math.max(n.handSeen,.5),h=0,o.size===2){const[Q,De]=[...o.values()];m=Math.hypot(Q.x-De.x,Q.y-De.y),k();return}if(D.button===0){if(l=!0,x())U();else if(z()&&n.meets(i))q();else if(Re())rt(.55);else if(g()){const Q=D.timeStamp;V(Q-_<320),_=Q}}}),e.addEventListener("pointermove",D=>{const Q=o.get(D.pointerId),De=Q?D.clientX-Q.x:0,Ye=Q?D.clientY-Q.y:0;if(Q&&(Q.x=D.clientX,Q.y=D.clientY,h+=Math.abs(De)+Math.abs(Ye)),o.size===2){const[le,ft]=[...o.values()],ke=Math.hypot(le.x-ft.x,le.y-ft.y);vt((ke-m)*.006),m=ke;return}v(D),u=!0,l&&S()&&(n.look.angle-=De*.0042,n.look.tilt=zt(n.look.tilt+Ye*.0035,-1.25,1.25))});const dt=D=>{if(o.delete(D.pointerId),l&&S()&&h<6){const Q=i.intersectObjects(n.chamber.verse.free,!1)[0];Q?n.chamber.verse.pin(Q.object,n.time):i.intersectObject(n.chamber.portrait,!1)[0]&&window.open(wy,"_blank","noopener")}k()};e.addEventListener("pointerup",dt),e.addEventListener("pointercancel",dt),e.addEventListener("pointerleave",()=>{u=!1,l||(d=!1)});const vt=D=>{S()?n.look.far=zt(n.look.far*(1-D*.6),24,150):n.lean=zt(n.lean+D*.35)};e.addEventListener("wheel",D=>{D.preventDefault(),vt(-Math.sign(D.deltaY)*Math.min(.3,Math.abs(D.deltaY)*.0022))},{passive:!1}),window.addEventListener("keydown",D=>{D.key==="ArrowLeft"&&(n.turn=-1),D.key==="ArrowRight"&&(n.turn=1)}),n.swarm.onHit=D=>{y[Math.floor(Math.random()*y.length)].trigger({velocity:.35+.65*D})},n.swarm.onRoll=()=>Jr(R),n.shell.onBreak=(D,Q)=>{Q?un(b.shatter):D&&un(b.break,Math.min(1,.45+D*.08))},n.chamber.verse.say=fy,n.chamber.verse.length=dy;let yt=0;return n.shell.onSplash=D=>{const Q=performance.now();Q-yt<70||(yt=Q,un(b.water,Math.min(1,.35+D*.12)))},D=>{i.setFromCamera(t,n.camera),re+=D,u?de=re:re-de>.15&&(H.copy(t),we=re),l&&x()?U():c&&k(),s.setFromNormalAndCoplanarPoint(n.camera.getWorldDirection(new O).negate(),n.camera.position.clone().setLength(30)),i.ray.intersectPlane(s,r)&&n.hand.lerp(r,1-Math.exp(-D*9)),n.handSeen+=((u||l?1:.25)-n.handSeen)*(1-Math.exp(-D*2.5)),n.company=l||re-de<5,pe=l&&g()?pe+D:0;const Q=n.swarm.magnet.hand,De=Q.on;Q.on=pe>.28,Q.on?(a.copy(n.mask.matrixWorld).invert(),oe.copy(n.hand).applyMatrix4(a),Q.x=oe.x,Q.y=oe.y,Q.z=oe.z,De||L.trigger({loop:!0,loopStart:.5,loopEnd:4.5})):L.cells.activeVoices.value>0&&L.stopAll(),ie+=(Math.hypot((t.x-W.x)*n.camera.aspect,t.y-W.y)/Math.max(D,.004)-ie)*(1-Math.exp(-D*10)),W.copy(t),u||n.time>=Se.surge?n.among=n.time>1&&n.time<Se.surge&&!c&&!Q.on&&n.meets(i)===null:re-de>2.5&&(n.among=!1);const Ye=n.among?Math.min(1,ie/2.4)**.8:0,le=N.params.volume;if(le.value+=(.62*Ye-le.value)*(1-Math.exp(-D*(Ye>le.value?14:3.5))),Ye>.03&&N.cells.activeVoices.value===0?N.trigger({loop:!0,loopStart:.5,loopEnd:5.1,offset:.5+4*Math.random()}):le.value<.002&&N.cells.activeVoices.value>0&&N.stopAll(),u&&n.among)$e();else if(u&&Re()&&!(z()&&d)){const Oe=qe(.06);Oe!==null&&Oe>.2&&rt(Math.min(.3,.07+.05*Oe),Oe)}n.time>Se.flake+2.6&&n.time<Se.turn&&n.company&&Ce(fe,3.6)&&(oe.copy(n.face.position).project(n.camera),Math.hypot((oe.x-t.x)*n.camera.aspect,oe.y-t.y)<.55&&(fe=re,un(C.breath,.9)));const ft=n.time>=Se.handLight&&n.time<Se.shake;z()&&u&&(d=n.meets(i)!==null),ft&&u&&d?Jr(p[f]):p[f].cells.activeVoices.value>0&&(!ft||!u||!d)&&(p[f].stopAll(),f=(f+1)%p.length),x()&&u&&!l?e.style.cursor=n.meets(i)?"grab":"":z()?u&&(e.style.cursor=d?"pointer":""):!x()&&!S()&&!l&&(e.style.cursor="");const ke=u;if(u=!1,S()){const Oe=!l&&i.intersectObject(n.chamber.portrait,!1).length>0;n.chamber.near=Oe,ke&&!Oe&&!l&&at(),n.chamber.verse.voice+=(py()-n.chamber.verse.voice)*(1-Math.exp(-D*16)),n.chamber.verse.over=Oe||l?null:i.intersectObjects(n.chamber.verse.free,!1)[0]?.object??null,e.style.cursor=Oe||n.chamber.verse.over?"pointer":l?"grabbing":"grab";const P=n.look,T=n.turn;P.speed=Oe?Math.min(46,P.speed+D*14):P.speed+(.8-P.speed)*(1-Math.exp(-D*2.2)),n.chamber.verse.reading&&(P.speed*=Math.exp(-D*4)),l||(P.angle-=P.speed*T*D*(n.chamber.verse.reading?.01:.105)),P.speed>30&&n.chamber.verse.gather(n.time)}}}class Uy{root=document.querySelector("#opening");seed;grown=0;near=!1;holding=!1;leaving=!1;onHold=()=>{};hand={x:0,y:0};constructor(){this.root.addEventListener("pointermove",e=>{this.hand.x=e.clientX/innerWidth*2-1,this.hand.y=1-e.clientY/innerHeight*2}),this.seed=this.root.querySelector("button");for(const[e,t]of[["pointerenter","pointerleave"],["focus","blur"]])this.seed.addEventListener(e,()=>this.near=!0),this.seed.addEventListener(t,()=>this.near=!1)}progress(e){this.grown=Math.max(this.grown,Math.min(1,e));const t=Math.floor(this.grown*100),i=this.root.querySelector(".ring");i.style.setProperty("--done",String(100-this.grown*100)),i.setAttribute("aria-valuenow",String(t)),this.root.querySelector(".wait span").textContent=`${t}%`}say(e){this.root.querySelector(".hint").textContent=e}ready(){return this.root.classList.add("ready"),this.say("touch the light, sound on"),this.seed.disabled=!1,new Promise(e=>{const t=this.seed;let i=!1;const s=()=>{i||(i=this.leaving=!0,this.holding=!1,this.root.classList.add("lit"),setTimeout(()=>this.root.remove(),1300),e())};t.addEventListener("pointerdown",r=>{r.button===0&&(this.holding=!0,this.onHold(!0))}),t.addEventListener("pointerup",()=>{this.holding&&s()});for(const r of["pointerleave","pointercancel"])t.addEventListener(r,()=>{this.holding&&!i&&(this.holding=!1,this.onHold(!1))});t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("click",s)})}fail(e){this.say(e),this.root.classList.add("failed")}remove(){this.root.remove()}}const Fy=[[68.1,.8],[71.88,1],[74,.6],[74.7,.6],[75.18,.55],[75.67,1.1],[79.45,1],[81.53,.7],[83.22,.8],[84.98,.5],[86.53,.5],[87.02,.8],[89.72,.7],[90.8,.9],[92.42,.5],[94.57,.8],[97.27,.6]],qh=[111.57,111.78,111.9,112.25,112.6,112.97,113.33],Ud=[[98.4,.5,[-10,14,5],[58,0,-10],4.5],[100.25,-.62,[9.5,-6,7],[-64,-6,-10],4.5],[102.13,.78,[-9,-10,7],[66,5,-12],5],[104.02,-1,[2,28,6],[-8,-72,-12],5.5],[105.91,1.35,[-9,4,8],[70,8,-10],6.5],[107.8,-.6,[8,20,6],[-56,-10,-8],5],[109.69,-.95,[9,-2,8],[-74,8,-12],6],[111.57,.6,[-6,-14,8],[46,14,-10],5]],Xh=Ud.map(([n,,e,t,i])=>({at:n,on:e,push:t,reach:i})),Vo=(()=>{const n=Xn(3),e=Array.from({length:300},()=>new O(n()*30-15,n()*27-7,n()*30-15));return new nm(e)})(),Oy=n=>((t,i,s)=>{const r=60*Math.max(0,t);return(i*r+s*r*r/2)/10})(Math.min(n,Se.flake)-Se.shake,1,.003),$h=n=>n<1.43?1.8*n*n:3.7+5.1*(n-1.43)+38*(n-1.43)**2,ky=()=>({x:0,y:0,z:0,q:new Bt});function zy(n){const e=Vo.points.length-1,t=Oy(n)/e,i=Vo.getPoint(t),s=Vo.getPoint(Math.min(1,t+.1/e));return{x:i.x,y:i.y,z:i.z,q:new Bt().setFromRotationMatrix(new nt().lookAt(s,i,By))}}const By=new O(0,1,0);function Pa(n){return n<Se.shake?{x:0,y:.9*Math.sin(n*.61+1),z:0,q:new Bt().setFromEuler(new ai(0,.05*Math.sin(n*.29),0))}:n<Se.flake?zy(n):{...ky(),x:.24*$h(n-Se.flake),z:$h(n-Se.flake)}}const Fd=[[118.5,0,.07],[118.87,1,.07],[119.45,2,.09],[120.17,0,.24],[120.52,1,.26],[121.35,2,.26],[121.7,0,.26],[122.4,1,.24],[122.76,2,.2],[123.23,0,.2],[123.43,1,.15],[123.58,2,.15],[123.73,0,.09],[123.82,1,.09],[123.91,2,.09]],Yh=n=>Fd.findLast(([e,,t])=>n>=e&&n<e+t)?.[1]??null;function Od(n){if(n<115.9||n>=Se.rise+.5)return 0;const e=.05*zt((n-115.9)/1.2)+.38*zt((n-116.4)/3.6)**1.6+.3*zt((n-Se.shakeAgain)/.25),t=Fd.reduce((i,[s,,r])=>n<s?i:Math.max(i,Math.min(1,r*4)*Math.exp(-5*(n-s))),0);return(e+.42*t)*Math.exp(-9*Math.max(0,n-Se.rise))}function Gy(n,e=0){if(n<Se.flake)return Pa(n);const t=Od(n)*(1-.92*e),i=n*(127/60)*2*Math.PI,s=(d,f)=>Math.sin(i*d+f),r=s(2,0),o=.86*(Math.sign(r)*Math.abs(r)**.45)*(.72+.28*s(.37,1))+.16*s(3,1.3),l=.2*s(1.5,.6)+.13*s(3.3,2),c=.17*s(1.25,2.2)+.1*s(2.6,.4),h=zt((n-Se.rise)/5),u=.012*Math.sin(n*1.9);return{x:t*1.6*s(2,.5),y:t*.9*s(1.7,1)+3.2*h*h,z:0,q:new Bt().setFromEuler(new ai(t*l+u-.05*h,t*o,t*c))}}const la=Ud.map(([n,e])=>{const t=Pa(n+.01);return{at:n,force:e,x:t.x,y:t.y}}),Hy=n=>qh.reduce((e,t)=>e+zt((n-t)/.05)*(.8+.2*Math.exp(-6*Math.max(0,n-t))),0)/qh.length,Pi=()=>new Promise(n=>{document.hidden?setTimeout(n,16):requestAnimationFrame(()=>n())});async function Ys(n){for(let e=performance.now();;){const t=n.next();if(t.done)return t.value;performance.now()-e>6&&(await Pi(),e=performance.now())}}const Kh=[1.15,.62,.2,.2];function*Vy(n){const e=new DataView(n).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e)));let i=4+e;const s=new Uint16Array(n,i,t.nodes*3);i+=t.nodes*6;const r=new Uint16Array(n,i,t.nodes);i+=t.nodes*2;const a=new Uint8Array(n,i,t.verts),o=new Uint8Array(n,i+t.verts,t.verts),l=new Uint8Array(n,i+2*t.verts,t.verts),c=[];let h=0,u=0;for(let d=0;d<3;d++){const f=t.strands.filter(C=>C[4]===d),m=f.reduce((C,L)=>C+L[0]*(L[1]+1),0),_=f.reduce((C,L)=>C+(L[0]-1)*L[1]*6,0),v=new Float32Array(m*3),g=new Int8Array(m*4),x=new Int8Array(m*4),S=new Float32Array(m),w=new Float32Array(m*2),E=new Uint8Array(m*4),M=new Uint32Array(_),p=new Float32Array(m*2);let y=0,R=0;for(const[C,L,N,U]of f){yield;const k=[];for(let I=0;I<C;I++)k.push(new O(...[0,1,2].map(G=>t.lo[G]+s[(h+I)*3+G]/65535*(t.hi[G]-t.lo[G]))));const V=Math.imul(h+1,2654435761)>>>24&255,z=new O,q=new O,H=new O,W=new O(0,1,0),te=[];for(let I=0;I<C;I++)U&&(I===0||I===C-1)?z.copy(k[1]).sub(k[C-2]).add(new O(0,0,t.height)):z.copy(k[Math.min(I+1,C-1)]).sub(k[Math.max(I-1,0)]),z.normalize(),q.crossVectors(z,W).normalize(),H.crossVectors(z,q),te.push({a:q.clone(),b:H.clone(),t:z.clone(),r:r[h+I]/65535*t.rmax});const oe=te.reduce((I,G)=>I+G.r,0)/C,Pe=Math.max(1,Math.round(2*Math.PI*oe/Kh[N])),X=k.reduce((I,G)=>I+G.x,0)/C,re=k.reduce((I,G)=>I+G.y,0)/C;let de=0;const we=y;for(let I=0;I<C;I++){I&&(de+=k[I].distanceTo(k[I-1]));const G=te[I];for(let ae=0;ae<=L;ae++){const J=ae%L,ie=2*Math.PI*J/L,pe=u+I*L+J,fe=G.r*(.5+a[pe]/255),Ce=Math.cos(ie),Re=Math.sin(ie),qe=Ce*G.a.x+Re*G.b.x,$e=Ce*G.a.y+Re*G.b.y,rt=Ce*G.a.z+Re*G.b.z,at=G.r*(.5+a[u+I*L+(J+1)%L]/255),dt=G.r*(.5+a[u+I*L+(J+L-1)%L]/255),vt=(at-dt)/(2*Math.max(fe,1e-5)*(2*Math.PI/L)),yt=qe-vt*(-Re*G.a.x+Ce*G.b.x),D=$e-vt*(-Re*G.a.y+Ce*G.b.y),Q=rt-vt*(-Re*G.a.z+Ce*G.b.z),De=Math.hypot(yt,D,Q);if(v.set([k[I].x,k[I].z,-k[I].y],y*3),g.set([qe*127,rt*127,-$e*127,0],y*4),p.set([X,-re],y*2),x.set([yt/De*127,Q/De*127,-D/De*127,0],y*4),S[y]=!U&&(I===0||I===C-1)?fe*.04:!U&&N===1&&(I===1||I===C-2)?fe*.7:fe,w.set([ae/L*Pe,de/Kh[N]+V*.37],y*2),E.set([o[pe],l[pe],N*85,V],y*4),I<C-1&&ae<L){const Ye=we+I*(L+1)+ae,le=Ye+L+1;M.set([Ye,le,Ye+1,Ye+1,le,le+1],R),R+=6}y++}}h+=C,u+=C*L}const b=new St;b.setAttribute("position",new et(v,3)),b.setAttribute("aOut",new et(g,4,!0)),b.setAttribute("normal",new et(x,4,!0)),b.setAttribute("aSize",new et(S,1)),b.setAttribute("uv",new et(w,2)),b.setAttribute("aLight",new et(E,4,!0)),b.setAttribute("aStand",new et(p,2)),b.setIndex(new et(M,1)),b.userData.light=[t.keyMax,t.skyMax],yield,c.push([b,Wy(b,f)]),yield}return{depth:t.depth,height:t.height,curtains:c}}function Wy(n,e){const t=[];let i=0;e.forEach(([r,a,o],l)=>{if(o<2||o===2&&l%4===0||o===3&&r>20&&l%4===0){const c=a%2===0?2:1,h=r>90?3:r>40?2:3;for(let u=0;u<r-1;u+=h)for(let d=0;d<a;d+=c){const f=Math.min(r-1,u+h),m=i+u*(a+1)+d,_=i+f*(a+1)+d;t.push(m,_,m+c,m+c,_,_+c)}}i+=r*(a+1)});const s=new St;for(const r in n.attributes)s.setAttribute(r,n.attributes[r]);return s.setIndex(new et(new Uint32Array(t),1)),s}const Bn=26,qy=`
attribute vec4 aOut; attribute vec2 aStand; attribute float aSize; attribute vec4 aLight;
uniform float uTime, uPixel, uTension, uFrame, uClick; uniform vec3 uHer, uHand; uniform vec2 uHandPull; uniform vec4 uStroke[8]; uniform vec2 uPush[8]; uniform vec3 uReachWay; uniform float uReach, uBreath; uniform int uStrokes; uniform float uNow, uFlesh;
centroid varying vec3 vN, vP; centroid varying vec2 vUv; centroid varying vec4 vL; centroid varying float vThin, vDepth;
#include <common>
void main() {
  mat4 im = modelMatrix * instanceMatrix;
  vec3 c = (im * vec4(position, 1.)).xyz;
  float kind = aLight.z * 3., loose = kind < .5 ? .15 : kind < 1.5 ? .45 : 1.;
  // breath of the passage: slow, larger in the thin roots
  float ph = aLight.w * 6.2831;
  c.x += loose * (.28 * sin(uTime * .55 + c.y * .035 + ph) + .10 * sin(uTime * 1.27 + c.y * .09 + ph * 3.));
  c.x += loose * uClick * .55 * sin(c.y * .21 + ph * 5.);
  c.z += loose * .22 * sin(uTime * .47 + c.y * .04 + ph * 2.);
  // she parts the roots, and what bends under her pull goes taut
  vec3 q = (c - uHer) / vec3(15., 31., 17.); float r = length(q);
  if (r < 1.6) { float k = 1. - smoothstep(.55, 1.6, r); vec2 st = (im * vec4(aStand.x, 0., aStand.y, 1.)).xz, d = normalize(q.xz * vec2(1., .8) + vec2(st.x < uHer.x ? -.22 : .22, 0.)); c.xz += d * k * 9. * (1. + .25 * uTension + uBreath * (.5 * sin(uTime * .84) + .5 * sin(uTime * .84 + c.z * .045 - c.y * .03))); } // the way she is in is alive: it widens and closes, and the squeeze runs along it
  // nothing may stand between the lens and her: roots that cross the line of sight are bent aside
  vec3 eye = cameraPosition, ax = uHer - eye; float len = length(ax), al = dot(c - eye, ax) / (len * len); float d = max(al, 0.) * len, wide = d * uFrame, door = smoothstep(7., 46., len - d), gap = max(wide * (.80 + .14 * sin(aLight.w * 40.)), 20.) * door;
  vec2 dir = normalize(ax.xz + vec2(1e-4, 0.)), perp = vec2(-dir.y, dir.x), stand = (im * vec4(aStand.x, 0., aStand.y, 1.)).xz; float rx = dot(c.xz - eye.xz, perp), mid_ = dot(stand - eye.xz, perp), sd = mid_ < 0. ? -1. : 1.; float slip = mix(1., smoothstep(.4, 7., abs(mid_)), clamp(gap / 6., 0., 1.)); /* a strand on the line itself thins to nothing, so that it can change sides unseen */ c.xz += perp * (sd * sqrt(rx * rx + gap * gap) - rx); // the curtain opens like a door, whichever side the lens comes from
  vec3 h = c - uHand; float hk = exp(-dot(h, h) / 620.) * uTension; c.xy += uHandPull * hk * (.35 + .65 * loose);
  // Wood, not rubber: a root gives way along its whole length, the thin ones far, the old ones hardly at all, and each in its own time.
  if (uReach > .001 || uStrokes > 0) {
    float thick = aSize * ${Bn.toFixed(1)}, give = .30 / (.24 + thick) * (kind < .5 ? .35 : 1.), own = fract(aLight.w * 7.31 + aStand.x * 3.17), tall = 17. + 16. * min(thick, 1.); vec3 e0 = c - cameraPosition; float far = -(viewMatrix * vec4(c, 1.)).z;
    // the hand holds them aside for as long as it is there
    { vec3 h = uReachWay * (far / max(-(mat3(viewMatrix) * uReachWay).z, .05)); vec2 o = e0.xy - h.xy; float R = 4.5 + far * .032, w = max(0., 1. - abs(o.x) / R) * exp(-o.y * o.y / (tall * tall)); if (uFlesh < .5) { c.x += o.x / (abs(o.x) + .5) * w * R * .62 * min(give, 1.1) * uReach; c.z -= w * w * 3.5 * min(give, 1.) * uReach; }
      else { float wide_ = 9. + far * .07, g = exp(-o.x * o.x / (wide_ * wide_) - o.y * o.y / (tall * tall * 1.3)) * uReach * min(.30 + give, 1.) * (.75 + .25 * sin(uTime * 1.1 + own * 6.3)); c.x -= o.x * g * .62; c.z += g * 5. * own; } } // in the second age they are alive: they lean towards the hand and close round it
    // what it has let go of swings to rest like something heavy that hangs, and knocks its neighbours on
    for (int i = 0; i < uStrokes; i++) { vec3 h = uStroke[i].xyz * (far / max(-(mat3(viewMatrix) * uStroke[i].xyz).z, .05)); vec2 o = e0.xy - h.xy; float R = 6. + far * .045, g = exp(-o.x * o.x / (R * R) - o.y * o.y / (tall * tall * 1.7)); if (g < .01) continue;
      float e = uNow - uStroke[i].w - .10 * own - abs(o.x) * .016; if (e < 0.) continue; float period = mix(1.5, 2.7, own) + min(thick, 2.) * .9, swing = (1. - exp(-7. * e)) * exp(-e * (.95 + .5 * own)) * cos(6.2832 * e / period);
      c.xy += uPush[i] * vec2(1., .12) * give * g * swing; c.z += (own - .5) * length(uPush[i]) * give * g * swing * .7; c.x += step(1.5, kind) * .10 * sin(e * 21. + own * 40. + c.y * .5) * exp(-3.2 * e) * g * length(uPush[i]) * .4; }
  }
  vec4 mv = viewMatrix * vec4(c, 1.);
  float px = -mv.z * uPixel, r0 = slip * aSize * ${Bn.toFixed(1)}, rr = max(r0, px * 1.05);
  vThin = clamp(r0 / rr, 0., 1.);
  mv.xyz += mat3(viewMatrix) * aOut.xyz * rr;
  vN = normalize(mat3(viewMatrix) * normal); vP = mv.xyz; vUv = uv; vL = aLight; vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,Xy=`
uniform sampler2D uBark, uBarkN, uFine, uFineN;
uniform vec3 uKey, uSky, uFog, uGlow, uMist, uMid; uniform vec2 uScale; uniform float uFlesh, uFront; uniform float uFogDensity, uWet, uFade, uDim, uNow; uniform vec4 uStroke[8]; uniform vec2 uPush[8]; uniform int uStrokes; uniform vec3 uLamp, uLampColor, uMoon, uMoonColor;
centroid varying vec3 vN, vP; centroid varying vec2 vUv; centroid varying vec4 vL; centroid varying float vThin, vDepth;
#include <common>
vec3 bend(vec3 n, vec3 p, vec2 uv, vec3 t) { // normal map without stored tangents
  vec3 dx = dFdx(p), dy = dFdy(p); vec2 ux = dFdx(uv), uy = dFdy(uv); vec3 a = cross(dy, n), b = cross(n, dx);
  vec3 T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float q = max(dot(T, T), dot(B, B)); if (!(q > 1e-14)) return n; float m = inversesqrt(q); vec3 r = T * m * t.x + B * m * t.y + n * max(t.z, .25); float l = dot(r, r);
  return l > 1e-6 ? r * inversesqrt(l) : n;
}
void main() {
  float kind = vL.z * 3.; vec2 lit = clamp(vL.xy, 0., 1.);
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(-vP), albedo; float rough;
  if (kind < 1.5) {
    bool old = kind < .5;
    vec4 t = old ? texture2D(uBark, vUv) : texture2D(uFine, vUv); vec3 nm = (old ? texture2D(uBarkN, vUv) : texture2D(uFineN, vUv)).xyz * 2. - 1.;
    float near = 1. - smoothstep(180., 330., vDepth); nm.xy *= (old ? 2.6 : 2.0) * near;
    n = bend(n, vP, vUv, normalize(nm)); albedo = old ? pow(t.rgb, vec3(1.5)) * 5.2 : pow(t.rgb, vec3(1.7)) * (.35 + 1.15 * vL.w); rough = t.a;
    albedo = mix(vec3(dot(albedo, vec3(.3, .6, .1))), albedo, .12) * vec3(.98, .88, 2.05); // violet, as in the film: the bark gives its grain, not its brown
  } else { albedo = vec3(.084, .075, .172) * (.35 + 1.1 * vL.w * vL.w); rough = .6; }
  float key = pow(lit.x, 2.7) * uScale.x * 1.35, sky = pow(lit.y, 3.2) * uScale.y; // deeper than traced: the film lives in its blacks
  // damp runs down the roots in long uneven streaks
  float damp = smoothstep(.35, .8, .5 + .5 * sin(vUv.x * 6.2831 + vL.w * 40. + sin(vUv.y * 1.7) * 1.4)) * smoothstep(.2, .7, .5 + .5 * sin(vUv.y * .9 + vL.w * 70.));
  damp = mix(.25, 1., damp) * uWet; albedo *= mix(1., .55, damp); rough = mix(rough, .16, damp * .8);
  vec3 up = normalize(mat3(viewMatrix) * vec3(.12, 1., .35)), l2 = normalize(mat3(viewMatrix) * vec3(-.7, .45, .55));
  vec3 light = uKey * key * (.72 + .55 * clamp(dot(n, up), -1., 1.) + .30 * dot(n, l2)) + uSky * sky * (.75 + .25 * n.y);
  vec3 col = albedo * max(light, 0.);
  float a2 = pow(max(rough, .12), 4.); vec3 sp = vec3(0.);
  for (int i = 0; i < 2; i++) { vec3 h = normalize((i == 0 ? up : l2) + v); float nh = max(dot(n, h), 0.), d = nh * nh * (a2 - 1.) + 1.; sp += (i == 0 ? 1. : .6) * a2 / (PI * d * d) * vec3(1.) * max(dot(n, i == 0 ? up : l2), 0.); }
  float fres = .04 + .96 * pow(1. - max(dot(n, v), 0.), 5.);
  col += uKey * key * min(sp, vec3(5.)) * .055 * (.4 + damp) + (uKey * key + uSky * sky) * fres * .22 * (1. - rough);
  // light that she carries, or that the hand carries
  vec3 L = uLamp - vP; float d2 = dot(L, L); L = normalize(L); float wrap = max(dot(n, L) * .8 + .2, 0.);
  col += albedo * uLampColor * wrap / (1. + d2 * .0016) * (.35 + 1.3 * lit.y);
  // the moon rakes across the bark from high on the left; roots further back stand in the shade of those before them
  vec3 M = uMoon - vP; float md = length(M); M /= md; float shade = smoothstep(.06, .55, lit.y) * (.35 + .65 * lit.y), mw = max(dot(n, M), 0.); vec3 mh = normalize(M + v); float mn = max(dot(n, mh), 0.), mg = mn * mn * (a2 - 1.) + 1.;
  vec3 ml = uMoonColor * shade / (1. + md * md * .00006); col += (albedo * mw + min(a2 / (PI * mg * mg), 6.) * .035 * (.35 + damp) * mw) * ml;
  float fog = 1. - exp(-pow(max(vDepth - uMid.z, 0.) * uFogDensity, 1.35));
  // moonlit mist stands behind the gate and shows the gaps between the roots
  vec2 dc = vP.xy / vDepth - uMid.xy; vec3 air = uFog + uMist * exp(-dot(dc, dc) * vec2(9., 5.).x) ; col = mix(col, air, fog);
  // the second age is warm: the colour goes out from her with the ring of light and stays
  if (uFlesh > .001) {
    float at = length(dc) + .05 * sin(vP.y * .11 + vL.w * 6.) - uFront, in_ = uFlesh * smoothstep(.10, -.14, at), l = dot(col, vec3(.30, .38, .32)), deep = exp(-dot(dc, dc) * 5.);
    vec3 warm = l * mix(vec3(1.95, .50, .92), vec3(2.15, .82, .98), smoothstep(.0, .35, l)) + vec3(.060, .008, .024) * deep * (.35 + .65 * fog) + vec3(.55, .16, .24) * pow(1. - max(dot(n, v), 0.), 3.) * l; // wet and red within, rose where the light lies on it
    col = mix(col, warm, in_) + uFlesh * vec3(.55, .20, .42) * exp(-at * at * 260.) * (.12 + l) * smoothstep(1.3, .2, uFront);
  }
  // and where they were touched something warm runs along them, up and down
  if (uFlesh > .5) for (int i = 0; i < uStrokes; i++) {
    float e = uNow - uStroke[i].w; if (e < 0. || e > 3.2) continue;
    vec3 h = mat3(viewMatrix) * uStroke[i].xyz; vec2 q = vP.xy / vDepth - h.xy / max(-h.z, .05); float own = fract(vL.w * 7.31), run = abs(q.y + (fract(vL.w * 23.7) - .5) * .22 + .02 * sin(vUv.x * 6.2831 + vL.w * 50.)) - .02 - e * (.09 + .10 * own), tail = run > 0. ? exp(-run * run * 900.) : .35 * exp(run * 9.) + .65 * exp(run * 34.);
    col += vec3(3.5, .85, 1.25) * exp(-q.x * q.x * 420.) * tail * exp(-1.15 * e) * smoothstep(0., .15, e) * (.08 + 1.1 * own * own) * (.05 + .5 * dot(albedo, vec3(1.)) + .25 * lit.y) * min(length(uPush[i]) * .35, 1.) * (1. - fog);
  }
  gl_FragColor = vec4(col * uDim, vThin * uFade);
}`,$y=36;function Yy(n){const e=new Wn(1,1),t=$y*8,i=Xn(17);e.setAttribute("aBit",new ma(Float32Array.from({length:t*4},i),4)),e.setAttribute("aWhich",new ma(Float32Array.from({length:t},(a,o)=>o%8),1));const s=new mt({uniforms:n,side:en,vertexShader:`attribute vec4 aBit; attribute float aWhich; uniform vec4 uStroke[8]; uniform vec2 uPush[8]; uniform float uNow; varying float vA; varying vec3 vN; varying vec2 q;
      void main() { int i = int(aWhich + .5); float e = uNow - uStroke[i].w - aBit.w * .5, life = 1.6 + 1.4 * aBit.y; q = position.xy; vA = 0.; gl_Position = vec4(0., 0., 3., 1.); if (e < 0. || e > life || length(uPush[i]) * .11 < aBit.w) return;
        float far = 62. + 66. * aBit.z; vec3 way = uStroke[i].xyz, p = cameraPosition + way * (far / max(-(mat3(viewMatrix) * way).z, .05)); p += vec3((aBit.x - .5) * 15., (aBit.y - .2) * 16., 0.) + vec3(uPush[i] * .25 * (1. - exp(-3. * e)), 0.); float heavy = .4 + aBit.x; p.y -= 13. * heavy * (e - (1. - exp(-2.2 * e)) / 2.2); p.x += (1.4 - heavy) * 1.1 * sin(e * (3. + 3. * aBit.z) + aBit.x * 30.);
        float a = e * (2. + 7. * aBit.y) + aBit.x * 6.3, b = e * (3. + 5. * aBit.x), s = .22 + .50 * aBit.z * aBit.y; vec3 u = vec3(cos(a), sin(a), 0.), w = vec3(-sin(a) * cos(b), cos(a) * cos(b), sin(b)); vN = normalize(mat3(viewMatrix) * cross(u, w)); vA = min(1., e * 8.) * min(1., (life - e) * 2.5); gl_Position = projectionMatrix * viewMatrix * vec4(p + (u * position.x * 1.8 + w * position.y) * s * vA, 1.); }`,fragmentShader:"varying float vA; varying vec3 vN; varying vec2 q; uniform vec3 uKey, uMoonColor; void main() { if (length(q * vec2(1., 1. + 1.2 * abs(q.x))) > .5) discard; float l = abs(dot(normalize(vN), normalize(vec3(-.5, .7, .5)))); gl_FragColor = vec4(vec3(.075, .066, .125) * (uKey * .35 + uMoonColor * l * .55), 1.); }"}),r=new yc(e,s,t);return r.frustumCulled=!1,r.visible=!1,r}class Ky{group=new Vn;uniforms={uTime:{value:0},uPixel:{value:.001},uClick:{value:0},uFrame:{value:.6},uTension:{value:0},uStroke:{value:Array.from({length:8},()=>new ht(0,0,0,-99))},uPush:{value:Array.from({length:8},()=>new Be)},uStrokes:{value:0},uReachWay:{value:new O(0,0,-1)},uReach:{value:0},uBreath:{value:0},uFlesh:{value:0},uFront:{value:0},uNow:{value:0},uHer:{value:new O(0,3,0)},uHand:{value:new O(0,0,-999)},uHandPull:{value:new Be},uBark:{value:null},uBarkN:{value:null},uFine:{value:null},uFineN:{value:null},uKey:{value:new He(.62,.52,1)},uSky:{value:new He(.1,.09,.2)},uFog:{value:new He(.0028,.0024,.0085)},uGlow:{value:new He(.3,.25,.6)},uMist:{value:new He(0,0,0)},uMid:{value:new O},uScale:{value:new Be(1,1)},uFogDensity:{value:.0058},uWet:{value:.8},uFade:{value:1},uDim:{value:1},uLamp:{value:new O},uLampColor:{value:new He(0,0,0)},uMoon:{value:new O},uMoonColor:{value:new He}};meshes=[];plain=!1;tile;m=new nt;async load(e,t){const[i,...s]=await Promise.all([fetch(`${t}data/forest.bin`).then(l=>{if(!l.ok)throw new Error(`forest ${l.status}`);return l.arrayBuffer()}),...["hackberry","hackberry-n","camphor","camphor-n"].map(l=>e.loadAsync(`${t}tex/${l}.webp`))]);s.forEach((l,c)=>{l.wrapS=l.wrapT=Ii,l.anisotropy=8,c%2===0&&(l.colorSpace=nn)}),[this.uniforms.uBark.value,this.uniforms.uBarkN.value,this.uniforms.uFine.value,this.uniforms.uFineN.value]=s,this.tile=await Ys(Vy(i));const[r,a]=this.tile.curtains[0][0].userData.light;this.uniforms.uScale.value.set(r,a);const o=new mt({uniforms:this.uniforms,vertexShader:qy,fragmentShader:Xy,alphaToCoverage:!0,side:gi});for(const l of this.tile.curtains){this.group.add(this.litter);const c=l.map(h=>{const u=new yc(h,o,24);return u.frustumCulled=!1,this.group.add(u),u});this.meshes.push(c)}}litter=Yy(this.uniforms);solo=-1;next=0;brush(e,t,i,s=!0){const r=this.uniforms,a=this.next++%8;r.uStroke.value[a].set(e.x,e.y,e.z,i),r.uPush.value[a].copy(t),this.litter.visible=s}place(e,t,i,s=13.5){const{depth:r,height:a}=this.tile,o=r/3,l=i.position.z/Bn,c=i.position.length()/Bn,h=Math.tan(i.fov*Math.PI/360);this.meshes.forEach((u,d)=>{const f=[0,0],m=[99,99];for(let _=-3;_<=4;_++){const v=_*r-(e%r+r)%r,g=v+d*o,x=g+o;if(x<-l-.3||g>s)continue;const S=!this.plain&&g<3.1&&x>-.7?0:1,w=(Math.max(x+c,.5)*h*1.15+Math.abs(i.position.y/Bn)*1.4+1.5)*1.05;for(let E=-4;E<=4;E++){const M=E*a-(t%a+a)%a-2.25;if(M>w||M+a<-w)continue;this.m.makeScale(Bn,Bn,Bn).setPosition(0,M*Bn+3,-v*Bn);const p=S===0&&M<2.3&&M+a>-2.3?0:1;m[p]=Math.min(m[p],Math.abs(g+o/2+l)),f[p]<24&&u[p].setMatrixAt(f[p]++,this.m)}}u.forEach((_,v)=>{_.count=f[v],_.renderOrder=m[v]*.005,_.visible=f[v]>0&&(this.solo<0||this.solo===d*2+v),_.instanceMatrix.needsUpdate=!0})})}}function Zy(n){const e=new DataView(n).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e;let s=i;return t.map(({v:r,f:a,lo:o,hi:l})=>{const c=new Uint16Array(n,s,r*3),h=new Uint16Array(n,s+r*6,a*3);s+=r*6+a*6,s+=(4-(s-i)%4)%4;const u=new Uint8Array(n,s,r*4);return s+=r*4,{cage:Float32Array.from(c,(d,f)=>o[f%3]+d/65535*(l[f%3]-o[f%3])),faces:h,info:u}})}class La{constructor(e,t,i){this.shape=e;const{cage:s,faces:r,info:a}=e;this.count=t.length,this.start=new Uint32Array(this.count+1),t.forEach((c,h)=>this.start[h+1]=this.start[h]+c.length),this.from=Uint32Array.from(t.flatMap(c=>c.map(h=>h[0]))),this.weight=Float32Array.from(t.flatMap(c=>c.map(h=>h[1]))),this.index=new Uint32Array(r.length*4);for(let c=0,h=0;c<r.length;c+=3){const[u,d,f]=[r[c],r[c+1],r[c+2]],m=i(u,d),_=i(d,f),v=i(f,u);for(const g of[u,m,v,m,d,_,v,_,f,m,_,v])this.index[h++]=g}this.position=new Float32Array(this.count*3),this.normal=new Float32Array(this.count*3);const o=new Uint8Array(this.count*4);for(let c=0;c<this.count;c++)for(let h=0;h<4;h++){let u=0;for(let d=this.start[c];d<this.start[c+1];d++)u+=a[this.from[d]*4+h]*this.weight[d];o[c*4+h]=u}const l=this.geometry;this.follow(s),l.setAttribute("position",new et(this.position,3).setUsage(da)),l.setAttribute("normal",new et(this.normal,3).setUsage(da)),l.setAttribute("aRest",new et(this.position.slice(),3)),l.setAttribute("aInfo",new et(o,4,!0)),l.setIndex(new et(this.index,1)),l.boundingSphere=new oi(new O,80)}shape;geometry=new St;count;start;from;weight;index;position;normal;static*grow(e){const{cage:t,faces:i}=e,s=t.length/3,r=new Map,a=Array.from({length:s},()=>new Set),o=Array.from({length:s},()=>[]),l=(u,d)=>u<d?u*65536+d:d*65536+u;let c=s;for(let u=0;u<i.length;u+=3)for(let d=0;d<3;d++){d===0&&u%1536===0&&(yield);const f=i[u+d],m=i[u+(d+1)%3],_=i[u+(d+2)%3],v=r.get(l(f,m));a[f].add(m),a[m].add(f),v?v.o.push(_):r.set(l(f,m),{a:f,b:m,o:[_],id:c++})}for(const u of r.values())u.o.length===1&&(o[u.a].push(u.b),o[u.b].push(u.a));const h=[];for(let u=0;u<s;u++){u%1024===0&&(yield);const d=[...a[u]],f=d.length;if(o[u].length===2)h.push([[u,.75],[o[u][0],.125],[o[u][1],.125]]);else if(o[u].length||f<3)h.push([[u,1]]);else{const m=f===3?.1875:3/(8*f);h.push([[u,1-f*m],...d.map(_=>[_,m])])}}for(const u of r.values())h[u.id]=u.o.length===2?[[u.a,.375],[u.b,.375],[u.o[0],.125],[u.o[1],.125]]:[[u.a,.5],[u.b,.5]];return yield,new La(e,h,(u,d)=>r.get(l(u,d)).id)}rest;lean0;lean;follow(e){const{start:t,from:i,weight:s,position:r,normal:a,count:o}=this,l=this.geometry.attributes,c=!this.lean;for(let h=0,u=0;h<o;h++,u+=3){let d=0,f=0,m=0;for(let _=t[h];_<t[h+1];_++){const v=i[_]*3,g=s[_];d+=e[v]*g,f+=e[v+1]*g,m+=e[v+2]*g}r[u]=d,r[u+1]=f,r[u+2]=m}if(this.lean??=new Float32Array(e.length),Zh(e,this.shape.faces,this.lean),c)this.lean0=this.lean.slice(),Zh(r,this.index,a),this.rest=a.slice();else{const h=this.lean,u=this.lean0,d=this.rest;for(let f=0,m=0;f<o;f++,m+=3){let _=d[m],v=d[m+1],g=d[m+2];for(let S=t[f];S<t[f+1];S++){const w=i[S]*3,E=s[S];_+=(h[w]-u[w])*E,v+=(h[w+1]-u[w+1])*E,g+=(h[w+2]-u[w+2])*E}const x=Math.sqrt(_*_+v*v+g*g)||1;a[m]=_/x,a[m+1]=v/x,a[m+2]=g/x}}l.position&&(l.position.needsUpdate=l.normal.needsUpdate=!0)}}function Zh(n,e,t){t.fill(0);for(let i=0;i<e.length;i+=3){const s=e[i]*3,r=e[i+1]*3,a=e[i+2]*3,o=n[r]-n[s],l=n[r+1]-n[s+1],c=n[r+2]-n[s+2],h=n[a]-n[s],u=n[a+1]-n[s+1],d=n[a+2]-n[s+2],f=l*d-c*u,m=c*h-o*d,_=o*u-l*h;t[s]+=f,t[s+1]+=m,t[s+2]+=_,t[r]+=f,t[r+1]+=m,t[r+2]+=_,t[a]+=f,t[a+1]+=m,t[a+2]+=_}for(let i=0;i<t.length;i+=3){const s=Math.sqrt(t[i]*t[i]+t[i+1]*t[i+1]+t[i+2]*t[i+2])||1;t[i]/=s,t[i+1]/=s,t[i+2]/=s}}const Jy="varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }";class Qy{mesh;now=new Nt(4,4,{type:Jt,samples:4});kept=[0,1].map(()=>new Nt(4,4,{type:Jt,depthBuffer:!1}));scene=new Na;eye=new Ia(-1,1,1,-1,0,1);add=new mt({uniforms:{tNow:{value:null},tKept:{value:null},uNew:{value:1}},depthTest:!1,depthWrite:!1,vertexShader:Jy,fragmentShader:"varying vec2 u; uniform sampler2D tNow, tKept; uniform float uNew; void main() { gl_FragColor = mix(texture2D(tKept, u), min(texture2D(tNow, u), vec4(12.)), uNew); }"});fresh=!0;constructor(){const e=new xt(new Wn(2,2),this.add);e.frustumCulled=!1,this.scene.add(e),this.mesh=new xt(new Wn(2,2),new mt({transparent:!0,uniforms:{tNow:{value:this.now.texture},tKept:{value:null},uSmear:{value:0},uDepth:{value:0}},blending:Da,blendSrc:er,blendDst:fs,vertexShader:"varying vec2 u; uniform float uDepth; void main() { u = uv; gl_Position = vec4(position.xy, uDepth, 1.); }",fragmentShader:"varying vec2 u; uniform sampler2D tNow, tKept; uniform float uSmear; void main() { vec4 a = texture2D(tNow, u), b = texture2D(tKept, u); vec4 c = mix(a, b + a * .30 * (1. - b.a), uSmear); if (c.a < .02) discard; gl_FragColor = c; }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.visible=!1}async ready(e){e.setRenderTarget(this.kept[0]);const t=e.compileAsync(this.scene,this.eye);e.setRenderTarget(null),await t}forget(){this.fresh=!0}take(e,t,i,s,r,a,o){if(this.now.width!==r.width||this.now.height!==r.height){this.now.setSize(r.width,r.height);for(const m of this.kept)m.setSize(Math.ceil(r.width/2),Math.ceil(r.height/2));this.fresh=!0}const l=t.children.map(m=>m.visible),c=e.getClearColor(new He),h=e.getClearAlpha();for(const m of t.children)m.visible=m===s;e.setClearColor(0,0),e.setRenderTarget(this.now),e.clear(),e.render(t,i),e.setClearColor(c,h),t.children.forEach((m,_)=>m.visible=l[_]);const[u,d]=this.kept;this.add.uniforms.tNow.value=this.now.texture,this.add.uniforms.tKept.value=u.texture,this.add.uniforms.uNew.value=this.fresh?1:1-Math.exp(-a/.085),e.setRenderTarget(d),e.render(this.scene,this.eye),this.kept=[d,u],this.fresh=!1;const f=this.mesh.material.uniforms;f.tKept.value=d.texture,f.uSmear.value=o,f.uDepth.value=s.position.clone().project(i).z}}const is=[[-.4,30,2,1.5],[-6.5,27.5,5,1.1],[6,27.5,5,1.1],[-.4,27,9,.8],[-8.6,21,2,1],[7.8,21,2,1],[-7.2,14.5,7,.8],[6.6,14.5,7,.8],[-.4,9.5,11,.7],[-10.5,6,2,1],[9.7,6,2,1],[-11,-1,4,1],[10.2,-1,4,1],[-.4,4,12,.6],[-9.5,-8,6,1],[8.7,-8,6,1],[-7,-13.5,8,.9],[6.2,-13.5,8,.9],[-4.5,-19,8,1.2],[3.7,-19,8,1.2],[-.4,-23,6,1.6],[-.4,-17.5,10.5,.7]],kd=6,Ot=1/60/kd;class jy{constructor(e,t){this.count=e,this.touch=t;const i=s=>new Float64Array(e*s);this.p=i(3),this.v=i(3),this.w=i(3),this.p0=i(3),this.q=i(4),this.q0=i(4),this.size=i(1),this.touched=i(1),this.sat=i(1),this.depth=i(1),this.eager=i(1),this.was=i(1),this.calm=i(1),this.lay=i(3),this.reset()}count;touch;p;q;size;v;w;p0;q0;touched;sat;pole=new Float64Array(is.length);was;calm;lay;asleep(e){return this.calm[e]>18}n=new Float64Array(3);depth;eager;off=0;fling=0;rnd=Xn(7);strength=0;hand={on:!1,x:0,y:0,z:0};onHit=()=>{};onRoll=()=>{};reset(){const e=this.rnd=Xn(7);for(let t=0;t<this.count;t++){this.size[t]=.3+.92*e()**2;const i=e()*6.283,s=60+e()*60,r=t*3;this.eager[t]=9+62*(t*.618%1)**2,this.p[r]=Math.cos(i)*s,this.p[r+1]=(e()-.5)*120,this.p[r+2]=Math.sin(i)*s*.8-10;for(let u=0;u<3;u++)this.v[r+u]=0,this.w[r+u]=(e()-.5)*6;const a=e()-.5,o=e()-.5,l=e()-.5,c=e()-.5,h=Math.hypot(a,o,l,c);this.q.set([a/h,o/h,l/h,c/h],t*4),this.touched[t]=-9,this.sat[t]=this.calm[t]=0}this.off=this.fling=this.strength=0,this.hand.on=!1}scatter(e){this.fling=e?2:1}step(e,t){const{p:i,v:s,w:r,size:a,count:o,pole:l}=this,c=this.rnd;if(this.fling){const u=this.fling;this.fling=0,this.off=.22;for(let d=0;d<o;d++){const f=d*3,m=u===2||c()>.25,_=c(),v=c(),g=c(),x=c();if(!m)continue;const S=i[f]+.4,w=(i[f+1]-3.2)*.45,E=i[f+2]-1.5,M=Math.hypot(S,w,E)||1,p=(u===2?120:74)*(.55+_*.75);s[f]=(S/M+(v-.5)*.7)*p,s[f+1]=(w/M+(g-.35)*.8)*p,s[f+2]=(E/M+(x-.5)*.7)*p;for(let y=0;y<3;y++)r[f+y]=(c()-.5)*16;this.sat[d]=0}}this.off=Math.max(0,this.off-1/60);{const u=this.off>0?0:1;this.strength+=(u-this.strength)*(u<this.strength?.3:.07)}for(let u=0;u<l.length;u++){let d=0;for(let f=0;f<o;f++){if(this.sat[f]<=0)continue;const m=f*3;(i[m]-is[u][0])**2+(i[m+1]-is[u][1])**2+(i[m+2]-is[u][2])**2<49&&(d+=a[f]**2)}l[u]=is[u][3]/(1+.78*d)}(this.off>0||this.hand.on)&&this.calm.fill(0);const h=new Float64Array(o);for(let u=0;u<kd;u++)this.sub(e,h);for(let u=0;u<o;u++){{const f=u*3,m=this.lay;this.sat[u]<.6||Math.abs(i[f]-m[f])+Math.abs(i[f+1]-m[f+1])+Math.abs(i[f+2]-m[f+2])>.09?(this.calm[u]=0,m[f]=i[f],m[f+1]=i[f+1],m[f+2]=i[f+2]):this.calm[u]++}const d=this.depth[u]>-.06;h[u]>9&&!t&&(e-this.touched[u]>.2?this.onHit(Math.min(1,h[u]/80)):this.onRoll()),d?(this.touched[u]=e,this.sat[u]+=1/60):e-this.touched[u]>.1&&(this.sat[u]=0)}}sub(e,t){const{p:i,v:s,w:r,q:a,p0:o,q0:l,size:c,count:h,n:u,pole:d,touch:f,depth:m}=this,_=this.off>0?0:1;for(let v=0;v<h;v++){if(this.asleep(v)){const q=v*3,H=v*4;for(let W=0;W<3;W++)o[q+W]=i[q+W];for(let W=0;W<4;W++)l[H+W]=a[H+W];continue}const g=v*3,x=i[g],S=i[g+1],w=i[g+2];let E=0,M=0,p=0;if(this.hand.on&&this.off<=0){const q=this.hand.x-x,H=this.hand.y-S,W=this.hand.z-w,te=Math.hypot(q,H,W)||1,oe=Math.min(520,34*te)/te,Pe=70/(6+te);this.sat[v]=0,s[g]+=(q*oe-H*Pe)*Ot,s[g+1]+=(H*oe+q*Pe)*Ot,s[g+2]+=W*oe*Ot;const X=Math.exp(-3.4*Ot);s[g]*=X,s[g+1]*=X,s[g+2]*=X}else{for(let X=0;X<d.length;X++){const re=is[X],de=re[0]-x,we=re[1]-S,I=re[2]-w,G=de*de+we*we+I*I+3,ae=d[X]/(G*G);E+=de*ae,M+=we*ae,p+=I*ae}const q=Math.hypot(E,M,p)||1,H=Math.hypot(x+.4,(S-3.2)*.5,w-1.5),W=Math.max(0,Math.min(1,(26-H)/12));let te=_*(this.eager[v]+900/Math.max(9,H))*(1+W*1.6);const oe=W>0?.6+W*1.6:.9;if(this.sat[v]>0){f.out(x,S,w,u);const X=this.was[v]>c[v]*.22,re=X?-160:_*340;s[g]+=(-u[0]*re+E/q*te*.1)*Ot,s[g+1]+=(-u[1]*re+M/q*te*.1-.6)*Ot,s[g+2]+=(-u[2]*re+p/q*te*.1)*Ot,te=0}else s[g]+=E/q*te*Ot,s[g+1]+=(M/q*te-5)*Ot,s[g+2]+=p/q*te*Ot,H>26&&(s[g]-=p/q*26*Ot,s[g+2]+=E/q*26*Ot);const Pe=Math.exp(-oe*Ot);for(let X=0;X<3;X++)s[g+X]*=Pe}const y=Math.exp(-(this.sat[v]>0?5:.5)*Ot);for(let q=0;q<3;q++)r[g+q]*=y,o[g+q]=i[g+q],i[g+q]+=s[g+q]*Ot;const R=v*4,b=a[R],C=a[R+1],L=a[R+2],N=a[R+3],U=Ot*.5,k=r[g],V=r[g+1],z=r[g+2];l[R]=b,l[R+1]=C,l[R+2]=L,l[R+3]=N,this.put(R,b+U*(k*N+V*L-z*C),C+U*(V*N+z*b-k*L),L+U*(z*N+k*C-V*b),N-U*(k*b+V*C+z*L)),this.was[v]=m[v],m[v]=-9}for(let v=0;v<h;v++)for(let g=v+1;g<h;g++){const x=v*3,S=g*3,w=i[S]-i[x],E=i[S+1]-i[x+1],M=i[S+2]-i[x+2],p=(c[v]+c[g])*.9,y=w*w+E*E+M*M;if(y>=p*p||y===0)continue;const R=this.asleep(v),b=this.asleep(g);if(R&&b)continue;const C=Math.sqrt(y),L=p-C<.25,N=R&&L?0:1/c[v]**3,U=b&&L?0:1/c[g]**3,k=(p-C)/C/(N+U);i[x]-=w*k*N,i[x+1]-=E*k*N,i[x+2]-=M*k*N,i[S]+=w*k*U,i[S+1]+=E*k*U,i[S+2]+=M*k*U}for(let v=0;v<h;v++){const g=v*3,x=v*4,S=c[v];if(this.asleep(v)||f.far(i[g],i[g+1],i[g+2])>S*1.55)continue;const w=vy,E=2.5/(S*S);for(let M=0;M<w.length;M+=3){const p=w[M]*S,y=w[M+1]*S,R=w[M+2]*S,b=a[x],C=a[x+1],L=a[x+2],N=a[x+3],U=2*(C*R-L*y),k=2*(L*p-b*R),V=2*(b*y-C*p),z=p+N*U+C*V-L*k,q=y+N*k+L*U-b*V,H=R+N*V+b*k-C*U,W=i[g]+z,te=i[g+1]+q,oe=i[g+2]+H,Pe=-f.far(W,te,oe);if(Pe>m[v]&&(m[v]=Pe),Pe<=0)continue;f.out(W,te,oe,u);const X=u[0],re=u[1],de=u[2],we=s[g]*X+s[g+1]*re+s[g+2]*de;-we>t[v]&&e-this.touched[v]>.03&&(t[v]=-we);const I=Math.min(Pe,.35*S);this.shove(g,x,z,q,H,X,re,de,I/(1+this.lever(z,q,H,X,re,de,E)),E);const G=w[M]*S,ae=w[M+1]*S,J=w[M+2]*S,ie=l[x],pe=l[x+1],fe=l[x+2],Ce=l[x+3],Re=2*(pe*J-fe*ae),qe=2*(fe*G-ie*J),$e=2*(ie*ae-pe*G);let rt=W-(o[g]+G+Ce*Re+pe*$e-fe*qe),at=te-(o[g+1]+ae+Ce*qe+fe*Re-ie*$e),dt=oe-(o[g+2]+J+Ce*$e+ie*qe-pe*Re);const vt=rt*X+at*re+dt*de;rt-=vt*X,at-=vt*re,dt-=vt*de;const yt=Math.hypot(rt,at,dt);if(yt<1e-7)continue;const D=Math.min(yt,I*2.2+(this.sat[v]>.05?.004:0))/yt;rt*=-D,at*=-D,dt*=-D;const Q=Math.hypot(rt,at,dt)||1;this.shove(g,x,z,q,H,rt/Q,at/Q,dt/Q,Q/(1+this.lever(z,q,H,rt/Q,at/Q,dt/Q,E)),E)}}for(let v=0;v<h;v++){const g=v*3,x=v*4;for(let k=0;k<3;k++)s[g+k]=(i[g+k]-o[g+k])/Ot;const S=a[x],w=a[x+1],E=a[x+2],M=a[x+3],p=-l[x],y=-l[x+1],R=-l[x+2],b=l[x+3],C=M*b-S*p-w*y-E*R,L=2/Ot*(C<0?-1:1);r[g]=L*(M*p+S*b+w*R-E*y),r[g+1]=L*(M*y-S*R+w*b+E*p),r[g+2]=L*(M*R+S*y-w*p+E*b);const N=Math.hypot(s[g],s[g+1],s[g+2]);if(N>170)for(let k=0;k<3;k++)s[g+k]*=170/N;const U=Math.hypot(r[g],r[g+1],r[g+2]);if(U>22)for(let k=0;k<3;k++)r[g+k]*=22/U}}lever(e,t,i,s,r,a,o){const l=t*a-i*r,c=i*s-e*a,h=e*r-t*s;return(l*l+c*c+h*h)*o}shove(e,t,i,s,r,a,o,l,c,h){const{p:u,q:d}=this;u[e]+=a*c,u[e+1]+=o*c,u[e+2]+=l*c;const f=(s*l-r*o)*c*h*.5,m=(r*a-i*l)*c*h*.5,_=(i*o-s*a)*c*h*.5,v=d[t],g=d[t+1],x=d[t+2],S=d[t+3];this.put(t,v+f*S+m*x-_*g,g+m*S+_*v-f*x,x+_*S+f*g-m*v,S-f*v-m*g-_*x)}put(e,t,i,s,r){const a=this.q,o=Math.hypot(t,i,s,r);a[e]=t/o,a[e+1]=i/o,a[e+2]=s/o,a[e+3]=r/o}}const Wo=110;class eM{group=new Vn;material;magnet;mesh;clock=Se.begin;constructor(e){this.material=new mt({uniforms:{...Vt,uKey:{value:new He(3.1,2.7,4.6)},uShow:{value:1},uDim:{value:new He(1,1,1)}},vertexShader:"varying vec3 vN, vW, vL; void main() { mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.); vW = w.xyz; vL = position + vec3(instanceMatrix[3].w); vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vN, vW, vL; uniform vec3 uKey, uDim; uniform float uShow; ${Zt} ${xi}
        // what polished steel sees here: much darkness, one tall window, the lit roots standing all round, and her, dark, close by
        vec3 room(vec3 d, float r) {
          vec3 c = studio(d, max(r, .12)) * .034 * (.35 + 1.3 * smoothstep(.55, 1., d.y)) + haze(d) * uHaze * .8; float a = atan(d.x, d.z), up = smoothstep(.95, .3, abs(d.y)), e = .015 + r * .5;
          vec3 K = normalize(vec3(-.52, .74, .60)), X = normalize(cross(vec3(0., 1., 0.), K)), Y = cross(K, X); vec2 w = vec2(dot(d, X), dot(d, Y)) / max(dot(d, K), .001);
          if (dot(d, K) > 0.) c += vec3(1.9, 1.75, 2.3) * smoothstep(.30 + e, .30 - e, abs(w.x)) * smoothstep(.46 + e, .46 - e, abs(w.y)) * (1. - .85 * smoothstep(.035 + e, .035 - e * .5, abs(w.x + .04)));
          c += vec3(.22, .34, .85) * smoothstep(.86 - e, .93 + e, d.x + d.z * .1) * smoothstep(.75, .35, abs(d.y));
          float root = pow(vnoise(vec3(a * 9. + sin(d.y * 3. + a * 2.) * .5, d.y * 1.1, 3.)), 3.) * .55 + pow(vnoise(vec3(a * 23. + d.y * 2., d.y * 1.5, 8.)), 4.) * .4; c += vec3(.62, .50, .95) * root * up * (1. - .7 * uHaze);
          vec3 S = vec3(10.5, 27., 11.), o = (vW - vec3(0., 3., 0.)) / S, q = d / S; float A = dot(q, q), B = dot(o, q), D = B * B - A * (dot(o, o) - 1.); if (D > 0. && B < 0.) c = mix(c, vec3(.012, .010, .024) + studio(normalize(o + q * (-B - sqrt(D)) / A), .7) * .02, smoothstep(0., .02, D) * (1. - uHaze));
          return c; }
        void main() {
          vec3 v = normalize(cameraPosition - vW), n0 = normalize(vN), n = normalize(n0 - dnoise(vL * 1.3) * .012), fw = fwidth(n0); float nv = max(dot(n, v), 0.), rough = .015 + smoothstep(.5, .8, fbm3(vL * 3.)) * .05 + min(dot(fw, fw) * .5, .2);
          float film = nv * 1.6 + fbm3(vL * .8) * .9; vec3 f0 = vec3(.80, .79, .84) * mix(vec3(1.), .55 + .6 * (.5 + .5 * cos(6.2831 * (film * vec3(.8, 1., 1.25) + vec3(.0, .3, .62)))), .16); // steel that has once been hot
          vec3 c = (f0 + (1. - f0) * pow(1. - nv, 5.)) * room(reflect(-v, n), rough); c += f0 * uKey * pow(max(dot(n, normalize(normalize(vec3(-.52, .74, .60)) + v)), 0.), 700.) * .35;
          vec3 at = vW - vec3(0., 3., 0.); c *= mix(1., .35, smoothstep(.2, -.9, dot(n, normalize(at / vec3(90., 676., 100.)))) * smoothstep(1.5, 1., length(at / vec3(9.5, 26., 10.))) * (1. - uHaze)); // darker where it lies on her
          c *= uDim * uShow; c = c / (1. + max(c.r, max(c.g, c.b)) * .55); float air = 1. - exp(-pow(max(length(cameraPosition - vW) - 60., 0.) * .0062, 1.3)); c = mix(c, haze(-v), air * uHaze); gl_FragColor = vec4(c, 1.); }`}),this.magnet=new jy(Wo,e),this.mesh=new yc(gy(),this.material,Wo),this.mesh.frustumCulled=!1,this.group.add(this.mesh)}set onHit(e){this.magnet.onHit=e}set onRoll(e){this.magnet.onRoll=e}reset(){this.magnet.reset(),this.clock=Se.begin}scatter(e){this.magnet.scatter(e)}step(e){const t=this.clock+.016666666666666666;ry.some(i=>i>this.clock&&i<=t)&&this.scatter(!1),this.magnet.step(t,e),this.clock=t}draw(e){const t=this.magnet,i=new nt,s=new O,r=new Bt,a=new O;e.updateMatrixWorld();for(let o=0;o<Wo;o++)this.mesh.setMatrixAt(o,i.compose(s.fromArray(t.p,o*3),r.fromArray(t.q,o*4),a.setScalar(t.size[o])).premultiply(e.matrixWorld));this.mesh.instanceMatrix.needsUpdate=!0}}class tM{mesh;constructor(){this.mesh=new xt(new fr(900,48,32),new mt({side:Kt,depthWrite:!1,uniforms:{...Vt,uShow:{value:1}},vertexShader:"varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform float uShow; ${Zt} ${xi} ${Ca} void main() { vec3 n = normalize(d); vec3 c = mix(mix(vec3(.002, .0018, .006), night(n), uNight), mix(haze(n), deep(n), uNight), uHaze); gl_FragColor = vec4(c * uShow, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9}}const nM=Math.PI*2;function iM(n,e,t){const i=t*.28,s=e/2,r=t/2,a=[[-s+i,r],[s-i,r],[s,r-i],[s,-r+i],[s-i,-r],[-s+i,-r],[-s,-r+i],[-s,r-i]],o=[],l=[],c=[],h=[],u=256;for(let f=0;f<8;f++){const m=a[f],_=a[(f+1)%8],v=_[0]-m[0],g=_[1]-m[1],x=Math.hypot(v,g),S=-g/x,w=v/x,E=o.length/3;for(let M=0;M<=u;M++)for(const[p,y]of[[m,0],[_,1]]){const R=M/u*nM,b=n+p[1];o.push(Math.cos(R)*b,Math.sin(R)*b,p[0]),l.push(Math.cos(R)*w,Math.sin(R)*w,S),c.push(M/u,f===0?1+(y?1-i/e:i/e)*.98:f===4?3+y:-1)}for(let M=0;M<u;M++){const p=E+M*2;h.push(p,p+2,p+1,p+1,p+2,p+3)}}const d=new St;return d.setAttribute("position",new ct(o,3)),d.setAttribute("normal",new ct(l,3)),d.setAttribute("uv",new ct(c,2)),d.setIndex(h),d}function sM(){const e=new St,t=Xn(31),i=Float32Array.from({length:1500*4},t);e.setAttribute("position",new et(new Float32Array(1500*3),3)),e.setAttribute("aSeed",new et(i,4));const s=new mt({transparent:!0,depthWrite:!1,blending:hs,uniforms:{uTime:{value:0},uShow:{value:0},uPixel:{value:800}},vertexShader:"attribute vec4 aSeed; uniform float uTime, uPixel, uShow; varying float vA; void main() { vec3 p = (aSeed.xyz - .5) * vec3(230., 170., 250.) + vec3(sin(uTime * .11 + aSeed.w * 40.) * 9., mod(uTime * (.5 + aSeed.w) * 1.3 + aSeed.y * 170., 170.) - aSeed.y * 170., cos(uTime * .09 + aSeed.x * 40.) * 9.); vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = .10 + .34 * pow(aSeed.w, 6.); gl_PointSize = clamp(s * uPixel / -mv.z, 1., 7.); vA = uShow * clamp(s * uPixel / -mv.z, .15, 1.) * (.4 + .6 * sin(uTime * .8 + aSeed.x * 60.)) * smoothstep(6., 30., -mv.z); }",fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(1.0, .88, 1.5) * max(vA, 0.) * smoothstep(.5, .1, d), 1.); }"}),r=new hr(e,s);return r.frustumCulled=!1,r.renderOrder=6,r}class rM{group=new Vn;metal;plasma;rings=[];halo;constructor(){this.metal=new mt({side:en,transparent:!0,uniforms:{...Vt,uShow:{value:0},uTime:{value:0},uNone:{value:0}},vertexShader:"varying vec3 vN, vW; varying vec2 vUv; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vN, vW; varying vec2 vUv; uniform float uShow, uTime; ${Zt} ${xi}
        float groove(float x, float w) { float d = fwidth(x); return 1. - smoothstep(w, w + max(d, .002) * 1.5, abs(x)); }
        float cut(vec2 p) { // graduations and invented characters, engraved in the outer and inner face
          float a = p.x * 360., s = 0.; s = max(s, groove(p.y - .10, .012)); s = max(s, groove(p.y - .90, .012)); s = max(s, groove(p.y - .36, .008));
          float f1 = abs(fract(a) - .5), f10 = abs(fract(a / 10.) - .5); s = max(s, (1. - smoothstep(.06, .06 + fwidth(a) * 1.5, .5 - f1)) * step(.10, p.y) * step(p.y, .24)); s = max(s, (1. - smoothstep(.012, .012 + fwidth(a / 10.) * 1.5, .5 - f10)) * step(.10, p.y) * step(p.y, .36));
          vec2 g = vec2(a / 5., (p.y - .42) / .42); if (g.y > 0. && g.y < 1.) { vec2 id = vec2(floor(g.x), 3.), q = vec2(fract(g.x), g.y); vec3 r = h33(vec3(id, 1.)), t = h33(vec3(id, 7.)); float d = 9.; vec2 A = vec2(.25 + .5 * r.x, .12 + .3 * r.y), B = vec2(.25 + .5 * t.x, .6 + .3 * t.y), C = vec2(.25 + .5 * r.z, .5); vec2 e = B - A, u = q - A; d = min(d, length(u - e * clamp(dot(u, e) / dot(e, e), 0., 1.))); e = C - B; u = q - B; d = min(d, length(u - e * clamp(dot(u, e) / dot(e, e), 0., 1.))); d = min(d, abs(length(q - vec2(.5, .34 + .3 * t.z)) - .13 * step(.45, t.x) - 9. * step(t.x, .45))); s = max(s, 1. - smoothstep(.045, .045 + fwidth(g.x) * 1.4, d)); }
          return s; }
        void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; float s = 0.; if (vUv.y > .999) { vec2 p = vec2(vUv.x, fract(vUv.y - (vUv.y >= 3. ? 3. : 1.))); s = cut(p); }
          float brush = vnoise(vec3(vUv.x * 2600., vUv.y * 40., 1.)); n = normalize(n + (brush - .5) * .10 * vec3(0., 0., 1.)); vec3 rf = reflect(-v, n); float wear = fbm(vW * .11); vec3 f0 = mix(vec3(.34, .31, .42), vec3(.66, .61, .74), wear); float fr = pow(1. - max(dot(n, v), 0.), 5.);
          vec3 c = (f0 + (1. - f0) * fr) * (studio(rf, .24) * .42 + haze(rf) * uHaze * .34); c = mix(c, vec3(.030, .022, .060) + vec3(.55, .42, 1.2) * .10, s * .92);
          float dist = length(cameraPosition - vW); vec3 air = mix(vec3(.004, .0035, .011), haze(-v) , uHaze); c = mix(c, air, (1. - exp(-pow(max(dist - 120., 0.) * .0034, 1.4))) * .85); gl_FragColor = vec4(c, uShow); }`});const e=[[58,3,1,.045,[.4,0,0]],[43.5,1.6,.7,.11,[.46,4.3,0]]];for(const[r,a,o,l,c]of e){const h=new xt(iM(r,a,o),this.metal);h.renderOrder=3,this.rings.push({mesh:h,speed:l,lean:c[0],phase:c[1]}),this.group.add(h)}const t=42e3,i=new Float32Array(t*4);for(let r=0;r<t*4;r++)i[r]=Math.random();const s=new St;s.setAttribute("position",new et(new Float32Array(t*3),3)),s.setAttribute("aSeed",new et(i,4)),this.plasma=new mt({transparent:!0,depthWrite:!0,blending:hs,uniforms:{uTime:{value:0},uShow:{value:0},uRadius:{value:47},uPixel:{value:800},uWild:{value:.3}},vertexShader:`attribute vec4 aSeed; uniform float uTime, uRadius, uPixel, uWild, uShow; varying float vA; varying vec3 vC; ${Zt}
        void main() { float life = fract(aSeed.w + uTime * (.22 + .3 * aSeed.z)), a = aSeed.x * 6.28318 + uTime * .55 + life * .9 * (aSeed.z - .2); vec3 ring = vec3(cos(a), 0., sin(a)); vec3 q = ring * 2.4 + vec3(0., uTime * .5, 0.);
          vec3 tear = vec3(vnoise(q * 1.7) - .5, vnoise(q * 1.7 + 17.) - .5, vnoise(q * 1.7 + 41.) - .5); float loose = pow(aSeed.y, 1.7) * (1. + 5. * uWild * vnoise(q * .8 + 5.)); float rag = smoothstep(.30, .62, vnoise(ring * 3.1 + vec3(0., uTime * .7, 0.))); vec3 p = ring * (uRadius + (aSeed.z - .5) * 1.6) + tear * (3.2 + 15. * loose * life) + vec3(0., (aSeed.y - .5) * .7, 0.) + ring * loose * life * 7.;
          vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = mix(.75, .22, loose) * (1. - life * .6); gl_PointSize = clamp(s * uPixel / -mv.z * .58, 1.2, 6.5); vA = (1. - life) * smoothstep(0., .1, life) * uShow * mix(.62, .8, loose) * (.22 + .95 * rag); vC = mix(vec3(1.6, 1.5, 2.6), vec3(.42, .36, 1.9), smoothstep(.0, .8, loose + life * .5)); }`,fragmentShader:"varying float vA; varying vec3 vC; void main() { float d = length(gl_PointCoord - .5); if (d > .46 || vA < .02) discard; float a = smoothstep(.5, .08, d); gl_FragColor = vec4(vC * a * vA * .62, 1.); }"}),this.halo=new hr(s,this.plasma),this.halo.frustumCulled=!1,this.halo.renderOrder=4,this.group.add(this.halo)}place(e,t,i,s){const r=new O(0,0,1),a=new O(1,0,0),o=new Bt,l=new Bt().setFromUnitVectors(r,s.clone().sub(i).normalize());this.group.position.copy(i);for(const c of this.rings){const h=c.phase+e*c.speed*9,u=c.lean+.13*Math.sin(e*.8+c.phase)+t*.12;c.mesh.quaternion.copy(l).multiply(o.setFromAxisAngle(r,h)).multiply(new Bt().setFromAxisAngle(a,u)).multiply(new Bt().setFromAxisAngle(r,e*c.speed*4-h))}this.halo.rotation.set(.3+.07*Math.sin(e*.5)+t*.05,0,.1+.05*Math.cos(e*.37))}}const Jh=[{at:-1,from:[0,0,112],aim:[0,0,0],fov:38},{at:Se.glass,from:[0,0,136],aim:[0,-7,0],fov:38},{at:Se.flake,from:[0,0,100],aim:[0,-3,0],fov:38}],aM=n=>Jh.findLast(e=>n>=e.at)??Jh[0],Qh="float a = .5 + .5 * sin(t * .92 + 1.3 * sin(t * .37)), b = .5 + .5 * sin(t * .53 + 2. + .8 * sin(t * .23)); return a * a * (3. - 2. * a) * (.40 + .60 * b);";class oM{hand=new Be;charge=0;to=new Be;roll(e){this.to.lerp(this.hand,.03),this.rock.rotation.set(.25+.13*Math.sin(e*.17)-.3*this.to.y,.085*e+.32*Math.sin(e*.13)+.42*this.to.x,.1*Math.sin(e*.11+1))}group=new Vn;uniforms={...Vt,uTime:{value:0},uGlow:{value:0},uOpen:{value:0},uFade:{value:1},uAir:{value:1}};rock;air;constructor(){const e=`uniform float uTime;
      float breath(float t) { ${Qh} }
      vec4 cells(vec3 p) { vec3 i = floor(p), f = fract(p), id = vec3(0.); float a = 8., b = 8.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), o = h33(i + g), r = g + o - f; float d = dot(r, r); if (d < a) { b = a; a = d; id = i + g + o; } else if (d < b) b = d; } return vec4(id, sqrt(b) - sqrt(a)); }
      vec3 warp(vec3 p) { return p * .98 + .75 * (vec3(vnoise(p * 1.9), vnoise(p * 1.9 + 9.), vnoise(p * 1.9 + 21.)) - .5) + .20 * (vec3(vnoise(p * 7.), vnoise(p * 7. + 9.), vnoise(p * 7. + 21.)) - .5); }
      float seam(vec3 p) { return cells(warp(p)).w; }
      // a breath goes through the stone from one side to the other, and that side wanders
      float late(vec3 p) { return 1.1 * (1. + dot(normalize(p + .01), normalize(vec3(sin(uTime * .11), cos(uTime * .17), sin(uTime * .07 + 2.) + .3)))); }
      float shape(vec3 p) { vec4 c = cells(warp(p)); float up = .035 * breath(uTime - late(c.xyz)) + .05 * vnoise(c.xyz * 3. + uTime * .16); // every plate rides on it for itself
        return 1. + .34 * (fbm(p * 1.4 + 3.) - .45) + .13 * (abs(vnoise(p * 2.6 + 8.) - .5) * 2. - .4) + .03 * (vnoise(p * 7.) - .5) - .07 * smoothstep(.12, .0, c.w) + up * smoothstep(.0, .10, c.w); }`;this.rock=new xt(new Ec(1,60),new mt({uniforms:this.uniforms,transparent:!0,vertexShader:`centroid varying vec3 vL, vW, vN; uniform float uOpen; ${Zt} ${e}
          void main() { vec3 p = normalize(position), t = normalize(cross(p, vec3(.31, .9, .2))), b = cross(p, t); float e = .012; vec3 a0 = p * shape(p), a1 = normalize(p + t * e), a2 = normalize(p + b * e); a1 *= shape(a1); a2 *= shape(a2); vec3 n = normalize(cross(a1 - a0, a2 - a0)); if (dot(n, p) < 0.) n = -n; vL = p; vN = normalize(mat3(modelMatrix) * n); vec4 w = modelMatrix * vec4(a0, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`centroid varying vec3 vL, vW, vN; uniform float uGlow, uOpen, uFade; ${Zt} ${xi} ${e}
          void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); n = normalize(n - (dnoise(vL * 9.) - n * dot(dnoise(vL * 9.), n)) * .16 - (dnoise(vL * 26.) - n * dot(dnoise(vL * 26.), n)) * .06);
            float s = seam(vL), px = min(fwidth(s), .05) + .002, facing = smoothstep(.04, .34, dot(normalize(vN), v)), now = breath(uTime - late(vL)), live = .34 + .55 * vnoise(vL * 2.2 + vec3(0., -uTime * .32, uTime * .11)) + .55 * now, alive = smoothstep(.30, .56, vnoise(vL * 1.5 + 11.)), wide = (.006 + .075 * pow(vnoise(vL * 2.7 + 4.), 2.)) * (.25 + .75 * uGlow) * (1. + .45 * now) * alive + uOpen * 1.6; float core = smoothstep(wide + px, wide * .35, s) * facing, lip = exp(-max(s - wide, 0.) * 26.) * alive * facing; // at the rim a crack is thinner than a pixel, and would glitter
            float rough = fbm3(vL * 3.); vec3 rock = mix(vec3(.006, .005, .008), vec3(.034, .027, .038), rough * rough * 1.6) * (.25 + 1.6 * max(dot(n, normalize(vec3(-.5, .8, .5))), 0.)); vec3 c = rock + (.04 + .3 * rough) * studio(reflect(-v, n), .35) * (.04 + .18 * pow(1. - max(dot(n, v), 0.), 4.));
            float vein = .55 + .9 * vnoise(vL * 5. + vec3(0., -uTime * .55, 0.)); c += vec3(.24, .085, .80) * lip * .60 * uGlow * live * vein; c = mix(c, (vec3(1.5, .85, 3.4) + vec3(3.4, 2.7, 3.2) * smoothstep(wide * .5, 0., s)) * vein * live * 1.35, core * smoothstep(0., .15, uGlow)); c += vec3(2.2, 1.5, 4.) * uOpen * uOpen; gl_FragColor = vec4(c, uFade); }`})),this.air=new xt(new Wn(1,1),new mt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,depthTest:!1,blending:hs,vertexShader:"varying vec2 q; void main() { q = position.xy * 2.; vec4 c = viewMatrix * modelMatrix[3]; c.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec2 q; uniform float uTime, uGlow, uOpen, uAir; ${Zt} float breath(float t) { ${Qh} } void main() { float r = length(q); vec2 d = q / max(r, .001); float ray = .55 + .9 * vnoise(vec3(d * 2.6, uTime * .13)) * vnoise(vec3(d * 7., uTime * .21 + 4.)), smoke = .6 + .8 * fbm(vec3(q * 3.2 + vec2(0., -uTime * .06), uTime * .05)); float a = (exp(-r * r * 9.) * .55 + exp(-r * 4.2) * .5 * ray) * smoke * smoothstep(1., .55, r); gl_FragColor = vec4(vec3(.100, .066, .32) * a * uGlow * (.78 + .32 * breath(uTime - 1.1)) * (1. + 14. * uOpen) * uAir, 1.); }`})),this.air.frustumCulled=!1,this.air.renderOrder=.5,this.rock.renderOrder=1,this.group.add(this.rock,this.air)}place(e,t,i,s,r,a){this.uniforms.uAir.value=(1-s)**1.5;const o=1-(1-s)**2,l=o<.4?1+3.5*o:2.4+5*(o-.4);this.uniforms.uTime.value=t;const c=this.charge;this.uniforms.uGlow.value=i*(1+.35*c),this.uniforms.uOpen.value=Math.min(1,.55*Math.min(1,o*1.6)+.07*c*c*(1-o)),this.uniforms.uFade.value=Math.max(0,1-Math.max(0,(o-.35)/.6))**3.5;const h=(2.6+3.6*Math.min(1,i))*l*r*(1+.5*c*o)*(1-.07*c*(1-o));this.rock.scale.setScalar(Math.max(.001,h)),this.roll(t),this.rock.material.depthTest=a,this.rock.renderOrder=a?1:7,this.air.scale.setScalar(74*r*(1+.35*(l-1))),this.group.position.copy(e);{const u=.1*c*c*(1-o)*r;this.group.position.x+=u*Math.sin(t*71),this.group.position.y+=u*Math.sin(t*83+1)}this.group.visible=s<1}}const qo=1.36,lM=.97,cM=.5,uM=25,hM=.04;class fM{constructor(e,t){this.rest=e,this.n=e.length/3,this.now=e.slice(),this.last=e.slice(),this.hold=new Float32Array(this.n);const i=new Set,s=[];for(let r=0;r<t.length;r+=3)for(let a=0;a<3;a++){const o=t[r+a],l=t[r+(a+1)%3],c=Math.min(o,l)*65536+Math.max(o,l);i.has(c)||(i.add(c),s.push(o,l))}this.thread=Uint16Array.from(s),this.length=Float32Array.from({length:s.length/2},(r,a)=>Math.hypot(...[0,1,2].map(o=>e[s[a*2]*3+o]-e[s[a*2+1]*3+o])))}rest;now;last;n;thread;length;hold;held=-1;awake=0;goal=new O;tension=0;lean=new O;grip=new O(0,0,-999);get holding(){return this.held>=0}grab(e){let t=1/0;const i=this.now,s=this.rest;for(let a=0;a<i.length;a+=3){const o=(i[a]-e.x)**2+(i[a+1]-e.y)**2+(i[a+2]-e.z)**2;o<t&&(t=o,this.held=a)}const r=this.held;for(let a=0;a<this.n;a++){const o=Math.hypot(s[a*3]-s[r],s[a*3+1]-s[r+1],s[a*3+2]-s[r+2]);this.hold[a]=o<uM?Math.max(0,1-hM*o):0}this.grip.set(s[r],s[r+1],s[r+2]),this.goal.set(i[r],i[r+1],i[r+2])}drag(e){this.goal.copy(e)}release(){this.held=-1}reset(){this.held=-1,this.awake=0,this.now.set(this.rest),this.last.set(this.rest),this.tension=0,this.lean.set(0,0,0)}step(){const{now:e,last:t,rest:i,n:s,thread:r,length:a,hold:o,held:l}=this;if(l>=0?this.awake=150:this.awake>0&&this.awake--,this.awake<=0)return this.tension>0?(this.reset(),!0):!1;for(let c=0;c<s*3;c+=3){const h=e[c],u=e[c+1],d=e[c+2],f=i[c]-h,m=i[c+1]-u,_=i[c+2]-d,v=f*f+m*m+_*_<(i[c]-t[c])**2+(i[c+1]-t[c+1])**2+(i[c+2]-t[c+2])**2?cM:lM;e[c]+=(h-t[c])*v+f*qo,e[c+1]+=(u-t[c+1])*v+m*qo,e[c+2]+=(d-t[c+2])*v+_*qo,t[c]=h,t[c+1]=u,t[c+2]=d}for(let c=0;c<2;c++){if(l>=0){const h=this.goal.x-e[l],u=this.goal.y-e[l+1],d=this.goal.z-e[l+2];for(let f=0,m=0;f<s;f++,m+=3){const _=o[f];_>0&&(e[m]+=h*_,e[m+1]+=u*_,e[m+2]+=d*_)}}for(let h=0,u=a.length;h<u;h++){const d=c?u-1-h:h,f=r[d*2]*3,m=r[d*2+1]*3,_=e[m]-e[f],v=e[m+1]-e[f+1],g=e[m+2]-e[f+2],x=Math.sqrt(_*_+v*v+g*g);if(x===0)continue;const S=.5*(1-a[d]/x);e[f]+=_*S,e[f+1]+=v*S,e[f+2]+=g*S,e[m]-=_*S,e[m+1]-=v*S,e[m+2]-=g*S}}return l>=0?this.lean.set(e[l]-i[l],e[l+1]-i[l+1],e[l+2]-i[l+2]):this.lean.multiplyScalar(.8),this.tension=Math.min(1,this.lean.length()/30),!0}}const zd=8,zn=1/60/zd,jh=12;function*dM(n,e,t=130){const i=Xn(11),s=n.position,r=s.length/3,a=[],o=new Float32Array(r).fill(1e9),l=y=>{let R=1;for(const b of e)R=Math.min(R,.52+.48*Math.min(1,Math.hypot(s[y*3]-b.on[0],s[y*3+1]-b.on[1],s[y*3+2]-b.on[2])/13));return R},c=new Float32Array(r);for(let y=0;y<r;y++)c[y]=(.75+.5*i())/l(y);for(let y=7,R=0;R<t;R++){yield,a.push(y);let b=-1,C=0;for(let L=0;L<r;L++){const N=Math.hypot(s[L*3]-s[y*3],s[L*3+1]-s[y*3+1],s[L*3+2]-s[y*3+2]);N<o[L]&&(o[L]=N);const U=o[L]*c[L];U>b&&(b=U,C=L)}y=C}const h=Float64Array.from(a.flatMap(y=>[s[y*3],s[y*3+1],s[y*3+2]])),u=(y,R)=>Math.hypot(s[y*3]-h[R*3],s[y*3+1]-h[R*3+1],s[y*3+2]-h[R*3+2]),d=[],f=new Map,m=[],_=[],v=[],g=[],x=[],S=new Int16Array(r),w=new Map;for(let y=0;y<r;y++){y%256===0&&(yield);let R=1e9,b=0;const C=new Float32Array(t);for(let N=0;N<t;N++)C[N]=u(y,N),C[N]<R&&(R=C[N],b=N);S[y]=b;const L=[];for(let N=0;N<t;N++)C[N]<R+1.7&&L.push(N);d.push(L)}const E=(y,R)=>{const b=y*256+R;let C=f.get(b);if(C===void 0){C=m.length/3,f.set(b,C);for(let L=0;L<3;L++)m.push(s[y*3+L]),_.push(n.normal[y*3+L]);for(let L=0;L<4;L++)v.push(n.info[y*4+L]);g.push(R)}return C},M=new Float64Array(t),p=new Float64Array(t*3);for(let y=0;y<n.index.length;y+=3){y%1536===0&&(yield);const[R,b,C]=[n.index[y],n.index[y+1],n.index[y+2]],L=new Set([...d[R],...d[b],...d[C]]);for(const U of L)x.push(E(R,U),E(b,U),E(C,U));const N=S[R];M[N]++;for(let U=0;U<3;U++)p[N*3+U]+=s[R*3+U];for(const[U,k]of[[R,b],[b,C],[C,R]]){const V=Math.min(S[U],S[k]),z=Math.max(S[U],S[k]);if(V!==z){const q=w.get(V*256+z)??[0,0,0,0];q[0]++;for(let H=0;H<3;H++)q[H+1]+=(s[U*3+H]+s[k*3+H])/2;w.set(V*256+z,q)}}}return{R:i,S:h,pos:m,nor:_,inf:v,own:g,idx:x,area:M,sum:p,touch:w,n:t}}class pM{constructor({R:e,S:t,pos:i,nor:s,inf:r,own:a,idx:o,area:l,sum:c,touch:h,n:u},d,f,m,_){this.begin=d,this.knocks=f,this.pose=m,this.water=_,this.count=u;const v=this.geometry;v.setAttribute("position",new ct(i,3)),v.setAttribute("aRest",new ct(i,3)),v.setAttribute("normal",new ct(s,3)),v.setAttribute("aInfo",new et(Uint8Array.from(r),4,!0)),v.setAttribute("aShard",new ct(a,1)),v.setIndex(o),v.boundingSphere=new oi(new O,120);const g=p=>new Float64Array(u*p),x=[...h.entries()].filter(([,p])=>p[0]>3);this.c=g(3),this.r=g(1),this.mass=g(1),this.p=g(3),this.q=g(4),this.v=g(3),this.w=g(3),this.p0=g(3),this.q0=g(4),this.held=new Uint8Array(u),this.grip=g(1),this.lost=new Uint8Array(u),this.free=new Uint8Array(u);for(let p=0;p<u;p++){const y=Math.max(1,l[p]);for(let R=0;R<3;R++)this.c[p*3+R]=l[p]?c[p*3+R]/y:t[p*3+R];this.r[p]=Math.max(.6,Math.sqrt(y*.055)),this.mass[p]=Math.max(.15,y/550)}this.pair=new Int16Array(x.length*2),this.mid=new Float64Array(x.length*3),this.force=new Float64Array(x.length),this.whole=new Uint8Array(x.length),this.slot=new Int32Array(x.length*2).fill(-1);const S=jh+1,w=new Float32Array(S*u*4).fill(-1),E=new Uint8Array(u);for(let p=0;p<u;p++)w.set([t[p*3],t[p*3+1],t[p*3+2],this.r[p]],p*S*4);x.forEach(([p,y],R)=>{const b=p>>8,C=p&255;this.pair[R*2]=b,this.pair[R*2+1]=C;for(let L=0;L<3;L++)this.mid[R*3+L]=y[L+1]/y[0];this.force[R]=Math.sqrt(y[0])*(.35+1.3*e()*e())});for(let p=0;p<u;p++){const y=Array.from({length:u},(C,L)=>L).filter(C=>C!==p).sort((C,L)=>Math.hypot(t[C*3]-t[p*3],t[C*3+1]-t[p*3+1],t[C*3+2]-t[p*3+2])-Math.hypot(t[L*3]-t[p*3],t[L*3+1]-t[p*3+1],t[L*3+2]-t[p*3+2])),R=y.filter(C=>h.has(Math.min(C,p)*256+Math.max(C,p))),b=[...R,...y.filter(C=>!R.includes(C))].slice(0,jh);for(const C of b){const L=(p*S+1+E[p])*4;w.set([t[C*3],t[C*3+1],t[C*3+2],0],L),x.forEach((N,U)=>{this.pair[U*2]===p&&this.pair[U*2+1]===C&&(this.slot[U*2]=L+3),this.pair[U*2]===C&&this.pair[U*2+1]===p&&(this.slot[U*2+1]=L+3)}),E[p]++}}const M=(p,y,R)=>{const b=new xc(p,y,R,An,hn);return b.needsUpdate=!0,b};this.map=M(w,S,u),this.pieces=M(new Float32Array(u*8),2,u),this.clock=d,this.reset()}begin;knocks;pose;water;geometry=new St;count;pieces;map;c;r;mass;p;q;v;w;p0;q0;pair;mid;force;whole;held;grip;lost;slot;clock;splashes=[];struck=[];free;onBreak=()=>{};onSplash=()=>{};listen=-1;head=new nt;turn=new Bt;reset(){const e=Xn(5);this.clock=this.begin,this.frame(this.begin),this.splashes.length=0,this.was=1,this.listen=-1,this.struck.length=0;const t=new O;for(let s=0;s<this.count;s++)t.set(this.c[s*3],this.c[s*3+1],this.c[s*3+2]).applyMatrix4(this.head),this.p.set([t.x,t.y,t.z],s*3),this.q.set([this.turn.x,this.turn.y,this.turn.z,this.turn.w],s*4),this.held[s]=1,this.lost[s]=this.free[s]=0,this.grip[s]=1.1+1.6*e();this.v.fill(0),this.w.fill(0),this.whole.fill(1);const i=this.map.image.data;for(const s of this.slot)s>=0&&(i[s]=0);this.map.needsUpdate=!0}frame(e){const t=this.pose(e);this.turn.copy(t.q),this.head.makeRotationFromQuaternion(this.turn).setPosition(t.x,t.y,t.z)}get broken(){let e=0;for(const t of this.whole)e+=1-t;return e/this.whole.length}get sound(){return!this.struck.length&&!this.knocks.some(e=>e.at>this.begin&&e.at-1/30<=this.clock)}get left(){let e=0;for(const t of this.held)e+=t;return e/this.count}nearest(e,t,i){let s=8,r=-1;for(let a=0;a<this.count;a++)if(this.held[a]){const o=Math.hypot(this.c[a*3]-e,this.c[a*3+1]-t,this.c[a*3+2]-i);o<s&&(s=o,r=a)}return r}strike(e,t){if(this.nearest(e.x,e.y,e.z)<0)return!1;const i=Math.min(3,this.struck.filter(a=>Math.hypot(a.on[0]-e.x,a.on[1]-e.y,a.on[2]-e.z)<9).length),s=this.left<.66,r=new O(e.x*.07,.25+e.y*.012,.8).normalize().addScaledVector(t,-.3).multiplyScalar(s?82:62+10*i);return this.struck.push({at:this.clock+.001,on:[e.x,e.y,e.z],push:[r.x,r.y,r.z],reach:s?60:5.8+1.2*i,all:s}),!0}to(e){e<this.clock-1e-4&&this.reset();const t=Math.min(...[...this.knocks,...this.struck].map(i=>i.at>this.begin?i.at:1/0))-1/60;if(this.clock<t){this.clock=Math.min(e,t),this.frame(this.clock);const i=new O;for(let s=0;s<this.count;s++)i.set(this.c[s*3],this.c[s*3+1],this.c[s*3+2]).applyMatrix4(this.head).toArray(this.p,s*3),this.turn.toArray(this.q,s*4)}for(;this.clock+1/60<=e+1e-6;)this.step(this.clock+1/60)}step(e){const{p:t,v:i,w:s,c:r,mass:a,count:o,lost:l,r:c}=this,h=new O;for(const u of[...this.knocks,...this.struck])if(u.at>this.clock&&u.at<=e){this.frame(u.at-.001);const d=this.struck.includes(u);if(d&&this.listen<0&&(this.listen=e+.07,this.was=this.left),d)if(u.all)this.held.fill(0);else{const f=this.nearest(...u.on);f>=0&&(this.held[f]=0,this.free[f]=1)}for(let f=0;f<o;f++){const m=f*3,_=Math.hypot(r[m]-u.on[0],r[m+1]-u.on[1],r[m+2]-u.on[2])/u.reach,v=Math.exp(-_*_);if(v<.01)continue;d&&(v>.3||u.all)&&(this.free[f]=1),h.set(r[m]-u.on[0],r[m+1]-u.on[1],r[m+2]-u.on[2]+5).normalize().multiplyScalar(.75*Math.hypot(...u.push)).add(new O(...u.push).multiplyScalar(.55)).multiplyScalar(v/Math.sqrt(a[f]+.35)).applyQuaternion(this.turn),i[m]+=h.x,i[m+1]+=h.y,i[m+2]+=h.z;const g=1.6*v/c[f];s[m]+=h.y*g,s[m+1]-=h.x*g,s[m+2]+=(h.x-h.y)*g*.5}}this.frame(this.clock);for(let u=0;u<zd;u++)this.sub(this.clock+(u+1)*zn);for(let u=0;u<o;u++)l[u]===1&&t[u*3+1]<this.water&&(l[u]=2,this.splashes.push([e,t[u*3],t[u*3+2],c[u]]),this.free[u]&&this.onSplash(c[u]),i[u*3]*=.2,i[u*3+1]*=.15,i[u*3+2]*=.2);this.clock=e,this.listen>0&&e>=this.listen&&(this.listen=-1,this.onBreak(Math.round((this.was-this.left)*this.count),this.left<.04))}was=1;sub(e){const{p:t,q:i,v:s,w:r,p0:a,q0:o,c:l,count:c,held:h,lost:u,grip:d,pair:f,mid:m,force:_,whole:v,r:g}=this,x=new O,S=this.turn;for(let M=0;M<c;M++)if(h[M]){const p=M*3;x.set(l[p],l[p+1],l[p+2]).applyMatrix4(this.head),t[p]-=x.x,t[p+1]-=x.y,t[p+2]-=x.z}const w=S.clone().invert(),E=new Bt;this.frame(e),w.premultiply(S);for(let M=0;M<c;M++)if(h[M]){const p=M*3;x.set(l[p],l[p+1],l[p+2]).applyMatrix4(this.head),t[p]+=x.x,t[p+1]+=x.y,t[p+2]+=x.z,E.fromArray(i,M*4).premultiply(w).toArray(i,M*4)}for(let M=0;M<c;M++){const p=M*3,y=M*4;if(u[M]){s[p+1]-=(u[M]===2?5:46)*zn;const z=Math.exp(-(u[M]===2?3:.15)*zn);for(let q=0;q<3;q++)s[p+q]*=z,r[p+q]*=z}else if(!h[M]){x.set(l[p]*1.16,l[p+1]*1.05,l[p+2]*1.2+1.5).applyMatrix4(this.head);const z=Math.exp(-2.1*zn);for(let H=0;H<3;H++)s[p+H]=(s[p+H]+((H?H===1?x.y:x.z:x.x)-t[p+H])*9*zn)*z,r[p+H]*=Math.exp(-.55*zn);const q=Math.hypot(x.x-t[p],x.y-t[p+1],x.z-t[p+2]);(this.free[M]?q>5:q>13&&M*.618%1>.66)&&(u[M]=1)}h[M]&&Math.hypot(s[p],s[p+1],s[p+2])>17*d[M]&&(h[M]=0);for(let z=0;z<3;z++)a[p+z]=t[p+z],t[p+z]+=s[p+z]*zn;const R=i[y],b=i[y+1],C=i[y+2],L=i[y+3],N=zn*.5,U=r[p],k=r[p+1],V=r[p+2];o[y]=R,o[y+1]=b,o[y+2]=C,o[y+3]=L,this.put(y,R+N*(U*L+k*C-V*b),b+N*(k*L+V*R-U*C),C+N*(V*L+U*b-k*R),L-N*(U*R+k*b+V*C))}for(let M=0;M<v.length;M++){if(!v[M])continue;const p=f[M*2],y=f[M*2+1];this.arm(p,m,M*3,zs),this.arm(y,m,M*3,Bs);const R=t[y*3]+Bs[0]-t[p*3]-zs[0],b=t[y*3+1]+Bs[1]-t[p*3+1]-zs[1],C=t[y*3+2]+Bs[2]-t[p*3+2]-zs[2],L=Math.hypot(R,b,C),N=1-Math.abs(i[p*4]*i[y*4]+i[p*4+1]*i[y*4+1]+i[p*4+2]*i[y*4+2]+i[p*4+3]*i[y*4+3]);if(L>.055*_[M]||N>9e-4*_[M]||u[p]||u[y]){this.part(M);continue}L>1e-7&&this.pull(p,y,zs,Bs,R/L,b/L,C/L,L);for(let U=0;U<4;U++){const k=i[p*4]*i[y*4]+i[p*4+1]*i[y*4+1]+i[p*4+2]*i[y*4+2]+i[p*4+3]*i[y*4+3]<0?-1:1,V=(i[p*4+U]+k*i[y*4+U])/2;i[p*4+U]+=(V-i[p*4+U])*.5,i[y*4+U]+=(k*V-i[y*4+U])*.5}this.norm(p*4),this.norm(y*4)}for(let M=0;M<c;M++){const p=M*3,y=M*4;if(h[M]){x.set(l[p],l[p+1],l[p+2]).applyMatrix4(this.head);const R=x.x-t[p],b=x.y-t[p+1],C=x.z-t[p+2];if(Math.hypot(R,b,C)>.075*d[M])h[M]=0;else{t[p]+=R*.55,t[p+1]+=b*.55,t[p+2]+=C*.55;const N=i[y]*S.x+i[y+1]*S.y+i[y+2]*S.z+i[y+3]*S.w<0?-1:1;i[y]+=(N*S.x-i[y])*.5,i[y+1]+=(N*S.y-i[y+1])*.5,i[y+2]+=(N*S.z-i[y+2])*.5,i[y+3]+=(N*S.w-i[y+3])*.5,this.norm(y)}}else if(!u[M]){x.set(t[p],t[p+1],t[p+2]).applyMatrix4(mM.copy(this.head).invert());const R=x.x/10.5,b=(x.y-2)/13,C=(x.z+1)/12,L=Math.hypot(R,b,C);L<1&&L>0&&(x.set(x.x/L,(x.y-2)/L+2,(x.z+1)/L-1).applyMatrix4(this.head),t[p]+=(x.x-t[p])*.12,t[p+1]+=(x.y-t[p+1])*.12,t[p+2]+=(x.z-t[p+2])*.12)}}for(let M=0;M<c;M++)if(!h[M]&&u[M]<2){for(let p=M+1;p<c;p++)if(!h[p]&&u[p]<2){const y=t[p*3]-t[M*3],R=t[p*3+1]-t[M*3+1],b=t[p*3+2]-t[M*3+2],C=(g[M]+g[p])*.42,L=y*y+R*R+b*b;if(L<C*C&&L>0){const N=Math.sqrt(L),U=(C-N)/N*.25;t[M*3]-=y*U,t[M*3+1]-=R*U,t[M*3+2]-=b*U,t[p*3]+=y*U,t[p*3+1]+=R*U,t[p*3+2]+=b*U}}}for(let M=0;M<c;M++){const p=M*3,y=M*4;for(let te=0;te<3;te++)s[p+te]=(t[p+te]-a[p+te])/zn;const R=Math.hypot(s[p],s[p+1],s[p+2]);if(R>160)for(let te=0;te<3;te++)s[p+te]*=160/R;const b=i[y],C=i[y+1],L=i[y+2],N=i[y+3],U=-o[y],k=-o[y+1],V=-o[y+2],z=o[y+3],q=N*z-b*U-C*k-L*V,H=2/zn*(q<0?-1:1);r[p]=H*(N*U+b*z+C*V-L*k),r[p+1]=H*(N*k-b*V+C*z+L*U),r[p+2]=H*(N*V+b*k-C*U+L*z);const W=Math.hypot(r[p],r[p+1],r[p+2]);if(W>14)for(let te=0;te<3;te++)r[p+te]*=14/W}}part(e){this.whole[e]=0;const t=this.map.image.data;for(const i of[this.slot[e*2],this.slot[e*2+1]])i>=0&&(t[i]=1);this.map.needsUpdate=!0}arm(e,t,i,s){const r=this.q,a=e*4,o=t[i]-this.c[e*3],l=t[i+1]-this.c[e*3+1],c=t[i+2]-this.c[e*3+2],h=r[a],u=r[a+1],d=r[a+2],f=r[a+3],m=2*(u*c-d*l),_=2*(d*o-h*c),v=2*(h*l-u*o);s[0]=o+f*m+u*v-d*_,s[1]=l+f*_+d*m-h*v,s[2]=c+f*v+h*_-u*m}pull(e,t,i,s,r,a,o,l){const{p:c,mass:h,r:u}=this,d=2.5/(u[e]*u[e])/h[e],f=2.5/(u[t]*u[t])/h[t],m=i[1]*o-i[2]*a,_=i[2]*r-i[0]*o,v=i[0]*a-i[1]*r,g=s[1]*o-s[2]*a,x=s[2]*r-s[0]*o,S=s[0]*a-s[1]*r,w=1/h[e],E=1/h[t],M=l/(w+E+(m*m+_*_+v*v)*d+(g*g+x*x+S*S)*f);c[e*3]+=r*M*w,c[e*3+1]+=a*M*w,c[e*3+2]+=o*M*w,c[t*3]-=r*M*E,c[t*3+1]-=a*M*E,c[t*3+2]-=o*M*E,this.spin(e*4,m*M*d,_*M*d,v*M*d),this.spin(t*4,-g*M*f,-x*M*f,-S*M*f)}spin(e,t,i,s){const r=this.q,a=r[e],o=r[e+1],l=r[e+2],c=r[e+3];t*=.5,i*=.5,s*=.5,this.put(e,a+t*c+i*l-s*o,o+i*c+s*a-t*l,l+s*c+t*o-i*a,c-t*a-i*o-s*l)}norm(e){const t=this.q;this.put(e,t[e],t[e+1],t[e+2],t[e+3])}put(e,t,i,s,r){const a=this.q,o=Math.hypot(t,i,s,r);a[e]=t/o,a[e+1]=i/o,a[e+2]=s/o,a[e+3]=r/o}show(){this.frame(this.clock);const e=this.pieces.image.data,t=this.head.clone().invert(),i=this.turn.clone().invert(),s=new O,r=new Bt;for(let a=0;a<this.count;a++){s.set(this.p[a*3],this.p[a*3+1],this.p[a*3+2]).applyMatrix4(t),r.set(this.q[a*4],this.q[a*4+1],this.q[a*4+2],this.q[a*4+3]).premultiply(i);const o=a*3;let l=this.held[a]?0:1;this.lost[a]&&(l=2);const c=new O(this.c[o],this.c[o+1],this.c[o+2]),h=s.sub(c.clone().applyQuaternion(r));e.set([h.x,h.y,h.z,l,r.x,r.y,r.z,r.w],a*8)}this.pieces.needsUpdate=!0}}const zs=new Float64Array(3),Bs=new Float64Array(3),mM=new nt;class gM{grid;nx;nxy;max;at;step;unit;band;constructor(e){const t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));this.grid=new Int8Array(e,4+t),this.nx=i.n[0],this.nxy=i.n[0]*i.n[1],this.max=i.n.map(s=>s-1.001),this.at=i.at,this.step=i.step,this.band=i.band,this.unit=i.band/127}far(e,t,i){const s=(e-this.at[0])/this.step,r=(t-this.at[1])/this.step,a=(i-this.at[2])/this.step,o=this.max;if(!(s>0&&r>0&&a>0&&s<o[0]&&r<o[1]&&a<o[2]))return this.band;const l=s|0,c=r|0,h=a|0,u=s-l,d=r-c,f=a-h,m=this.grid,_=this.nx,v=this.nxy,g=l+_*c+v*h,x=m[g]+(m[g+1]-m[g])*u,S=m[g+_]+(m[g+_+1]-m[g+_])*u,w=m[g+v]+(m[g+v+1]-m[g+v])*u,E=m[g+v+_]+(m[g+v+_+1]-m[g+v+_])*u,M=x+(S-x)*d;return(M+(w+(E-w)*d-M)*f)*this.unit}out(e,t,i,s){const a=this.far(e+.4,t,i)-this.far(e-.4,t,i),o=this.far(e,t+.4,i)-this.far(e,t-.4,i),l=this.far(e,t,i+.4)-this.far(e,t,i-.4),c=Math.hypot(a,o,l);if(c<1e-6){const h=Math.hypot(e,t*.4,i)||1;s[0]=e/h,s[1]=t*.4/h,s[2]=i/h;return}s[0]=a/c,s[1]=o/c,s[2]=l/c}}class vM{target=new Nt(1024,512,{type:Jt,depthBuffer:!1,wrapS:Ii});scene=new Na;eye=new Ia(-1,1,1,-1,0,1);constructor(){const{uBack:e,uWorldTime:t}=Vt,i=new xt(new Wn(2,2),new mt({uniforms:{uBack:e,uWorldTime:t},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 u; uniform vec3 uBack; uniform float uWorldTime; ${Zt} ${my} void main() { float a = (u.x - .5) * 6.2831853, e = (u.y - .5) * 3.1415927; vec3 d = vec3(sin(a) * cos(e), sin(e), -cos(a) * cos(e)); gl_FragColor = vec4(paint(d), fbm(d * vec3(3., 7., 3.) + vec3(0., 0., uWorldTime * .02))); }`}));i.frustumCulled=!1,this.scene.add(i),Vt.uAir.value=this.target.texture}async ready(e){e.setRenderTarget(this.target);const t=e.compileAsync(this.scene,this.eye);e.setRenderTarget(null),await t}paint(e){e.setRenderTarget(this.target),e.render(this.scene,this.eye)}}const _M="varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }",vr="varying vec2 u; uniform vec2 uTexel;",xM=vr+`
uniform sampler2D tColor, tDepth; uniform vec2 uLens; uniform float uFocus, uRange, uAperture;
float dist(vec2 p) { float z = texture2D(tDepth, p).r * 2. - 1.; return 2. * uLens.x * uLens.y / (uLens.y + uLens.x - z * (uLens.y - uLens.x)); }
void main() {
  vec3 c = vec3(0.); float w = 0., coc = 0., nearest = 1e9;
  for (int i = 0; i < 4; i++) { vec2 p = u + (vec2(float(i & 1), float(i >> 1)) - .5) * uTexel; vec3 s = min(texture2D(tColor, p).rgb, vec3(40.)); float k = 1. / (1. + max(s.r, max(s.g, s.b))); c += s * k; w += k; float d = dist(p); nearest = min(nearest, d); }
  float d = nearest; coc = (d - uFocus); coc = sign(coc) * max(abs(coc) - uRange, 0.) / d * uAperture;
  gl_FragColor = vec4(c / w, clamp(coc, -1., 1.));
}`,yM=vr+`
uniform sampler2D tPrep; uniform float uRadius, uJitter;
void main() {
  vec4 c0 = texture2D(tPrep, u); vec3 far = c0.rgb, near = vec3(0.); float fw = 1., nw = 0., nc = 0.;
  float own = max(c0.a, 0.); float a = uJitter * 6.2831 + fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * .6;
  for (int i = 1; i <= TAPS; i++) {
    float r = sqrt((float(i) - .5) / float(TAPS)); a += 2.39996323; vec2 o = vec2(cos(a), sin(a)) * r * uRadius; vec4 s = texture2D(tPrep, u + o * uTexel);
    float f = smoothstep(r - .12, r + .12, min(max(s.a, 0.), max(own, s.a > c0.a ? own : s.a))); far += s.rgb * f; fw += f;
    float m = smoothstep(r - .12, r + .12, max(-s.a, 0.)); near += s.rgb * m; nw += m;
  }
  nc = clamp(nw / float(TAPS) * 1.9, 0., 1.);
  vec3 f = far / fw, n = nw > 0. ? near / nw : f;
  gl_FragColor = vec4(mix(f, n, nc), max(nc, smoothstep(.04, .28, own)));
}`,MM=vr+`
uniform sampler2D tIn; uniform float uFirst, uKnee;
void main() {
  vec2 t = uTexel; vec3 a = texture2D(tIn, u + t * vec2(-1., -1.)).rgb, b = texture2D(tIn, u + t * vec2(1., -1.)).rgb, c = texture2D(tIn, u + t * vec2(-1., 1.)).rgb, d = texture2D(tIn, u + t * vec2(1., 1.)).rgb, e = texture2D(tIn, u).rgb;
  vec3 s = (a + b + c + d) * .125 + e * .5;
  if (uFirst > .5) { float l = max(s.r, max(s.g, s.b)); s *= smoothstep(uKnee * .5, uKnee * 1.6, l) / (1. + l * .05); }
  gl_FragColor = vec4(s, 1.);
}`,SM=vr+`
uniform sampler2D tIn, tAdd; uniform float uSpread;
void main() { vec3 s = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += texture2D(tIn, u + vec2(float(x), float(y)) * uTexel).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(s / 16. * uSpread + texture2D(tAdd, u).rgb, 1.); }`,wM=vr+`
uniform sampler2D tColor, tBlur, tBloom, tPrep; uniform float uExposure, uBloom, uGrain, uTime, uVignette, uFringe, uWhite, uBlack, uAspect, uSat, uIris, uStreak; uniform vec4 uRing; uniform vec3 uWhiteColor, uShadow, uTint;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 film(vec3 x) { x = max(vec3(0.), x - .0012); vec3 y = (x * (6.2 * x + .5)) / (x * (6.2 * x + 1.7) + .06); return y; } // Hejl and Burgess-Dawson, already in display space
void main() {
  vec2 c = u - .5, p = u;
  float ring_ = 0.; if (uRing.w > .001) { vec2 q = (c - uRing.xy) * vec2(uAspect, 1.); float l = length(q) + 1e-4, e = l - uRing.z; p -= q / l / vec2(uAspect, 1.) * e * exp(-e * e * 700.) * uRing.w * 1.2; ring_ = uRing.w * (exp(-e * e * 90000.) * .9 + exp(-abs(e) * 26.) * .28); }
  vec2 f = c * dot(c, c) * uFringe; vec3 sharp = vec3(texture2D(tColor, p + f).r, texture2D(tColor, p).g, texture2D(tColor, p - f).b);
  vec4 b = texture2D(tBlur, p); vec3 soft = vec3(texture2D(tBlur, p + f).r, b.g, texture2D(tBlur, p - f).b);
  vec3 col = mix(min(sharp, vec3(60.)), soft, b.a) + texture2D(tBloom, p).rgb * uBloom;
  if (uStreak > .001) { vec3 q = col; float wsum = 1.; for (int i = 1; i <= 9; i++) { float k = float(i) / 9., w = 1. - k * .6; vec2 d = vec2(c.x * .10, -.30) * k * uStreak; q += (min(texture2D(tColor, p + d).rgb, vec3(30.)) + min(texture2D(tColor, p - d * .3).rgb, vec3(30.))) * w * .5; wsum += w; } col = mix(col, q / wsum, min(1., uStreak * 2.)); }
  float vig = 1. - uVignette * smoothstep(.12, .62, dot(c * vec2(1., .92), c * vec2(1., .92))); col *= vig * uExposure * uTint * (1. - uBlack) * (1. - uBlack);
  col += vec3(1.5, 1.15, 2.1) * ring_;
  if (uIris > .001) { float r = length(c * vec2(uAspect, 1.)); col *= 1. - uIris * smoothstep(.10, .42 + (1. - uIris) * .8, r); }
  float l0 = dot(col, vec3(.2126, .7152, .0722)); col = max(mix(vec3(l0), col, uSat), 0.);
  col = film(col) + uShadow * (1. - smoothstep(0., .25, l0));
  float g = hash(gl_FragCoord.xy + floor(uTime * 24.) * vec2(37.7, 91.3)) + hash(gl_FragCoord.yx * .5 + floor(uTime * 24.) * 17.3) - 1.; float l = dot(col, vec3(.3, .6, .1));
  col += g * uGrain * (.35 + .65 * (1. - l)) * smoothstep(-.02, .10, l + .02);
  col = mix(col, uWhiteColor, uWhite);
  gl_FragColor = vec4(col + (hash(gl_FragCoord.xy + 5.) - .5) / 255., 1.);
}`,Gs=(n,e,t={})=>new mt({vertexShader:_M,fragmentShader:n,uniforms:{uTexel:{value:new Be},...e},defines:t,depthTest:!1,depthWrite:!1}),it=n=>({value:n});class bM{constructor(e,t,i){this.renderer=e;const s=Jt;this.target=new Nt(4,4,{type:s,samples:t,depthTexture:new Fi(4,4,Cn)}),this.half=[0,1].map(()=>new Nt(4,4,{type:s,depthBuffer:!1}));for(let r=0;r<6;r++)this.chain.push(new Nt(4,4,{type:s,depthBuffer:!1})),this.up.push(new Nt(4,4,{type:s,depthBuffer:!1}));this.blur=Gs(yM,{tPrep:it(null),uRadius:it(1),uJitter:it(0)},{TAPS:i}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}renderer;look={focus:160,range:14,aperture:1.25,exposure:1,bloom:.5,knee:1,grain:.05,vignette:.62,fringe:.006,white:0,black:0,sat:1,iris:0,streak:0,ring:0,ringAt:0,ringX:0,ringY:0,time:0};whiteColor=new He("#f3ecff");tint=new He(1,1,1);shadow=new He(.012,.009,.026);target;blind=!1;half;chain=[];up=[];scene=new Na;eye=new Ia(-1,1,1,-1,0,1);quad=new xt(new Wn(2,2));prep=Gs(xM,{tColor:it(null),tDepth:it(null),uLens:it(new Be),uFocus:it(1),uRange:it(1),uAperture:it(1)});blur;down=Gs(MM,{tIn:it(null),uFirst:it(0),uKnee:it(1)});rise=Gs(SM,{tIn:it(null),tAdd:it(null),uSpread:it(.9)});print=Gs(wM,{tColor:it(null),tBlur:it(null),tBloom:it(null),tPrep:it(null),uExposure:it(1),uBloom:it(0),uGrain:it(0),uTime:it(0),uVignette:it(0),uFringe:it(0),uWhite:it(0),uBlack:it(0),uAspect:it(1),uSat:it(1),uIris:it(0),uStreak:it(0),uRing:it(new ht),uWhiteColor:it(this.whiteColor),uShadow:it(this.shadow),uTint:it(this.tint)});async ready(){for(const[e,t]of[[this.prep,this.half[0]],[this.blur,this.half[0]],[this.down,this.half[0]],[this.rise,this.half[0]],[this.print,null]]){this.quad.material=e,this.renderer.setRenderTarget(t);const i=this.renderer.compileAsync(this.scene,this.eye);this.renderer.setRenderTarget(null),await i}}settle(){this.renderer.readRenderTargetPixels(this.chain[5],0,0,1,1,new Uint16Array(4))}resize(e,t){this.target.setSize(e,t);for(const i of this.half)i.setSize(Math.ceil(e/2),Math.ceil(t/2));this.chain.forEach((i,s)=>{const r=4<<s;i.setSize(Math.max(2,Math.ceil(e/r)),Math.max(2,Math.ceil(t/r))),this.up[s].setSize(i.width,i.height)})}draw(e,t,i){e.uniforms.uTexel.value.set(1/i.width,1/i.height),this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.eye)}render(e,t){const i=this.look,s=this.renderer,r=(c,h)=>{for(const u in h)c.uniforms[u].value=h[u]};s.setRenderTarget(this.target),s.clear(),s.render(e,t);const[a,o]=this.half;this.prep.uniforms.uLens.value.set(t.near,t.far),r(this.prep,{tColor:this.target.texture,tDepth:this.target.depthTexture,uFocus:i.focus,uRange:i.range,uAperture:i.aperture}),this.draw(this.prep,a,this.target),r(this.blur,{tPrep:a.texture,uRadius:a.height*.03}),this.draw(this.blur,o,a);let l=a;this.chain.forEach((c,h)=>{r(this.down,{tIn:l.texture,uFirst:h===0?1:0,uKnee:i.knee}),this.draw(this.down,c,l),l=c});for(let c=this.chain.length-2;c>=0;c--)r(this.rise,{tIn:l.texture,tAdd:this.chain[c].texture}),this.draw(this.rise,this.up[c],l),l=this.up[c];this.print.uniforms.uRing.value.set(i.ringX,i.ringY,i.ringAt,i.ring),r(this.print,{tColor:this.target.texture,tBlur:o.texture,tBloom:l.texture,tPrep:a.texture,uExposure:i.exposure,uBloom:i.bloom,uGrain:i.grain,uTime:i.time,uVignette:i.vignette,uFringe:i.fringe,uWhite:i.white,uBlack:i.black,uAspect:this.target.width/this.target.height,uSat:i.sat,uIris:i.iris,uStreak:i.streak}),this.blind||this.draw(this.print,null,this.target)}}const EM=[...Fy.map(([n,e])=>[n,e*.12]),...la.map(n=>[n.at,n.force])],Xo=2.2,TM=new O(0,1,0),AM=new Be,ef=new O,RM=new O;function $o(n,e,t){const i=n*e+t*17.13,s=Math.floor(i),r=i-s,a=o=>{const l=Math.sin(o*127.1+t*311.7)*43758.5453;return(l-Math.floor(l))*2-1};return Yt(a(s),a(s+1),r*r*r*(r*(r*6-15)+10))}function CM(n){const e=(i,s,r)=>n<i?0:s*(1-Math.exp(-(n-i)/.18))*Math.exp(-(n-i)/r);return tn(n,[[0,0],[6.5,.17],[16,.13],[23,.19],[28.4,.02],[29.5,.02],[37,.09],[44,.04],[45.3,.04],[54,.1],[63.5,0]])*(1+.28*Math.sin(n*.61+.8)+.16*Math.sin(n*.27+2))+e(Se.soften,.52,2.4)+e(Se.light+.34,.42,2.1)}class PM extends Dn{constructor(e){super(),this.one=e}one;traverse(e){e(this.one)}traverseVisible(){}}class LM{constructor(e,t,i){this.renderer=e,this.post=new bM(e,t,i),this.scene.add(this.dust,this.seed.group)}renderer;scene=new Na;camera=new pn(38,1,2,2200);post;forest=new Ky;swarm;sky=new tM;instrument=new rM;dust=sM();seed=new oM;waited=0;chamber;lake;mask;face;ages;guises;trail=new Qy;letters;calm=0;springs;shell;touch;skin;turn=1;lean=0;hand=new O(0,0,60);handSeen=0;company=!1;orbit=0;spun=0;last=-1;time=0;look={angle:.6,tilt:-.72,far:96,speed:.8};async load(e,t){const i=new dm,s=async S=>{const w=await S;return t(),w},[,r,a,o,l,c,h,u,d,f,,m]=await Promise.all([s(this.forest.load(i,e).then(()=>{this.scene.add(this.forest.group)})),s(fetch(`${e}data/her.bin`).then(S=>{if(!S.ok)throw new Error(`her ${S.status}`);return S.arrayBuffer()})),s(i.loadAsync(`${e}tex/stone.webp`)),s(i.loadAsync(`${e}tex/stone-n.webp`)),s(i.loadAsync(`${e}img/portrait.webp`)),s(i.loadAsync(`${e}tex/carving.webp`)),s(i.loadAsync(`${e}tex/rubber.webp`)),s(i.loadAsync(`${e}tex/rubber-grain.webp`)),s(fetch(`${e}data/song.bin`).then(S=>S.arrayBuffer())),s(fetch(`${e}data/touch.bin`).then(S=>{if(!S.ok)throw new Error(`touch ${S.status}`);return S.arrayBuffer()})),s(document.fonts.load('600 40px "Gelasio"')),s(i.loadAsync(`${e}tex/skin.webp`))]);this.pulse=new Uint8Array(d),this.wind();const[_,v]=Zy(r);this.skin=await Ys(La.grow(_)),this.swarm=new eM(new gM(f)),this.springs=new fM(_.cage,_.faces),this.mask=new xt(this.skin.geometry,(this.ages=Vh(Bo,Go,Hh))[0]);const g={position:this.skin.position,normal:this.skin.normal,info:this.skin.geometry.attributes.aInfo.array,index:this.skin.geometry.index.array};this.shell=new pM(await Ys(dM(g,Xh)),Se.glass,Xh,Pa,an-3),await Pi(),this.mask.material.uniforms.uPieces.value=this.shell.pieces,this.mask.material.uniforms.uMap.value=this.shell.map;const x=new St().setAttribute("position",new et(this.springs.now,3)).setIndex(new et(_.faces,1));x.boundingSphere=new oi(new O(0,3,0),90),this.touch=new xt(x),this.touch.matrixAutoUpdate=!1;{const S=await Ys(La.grow(v));this.face=new xt(S.geometry,(this.guises=Vh(Py,Bo,Go))[0]),this.letters=new Ty(S.position,S.normal),this.scene.add(this.letters.points,this.trail.mesh),await Pi()}u.wrapS=u.wrapT=Ii,u.anisotropy=8,this.mask.material.uniforms.uCap.value=h,this.mask.material.uniforms.uGrain.value=u,this.face.material.uniforms.uShut.value=.16,this.face.material.uniforms.uCap.value=h,this.face.material.uniforms.uGrain.value=u,this.face.material.uniforms.uBehind.value=this.behind.texture,m.anisotropy=8,this.face.material.uniforms.uSkin.value=m,c.anisotropy=8,this.mask.material.uniforms.uCarve.value=this.face.material.uniforms.uCarve.value=c,this.mask.material.uniforms.uBehind.value=this.behind.texture,this.mask.renderOrder=1,this.face.renderOrder=2,this.mask.frustumCulled=this.face.frustumCulled=!1;{const S=this.face.geometry,w=My(S.attributes.aRest.array,S.attributes.normal.array,S.index.array,m.image);await Pi(),this.chamber=new by(a,o,l,w)}await Pi();{const S=this.forest.uniforms;this.lake=new Ny(S.uBark.value,S.uBarkN.value,await Ys(Dy())),this.scene.add(this.lake.group)}this.scene.add(this.sky.mesh,this.swarm.group,this.face,this.mask,this.instrument.group,this.chamber.group)}meets(e){return this.mask.updateMatrixWorld(),this.touch.matrixWorld.copy(this.mask.matrixWorld),e.intersectObject(this.touch,!1)[0]?.point??null}async first(){await this.post.ready(),await this.make(this.seed.group),await this.make(this.dust)}async make(e){this.renderer.setRenderTarget(this.post.target);const t=this.renderer.compileAsync(e,this.camera,this.scene);this.renderer.setRenderTarget(null),await t}async warm(e){const t=new Set,i=[],s=new Set;this.scene.traverse(c=>{const h=c.material;if(h&&!t.has(h)){t.add(h),i.push(c);for(const u of Object.values(h.uniforms??{}))u.value instanceof Gt&&u.value.image&&!u.value.isRenderTargetTexture&&s.add(u.value)}});let r=0;const a=[3,40,80,100,117,120.3,121.4,126,128,131],o=s.size+i.length+this.ages.length+this.guises.length+6+a.length,l=()=>(e(++r/o),Pi());for(const c of s){const h=c.image;h.decode&&await h.decode().catch(()=>{}),this.renderer.initTexture(c),await l()}for(const c of i)await this.make(new PM(c)),await l();for(const c of[...this.ages,...this.guises]){const h=new xt(this.shell.geometry,c);await this.make(h),await l()}await this.air.ready(this.renderer),await this.trail.ready(this.renderer),this.post.blind=!0;for(let c=0;c<6;c++)this.forest.solo=c,this.draw(3),this.post.settle(),await l();this.forest.solo=-1;for(const c of a)this.draw(c),this.post.settle(),await l();this.post.blind=!1,this.reset()}wait(e,t,i){const s=this.post.look;this.waited=e;for(const a of this.scene.children)a.visible=a===this.dust||a===this.seed.group;const r=this.frame(0,!0);this.glow=t*(1+.35*i),this.openSeed(0,this.glow,!0),this.dust.material.uniforms.uTime.value=e,this.dust.material.uniforms.uShow.value=.18*t,Vt.uHaze.value=0,Object.assign(s,{time:e,white:0,black:0,iris:0,streak:0,sat:1,exposure:1.12,aperture:.72,grain:.05,bloom:.62+.25*i,knee:1,vignette:.62,focus:r-8,range:22}),this.last=-1,this.post.render(this.scene,this.camera)}glow=1;openSeed(e,t,i=!1){const s=this.forest.uniforms,r=new O(0,3,15),a=zt(e/Xo),o=e+this.waited;let l=1;if(i||(this.camera.getWorldDirection(r).multiplyScalar(90).add(this.camera.position),l=90/248*(Math.tan(this.camera.fov*Math.PI/360)/Math.tan(15*Math.PI/360))),this.seed.place(r,o,t,a,l,i),a<1){const c=t*(1+this.seed.charge)*5*kt(e/.9)*(1-a)**2;s.uLamp.value.set(0,3,22).applyMatrix4(this.camera.matrixWorldInverse),s.uLampColor.value.add(new He(2.7,2,8.6).multiplyScalar(c))}}reset(){this.orbit=this.spun=0,this.last=-1,this.swarm.reset(),this.springs.reset(),this.skin.follow(this.springs.now),this.look.angle=.6}resize(e,t,i,s=i){this.renderer.getPixelRatio()!==i&&this.renderer.setPixelRatio(i);const r=this.renderer.getSize(new Be);(r.x!==e||r.y!==t)&&this.renderer.setSize(e,t);const a=new Be(Math.round(e*s),Math.round(t*s));this.post.resize(a.x,a.y),this.behind.setSize(Math.ceil(a.x/2),Math.ceil(a.y/2)),this.camera.aspect=e/t,this.height=a.y,this.lens()}height=1;lens(){const e=Math.tan(this.camera.fov*Math.PI/360)*2;this.camera.updateProjectionMatrix(),this.forest.uniforms.uFrame.value=e/2*Math.max(.62,this.camera.aspect),this.forest.uniforms.uPixel.value=e/this.height,this.mask&&(this.mask.material.uniforms.uPixel.value=this.face.material.uniforms.uPixel.value=e/this.height),this.letters&&(this.letters.points.material.uniforms.uPixel.value=this.height/e),this.instrument.plasma.uniforms.uPixel.value=this.dust.material.uniforms.uPixel.value=this.height/e}ahead(e){return this.read(this.way,Math.min(e,Se.glass))}climbed(e){const t=Math.max(0,e-Se.soften),i=Math.max(0,Math.min(e,69)-Se.surge);return 7e-4*t*t+3.4*i**2.6}draw(e){const t=this.last<0||e<this.last||e-this.last>1?0:e-this.last;t===0&&e!==this.last&&this.jump(),this.last=this.time=e,this.forest.uniforms.uNow.value=e,this.forest.uniforms.uStrokes.value=this.forest.uniforms.uStroke.value.some(h=>e-h.w<5&&e>=h.w)?8:0;const i=e>=Se.glass,s=e>=Se.chamber,r=this.post.look;r.time=e,Vt.uWorldTime.value=e,this.feel(e,t)&&this.skin.follow(this.springs.now),this.seed.group.visible=!1,this.forest.group.visible=!i,this.sky.mesh.visible=!s,this.mask.visible=!s&&e<Se.rise,this.face.visible=!s,this.letters.points.visible=this.trail.mesh.visible=!1,this.swarm.group.visible=e<Se.soften,this.dust.visible=!s,this.instrument.group.visible=i&&!s,this.chamber.group.visible=s,this.post.shadow.setRGB(.012,.009,.026),r.white=r.black=r.iris=r.streak=r.ring=0,r.sat=1,r.exposure=1,r.aperture=.72,r.grain=.05,r.bloom=.5,r.knee=1,r.vignette=.62,this.watch(t);{const h=this.forest.uniforms;h.uReach.value+=((this.among&&e<Se.surge?1:0)-h.uReach.value)*(1-Math.exp(-(e<Se.soften?3.2:1.5)*t)),h.uReachWay.value.copy(this.hand).sub(this.camera.position).normalize()}s?this.drawChamber(e):i?this.drawOrbit(e,t):this.drawForest(e),this.mask?.material.uniforms.uScreen.value.set(this.post.target.width,this.post.target.height);const a=i&&!s;if(a&&this.air.paint(this.renderer),this.lake.group.visible=a,Vt.uNight.value=a?1:0,a){const h=this.lake,u=this.post.target;h.resize(u.width,u.height),h.set(e,this.instrument.plasma.uniforms.uPixel.value,EM,la,this.shell.splashes),h.reflect(this.camera),h.water.visible=!1;const d=this.dust.visible;this.dust.visible=!1,this.renderer.setRenderTarget(h.mirror),this.renderer.clear(),this.renderer.render(this.scene,h.eye),this.dust.visible=d,h.water.visible=!0}i&&this.mask.visible&&(this.mask.visible=!1,this.window(e>=Se.shake||this.shell.left<1),this.renderer.setRenderTarget(this.behind),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.mask.visible=!0);const o=this.face.material.uniforms;a&&this.face.visible&&o.uClear.value>0&&(this.face.visible=!1,this.window(!0),this.renderer.setRenderTarget(this.behind),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.face.visible=!0);const l=a&&e>115.9&&e<Se.rise+.9;this.trail.mesh.visible=l;const c=Yh(e);l?(this.trail.take(this.renderer,this.scene,this.camera,this.face,this.post.target,t,Math.min(c===null?.8:.52,2.1*Od(e)*(1-.9*this.calm))),this.face.visible=!1):this.trail.forget(),this.post.render(this.scene,this.camera)}among=!1;watch(e){const t=this.face.material.uniforms.uGaze.value,i=this.company?1:0,s=this.face.position;t.lerp(AM.set(.02+i*.36*zt((this.hand.x-s.x)/34,-1,1),.04+i*.2*zt((this.hand.y-s.y-3)/26,-1,1)),1-Math.exp(-7*e))}feel(e,t){const i=this.swarm,s=this.springs;let r=!1;if(e<Se.soften)for(e<i.clock-.5&&i.reset();i.clock+1/60<=e+1e-6;)i.step(e-i.clock>.25);if(e<Se.soften||e>=Se.glass||t===0)return s.tension>0&&(s.reset(),r=!0),this.owed=0,r;for(this.owed=Math.min(this.owed+t,3/60);this.owed>=1/60;)this.owed-=1/60,r=s.step()||r;return r}owed=0;jump(){this.orbit=0}frame(e,t=!1){const i=aM(e),s=new O(...i.aim),r=new O(...i.from).sub(s).multiplyScalar(t?262/112:1),a=r.length(),o=t?15:i.fov;return r.multiplyScalar(Yt(1,.42,this.lean)*Math.min(1.5,Math.max(1,.92/this.camera.aspect))).applyAxisAngle(TM,this.orbit),s.y+=3,this.camera.position.copy(s).add(r),t&&s.set(0,3.5,14),this.camera.fov!==o&&(this.camera.fov=o,this.lens()),e>=Se.glass&&(this.camera.position.y=Math.max(this.camera.position.y,an+3.2)),this.camera.lookAt(s),this.camera.updateMatrixWorld(),a}way=new Float32Array(1);turned=new Float32Array(1);wind(){const e=this.pulse.length/3;this.turned=new Float32Array(e+1),this.way=new Float32Array(e+1);for(let t=0;t<e;t++)this.way[t+1]=this.way[t]+CM(t/60)/60;for(let t=Se.glass*60;t<e;t++)this.turned[t+1]=this.turned[t]+.5*this.spinSpeed(t/60)/60}read(e,t){const i=Math.max(0,Math.min(e.length-1.001,t*60)),s=Math.floor(i);return Yt(e[s],e[s+1]??e[s],i-s)}pulse=new Uint8Array(3);hits(e,t){const i=Math.max(0,e*60),s=Math.floor(i),r=this.pulse[s*3+t]??0,a=this.pulse[s*3+3+t]??0;return Yt(r,a,i-s)/255}window(e){const t=this.behind,i=t.width,s=t.height,r=new O;if(t.scissorTest=!e,e)return;let a=1,o=-1,l=1,c=-1;this.mask.updateMatrixWorld();for(let d=0;d<8;d++)r.set(d&1?15:-16,d&2?32:-25,d&4?15:-12).applyMatrix4(this.mask.matrixWorld).project(this.camera),a=Math.min(a,r.x),o=Math.max(o,r.x),l=Math.min(l,r.y),c=Math.max(c,r.y);const h=Math.max(0,Math.floor((a/2+.38)*i)),u=Math.max(0,Math.floor((l/2+.34)*s));t.scissor.set(h,u,Math.min(i,Math.ceil((o/2+.62)*i))-h,Math.min(s,Math.ceil((c/2+.66)*s))-u)}async measure(){let e=1e9;for(let t=0;t<14;t++){const i=performance.now();if(this.post.blind=!0,this.draw(80+t/60),this.post.settle(),this.post.blind=!1,e=Math.min(e,performance.now()-i),t>2&&e>150)break;await Pi()}return this.reset(),e}air=new vM;behind=new Nt(4,4,{type:Jt});spinSpeed(e){return tn(e,[[67.5,1.5],[70,.55],[98,.6],[104,1.7],[113.5,1.1],[120,2.4],[127,1.6]])}drawForest(e){const t=this.mask.material.uniforms,i=this.face.material.uniforms,s=this.forest.uniforms,r=this.post.look,a=e>=Se.soften?1:0,o=Math.max(0,e-Se.surge),l=Os(e,Se.gather,2)*(1-a),c=Oh(e,Se.soften,.72),h=Oh(e,Se.light+.34,1.35),u=this.springs.lean,d=this.springs.tension,f=105*o**2.6;this.mask.position.set(.7*Math.sin(e*.43),.9*Math.sin(e*.61+1)+f,0),this.mask.rotation.set(.03*Math.sin(e*.37+2),.055*Math.sin(e*.29),.014*Math.sin(e*.33));const m=this.frame(e);this.face.position.set(this.mask.position.x+.6,this.mask.position.y-2.2,-19),this.face.rotation.copy(this.mask.rotation),this.face.scale.setScalar(.98),this.face.visible=!0,this.mask.scale.set(1,1,1),this.mask.geometry=this.skin.geometry,this.mask.material=this.ages[a?Go:Bo],t.uTime.value=e,i.uWhole.value=1,i.uInner.value=i.uMetal.value=0,i.uTime.value=e;const _=(.02+.98*kt(e/Xo))*(1+l*.5+(e<27.5?.42*this.hits(e,2):0));t.uKey.value.setRGB(5,4.5,5.9).multiplyScalar(_*(1+c*3+h*5)),t.uFill.value.setRGB(1.15,1.2,3.1).multiplyScalar(_*(1+h*2)),i.uKey.value.copy(t.uKey.value).multiplyScalar(.55),i.uWarm.value=a,i.uDusk.value=1,i.uHandLight.value.copy(this.hand),i.uHandColor.value.setRGB(.7,.5,.8).multiplyScalar(this.handSeen),t.uGaze.value.set(zt((this.hand.x-0)/70,-1,1)*.34*this.handSeen+.05*$o(e,.7,40),zt((this.hand.y-18)/60,-1,1)*.16*this.handSeen+.03*$o(e,.6,41));const v=[18.5,21.3,24.13,27.32];t.uLid.value=zt(tn(e,[[15.62,1],[16.02,.05],[17.2,.12]])+(e>17?.04*Math.sin(e*.7)-.1*l:0)+v.reduce((M,p)=>M+(e<p?kt(1-(p-e)/.11):kt(1-(e-p-.04)/.32)),0));const g=t.uGaze.value;g.x+=tn(e,[[15.9,-.3],[16.7,-.28],[16.84,.02],[19,.02],[19.12,.36],[21.2,.34],[21.34,-.1],[22.7,-.42],[24.5,-.4],[24.66,0],[26.4,.02],[26.52,.26],[27.15,.26],[27.3,0]]),g.y+=tn(e,[[27.5,0],[29.3,.12]]),s.uClick.value=this.hits(e,2)*tn(e,[[0,.5],[15,.5],[27,1.1],[29.4,1.2],[29.5,.4]]),t.uFlash.value=l*.16+c*.6,t.uCrack.value=0,t.uBass.value.setScalar(this.hits(e,0));const x=this.swarm.magnet.strength;t.uField.value=a?0:x*(.3+.45*this.hits(e,0)+.8*l);const S=this.handSeen*(e<Se.soften?1:.55);t.uHandLight.value.copy(this.hand),t.uHandColor.value.setRGB(1.5,1.15,2.6).multiplyScalar(S),s.uLamp.value.copy(this.hand).applyMatrix4(this.camera.matrixWorldInverse),s.uLampColor.value.setRGB(a?2.6:1.1,a?.95:.85,a?1.2:2).multiplyScalar(S*.9),s.uMoon.value.set(-96,118,92).applyMatrix4(this.camera.matrixWorldInverse),s.uMoonColor.value.setRGB(3.3,2.95,4.7).multiplyScalar(_*(.85+.25*$o(e,.2,9))*(1+h*5+c*2+o)),s.uTime.value=e+this.waited,s.uHer.value.copy(this.mask.position).add(new O(0,3,0)),s.uTension.value=d,s.uHand.value.copy(this.springs.grip).add(this.mask.position),s.uHandPull.value.set(u.x,u.y).multiplyScalar(.55);{const M=kt(e/1.7);s.uDim.value=M,this.face.material=this.guises[0],i.uGone.value=i.uClear.value=i.uVein.value=0,t.uForestDim.value.setScalar(M),t.uAlpha.value=i.uAlpha.value=kt((e-.1)/.55)}const w=tn(e,[[0,.08],[Xo,1],[27.5,1],[29.4,2.1],[29.5,1.35],[34,1.05],[45,1.1],[64,1.35],[65.3,3]])+h*5+c*2;s.uKey.value.setRGB(.62,.52,1).multiplyScalar(w),s.uMist.value.setRGB(.05,.04,.14).multiplyScalar(.55+.45*w),s.uSky.value.setRGB(.1,.09,.2).multiplyScalar(.7+.3*w);{const M=s.uHer.value.clone().applyMatrix4(this.camera.matrixWorldInverse);s.uMid.value.set(M.x/-M.z,M.y/-M.z+.05,-M.z+26),Vt.uBack.value.set(0,3,0).sub(this.camera.position).normalize()}const E=Math.max(0,e-Se.soften);s.uFlesh.value=a,s.uFront.value=1.5*(1-Math.exp(-1.25*E)),s.uWet.value=Yt(.8,1.15,kt(E/3)),s.uBreath.value=tn(e,[[0,.05],[12,.12],[27.5,.16],[29.5,.3],[40,.2],[60,.26],[64,.42]])+.22*a*s.uReach.value,this.openSeed(e,Yt(this.glow,1,kt(e))),this.mask.visible=!0,this.forest.place(this.ahead(e),this.climbed(e),this.camera),a||(this.swarm.draw(this.mask),this.swarm.material.uniforms.uKey.value.copy(t.uKey.value),this.swarm.material.uniforms.uShow.value=_*(1+h*1.5)),this.dust.material.uniforms.uTime.value=e,this.dust.material.uniforms.uShow.value=.1+.25*l+h+.12*this.handSeen,Vt.uHaze.value=0;{const M=kt(E/2.4);this.post.tint.setRGB(Yt(1,1.05,M),Yt(1,.97,M),1),this.post.shadow.setRGB(Yt(.012,.026,M),Yt(.009,.006,M),Yt(.026,.018,M))}r.focus=m-4,r.range=26,r.aperture=1.05,r.white=c**1.4+h**1.6,r.bloom=.5+l*.5+c*1.6+h*2.4,r.exposure=1.12+o*.4,r.streak=zt((o-.75)/.6)*.34,this.wave(e,Se.soften,1.4,.06,.84),this.wave(e,Se.light+.34,1.5,.04,.64),r.iris=e>=Se.light&&e<Se.light+.34?kt((e-Se.light)/.34):0,r.black=kt((e-Se.black)/.12)}wave(e,t,i,s,r){const a=(e-t)/i,o=this.post.look;if(a<0||a>=1)return;const l=this.mask.position.clone().add(new O(0,3,0)).project(this.camera);o.ring=.95*(1-a),o.ringAt=Yt(s,r,1-(1-a)**4),o.ringX=l.x/2,o.ringY=l.y/2}drawOrbit(e,t){const i=this.mask.material.uniforms,s=this.face.material.uniforms,r=this.post.look;this.orbit+=(this.turn<0?-.16:this.orbit<-.004?.16:0)*t,this.turn>0&&this.orbit>0&&(this.orbit=0),this.spun=this.read(this.turned,e);const a=S=>la.reduce((w,E)=>{const M=e-S-E.at;return M<0||M>4?w:w+E.force*(1-Math.exp(-26*M))*Math.exp(-2.1*M)*(.78+.22*Math.cos(6.5*M))},0),o=e*.45,l=e>=Se.shake,c=Math.max(0,e-Se.flake),h=.55*(l?1:0)*(c?0:1)*this.hits(e,0),u=this.frame(e),d=ay.some(S=>e>=S&&e<S+oy);{const S=ef.copy(this.face.position).project(this.camera),w=RM.copy(this.hand).project(this.camera),E=c>1.6&&e<Se.turn&&this.company&&Math.hypot((S.x-w.x)*this.camera.aspect,S.y-w.y)<.42;this.calm+=((E?1:0)-this.calm)*(1-Math.exp(-t*(E?3.2:1.6)))}const f=kt((c-1.4)/1.6),m=Gy(e,this.calm),_=this.calm>.6?null:Yh(e);this.face.quaternion.copy(m.q),this.face.material=this.guises[_===0?1:_===1?2:0],s.uClear.value=_===2?1:0,this.face.position.set(.4,-.5-f,-7.5+f*3.5).applyQuaternion(m.q).add(ef.set(m.x,m.y,m.z));{const S=e-Se.turn;s.uGone.value=Math.max(0,S/ac),s.uVein.value=.9*[125.58,125.95,126.3,126.67].reduce((w,E)=>e<E?w:Math.max(w,Math.exp(-5*(e-E))*(.45+(E-125.58)*.5)),0)+kt(S+.25)*1.2,this.face.visible&&=S<ac}this.face.scale.setScalar(.62+.2*f),this.write(e),this.mask.geometry=this.shell.geometry,this.mask.material=this.ages[Hh],this.mask.scale.set(1,1,1);{const S=Pa(e);this.mask.position.set(S.x,S.y,S.z),this.mask.quaternion.copy(S.q),this.mask.visible=S.z<150,this.mask.visible&&(this.shell.to(e),this.shell.show(),i.uSplit.value=this.shell.sound?0:1)}s.uWhole.value=1,s.uWarm.value=s.uDusk.value=0,i.uAlpha.value=s.uAlpha.value=1;for(const S of[i,s])S.uTime.value=o,S.uFlash.value=0,S.uKey.value.setRGB(4.4,3.9,5.6);i.uMetal.value=tn(e,[[67.5,.16],[76,.44],[98.4,.6],[113.5,.7]])+.14*Math.abs(a(.12)),i.uCrack.value=l?la.reduce((S,w)=>S+.085*(.5+Math.abs(w.force))*Os(e,w.at,.1),0)+.55*Hy(e):1;for(const S of[i,s])S.uBass.value.setScalar(h);s.uInner.value=tn(e,[[98.4,0],[120,.25],[127,.8]]),s.uMetal.value=tn(e,[[98.4,0],[120,.42],[122.9,.5],[125.4,.1]]);const v=e>=Se.handLight&&e<Se.shake?this.handSeen*Os(e,Se.handLight,1.2):0;for(const S of[i,s])S.uHandLight.value.copy(this.hand),S.uHandColor.value.setRGB(3.4,3,5).multiplyScalar(v);Vt.uBack.value.set(0,3,0).sub(this.camera.position).normalize().add(new O(0,.1,0)).normalize(),Vt.uHaze.value=d?0:tn(e,[[67.5,1],[124,1],[126,1.15]]);const g=this.instrument;g.metal.uniforms.uShow.value=1-Os(e,Se.flake,8),g.metal.uniforms.uTime.value=e,g.plasma.uniforms.uTime.value=o,g.plasma.uniforms.uShow.value=tn(e,[[67.5,.8],[70,1],[78,1],[88,.7]])*(1-Os(e,Se.flake,8)),g.plasma.uniforms.uWild.value=.25+.6*Math.abs(a(.05)),g.halo.position.y=tn(e,[[96,-7],[98.4,-19],[113,-19],[115,-9]]),g.place(this.spun,1.6*a(.02),new O(0,3,0),this.camera.position),this.dust.material.uniforms.uTime.value=e,this.dust.material.uniforms.uShow.value=.35,r.focus=u-5,r.range=u>122?90:u>90?26:13,r.aperture=.75*(1-kt((e-Se.turn+.7)/.7)),r.bloom=d?.16:.24,r.knee=1.7,r.vignette=.5;const x=kt((e-119)/4);this.post.tint.setRGB(Yt(.93,1.07,x),Yt(1,.99,x),Yt(1.07,.93,x)),r.black=1-(1-(1-zt((e-Se.black-2.52)/.7))**2)}write(e){const t=this.letters.points,i=e-Se.turn;t.visible=i>0&&i<6,t.material.uniforms.uT.value=i,e<Se.chamber&&t.visible&&(this.face.updateMatrixWorld(),t.material.uniforms.uHead.value.copy(this.face.matrixWorld))}drawChamber(e){this.write(e),this.post.tint.setRGB(1,1,1);const t=this.chamber,i=this.post.look,s=this.look,r=15+s.far*Math.sin(s.tilt),a=s.far*Math.cos(s.tilt);this.camera.position.set(Math.sin(s.angle)*a,r,Math.cos(s.angle)*a),this.camera.fov!==42&&(this.camera.fov=42,this.lens()),this.camera.lookAt(0,15+25*kt((e-129.4)/4),0),this.camera.updateMatrixWorld(),t.update(e,this.camera,this.instrument.plasma.uniforms.uPixel.value),i.focus=s.far+40,i.range=220,i.aperture=.35,i.bloom=.24,i.vignette=.6,i.exposure=1}}function DM(n,e){const t=Math.min(Math.max(n,e?1:1.5),e?1.5:2),i=[t,...[1.5,1.25].filter(r=>r<t)],s=i[i.length-1];return[...i.map(r=>({fine:r,plain:e})),...e?[]:[{fine:s,plain:!0}],...[1,.8].filter(r=>r<s).map(r=>({fine:r,plain:!0}))]}class NM{constructor(e){this.list=e}list;step=0;mean=1/60;slow=0;well=0;since=0;climbed=!1;best=0;from=0;before=0;settled=!1;get now(){return this.list[this.step]}begin(e,t){this.heavy=this.fit(e,t),this.light=this.fit(e*.8,t),this.enter(!1)}fit(e,t){let i=0;const s=this.list.length-1,r=()=>e*(this.list[i].fine/this.list[0].fine)**2*(this.list[i].plain&&!this.list[0].plain?.85:1);for(;i<s&&r()>13.5;)i++;for(;e>9&&i<s&&this.list[i].fine>t&&this.list[i+1].fine>=t&&!this.list[i+1].plain;)i++;return i}heavy=0;light=0;inHeavy=!1;enter(e){this.inHeavy!==e&&(this.inHeavy?this.heavy=this.step:(this.heavy=Math.max(this.heavy,this.step),this.light=this.step)),this.inHeavy=e;const t=e?this.heavy:this.light,i=t!==this.step;return this.go(t,!1),this.best=Math.max(0,t-1),this.before=0,this.mean=1/60,this.settled=!1,i}feel(e,t){if(this.mean+=(e-this.mean)*.05,this.since+=e,this.settled)return!1;if(this.slow=this.mean>1/50?this.slow+e:0,this.well=this.mean<1/56?this.well+e:0,this.slow>(this.mean>1/35?.5:1.2)&&this.since>1.5){if(this.climbed&&this.since<12&&(this.best=this.step+1),!this.before||this.step<=this.from)this.from=this.step,this.before=this.mean;else if(this.area(this.step)<.6*this.area(this.from)&&this.mean>this.before*.93)return this.settled=!0,this.go(this.from,!0);let i=this.step;const s=this.list.length-1;for(;i<s&&(i===this.step||this.area(i)*this.mean>this.area(this.step)*1/52);)i++;if(i!==this.step)return this.go(i,!1)}return t&&this.well>6&&this.step>this.best?(this.before=0,this.go(this.step-1,!0)):!1}area(e){return this.list[e].fine**2*(this.list[e].plain?.85:1)}go(e,t){return this.step=e,this.climbed=t,this.slow=this.well=this.since=0,!0}}const IM="./",Bd=new URLSearchParams(location.search),Gd=matchMedia("(pointer: coarse)").matches,bs=new dx({antialias:!1,powerPreference:"high-performance"});document.body.append(bs.domElement);const sn=new Uy,At=new LM(bs,4,Gd?28:48),Hc=()=>Math.min(devicePixelRatio,2),mi=new NM(DM(Hc(),Gd)),lr=()=>{At.resize(innerWidth,innerHeight,Hc(),mi.now.fine),At.forest.plain=mi.now.plain,At.lake&&(At.lake.plain=mi.now.plain)};addEventListener("resize",lr);lr();const Vc=Bd.has("still");let Di=performance.now(),tf=0,Yo=0,Ko=0;const UM=n=>{const e=Math.min(.1,(n-Di)/1e3);Di=n,tf+=e,Yo+=(.12+.88*sn.grown-Yo)*(1-Math.exp(-e*1.8)),Ko+=((sn.near?1:0)-Ko)*(1-Math.exp(-e*5)),At.seed.charge=Math.min(1,Math.max(0,At.seed.charge+(sn.leaving?e/3.4:sn.holding?e/2.8:-e*1.6))),At.seed.hand.set(sn.hand.x,sn.hand.y),At.wait(tf,Yo,Ko)};Vc||At.first().then(()=>{Di=performance.now(),bs.setAnimationLoop(UM)});try{let n=0,e=0;const t=()=>sn.progress(n*.225+e/12*.225);await Promise.all([cy((i,s)=>{n=i/s,t()}),At.load(IM,()=>{e++,t()})]),Vc||(await At.warm(i=>sn.progress(.45+.52*i)),mi.begin(await At.measure(),Hc()),lr(),sn.progress(1))}catch(n){throw sn.fail("the light did not catch — please reload"),n}At.lake.plain=mi.now.plain;const FM=Iy(At,bs.domElement);Object.assign(window,{__show:{at:n=>At.draw(n),show:At,engine:bt,renderer:bs,quality:mi,post:At.post,songTime:Dd,startSong:Ld},__ready:!0});if(Vc)sn.remove();else{sn.onHold=t=>{t?bt.core.resume().then(()=>{sn.holding&&bt.charge.trigger()}):bt.charge.stopAll()},hy(At.chamber.which,At.chamber.verse.lines.length),await sn.ready();const n=Number(Bd.get("t")??0);await bt.core.resume(),n||(bt.charge.cells.activeVoices.value===0&&bt.charge.trigger(),await new Promise(t=>setTimeout(t,1300))),await Ld(n,n?.4:2.6),bt.charge.stopAll(),Di=performance.now();let e=!1;bs.setAnimationLoop(t=>{const i=Math.min(.1,(t-Di)/1e3),s=Di;Di=t,FM(i);const r=Dd(),a=r>=Se.black+.2&&r<Se.chamber;a!==e&&(e=a,mi.enter(a)&&lr()),At.draw(r),!(document.hidden||t-s>400)&&mi.feel(i,At.post.look.white>.9||At.post.look.black>.97)&&lr()})}
