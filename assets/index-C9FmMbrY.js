(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const $l="188",Id=0,Bc=1,Ud=2,qr=1,Fd=2,ks=3,pi=0,qt=1,Zt=2,rs=0,qs=1,ls=2,Gc=3,Hc=4,Vh=5,ji=100,Od=101,kd=102,zd=103,Bd=104,Gd=200,Fo=201,Hd=202,Vd=203,Wh=204,na=205,Wd=206,qd=207,Xd=208,$d=209,Yd=210,Kd=211,Zd=212,Jd=213,Qd=214,Oo=0,ko=1,zo=2,Zs=3,Bo=4,Go=5,Ho=6,Vo=7,qh=0,jd=1,ep=2,ei=0,Xh=1,$h=2,Yh=3,Kh=4,Zh=5,Jh=6,Qh=7,jh=300,mi=301,Li=302,Xr=303,$r=304,cs=1e3,Qn=1001,Wo=1002,bt=1003,Da=1004,Vc=1005,jt=1006,tp=1007,us=1008,mn=1009,ef=1010,tf=1011,Js=1012,Yl=1013,Cn=1014,on=1015,un=1016,Kl=1017,Zl=1018,hs=1020,nf=35902,sf=35899,rf=1021,af=1022,An=1023,ni=1026,Kn=1027,Jl=1028,Ql=1029,Di=1030,jl=1031,ec=1033,Yr=33776,Kr=33777,Zr=33778,Jr=33779,qo=35840,Xo=35841,$o=35842,Yo=35843,Ko=36196,Zo=37492,Jo=37496,Qo=37488,jo=37489,ia=37490,el=37491,tl=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,ll=37815,cl=37816,ul=37817,hl=37818,fl=37819,dl=37820,pl=37821,ml=36492,gl=36494,vl=36495,_l=36283,xl=36284,sa=36285,Ml=36286,np=3200,Wc=0,ip=1,fi="",Qt="srgb",ra="srgb-linear",aa="linear",dt="srgb",Na=7680,sp=519,rp=512,ap=513,op=514,of=515,lp=516,cp=517,lf=518,cf=519,up=35044,qc=35048,Xc="300 es",Rn=2e3,oa=2001;function hp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fp(){const n=Qs("canvas");return n.style.display="block",n}const $c={};function Yc(...n){const e="THREE."+n.shift();console.log(e,...n)}function uf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=uf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=uf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function jn(...n){const e=n.join(" ");e in $c||($c[e]=!0,We(...n))}function dp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const pp={[Oo]:Oo,[zo]:Ho,[Bo]:Bo,[Zs]:Go,[ko]:ko,[Ho]:zo,[Vo]:Vo,[Go]:Zs};class Ii{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ia=Math.PI/180,yl=180/Math.PI;function ir(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function mp(n,e){return(n%e+e)%e}function Ua(n,e,t){return(1-t)*n+t*e}function Sl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function tc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function vp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class Be{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Lt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],p=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(h!==_||l!==p||c!==f||u!==m){let v=l*p+c*f+u*m+h*_;v<0&&(p=-p,f=-f,m=-m,_=-_,v=-v);let g=1-o;if(v<.9995){const M=Math.acos(v),w=Math.sin(M);g=Math.sin(g*M)/w,o=Math.sin(o*M)/w,l=l*g+p*o,c=c*g+f*o,u=u*g+m*o,h=h*g+_*o}else{l=l*g+p*o,c=c*g+f*o,u=u*g+m*o,h=h*g+_*o;const M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],p=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*h+l*f-c*p,e[t+1]=l*m+u*p+c*h-o*f,e[t+2]=c*m+u*f+o*p-l*h,e[t+3]=u*m-o*h-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),p=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=p*u*h+c*f*m,this._y=c*f*h-p*u*m,this._z=c*u*m+p*f*h,this._w=c*u*h-p*f*m;break;case"YXZ":this._x=p*u*h+c*f*m,this._y=c*f*h-p*u*m,this._z=c*u*m-p*f*h,this._w=c*u*h+p*f*m;break;case"ZXY":this._x=p*u*h-c*f*m,this._y=c*f*h+p*u*m,this._z=c*u*m+p*f*h,this._w=c*u*h-p*f*m;break;case"ZYX":this._x=p*u*h-c*f*m,this._y=c*f*h+p*u*m,this._z=c*u*m-p*f*h,this._w=c*u*h+p*f*m;break;case"YZX":this._x=p*u*h+c*f*m,this._y=c*f*h+p*u*m,this._z=c*u*m-p*f*h,this._w=c*u*h-p*f*m;break;case"XZY":this._x=p*u*h-c*f*m,this._y=c*f*h-p*u*m,this._z=c*u*m+p*f*h,this._w=c*u*h+p*f*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=i+o+h;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fa=new O,Kc=new Lt;class qe{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],p=i[2],f=i[5],m=i[8],_=s[0],v=s[3],g=s[6],M=s[1],w=s[4],S=s[7],A=s[2],y=s[5],d=s[8];return r[0]=a*_+o*M+l*A,r[3]=a*v+o*w+l*y,r[6]=a*g+o*S+l*d,r[1]=c*_+u*M+h*A,r[4]=c*v+u*w+h*y,r[7]=c*g+u*S+h*d,r[2]=p*_+f*M+m*A,r[5]=p*v+f*w+m*y,r[8]=p*g+f*S+m*d,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,p=o*l-u*r,f=c*r-a*l,m=t*h+i*p+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=p*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oa.makeScale(e,t)),this}rotate(e){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oa.makeRotation(-e)),this}translate(e,t){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Oa=new qe,Zc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){const n={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ra]:{primaries:e,whitePoint:i,transfer:aa,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}const nt=_p();function ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function as(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fi;class xp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fi===void 0&&(Fi=Qs("canvas")),Fi.width=e.width,Fi.height=e.height;const s=Fi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ti(t[i]/255)*255):t[i]=ti(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Mp=0;class nc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ka(s[a].image)):r.push(ka(s[a]))}else r=ka(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let yp=0;const za=new O;class Ot extends Ii{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,i=Qn,s=Qn,r=jt,a=us,o=An,l=mn,c=Ot.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ir(),this.name="",this.source=new nc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(za).x}get height(){return this.source.getSize(za).y}get depth(){return this.source.getSize(za).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cs:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cs:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=jh;Ot.DEFAULT_ANISOTROPY=1;class ut{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=je(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],f=l[5],m=l[9],_=l[2],v=l[6],g=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-_)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+_)<.1&&Math.abs(m+v)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,S=(f+1)/2,A=(g+1)/2,y=(u+p)/4,d=(h+_)/4,x=(m+v)/4;return w>S&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=y/i,r=d/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=y/s,r=x/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=d/r,s=x/r),this.set(i,s,r,t),this}let M=Math.sqrt((v-m)*(v-m)+(h-_)*(h-_)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(v-m)/M,this.y=(h-_)/M,this.z=(p-u)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sp extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new nc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wt extends Sp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class hf extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wp extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class it{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,h,p,f,m,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,p,f,m,_,v)}set(e,t,i,s,r,a,o,l,c,u,h,p,f,m,_,v){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=p,g[3]=f,g[7]=m,g[11]=_,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const p=a*u,f=a*h,m=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*u,f=l*h,m=c*u,_=c*h;t[0]=p+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*u,f=l*h,m=c*u,_=c*h;t[0]=p-_*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*u,f=a*h,m=o*u,_=o*h;t[0]=l*u,t[4]=m*c-f,t[8]=p*c+_,t[1]=l*h,t[5]=_*c+p,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=_-p*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+m,t[10]=p-_*h}else if(e.order==="XZY"){const p=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+_,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*u,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bp,e,Ep)}lookAt(e,t,i){const s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),oi.crossVectors(i,sn),oi.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),oi.crossVectors(i,sn)),oi.normalize(),dr.crossVectors(sn,oi),s[0]=oi.x,s[4]=dr.x,s[8]=sn.x,s[1]=oi.y,s[5]=dr.y,s[9]=sn.y,s[2]=oi.z,s[6]=dr.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],p=i[9],f=i[13],m=i[2],_=i[6],v=i[10],g=i[14],M=i[3],w=i[7],S=i[11],A=i[15],y=s[0],d=s[4],x=s[8],R=s[12],T=s[1],C=s[5],D=s[9],N=s[13],U=s[2],z=s[6],H=s[10],B=s[14],W=s[3],G=s[7],Z=s[11],se=s[15];return r[0]=a*y+o*T+l*U+c*W,r[4]=a*d+o*C+l*z+c*G,r[8]=a*x+o*D+l*H+c*Z,r[12]=a*R+o*N+l*B+c*se,r[1]=u*y+h*T+p*U+f*W,r[5]=u*d+h*C+p*z+f*G,r[9]=u*x+h*D+p*H+f*Z,r[13]=u*R+h*N+p*B+f*se,r[2]=m*y+_*T+v*U+g*W,r[6]=m*d+_*C+v*z+g*G,r[10]=m*x+_*D+v*H+g*Z,r[14]=m*R+_*N+v*B+g*se,r[3]=M*y+w*T+S*U+A*W,r[7]=M*d+w*C+S*z+A*G,r[11]=M*x+w*D+S*H+A*Z,r[15]=M*R+w*N+S*B+A*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],f=e[14],m=e[3],_=e[7],v=e[11],g=e[15],M=l*f-c*p,w=o*f-c*h,S=o*p-l*h,A=a*f-c*u,y=a*p-l*u,d=a*h-o*u;return t*(_*M-v*w+g*S)-i*(m*M-v*A+g*y)+s*(m*w-_*A+g*d)-r*(m*S-_*y+v*d)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],f=e[11],m=e[12],_=e[13],v=e[14],g=e[15],M=t*o-i*a,w=t*l-s*a,S=t*c-r*a,A=i*l-s*o,y=i*c-r*o,d=s*c-r*l,x=u*_-h*m,R=u*v-p*m,T=u*g-f*m,C=h*v-p*_,D=h*g-f*_,N=p*g-f*v,U=M*N-w*D+S*C+A*T-y*R+d*x;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/U;return e[0]=(o*N-l*D+c*C)*z,e[1]=(s*D-i*N-r*C)*z,e[2]=(_*d-v*y+g*A)*z,e[3]=(p*y-h*d-f*A)*z,e[4]=(l*T-a*N-c*R)*z,e[5]=(t*N-s*T+r*R)*z,e[6]=(v*S-m*d-g*w)*z,e[7]=(u*d-p*S+f*w)*z,e[8]=(a*D-o*T+c*x)*z,e[9]=(i*T-t*D-r*x)*z,e[10]=(m*y-_*S+g*M)*z,e[11]=(h*S-u*y-f*M)*z,e[12]=(o*R-a*C-l*x)*z,e[13]=(t*C-i*R+s*x)*z,e[14]=(_*w-m*A-v*M)*z,e[15]=(u*A-h*w+p*M)*z,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,p=r*c,f=r*u,m=r*h,_=a*u,v=a*h,g=o*h,M=l*c,w=l*u,S=l*h,A=i.x,y=i.y,d=i.z;return s[0]=(1-(_+g))*A,s[1]=(f+S)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(f-S)*y,s[5]=(1-(p+g))*y,s[6]=(v+M)*y,s[7]=0,s[8]=(m+w)*d,s[9]=(v-M)*d,s[10]=(1-(p+_))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Oi.set(s[0],s[1],s[2]).length();const o=Oi.set(s[4],s[5],s[6]).length(),l=Oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);const c=1/a,u=1/o,h=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,t.setFromRotationMatrix(Sn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Rn,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(i-s),p=(t+e)/(t-e),f=(i+s)/(i-s);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Rn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===oa)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Rn,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-s),p=-(t+e)/(t-e),f=-(i+s)/(i-s);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Rn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===oa)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Oi=new O,Sn=new it,bp=new O(0,0,0),Ep=new O(1,1,1),oi=new O,dr=new O,sn=new O,Qc=new it,jc=new Lt;class ii{constructor(e=0,t=0,i=0,s=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class ic{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tp=0;const eu=new O,ki=new Lt,Wn=new it,pr=new O,ws=new O,Ap=new O,Rp=new Lt,tu=new O(1,0,0),nu=new O(0,1,0),iu=new O(0,0,1),su={type:"added"},Cp={type:"removed"},zi={type:"childadded",child:null},Ba={type:"childremoved",child:null};let Ga=!0,Ha=!0;class Dn extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dn.DEFAULT_UP.clone();const e=new O,t=new ii,i=new Lt,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new qe}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Ga,this.matrixWorldAutoUpdate=Ha,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(nu,e)}rotateZ(e){return this.rotateOnAxis(iu,e)}translateOnAxis(e,t){return eu.copy(e).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(nu,e)}translateZ(e){return this.translateOnAxis(iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pr.copy(e):pr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(ws,pr,this.up):Wn.lookAt(pr,ws,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Wn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(su),zi.child=e,this.dispatchEvent(zi),zi.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cp),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(su),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),p=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ga}static set DEFAULT_MATRIX_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ga=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ha}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ha=e}}Dn.DEFAULT_UP=new O(0,1,0);class Hn extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pp={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),g=this._getHandJoint(c,_);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&p>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Wa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=mp(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Wa(a,r,e+1/3),this.g=Wa(a,r,e),this.b=Wa(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){const i=ff[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return nt.workingToColorSpace(Ht.copy(this),e),Math.round(je(Ht.r*255,0,255))*65536+Math.round(je(Ht.g*255,0,255))*256+Math.round(je(Ht.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Ht.copy(this),t);const i=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Qt){nt.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,i=Ht.g,s=Ht.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(wi),wn.s===0&&(wn.h=wi.h),wi.s===0&&(wi.h=wn.h);const i=Ua(wn.h,wi.h,t),s=Ua(wn.s,wi.s,t),r=Ua(wn.l,wi.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Ve;Ve.NAMES=ff;class df extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bn=new O,qn=new O,qa=new O,Xn=new O,Bi=new O,Gi=new O,ru=new O,Xa=new O,$a=new O,Ya=new O,Ka=new ut,Za=new ut,Ja=new ut;class di{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bn.subVectors(e,t),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bn.subVectors(s,t),qn.subVectors(i,t),qa.subVectors(e,t);const a=bn.dot(bn),o=bn.dot(qn),l=bn.dot(qa),c=qn.dot(qn),u=qn.dot(qa),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const p=1/h,f=(c*l-o*u)*p,m=(a*u-o*l)*p;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ka.setScalar(0),Za.setScalar(0),Ja.setScalar(0),Ka.fromBufferAttribute(e,t),Za.fromBufferAttribute(e,i),Ja.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ka,r.x),a.addScaledVector(Za,r.y),a.addScaledVector(Ja,r.z),a}static isFrontFacing(e,t,i,s){return bn.subVectors(i,t),qn.subVectors(e,t),bn.cross(qn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),bn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return di.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Bi.subVectors(s,i),Gi.subVectors(r,i),Xa.subVectors(e,i);const l=Bi.dot(Xa),c=Gi.dot(Xa);if(l<=0&&c<=0)return t.copy(i);$a.subVectors(e,s);const u=Bi.dot($a),h=Gi.dot($a);if(u>=0&&h<=u)return t.copy(s);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Bi,a);Ya.subVectors(e,r);const f=Bi.dot(Ya),m=Gi.dot(Ya);if(m>=0&&f<=m)return t.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Gi,o);const v=u*m-f*h;if(v<=0&&h-u>=0&&f-m>=0)return ru.subVectors(r,s),o=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(ru,o);const g=1/(v+_+p);return a=_*g,o=p*g,t.copy(i).addScaledVector(Bi,a).addScaledVector(Gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class xi{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mr.copy(i.boundingBox)),mr.applyMatrix4(e.matrixWorld),this.union(mr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(bs),gr.subVectors(this.max,bs),Hi.subVectors(e.a,bs),Vi.subVectors(e.b,bs),Wi.subVectors(e.c,bs),!Qa(Lp,Hi,Vi,Wi,gr)))return!1;li.subVectors(Vi,Hi),ci.subVectors(Wi,Vi),bi.subVectors(Hi,Wi);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-bi.z,bi.y,li.z,0,-li.x,ci.z,0,-ci.x,bi.z,0,-bi.x,-li.y,li.x,0,-ci.y,ci.x,0,-bi.y,bi.x,0];return Qa(t,Hi,Vi,Wi,gr)?(vr.crossVectors(li,ci),t=[vr.x,vr.y,vr.z],Qa(t,Hi,Vi,Wi,gr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $n=[new O,new O,new O,new O,new O,new O,new O,new O],En=new O,mr=new xi,Hi=new O,Vi=new O,Wi=new O,li=new O,ci=new O,bi=new O,bs=new O,gr=new O,vr=new O,Ei=new O,Lp=[1,0,0,0,1,0,0,0,1];function Qa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ei.fromArray(n,r);const o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=e.dot(Ei),c=t.dot(Ei),u=i.dot(Ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Rt=new O,_r=new Be;let Dp=0;class at extends Ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=up,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gp(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vp(e,this.array)}}class pf extends at{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class mf extends at{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class pt extends at{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Np=new xi,Es=new O,ja=new O;class ri{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Np.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);const t=Es.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Es,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(ja)),this.expandByPoint(Es.copy(e.center).sub(ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ip=0;const hn=new it,eo=new Dn,qi=new O,rn=new xi,Ts=new xi,Un=new O,xr=new O,Mr=new O;class Tt extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hp(e)?mf:pf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,i){return hn.makeTranslation(e,t,i),this.applyMatrix4(hn),this}scale(e,t,i){return hn.makeScale(e,t,i),this.applyMatrix4(hn),this}lookAt(e){return eo.lookAt(e),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(xr.addVectors(this.boundingBox.min,rn.min),Mr.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(xr),this.boundingBox.expandByPoint(Mr)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(xr.addVectors(rn.min,Ts.min),Mr.addVectors(rn.max,Ts.max),rn.expandByPoint(xr),rn.expandByPoint(Mr)):(rn.expandByPoint(Ts.min),rn.expandByPoint(Ts.max))}rn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Un));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Un.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(e,c),Un.add(qi)),s=Math.max(s,i.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new at(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new O,l[R]=new O;const u=new O,h=new O,p=new O,f=new Be,m=new Be,_=new Be,v=new O,g=new O;function M(R,T,C){c[R]=c[T]=c[C]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),p.fromBufferAttribute(i,C),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,T),_.fromBufferAttribute(r,C),h.sub(u),p.sub(u),m.sub(f),_.sub(f);const D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(p,-m.y).multiplyScalar(D),g.copy(p).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(D),o[R].add(v),o[T].add(v),o[C].add(v),l[R].add(g),l[T].add(g),l[C].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,T=w.length;R<T;++R){const C=w[R],D=C.start,N=C.count;for(let U=D,z=Math.min(e.count,D+N);U<z;U+=3)M(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const S=new O,A=new O,y=new O,d=new O;function x(R){y.fromBufferAttribute(s,R),d.copy(y);const T=o[R];S.copy(T),S.sub(y.multiplyScalar(y.dot(T))).normalize(),S.lengthSq()===0&&(Math.abs(d.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(d,S).normalize()),A.crossVectors(d,T);const D=A.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,D)}for(let R=0,T=i.count;R<T;++R)c[R]&&x(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let p=0,f=e.count;p<f;p+=3){const m=e.getX(p+0),_=e.getX(p+1),v=e.getX(p+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,v),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,p=new c.constructor(l.length*u);let f=0,m=0;for(let _=0,v=l.length;_<v;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let g=0;g<u;g++)p[m++]=c[f++]}return new at(p,u,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const p=c[u],f=e(p,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const to=new O,Up=new O,Fp=new qe;class Tn{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=to.subVectors(i,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(to),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Fp.getNormalMatrix(e),s=this.coplanarPoint(to).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Op=0;class sr extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=qs,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=na,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Tn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Yn=new O,no=new O,yr=new O,Sr=new O;class sc{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){no.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(no);const r=e.distanceTo(t)*.5,a=-this.direction.dot(yr),o=Sr.dot(this.direction),l=-Sr.dot(yr),c=Sr.lengthSq(),u=Math.abs(1-a*a);let h,p,f,m;if(u>0)if(h=a*l-o,p=a*o-l,m=r*u,h>=0)if(p>=-m)if(p<=m){const _=1/u;h*=_,p*=_,f=h*(h+a*p+2*o)+p*(a*h+p+2*l)+c}else p=r,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*l)+c;else p<=-m?(h=Math.max(0,-(-a*r+o)),p=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+p*(p+2*l)+c):p<=m?(h=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(h=Math.max(0,-(a*r+o)),p=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+p*(p+2*l)+c);else p=a>0?-r:r,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(no).addScaledVector(yr,p),f}intersectSphere(e,t){if(e.radius<0)return null;Yn.subVectors(e.center,this.origin);const i=Yn.dot(this.direction),s=Yn.dot(Yn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,p=e.y-a.y,f=e.z-a.z,m=t.x-a.x,_=t.y-a.y,v=t.z-a.z,g=i.x-a.x,M=i.y-a.y,w=i.z-a.z,S=Math.abs(l),A=Math.abs(c),y=Math.abs(u);let d,x,R,T,C,D,N,U,z,H,B,W;if(S>=A&&S>=y?(R=l,D=h,z=m,W=g,l>=0?(d=c,x=u,T=p,C=f,N=_,U=v,H=M,B=w):(d=u,x=c,T=f,C=p,N=v,U=_,H=w,B=M)):A>=y?(R=c,D=p,z=_,W=M,c>=0?(d=u,x=l,T=f,C=h,N=v,U=m,H=w,B=g):(d=l,x=u,T=h,C=f,N=m,U=v,H=g,B=w)):(R=u,D=f,z=v,W=w,u>=0?(d=l,x=c,T=h,C=p,N=m,U=_,H=g,B=M):(d=c,x=l,T=p,C=h,N=_,U=m,H=M,B=g)),R===0)return null;const G=d/R,Z=x/R,se=1/R,he=T-G*D,Oe=C-Z*D,Y=N-G*z,re=U-Z*z,me=H-G*W,Ae=B-Z*W,F=me*re-Ae*Y,V=he*Ae-Oe*me,ae=Y*Oe-re*he;if(s){if(F<0||V<0||ae<0)return null}else if((F<0||V<0||ae<0)&&(F>0||V>0||ae>0))return null;const J=F+V+ae;if(J===0)return null;const ne=se*(F*D+V*z+ae*W);return(J>0?ne<0:ne>0)?null:this.at(ne/J,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kp extends sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const au=new it,Ti=new sc,wr=new ri,ou=new O,br=new O,Er=new O,Tr=new O,lu=new O,cu=new O,uu=new O,Ar=new Be,Rr=new Be,Cr=new Be,io=new ut,Pr=new ut,hu=new O,Lr=new O;class Mt extends Dn{constructor(e=new Tt,t=new kp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){Pr.setScalar(0);for(let c=0,u=a.length;c<u;c++){const h=l[c];h!==0&&(io.fromBufferAttribute(a[c],t),o?Pr.addScaledVector(io,h):Pr.addScaledVector(io.sub(i),h))}i.add(Pr)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(r),Ti.copy(e.ray).recast(e.near),!(wr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(wr,ou)===null||Ti.origin.distanceToSquared(ou)>(e.far-e.near)**2))&&(au.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(au),!(i.boundingBox!==null&&Ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=p.length;m<_;m++){const v=p[m],g=a[v.materialIndex],M=Math.max(v.start,f.start),w=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let S=M,A=w;S<A;S+=3){const y=o.getX(S),d=o.getX(S+1),x=o.getX(S+2);s=Dr(this,g,e,i,c,u,h,y,d,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let v=m,g=_;v<g;v+=3){const M=o.getX(v),w=o.getX(v+1),S=o.getX(v+2);s=Dr(this,a,e,i,c,u,h,M,w,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=p.length;m<_;m++){const v=p[m],g=a[v.materialIndex],M=Math.max(v.start,f.start),w=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let S=M,A=w;S<A;S+=3){const y=S,d=S+1,x=S+2;s=Dr(this,g,e,i,c,u,h,y,d,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let v=m,g=_;v<g;v+=3){const M=v,w=v+1,S=v+2;s=Dr(this,a,e,i,c,u,h,M,w,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function zp(n,e,t,i,s,r,a,o){let l;if(e.side===qt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===pi,o),l===null)return null;Lr.copy(o),Lr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Lr);return c<t.near||c>t.far?null:{distance:c,point:Lr.clone(),object:n}}function Dr(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,br),n.getVertexAttribute("position",l,Er),n.getVertexAttribute("position",c,Tr);const u=zp(n,e,t,i,br,Er,Tr,hu);if(u){const h=new O;di.getBarycoord(hu,br,Er,Tr,h),s&&(n.getVertexAttribute("uv",o,Ar),n.getVertexAttribute("uv",l,Rr),n.getVertexAttribute("uv",c,Cr),u.uv=new Be().addScaledVector(Ar,h.x).addScaledVector(Rr,h.y).addScaledVector(Cr,h.z)),r&&(n.getVertexAttribute("uv1",o,Ar),n.getVertexAttribute("uv1",l,Rr),n.getVertexAttribute("uv1",c,Cr),u.uv1=new Be().addScaledVector(Ar,h.x).addScaledVector(Rr,h.y).addScaledVector(Cr,h.z)),a&&(n.getVertexAttribute("normal",o,lu),n.getVertexAttribute("normal",l,cu),n.getVertexAttribute("normal",c,uu),u.normal=new O().addScaledVector(lu,h.x).addScaledVector(cu,h.y).addScaledVector(uu,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new O,materialIndex:0};di.getNormal(br,Er,Tr,p.normal),u.face=p,u.barycoord=h}return u}class rc extends Ot{constructor(e=null,t=1,i=1,s,r,a,o,l,c=bt,u=bt,h,p){super(null,a,o,l,c,u,s,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class la extends at{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xi=new it,fu=new it,Nr=[],du=new xi,Bp=new it,As=new Mt,Rs=new ri;class ac extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new la(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Bp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xi),du.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union(du)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xi),Rs.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(i),e.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xi),fu.multiplyMatrices(i,Xi),As.matrixWorld=fu,As.raycast(e,Nr);for(let a=0,o=Nr.length;a<o;a++){const l=Nr[a];l.instanceId=r,l.object=this,t.push(l)}Nr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new la(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rc(new Float32Array(s*this.count),s,this.count,Jl,on));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ai=new ri,Gp=new Be(.5,.5),Ir=new O;class ca{constructor(e=new Tn,t=new Tn,i=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],p=r[6],f=r[7],m=r[8],_=r[9],v=r[10],g=r[11],M=r[12],w=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,f-u,g-m,A-M).normalize(),s[1].setComponents(c+a,f+u,g+m,A+M).normalize(),s[2].setComponents(c+o,f+h,g+_,A+w).normalize(),s[3].setComponents(c-o,f-h,g-_,A-w).normalize(),i)s[4].setComponents(l,p,v,S).normalize(),s[5].setComponents(c-l,f-p,g-v,A-S).normalize();else if(s[4].setComponents(c-l,f-p,g-v,A-S).normalize(),t===Rn)s[5].setComponents(c+l,f+p,g+v,A+S).normalize();else if(t===oa)s[5].setComponents(l,p,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);const t=Gp.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const pu=new it;class oc{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ca),i[s].setFromProjectionMatrix(pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ca),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new oc().copy(this)}}class Hp extends sr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const mu=new it,wl=new sc,Ur=new ri,Fr=new O;class lc extends Dn{constructor(e=new Tt,t=new Hp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=r,e.ray.intersectsSphere(Ur)===!1)return;mu.copy(s).invert(),wl.copy(e.ray).applyMatrix4(mu);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=p,_=f;m<_;m++){const v=c.getX(m);Fr.fromBufferAttribute(h,v),gu(Fr,v,l,s,e,t,this)}}else{const p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=p,_=f;m<_;m++)Fr.fromBufferAttribute(h,m),gu(Fr,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function gu(n,e,t,i,s,r,a){const o=wl.distanceSqToPoint(n);if(o<t){const l=new O;wl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class gf extends Ot{constructor(e=[],t=mi,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vf extends Ot{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ni extends Ot{constructor(e,t,i=Cn,s,r,a,o=bt,l=bt,c,u=ni,h=1){if(u!==ni&&u!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:h};super(p,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class _f extends Ni{constructor(e,t=Cn,i=mi,s,r,a=bt,o=bt,l,c=ni){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xf extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _s extends Tt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let p=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2));function m(_,v,g,M,w,S,A,y,d,x,R){const T=S/d,C=A/x,D=S/2,N=A/2,U=y/2,z=d+1,H=x+1;let B=0,W=0;const G=new O;for(let Z=0;Z<H;Z++){const se=Z*C-N;for(let he=0;he<z;he++){const Oe=he*T-D;G[_]=Oe*M,G[v]=se*w,G[g]=U,c.push(G.x,G.y,G.z),G[_]=0,G[v]=0,G[g]=y>0?1:-1,u.push(G.x,G.y,G.z),h.push(he/d),h.push(1-Z/x),B+=1}}for(let Z=0;Z<x;Z++)for(let se=0;se<d;se++){const he=p+se+z*Z,Oe=p+se+z*(Z+1),Y=p+(se+1)+z*(Z+1),re=p+(se+1)+z*Z;l.push(he,Oe,re),l.push(Oe,Y,re),W+=6}o.addGroup(f,W,R),f+=W,p+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class cc extends Tt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new O,u=new Be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){const f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[p]/e+1)/2,u.y=(a[p+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class uc extends Tt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const w=new O,S=new O,A=new O;for(let y=0;y<t.length;y+=3)f(t[y+0],w),f(t[y+1],S),f(t[y+2],A),l(w,S,A,M)}function l(M,w,S,A){const y=A+1,d=[];for(let x=0;x<=y;x++){d[x]=[];const R=M.clone().lerp(S,x/y),T=w.clone().lerp(S,x/y),C=y-x;for(let D=0;D<=C;D++)D===0&&x===y?d[x][D]=R:d[x][D]=R.clone().lerp(T,D/C)}for(let x=0;x<y;x++)for(let R=0;R<2*(y-x)-1;R++){const T=Math.floor(R/2);R%2===0?(p(d[x][T+1]),p(d[x+1][T]),p(d[x][T])):(p(d[x][T+1]),p(d[x+1][T+1]),p(d[x+1][T]))}}function c(M){const w=new O;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(M),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function u(){const M=new O;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];const S=v(M)/2/Math.PI+.5,A=g(M)/Math.PI+.5;a.push(S,1-A)}m(),h()}function h(){for(let M=0;M<a.length;M+=6){const w=a[M+0],S=a[M+2],A=a[M+4],y=Math.max(w,S,A),d=Math.min(w,S,A);y>.9&&d<.1&&(w<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function f(M,w){const S=M*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function m(){const M=new O,w=new O,S=new O,A=new O,y=new Be,d=new Be,x=new Be;for(let R=0,T=0;R<r.length;R+=9,T+=6){M.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),S.set(r[R+6],r[R+7],r[R+8]),y.set(a[T+0],a[T+1]),d.set(a[T+2],a[T+3]),x.set(a[T+4],a[T+5]),A.copy(M).add(w).add(S).divideScalar(3);const C=v(A);_(y,T+0,M,C),_(d,T+2,w,C),_(x,T+4,S,C)}}function _(M,w,S,A){A<0&&M.x===1&&(a[w]=M.x-1),S.x===0&&S.z===0&&(a[w]=A/2/Math.PI+.5)}function v(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uc(e.vertices,e.indices,e.radius,e.detail)}}class Vp{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const u=i[s],p=i[s+1]-u,f=(a-u)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Be:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new O,s=[],r=[],a=[],o=new O,l=new it;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function hc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let p=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;p*=u,f*=u,s(a,o,p,f)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const vu=new O,_u=new O,so=new hc,ro=new hc,ao=new hc;class Wp extends Vp{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(_u.subVectors(s[0],s[1]).add(s[0]),c=_u);const h=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=vu),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(p),f),v=Math.pow(p.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),v<1e-4&&(v=_),so.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,m,_,v),ro.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,m,_,v),ao.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,m,_,v)}else this.curveType==="catmullrom"&&(so.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),ro.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),ao.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return i.set(so.calc(l),ro.calc(l),ao.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class fc extends uc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fc(e.radius,e.detail)}}class si extends Tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,p=t/l,f=[],m=[],_=[],v=[];for(let g=0;g<u;g++){const M=g*p-a;for(let w=0;w<c;w++){const S=w*h-r;m.push(S,-M,0),_.push(0,0,1),v.push(w/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const w=M+c*g,S=M+c*(g+1),A=M+1+c*(g+1),y=M+1+c*g;f.push(w,S,y),f.push(S,A,y)}this.setIndex(f),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.width,e.height,e.widthSegments,e.heightSegments)}}class rr extends Tt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new O,p=new O,f=[],m=[],_=[],v=[];for(let g=0;g<=i;g++){const M=[],w=g/i,S=a+w*o,A=e*Math.cos(S),y=Math.sqrt(e*e-A*A);let d=0;g===0&&a===0?d=.5/t:g===i&&l===Math.PI&&(d=-.5/t);for(let x=0;x<=t;x++){const R=x/t,T=s+R*r;h.x=-y*Math.cos(T),h.y=A,h.z=y*Math.sin(T),m.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),v.push(R+d,1-w),M.push(c++)}u.push(M)}for(let g=0;g<i;g++)for(let M=0;M<t;M++){const w=u[g][M+1],S=u[g][M],A=u[g+1][M],y=u[g+1][M+1];(g!==0||a>0)&&f.push(w,S,y),(g!==i-1||l<Math.PI)&&f.push(S,A,y)}this.setIndex(f),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function fs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(xu(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(xu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function $t(n){const e={};for(let t=0;t<n.length;t++){const i=fs(n[t]);for(const s in i)e[s]=i[s]}return e}function xu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Xp={clone:fs,merge:$t};var $p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yt extends sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new it().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Kp extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zp extends sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jp extends sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const oo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Mu(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Mu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Mu(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Qp{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){const f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const jp=new Qp;class dc{constructor(e){this.manager=e!==void 0?e:jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}dc.DEFAULT_MATERIAL_NAME="__DEFAULT";const $i=new WeakMap;class em extends dc{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=oo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=$i.get(a);h===void 0&&(h=[],$i.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Qs("img");function l(){u(),t&&t(this);const h=$i.get(this)||[];for(let p=0;p<h.length;p++){const f=h[p];f.onLoad&&f.onLoad(this)}$i.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),oo.remove(`image:${e}`);const p=$i.get(this)||[];for(let f=0;f<p.length;f++){const m=p[f];m.onError&&m.onError(h)}$i.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class tm extends dc{constructor(e){super(e)}load(e,t,i,s){const r=new Ot,a=new em(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}const Or=new O,kr=new Lt,Fn=new O;class yf extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Or,kr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,kr,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Or,kr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,kr,Fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ui=new O,yu=new Be,Su=new Be;class dn extends yf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,yu,Su),t.subVectors(Su,yu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ia*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Sf extends yf{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Yi=-90,Ki=1;class pc extends Dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(Yi,Ki,e,t);s.layers=this.layers,this.add(s);const r=new dn(Yi,Ki,e,t);r.layers=this.layers,this.add(r);const a=new dn(Yi,Ki,e,t);a.layers=this.layers,this.add(a);const o=new dn(Yi,Ki,e,t);o.layers=this.layers,this.add(o);const l=new dn(Yi,Ki,e,t);l.layers=this.layers,this.add(l);const c=new dn(Yi,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,p,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class nm extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const wu=new it;class im{constructor(e,t,i=0,s=1/0){this.ray=new sc(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wu),this}intersectObject(e,t=!0,i=[]){return bl(e,this,i,t),i.sort(bu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)bl(e[s],this,i,t);return i.sort(bu),i}}function bu(n,e){return n.distance-e.distance}function bl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)bl(r[a],e,t,!0)}}function Eu(n,e,t,i){const s=sm(i);switch(t){case rf:return n*e;case Jl:return n*e/s.components*s.byteLength;case Ql:return n*e/s.components*s.byteLength;case Di:return n*e*2/s.components*s.byteLength;case jl:return n*e*2/s.components*s.byteLength;case af:return n*e*3/s.components*s.byteLength;case An:return n*e*4/s.components*s.byteLength;case ec:return n*e*4/s.components*s.byteLength;case Yr:case Kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xo:case Yo:return Math.max(n,16)*Math.max(e,8)/4;case qo:case $o:return Math.max(n,8)*Math.max(e,8)/2;case Ko:case Zo:case Qo:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jo:case ia:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ml:case gl:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _l:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case sa:case Ml:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sm(n){switch(n){case mn:case ef:return{byteLength:1,components:1};case Js:case tf:case un:return{byteLength:2,components:1};case Kl:case Zl:return{byteLength:2,components:4};case Cn:case Yl:case on:return{byteLength:4,components:1};case nf:case sf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$l}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$l);function wf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function rm(n){const e=new WeakMap;function t(l,c){const u=l.array,h=l.usage,p=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,u){const h=c.array,p=c.updateRanges;if(n.bindBuffer(u,l),p.length===0)n.bufferSubData(u,0,h);else{p.sort(s);let f=0;for(let m=1;m<p.length;m++){const _=p[f],v=p[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,p[f]=v)}p.length=f+1;for(let m=0,_=p.length;m<_;m++){const v=p[m];n.bufferSubData(u,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fm=`#ifdef USE_AOMAP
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
#endif`,dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pm=`#ifdef USE_BATCHING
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
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xm=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cm=`#define PI 3.141592653589793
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
} // validated`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jm=`#ifdef USE_ANISOTROPY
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
#endif`,Qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,i0=`uniform sampler2D dfgLUT;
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
}`,s0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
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
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,S0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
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
}`,q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform float backgroundBlurriness;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,pg=`#define DISTANCE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,_g=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,bg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Dg=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Fg=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:am,alphahash_pars_fragment:om,alphamap_fragment:lm,alphamap_pars_fragment:cm,alphatest_fragment:um,alphatest_pars_fragment:hm,aomap_fragment:fm,aomap_pars_fragment:dm,batching_pars_vertex:pm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:vm,bsdfs:_m,iridescence_fragment:xm,bumpmap_pars_fragment:Mm,clipping_planes_fragment:ym,clipping_planes_pars_fragment:Sm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:bm,color_fragment:Em,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:Rm,common:Cm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Lm,displacementmap_vertex:Dm,emissivemap_fragment:Nm,emissivemap_pars_fragment:Im,colorspace_fragment:Um,colorspace_pars_fragment:Fm,envmap_fragment:Om,envmap_common_pars_fragment:km,envmap_pars_fragment:zm,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Jm,envmap_vertex:Gm,fog_vertex:Hm,fog_pars_vertex:Vm,fog_fragment:Wm,fog_pars_fragment:qm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:$m,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:Km,lights_pars_begin:Zm,lights_toon_fragment:Qm,lights_toon_pars_fragment:jm,lights_phong_fragment:e0,lights_phong_pars_fragment:t0,lights_physical_fragment:n0,lights_physical_pars_fragment:i0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:a0,lightprobes_pars_fragment:o0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:h0,map_fragment:f0,map_pars_fragment:d0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:v0,morphinstance_vertex:_0,morphcolor_vertex:x0,morphnormal_vertex:M0,morphtarget_pars_vertex:y0,morphtarget_vertex:S0,normal_fragment_begin:w0,normal_fragment_maps:b0,normal_pars_fragment:E0,normal_pars_vertex:T0,normal_vertex:A0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:D0,opaque_fragment:N0,packing:I0,premultiplied_alpha_fragment:U0,project_vertex:F0,dithering_fragment:O0,dithering_pars_fragment:k0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:H0,shadowmap_vertex:V0,shadowmask_pars_fragment:W0,skinbase_vertex:q0,skinning_pars_vertex:X0,skinning_vertex:$0,skinnormal_vertex:Y0,specularmap_fragment:K0,specularmap_pars_fragment:Z0,tonemapping_fragment:J0,tonemapping_pars_fragment:Q0,transmission_fragment:j0,transmission_pars_fragment:eg,uv_pars_fragment:tg,uv_pars_vertex:ng,uv_vertex:ig,worldpos_vertex:sg,background_vert:rg,background_frag:ag,backgroundCube_vert:og,backgroundCube_frag:lg,cube_vert:cg,cube_frag:ug,depth_vert:hg,depth_frag:fg,distance_vert:dg,distance_frag:pg,equirect_vert:mg,equirect_frag:gg,linedashed_vert:vg,linedashed_frag:_g,meshbasic_vert:xg,meshbasic_frag:Mg,meshlambert_vert:yg,meshlambert_frag:Sg,meshmatcap_vert:wg,meshmatcap_frag:bg,meshnormal_vert:Eg,meshnormal_frag:Tg,meshphong_vert:Ag,meshphong_frag:Rg,meshphysical_vert:Cg,meshphysical_frag:Pg,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ng,points_frag:Ig,shadow_vert:Ug,shadow_frag:Fg,sprite_vert:Og,sprite_frag:kg};class mc extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new gf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:rs});r.uniforms.tEquirect.value=t;const a=new Mt(s,r),o=t.minFilter;return t.minFilter===us&&(t.minFilter=jt),new pc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class bf{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pc(1,10,null),this._boxMesh=new Mt(new _s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===mi||e.mapping===Li?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ua(n,e,t){return new mc(n,{minFilter:us,generateMipmaps:e,type:un,colorSpace:ra,depthBuffer:t})}function xs(n,e,t){return new yt({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:qt,blending:rs,depthTest:!1,depthWrite:!1})}function Tu(n){return xs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Au(n){return xs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const zg=256,Ru=256,Bg=512;class Gg{constructor(e){this._cubeMapGenerator=new bf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Sl(6/r),16),zg),o=Math.min(2*a,Ru),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ua(a,!1,!1),i.texture.minFilter=jt);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Hg());const p=this._blurMaterial.uniforms;return p.envMap.value=h.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(h.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===mi||e.mapping===Li?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sl(s),Ru),Bg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ua(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Hg(){return xs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const be={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Gn={basic:{uniforms:$t([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:$t([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:$t([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:$t([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:$t([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:$t([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:$t([be.points,be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:$t([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:$t([be.common,be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:$t([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:$t([be.sprite,be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:$t([be.common,be.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:$t([be.lights,be.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Gn.physical={uniforms:$t([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const zr={r:0,b:0,g:0},Vg=new it,Ef=new qe;Ef.set(-1,0,0,0,1,0,0,0,1);function Wg(n,e,t,i,s,r){const a=new Ve(0);let o=s===!0?0:1,l,c,u=null,h=0,p=null,f=new WeakMap,m=null;function _(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){const d=y.mapping;(d===mi||d===Li||d===Xr||d===$r)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=v(A):y=e.get(y)}return y}function v(A){const y=A.background;let d=f.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},f.set(A,d));const x=A.backgroundBlurriness;if(d.texture!==y||d.version!==y.pmremVersion||d.blurriness!==x){const R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Gg(n)),d.renderTarget=m.fromTexture(y,x,d.renderTarget),d.texture!==y&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),y.addEventListener("dispose",d.onTextureDispose),d.texture=y),d.version=y.pmremVersion,d.blurriness=x}return d.renderTarget.texture}function g(A){let y=!1;const d=_(A);d===null?w(a,o):d&&d.isColor&&(w(d,1),y=!0);const x=n.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(A,y){const d=_(y);d&&d.isCubeTexture?(c===void 0&&(c=new Mt(new _s(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:fs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(y.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ef),c.material.toneMapped=nt.getTransfer(d.colorSpace)!==dt,(u!==d||h!==d.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=d,h=d.version,p=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Mt(new si(2,2),new yt({name:"BackgroundMaterial",uniforms:fs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=nt.getTransfer(d.colorSpace)!==dt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||h!==d.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=d,h=d.version,p=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,y){A.getRGB(zr,Mf(n)),t.buffers.color.setClear(zr.r,zr.g,zr.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),o=y,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:g,addToRenderList:M,dispose:S}}function qg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,a=!1;function o(C,D,N,U,z){let H=!1;const B=h(C,U,N,D);r!==B&&(r=B,c(r.object)),H=f(C,U,N,z),H&&m(C,U,N,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,S(C,D,N,U),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,D,N,U){const z=U.wireframe===!0;let H=i[D.id];H===void 0&&(H={},i[D.id]=H);const B=C.isInstancedMesh===!0?C.id:0;let W=H[B];W===void 0&&(W={},H[B]=W);let G=W[N.id];G===void 0&&(G={},W[N.id]=G);let Z=G[z];return Z===void 0&&(Z=p(l()),G[z]=Z),Z}function p(C){const D=[],N=[],U=[];for(let z=0;z<t;z++)D[z]=0,N[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:U,object:C,attributes:{},index:null}}function f(C,D,N,U){const z=r.attributes,H=D.attributes;let B=0;const W=N.getAttributes();for(const G in W)if(W[G].location>=0){const se=z[G];let he=H[G];if(he===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),se===void 0||se.attribute!==he||he&&se.data!==he.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function m(C,D,N,U){const z={},H=D.attributes;let B=0;const W=N.getAttributes();for(const G in W)if(W[G].location>=0){let se=H[G];se===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(se=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(se=C.instanceColor));const he={};he.attribute=se,se&&se.data&&(he.data=se.data),z[G]=he,B++}r.attributes=z,r.attributesNum=B,r.index=U}function _(){const C=r.newAttributes;for(let D=0,N=C.length;D<N;D++)C[D]=0}function v(C){g(C,0)}function g(C,D){const N=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;N[C]=1,U[C]===0&&(n.enableVertexAttribArray(C),U[C]=1),z[C]!==D&&(n.vertexAttribDivisor(C,D),z[C]=D)}function M(){const C=r.newAttributes,D=r.enabledAttributes;for(let N=0,U=D.length;N<U;N++)D[N]!==C[N]&&(n.disableVertexAttribArray(N),D[N]=0)}function w(C,D,N,U,z,H,B){B===!0?n.vertexAttribIPointer(C,D,N,z,H):n.vertexAttribPointer(C,D,N,U,z,H)}function S(C,D,N,U){_();const z=U.attributes,H=N.getAttributes(),B=D.defaultAttributeValues;for(const W in H){const G=H[W];if(G.location>=0){let Z=z[W];if(Z===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){const se=Z.normalized,he=Z.itemSize,Oe=e.get(Z);if(Oe===void 0)continue;const Y=Oe.buffer,re=Oe.type,me=Oe.bytesPerElement,Ae=re===n.INT||re===n.UNSIGNED_INT||Z.gpuType===Yl;if(Z.isInterleavedBufferAttribute){const F=Z.data,V=F.isInterleavedBuffer===!0?F.stride:F.itemSize,ae=Z.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)g(G.location+J,F.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let J=0;J<G.locationSize;J++)v(G.location+J);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let J=0;J<G.locationSize;J++)w(G.location+J,he/G.locationSize,re,se,V*me,(ae+he/G.locationSize*J)*me,Ae)}else{if(Z.isInstancedBufferAttribute){for(let F=0;F<G.locationSize;F++)g(G.location+F,Z.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let F=0;F<G.locationSize;F++)v(G.location+F);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let F=0;F<G.locationSize;F++)w(G.location+F,he/G.locationSize,re,se,he*me,he/G.locationSize*F*me,Ae)}}else if(B!==void 0){const se=B[W];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(G.location,se);break;case 3:n.vertexAttrib3fv(G.location,se);break;case 4:n.vertexAttrib4fv(G.location,se);break;default:n.vertexAttrib1fv(G.location,se)}}}}M()}function A(){R();for(const C in i){const D=i[C];for(const N in D){const U=D[N];for(const z in U){const H=U[z];for(const B in H)u(H[B].object),delete H[B];delete U[z]}}delete i[C]}}function y(C){if(i[C.id]===void 0)return;const D=i[C.id];for(const N in D){const U=D[N];for(const z in U){const H=U[z];for(const B in H)u(H[B].object),delete H[B];delete U[z]}}delete i[C.id]}function d(C){for(const D in i){const N=i[D];for(const U in N){const z=N[U];if(z[C.id]===void 0)continue;const H=z[C.id];for(const B in H)u(H[B].object),delete H[B];delete z[C.id]}}}function x(C){for(const D in i){const N=i[D],U=C.isInstancedMesh===!0?C.id:0,z=N[U];if(z!==void 0){for(const H in z){const B=z[H];for(const W in B)u(B[W].object),delete B[W];delete z[H]}delete N[U],Object.keys(N).length===0&&delete i[D]}}}function R(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:x,releaseStatesOfProgram:d,initAttributes:_,enableAttribute:v,disableUnusedAttributes:M}}function Xg(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let f=0;f<u;f++)p+=c[f];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $g(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==An&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){const x=d===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==mn&&d!==on&&!x&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:y}}function Yg(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Tn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const f=h.length!==0||p||i!==0||s;return s=p,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,f){const m=h.clippingPlanes,_=h.clipIntersection,v=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||r&&!v)r?u(null):c();else{const M=r?0:i,w=M*4;let S=g.clippingState||null;l.value=S,S=u(m,p,w,f);for(let A=0;A!==w;++A)S[A]=t[A];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,f,m){const _=h!==null?h.length:0;let v=null;if(_!==0){if(v=l.value,m!==!0||v===null){const g=f+_*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(v===null||v.length<g)&&(v=new Float32Array(g));for(let w=0,S=f;w!==_;++w,S+=4)a.copy(h[w]).applyMatrix4(M,o),a.normal.toArray(v,S),v[S+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}const Cu=256,Kg=3,Zg=20,Tf=256,Af=16,Jg=3,Qg=new O,jg=new Ve;class ha{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Qg}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(jg));const v=new pc(i,s,u);return v.position.copy(o),v.update(l,e),l.autoClear=h,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cu,Sl(e))}_fromTexture(e,t){e.mapping===mi||e.mapping===Li?this._setSize(e.image.length===0?Cu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=ua(e,!1,!1),i=Math.log2(e)-Kg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ua(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ev(),this._integrationMaterial=tv());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Af);for(let a=0;a<=i;a++){const o=ha.lodToRoughness(a,i);if(a>i-Jg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Tf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nv());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function ev(){return xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tf}u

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
	`)}function tv(){return xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function nv(){return xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zg}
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
	`)}function iv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,f=!1){return p==null?null:f?a(p):r(p)}function r(p){if(p&&p.isTexture){const f=p.mapping;if(f===Xr||f===$r)if(e.has(p)){const m=e.get(p).texture;return o(m,p.mapping)}else{const m=p.image;if(m&&m.height>0){const _=new mc(m.height);return _.fromEquirectangularTexture(n,p),e.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const f=p.mapping,m=f===Xr||f===$r,_=f===mi||f===Li;if(m||_){let v=t.get(p);const g=v!==void 0?v.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return i===null&&(i=new ha(n)),v=m?i.fromEquirectangular(p,v):i.fromCubemap(p,v),v.texture.pmremVersion=p.pmremVersion,t.set(p,v),v.texture;if(v!==void 0)return v.texture;{const M=p.image;return m&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new ha(n)),v=m?i.fromEquirectangular(p):i.fromCubemap(p),v.texture.pmremVersion=p.pmremVersion,t.set(p,v),p.addEventListener("dispose",u),v.texture):null}}}return p}function o(p,f){return f===Xr?p.mapping=mi:f===$r&&(p.mapping=Li),p}function l(p){let f=0;const m=6;for(let _=0;_<m;_++)p[_]!==void 0&&f++;return f===m}function c(p){const f=p.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(p){const f=p.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function sv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&jn("WebGLRenderer: "+i+" extension not supported."),s}}}function rv(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const _=r.get(m);_&&(e.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(m){const _=m.attributes;for(const v in _)e.update(_[v],n.ARRAY_BUFFER)}function h(m){const _=m.index,v=m.attributes.position;let g=0;if(v===void 0)return;const M=_!==null?_.count:v.count-1,w=v.count>=65535?mf:pf,S=new w(Math.ceil(M/3)*6,1),A=S.array;if(_!==null){const d=_.array;g=_.version;for(let x=0,R=0;x<M;x+=3){const T=d[x+0],C=d[x+1],D=d[x+2];A[R++]=T,A[R++]=C,A[R++]=C,A[R++]=D,A[R++]=D,A[R++]=T}}else{g=v.version;for(let d=0,x=0;d<M;d+=3){const R=d+0,T=d+1,C=d+2;A[x++]=R,A[x++]=T,A[x++]=T,A[x++]=C,A[x++]=C,A[x++]=R}}S.version=g;const y=r.get(m);y&&e.remove(y),r.set(m,S)}function p(m){const _=r.get(m);if(_){const v=m.index;v!==null&&_.version<v.version&&h(m)}else h(m);return r.get(m)}function f(){for(const m in s){const _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:p,dispose:f}}function av(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,p){n.drawElements(i,p,r,h*a),t.update(p,i,1)}function c(h,p,f){f!==0&&(n.drawElementsInstanced(i,p,r,h*a,f),t.update(p,i,f))}function u(h,p,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,f);let _=0;for(let v=0;v<f;v++)_+=p[v];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ov(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function lv(n,e,t){const i=new WeakMap,s=new ut;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==h){let R=function(){d.dispose(),i.delete(o),o.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let w=0;f===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let S=o.attributes.position.count*w,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const y=new Float32Array(S*A*4*h),d=new hf(y,S,A,h);d.type=on,d.needsUpdate=!0;const x=w*4;for(let T=0;T<h;T++){const C=v[T],D=g[T],N=M[T],U=S*A*4*T;for(let z=0;z<C.count;z++){const H=z*x;f===!0&&(s.fromBufferAttribute(C,z),y[U+H+0]=s.x,y[U+H+1]=s.y,y[U+H+2]=s.z,y[U+H+3]=0),m===!0&&(s.fromBufferAttribute(D,z),y[U+H+4]=s.x,y[U+H+5]=s.y,y[U+H+6]=s.z,y[U+H+7]=0),_===!0&&(s.fromBufferAttribute(N,z),y[U+H+8]=s.x,y[U+H+9]=s.y,y[U+H+10]=s.z,y[U+H+11]=N.itemSize===4?s.w:1)}}p={count:h,texture:d,size:new Be(S,A)},i.set(o,p),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function cv(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,p=e.get(c,h);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return p}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const uv={[Xh]:"LINEAR_TONE_MAPPING",[$h]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[Kh]:"ACES_FILMIC_TONE_MAPPING",[Jh]:"AGX_TONE_MAPPING",[Qh]:"NEUTRAL_TONE_MAPPING",[Zh]:"CUSTOM_TONE_MAPPING"};function hv(n,e,t,i,s,r){const a=new Wt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Tt;u.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new pt([0,2,0,0,2,0],2));const h=new Kp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Mt(u,h),f=new Sf(-1,1,1,-1,0,1);let m=null,_=null,v=!1,g,M=null,w=[],S=!1,A=performance.now();this.setSize=function(y,d){a.setSize(y,d),o!==null&&o.setSize(y,d),l!==null&&l.setSize(y,d);for(let x=0;x<w.length;x++){const R=w[x];R.setSize&&R.setSize(y,d)}},this.setEffects=function(y){w=y,S=w.length>0&&w[0].isRenderPass===!0;const d=a.width,x=a.height;w.length>0&&o===null&&(o=new Wt(d,x,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new Wt(d,x,{type:un,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&w.some(T=>T.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ni(d,x),r===!0&&(c.format=Kn,c.type=hs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let T=0;T<w.length;T++){const C=w[T];C.setSize&&C.setSize(d,x),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(y,d){if(v||y.toneMapping===ei&&w.length===0)return!1;if(M=d,d!==null){const x=d.width,R=d.height;(a.width!==x||a.height!==R)&&this.setSize(x,R)}return S===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=ei,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=g,v=!0;const d=performance.now(),x=(d-A)/1e3;A=d;let R=a,T=o;for(let C=0;C<w.length;C++){const D=w[C];D.enabled!==!1&&(D.render(y,T,R,x),D.needsSwap!==!1&&(R=T,T=T===o?l:o))}if(m!==y.outputColorSpace||_!==y.toneMapping){m=y.outputColorSpace,_=y.toneMapping,h.defines={},nt.getTransfer(m)===dt&&(h.defines.SRGB_TRANSFER="");const C=uv[_];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(M),y.render(p,f),M=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const Rf=new Ot,Cf=new Ni(1,1),Pf=new _f(1),Lf=new hf,Df=new wp,Nf=new gf,Pu=[],Lu=[],Du=new Float32Array(16),Nu=new Float32Array(9),Iu=new Float32Array(4);function Ms(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ea(n,e){let t=Lu[e];t===void 0&&(t=new Int32Array(e),Lu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function fv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function pv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function mv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function gv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;Iu.set(i),n.uniformMatrix2fv(this.addr,!1,Iu),Nt(t,i)}}function vv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;Nu.set(i),n.uniformMatrix3fv(this.addr,!1,Nu),Nt(t,i)}}function _v(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;Du.set(i),n.uniformMatrix4fv(this.addr,!1,Du),Nt(t,i)}}function xv(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Mv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function Sv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function wv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function Ev(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function Tv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function Ta(n){return n.version===0&&(n.compareFunction=cf,n.needsUpdate=!0),n}function Av(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ta(Cf):r=Rf,t.setTexture2D(e||r,s)}function Rv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Df,s)}function Cv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ta(Pf):r=Nf,t.setTextureCube(e||r,s)}function Pv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lf,s)}function Lv(n){switch(n){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return vv;case 35676:return _v;case 5124:case 35670:return xv;case 35667:case 35671:return Mv;case 35668:case 35672:return yv;case 35669:case 35673:return Sv;case 5125:return wv;case 36294:return bv;case 36295:return Ev;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Dv(n,e){n.uniform1fv(this.addr,e)}function Nv(n,e){const t=Ms(e,this.size,2);n.uniform2fv(this.addr,t)}function Iv(n,e){const t=Ms(e,this.size,3);n.uniform3fv(this.addr,t)}function Uv(n,e){const t=Ms(e,this.size,4);n.uniform4fv(this.addr,t)}function Fv(n,e){const t=Ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ov(n,e){const t=Ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function kv(n,e){const t=Ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function zv(n,e){n.uniform1iv(this.addr,e)}function Bv(n,e){n.uniform2iv(this.addr,e)}function Gv(n,e){n.uniform3iv(this.addr,e)}function Hv(n,e){n.uniform4iv(this.addr,e)}function Vv(n,e){n.uniform1uiv(this.addr,e)}function Wv(n,e){n.uniform2uiv(this.addr,e)}function qv(n,e){n.uniform3uiv(this.addr,e)}function Xv(n,e){n.uniform4uiv(this.addr,e)}function $v(n,e,t){const i=this.cache,s=e.length,r=Ea(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ta(Cf):a=Rf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Yv(n,e,t){const i=this.cache,s=e.length,r=Ea(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Df,r[a])}function Kv(n,e,t){const i=this.cache,s=e.length,r=Ea(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ta(Pf):a=Nf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Zv(n,e,t){const i=this.cache,s=e.length,r=Ea(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lf,r[a])}function Jv(n){switch(n){case 5126:return Dv;case 35664:return Nv;case 35665:return Iv;case 35666:return Uv;case 35674:return Fv;case 35675:return Ov;case 35676:return kv;case 5124:case 35670:return zv;case 35667:case 35671:return Bv;case 35668:case 35672:return Gv;case 35669:case 35673:return Hv;case 5125:return Vv;case 36294:return Wv;case 36295:return qv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Zv}}class Qv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Lv(t.type)}}class jv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jv(t.type)}}class e_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function Uu(n,e){n.seq.push(e),n.map[e.id]=e}function t_(n,e,t){const i=n.name,s=i.length;for(lo.lastIndex=0;;){const r=lo.exec(i),a=lo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uu(t,c===void 0?new Qv(o,n,e):new jv(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new e_(o),Uu(t,h)),t=h}}}class Qr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);t_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Fu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const n_=37297;let i_=0;function s_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ou=new qe;function r_(n){nt._getMatrix(Ou,nt.workingColorSpace,n);const e=`mat3( ${Ou.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case aa:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ku(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+s_(n.getShaderSource(e),o)}else return r}function a_(n,e){const t=r_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const o_={[Xh]:"Linear",[$h]:"Reinhard",[Yh]:"Cineon",[Kh]:"ACESFilmic",[Jh]:"AgX",[Qh]:"Neutral",[Zh]:"Custom"};function l_(n,e){const t=o_[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Br=new O;function c_(){nt.getLuminanceCoefficients(Br);const n=Br.x.toFixed(4),e=Br.y.toFixed(4),t=Br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function h_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function f_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function zs(n){return n!==""}function zu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(n){return n.replace(d_,p_)}function p_(n,e){const t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return El(t)}const m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(n){return n.replace(m_,g_)}function g_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const v_={[qr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function __(n){return v_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const x_={[Li]:"ENVMAP_MODE_REFRACTION"};function M_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":x_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const y_={[qh]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[ep]:"ENVMAP_BLENDING_ADD"};function S_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":y_[n.combine]||"ENVMAP_BLENDING_NONE"}function w_(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=__(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=M_(t),h=S_(t),p=u_(t),f=h_(r),m=s.createProgram();let _,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zs).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zs).join(`
`),v.length>0&&(v+=`
`)):(_=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),v=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ei?l_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,a_("linearToOutputTexel",t.outputColorSpace),c_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zs).join(`
`)),a=El(a),a=zu(a,t),a=Bu(a,t),o=El(o),o=zu(o,t),o=Bu(o,t),a=Gu(a),o=Gu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const M=g+_+a,w=g+v+o,S=Fu(s,s.VERTEX_SHADER,M),A=Fu(s,s.FRAGMENT_SHADER,w);s.attachShader(m,S),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(T){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(A)||"",U=C.trim(),z=D.trim(),H=N.trim();let B=!0,W=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,A);else{const G=ku(s,S,"vertex"),Z=ku(s,A,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+G+`
`+Z)}else U!==""?We("WebGLProgram: Program Info Log:",U):(z===""||H==="")&&(W=!1);W&&(T.diagnostics={runnable:B,programLog:U,vertexShader:{log:z,prefix:_},fragmentShader:{log:H,prefix:v}})}s.deleteShader(S),s.deleteShader(A),d=new Qr(s,m),x=f_(s,m)}let d;this.getUniforms=function(){return d===void 0&&y(this),d};let x;this.getAttributes=function(){return x===void 0&&y(this),x};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,n_)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}let b_=0;class E_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new T_(e),t.set(e,i)),i}}class T_{constructor(e){this.id=b_++,this.code=e,this.usedTimes=0}}function A_(n){return n===Di||n===ia||n===sa}function R_(n,e,t,i,s,r){const a=new ic,o=new E_,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return l.add(d),d===0?"uv":`uv${d}`}function m(d,x,R,T,C,D){const N=T.fog,U=C.geometry,z=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?T.environment:null,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=e.get(d.envMap||z,H),W=p[d.type];let G=i.precision;d.precision!==null&&(G=i.getMaxPrecision(d.precision),G!==d.precision&&We("WebGLProgram.getParameters:",d.precision,"not supported, using",G,"instead."));const Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,se=Z!==void 0?Z.length:0;let he=0;U.morphAttributes.position!==void 0&&(he=1),U.morphAttributes.normal!==void 0&&(he=2),U.morphAttributes.color!==void 0&&(he=3);let Oe,Y,re,me;if(W){const we=Gn[W];Oe=we.vertexShader,Y=we.fragmentShader}else{Oe=d.vertexShader,Y=d.fragmentShader;const we=o.getVertexShaderStage(d),Ye=o.getFragmentShaderStage(d);o.update(d,we,Ye),re=we.id,me=Ye.id}const Ae=n.getRenderTarget(),F=n.state.buffers.depth.getReversed(),V=C.isInstancedMesh===!0,ae=C.isBatchedMesh===!0,J=!!d.map,ne=!!d.matcap,ge=!!B,de=ge&&B.isPMREMTexture===!0,Pe=!!d.aoMap,Re=!!d.lightMap,Je=!!d.bumpMap&&d.wireframe===!1,Ze=!!d.normalMap,ot=!!d.displacementMap,lt=!!d.emissiveMap,ft=!!d.metalnessMap,gt=!!d.roughnessMap,_t=d.anisotropy>0,L=d.clearcoat>0,Q=d.diffuseRoughness>0,Le=d.dispersion>0,Xe=d.retroreflectivity>0,oe=d.iridescence>0,ht=d.sheen>0,ke=d.transmission>0,Fe=_t&&!!d.anisotropyMap,P=L&&!!d.clearcoatMap,b=L&&!!d.clearcoatNormalMap,q=L&&!!d.clearcoatRoughnessMap,le=Q&&!!d.diffuseRoughnessMap,ie=oe&&!!d.iridescenceMap,pe=oe&&!!d.iridescenceThicknessMap,_e=ht&&!!d.sheenColorMap,ee=ht&&!!d.sheenRoughnessMap,te=!!d.specularMap,ve=!!d.specularColorMap,Ce=!!d.specularIntensityMap,I=ke&&!!d.transmissionMap,j=ke&&!!d.thicknessMap,ce=!!d.gradientMap,fe=!!d.alphaMap,ye=d.alphaTest>0,Se=!!d.alphaHash,Ge=!!d.extensions;let ue=ei;d.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ue=n.toneMapping);const $e=de?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ue={shaderID:W,shaderType:d.type,shaderName:d.name,vertexShader:Oe,fragmentShader:Y,defines:d.defines,customVertexShaderID:re,customFragmentShaderID:me,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:G,batching:ae,batchingColor:ae&&C._colorsTexture!==null,instancing:V,instancingColor:V&&C.instanceColor!==null,instancingMorph:V&&C.morphTexture!==null,outputColorSpace:Ae===null?n.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:J,matcap:ne,envMap:ge,envMapMode:ge&&B.mapping,envMapPMREM:de,envMapMaxLod:de?$e.length-1:null,envMapSize:de?$e[0].width:null,aoMap:Pe,lightMap:Re,bumpMap:Je,normalMap:Ze,displacementMap:ot,emissiveMap:lt,normalMapObjectSpace:Ze&&d.normalMapType===ip,normalMapTangentSpace:Ze&&d.normalMapType===Wc,packedNormalMap:Ze&&d.normalMapType===Wc&&A_(d.normalMap.format),metalnessMap:ft,roughnessMap:gt,anisotropy:_t,anisotropyMap:Fe,clearcoat:L,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:Q,diffuseRoughnessMap:le,dispersion:Le,retroreflection:Xe,iridescence:oe,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:ht,sheenColorMap:_e,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ve,specularIntensityMap:Ce,transmission:ke,transmissionMap:I,thicknessMap:j,gradientMap:ce,opaque:d.transparent===!1&&d.blending===qs&&d.alphaToCoverage===!1,alphaMap:fe,alphaTest:ye,alphaHash:Se,combine:d.combine,mapUv:J&&f(d.map.channel),aoMapUv:Pe&&f(d.aoMap.channel),lightMapUv:Re&&f(d.lightMap.channel),bumpMapUv:Je&&f(d.bumpMap.channel),normalMapUv:Ze&&f(d.normalMap.channel),displacementMapUv:ot&&f(d.displacementMap.channel),emissiveMapUv:lt&&f(d.emissiveMap.channel),metalnessMapUv:ft&&f(d.metalnessMap.channel),roughnessMapUv:gt&&f(d.roughnessMap.channel),anisotropyMapUv:Fe&&f(d.anisotropyMap.channel),clearcoatMapUv:P&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(d.sheenRoughnessMap.channel),specularMapUv:te&&f(d.specularMap.channel),specularColorMapUv:ve&&f(d.specularColorMap.channel),specularIntensityMapUv:Ce&&f(d.specularIntensityMap.channel),transmissionMapUv:I&&f(d.transmissionMap.channel),thicknessMapUv:j&&f(d.thicknessMap.channel),alphaMapUv:fe&&f(d.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ze||_t),vertexNormals:!!U.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(J||fe),fog:!!N,useFog:d.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||U.attributes.normal===void 0&&Ze===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:F,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:he,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:J&&d.map.isVideoTexture===!0&&nt.getTransfer(d.map.colorSpace)===dt,decodeVideoTextureEmissive:lt&&d.emissiveMap.isVideoTexture===!0&&nt.getTransfer(d.emissiveMap.colorSpace)===dt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Zt,flipSided:d.side===qt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ge&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&d.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function _(d){const x=[];if(d.shaderID?x.push(d.shaderID):(x.push(d.customVertexShaderID),x.push(d.customFragmentShaderID)),d.defines!==void 0)for(const R in d.defines)x.push(R),x.push(d.defines[R]);return d.isRawShaderMaterial===!1&&(v(x,d),g(x,d)),x.push(d.customProgramCacheKey),x.join()}function v(d,x){d.push(x.precision),d.push(x.outputColorSpace),d.push(x.envMapMode),d.push(x.envMapPMREM),d.push(x.envMapMaxLod),d.push(x.envMapSize),d.push(x.mapUv),d.push(x.alphaMapUv),d.push(x.lightMapUv),d.push(x.aoMapUv),d.push(x.bumpMapUv),d.push(x.normalMapUv),d.push(x.displacementMapUv),d.push(x.emissiveMapUv),d.push(x.metalnessMapUv),d.push(x.roughnessMapUv),d.push(x.anisotropyMapUv),d.push(x.clearcoatMapUv),d.push(x.clearcoatNormalMapUv),d.push(x.clearcoatRoughnessMapUv),d.push(x.diffuseRoughnessMapUv),d.push(x.iridescenceMapUv),d.push(x.iridescenceThicknessMapUv),d.push(x.sheenColorMapUv),d.push(x.sheenRoughnessMapUv),d.push(x.specularMapUv),d.push(x.specularColorMapUv),d.push(x.specularIntensityMapUv),d.push(x.transmissionMapUv),d.push(x.thicknessMapUv),d.push(x.combine),d.push(x.fogExp2),d.push(x.sizeAttenuation),d.push(x.morphTargetsCount),d.push(x.numSunLights),d.push(x.numDirLights),d.push(x.numPointLights),d.push(x.numSpotLights),d.push(x.numSpotLightMaps),d.push(x.numHemiLights),d.push(x.numRectAreaLights),d.push(x.numSunLightShadows),d.push(x.numDirLightShadows),d.push(x.numPointLightShadows),d.push(x.numSpotLightShadows),d.push(x.numSpotLightShadowsWithMaps),d.push(x.numLightProbeGrids),d.push(x.shadowMapType),d.push(x.toneMapping),d.push(x.numClippingPlanes),d.push(x.numClipIntersection),d.push(x.depthPacking)}function g(d,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function M(d){const x=p[d.type];let R;if(x){const T=Gn[x];R=Xp.clone(T.uniforms)}else R=d.uniforms;return R}function w(d,x){let R=u.get(x);return R!==void 0?++R.usedTimes:(R=new w_(n,x,d,s),c.push(R),u.set(x,R)),R}function S(d){if(--d.usedTimes===0){const x=c.indexOf(d);c[x]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function A(d){o.remove(d)}function y(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:M,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:y}}function C_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function P_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Vu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,m,_,v,g){let M=n[e];return M===void 0?(M={id:p.id,object:p,geometry:f,material:m,materialVariant:a(p),groupOrder:_,renderOrder:p.renderOrder,z:v,group:g},n[e]=M):(M.id=p.id,M.object=p,M.geometry=f,M.material=m,M.materialVariant=a(p),M.groupOrder=_,M.renderOrder=p.renderOrder,M.z=v,M.group=g),e++,M}function l(p,f,m,_,v,g,M){M.reversedDepth===!0&&(v=-v);const w=o(p,f,m,_,v,g);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(p,f,m,_,v,g){const M=o(p,f,m,_,v,g);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function u(p,f){t.length>1&&t.sort(p||P_),i.length>1&&i.sort(f||Vu),s.length>1&&s.sort(f||Vu)}function h(){for(let p=e,f=n.length;p<f;p++){const m=n[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function L_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Wu,n.set(i,[a])):s>=r.length?(a=new Wu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function D_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Ve};break;case"SpotLight":t={position:new O,direction:new O,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function N_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let I_=0;function U_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function F_(n){const e=new D_,t=N_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new it,a=new it;function o(c){let u=0,h=0,p=0,f=0,m=0,_=0,v=0,g=0,M=0,w=0,S=0,A=0,y=0,d=0,x=0,R=0;c.sort(U_);for(let C=0,D=c.length;C<D;C++){const N=c[C],U=N.color,z=N.intensity,H=N.distance;let B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Di?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=U.r*z,h+=U.g*z,p+=U.b*z;else if(N.isSunLight){const W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const G=N.shadow,Z=t.get(N);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=B;const se=G.getViewportCount();for(let he=0;he<se;he++)i.sunShadowMatrix[_+he]=G.getMatrix(he),i.sunShadowCascade[_+he]=G._cascadeData[he];_+=se,m++}i.sun[f]=W,f++}else if(N.isDirectionalLight){const W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const G=N.shadow,Z=t.get(N);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.directionalShadow[v]=Z,i.directionalShadowMap[v]=B,i.directionalShadowMatrix[v]=N.shadow.matrix,A++}i.directional[v]=W,v++}else if(N.isSpotLight){const W=e.get(N);W.position.setFromMatrixPosition(N.matrixWorld),W.color.copy(U).multiplyScalar(z),W.distance=H,W.coneCos=Math.cos(N.angle),W.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),W.decay=N.decay,i.spot[M]=W;const G=N.shadow;if(N.map&&(i.spotLightMap[x]=N.map,x++,G.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[M]=G.matrix,N.castShadow){const Z=t.get(N);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.spotShadow[M]=Z,i.spotShadowMap[M]=B,d++}M++}else if(N.isRectAreaLight){const W=e.get(N);W.color.copy(U).multiplyScalar(z),W.halfWidth.set(N.width*.5,0,0),W.halfHeight.set(0,N.height*.5,0),i.rectArea[w]=W,w++}else if(N.isPointLight){const W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),W.distance=N.distance,W.decay=N.decay,N.castShadow){const G=N.shadow,Z=t.get(N);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=N.shadow.matrix,y++}i.point[g]=W,g++}else if(N.isHemisphereLight){const W=e.get(N);W.skyColor.copy(N.color).multiplyScalar(z),W.groundColor.copy(N.groundColor).multiplyScalar(z),i.hemi[S]=W,S++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;const T=i.hash;(T.sunLength!==f||T.directionalLength!==v||T.pointLength!==g||T.spotLength!==M||T.rectAreaLength!==w||T.hemiLength!==S||T.numSunShadows!==m||T.numDirectionalShadows!==A||T.numPointShadows!==y||T.numSpotShadows!==d||T.numSpotMaps!==x)&&(i.sun.length=f,i.directional.length=v,i.spot.length=M,i.rectArea.length=w,i.point.length=g,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+x-R,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=R,T.sunLength=f,T.directionalLength=v,T.pointLength=g,T.spotLength=M,T.rectAreaLength=w,T.hemiLength=S,T.numSunShadows=m,T.numDirectionalShadows=A,T.numPointShadows=y,T.numSpotShadows=d,T.numSpotMaps=x,i.version=I_++)}function l(c,u){let h=0,p=0,f=0,m=0,_=0,v=0;const g=u.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){const S=c[M];if(S.isSunLight){const A=i.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),h++}else if(S.isDirectionalLight){const A=i.directional[p];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(S.isSpotLight){const A=i.spot[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const A=i.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const A=i.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const A=i.hemi[v];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function qu(n){const e=new F_(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function O_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new qu(n),e.set(s,[o])):r>=a.length?(o=new qu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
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
}`,B_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],G_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Xu=new it,Cs=new O,co=new O;function H_(n,e,t){let i=new ca;const s=new Be,r=new Be,a=new ut,o=new Zp,l=new Jp,c={},u=t.maxTextureSize,h={[pi]:qt,[qt]:pi,[Zt]:Zt},p=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:k_,fragmentShader:z_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const m=new Tt;m.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Mt(m,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let g=this.type;this.render=function(y,d,x){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||y.length===0)return;this.type===Fd&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);const R=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(rs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=g!==this.type;N&&d.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=y.length;U<z;U++){const H=y[U],B=H.shadow;if(B===void 0){We("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const W=B.getFrameExtents();s.multiply(W),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,B.mapSize.y=r.y));const G=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ks){if(H.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Wt(s.x,s.y,{format:Di,type:un,minFilter:jt,magFilter:jt,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new Ni(s.x,s.y,on),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=ni,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=bt,B.map.depthTexture.magFilter=bt}else H.isPointLight?(B.map=new mc(s.x),B.map.depthTexture=new _f(s.x,Cn)):(B.map=new Wt(s.x,s.y),B.map.depthTexture=new Ni(s.x,s.y,Cn)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=ni,this.type===qr?(B.map.depthTexture.compareFunction=G?lf:of,B.map.depthTexture.minFilter=jt,B.map.depthTexture.magFilter=jt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=bt,B.map.depthTexture.magFilter=bt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,x);const se=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:x.layers;for(let he=0;he<Z;he++){const Oe=B.getCamera(he);if(H.isPointLight){const Y=B.camera,re=B.matrix,me=H.distance||Y.far;me!==Y.far&&(Y.far=me,Y.updateProjectionMatrix()),Cs.setFromMatrixPosition(H.matrixWorld),Y.position.copy(Cs),co.copy(Y.position),co.add(B_[he]),Y.up.copy(G_[he]),Y.lookAt(co),Y.updateMatrixWorld(),re.makeTranslation(-Cs.x,-Cs.y,-Cs.z),Xu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Xu,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,he),n.clear();else{he===0&&(n.setRenderTarget(B.map),n.clear());const Y=B.getViewport(he);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(a)}i=B.getFrustum(he),S(d,x,Oe,H,se,this.type)}B.isPointLightShadow!==!0&&this.type===ks&&M(B,x),B.needsUpdate=!1}g=this.type,v.needsUpdate=!1,n.setRenderTarget(R,T,C)};function M(y,d){const x=e.update(_);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Wt(s.x,s.y,{format:Di,type:un}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),p.uniforms.shadow_pass.value=y.map.depthTexture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(d,null,x,p,_,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(d,null,x,f,_,null)}function w(y,d,x,R){let T=null;const C=x.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)T=C;else if(T=x.isPointLight===!0?l:o,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){const D=T.uuid,N=d.uuid;let U=c[D];U===void 0&&(U={},c[D]=U);let z=U[N];z===void 0&&(z=T.clone(),U[N]=z,d.addEventListener("dispose",A)),T=z}if(T.visible=d.visible,T.wireframe=d.wireframe,R===ks?T.side=d.shadowSide!==null?d.shadowSide:d.side:T.side=d.shadowSide!==null?d.shadowSide:h[d.side],T.alphaMap=d.alphaMap,T.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,T.map=d.map,T.clipShadows=d.clipShadows,T.clippingPlanes=d.clippingPlanes,T.clipIntersection=d.clipIntersection,T.displacementMap=d.displacementMap,T.displacementScale=d.displacementScale,T.displacementBias=d.displacementBias,T.wireframeLinewidth=d.wireframeLinewidth,T.linewidth=d.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const D=n.properties.get(T);D.light=x}return T}function S(y,d,x,R,T,C){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===ks)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,y.matrixWorld);const U=e.update(y),z=y.material;if(Array.isArray(z)){const H=U.groups;for(let B=0,W=H.length;B<W;B++){const G=H[B],Z=z[G.materialIndex];if(Z&&Z.visible){const se=w(y,Z,R,C);y.onBeforeShadow(n,y,d,x,U,se,G),n.renderBufferDirect(x,null,U,se,y,G),y.onAfterShadow(n,y,d,x,U,se,G)}}}else if(z.visible){const H=w(y,z,R,C);y.onBeforeShadow(n,y,d,x,U,H,null),n.renderBufferDirect(x,null,U,H,y,null),y.onAfterShadow(n,y,d,x,U,H,null)}}const N=y.children;for(let U=0,z=N.length;U<z;U++)S(N[U],d,x,R,T,C)}function A(y){y.target.removeEventListener("dispose",A);for(const x in c){const R=c[x],T=y.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function V_(n,e){function t(){let I=!1;const j=new ut;let ce=null;const fe=new ut(0,0,0,0);return{setMask:function(ye){ce!==ye&&!I&&(n.colorMask(ye,ye,ye,ye),ce=ye)},setLocked:function(ye){I=ye},setClear:function(ye,Se,Ge,ue,$e){$e===!0&&(ye*=ue,Se*=ue,Ge*=ue),j.set(ye,Se,Ge,ue),fe.equals(j)===!1&&(n.clearColor(ye,Se,Ge,ue),fe.copy(j))},reset:function(){I=!1,ce=null,fe.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,ce=null,fe=null,ye=null;return{setReversed:function(Se){if(j!==Se){const Ge=e.get("EXT_clip_control");Se?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),j=Se;const ue=ye;ye=null,this.setClear(ue)}},getReversed:function(){return j},setTest:function(Se){Se?F(n.DEPTH_TEST):V(n.DEPTH_TEST)},setMask:function(Se){ce!==Se&&!I&&(n.depthMask(Se),ce=Se)},setFunc:function(Se){if(j&&(Se=pp[Se]),fe!==Se){switch(Se){case Oo:n.depthFunc(n.NEVER);break;case ko:n.depthFunc(n.ALWAYS);break;case zo:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case Bo:n.depthFunc(n.EQUAL);break;case Go:n.depthFunc(n.GEQUAL);break;case Ho:n.depthFunc(n.GREATER);break;case Vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Se}},setLocked:function(Se){I=Se},setClear:function(Se){ye!==Se&&(ye=Se,j&&(Se=1-Se),n.clearDepth(Se))},reset:function(){I=!1,ce=null,fe=null,ye=null,j=!1}}}function s(){let I=!1,j=null,ce=null,fe=null,ye=null,Se=null,Ge=null,ue=null,$e=null;return{setTest:function(Ue){I||(Ue?F(n.STENCIL_TEST):V(n.STENCIL_TEST))},setMask:function(Ue){j!==Ue&&!I&&(n.stencilMask(Ue),j=Ue)},setFunc:function(Ue,we,Ye){(ce!==Ue||fe!==we||ye!==Ye)&&(n.stencilFunc(Ue,we,Ye),ce=Ue,fe=we,ye=Ye)},setOp:function(Ue,we,Ye){(Se!==Ue||Ge!==we||ue!==Ye)&&(n.stencilOp(Ue,we,Ye),Se=Ue,Ge=we,ue=Ye)},setLocked:function(Ue){I=Ue},setClear:function(Ue){$e!==Ue&&(n.clearStencil(Ue),$e=Ue)},reset:function(){I=!1,j=null,ce=null,fe=null,ye=null,Se=null,Ge=null,ue=null,$e=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},h={},p={},f=new WeakMap,m=[],_=null,v=!1,g=null,M=null,w=null,S=null,A=null,y=null,d=null,x=new Ve(0,0,0),R=0,T=!1,C=null,D=null,N=null,U=null,z=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,W=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=W>=2);let Z=null,se={};const he=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),Y=new ut().fromArray(he),re=new ut().fromArray(Oe);function me(I,j,ce,fe){const ye=new Uint8Array(4),Se=n.createTexture();n.bindTexture(I,Se),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<ce;Ge++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(j+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return Se}const Ae={};Ae[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),F(n.DEPTH_TEST),a.setFunc(Zs),Ze(!1),ot(Bc),F(n.CULL_FACE),Re(rs);function F(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function V(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function ae(I,j){return I===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===j&&p[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),p[n.DRAW_FRAMEBUFFER]=j,p[n.READ_FRAMEBUFFER]=j,!0):p[I]===j?!1:(n.bindFramebuffer(I,j),p[I]=j,!0)}function J(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),p[I]||null}function ne(I,j){let ce=m,fe=!1;if(I){ce=f.get(j),ce===void 0&&(ce=[],f.set(j,ce));const ye=I.textures;if(ce.length!==ye.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Ge=ye.length;Se<Ge;Se++)ce[Se]=n.COLOR_ATTACHMENT0+Se;ce.length=ye.length,fe=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,fe=!0);fe&&n.drawBuffers(ce)}function ge(I){return _!==I?(n.useProgram(I),_=I,!0):!1}const de={[ji]:n.FUNC_ADD,[Od]:n.FUNC_SUBTRACT,[kd]:n.FUNC_REVERSE_SUBTRACT};de[zd]=n.MIN,de[Bd]=n.MAX;const Pe={[Gd]:n.ZERO,[Fo]:n.ONE,[Hd]:n.SRC_COLOR,[Wh]:n.SRC_ALPHA,[Yd]:n.SRC_ALPHA_SATURATE,[Xd]:n.DST_COLOR,[Wd]:n.DST_ALPHA,[Vd]:n.ONE_MINUS_SRC_COLOR,[na]:n.ONE_MINUS_SRC_ALPHA,[$d]:n.ONE_MINUS_DST_COLOR,[qd]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[Zd]:n.ONE_MINUS_CONSTANT_COLOR,[Jd]:n.CONSTANT_ALPHA,[Qd]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(I,j,ce,fe,ye,Se,Ge,ue,$e,Ue){if(I===rs){v===!0&&(V(n.BLEND),v=!1);return}if(v===!1&&(F(n.BLEND),v=!0),I!==Vh){if(I!==g||Ue!==T){if((M!==ji||A!==ji)&&(n.blendEquation(n.FUNC_ADD),M=ji,A=ji),Ue)switch(I){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ls:n.blendFunc(n.ONE,n.ONE);break;case Gc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",I);break}else switch(I){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gc:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",I);break}w=null,S=null,y=null,d=null,x.set(0,0,0),R=0,g=I,T=Ue}return}ye=ye||j,Se=Se||ce,Ge=Ge||fe,(j!==M||ye!==A)&&(n.blendEquationSeparate(de[j],de[ye]),M=j,A=ye),(ce!==w||fe!==S||Se!==y||Ge!==d)&&(n.blendFuncSeparate(Pe[ce],Pe[fe],Pe[Se],Pe[Ge]),w=ce,S=fe,y=Se,d=Ge),(ue.equals(x)===!1||$e!==R)&&(n.blendColor(ue.r,ue.g,ue.b,$e),x.copy(ue),R=$e),g=I,T=!1}function Je(I,j){I.side===Zt?V(n.CULL_FACE):F(n.CULL_FACE);let ce=I.side===qt;j&&(ce=!ce),Ze(ce),I.blending===qs&&I.transparent===!1?Re(rs):Re(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const fe=I.stencilWrite;o.setTest(fe),fe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ft(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?F(n.SAMPLE_ALPHA_TO_COVERAGE):V(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(I){C!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),C=I)}function ot(I){I!==Id?(F(n.CULL_FACE),I!==D&&(I===Bc?n.cullFace(n.BACK):I===Ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):V(n.CULL_FACE),D=I}function lt(I){I!==N&&(B&&n.lineWidth(I),N=I)}function ft(I,j,ce){I?(F(n.POLYGON_OFFSET_FILL),(U!==j||z!==ce)&&(U=j,z=ce,a.getReversed()&&(j=-j,ce=-ce),n.polygonOffset(j,ce))):V(n.POLYGON_OFFSET_FILL)}function gt(I){I?F(n.SCISSOR_TEST):V(n.SCISSOR_TEST)}function _t(I){I===void 0&&(I=n.TEXTURE0+H-1),Z!==I&&(n.activeTexture(I),Z=I)}function L(I,j,ce){ce===void 0&&(Z===null?ce=n.TEXTURE0+H-1:ce=Z);let fe=se[ce];fe===void 0&&(fe={type:void 0,texture:void 0},se[ce]=fe),(fe.type!==I||fe.texture!==j)&&(Z!==ce&&(n.activeTexture(ce),Z=ce),n.bindTexture(I,j||Ae[I]),fe.type=I,fe.texture=j)}function Q(){const I=se[Z];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Le(){try{n.compressedTexImage2D(...arguments)}catch(I){rt("WebGLState:",I)}}function Xe(){try{n.compressedTexImage3D(...arguments)}catch(I){rt("WebGLState:",I)}}function oe(){try{n.texSubImage2D(...arguments)}catch(I){rt("WebGLState:",I)}}function ht(){try{n.texSubImage3D(...arguments)}catch(I){rt("WebGLState:",I)}}function ke(){try{n.compressedTexSubImage2D(...arguments)}catch(I){rt("WebGLState:",I)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(I){rt("WebGLState:",I)}}function P(){try{n.texStorage2D(...arguments)}catch(I){rt("WebGLState:",I)}}function b(){try{n.texStorage3D(...arguments)}catch(I){rt("WebGLState:",I)}}function q(){try{n.texImage2D(...arguments)}catch(I){rt("WebGLState:",I)}}function le(){try{n.texImage3D(...arguments)}catch(I){rt("WebGLState:",I)}}function ie(I){return h[I]!==void 0?h[I]:n.getParameter(I)}function pe(I,j){h[I]!==j&&(n.pixelStorei(I,j),h[I]=j)}function _e(I){Y.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function ee(I){re.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),re.copy(I))}function te(I,j){let ce=c.get(j);ce===void 0&&(ce=new WeakMap,c.set(j,ce));let fe=ce.get(I);fe===void 0&&(fe=n.getUniformBlockIndex(j,I.name),n.uniformBlockBinding(j,fe,fe),ce.set(I,fe))}function ve(I,j,ce){const ye=c.get(j).get(I);l[ye]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,ce),l[ye]=ce)}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,se={},p={},l={},f=new WeakMap,m=[],_=null,v=!1,g=null,M=null,w=null,S=null,A=null,y=null,d=null,x=new Ve(0,0,0),R=0,T=!1,C=null,D=null,N=null,U=null,z=null,Y.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:F,disable:V,bindFramebuffer:ae,getBoundFramebuffer:J,drawBuffers:ne,useProgram:ge,setBlending:Re,setMaterial:Je,setFlipSided:Ze,setCullFace:ot,setLineWidth:lt,setPolygonOffset:ft,setScissorTest:gt,activeTexture:_t,bindTexture:L,unbindTexture:Q,compressedTexImage2D:Le,compressedTexImage3D:Xe,texImage2D:q,texImage3D:le,pixelStorei:pe,getParameter:ie,updateUBOMapping:te,uniformBlockBinding:ve,texStorage2D:P,texStorage3D:b,texSubImage2D:oe,texSubImage3D:ht,compressedTexSubImage2D:ke,compressedTexSubImage3D:Fe,scissor:_e,viewport:ee,reset:Ce}}function W_(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,h=new Set;let p;const f=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return v?new OffscreenCanvas(P,b):Qs("canvas")}function M(P,b,q){let le=1;const ie=Fe(P);if((ie.width>q||ie.height>q)&&(le=q/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const pe=Math.floor(le*ie.width),_e=Math.floor(le*ie.height);p===void 0&&(p=g(pe,_e));const ee=b?g(pe,_e):p;return ee.width=pe,ee.height=_e,ee.getContext("2d").drawImage(P,0,0,pe,_e),We("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+_e+")."),ee}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function w(P){return P.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,b,q,le,ie,pe=!1){if(P!==null){if(n[P]!==void 0)return n[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;le&&(_e=e.get("EXT_texture_norm16"),_e||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=b;if(b===n.RED&&(q===n.FLOAT&&(ee=n.R32F),q===n.HALF_FLOAT&&(ee=n.R16F),q===n.UNSIGNED_BYTE&&(ee=n.R8),q===n.UNSIGNED_SHORT&&_e&&(ee=_e.R16_EXT),q===n.SHORT&&_e&&(ee=_e.R16_SNORM_EXT)),b===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.R8UI),q===n.UNSIGNED_SHORT&&(ee=n.R16UI),q===n.UNSIGNED_INT&&(ee=n.R32UI),q===n.BYTE&&(ee=n.R8I),q===n.SHORT&&(ee=n.R16I),q===n.INT&&(ee=n.R32I)),b===n.RG&&(q===n.FLOAT&&(ee=n.RG32F),q===n.HALF_FLOAT&&(ee=n.RG16F),q===n.UNSIGNED_BYTE&&(ee=n.RG8),q===n.UNSIGNED_SHORT&&_e&&(ee=_e.RG16_EXT),q===n.SHORT&&_e&&(ee=_e.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RG8UI),q===n.UNSIGNED_SHORT&&(ee=n.RG16UI),q===n.UNSIGNED_INT&&(ee=n.RG32UI),q===n.BYTE&&(ee=n.RG8I),q===n.SHORT&&(ee=n.RG16I),q===n.INT&&(ee=n.RG32I)),b===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),q===n.UNSIGNED_INT&&(ee=n.RGB32UI),q===n.BYTE&&(ee=n.RGB8I),q===n.SHORT&&(ee=n.RGB16I),q===n.INT&&(ee=n.RGB32I)),b===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),q===n.UNSIGNED_INT&&(ee=n.RGBA32UI),q===n.BYTE&&(ee=n.RGBA8I),q===n.SHORT&&(ee=n.RGBA16I),q===n.INT&&(ee=n.RGBA32I)),b===n.RGB&&(q===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGB16_EXT),q===n.SHORT&&_e&&(ee=_e.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),b===n.RGBA){const te=pe?aa:nt.getTransfer(ie);q===n.FLOAT&&(ee=n.RGBA32F),q===n.HALF_FLOAT&&(ee=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ee=te===dt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGBA16_EXT),q===n.SHORT&&_e&&(ee=_e.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function d(P,b){let q;return P?b===null||b===Cn||b===hs?q=n.DEPTH24_STENCIL8:b===on?q=n.DEPTH32F_STENCIL8:b===Js&&(q=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Cn||b===hs?q=n.DEPTH_COMPONENT24:b===on?q=n.DEPTH_COMPONENT32F:b===Js&&(q=n.DEPTH_COMPONENT16),q}function x(P,b){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==bt&&P.minFilter!==jt?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function R(P){const b=new WeakRef(P);i.get(P).__ref=b,m.add(b),_.register(P,b,b)}function T(P){const b=i.get(P).__ref;b!==void 0&&(m.delete(b),_.unregister(b))}function C(P){N(P.target)}function D(P){U(P.target)}function N(P){P.removeEventListener("dispose",C),T(P),H(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function U(P){P.removeEventListener("dispose",D),T(P),W(P)}function z(){for(const P of m){const b=P.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):N(b))}m.clear(),h.clear()}function H(P){const b=i.get(P);if(b.__webglInit===void 0)return;const q=P.source,le=f.get(q);if(le){const ie=le[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&B(P),Object.keys(le).length===0&&f.delete(q)}i.remove(P)}function B(P){const b=i.get(P);n.deleteTexture(b.__webglTexture);const q=P.source,le=f.get(q);delete le[b.__cacheKey],a.memory.textures--}function W(P){const b=i.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();const q=P.depthTexture;if(q&&q.renderTarget===P&&N(q),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(b.__webglFramebuffer[ie]))for(let pe=0;pe<b.__webglFramebuffer[ie].length;pe++)n.deleteFramebuffer(b.__webglFramebuffer[ie][pe]);else n.deleteFramebuffer(b.__webglFramebuffer[ie]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ie])}else{if(Array.isArray(b.__webglFramebuffer))for(let ie=0;ie<b.__webglFramebuffer.length;ie++)n.deleteFramebuffer(b.__webglFramebuffer[ie]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ie=0;ie<b.__webglColorRenderbuffer.length;ie++)b.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ie]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const le=P.textures;for(let ie=0,pe=le.length;ie<pe;ie++){const _e=i.get(le[ie]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(le[ie])}i.remove(P)}let G=0;function Z(){G=0}function se(){return G}function he(P){G=P}function Oe(){const P=G;return P>=s.maxTextures&&We("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,P}function Y(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function re(P,b){const q=i.get(P);if(P.isVideoTexture&&ht(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const le=P.image;if(le===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(q,P,b);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+b)}function me(P,b){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Re(q,P,b);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+b)}function Ae(P,b){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Re(q,P,b);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+b)}function F(P,b){const q=i.get(P);if(P.version>0&&q.__version!==P.version){Je(q,P,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+b)}const V={[cs]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},ae={[bt]:n.NEAREST,[Da]:n.NEAREST_MIPMAP_NEAREST,[Vc]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[tp]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},J={[rp]:n.NEVER,[cf]:n.ALWAYS,[ap]:n.LESS,[of]:n.LEQUAL,[op]:n.EQUAL,[lf]:n.GEQUAL,[lp]:n.GREATER,[cp]:n.NOTEQUAL};function ne(P,b){let q=b.magFilter,le=b.minFilter;if(b.type===on&&b.format!==ni&&b.format!==Kn&&e.has("OES_texture_float_linear")===!1&&((q!==bt||le!==bt&&le!==Da)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=bt,le=le!==bt&&le!==jt&&b.mipmaps.length>0?Da:bt),n.texParameteri(P,n.TEXTURE_WRAP_S,V[b.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,V[b.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,V[b.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ae[q]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ae[le]),b.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,J[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===bt||b.minFilter!==Vc&&b.minFilter!==us||b.type===on&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ge(P,b){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",C),R(b));const le=b.source;let ie=f.get(le);ie===void 0&&(ie={},f.set(le,ie));const pe=Y(b);if(pe!==P.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ie[pe].usedTimes++;const _e=ie[P.__cacheKey];_e!==void 0&&(ie[P.__cacheKey].usedTimes--,_e.usedTimes===0&&B(b)),P.__cacheKey=pe,P.__webglTexture=ie[pe].texture}return q}function de(P,b,q){return Math.floor(Math.floor(P/q)/b)}function Pe(P,b,q,le){const pe=P.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,q,le,b.data);else{pe.sort((Ce,I)=>Ce.start-I.start);let _e=0;for(let Ce=1;Ce<pe.length;Ce++){const I=pe[_e],j=pe[Ce],ce=I.start+I.count,fe=de(j.start,b.width,4),ye=de(I.start,b.width,4);j.start<=ce+1&&fe===ye&&de(j.start+j.count-1,b.width,4)===fe?I.count=Math.max(I.count,j.start+j.count-I.start):(++_e,pe[_e]=j)}pe.length=_e+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Ce=0,I=pe.length;Ce<I;Ce++){const j=pe[Ce],ce=Math.floor(j.start/4),fe=Math.ceil(j.count/4),ye=ce%b.width,Se=Math.floor(ce/b.width),Ge=fe,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,ye,Se,Ge,ue,q,le,b.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function Re(P,b,q){let le=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(le=n.TEXTURE_3D);const ie=ge(P,b),pe=b.source;t.bindTexture(le,P.__webglTexture,n.TEXTURE0+q);const _e=i.get(pe);if(pe.version!==_e.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ue=nt.getPrimaries(nt.workingColorSpace),$e=b.colorSpace===fi?null:nt.getPrimaries(b.colorSpace),Ue=b.colorSpace===fi||ue===$e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let te=M(b.image,!1,s.maxTextureSize);te=ke(b,te);const ve=r.convert(b.format,b.colorSpace),Ce=r.convert(b.type);let I=y(b.internalFormat,ve,Ce,b.normalized,b.colorSpace,b.isVideoTexture);ne(le,b);let j;const ce=b.mipmaps,fe=b.isVideoTexture!==!0,ye=_e.__version===void 0||ie===!0,Se=pe.dataReady,Ge=x(b,te);if(b.isDepthTexture)I=d(b.format===Kn,b.type),ye&&(fe?t.texStorage2D(n.TEXTURE_2D,1,I,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,I,te.width,te.height,0,ve,Ce,null));else if(b.isDataTexture)if(ce.length>0){fe&&ye&&t.texStorage2D(n.TEXTURE_2D,Ge,I,ce[0].width,ce[0].height);for(let ue=0,$e=ce.length;ue<$e;ue++)j=ce[ue],fe?Se&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,j.width,j.height,ve,Ce,j.data):t.texImage2D(n.TEXTURE_2D,ue,I,j.width,j.height,0,ve,Ce,j.data);b.generateMipmaps=!1}else fe?(ye&&t.texStorage2D(n.TEXTURE_2D,Ge,I,te.width,te.height),Se&&Pe(b,te,ve,Ce)):t.texImage2D(n.TEXTURE_2D,0,I,te.width,te.height,0,ve,Ce,te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){fe&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,I,ce[0].width,ce[0].height,te.depth);for(let ue=0,$e=ce.length;ue<$e;ue++)if(j=ce[ue],b.format!==An)if(ve!==null)if(fe){if(Se)if(b.layerUpdates.size>0){const Ue=Eu(j.width,j.height,b.format,b.type);for(const we of b.layerUpdates){const Ye=j.data.subarray(we*Ue/j.data.BYTES_PER_ELEMENT,(we+1)*Ue/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,we,j.width,j.height,1,ve,Ye)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,te.depth,ve,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,I,j.width,j.height,te.depth,0,j.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,te.depth,ve,Ce,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,I,j.width,j.height,te.depth,0,ve,Ce,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{fe&&ye&&t.texStorage2D(n.TEXTURE_2D,Ge,I,ce[0].width,ce[0].height);for(let ue=0,$e=ce.length;ue<$e;ue++)j=ce[ue],b.format!==An?ve!==null?fe?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,j.width,j.height,ve,j.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,I,j.width,j.height,0,j.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Se&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,j.width,j.height,ve,Ce,j.data):t.texImage2D(n.TEXTURE_2D,ue,I,j.width,j.height,0,ve,Ce,j.data)}else if(b.isDataArrayTexture)if(fe){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,I,te.width,te.height,te.depth),Se)if(b.layerUpdates.size>0){const ue=Eu(te.width,te.height,b.format,b.type);for(const $e of b.layerUpdates){const Ue=te.data.subarray($e*ue/te.data.BYTES_PER_ELEMENT,($e+1)*ue/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$e,te.width,te.height,1,ve,Ce,Ue)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ve,Ce,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,te.width,te.height,te.depth,0,ve,Ce,te.data);else if(b.isData3DTexture)fe?(ye&&t.texStorage3D(n.TEXTURE_3D,Ge,I,te.width,te.height,te.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ve,Ce,te.data)):t.texImage3D(n.TEXTURE_3D,0,I,te.width,te.height,te.depth,0,ve,Ce,te.data);else if(b.isFramebufferTexture){if(ye)if(fe)t.texStorage2D(n.TEXTURE_2D,Ge,I,te.width,te.height);else{let ue=te.width,$e=te.height;for(let Ue=0;Ue<Ge;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,I,ue,$e,0,ve,Ce,null),ue>>=1,$e>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==ue){ue.appendChild(te),h.add(b),ue.onpaint=Ye=>{const At=Ye.changedElements;for(const Mn of h)At.includes(Mn.image)&&(Mn.needsUpdate=!0)},ue.requestPaint();return}let $e;try{$e=ue.getElementImageDefaultSize(te)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;ue.requestPaint();return}const Ue=Math.ceil($e.width),we=Math.ceil($e.height);if(Ue===0||we===0)return;(ye||P.__width!==Ue||P.__height!==we)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ue,we,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ue,P.__height=we),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:Ue,height:we}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(fe&&ye){const ue=Fe(ce[0]);t.texStorage2D(n.TEXTURE_2D,Ge,I,ue.width,ue.height)}for(let ue=0,$e=ce.length;ue<$e;ue++)j=ce[ue],fe?Se&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ve,Ce,j):t.texImage2D(n.TEXTURE_2D,ue,I,ve,Ce,j);b.generateMipmaps=!1}else if(fe){if(ye){const ue=Fe(te);t.texStorage2D(n.TEXTURE_2D,Ge,I,ue.width,ue.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Ce,te)}else t.texImage2D(n.TEXTURE_2D,0,I,ve,Ce,te);w(b)&&b.mipmapsAutoUpdate===!0&&S(le),_e.__version=pe.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Je(P,b,q){if(b.image.length!==6)return;const le=ge(P,b),ie=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);const pe=i.get(ie);if(ie.version!==pe.__version||le===!0){t.activeTexture(n.TEXTURE0+q);const _e=nt.getPrimaries(nt.workingColorSpace),ee=b.colorSpace===fi?null:nt.getPrimaries(b.colorSpace),te=b.colorSpace===fi||_e===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ve=b.isCompressedTexture||b.image[0].isCompressedTexture,Ce=b.image[0]&&b.image[0].isDataTexture,I=[];for(let we=0;we<6;we++)!ve&&!Ce?I[we]=M(b.image[we],!0,s.maxCubemapSize):I[we]=Ce?b.image[we].image:b.image[we],I[we]=ke(b,I[we]);const j=I[0],ce=r.convert(b.format,b.colorSpace),fe=r.convert(b.type);let ye=y(b.internalFormat,ce,fe,b.normalized,b.colorSpace);const Se=b.isVideoTexture!==!0,Ge=pe.__version===void 0||le===!0,ue=ie.dataReady;let $e=x(b,j);ne(n.TEXTURE_CUBE_MAP,b);let Ue;if(b.isDepthTexture){if(ye=d(b.format===Kn,b.type),Ge)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,j.width,j.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,j.width,j.height,0,ce,fe,null)}else if(ve){Se&&Ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,ye,j.width,j.height);for(let we=0;we<6;we++){Ue=I[we].mipmaps;for(let Ye=0;Ye<Ue.length;Ye++){const At=Ue[Ye];b.format!==An?ce!==null?Se?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ye,0,0,At.width,At.height,ce,At.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ye,ye,At.width,At.height,0,At.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ye,0,0,At.width,At.height,ce,fe,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ye,ye,At.width,At.height,0,ce,fe,At.data)}}}else{if(Ue=b.mipmaps,Se&&Ge){Ue.length>0&&$e++;const we=Fe(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,ye,we.width,we.height)}for(let we=0;we<6;we++)if(Ce){Se?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,I[we].width,I[we].height,ce,fe,I[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,I[we].width,I[we].height,0,ce,fe,I[we].data);for(let Ye=0;Ye<Ue.length;Ye++){const Mn=Ue[Ye].image[we].image;Se?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ye+1,0,0,Mn.width,Mn.height,ce,fe,Mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ye+1,ye,Mn.width,Mn.height,0,ce,fe,Mn.data)}}else{Se?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ce,fe,I[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,ce,fe,I[we]);for(let Ye=0;Ye<Ue.length;Ye++){const At=Ue[Ye];Se?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ye+1,0,0,ce,fe,At.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ye+1,ye,ce,fe,At.image[we])}}}w(b)&&b.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),pe.__version=ie.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ze(P,b,q,le,ie,pe){const _e=r.convert(q.format,q.colorSpace),ee=r.convert(q.type),te=y(q.internalFormat,_e,ee,q.normalized,q.colorSpace),ve=i.get(b),Ce=i.get(q);if(Ce.__renderTarget=b,!ve.__hasExternalTextures){const I=Math.max(1,b.width>>pe),j=Math.max(1,b.height>>pe);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,pe,te,I,j,b.depth,0,_e,ee,null):t.texImage2D(ie,pe,te,I,j,0,_e,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),oe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ie,Ce.__webglTexture,0,Xe(b)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ie,Ce.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(P,b,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),b.depthBuffer){const le=b.depthTexture,ie=le&&le.isDepthTexture?le.type:null,pe=d(b.stencilBuffer,ie),_e=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(b),pe,b.width,b.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(b),pe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,pe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,P)}else{const le=b.textures;for(let ie=0;ie<le.length;ie++){const pe=le[ie],_e=r.convert(pe.format,pe.colorSpace),ee=r.convert(pe.type),te=y(pe.internalFormat,_e,ee,pe.normalized,pe.colorSpace);oe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(b),te,b.width,b.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(b),te,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,te,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function lt(P,b,q){const le=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(b.depthTexture);ie.__renderTarget=b;const pe=le?b.depthTexture.image[0]:b.depthTexture.image;(!ie.__webglTexture||pe.width!==b.width||pe.height!==b.height)&&(pe.width=b.width,pe.height=b.height,b.depthTexture.needsUpdate=!0),le?F(b.depthTexture,0):re(b.depthTexture,0);const _e=ie.__webglTexture,ee=Xe(b),te=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,ve=b.depthTexture.format===Kn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===ni)oe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,te,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ve,te,_e,0);else if(b.depthTexture.format===Kn)oe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,te,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ve,te,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(P){const b=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const le=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),le){const ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=le}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let le=0;le<6;le++)lt(b.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?lt(b.__webglFramebuffer[0],P,0):lt(b.__webglFramebuffer,P,0);else if(q){b.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[le]),b.__webglDepthbuffer[le]===void 0)b.__webglDepthbuffer[le]=n.createRenderbuffer(),ot(b.__webglDepthbuffer[le],P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,pe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ot(b.__webglDepthbuffer,P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(P,b,q){const le=i.get(P);b!==void 0&&Ze(le.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ft(P)}function _t(P){const b=P.texture,q=i.get(P),le=i.get(b);P.addEventListener("dispose",D),R(P);const ie=P.textures,pe=P.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=b.version,a.memory.textures++),pe){q.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(b.mipmaps.length>0){q.__webglFramebuffer[ee]=[];for(let te=0;te<b.mipmaps.length;te++)q.__webglFramebuffer[ee][te]=n.createFramebuffer()}else q.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let ee=0;ee<b.mipmaps.length;ee++)q.__webglFramebuffer[ee]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(_e)for(let ee=0,te=ie.length;ee<te;ee++){const ve=i.get(ie[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&oe(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){const te=ie[ee];q.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ee]);const ve=r.convert(te.format,te.colorSpace),Ce=r.convert(te.type),I=y(te.internalFormat,ve,Ce,te.normalized,te.colorSpace,P.isXRRenderTarget===!0),j=Xe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,I,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,q.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),ne(n.TEXTURE_CUBE_MAP,b);for(let ee=0;ee<6;ee++)if(b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Ze(q.__webglFramebuffer[ee][te],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Ze(q.__webglFramebuffer[ee],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);w(b)?S(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ee=0,te=ie.length;ee<te;ee++){const ve=ie[ee],Ce=i.get(ve);let I=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(I=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Ce.__webglTexture),ne(I,ve),Ze(q.__webglFramebuffer,P,ve,n.COLOR_ATTACHMENT0+ee,I,0),w(ve)&&S(I)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,le.__webglTexture),ne(ee,b),b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Ze(q.__webglFramebuffer[te],P,b,n.COLOR_ATTACHMENT0,ee,te);else Ze(q.__webglFramebuffer,P,b,n.COLOR_ATTACHMENT0,ee,0);w(b)?S(ee):b.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ft(P)}function L(P){const b=P.textures;for(let q=0,le=b.length;q<le;q++){const ie=b[q];if(w(ie)&&ie.mipmapsAutoUpdate===!0){const pe=A(P),_e=i.get(ie).__webglTexture;t.bindTexture(pe,_e),S(pe),t.unbindTexture()}}}const Q=[];function Le(P){if(P.samples>0){if(oe(P)===!1){const b=P.textures,q=P.width,le=P.height;let ie=n.COLOR_BUFFER_BIT;const pe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(P),ee=b.length>1;if(ee)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);const Ce=i.get(b[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ce,0)}n.blitFramebuffer(0,0,q,le,0,0,q,le,ie,n.NEAREST),l===!0&&(Q.length=0,Q.push(n.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Q.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);const Ce=i.get(b[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,Ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const b=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Xe(P){return Math.min(s.maxSamples,P.samples)}function oe(P){const b=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ht(P){const b=a.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function ke(P,b){const q=P.colorSpace,le=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==ra&&q!==fi&&(nt.getTransfer(q)===dt?(le!==An||ie!==mn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",q)),b}function Fe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=Z,this.getTextureUnits=se,this.setTextureUnits=he,this.setTexture2D=re,this.setTexture2DArray=me,this.setTexture3D=Ae,this.setTextureCube=F,this.rebindTextures=gt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=oe,this.dispose=z}function q_(n,e){function t(i,s=fi){let r;const a=nt.getTransfer(s);if(i===mn)return n.UNSIGNED_BYTE;if(i===Kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ef)return n.BYTE;if(i===tf)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===Yl)return n.INT;if(i===Cn)return n.UNSIGNED_INT;if(i===on)return n.FLOAT;if(i===un)return n.HALF_FLOAT;if(i===rf)return n.ALPHA;if(i===af)return n.RGB;if(i===An)return n.RGBA;if(i===ni)return n.DEPTH_COMPONENT;if(i===Kn)return n.DEPTH_STENCIL;if(i===Jl)return n.RED;if(i===Ql)return n.RED_INTEGER;if(i===Di)return n.RG;if(i===jl)return n.RG_INTEGER;if(i===ec)return n.RGBA_INTEGER;if(i===Yr||i===Kr||i===Zr||i===Jr)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qo||i===Xo||i===$o||i===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ko||i===Zo||i===Jo||i===Qo||i===jo||i===ia||i===el)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ko||i===Zo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qo)return r.COMPRESSED_R11_EAC;if(i===jo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ia)return r.COMPRESSED_RG11_EAC;if(i===el)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===ul||i===hl||i===fl||i===dl||i===pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===il)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===al)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ol)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ll)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ml||i===gl||i===vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ml)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_l||i===xl||i===sa||i===Ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`;class Y_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new xf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new yt({vertexShader:X_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K_ extends Ii{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,p=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",v=new Y_,g={},M=t.getContextAttributes();let w=null,S=null;const A=[],y=[],d=new Be;let x=null,R=null;const T=new dn;T.viewport=new ut;const C=new dn;C.viewport=new ut;const D=[T,C],N=new nm;let U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let re=A[Y];return re===void 0&&(re=new Va,A[Y]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Y){let re=A[Y];return re===void 0&&(re=new Va,A[Y]=re),re.getGripSpace()},this.getHand=function(Y){let re=A[Y];return re===void 0&&(re=new Va,A[Y]=re),re.getHandSpace()};function H(Y){const re=y.indexOf(Y.inputSource);if(re===-1)return;const me=A[re];me!==void 0&&(me.update(Y.inputSource,Y.frame,c||a),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<A.length;Y++){const re=y[Y];re!==null&&(y[Y]=null,A[Y].disconnect(re))}U=null,z=null,v.reset();for(const Y in g)delete g[Y];if(e.setRenderTarget(w),f=null,p=null,h=null,s=null,S=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(d.width,d.height,!1),R!==null){const Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(d),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ae=null,F=null;M.depth&&(F=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=M.stencil?Kn:ni,Ae=M.stencil?hs:Cn);const V={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(V),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new Wt(p.textureWidth,p.textureHeight,{format:An,type:mn,depthTexture:new Ni(p.textureWidth,p.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Wt(f.framebufferWidth,f.framebufferHeight,{format:An,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(Y){for(let re=0;re<Y.removed.length;re++){const me=Y.removed[re],Ae=y.indexOf(me);Ae>=0&&(y[Ae]=null,A[Ae].disconnect(me))}for(let re=0;re<Y.added.length;re++){const me=Y.added[re];let Ae=y.indexOf(me);if(Ae===-1){for(let V=0;V<A.length;V++)if(V>=y.length){y.push(me),Ae=V;break}else if(y[V]===null){y[V]=me,Ae=V;break}if(Ae===-1)break}const F=A[Ae];F&&F.connect(me)}}function G(Y,re){re===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(re.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let re=Y.near,me=Y.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(me=v.depthFar)),N.near=C.near=T.near=re,N.far=C.far=T.far=me,(U!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,z=N.far),N.layers.mask=Y.layers.mask|6,T.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;const Ae=Y.parent,F=N.cameras;G(N,Ae);for(let V=0;V<F.length;V++)G(F[V],Ae);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),Z(Y,N,Ae)};function Z(Y,re,me){me===null?Y.matrix.copy(re.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(re.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(re.projectionMatrix),Y.projectionMatrixInverse.copy(re.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=yl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let se=null;function he(Y,re){if(u=re.getViewerPose(c||a),m=re,u!==null){const me=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Ae=!1;me.length!==N.cameras.length&&(N.cameras.length=0,Ae=!0);for(let J=0;J<me.length;J++){const ne=me[J];let ge=null;if(f!==null)ge=f.getViewport(ne);else{const Pe=h.getViewSubImage(p,ne);ge=Pe.viewport,J===0&&(e.setRenderTargetTextures(S,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(S))}let de=D[J];de===void 0&&(de=new dn,de.layers.enable(J),de.viewport=new ut,D[J]=de),de.matrix.fromArray(ne.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(ne.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(ge.x,ge.y,ge.width,ge.height),J===0&&(N.matrix.copy(de.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ae===!0&&N.cameras.push(de)}const F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const J=h.getDepthInformation(me[0]);J&&J.isValid&&J.texture&&v.init(J,s.renderState)}if(F&&F.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let J=0;J<me.length;J++){const ne=me[J].camera;if(ne){let ge=g[ne];ge||(ge=new xf,g[ne]=ge);const de=h.getCameraImage(ne);ge.sourceTexture=de}}}}for(let me=0;me<A.length;me++){const Ae=y[me],F=A[me];Ae!==null&&F!==void 0&&F.update(Ae,re,c||a)}se&&se(Y,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),m=null}const Oe=new wf;Oe.setAnimationLoop(he),this.setAnimationLoop=function(Y){se=Y},this.dispose=function(){}}}const Z_=new it,If=new qe;If.set(-1,0,0,0,1,0,0,0,1);function J_(n,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function i(v,g){g.color.getRGB(v.fogColor.value,Mf(n)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,M,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),h(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),p(v,g),g.isMeshPhysicalMaterial&&f(v,g,S)):g.isMeshMatcapMaterial?(r(v,g),m(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),_(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,M,w):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===qt&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===qt&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);const M=e.get(g),w=M.envMap,S=M.envMapRotation;w&&(v.envMap.value=w,v.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(If),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,M,w){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*M,v.scale.value=w*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function h(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function p(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function f(v,g,M){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qt&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function _(v,g){const M=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Q_(n,e,t,i){let s={},r={};function a(M,w){const S=w.program;i.uniformBlockBinding(M,S,s[M.id])}function o(M,w){let S=s[M.id];S===void 0&&(m(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",v));const A=w.program;i.updateUBOMapping(M,A);const y=e.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){const w=n.createBuffer(),S=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(M){const w=s[M.id],S=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let y=0,d=S.length;y<d;y++){const x=S[y];if(Array.isArray(x))for(let R=0,T=x.length;R<T;R++)u(x[R],y,R,A);else u(x,y,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,w,S,A){if(p(M,w,S,A)===!0){const y=M.__offset,d=M.value;if(Array.isArray(d)){let x=0;for(let R=0;R<d.length;R++){const T=d[R],C=_(T,!0);h(T,M.__data,x),x+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(d,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,M.__data)}}function h(M,w,S){typeof M=="number"||typeof M=="boolean"?w[S]=M:M.isMatrix3?(w[S]=M.elements[0],w[S+1]=M.elements[1],w[S+2]=M.elements[2],w[S+3]=0,w[S+4]=M.elements[3],w[S+5]=M.elements[4],w[S+6]=M.elements[5],w[S+7]=0,w[S+8]=M.elements[6],w[S+9]=M.elements[7],w[S+10]=M.elements[8],w[S+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-S),S):M.toArray(w,S)}function p(M,w,S,A){const y=M.value,d=w+"_"+S;if(Array.isArray(y)){A[d]===void 0&&(A[d]=[]);const x=A[d];let R=!1;for(let T=0;T<y.length;T++)f(y[T],x,T)===!0&&(R=!0);return R}return f(y,A,d)}function f(M,w,S){if(w[S]===void 0)return typeof M=="number"||typeof M=="boolean"?w[S]=M:ArrayBuffer.isView(M)?w[S]=M.slice():w[S]=M.clone(),!0;{const A=w[S];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return w[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function m(M){const w=M.uniforms;let S=0;const A=16;for(let d=0,x=w.length;d<x;d++){const R=Array.isArray(w[d])?w[d]:[w[d]];for(let T=0,C=R.length;T<C;T++){const D=R[T],N=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(w[d])||Array.isArray(D.value);let z=S;for(let B=0,W=N.length;B<W;B++){const G=N[B],Z=_(G,U),se=S%A,he=se%Z.boundary,Oe=se+he;S+=he,Oe!==0&&A-Oe<Z.storage&&(S+=A-Oe),B===0&&(z=S),S+=Z.storage}const H=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new H((S-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}const y=S%A;return y>0&&(S+=A-y),M.__size=S,M.__cache={},this}function _(M,w){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):We("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function v(M){const w=M.target;w.removeEventListener("dispose",v),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(const M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}const j_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let On=null;function ex(){return On===null&&(On=new rc(j_,16,16,Di,un),On.name="DFG_LUT",On.minFilter=jt,On.magFilter=jt,On.wrapS=Qn,On.wrapT=Qn,On.generateMipmaps=!1,On.needsUpdate=!0),On}class tx{constructor(e={}){const{canvas:t=fp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:f=mn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=f,v=new Set([ec,jl,Ql]),g=new Set([mn,Cn,Js,hs,Kl,Zl]),M=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,y=null;const d=[],x=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,D=null,N=null,U=null,z=null;this._outputColorSpace=Qt;let H=0,B=0,W=null,G=-1,Z=null;const se=new ut,he=new ut;let Oe=null;const Y=new Ve(0);let re=0,me=t.width,Ae=t.height,F=1,V=null,ae=null;const J=new ut(0,0,me,Ae),ne=new ut(0,0,me,Ae);let ge=!1;const de=new ca,Pe=new oc;let Re=!1,Je=!1;const Ze=new it,ot=new O,lt=new ut,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function _t(){return W===null?F:1}let L=i;function Q(E,k){return t.getContext(E,k)}let Le,Xe,oe,ht,ke,Fe,P,b,q,le,ie,pe,_e,ee,te,ve,Ce,I,j,ce,fe,ye,Se;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$l}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",we,!1),L===null){const k="webgl2";if(L=Q(k,E),L===null)throw Q(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(E){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",we,!1),rt("WebGLRenderer: "+E.message),E}function Ge(){Le=new sv(L),Le.init(),fe=new q_(L,Le),Xe=new $g(L,Le,e,fe),oe=new V_(L,Le),Xe.reversedDepthBuffer&&p&&oe.buffers.depth.setReversed(!0),N=L.createFramebuffer(),U=L.createFramebuffer(),z=L.createFramebuffer(),ht=new ov(L),ke=new C_,Fe=new W_(L,Le,oe,ke,Xe,fe,ht),P=new iv(T),b=new rm(L),ye=new qg(L,b),q=new rv(L,b,ht,ye),le=new cv(L,q,b,ye,ht),I=new lv(L,Xe,Fe),te=new Yg(ke),ie=new R_(T,P,Le,Xe,ye,te),pe=new J_(T,ke),_e=new L_,ee=new O_(Le),Ce=new Wg(T,P,oe,le,m,l),ve=new H_(T,le,Xe),Se=new Q_(L,ht,Xe,oe),j=new Xg(L,Le,ht),ce=new av(L,Le,ht),ht.programs=ie.programs,T.capabilities=Xe,T.extensions=Le,T.properties=ke,T.renderLists=_e,T.shadowMap=ve,T.state=oe,T.info=ht}_!==mn&&(R=new hv(_,t.width,t.height,o,s,r));const ue=new K_(T,L);this.xr=ue,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=Le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E===void 0||E===F||(F=E,this.setSize(me,Ae,!1))},this.getSize=function(E){return E.set(me,Ae)},this.setSize=function(E,k,K=!0){if(ue.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}me=E,Ae=k,t.width=Math.floor(E*F),t.height=Math.floor(k*F),K===!0&&(t.style.width=E+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(me*F,Ae*F).floor()},this.setDrawingBufferSize=function(E,k,K){me=E,Ae=k,F=K,t.width=Math.floor(E*K),t.height=Math.floor(k*K),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(_===mn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(se)},this.getViewport=function(E){return E.copy(J)},this.setViewport=function(E,k,K,X){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,k,K,X),oe.viewport(se.copy(J).multiplyScalar(_t()).round())},this.getScissor=function(E){return E.copy(ne)},this.setScissor=function(E,k,K,X){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,k,K,X),oe.scissor(he.copy(ne).multiplyScalar(_t()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(E){oe.setScissorTest(ge=E)},this.setOpaqueSort=function(E){V=E},this.setTransparentSort=function(E){ae=E},this.getClearColor=function(E){return E.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,K=!0){let X=0;if(E){let $=!1;if(W!==null){const xe=W.texture.format;$=v.has(xe)}if($){const xe=W.texture.type,De=g.has(xe),Me=Ce.getClearColor(),Te=Ce.getClearAlpha(),ze=Me.r,He=Me.g,et=Me.b;De?(M[0]=ze,M[1]=He,M[2]=et,M[3]=Te,L.clearBufferuiv(L.COLOR,0,M)):(w[0]=ze,w[1]=He,w[2]=et,w[3]=Te,L.clearBufferiv(L.COLOR,0,w))}else X|=L.COLOR_BUFFER_BIT}k&&(X|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",we,!1),R!==null&&R.dispose(),Ce.dispose(),_e.dispose(),ee.dispose(),Fe.dispose(),ke.dispose(),P.dispose(),le.dispose(),q.dispose(),ye.dispose(),Se.dispose(),ie.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Pc),ue.removeEventListener("sessionend",Lc),Mi.stop()};function $e(E){E.preventDefault(),Yc("WebGLRenderer: Context Lost."),C=!0}function Ue(){Yc("WebGLRenderer: Context Restored."),C=!1;const E=ht.autoReset,k=ve.enabled,K=ve.autoUpdate,X=ve.needsUpdate,$=ve.type;Ge(),ht.autoReset=E,ve.enabled=k,ve.autoUpdate=K,ve.needsUpdate=X,ve.type=$}function we(E){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ye(E){const k=E.target;k.removeEventListener("dispose",Ye),At(k)}function At(E){Mn(E),ke.remove(E)}function Mn(E){const k=ke.get(E).programs;k!==void 0&&(k.forEach(function(K){ie.releaseProgram(K)}),(E.isShaderMaterial||E.isNodeMaterial)&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,K,X,$,xe){k===null&&(k=ft);const De=$.isMesh&&$.matrixWorld.determinantAffine()<0,Me=Ld(E,k,K,X,$);oe.setMaterial(X,De);let Te=K.index,ze=1;if(X.wireframe===!0){if(Te=q.getWireframeAttribute(K),Te===void 0)return;ze=2}const He=K.drawRange,et=K.attributes.position;let Ie=He.start*ze,Qe=(He.start+He.count)*ze;xe!==null&&(Ie=Math.max(Ie,xe.start*ze),Qe=Math.min(Qe,(xe.start+xe.count)*ze)),Te!==null?(Ie=Math.max(Ie,0),Qe=Math.min(Qe,Te.count)):et!=null&&(Ie=Math.max(Ie,0),Qe=Math.min(Qe,et.count));const wt=Qe-Ie;if(wt<0||wt===1/0)return;ye.setup($,X,Me,K,Te);let vt,mt=j;if(Te!==null&&(vt=b.get(Te),mt=ce,mt.setIndex(vt)),$.isMesh)X.wireframe===!0?(oe.setLineWidth(X.wireframeLinewidth*_t()),mt.setMode(L.LINES)):mt.setMode(L.TRIANGLES);else if($.isLine){let zt=X.linewidth;zt===void 0&&(zt=1),oe.setLineWidth(zt*_t()),$.isLineSegments?mt.setMode(L.LINES):$.isLineLoop?mt.setMode(L.LINE_LOOP):mt.setMode(L.LINE_STRIP)}else $.isPoints?mt.setMode(L.POINTS):$.isSprite&&mt.setMode(L.TRIANGLES);if($.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))mt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const zt=$._multiDrawStarts,Ne=$._multiDrawCounts,Xt=$._multiDrawCount,ct=Te?b.get(Te).bytesPerElement:1,yi=ke.get(X).currentProgram.getUniforms();for(let Bt=0;Bt<Xt;Bt++)yi.setValue(L,"_gl_DrawID",Bt),mt.render(zt[Bt]/ct,Ne[Bt])}else if($.isInstancedMesh)mt.renderInstances(Ie,wt,$.count);else if(K.isInstancedBufferGeometry){const zt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ne=Math.min(K.instanceCount,zt);mt.renderInstances(Ie,wt,Ne)}else mt.render(Ie,wt)};function Cc(E,k,K,X){D!==null&&E.isNodeMaterial&&D.setObject(X,E),Re===!0&&te.setState(E,K,!1),E.transparent===!0&&E.side===Zt&&E.forceSinglePass===!1?(E.side=qt,E.needsUpdate=!0,Ss(E,k,X),E.side=pi,E.needsUpdate=!0,Ss(E,k,X),E.side=Zt):Ss(E,k,X)}this.compile=function(E,k,K=null){K===null&&(K=E),D!==null&&D.renderStart(E,k,K),y=ee.get(K),y.init(k),x.push(y),K.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),E!==K&&E.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),Je=this.localClippingEnabled,Re=te.init(this.clippingPlanes,Je),Re===!0&&te.setGlobalState(this.clippingPlanes,k),D!==null&&ve.render(y.state.shadowsArray,K,k);const X=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const xe=$.material;if(xe)if(Array.isArray(xe))for(let De=0;De<xe.length;De++){const Me=xe[De];Cc(Me,K,k,$),X.add(Me)}else Cc(xe,K,k,$),X.add(xe)}),y=x.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(E,k,K=null){const X=this.compile(E,k,K);return new Promise($=>{function xe(){if(X.forEach(function(De){const Te=ke.get(De).currentProgram;(Te===void 0||Te.isReady())&&X.delete(De)}),X.size===0){$(E);return}setTimeout(xe,10)}Le.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Pa=null;function Cd(E){Pa&&Pa(E)}function Pc(){Mi.stop()}function Lc(){Mi.start()}const Mi=new wf;Mi.setAnimationLoop(Cd),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(E){Pa=E,ue.setAnimationLoop(E),E===null?Mi.stop():Mi.start()},ue.addEventListener("sessionstart",Pc),ue.addEventListener("sessionend",Lc),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(E,k);const K=ue.enabled===!0&&ue.isPresenting===!0,X=R!==null&&(W===null||K)&&R.begin(T,W);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(k),k=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,k,W),y=ee.get(E,x.length),y.init(k),y.state.textureUnits=Fe.getTextureUnits(),x.push(y),Ze.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Pe.setFromArrayCamera(k):de.setFromProjectionMatrix(Ze,Rn,k.reversedDepth),Je=this.localClippingEnabled,Re=te.init(this.clippingPlanes,Je),A=_e.get(E,d.length),A.init(),d.push(A),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const De=T.xr.getDepthSensingMesh();De!==null&&La(De,k,-1/0,T.sortObjects)}La(E,k,0,T.sortObjects),A.finish(),D!==null&&D.updateLights(y.state.lightsArray),T.sortObjects===!0&&A.sort(V,ae),gt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,gt&&Ce.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),Re===!0&&te.beginShadows();const $=y.state.shadowsArray;if(ve.render($,E,k),Re===!0&&te.endShadows(),(X&&R.hasRenderPass())===!1){const De=A.opaque,Me=A.transmissive;if(y.setupLights(),k.isArrayCamera){const Te=k.cameras;if(Me.length>0)for(let ze=0,He=Te.length;ze<He;ze++){const et=Te[ze];Nc(De,Me,E,et)}gt&&Ce.render(E);for(let ze=0,He=Te.length;ze<He;ze++){const et=Te[ze];Dc(A,E,et,et.viewport)}}else Me.length>0&&Nc(De,Me,E,k),gt&&Ce.render(E),Dc(A,E,k)}W!==null&&B===0&&(Fe.updateMultisampleRenderTarget(W),Fe.updateRenderTargetMipmap(W)),X&&R.end(T),E.isScene===!0&&E.onAfterRender(T,E,k),ye.resetDefaultState(),G=-1,Z=null,x.pop(),x.length>0?(y=x[x.length-1],Fe.setTextureUnits(y.state.textureUnits),Re===!0&&te.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,D!==null&&D.renderEnd()};function La(E,k,K,X){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){const De=k.isArrayCamera?Pe:de;if(!E.frustumCulled||E.intersectsFrustum(De)){X&&lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ze);const Me=le.update(E),Te=E.material;Te.visible&&A.push(E,Me,Te,K,lt.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){const De=k.isArrayCamera?Pe:de;if(!E.frustumCulled||E.intersectsFrustum(De)){const Me=le.update(E),Te=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),lt.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),lt.copy(Me.boundingSphere.center)),lt.applyMatrix4(E.matrixWorld).applyMatrix4(Ze)),Array.isArray(Te)){const ze=Me.groups;for(let He=0,et=ze.length;He<et;He++){const Ie=ze[He],Qe=Te[Ie.materialIndex];Qe&&Qe.visible&&A.push(E,Me,Qe,K,lt.z,Ie,k)}}else Te.visible&&A.push(E,Me,Te,K,lt.z,null,k)}}}const xe=E.children;for(let De=0,Me=xe.length;De<Me;De++)La(xe[De],k,K,X)}function Dc(E,k,K,X){const{opaque:$,transmissive:xe,transparent:De}=E;y.setupLightsView(K),Re===!0&&te.setGlobalState(T.clippingPlanes,K),X&&oe.viewport(se.copy(X)),$.length>0&&hr($,k,K),xe.length>0&&hr(xe,k,K),De.length>0&&hr(De,k,K),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Nc(E,k,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[X.id]===void 0){const Ie=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[X.id]=new Wt(1,1,{generateMipmaps:!0,type:Ie?un:mn,minFilter:us,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const xe=y.state.transmissionRenderTarget[X.id],De=X.viewport||se;xe.setSize(De.z*T.transmissionResolutionScale,De.w*T.transmissionResolutionScale);const Me=T.getRenderTarget(),Te=T.getActiveCubeFace(),ze=T.getActiveMipmapLevel();T.setRenderTarget(xe),T.getClearColor(Y),re=T.getClearAlpha(),re<1&&T.setClearColor(16777215,.5),T.clear(),gt&&Ce.render(K);const He=T.toneMapping;T.toneMapping=ei;const et=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),y.setupLightsView(X),Re===!0&&te.setGlobalState(T.clippingPlanes,X),hr(E,K,X),Fe.updateMultisampleRenderTarget(xe),Fe.updateRenderTargetMipmap(xe),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Qe=0,wt=k.length;Qe<wt;Qe++){const vt=k[Qe],{object:mt,geometry:zt,material:Ne,group:Xt}=vt;if(Ne.side===Zt&&mt.layers.test(X.layers)){const ct=Ne.side;Ne.side=qt,Ne.needsUpdate=!0,Ic(mt,K,X,zt,Ne,Xt),Ne.side=ct,Ne.needsUpdate=!0,Ie=!0}}Ie===!0&&(Fe.updateMultisampleRenderTarget(xe),Fe.updateRenderTargetMipmap(xe))}T.setRenderTarget(Me,Te,ze),T.setClearColor(Y,re),et!==void 0&&(X.viewport=et),T.toneMapping=He}function hr(E,k,K){const X=k.isScene===!0?k.overrideMaterial:null;for(let $=0,xe=E.length;$<xe;$++){const De=E[$],{object:Me,geometry:Te,group:ze}=De;let He=De.material;He.allowOverride===!0&&X!==null&&(He=X),Me.layers.test(K.layers)&&Ic(Me,k,K,Te,He,ze)}}function Ic(E,k,K,X,$,xe){D!==null&&$.isNodeMaterial&&D.setObject(E,$),E.onBeforeRender(T,k,K,X,$,xe),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(T,k,K,X,E,xe),$.transparent===!0&&$.side===Zt&&$.forceSinglePass===!1?($.side=qt,$.needsUpdate=!0,T.renderBufferDirect(K,k,X,$,E,xe),$.side=pi,$.needsUpdate=!0,T.renderBufferDirect(K,k,X,$,E,xe),$.side=Zt):T.renderBufferDirect(K,k,X,$,E,xe),E.onAfterRender(T,k,K,X,$,xe)}function Uc(E){let k=0;for(const K of E)K.texture!==null&&k++;return k}function Ss(E,k,K){k.isScene!==!0&&(k=ft);const X=ke.get(E),$=y.state.lights,xe=y.state.shadowsArray,De=$.state.version,Me=ie.getParameters(E,$.state,xe,k,K,y.state.lightProbeGridArray),Te=ie.getProgramCacheKey(Me);let ze=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;const He=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=P.get(E.envMap||X.environment,He),X.envMapRotation=X.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",Ye),ze=new Map,X.programs=ze,X.programVariants=new Map);let et=ze.get(Te);if(et!==void 0){if(X.currentProgram===et&&X.lightsStateVersion===De)return Oc(E,Me),et}else Me.uniforms=ie.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,K,Me),E.onBeforeCompile(Me,T),et=ie.acquireProgram(Me,Te),ze.set(Te,et),X.uniforms=Me.uniforms;const Ie=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ie.clippingPlanes=te.uniform),Oc(E,Me),X.needsLights=Nd(E),X.lightsStateVersion=De,X.needsLights&&(Ie.ambientLightColor.value=$.state.ambient,Ie.sunLights.value=$.state.sun,Ie.sunLightShadows.value=$.state.sunShadow,Ie.directionalLights.value=$.state.directional,Ie.directionalLightShadows.value=$.state.directionalShadow,Ie.spotLights.value=$.state.spot,Ie.spotLightShadows.value=$.state.spotShadow,Ie.rectAreaLights.value=$.state.rectArea,Ie.ltc_1.value=$.state.rectAreaLTC1,Ie.ltc_2.value=$.state.rectAreaLTC2,Ie.pointLights.value=$.state.point,Ie.pointLightShadows.value=$.state.pointShadow,Ie.hemisphereLights.value=$.state.hemi,Ie.sunShadowMatrix.value=$.state.sunShadowMatrix,Ie.sunShadowCascade.value=$.state.sunShadowCascade,Ie.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ie.spotLightMatrix.value=$.state.spotLightMatrix,Ie.spotLightMap.value=$.state.spotLightMap,Ie.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=Uc(y.state.lightProbeGridArray),X.currentProgram=et,X.uniformsList=null,et}function Pd(E,k,K,X,$){const xe=ke.get(E),De=xe.currentProgram.id+","+X+","+$;let Me=xe.programVariants.get(De);return Me===void 0?(Me=Ss(E,k,K),xe.programVariants.set(De,Me)):(xe.currentProgram=Me,xe.uniformsList=null,xe.outputColorSpace=X,xe.toneMapping=$),Me}function Fc(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=Qr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Oc(E,k){const K=ke.get(E);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function Ld(E,k,K,X,$){k.isScene!==!0&&(k=ft),Fe.resetTextureUnits();const xe=k.fog,De=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,Me=W===null?T.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:nt.workingColorSpace,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,ze=P.get(X.envMap||De,Te),He=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,et=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ie=!!K.morphAttributes.position,Qe=!!K.morphAttributes.normal,wt=!!K.morphAttributes.color;let vt=ei;X.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(vt=T.toneMapping);const mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,zt=mt!==void 0?mt.length:0,Ne=ke.get(X),Xt=y.state.lights;if(Re===!0&&(Je===!0||E!==Z)){const xt=E===Z&&X.id===G;te.setState(X,E,xt)}let ct=!1,yi=!1;X.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Xt.state.version||$.isBatchedMesh&&Ne.batching===!1||!$.isBatchedMesh&&Ne.batching===!0||$.isBatchedMesh&&Ne.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ne.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ne.instancing===!1||!$.isInstancedMesh&&Ne.instancing===!0||$.isSkinnedMesh&&Ne.skinning===!1||!$.isSkinnedMesh&&Ne.skinning===!0||$.isInstancedMesh&&Ne.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ne.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ne.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ne.instancingMorph===!1&&$.morphTexture!==null||Ne.envMap!==ze||X.fog===!0&&Ne.fog!==xe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==te.numPlanes||Ne.numIntersection!==te.numIntersection)||Ne.vertexAlphas!==He||Ne.vertexTangents!==et||Ne.morphTargets!==Ie||Ne.morphNormals!==Qe||Ne.morphColors!==wt||Ne.morphTargetsCount!==zt||Ne.numLightProbeGrids!==Uc(y.state.lightProbeGridArray)?ct=!0:(Ne.outputColorSpace!==Me||Ne.toneMapping!==vt)&&(yi=!0):(ct=!0,Ne.__version=X.version);let Bt=Ne.currentProgram;(ct===!0||yi===!0)&&(Bt=yi===!0?Pd(X,k,$,Me,vt):Ss(X,k,$),D&&X.isNodeMaterial&&D.onUpdateProgram(X,Bt,Ne));let fr=!1,ai=!1,Si=!1;const st=Bt.getUniforms(),It=Ne.uniforms;if(oe.useProgram(Bt.program)&&(fr=!0,ai=!0,Si=!0),X.id!==G&&(G=X.id,ai=!0),fr||Z!==E){oe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),st.setValue(L,"projectionMatrix",E.projectionMatrix),st.setValue(L,"viewMatrix",E.matrixWorldInverse);const Pt=st.map.cameraPosition;Pt!==void 0&&Pt.setValue(L,ot.setFromMatrixPosition(E.matrixWorld)),Xe.logarithmicDepthBuffer&&st.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&st.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,ai=!0,Si=!0)}if(Ne.needsLights&&(Xt.state.sunShadowMap.length>0&&st.setValue(L,"sunShadowMap",Xt.state.sunShadowMap,Fe),Xt.state.directionalShadowMap.length>0&&st.setValue(L,"directionalShadowMap",Xt.state.directionalShadowMap,Fe),Xt.state.spotShadowMap.length>0&&st.setValue(L,"spotShadowMap",Xt.state.spotShadowMap,Fe),Xt.state.pointShadowMap.length>0&&st.setValue(L,"pointShadowMap",Xt.state.pointShadowMap,Fe)),$.isSkinnedMesh){st.setOptional(L,$,"bindMatrix"),st.setOptional(L,$,"bindMatrixInverse");const xt=$.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),st.setValue(L,"boneTexture",xt.boneTexture,Fe))}$.isBatchedMesh&&(st.setOptional(L,$,"batchingTexture"),st.setValue(L,"batchingTexture",$._matricesTexture,Fe),st.setOptional(L,$,"batchingIdTexture"),st.setValue(L,"batchingIdTexture",$._indirectTexture,Fe),st.setOptional(L,$,"batchingColorTexture"),$._colorsTexture!==null&&st.setValue(L,"batchingColorTexture",$._colorsTexture,Fe));const yn=K.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&I.update($,K,Bt),(ai||Ne.receiveShadow!==$.receiveShadow)&&(Ne.receiveShadow=$.receiveShadow,st.setValue(L,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(It.envMapIntensity.value=k.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=ex()),ai){if(st.setValue(L,"toneMappingExposure",T.toneMappingExposure),Ne.needsLights&&Dd(It,Si),xe&&X.fog===!0&&pe.refreshFogUniforms(It,xe),pe.refreshMaterialUniforms(It,X,F,Ae,y.state.transmissionRenderTarget[E.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const xt=S;let Pt=0;for(const In of y.state.lightProbeGridArray)In.texture!==null&&(xt.textures[Pt]=In.texture,xt.min[Pt]=In.boundingBox.min,xt.max[Pt]=In.boundingBox.max,xt.resolution[Pt]=In.resolution,xt.intensity[Pt]=In.intensity,Pt++);for(const In in xt)xt[In].length=Pt;It.probesSH.value=xt.textures,It.probesMin.value=xt.min,It.probesMax.value=xt.max,It.probesResolution.value=xt.resolution,It.probesIntensity.value=xt.intensity}Qr.upload(L,Fc(Ne),It,Fe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Qr.upload(L,Fc(Ne),It,Fe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&st.setValue(L,"center",$.center),st.setValue(L,"modelViewMatrix",$.modelViewMatrix),st.setValue(L,"normalMatrix",$.normalMatrix),st.setValue(L,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){const xt=X.uniformsGroups;for(let Pt=0,In=xt.length;Pt<In;Pt++){const zc=xt[Pt];Se.update(zc,Bt),Se.bind(zc,Bt)}}return Bt}function Dd(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Nd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(E,k,K){const X=ke.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ke.get(E.texture).__webglTexture=k,ke.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const K=ke.get(E);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,K=0){W=E,H=k,B=K;let X=null,$=!1,xe=!1;if(E){const Me=ke.get(E);if(Me.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(L.FRAMEBUFFER,Me.__webglFramebuffer),se.copy(E.viewport),he.copy(E.scissor),Oe=E.scissorTest,oe.viewport(se),oe.scissor(he),oe.setScissorTest(Oe),G=-1;return}else if(Me.__webglFramebuffer===void 0)Fe.setupRenderTarget(E);else if(Me.__hasExternalTextures)Fe.rebindTextures(E,ke.get(E.texture).__webglTexture,ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const He=E.depthTexture;if(Me.__boundDepthTexture!==He){if(He!==null&&ke.has(He)&&(E.width!==He.image.width||E.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(E)}}const Te=E.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(xe=!0);const ze=ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[k])?X=ze[k][K]:X=ze[k],$=!0):E.samples>0&&Fe.useMultisampledRTT(E)===!1?X=ke.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?X=ze[K]:X=ze,se.copy(E.viewport),he.copy(E.scissor),Oe=E.scissorTest}else se.copy(J).multiplyScalar(F).round(),he.copy(ne).multiplyScalar(F).round(),Oe=ge;if(K!==0&&(X=N),oe.bindFramebuffer(L.FRAMEBUFFER,X)&&oe.drawBuffers(E,X),oe.viewport(se),oe.scissor(he),oe.setScissorTest(Oe),$){const Me=ke.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Me.__webglTexture,K)}else if(xe){const Me=k;for(let Te=0;Te<E.textures.length;Te++){const ze=ke.get(E.textures[Te]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Te,ze.__webglTexture,K,Me)}}else if(E!==null&&K!==0){const Me=ke.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Me.__webglTexture,K)}G=-1};function kc(E){const k=ke.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Xe.textureFormatReadable(E.format),k.__typeReadable=Xe.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,K,X,$,xe,De,Me=0){if(!(E&&E.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(Te=Te[De]),Array.isArray(Te)&&(Te=Te[0]),Te){const ze=oe.getBoundFramebuffer(L.READ_FRAMEBUFFER);oe.bindFramebuffer(L.READ_FRAMEBUFFER,Te);try{const He=E.textures[Me],et=He.format,Ie=He.type;E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Me);const Qe=kc(He);if(Qe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-X&&K>=0&&K<=E.height-$&&L.readPixels(k,K,X,$,fe.convert(et),fe.convert(Ie),xe)}finally{oe.bindFramebuffer(L.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,k,K,X,$,xe,De,Me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(Te=Te[De]),Array.isArray(Te)&&(Te=Te[0]),Te)if(k>=0&&k<=E.width-X&&K>=0&&K<=E.height-$){const ze=oe.getBoundFramebuffer(L.READ_FRAMEBUFFER);oe.bindFramebuffer(L.READ_FRAMEBUFFER,Te);const He=E.textures[Me],et=He.format,Ie=He.type;E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Me);const Qe=kc(He);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const wt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,wt),L.bufferData(L.PIXEL_PACK_BUFFER,xe.byteLength,L.STREAM_READ),L.readPixels(k,K,X,$,fe.convert(et),fe.convert(Ie),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(L.READ_FRAMEBUFFER,ze);const vt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await dp(L,vt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,wt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,xe),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(wt),L.deleteSync(vt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,K=0){const X=Math.pow(2,-K),$=Math.floor(E.image.width*X),xe=Math.floor(E.image.height*X),De=k!==null?k.x:0,Me=k!==null?k.y:0;Fe.setTexture2D(E,0),oe.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,De,Me,$,xe),oe.unbindTexture()},this.copyTextureToTexture=function(E,k,K=null,X=null,$=0,xe=0){let De,Me,Te,ze,He,et,Ie,Qe,wt;const vt=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(K!==null)De=K.max.x-K.min.x,Me=K.max.y-K.min.y,Te=K.isBox3?K.max.z-K.min.z:1,ze=K.min.x,He=K.min.y,et=K.isBox3?K.min.z:0;else{const st=Math.pow(2,-$);De=Math.floor(E.width*st),Me=Math.floor(E.height*st),E.isDataArrayTexture?Te=vt.depth:E.isData3DTexture?Te=Math.floor(vt.depth*st):Te=1,ze=0,He=0,et=0}X!==null?(Ie=X.x,Qe=X.y,wt=X.z):(Ie=0,Qe=0,wt=0);const mt=fe.convert(k.format),zt=fe.convert(k.type);let Ne;k.isData3DTexture?(Fe.setTexture3D(k,0),Ne=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Fe.setTexture2DArray(k,0),Ne=L.TEXTURE_2D_ARRAY):(Fe.setTexture2D(k,0),Ne=L.TEXTURE_2D),oe.activeTexture(L.TEXTURE0),oe.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),oe.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),oe.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);const Xt=oe.getParameter(L.UNPACK_ROW_LENGTH),ct=oe.getParameter(L.UNPACK_IMAGE_HEIGHT),yi=oe.getParameter(L.UNPACK_SKIP_PIXELS),Bt=oe.getParameter(L.UNPACK_SKIP_ROWS),fr=oe.getParameter(L.UNPACK_SKIP_IMAGES);oe.pixelStorei(L.UNPACK_ROW_LENGTH,vt.width),oe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vt.height),oe.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),oe.pixelStorei(L.UNPACK_SKIP_ROWS,He),oe.pixelStorei(L.UNPACK_SKIP_IMAGES,et);const ai=E.isDataArrayTexture||E.isData3DTexture,Si=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const st=ke.get(E),It=ke.get(k),yn=ke.get(st.__renderTarget),xt=ke.get(It.__renderTarget);oe.bindFramebuffer(L.READ_FRAMEBUFFER,yn.__webglFramebuffer),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Pt=0;Pt<Te;Pt++)ai&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ke.get(E).__webglTexture,$,et+Pt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ke.get(k).__webglTexture,xe,wt+Pt)),L.blitFramebuffer(ze,He,ze+De,He+Me,Ie,Qe,Ie+De,Qe+Me,L.DEPTH_BUFFER_BIT,L.NEAREST);oe.bindFramebuffer(L.READ_FRAMEBUFFER,null),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||ke.has(E)){const st=ke.get(E),It=ke.get(k);oe.bindFramebuffer(L.READ_FRAMEBUFFER,U),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,z);for(let yn=0;yn<Te;yn++)ai?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,st.__webglTexture,$,et+yn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,st.__webglTexture,$),Si?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.__webglTexture,xe,wt+yn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,It.__webglTexture,xe),$!==0?L.blitFramebuffer(ze,He,ze+De,He+Me,Ie,Qe,Ie+De,Qe+Me,L.COLOR_BUFFER_BIT,L.NEAREST):Si?L.copyTexSubImage3D(Ne,xe,Ie,Qe,wt+yn,ze,He,De,Me):L.copyTexSubImage2D(Ne,xe,Ie,Qe,ze,He,De,Me);oe.bindFramebuffer(L.READ_FRAMEBUFFER,null),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Si?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Ne,xe,Ie,Qe,wt,De,Me,Te,mt,zt,vt.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Ne,xe,Ie,Qe,wt,vt.width,vt.height,Te,mt,vt.data):L.texSubImage3D(Ne,xe,Ie,Qe,wt,De,Me,Te,mt,zt,vt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,xe,Ie,Qe,De,Me,mt,zt,vt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,xe,Ie,Qe,vt.width,vt.height,mt,vt.data):L.texSubImage2D(L.TEXTURE_2D,xe,Ie,Qe,De,Me,mt,zt,vt);oe.pixelStorei(L.UNPACK_ROW_LENGTH,Xt),oe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ct),oe.pixelStorei(L.UNPACK_SKIP_PIXELS,yi),oe.pixelStorei(L.UNPACK_SKIP_ROWS,Bt),oe.pixelStorei(L.UNPACK_SKIP_IMAGES,fr),xe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&L.generateMipmap(Ne),oe.unbindTexture()},this.initRenderTarget=function(E){ke.get(E).__webglFramebuffer===void 0&&Fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Fe.setTextureCube(E,0):E.isData3DTexture?Fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Fe.setTexture2DArray(E,0):Fe.setTexture2D(E,0),oe.unbindTexture()},this.resetState=function(){H=0,B=0,W=null,oe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}function nx({update:n,notify:e,unwatched:t}){return{link:i,unlink:s,propagate:r,checkDirty:a,shallowPropagate:o};function i(c,u,h){const p=u.depsTail;if(p!==void 0&&p.dep===c)return;const f=p!==void 0?p.nextDep:u.deps;if(f!==void 0&&f.dep===c){f.version=h,u.depsTail=f;return}const m=c.subsTail;if(m!==void 0&&m.version===h&&m.sub===u)return;const _=u.depsTail=c.subsTail={version:h,dep:c,sub:u,prevDep:p,nextDep:f,prevSub:m,nextSub:void 0};f!==void 0&&(f.prevDep=_),p!==void 0?p.nextDep=_:u.deps=_,m!==void 0?m.nextSub=_:c.subs=_}function s(c,u=c.sub){const{dep:h,prevDep:p,nextDep:f,nextSub:m,prevSub:_}=c;return f!==void 0?f.prevDep=p:u.depsTail=p,p!==void 0?p.nextDep=f:u.deps=f,m!==void 0?m.prevSub=_:h.subsTail=_,_!==void 0?_.nextSub=m:(h.subs=m)===void 0&&t(h),f}function r(c,u){let h=c.nextSub,p;e:do{const f=c.sub;let m=f.flags;if(m&60?m&12?m&4?!(m&48)&&l(c,f)?(f.flags=m|40,m&=1):m=0:f.flags=m&-9|32:m=0:(f.flags=m|32,u&&(f.flags|=8)),m&2&&e(f),m&1){const _=f.subs;if(_!==void 0){const v=(c=_).nextSub;v!==void 0&&(p={value:h,prev:p},h=v);continue}}if((c=h)!==void 0){h=c.nextSub;continue}for(;p!==void 0;)if(c=p.value,p=p.prev,c!==void 0){h=c.nextSub;continue e}break}while(!0)}function a(c,u){let h,p=0,f=!1;e:do{const m=c.dep,_=m.flags;if(u.flags&16)f=!0;else if((_&17)===17){const v=m.subs;n(m)&&(v.nextSub!==void 0&&o(v),f=!0)}else if((_&33)===33){h={value:c,prev:h},c=m.deps,u=m,++p;continue}if(!f){const v=c.nextDep;if(v!==void 0){c=v;continue}}for(;p--;){if(c=h.value,h=h.prev,f){const g=u.subs;if(n(u)){g.nextSub!==void 0&&o(g),u=c.sub;continue}f=!1}else u.flags&=-33;u=c.sub;const v=c.nextDep;if(v!==void 0){c=v;continue e}}return f&&!!u.flags}while(!0)}function o(c){do{const u=c.sub,h=u.flags;(h&48)===32&&(u.flags=h|16,(h&6)===2&&e(u))}while((c=c.nextSub)!==void 0)}function l(c,u){let h=u.depsTail;for(;h!==void 0;){if(h===c)return!0;h=h.prevDep}return!1}}const fa=64;let Aa=0,js=0,gc=0,Ri=0,Xs=0,_n;const Zn=[],{link:vc,unlink:ar,propagate:ix,checkDirty:Uf,shallowPropagate:Ff}=nx({update(n){return"getter"in n?Bf(n):"currentValue"in n?Gf(n):(n.flags=1,!0)},notify(n){let e=Xs,t=e;do if(Zn[e++]=n,n.flags&=-3,n=n.subs?.sub,n===void 0||!(n.flags&2))break;while(!0);for(Xs=e;t<--e;){const i=Zn[t];Zn[t++]=Zn[e],Zn[e]=i}},unwatched(n){"getter"in n?n.depsTail!==void 0&&(n.flags=17,Xf(n)):"currentValue"in n||("fn"in n?Wf.call(n):qf.call(n))}});function Of(){return _n}function gn(n){const e=_n;return _n=n,e}function sx(){++gc}function rx(){--gc||Hf()}function kf(n){return lx.bind({currentValue:n,pendingValue:n,subs:void 0,subsTail:void 0,flags:1})}function zf(n){return ox.bind({value:void 0,subs:void 0,subsTail:void 0,deps:void 0,depsTail:void 0,flags:0,getter:n})}function ds(n){const e={fn:n,cleanup:void 0,subs:void 0,subsTail:void 0,deps:void 0,depsTail:void 0,flags:6},t=gn(e);t!==void 0&&(vc(e,t,0),t.flags|=fa);try{++js,e.cleanup=e.fn()}finally{--js,_n=t,e.flags&=-5}return Wf.bind(e)}function Bf(n){if(n.flags&fa){let t=n.depsTail;for(;t!==void 0;){const i=t.prevDep,s=t.dep;!("getter"in s)&&!("currentValue"in s)&&ar(t,n),t=i}}n.depsTail=void 0,n.flags=5;const e=gn(n);try{++Aa;const t=n.value;return t!==(n.value=n.getter(t))}finally{_n=e,n.flags&=-5,$f(n)}}function Gf(n){return n.flags=1,n.currentValue!==(n.currentValue=n.pendingValue)}function ax(n){const e=n.flags;if(e&16||e&32&&Uf(n.deps,n)){if(e&fa){let i=n.depsTail;for(;i!==void 0;){const s=i.prevDep,r=i.dep;!("getter"in r)&&!("currentValue"in r)&&ar(i,n),i=s}}if(n.cleanup&&(Vf(n),!n.flags))return;n.depsTail=void 0,n.flags=6;const t=gn(n);try{++Aa,++js,n.cleanup=n.fn()}finally{--js,_n=t,n.flags&=-5,$f(n)}}else n.deps!==void 0&&(n.flags=2|e&fa)}function Hf(){try{for(;Ri<Xs;){const n=Zn[Ri];Zn[Ri++]=void 0,ax(n)}}finally{for(;Ri<Xs;){const n=Zn[Ri];Zn[Ri++]=void 0,n.flags|=10}Ri=0,Xs=0}}function ox(){const n=this.flags;if(n&16||n&32&&(Uf(this.deps,this)||(this.flags=n&-33,!1))){if(Bf(this)){const t=this.subs;t!==void 0&&Ff(t)}}else if(!n){this.flags=5;const t=gn(this);try{this.value=this.getter()}finally{_n=t,this.flags&=-5}}const e=_n;return e!==void 0&&vc(this,e,Aa),this.value}function lx(...n){if(n.length){if(this.pendingValue!==(this.pendingValue=n[0])){this.flags=17;const e=this.subs;e!==void 0&&(ix(e,!!js),gc||Hf())}}else{if(this.flags&16&&Gf(this)){const t=this.subs;t!==void 0&&Ff(t)}const e=_n;return e!==void 0&&vc(this,e,Aa),this.currentValue}}function Vf(n){const e=n.cleanup;n.cleanup=void 0;const t=_n;_n=void 0;try{e()}finally{_n=t}}function Wf(){qf.call(this),this.cleanup&&Vf(this)}function qf(){this.flags=0,Xf(this);const n=this.subs;n!==void 0&&ar(n)}function Xf(n){let e=n.depsTail;for(;e!==void 0;){const t=e.prevDep;ar(e,n),e=t}}function $f(n){const e=n.depsTail;let t=e!==void 0?e.nextDep:n.deps;for(;t!==void 0;)t=ar(t,n)}var Yf=Symbol.for("immer-nothing"),$u=Symbol.for("immer-draftable"),kt=Symbol.for("immer-state");function ln(n,...e){throw new Error(`[Immer] minified error nr: ${n}. Full error at: https://bit.ly/3cXEKWf`)}var St=Object,gi=St.getPrototypeOf,da="constructor",Jn="prototype",jr="configurable",$s="enumerable",Bs="writable",ps="value",Vn=n=>!!n&&!!n[kt];function Pn(n){return!n||typeof n!="object"&&typeof n!="function"?!1:or(n)||Kf(n)||!!n[$u]||!!n[da]?.[$u]||lr(n)||cr(n)}var cx=St[Jn][da].toString(),Yu=new WeakMap;function Kf(n){if(!n||!xc(n))return!1;const e=gi(n);if(e===null||e===St[Jn])return!0;const t=St.hasOwnProperty.call(e,da)&&e[da];if(t===Object)return!0;if(!es(t))return!1;let i=Yu.get(t);return i===void 0&&(i=Function.toString.call(t),Yu.set(t,i)),i===cx}function _c(n,e,t=!0){const i=Ui(n);if(i===0){const s=t?Reflect.ownKeys(n):St.keys(n);for(let r=0;r<s.length;r++){const a=s[r];e(a,n[a],n)}}else if(i===1)for(let s=0;s<n.length;s++)e(s,n[s],n);else n.forEach((s,r)=>e(r,s,n))}function Ui(n){const e=n[kt];return e?e.type_:or(n)?1:lr(n)?2:cr(n)?3:0}var Ku=(n,e,t=Ui(n))=>t===2?n.has(e):St[Jn].hasOwnProperty.call(n,e),Ra=(n,e,t=Ui(n))=>t===2?n.get(e):n[e],pa=(n,e,t,i=Ui(n))=>{i===2?n.set(e,t):i===3?n.add(t):n[e]=t};function ux(n,e){return n===e?n!==0||1/n===1/e:n!==n&&e!==e}var or=Array.isArray,lr=n=>n instanceof Map,cr=n=>n instanceof Set,xc=n=>typeof n=="object",es=n=>typeof n=="function",uo=n=>typeof n=="boolean";function Mc(n){const e=+n;return e>>>0===e&&""+e==""+n}var pn=n=>n.copy_||n.base_,Ys=n=>n.modified_?n.copy_:n.base_,hx=Array[Jn][Symbol.iterator],Zf=n=>typeof n=="string"&&n.charCodeAt(0)-48<10&&Mc(n);function ea(n,e,t){if(lr(n))return new Map(n);if(cr(n))return new Set(n);if(or(n))return St.isFrozen(n)&&St.getPrototypeOf(n)===Array[Jn]&&n[Symbol.iterator]===hx&&(e!==!0||!n.includes(void 0))?[...n]:Array[Jn].slice.call(n);const i=Kf(n);if(e===!0||e==="class_only"&&!i){const s=gi(n),r=s===St[Jn]||s===null,a=Reflect.ownKeys(n),o=s===St[Jn]?{}:St.create(s);for(let l=0;l<a.length;l++){const c=a[l];if(c===kt)continue;const u=St.getOwnPropertyDescriptor(n,c);u.get||u.set?St.defineProperty(o,c,{[jr]:!0,[Bs]:!0,[$s]:u[$s],[ps]:n[c]}):r&&u[$s]&&(u[jr]||u[Bs]===!1)&&c!=="__proto__"?o[c]=u[ps]:(u[Bs]===!1&&(u[Bs]=!0,u[jr]=!0),St.defineProperty(o,c,u))}return o}else{const s=gi(n);if(s!==null&&i)return t&&!St[Jn].hasOwnProperty.call(n,"__proto__")?St.assign({},n):{...n};const r=St.create(s);return St.assign(r,n)}}function Ci(n,e=!1){if(!Zu(n)||!e)return n;const t=[n];function i(s){Zu(s)&&t.push(s)}for(;t.length;){const s=t.pop(),r=Ui(s);if(r<2){const a=r===0?St.keys(s):void 0,o=a?a.length:s.length;for(let l=0;l<o;l++)i(s[a?a[l]:l])}else s.forEach(i)}return n}function Zu(n){return ms(n)||Vn(n)||!Pn(n)?!1:(Ui(n)>1&&(St.defineProperties(n,{set:Zi,add:Zi,clear:Zi,delete:Zi}),lr(n)&&St.defineProperties(n,{getOrInsert:Zi,getOrInsertComputed:Zi})),St.freeze(n),!0)}function fx(){ln(2)}var Zi={[ps]:fx};function ms(n){return n===null||!xc(n)?!0:St.isFrozen(n)}var Tl="MapSet",ma="Patches",dx="ArrayMethods",Jf={};function er(n){const e=Jf[n];return e||ln(0,n),e}function Al(n){return Jf[n]}var tr,Qf=()=>tr,px=(n,e)=>({drafts_:[],parent_:n,immer_:e,unfinalizedDrafts_:0,handledSet_:void 0,processedForPatches_:void 0,mapSetPlugin_:Al(Tl),arrayMethodsPlugin_:Al(dx)});function Ju(n,e){e&&(n.patchPlugin_=er(ma),n.patches_=[],n.inversePatches_=[],n.patchListener_=e)}function Rl(n){Cl(n),n.drafts_.forEach(mx),n.drafts_=null}function Cl(n){n===tr&&(tr=n.parent_)}var Qu=n=>tr=px(tr,n);function mx(n){n.type_===0||n.type_===1?n.revoke_():n.revoked_=!0}function ju(n,e){e.unfinalizedDrafts_=e.drafts_.length;const t=e.drafts_[0].draft_;if(n!==void 0&&n!==t){t[kt].modified_&&(Rl(e),ln(4)),Pn(n)&&(n=eh(e,n));const{patchPlugin_:s}=e;s&&s.generateReplacementPatches_(t[kt].base_,n,e)}else n=eh(e,t);return jf(e)&&(gx(e),Ci(n,!0)),Rl(e),e.patches_&&e.patchListener_(e.patches_,e.inversePatches_),n!==Yf?n:void 0}function eh(n,e){if(ms(e))return e;const t=e[kt];return t?Ks(t,n)?t.modified_?(t.finalized_||(xx(n,t.callbacks_),id(t,n)),t.copy_):t.base_:e:Pl(e,n)}var jf=n=>!n.parent_&&n.immer_.autoFreeze_;function gx(n){const e=n.drafts_;for(let t=e.length-1;t>=0;t--){const i=e[t],{copy_:s}=i;if(!i.modified_||!s||ms(s))continue;if(!ms(i.base_)||i.type_===3){Ci(s,!0);continue}const{assigned_:r}=i;if(i.type_===1&&i.allIndicesReassigned_){if(vx(r)){Ci(s,!0);continue}}else r&&r.forEach((a,o)=>{a&&ed(i,s,o)&&Ci(Ra(s,o,i.type_),!0)});Ci(s)}}function vx(n){for(const[e,t]of n)if(t&&e!=="length")return!0;return!1}function ed(n,e,t){switch(n.type_){case 2:return!0;case 1:return Mc(t);default:return typeof t=="string"&&Object.prototype.propertyIsEnumerable.call(e,t)}}function td(n){n.finalized_=!0,n.scope_.unfinalizedDrafts_--}function ho(n,e){!n.finalized_&&!(n.modified_&&e.patches_)&&td(n)}var Ks=(n,e)=>n.scope_===e,_x=[];function nd(n,e,t,i){const s=pn(n),r=n.type_;if(i!==void 0&&Ra(s,i,r)===e){pa(s,i,t,r);return}if(r===1&&!n.draftLocations_&&n.scope_.drafts_.length<=16&&(n.draftLocations_={values_:s,remaining_:4}),!n.draftLocations_&&r===0&&!n.scope_.immer_.useStrictShallowCopy_&&!Object.getOwnPropertySymbols(s).length&&(n.draftLocations_={values_:Object.values(s),remaining_:16}),n.draftLocations_&&!(n.draftLocations_ instanceof Map)){const o=n.draftLocations_;if(o.absent_===e)return;if(o.remaining_>0){if(o.remaining_--,r===1){let l=0;for(;(l=Array.prototype.indexOf.call(s,e,l))!==-1;)s[l++]=t;return}if(!o.values_.includes(e)){o.absent_=e;return}}else if(r===0&&!o.values_.some(Vn)){n.draftLocations_=new Map;return}n.draftLocations_=void 0}if(!n.draftLocations_){const o=n.draftLocations_=new Map;_c(s,(l,c)=>{if(Vn(c)){const u=o.get(c)||[];u.push(l),o.set(c,u)}})}const a=n.draftLocations_.get(e)??_x;for(const o of a)pa(s,o,t,r)}function xx(n,e){const t=n.drafts_,i=n.mapSetPlugin_;for(let r=t.length-1;r>=0;r--){const a=t[r];i?.fixSetContents(a);const o=a.parent_;o?.copy_&&a.key_!==void 0&&nd(o,a.draft_,Ys(a),a.key_)}for(;e.length>0;)e.pop()(n);const{patchPlugin_:s}=n;for(let r=t.length-1;r>=0;r--){const a=t[r];a.parent_&&a.key_!==void 0?id(a,n):a.modified_&&s&&s.generatePatches_(a,[],n)}}function id(n,e){if(n.modified_&&!n.finalized_&&(n.type_===3||n.type_===1&&n.allIndicesReassigned_||(n.assigned_?.size??0)>0)){const{patchPlugin_:i}=e;if(i){const s=i.getPath(n);s&&i.generatePatches_(n,s,e)}td(n)}}function Mx(n,e,t){const{scope_:i}=n;if(Vn(t)){const s=t[kt];Ks(s,i)&&s.callbacks_.push(function(){is(n,e);const a=Ys(s);nd(n,t,a,e)})}else Pn(t)&&n.callbacks_.push(function(){const r=pn(n);if(n.type_===3)r.has(t)&&Pl(t,i);else{if(i.drafts_.length<2||!n.copy_)return;const{assigned_:a,allIndicesReassigned_:o}=n;(Ra(r,e,n.type_)===t?a.get(e)===!0:o&&r.includes(t))&&Pl(t,i,ed(n,n.copy_,e))}})}function Pl(n,e,t=!0){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return n;if(!Vn(n)&&Pn(n)){const i=e.immer_.shouldUseStrictIteration(),s=t&&!i&&jf(e);yx(n,e,s?void 0:e.handledSet_??(e.handledSet_=new Set),i,s)}return n}function yx(n,e,t,i,s){const r=[n];for(;r.length;){const a=r.pop();if(ms(a)||t?.has(a))continue;if(!i){if(or(a)){const c=a.length;let u=!1;for(let h=0;h<c;h++){const p=a[h];if(p===null||typeof p!="object")continue;u=!0;const f=p[kt];if(f){if(Ks(f,e)){const m=Ys(f);a[h]=m,ho(f,e),s&&!f.modified_&&r.push(m)}}else r.push(p)}t&&(u||c>8)&&t.add(a),s&&Object.freeze(a);continue}if(gi(a)===Object.prototype){let c=!1,u=0;for(const h in a){u++;const p=a[h];if(p===null||typeof p!="object")continue;c=!0;const f=p[kt];if(f){if(Ks(f,e)){const m=Ys(f);a[h]=m,ho(f,e),s&&!f.modified_&&r.push(m)}}else r.push(p)}t&&(c||u>8)&&t.add(a),s&&Object.freeze(a);continue}if(!Pn(a))continue}const o=Ui(a);t?.add(a);const l=o===3?new Set(a):a;o===3&&a.clear(),_c(l,(c,u)=>{if(u===null||typeof u!="object"&&typeof u!="function")o===3&&a.add(u);else if(Vn(u)){const h=u[kt];if(Ks(h,e)){const p=Ys(h);pa(a,c,p,o),ho(h,e),s&&!h.modified_&&r.push(p)}else o===3&&a.add(u)}else Pn(u)&&r.push(u),o===3&&a.add(u)},i),s&&Ci(a)}}function Sx(n,e){const t=or(n),i={type_:t?1:0,scope_:e?e.scope_:Qf(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:e,base_:n,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0,childKey_:void 0,childDraft_:void 0,baseIsDraft_:!!n[kt]};let s=i,r=nr;t&&(s=[i],r=ga);const{revoke:a,proxy:o}=Proxy.revocable(s,r);return i.draft_=o,i.revoke_=a,[o,i]}var th=Object.prototype.hasOwnProperty,nr={get(n,e){if(e===kt)return n;const t=pn(n);if(!th.call(t,e)){if(n.type_===1&&typeof e=="string"){const s=n.scope_.arrayMethodsPlugin_;if(s?.isArrayOperationMethod(e))return s.createMethodInterceptor(n,e)}return bx(n,t,e)}const i=t[e];if(n.finalized_||i===null||typeof i!="object"&&typeof i!="function")return i;if(i===(n.baseIsDraft_?fo(n.base_,e):n.base_[e])||wx(n,e,i)){if(!Pn(i)||n.type_===1&&n.operationMethod&&typeof e=="string"&&Mc(e))return i;const s=n.type_===1?+e:e;if(!n.copy_){if(n.childDraft_===void 0)return n.childKey_=s,n.childDraft_=va(n.scope_,i,n,s);if(n.childKey_===s)return n.childDraft_}is(n,e);const r=va(n.scope_,i,n,s);return n.copy_[s]=r}return i},has(n,e){return e in pn(n)},ownKeys(n){return Reflect.ownKeys(pn(n))},set(n,e,t){const i=pn(n),s=th.call(i,e)?void 0:sd(i,e);if(s?.set)return s.set.call(n.draft_,t),!0;if(!n.modified_){const r=Ll(n,e)??fo(pn(n),e),a=r?.[kt];if(a&&a.base_===t)return is(n,e),n.copy_[e]=t,n.assigned_.delete(e),!0;if(ux(t,r)&&(t!==void 0||Ku(n.base_,e,n.type_)))return!0;is(n,e),nh(n)}return n.copy_[e]===t&&(t!==void 0||Ku(n.copy_,e,n.type_))||Number.isNaN(t)&&Number.isNaN(n.copy_[e])||(n.copy_[e]=t,n.assigned_.set(e,!0),Mx(n,e,t)),!0},deleteProperty(n,e){return is(n,e),fo(n.base_,e)!==void 0||e in n.base_?(n.assigned_.set(e,!1),nh(n)):n.assigned_.delete(e),n.copy_&&delete n.copy_[e],!0},getOwnPropertyDescriptor(n,e){const t=pn(n),i=Reflect.getOwnPropertyDescriptor(t,e);return i&&{[Bs]:!0,[jr]:n.type_!==1||e!=="length",[$s]:i[$s],[ps]:Ll(n,e)??t[e]}},defineProperty(){ln(11)},getPrototypeOf(n){return gi(n.base_)},setPrototypeOf(){ln(12)}},ga={get(n,e,t){return nr.get(n[0],e,t)},has(n,e){return e in pn(n[0])},ownKeys(n){return Reflect.ownKeys(pn(n[0]))},getOwnPropertyDescriptor(n,e){return nr.getOwnPropertyDescriptor(n[0],e)},defineProperty(){ln(11)},getPrototypeOf(n){return gi(n[0].base_)},setPrototypeOf(){ln(12)}};ga.deleteProperty=function(n,e){return ga.set.call(this,n,e,void 0)};ga.set=function(n,e,t){const i=n[0];if(e!=="length"||!Al(ma))return nr.set.call(this,i,e,t,i);const s=pn(i).length,r=nr.set.call(this,i,e,t,i),a=Math.min(s,i.base_.length);for(let o=+t;o<a;o++)i.assigned_.set(""+o,!0);return r};function Ll(n,e){if(n.copy_||n.childDraft_===void 0)return;const t=n.type_===1?+e:e;return n.childKey_===t?n.childDraft_:void 0}function fo(n,e){const t=n[kt];return t?Ll(t,e)??pn(t)[e]:n[e]}function wx(n,e,t){if(n.type_!==1||!n.allIndicesReassigned_||!Pn(t)||t[kt])return!1;const i=n;return(i.baseRefs_??(i.baseRefs_=new Set(i.base_))).has(t)}function bx(n,e,t){const i=sd(e,t);return i?ps in i?i[ps]:i.get?.call(n.draft_):void 0}function sd(n,e){if(!(e in n))return;let t=gi(n);for(;t;){const i=Object.getOwnPropertyDescriptor(t,e);if(i)return i;t=gi(t)}}function nh(n){let e=n;for(;e&&!e.modified_;){e.modified_=!0;const t=e.parent_;t&&!t.copy_&&t.type_<2&&is(t,e.key_),e=t}}function is(n,e){if(!n.copy_){n.assigned_=new Map,n.copy_=ea(n.base_,n.scope_.immer_.useStrictShallowCopy_,n.type_===0&&Zf(e));const t=n.childDraft_;if(t!==void 0){const i=n;n.copy_[i.childKey_]=t,i.childKey_=i.childDraft_=void 0}}}var Ex=class{constructor(n){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(t,i,s)=>{if(es(t)&&!es(i)){const a=i;i=t;const o=this;return function(c=a,...u){return o.produce(c,h=>i.call(this,h,...u))}}es(i)||ln(6),s!==void 0&&!es(s)&&ln(7);let r;if(Pn(t)){const a=Qu(this),o=va(a,t,void 0);let l=!0;try{r=i(o),l=!1}finally{l?Rl(a):Cl(a)}return Ju(a,s),ju(r,a)}else if(!t||!xc(t)){if(r=i(t),r===void 0&&(r=t),r===Yf&&(r=void 0),this.autoFreeze_&&Ci(r,!0),s){const a=[],o=[];er(ma).generateReplacementPatches_(t,r,{patches_:a,inversePatches_:o}),s(a,o)}return r}else ln(1,t)},this.produceWithPatches=(t,i)=>{if(es(t)){const o=i,l=this;return function(u=o,...h){return l.produceWithPatches(u,p=>t.call(this,p,...h))}}let s,r;return[this.produce(t,i,(o,l)=>{s=o,r=l}),s,r]},uo(n?.autoFreeze)&&this.setAutoFreeze(n.autoFreeze);const e=n?.useStrictShallowCopy;(uo(e)||e==="class_only")&&this.setUseStrictShallowCopy(e),uo(n?.useStrictIteration)&&this.setUseStrictIteration(n.useStrictIteration)}createDraft(n){Pn(n)||ln(8),Vn(n)&&(n=Tx(n));const e=Qu(this),t=va(e,n,void 0);return t[kt].isManual_=!0,Cl(e),t}finishDraft(n,e){const t=n&&n[kt];(!t||!t.isManual_)&&ln(9);const{scope_:i}=t;return Ju(i,e),ju(void 0,i)}setAutoFreeze(n){this.autoFreeze_=n}setUseStrictShallowCopy(n){this.useStrictShallowCopy_=n}setUseStrictIteration(n){this.useStrictIteration_=n}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(n,e){let t;for(t=e.length-1;t>=0;t--){const s=e[t];if(s.path.length===0&&s.op==="replace"){n=s.value;break}}t>-1&&(e=e.slice(t+1));const i=er(ma).applyPatches_;return Vn(n)?i(n,e):this.produce(n,s=>i(s,e))}};function va(n,e,t,i){const[s,r]=lr(e)?er(Tl).proxyMap_(e,t):cr(e)?er(Tl).proxySet_(e,t):Sx(e,t);return(t?.scope_??Qf()).drafts_.push(r),r.callbacks_=t?.callbacks_??[],r.key_=i,s}function Tx(n){return Vn(n)||ln(10,n),Dl(n)}function Dl(n){if(!Pn(n)||ms(n))return n;const e=n[kt],t=e&&Vn(e.base_);let i,s=!0,r;if(e){if(!e.modified_)return t?Dl(e.base_):e.base_;s=e.scope_.immer_.shouldUseStrictIteration();const{copy_:u}=e;e.type_===0?(r=s?Reflect.ownKeys(u):Object.keys(u),i=ea(u,e.scope_.immer_.useStrictShallowCopy_,Zf(r[0]))):i=ea(e.type_===3?n:u,e.scope_.immer_.useStrictShallowCopy_)}else i=ea(n,!0);const a=i,o=cr(i);o&&(i=new Set);const l=e&&!o&&!t?e.base_:void 0,c=(u,h)=>{if(l!==void 0&&h===Ra(l,u,e.type_))return;const p=Dl(h);(o||p!==h)&&pa(i,u,p)};if(r)for(let u=0;u<r.length;u++)c(r[u],a[r[u]]);else _c(a,c,s);return i}var Ax=globalThis.Iterator;Ax?.from;var Rx=new Ex,Cx=Rx.produce;function rd(n,e){return e?(e(n()),((...t)=>{if(t.length===0)return n();e(t[0]),n(t[0])})):n}function yc(n,e,t){let i=!0;const s=Of();gn(void 0);try{return ds(()=>{const r=n(),a=i;if(i=!1,a&&!t?.immediate)return;const o=gn(void 0);try{e(r)}finally{gn(o)}})}finally{gn(s)}}var Nl=class{$;constructor(n,e){this.$=rd(kf(n),e?.validate)}subscribe=(n,e)=>yc(()=>this.$(),n,e);get value(){return this.$()}set value(n){this.$(n)}update(n){this.$(Cx(this.$(),n))}};function tn(n,e){return new Nl(n,e)}var ad=class{$;constructor(n){const e=zf(typeof n=="function"?n:()=>n.$());this.$=()=>e()}subscribe=(n,e)=>yc(()=>this.$(),n,e);get value(){return this.$()}};function Ln(n){return new ad(n)}function Ct(n){const e=gn(void 0);try{return n()}finally{gn(e)}}function Il(n){sx();try{return n()}finally{rx()}}function od(n,e){if(n==="log"&&!(e!==void 0&&e>0))throw new RangeError(`Param scale "log" needs a positive min; got ${e}.`)}const Ul=(n,e)=>Number.isFinite(n)&&Number.isFinite(e)&&n<e;function ld(n){if(!Ul(n.min,n.max))throw new RangeError(`Normalized position needs a finite min below max; got ${n.min} to ${n.max}.`);od(n.scale,n.min)}function Px(n,e){if(ld(n),!Number.isFinite(e))return NaN;const{min:t,max:i}=n,s=n.scale==="log"?Math.log(Math.min(i,Math.max(t,e))/t)/Math.log(i/t):(e-t)/(i-t);return Math.min(1,Math.max(0,s))}const ih=n=>{const[e="",t="0"]=String(n).split("e");return Math.max(0,(e.split(".")[1]?.length??0)-Number(t))};function Lx(n,e){if(ld(n),!Number.isFinite(e))return NaN;const{min:t,max:i,step:s}=n,r=Math.min(1,Math.max(0,e)),a=r===0?t:r===1?i:n.scale==="log"?t*Math.exp(r*Math.log(i/t)):t+r*(i-t);if(s===void 0||!(s>0))return a;let o=Math.round((a-t)/s);return t+o*s>i&&(o-=1),Number((t+o*s).toFixed(Math.min(20,Math.max(ih(s),ih(t)))))}const Dx={hz:"Hz",hertz:"Hz",s:"s",sec:"s",seconds:"s",ms:"ms",milliseconds:"ms",db:"dB",decibel:"dB",decibels:"dB","%":"%",percent:"%",normalized:"normalized",st:"st",semitones:"st"};function Ps(n){return n===0?"0":String(Math.abs(n)>=100?Math.round(n):Number(n.toPrecision(3)))}function Nx(n,e){if(Number.isNaN(n))return"NaN";const t=e===void 0||e===""?void 0:Dx[e.toLowerCase()]??e;return Number.isFinite(n)?t===void 0?Ps(n):t==="Hz"&&Math.abs(n)>=1e3?`${Ps(n/1e3)} kHz`:t==="s"&&Math.abs(n)<1?`${Ps(n*1e3)} ms`:t==="normalized"?`${Ps(n*100)} %`:`${Ps(n)} ${t}`:`${n<0?"-":""}∞${t===void 0||t==="normalized"?"":` ${t}`}`}const Ls=n=>typeof n=="string"?JSON.stringify(n):String(n),po=n=>n===null?"null":typeof n,cd=n=>n.map(e=>String(e)).join(", ");function Ix(n,e){return n?t=>{if(!n.includes(t))throw new RangeError(`${JSON.stringify(t)} is not one of the choices: ${cd(n)}.`);e?.(t)}:e}var Gs=class{$;label;min;max;step;choices;unit;scale;defaultValue;display;_stopEffect;_validate;subscribe=(n,e)=>yc(()=>this.$(),n,e);constructor(n){const e=n.bind?.get?.(),t=n.choices===void 0?void 0:Object.freeze([...n.choices]);if(t){if(t.length===0)throw new RangeError("Param choices must not be empty.");if(!t.includes(n.default))throw new RangeError(`Param default ${JSON.stringify(n.default)} is not one of its choices: ${cd(t)}.`)}od(n.scale,n.min);const i=Ix(t,n.validate);if(this._validate=i,this.$=rd(kf(e===void 0?n.default:e),i),this.defaultValue=n.default,this.unit=n.unit,this.scale=n.scale??"linear",this.choices=t,this.label=n.label,this.min=n.min,this.max=n.max,this.step=n.step,this.display=n.display,n.bind?.set){const s=n.bind.set,r=Of();gn(void 0);try{this._stopEffect=ds(()=>{s(this.value)})}finally{gn(r)}}}get value(){return this.$()}set value(n){this.$(n)}get kind(){return this.choices?"choice":typeof this.defaultValue=="boolean"?"toggle":typeof this.defaultValue=="number"?"number":"other"}get position(){const n=this.$(),{min:e,max:t}=this;return typeof n!="number"||e===void 0||t===void 0||!Ul(e,t)?NaN:Px({min:e,max:t,scale:this.scale},n)}set position(n){const{min:e,max:t}=this;if(typeof this.defaultValue!="number"||e===void 0||t===void 0||!Ul(e,t))throw new RangeError(`Param position needs a numeric param with a finite min below max; this one has min ${this.min}, max ${this.max}.`);if(typeof n!="number"||!Number.isFinite(n))throw new RangeError(`Param position must be a finite number between 0 and 1; got ${Ls(n)}.`);this.$(Lx({min:e,max:t,scale:this.scale,step:this.step},n))}format(n=this.$()){return this.display?this.display(n):typeof n=="number"?Nx(n,this.unit):typeof n=="boolean"?n?"on":"off":String(n)}reset(){this.$(this.defaultValue)}check(n){const e=t=>({ok:!1,message:t});if(this.choices){if(!this.choices.includes(n))return e(`${Ls(n)} is not one of the choices: ${this.choices.map(Ls).join(", ")}.`)}else{const t=po(this.$());if(po(n)!==t)return e(`expected a ${t}, got ${po(n)}.`);if(typeof n=="number"){const{min:i,max:s}=this,r=i!==void 0&&s!==void 0?`${i} to ${s} (inclusive)`:i!==void 0?`at least ${i}`:s!==void 0?`at most ${s}`:"any finite number";if(!Number.isFinite(n))return e(`${Ls(n)} is not a finite number; allowed: ${r}.`);if(i!==void 0&&n<i||s!==void 0&&n>s)return e(`${Ls(n)} is outside ${r}; nothing is clamped.`)}}try{this._validate?.(n)}catch(t){return e(t instanceof Error?t.message:String(t))}return{ok:!0,value:n}}dispose(){this._stopEffect?.(),this._stopEffect=void 0}[Symbol.dispose](){this.dispose()}};const Ux=100,sh=new WeakMap;var rh=class ud{_params=new Map;_rafId=null;static for(e){let t=sh.get(e);return t||(t=new ud,sh.set(e,t)),t}constructor(){}register(e,t=Ux){this._params.set(e,{intervalMs:t,lastSyncTime:0}),this._params.size===1&&this._start()}unregister(e){this._params.delete(e),this._params.size===0&&this._stop()}get size(){return this._params.size}get running(){return this._rafId!==null}_start(){this._rafId===null&&this._loop()}_stop(){this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null)}_loop=()=>{try{const e=performance.now();for(const[t,i]of this._params)if(e-i.lastSyncTime>=i.intervalMs){i.lastSyncTime=e;try{t.syncFromAudio()}catch(s){queueMicrotask(()=>{throw s})}}}finally{this._rafId=this._params.size>0?requestAnimationFrame(this._loop):null}}};const ah=.01;var ts=class extends Gs{_audioParam;_audioContext;_signal;_ready=!1;_settleAt=0;_to;_from;smoothing=0;get audioParam(){return this._audioParam}constructor(n){super(n);const e=n.map?.to??(s=>s);this._to=e,this._from=n.map?.from??(s=>s);const t=this.$;this._signal=t;const i=((...s)=>{if(s.length===0)return t();t(s[0]),this.smoothing>0&&this._ready&&this._audioContext.currentTime>0?(this._audioParam.setTargetAtTime(e(s[0]),this._audioContext.currentTime+ah,this.smoothing/5),this._settleAt=this._audioContext.currentTime+ah+this.smoothing):(this._audioParam.value=e(s[0]),this._settleAt=0)});this.$=i,this._audioContext=n.audioContext,this._audioParam=n.audioParam,rh.for(this._audioContext).register(this,n.syncInterval),this.value=n.default,this.smoothing=n.smoothing??0,this._ready=!0}rebind(n,e){this._audioParam=n,(e?.reassert??!0)&&(this._audioParam.value=this._to(this.value))}read(){return this._from(this._audioParam.value)}syncFromAudio(){if(this._audioContext.currentTime<this._settleAt)return;const n=this._audioParam.value;Math.fround(this._to(this._signal()))!==n&&this._signal(this._from(n))}setValueAtTime(n,e){return this._settleAt=0,this._audioParam.setValueAtTime(this._to(n),e),this}linearRampToValueAtTime(n,e){return this._settleAt=0,this._audioParam.linearRampToValueAtTime(this._to(n),e),this}exponentialRampToValueAtTime(n,e){return this._settleAt=0,this._audioParam.exponentialRampToValueAtTime(this._to(n),e),this}setTargetAtTime(n,e,t){return this._settleAt=0,this._audioParam.setTargetAtTime(this._to(n),e,t),this}cancelScheduledValues(n){return this._settleAt=0,this._audioParam.cancelScheduledValues(n),this}cancelAndHoldAtTime(n){return this._settleAt=0,this._audioParam.cancelAndHoldAtTime(n),this}dispose(){super.dispose(),rh.for(this._audioContext).unregister(this)}};const mo={audioIn:(n={})=>({...n,direction:"in",signal:"audio"}),audioOut:(n={})=>({...n,direction:"out",signal:"audio"}),controlIn:(n={})=>({...n,direction:"in",signal:"control"}),controlOut:(n={})=>({...n,direction:"out",signal:"control"})};var xn=class{name;label;description;direction;signal;moves;depth;port;voices;copy;kind;spread;node;owner;connected;constructor(n){this.name=n.name,this.label=n.label,this.description=n.description,this.direction=n.direction,this.signal=n.signal,this.moves=n.moves,this.depth=n.depth,this.port=n.port,this.voices=n.voices===!0,this.copy=n.copy!==!1,this.kind=n.kind,this.spread=n.spread,this.node=n.node,this.owner=n.owner;const e={links:0,cell:tn(!1),onLink:n.onLink};this.connected=Ln(e.cell),hd.set(this,e),fd.set(this.node,this)}};const hd=new WeakMap;function oh(n,e){const t=hd.get(n);t.links=Math.max(0,t.links+e);const i=t.links>0;i!==Ct(()=>t.cell.value)&&(t.cell.value=i,t.onLink?.(i))}const fd=new WeakMap;function lh(n){return n instanceof AudioParam?void 0:fd.get(n)}const dd=Symbol.for("audiorective.module");var Sc=class extends Error{constructor(){super("defineGraph: node not present in the last solve"),this.name="NodeNotInSolveError"}};const Hs=new WeakMap,ss=new WeakMap,wc=(n,e)=>e??n.constructor.name;function pd(n,e){if(typeof AudioWorkletNode<"u"&&n instanceof AudioWorkletNode)throw new Error(`defineGraph: ${wc(n,e)} is a bare AudioWorkletNode — it has unknowable latency; wrap it in an AudioProcessor that declares latency`)}const gs=n=>n instanceof Nn&&n[dd]===!0,ch=n=>typeof DelayNode<"u"&&n instanceof DelayNode,Fl=n=>n.id??n.title;function vs(n){return n instanceof xn?`${Fl(n.owner)}.${n.name}`:gs(n)?Fl(n):n.constructor.name}const _a=(n,e,t)=>t||`${vs(n)} -> ${vs(e)}`,Fx=(n,e)=>{if(n instanceof xn)return{node:n.node,owner:n.owner};if(n instanceof Nn){const t=n.output;if(!t)throw new Error(`defineGraph: ${wc(n,e)} used as source has no output`);return{node:t,owner:n}}return pd(n,e),{node:n}},Ox=(n,e)=>{if(n instanceof xn)return{node:n.node,owner:n.owner};if(n instanceof Nn){const t=n.input;if(!t)throw new Error(`defineGraph: ${wc(n,e)} used as sink has no input`);return{node:t,owner:n}}return n instanceof ts?{node:n.audioParam}:n instanceof AudioParam?{node:n}:(pd(n,e),{node:n})};function go(n,e,t){const i=_a(n,e,t);if(n instanceof xn&&n.direction!=="out")return`defineGraph: ${i}: ${vs(n)} is an input jack, and an edge starts at an output jack`;if(e instanceof xn&&e.direction!=="in")return`defineGraph: ${i}: ${vs(e)} is an output jack, and an edge ends at an input jack`}function xa(n,e){return n instanceof xn?n:gs(n)?Object.values(n.jacks).find(t=>t.direction===e):void 0}function vo(n,e,t){const i=xa(n,"out");if(!i||i.direction!=="out"||!i.voices)return;const s=xa(e,"in");if(!s?.voices)return`defineGraph: ${_a(n,e,t)}: ${vs(i)} carries one signal per voice and ${vs(s??e)} takes a single signal; fold the voices down first (a VoiceMix module sums them), or give the receiving jack voices: true`}function kx(n,e){const t=xa(e,"in");if(!t?.spread)return;const i=xa(n,"out");return i?.voices&&i.owner.voices>1?void 0:t.spread}function zx(n){return gs(n)?Object.values(n.jacks).filter(e=>e.direction==="in").map(e=>e.node):n.input?[n.input]:[]}function _o(n){const e=[];for(const t of n){if(gs(t)){for(const r of t.paths){const a=t.jack(r.from),o=t.jack(r.to);a&&o&&e.push({fromNode:a.node,to:o.node,output:0,input:0,virtual:!0,delays:r.delays})}continue}const i=t.input,s=t.output;i&&s&&i!==s&&e.push({fromNode:i,to:s,output:0,input:0,virtual:!0,delays:!0})}return e}function Ds(n,e){return`${e(n.fromNode)}>${e(n.to)}@${n.output},${n.input}`}function Bx(n,e,t){const i=new Map([[e,null]]),s=[e];for(;s.length>0;){const r=s.pop();if(r===t){const a=[];for(let o=r;o;o=i.get(o))a.unshift(o);return a}for(const a of n.get(r)??[])i.has(a)||(i.set(a,r),s.push(a))}}function xo(n,e,t){const i=n.get(e);i?i.push(t):n.set(e,[t])}const Mo=n=>!(n.to instanceof AudioParam)&&!n.breaks;function Gx(n){n.to instanceof AudioParam?n.fromNode.connect(n.to,n.output):n.fromNode.connect(n.via??n.to,n.output,n.via?0:n.input)}function Hx(n){try{n.to instanceof AudioParam?n.fromNode.disconnect(n.to,n.output):n.fromNode.disconnect(n.via??n.to,n.output,n.via?0:n.input)}catch{}}function Ns(n,e,t){const i=n.get(e);i?i.push(t):n.set(e,[t])}const yo=.003,Vx=8;function Wx(n,e,t,i){const s=new Set;for(const d of n)d.to instanceof AudioParam||(s.add(d.fromNode),s.add(d.to));for(const d of e)s.add(d.fromNode),s.add(d.to);const r=new Map,a=d=>{let x=r.get(d)??d;for(;r.get(x)&&r.get(x)!==x;)x=r.get(x);return r.set(d,x),x},o=(d,x)=>{const R=a(d),T=a(x);R!==T&&r.set(R,T)};for(const d of e)o(d.fromNode,d.to);const l=new Map,c=new Set;for(const d of n){if(d.to instanceof AudioParam)continue;const x=a(d.fromNode);c.add(x),c.add(a(d.to)),Ns(l,x,d)}const u=0,h=1,p=2,f=new Map,m=new Set;for(const d of c){if(f.has(d))continue;const x=[{node:d,edges:l.get(d)??[],idx:0}];for(f.set(d,h);x.length>0;){const R=x[x.length-1];if(R.idx<R.edges.length){const T=R.edges[R.idx++],C=a(T.to),D=f.get(C)??u;D===u?(f.set(C,h),x.push({node:C,edges:l.get(C)??[],idx:0})):D===h&&m.add(T)}else f.set(R.node,p),x.pop()}}const _=new Map,v=new Map;for(const d of n)d.to instanceof AudioParam||m.has(d)||(Ns(_,d.fromNode,d),Ns(v,d.to,d));for(const d of e)Ns(_,d.fromNode,d),Ns(v,d.to,d);const g=new Map;for(const d of s)g.set(d,(v.get(d)??[]).length);const M=[];for(const d of s)g.get(d)===0&&M.push(d);const w=[];for(;M.length>0;){const d=M.shift();w.push(d);for(const x of _.get(d)??[]){const R=x.to,T=(g.get(R)??0)-1;g.set(R,T),T===0&&M.push(R)}}const S=new Map;for(const d of w){if(d===i){S.set(d,0);continue}const x=v.get(d)??[];let R=0;for(const T of x){if(T.noComp)continue;const C=(S.get(T.fromNode)??0)+t(T.fromNode);C>R&&(R=C)}S.set(d,R)}const A=new Map;for(const d of w){const x=v.get(d)??[];if(x.length===0)continue;const R=S.get(d)??0;for(const T of x){if(T.noComp)continue;const C=(S.get(T.fromNode)??0)+t(T.fromNode);A.set(T,R-C)}}const y=new Map;for(const[d,x]of _)y.set(d,x.map(R=>R.to));return{arrival:S,diffs:A,backEdges:m,forwardAdj:y}}function So(n){return n instanceof xn?n.node:n instanceof Nn?n.output:n}function bc(n,e){const t=e.context,i=e.fade??0;if(!Number.isFinite(i)||i<0)throw new Error(`defineGraph: fade must be a finite number of seconds, 0 or more; got ${i}`);let s=new Map;const r=new WeakMap;let a=1;const o=F=>r.get(F)??(r.set(F,a),a++),l=128/t.sampleRate,c=new Map,u=new Set,h=new Set;let p=!1,f=new Map,m=new Map,_=new Map,v=[],g=new Set,M=new Map,w=new Map,S=new Set,A=0;const y=tn([]);let d=[],x=new Set,R=new Set;function T(F){F.retire!==void 0&&(clearTimeout(F.retire),h.delete(F.retire),F.retire=void 0)}function C(F,V){T(V);try{F.wire.fromNode.disconnect(V.delay??V.gate,F.wire.output)}catch{}V.delay?.disconnect(),V.gate.disconnect(),F.branches.delete(V),F.branches.size===0&&u.delete(F)}function D(F,V,ae){const J=new GainNode(t,{gain:ae});J.gain.setValueAtTime(ae,t.currentTime);const ne=V>0?new DelayNode(t,{delayTime:V,maxDelayTime:V}):void 0,ge={gate:J,delay:ne,seconds:V};return F.wire.fromNode.connect(ne??J,F.wire.output),ne&&ne.connect(J),F.wire.to instanceof AudioParam?J.connect(F.wire.to):J.connect(F.wire.via??F.wire.to,0,F.wire.via?0:F.wire.input),F.branches.add(ge),ge}function N(F,V){const ae=t.currentTime;F.gate.gain.setValueAtTime(0,ae),F.gate.gain.linearRampToValueAtTime(1,ae+V)}function U(F,V,ae,J=!1){T(V);const ne=()=>{V.retire!==void 0&&h.delete(V.retire),V.retire=void 0,!(p||!F.branches.has(V))&&(t.state!=="closed"&&t.currentTime<ae?ge():(J||F.target!==V)&&C(F,V))},ge=()=>{V.retire=setTimeout(ne,Math.min(50,Math.max(1,(ae-t.currentTime)*1e3+5))),h.add(V.retire)};ge()}function z(F,V){const ae=lh(F.fromNode);ae&&oh(ae,V);const J=lh(F.to);J&&oh(J,V)}function H(F,V){z(V,1);const ae=V.fade??0;if(ae<=0&&(V.to instanceof AudioParam||V.noComp))return Gx(V);const J={wire:V,branches:new Set,target:void 0,fresh:!0,fade:ae};J.target=D(J,0,ae>0?0:1),ae>0&&N(J.target,ae),c.set(F,J)}function B(F,V){z(V,-1);const ae=c.get(F);if(!ae)return Hx(V);if(c.delete(F),ae.fade>0&&!p&&t.state!=="closed"){const J=t.currentTime,ne=J+ae.fade;ae.until=ne+2*l,u.add(ae);for(const ge of ae.branches)ge.gate.gain.cancelAndHoldAtTime(J),ge.gate.gain.setTargetAtTime(0,J,ae.fade/Vx),ge.gate.gain.setValueAtTime(0,ne),U(ae,ge,ae.until,!0);return}for(const J of[...ae.branches])C(ae,J)}function W(F,V){for(const[ae,J]of F){const ne=c.get(ae);if(!ne)continue;const ge=Math.max(0,V.get(J)??0)/t.sampleRate;if(ne.target.seconds!==ge)if(ne.fresh||t.currentTime===0){for(const de of[...ne.branches])C(ne,de);ne.target=D(ne,ge,ne.fade>0?0:1),ne.fade>0&&N(ne.target,ne.fade)}else{const de=t.currentTime+ge+256/t.sampleRate,Pe=de+10*yo,Re=D(ne,ge,0);ne.target=Re;for(const Je of ne.branches)Je!==Re&&(Je.gate.gain.cancelAndHoldAtTime(de),Je.gate.gain.setTargetAtTime(0,de,yo),Je.gate.gain.setValueAtTime(0,Pe),U(ne,Je,Pe));Re.gate.gain.setValueAtTime(0,de),Re.gate.gain.setTargetAtTime(1,de,yo),Re.gate.gain.setValueAtTime(1,Pe)}ne.fresh=!1}}const G=F=>{const[V,ae,J]=F,ne=Fx(V,J?.label),ge=Ox(ae,J?.label),de=J?.fade??i;if(!Number.isFinite(de)||de<0)throw new Error(`defineGraph: fade must be a finite number of seconds, 0 or more; got ${de}`);const Pe=Re=>Re!==void 0&&!gs(Re);return{fromNode:ne.node,to:ge.node,output:J?.output??0,input:J?.input??0,label:J?.label,fromOwner:ne.owner,toOwner:ge.owner,via:kx(V,ae),fade:de,noComp:e.compensate===!1||J?.compensate===!1,breaks:ch(ne.node)||!(ge.node instanceof AudioParam)&&ch(ge.node)||Pe(ne.owner)||Pe(ge.owner)}},Z=(F,V)=>Mo(F)?Bx(V,F.to,F.fromNode):void 0,se=(F,V,ae)=>{const J=[],ne=[];for(const ge of V){const de=ae.get(ge),Pe=de?Fl(de.owner):ge.constructor.name;de&&J[J.length-1]!==de.owner&&J.push(de.owner),ne[ne.length-1]!==Pe&&ne.push(Pe)}return{ok:!1,reason:"delay-free-loop",message:`defineGraph: ${_a(F[0],F[1],F[2]?.label)} would close a delay-free loop (${ne.join(" -> ")} -> ${ne[0]}). A feedback loop needs a DelayNode, a module path declared with delays: true, or an AudioProcessor in it.`,loop:J}},he=F=>{const V=new Map;for(const ae of F)if(gs(ae))for(const J of Object.values(ae.jacks))V.set(J.node,J);return V},Oe=(F,V)=>{const ae=new Map;for(const J of V)J.delays||xo(ae,J.fromNode,J.to);for(const J of F)Mo(J)&&xo(ae,J.fromNode,J.to);return ae},Y={dispose(){if(!p){p=!0,Ae();for(const[F,V]of s)B(F,V);for(const F of[...u])for(const V of[...F.branches])C(F,V);u.clear();for(const F of h)clearTimeout(F);h.clear(),s=new Map,f=new Map,m=new Map,_=new Map,v=[],g=new Set,M=new Map,w=new Map,S=new Set;for(const F of R)Hs.get(F)?.delete(Y);R=new Set}},refused:Ln(y),check(F,V){const ae=go(F[0],F[1],F[2]?.label);if(ae)return{ok:!1,reason:"direction",message:ae};const J=vo(F[0],F[1],F[2]?.label);if(J)return{ok:!1,reason:"voices",message:J};const ne=G(F),ge=new Set((V?.without??[]).filter(Re=>!go(Re[0],Re[1],Re[2]?.label)&&!vo(Re[0],Re[1],Re[2]?.label)).map(Re=>Ds(G(Re),o)));if(s.has(Ds(ne,o))&&!ge.has(Ds(ne,o)))return{ok:!1,reason:"duplicate",message:`defineGraph: ${_a(F[0],F[1],F[2]?.label)} is already in the graph`};const de=new Set(S);ne.fromOwner&&de.add(ne.fromOwner),ne.toOwner&&de.add(ne.toOwner);const Pe=Z(ne,Oe([...s].filter(([Re])=>!ge.has(Re)).map(([,Re])=>Re),_o(de)));return Pe?se(F,Pe,he(de)):{ok:!0}},arrivalOf(F){const V=So(F);if(!V||!f.has(V))throw new Sc;return(f.get(V)??0)+(m.get(V)?.latency.value??0)},snapshot(){const F=new Map,V=[],ae=ne=>m.get(ne)?.latency.value??0,J=ne=>{const ge=o(ne);if(F.has(ge))return ge;const de=m.get(ne)??_.get(ne);return F.set(ge,{id:ge,kind:de?"processor":"native",label:(de??ne).constructor.name,latency:ae(ne),arrival:f.get(ne)??0}),ge};for(const ne of s.values()){const ge=J(ne.fromNode);if(ne.to instanceof AudioParam){const Je=o(ne.to);F.has(Je)||F.set(Je,{id:Je,kind:"native",label:"AudioParam",latency:0,arrival:0}),V.push({from:ge,to:Je,label:ne.label,kind:"param",compensationSamples:0});continue}const de=J(ne.to),Pe=g.has(ne)?"back":"audio",Re=Pe==="audio"&&e.compensate!==!1&&!ne.noComp?M.get(ne)??0:0;V.push({from:ge,to:de,label:ne.label,kind:Pe,compensationSamples:Re})}for(const ne of v){const ge=J(ne.fromNode),de=J(ne.to);V.push({from:ge,to:de,kind:"virtual",compensationSamples:0})}return{solveId:A,nodes:[...F.values()],edges:V}},idOf(F){if(F instanceof xn)return o(F.node);if(F instanceof Nn){const V=F.output;if(!V)throw new Error(`defineGraph: ${F.constructor.name} has no output`);return o(V)}return o(F)},reaches(F,V){const ae=So(F),J=So(V);if(!ae||!J)return!1;if(ae===J)return!0;const ne=new Set([ae]),ge=[ae];for(;ge.length>0;){const de=ge.pop();for(const Pe of w.get(de)??[]){if(Pe===J)return!0;ne.has(Pe)||(ne.add(Pe),ge.push(Pe))}}return!1}};ss.set(Y,{wireCount:()=>s.size,busyUntil:F=>{let V=0;const ae=t.currentTime;for(const J of s.values())(J.fromOwner===F||J.toOwner===F)&&(J.fade??0)>0&&(V=Math.max(V,ae+J.fade+2*l));for(const J of u)(J.wire.fromOwner===F||J.wire.toOwner===F)&&J.until!==void 0&&(V=Math.max(V,J.until));return V}});const re=F=>{const V=new Set;for(const{edge:ae,message:J}of F){const ne=`${o(ae[0])}>${o(ae[1])}@${ae[2]?.output??0},${ae[2]?.input??0}`;if(!x.has(ne)&&!V.has(ne))try{Ct(()=>console.warn(`${J.replace(/\.$/,"")}. The edge is left out of the graph, and listed in \`refused\` on the graph's handle.`))}catch{}V.add(ne)}x=V},me=F=>{const V=[],ae=[],J=new Set,ne=new Set;for(const Q of F){if(!Q)continue;const Le=go(Q[0],Q[1],Q[2]?.label);if(Le){V.push({edge:Q,reason:"direction",message:Le});continue}const Xe=vo(Q[0],Q[1],Q[2]?.label);if(Xe){V.push({edge:Q,reason:"voices",message:Xe});continue}const oe=G(Q),ht=Ds(oe,o);J.has(ht)||(J.add(ht),ae.push({edge:Q,wire:oe}),oe.fromOwner&&ne.add(oe.fromOwner),oe.toOwner&&ne.add(oe.toOwner))}const ge=Oe([],_o(ne)),de=he(ne),Pe=[];for(const Q of ae){const Le=Z(Q.wire,ge);if(Le){const{reason:Xe,message:oe,loop:ht}=se(Q.edge,Le,de);V.push({edge:Q.edge,reason:Xe,message:oe,loop:ht});continue}Mo(Q.wire)&&xo(ge,Q.wire.fromNode,Q.wire.to),Pe.push(Q)}const Re=new Map,Je=new Map,Ze=new Set,ot=new Set,lt=e.owner??e.context.destination;for(const{wire:Q}of Pe){const Le=Q.to instanceof AudioParam;Q.fromOwner&&(Je.set(Q.fromNode,Q.fromOwner),Ze.add(Q.fromOwner),Le||ot.add(Q.fromOwner)),Q.toOwner&&(Ze.add(Q.toOwner),ot.add(Q.toOwner)),Re.set(Ds(Q,o),Q)}for(const Q of ot){let Le=Hs.get(Q);Le||(Le=new Map,Hs.set(Q,Le)),Le.set(Y,{owner:e.owner,sink:lt})}for(const Q of R)ot.has(Q)||Hs.get(Q)?.delete(Y);R=ot;for(const[Q,Le]of s)Re.has(Q)||B(Q,Le);for(const[Q,Le]of Re)s.has(Q)||H(Q,Le);s=Re,m=Je,S=Ze;const ft=_o(Ze),gt=new Map;for(const Q of Ze)for(const Le of zx(Q))gt.set(Le,Q);const _t=Q=>Je.get(Q)?.latency.value??0,L=Wx([...s.values()],ft,_t,e.owner?.input);if(f=L.arrival,_=gt,v=ft,g=L.backEdges,M=L.diffs,w=L.forwardAdj,A++,e.compensate!==!1&&W(s,L.diffs),e.owner&&!e.owner.declaredLatency){const Q=e.owner.output;if(Q){const Le=(f.get(Q)??0)+_t(Q);e.owner.latency.value!==Le&&(e.owner.latency.value=Le)}}re(V),V.length===d.length&&V.every((Q,Le)=>Q.edge===d[Le].edge&&Q.reason===d[Le].reason)||(d=V,y.value=V),e.onSolve?.(Y)},Ae=Ct(()=>ds(()=>me(n())));return Y}const Ma=new WeakMap;function md(n){let e=Ma.get(n);if(e)return e;const t=tn([]),i=new Set;return e={edges:t,handle:Ct(()=>bc(()=>t.value,{context:n,onSolve:s=>{for(const r of[...i])r(s)}})),listeners:i},Ma.set(n,e),e}function qx(n,e,t,i,s){const r=md(n),a=Ct(()=>r.edges.value);for(const o of a)if(o[0]===e&&o[1]===t&&(o[2]?.output??0)===i&&(o[2]?.input??0)===s)return;r.edges.value=[...a,[e,t,{output:i,input:s}]]}function Ol(n,e){const t=Ma.get(n);if(!t)return;const i=Ct(()=>t.edges.value),s=i.filter(r=>!e(r[0],r[1],{output:r[2]?.output??0,input:r[2]?.input??0}));s.length!==i.length&&(t.edges.value=s)}function Xx(n,e){const t=md(n);return t.listeners.add(e),e(t.handle),()=>{t.listeners.delete(e)}}function $x(n){const e=Ma.get(n);return e?ss.get(e.handle)?.wireCount()??0:0}const Ji=new WeakMap,kl={add(n,e){let t=Ji.get(n);t||Ji.set(n,t=new Set),t.add(e)},remove(n,e){const t=Ji.get(n);t&&(t.delete(e),t.size===0&&Ji.delete(n))},releaseAll(n){const e=Ji.get(n);if(e){Ji.delete(n);for(const t of[...e])t.unregister(n)}}},wo=new WeakMap;var Nn=class zl{context;params;cells;latency;declaredLatency;_silencer;_ownsLatency;_constantSources=new Set;_effects=[];_graphs=[];_worklets=new Set;_watched=new Map;_settleSeq=0;_settleWaiters=new Map;_workletError=new Nl(null);workletError=Ln(this._workletError);_nativeWires=[];_disposed=!1;constructor(e,t){this.context=e,this._silencer=new GainNode(e),this._silencer.gain.value=0,this._silencer.connect(e.destination);const i=t({param:(r=>{const{bind:a}=r;if(a&&"param"in a&&a.param instanceof AudioParam){const{bind:o,...l}=r;return new ts({...l,audioContext:e,audioParam:a.param,map:{to:a.map,from:a.unmap}})}if(a instanceof AudioParam){const{bind:o,...l}=r;return new ts({...l,audioContext:e,audioParam:a})}return new Gs(r)}),schedulableParam:r=>{const{bind:a,...o}=r;if(a)return new ts({...o,audioContext:e,audioParam:a});const l=e.createConstantSource();return l.connect(this._silencer),l.start(),this._constantSources.add(l),new ts({...o,audioContext:e,audioParam:l.offset})},cell:(r,a)=>new Nl(r,a),worklet:(r,a,o)=>{const l=new AudioWorkletNode(e,r,a);return this._worklets.add(l),this.watchWorklet(l,{label:r,...o}),l}});this.params=Object.freeze(i.params??{}),this.cells=Object.freeze(i.cells??{});const s="latency"in i?i.latency:void 0;this.declaredLatency=s!==void 0,this._ownsLatency=!(s instanceof Gs),this.latency=s instanceof Gs?s:new Gs({default:s??0})}get input(){}computed(e){return zf(e)}effect(e){const t=Ct(()=>ds(e));return this._effects.push(t),t}watchWorklet(e,t={}){this.unwatch(e);const i=t.label??"worklet",s=l=>{const c=l.message?`: ${l.message}`:"",u=new Error(`${this.constructor.name}: AudioWorkletNode "${i}" threw in process() and is silent from now on${c}`);this._workletError.value=u,console.error(u)},r=e.onprocessorerror,a=function(l){s(l),r?.call(this,l)};e.onprocessorerror=a;const o={label:i,settles:t.settles===!0,handler:a,previous:r};if(o.settles){o.onMessage=c=>{const u=c.data?.settled;typeof u=="number"&&this._settleWaiters.get(u)?.()},e.port.addEventListener("message",o.onMessage),e.port.start();let l=wo.get(this.context);l||wo.set(this.context,l=new Set),l.add(this)}return this._watched.set(e,o),e}unwatch(e){const t=this._watched.get(e);t&&(e.onprocessorerror===t.handler&&(e.onprocessorerror=t.previous),t.onMessage&&e.port.removeEventListener("message",t.onMessage),this._watched.delete(e),[...this._watched.values()].some(i=>i.settles)||wo.get(this.context)?.delete(this))}async settled(e=2e3){const t=[...this._watched].filter(([,i])=>i.settles);await Promise.all(t.map(([i,s])=>new Promise((r,a)=>{const o=++this._settleSeq,l=()=>{clearTimeout(c),this._settleWaiters.delete(o),r()},c=setTimeout(()=>{this._settleWaiters.delete(o),a(new Error(`${this.constructor.name}.settled: worklet "${s.label}" did not answer { settle: ${o} } with { settled: ${o} } within ${e} ms`))},e);this._settleWaiters.set(o,l),i.port.postMessage({settle:o})})))}defineGraph(e,t){const i=bc(e,{context:this.context,compensate:t?.compensate,owner:this});return this._graphs.push(i),i}connect(e,t=0,i=0){const s=this.constructor.name;if(this._disposed)throw new Error(`${s} is disposed.`);const r=this.output;if(!r)throw new Error(`AudioProcessor.connect: ${s} has no output`);if(e instanceof zl&&!e.input)throw new Error(`AudioProcessor.connect: ${e.constructor.name} has no input`);return typeof AudioWorkletNode<"u"&&e instanceof AudioWorkletNode?(this._nativeWires.some(a=>a.to===e&&a.output===t&&a.input===i)||(r.connect(e,t,i),this._nativeWires.push({to:e,output:t,input:i})),e):(qx(this.context,this,e,t,i),e)}disconnect(e,t,i){const s=c=>c instanceof xn?c.node:c instanceof zl?c.input:c instanceof ts?c.audioParam:c,r=e===void 0?void 0:s(e),a=(c,u)=>t!==void 0&&u.output!==t||i!==void 0&&u.input!==i?!1:e===void 0||c===e?!0:r!==void 0&&s(c)===r;Ol(this.context,(c,u,h)=>c===this&&a(u,h));const o=this.output,l=[];for(const c of this._nativeWires)if(a(c.to,c))try{o?.disconnect(c.to,c.output,c.input)}catch{}else l.push(c);this._nativeWires=l}dispose(){if(!this._disposed){this._disposed=!0,kl.releaseAll(this),this.disconnect(),Ol(this.context,(e,t)=>t===this);for(const e of this._graphs)e.dispose();this._graphs=[];for(const e of this._effects)e();this._effects=[];for(const e of Object.values(this.params))e.dispose();this._ownsLatency&&this.latency.dispose();for(const e of this._constantSources){try{e.stop()}catch{}e.disconnect()}this._constantSources=new Set;for(const e of[...this._watched.keys()])this.unwatch(e);for(const e of[...this._settleWaiters.values()])e();for(const e of this._worklets)e.port.onmessage=null,e.port.postMessage({dispose:!0}),e.port.close(),e.disconnect();this._worklets=new Set,this._silencer.disconnect()}}[Symbol.dispose](){this.dispose()}},Yx=class extends Error{constructor(n){super(`registerWorklet: this AudioContext has no audioWorklet, so "${n}" cannot be loaded. Run in a browser with AudioWorklet support.`),this.name="WorkletUnavailableError"}};const uh=new WeakMap;function Bl(n,e,t){if(!n.audioWorklet)return Promise.reject(new Yx(e));let i=uh.get(n);i||(i=new Map,uh.set(n,i));let s=i.get(e);if(!s){const r=URL.createObjectURL(new Blob([t],{type:"application/javascript"}));s=n.audioWorklet.addModule(r).finally(()=>URL.revokeObjectURL(r)).catch(a=>{throw i.delete(e),a}),i.set(e,s)}return s}const Ec="ar-meter-bank",Vs=32,Kx=30,Zx=.3,Jx=`class ArMeterBank extends AudioWorkletProcessor {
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
registerProcessor(${JSON.stringify(Ec)}, ArMeterBank);
`,Qx=Object.freeze({peak:0,rms:0,hold:0}),Gl=new WeakSet,Hl=new WeakMap;async function jx(n){Gl.has(n)||(await Bl(n,Ec,Jx),Gl.add(n))}function eM(n,e){let t=Hl.get(n);t||Hl.set(n,t=new Map);let i=t.get(e);i||t.set(e,i=[]);let s=i.find(r=>r.free.length>0);if(!s){const r=new AudioWorkletNode(n,Ec,{numberOfInputs:Vs,numberOfOutputs:0,...e===0?{channelCountMode:"max"}:{channelCount:e,channelCountMode:"explicit"},channelInterpretation:"discrete",processorOptions:{slots:Vs}});s={width:e,node:r,free:Array.from({length:Vs},(o,l)=>Vs-1-l),taps:new Map};const a=s;r.port.onmessage=o=>{Il(()=>{for(const l of o.data){const c=a.taps.get(l[0]);if(!c)continue;const u=l[1],h=[];for(let p=0;p<u;p++)h.push({peak:l[2+p*3],rms:l[3+p*3],hold:l[4+p*3]});c(h)}})},i.push(s)}return{bank:s,slot:s.free.pop()}}function tM(n,e,t){if(e.taps.delete(t),e.node.port.postMessage({remove:t}),e.free.push(t),e.free.length===Vs){e.node.port.postMessage({dispose:!0}),e.node.port.onmessage=null,e.node.port.close(),e.node.disconnect();const i=Hl.get(n).get(e.width);i.splice(i.indexOf(e),1)}}var nM=class extends ad{_ready;_tap;_stop;constructor(n,e,t){super(n),this._tap=e,this._stop=t;const i=this.subscribe,s=this.$;Object.defineProperty(this,"subscribe",{value:(...r)=>(this.ready,i(...r))}),Object.defineProperty(this,"$",{value:()=>(this.ready,s())})}get ready(){return this._ready??=this._tap()}get value(){return this.ready,super.value}get peak(){let n=0;for(const e of this.value)e.hold>n&&(n=e.hold);return n}get rms(){let n=0;for(const e of this.value)e.rms>n&&(n=e.rms);return n}dispose(){this._stop()}[Symbol.dispose](){this.dispose()}};function iM(n,e,t={}){const i=t.rate??Kx,s=t.decay??Zx;if(!Number.isFinite(i)||i<1||i>120)throw new RangeError(`meter: rate must be from 1 to 120 per second; got ${i}`);if(!Number.isFinite(s)||s<=0)throw new RangeError(`meter: decay must be a positive number of seconds; got ${s}`);if(t.voices!==void 0&&(!Number.isInteger(t.voices)||t.voices<1||t.voices>16))throw new RangeError(`meter: voices must be a whole number from 1 to 16; got ${t.voices}`);let r,a=1,o;if(e instanceof xn)r=e.node,e.voices&&(a=e.owner.voices,t.voices===void 0&&(o=e.owner));else if(e instanceof Nn){const M=e.output;if(!M)throw new Error(`meter: ${e.constructor.name} has no output to listen to`);r=M}else r=e;let l=t.voices??(o?o.activeVoices:16);a=Math.min(a,l);const c=tn(Array.from({length:a},()=>Qx)),u=M=>typeof e=="object"&&e instanceof xn?e.voices?Math.min(16,2**Math.ceil(Math.log2(M))):1:0;let h=!1,p,f;const m=()=>{p=eM(n,u(l));const{bank:M,slot:w}=p;M.taps.set(w,S=>{c.value=S.length>l?S.slice(0,l):S}),M.node.port.postMessage({add:w,rate:i,decay:s,limit0:l}),r.connect(M.node,0,w)},_=()=>{if(p){try{r.disconnect(p.bank.node,0,p.slot)}catch{}tM(n,p.bank,p.slot),p=void 0}},v=()=>{h||(m(),o&&(f=o.onActiveVoices(M=>{l=M,c.value.length>M&&(c.value=c.value.slice(0,M)),p&&p.bank.width!==u(M)?(_(),m()):p&&p.bank.node.port.postMessage({limit:p.slot,n:M})})))},g=()=>{if(h)return Promise.resolve();if(Gl.has(n))return v(),Promise.resolve();const M=jx(n).then(v);return M.catch(()=>{}),M};return new nM(c,g,()=>{h||(h=!0,f?.(),_())})}const ya="__voices",hh=["window","document","navigator","localStorage","sessionStorage","location","performance","requestAnimationFrame"];function bo(n,e,t){if(typeof n!="function")throw new Error(`defineModule "${t}": dsp ${e} must be a function; got ${typeof n}`);const i=Function.prototype.toString.call(n).trim();if(/\{\s*\[native code\]\s*\}$/.test(i))throw new Error(`defineModule "${t}": dsp ${e} is a native or bound function and cannot be copied into the worklet; write it as a plain function`);return/^(async\s+)?function\b/.test(i)||i.startsWith("(")||/^(async\s+)?[A-Za-z_$][\w$]*\s*=>/.test(i)||i.startsWith("class")?`(${i})`:`(function ${i})`}const Gr=n=>JSON.stringify(n),fh=1048576,sM=.005,rM=`let __fi = 0;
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
}`;function Vl(n,e){const{type:t,kernel:i}=e,s=JSON.stringify,r=[...e.params.map(p=>({name:p.key,defaultValue:p.default,minValue:p.min,maxValue:p.max,automationRate:"k-rate"})),{name:ya,defaultValue:16,minValue:1,maxValue:16,automationRate:"k-rate"}],a=p=>e.mods.filter(f=>f.param===p),o=i.reportRate??30,l=[],c=Object.entries(i.tables??{}),u=c.length>0;l.push(i.prelude??""),u&&l.push(rM),l.push(`const __sample = ${bo(i.sample,"sample",t)};`),l.push(`const __state = ${i.state?bo(i.state,"state",t):"null"};`),l.push(`class __Dsp extends AudioWorkletProcessor {
  static get parameterDescriptors() { return ${s(r)}; }
  constructor(options) {
    super(options);
    const po = (options && options.processorOptions) || {};
    this.nv = po.voices > 0 ? po.voices : 1;
    this.states = [];
    this.live = [];
    for (let v = 0; v < this.nv; v++) { this.states.push(__state ? __state() : undefined); this.live.push(true); }
    this.conn = ${s(Object.fromEntries(e.inputs.map(p=>[p.key,!1])))};
    this.rep = {};
    this.repDirty = false;
    this.frame = 0;
    this.repNext = 0;
    this.repEvery = Math.max(1, Math.round(sampleRate / ${Gr(o)}));
    const self = this;
    this.io = { inputs: {}, outputs: {}, params: {}, state: undefined, sampleRate: sampleRate, connected: this.conn, voice: 0,
      report: function (o) { const r = self.rep; for (const k in o) if (r[k] !== o[k]) { r[k] = o[k]; self.repDirty = true; } } };
    this.alive = true;
${u?`    this.tabs = {};
    this.io.tables = {};
${c.map(([p,f])=>`    { const T = __tableMake(${Gr(f.length)}, ${f.init?bo(f.init,`table "${p}" init`,t):"null"}); this.tabs[${s(p)}] = T; this.io.tables[${s(p)}] = T.api; }`).join(`
`)}
`:""}    this.port.postMessage({ ready: true });
    this.port.onmessage = (e) => {
      const m = e.data;
      if (!m) return;
      if (m.dispose) this.alive = false;
      if (m.connected) for (const k in m.connected) this.conn[k] = m.connected[k];
      if (m.linkSeq) this.port.postMessage({ linkAck: m.linkSeq });
${u?`      if (m.table !== undefined) {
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
    let act = parameters[${s(ya)}][0] | 0;
    act = act < 1 ? 1 : act > this.nv ? this.nv : act;
    // a voice that is no longer computed lets go of its state, so it starts clean when it is switched on again
    for (let v = act; v < this.nv; v++) if (this.live[v]) { this.states[v] = __state ? __state() : undefined; this.live[v] = false; }`);for(const p of e.params)p.kind==="number"&&a(p.key).length>0?l.push(`    const b_${e.params.indexOf(p)} = parameters[${s(p.key)}][0];`):l.push(`    par[${s(p.key)}] = parameters[${s(p.key)}][0];`);u&&l.push(`    let __s = 0;
    while (__s < n) {
    let __e = n;
    for (const k in this.tabs) { const e = __tableStep(this.tabs[k], currentFrame + __s, currentFrame, __s, n); if (e < __e) __e = e; }`),l.push(`    for (let v = 0; v < act; v++) {
      this.live[v] = true;
      io.state = this.states[v];
      io.voice = v;`),e.inputs.forEach((p,f)=>l.push(`      const i${f} = inputs[${f}] ? inputs[${f}][${p.voices?"v":"0"}] : undefined;`)),e.outputs.forEach((p,f)=>l.push(`      const o${f} = outputs[${f}] ? ${p.voices?`outputs[${f}][v]`:`(v === 0 ? outputs[${f}][0] : undefined)`} : undefined;`)),l.push(u?`      for (let i = __s; i < __e; i++) {
        __fi = i;`:"      for (let i = 0; i < n; i++) {");const h=new Set(e.mods.map(p=>p.port));e.inputs.forEach((p,f)=>{h.has(f)||l.push(`        ins[${s(p.key)}] = i${f} ? i${f}[i] : 0;`)});for(const p of e.params){const f=a(p.key);if(p.kind!=="number"||f.length===0)continue;const m=f.filter(w=>typeof w.depth=="number"),_=f.filter(w=>typeof w.depth!="number"),v=w=>`(i${w.port} ? i${w.port}[i] : 0)`;let g=`b_${e.params.indexOf(p)}`;for(const w of m)g+=` + ${Gr(w.depth)} * ${v(w)}`;const M=_.map(w=>`${Gr(w.depth.octaves)} * ${v(w)}`).join(" + ");l.push(`        par[${s(p.key)}] = ${_.length?`(${g}) * Math.pow(2, ${M})`:g};`)}for(const p of e.outputs)l.push(`        outs[${s(p.key)}] = 0;`);return l.push("        __sample(io);"),e.outputs.forEach((p,f)=>l.push(`        if (o${f}) o${f}[i] = outs[${s(p.key)}];`)),l.push(`      }
    }${u?`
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
`)}function aM(n,e){const t=Vl(n,e),i=l=>new Proxy({},{get(){throw new ReferenceError(`${l} is not defined`)}});let s;try{s=new Function("AudioWorkletProcessor","registerProcessor","sampleRate","currentFrame",...hh,t)}catch(l){if(l instanceof EvalError)return;throw new Error(`defineModule "${e.type}": the dsp kernel does not compile as worklet code: ${l instanceof Error?l.message:String(l)}`)}let r;class a{port={onmessage:null,postMessage(){}}}const o=l=>{const c=l instanceof Error?l.message:String(l),u=/^(\w+) is not defined/.exec(c)?.[1];throw l instanceof ReferenceError&&u?new Error(`defineModule "${e.type}": the dsp kernel uses "${u}", which does not exist inside the worklet. The kernel functions are serialised into an AudioWorklet, so they cannot use variables from the surrounding code or the page; put constants and helpers in the kernel's prelude string, or inside the function.`):l};try{if(s(a,(h,p)=>{r=p},48e3,0,...hh.map(i)),!r)return;const l=new r({processorOptions:{voices:1,...e.kernel.options?.processorOptions??{}}}),c=()=>[new Float32Array(128)],u={[ya]:new Float32Array([1])};for(const h of e.params)u[h.key]=new Float32Array([h.default]);l.process(e.inputs.map(c),e.outputs.map(c),u)}catch(l){l instanceof ReferenceError&&o(l)}}const Tc="ar-octaves",oM=`class ArOctaves extends AudioWorkletProcessor {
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
registerProcessor(${JSON.stringify(Tc)}, ArOctaves);
`,dh=16,ph={number:n=>({...n,kind:"number"}),choice:n=>({...n,kind:"choice"}),toggle:n=>({...n,kind:"toggle"})},lM=n=>Object.keys(n).join(", ");function Et(n,e){throw new Error(`defineModule "${n}": ${e}`)}const cM=n=>(n.max-n.min)/2;function uM(n){const e=n.type;if(typeof e!="string"||e==="")throw new Error('defineModule: needs a type, a non-empty string such as "vcf"');if((typeof n.title!="string"||n.title==="")&&Et(e,"needs a title"),[n.worklet,n.build,n.dsp].filter(f=>f!==void 0).length!==1&&Et(e,"give exactly one of worklet, build and dsp"),n.dsp){(typeof n.dsp!="object"||typeof n.dsp.sample!="function")&&Et(e,"dsp needs a kernel with a sample function (see dsp())");for(const m of Object.keys(n.params))m.startsWith("__")&&Et(e,`param "${m}" starts with "__", which dsp modules reserve for the library`);const f=n.dsp.reportRate;f!==void 0&&(!Number.isFinite(f)||f<1||f>120)&&Et(e,`dsp reportRate must be from 1 to 120 per second; got ${f}`);for(const[m,_]of Object.entries(n.dsp.tables??{}))(typeof _!="object"||_===null||!Number.isInteger(_.length)||_.length<2||_.length>fh)&&Et(e,`dsp table "${m}" needs a length that is a whole number from 2 to ${fh}; got ${String(_===null||typeof _!="object"?_:_.length)}`),_.init!==void 0&&typeof _.init!="function"&&Et(e,`dsp table "${m}" init must be a function; got ${typeof _.init}`)}const t=Object.entries(n.params).filter(([,f])=>f.kind==="number"),i=Object.entries(n.jacks),s={type:e,title:n.title,params:{},jacks:{},paths:[]};n.description!==void 0&&(s.description=n.description);for(const[f,m]of Object.entries(n.params)){const _={kind:m.kind,label:m.label??f,default:m.default};m.kind==="number"?(_.min=m.min,_.max=m.max,m.step!==void 0&&(_.step=m.step),m.unit!==void 0&&(_.unit=m.unit),_.scale=m.scale??"linear"):m.kind==="choice"&&(_.choices=[...m.choices]),s.params[f]=_}let r=!1;const a={in:new Map,out:new Map},o={in:0,out:0};for(const[f,m]of i){const _={label:m.label??f,direction:m.direction,signal:m.signal};if(m.description!==void 0&&(_.description=m.description),m.voices===!0&&(_.voices=!0),m.copy!==void 0&&!(m.voices===!0&&m.direction==="in")&&Et(e,`jack "${f}" has copy but is not a voices input`),m.copy===!1&&(_.copy=!1),m.kind!==void 0&&((m.signal!=="control"||m.kind!=="pitch"&&m.kind!=="gate")&&Et(e,`jack "${f}" has kind ${JSON.stringify(m.kind)}; only a control jack takes kind "pitch" or "gate"`),_.kind=m.kind),m.moves!==void 0){m.direction!=="in"&&Et(e,`jack "${f}" is an output and cannot move a param`),m.port!==void 0&&Et(e,`jack "${f}" has both port and moves; a moves jack feeds a param, not a worklet port`);const v=n.params[m.moves];(!v||v.kind!=="number")&&Et(e,`jack "${f}" moves "${m.moves}", which is not a number param; number params: ${t.map(([w])=>w).join(", ")||"(none)"}`),m.voices===!0&&!n.dsp&&Et(e,`jack "${f}" moves "${m.moves}" and carries voices; a voices control input that moves a param needs a dsp module (per-voice params)`);const g=m.depth,M=w=>typeof w=="number"&&Number.isFinite(w);g!==void 0&&!M(g)&&!(typeof g=="object"&&g!==null&&M(g.octaves))&&Et(e,`jack "${f}" depth must be a finite number in the param's unit, or { octaves: number }`),typeof g=="object"&&g!==null&&(n.worklet&&Et(e,`jack "${f}" has an octave depth { octaves }, which a custom worklet module cannot apply; use a dsp or build module`),r=!0),_.moves=m.moves,_.depth=g??cM(v)}else m.depth!==void 0&&Et(e,`jack "${f}" has a depth but moves no param`);if(n.dsp&&m.port!==void 0&&Et(e,`a dsp module wires its jacks by order, so jack "${f}" cannot have a port`),n.dsp||n.worklet&&m.moves===void 0){const v=m.direction,g=m.port??o[v];(!Number.isInteger(g)||g<0)&&Et(e,`jack "${f}" needs a port that is a whole number from 0; got ${g}`);const M=a[v].get(g);M!==void 0&&Et(e,`jacks "${M}" and "${f}" both use ${v==="in"?"input":"output"} port ${g}`),a[v].set(g,f),m.port!==void 0&&(_.port=m.port),o[v]++}else m.port!==void 0&&!n.worklet&&!n.dsp&&(_.port=m.port);s.jacks[f]=_}const l=i.filter(([,f])=>f.direction==="in").map(([f])=>f),c=i.filter(([,f])=>f.direction==="out").map(([f])=>f),u=[];if(n.paths)for(const f of n.paths){const m=`path ${f.from} -> ${f.to}`;l.includes(f.from)||Et(e,`${m}: "${f.from}" is not an input jack; inputs: ${l.join(", ")||"(none)"}`),c.includes(f.to)||Et(e,`${m}: "${f.to}" is not an output jack; outputs: ${c.join(", ")||"(none)"}`),u.push({from:f.from,to:f.to,delays:f.delays===!0})}else for(const f of l)for(const m of c)u.push({from:f,to:m,delays:!1});s.paths=u.map(f=>({...f}));let h=n.worklet,p;if(n.dsp){const f=n.dsp,m=w=>i.filter(([,S])=>S.direction===w).map(([S,A])=>({key:S,voices:A.voices===!0})),_=Object.entries(n.params).map(([w,S])=>S.kind==="number"?{key:w,kind:"number",default:S.default,min:S.min,max:S.max}:S.kind==="choice"?{key:w,kind:"choice",default:S.choices.indexOf(S.default),min:0,max:Math.max(0,S.choices.length-1)}:{key:w,kind:"toggle",default:S.default?1:0,min:0,max:1}),v=m("in").map(w=>w.key),g=[];for(const[w,S]of i)S.moves!==void 0&&g.push({port:v.indexOf(w),param:S.moves,depth:s.jacks[w].depth});p={type:e,kernel:f,inputs:m("in"),outputs:m("out"),params:_,mods:g};const M=`ar-dsp-${e}-${hM(Vl("x",p))}`;aM(M,p),h={name:M,source:Vl(M,p),latency:f.latency,options:f.options}}return{definition:n,description:s,paths:u,needsLoad:h!==void 0||n.load!==void 0||r,loaded:new WeakSet,worklet:h,dspSpec:p,needsOctaves:r}}function mh(n,e,t){const i=new GainNode(n,{channelCount:1,channelCountMode:"explicit"});if(t.push(i),e.channelCount===1)e.connect(i);else{const s=new ChannelSplitterNode(n,{numberOfOutputs:e.channelCount});e.connect(s);for(let r=0;r<e.channelCount;r++)s.connect(i,r,0);t.push(s)}return i}function hM(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return(e>>>0).toString(36)}var fM=class extends Nn{type;title;id;voices;jacks;paths;worklet;[dd]=!0;state;_state=tn(Object.freeze({}));tables;_tableSent=0;_tableAcked=0;_tableWaiters=new Map;_links={};_sent=0;_acked=0;_answers=!1;_settledWaiters=[];_make;_internals;_jackList;_extraNodes;_signals;_cleanups;_activeParam;_active;_activeListeners=new Set;_built;_moduleDisposed=!1;constructor(n,e,t){const{definition:i}=e,s=i.type;if(e.needsLoad&&!e.loaded.has(n))throw new Error(`Module "${s}" is not loaded for this context: await the module class's load(context) once before constructing it (a catalog's load(context) loads every type).`);const r=t?.voices??1;if(!Number.isInteger(r)||r<1||r>dh)throw new Error(`Module "${s}": voices must be a whole number from 1 to ${dh}; got ${r}`);const a={},o={},l=Object.entries(i.jacks),c=[];for(const[S,A]of l){const y=new GainNode(n,A.voices===!0?{channelCount:r,channelCountMode:"explicit",channelInterpretation:"discrete"}:void 0);if(a[S]=y,A.voices===!0&&A.direction==="in"&&A.copy!==!1&&r>1){const d=new GainNode(n,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete"}),x=new ChannelMergerNode(n,{numberOfInputs:r});for(let R=0;R<r;R++)d.connect(x,0,R);x.connect(y),o[S]=d,c.push(d,x)}}const u={},h=new Map,p=[];let f;const m=[];let _,v,g,M;super(n,S=>{v=S.worklet;const A=new Map;if(e.worklet){const d=e.worklet,x=e.dspSpec!==void 0,R=l.filter(([,H])=>H.direction==="in"&&(x||H.moves===void 0)),T=l.filter(([,H])=>H.direction==="out"),C=(H,B)=>{const W=H.findIndex(([G])=>G===B);return i.jacks[B].port??W},D=H=>H.reduce((B,[W])=>Math.max(B,C(H,W)+1),0),N={numberOfInputs:D(R),numberOfOutputs:T.length===0?0:D(T),...x?{channelInterpretation:"discrete"}:{},...d.options};if(x&&(N.processorOptions={...d.options?.processorOptions,voices:r}),N.outputChannelCount===void 0&&N.numberOfOutputs>0){const H=Array(N.numberOfOutputs).fill(1);for(const[B,W]of T)W.voices===!0&&(H[C(T,B)]=r);N.outputChannelCount=H}const U=S.worklet(d.name,N);_=U;for(const[H]of R)a[H].connect(U,0,C(R,H));for(const[H]of T)U.connect(a[H],C(T,H),0);const z=H=>U.parameters.get(H);for(const H of Object.keys(i.params)){if(!x&&i.params[H].kind!=="number")continue;const B=z(H);if(!B)throw new Error(`Module "${s}": worklet "${d.name}" has no AudioParam "${H}"; its AudioParams: ${[...U.parameters.keys()].join(", ")||"(none)"}`);i.params[H].kind==="number"?A.set(H,B):h.set(H,B)}x&&(f=z(ya),f&&(f.value=r))}else{for(const[d,x]of Object.entries(i.params)){if(x.kind!=="number")continue;const R=new ConstantSourceNode(n,{offset:0});R.start(),u[d]=R,m.push(R),A.set(d,R.offset)}for(const d of Object.keys(u))for(const[x,R]of l){if(R.moves!==d||typeof R.depth!="object")continue;const T=S.worklet(Tc,{numberOfInputs:2,numberOfOutputs:1,outputChannelCount:[1],channelCount:1,channelCountMode:"explicit",processorOptions:{octaves:R.depth.octaves}});u[d].connect(T,0,0),a[x].connect(T,0,1),u[d]=T,c.push(T)}}const y={};for(const[d,x]of Object.entries(i.params))x.kind==="number"?y[d]=S.param({default:x.default,min:x.min,max:x.max,step:x.step,label:x.label??d,unit:x.unit,scale:x.scale,smoothing:x.smoothing,bind:A.get(d)}):x.kind==="choice"?y[d]=S.param({default:x.default,choices:x.choices,label:x.label??d}):y[d]=S.param({default:x.default,label:x.label??d});for(const[d,x]of h){const R=i.params[d],T=R.kind==="choice"?C=>R.choices.indexOf(C):C=>C?1:0;p.push(y[d].subscribe(C=>{x.value=T(C)},{immediate:!0}))}for(const[d,x]of l){if(x.moves===void 0||e.dspSpec)continue;const R=e.description.jacks[d].depth;if(typeof R!="number")continue;let T=a[d];if(R!==1){const C=new GainNode(n,{gain:R});T.connect(C),c.push(C),T=C}T.connect(A.get(x.moves))}if(t?.params)for(const[d,x]of Object.entries(t.params)){const R=y[d];if(!R)throw new Error(`Module "${s}" has no param "${d}"; it has: ${lM(y)}`);const T=R.check(x);if(!T.ok)throw new Error(`Module "${s}": param "${d}": ${T.message}`);R.value=x}if(i.build){const d=R=>mh(n,R,c),x={context:n,id:t?.id,voices:r,params:y,jacks:a,signals:u,sum:d,worklet:S.worklet};g=i.build(x)||void 0,M=g?.latency}else M=e.worklet.latency;return{params:y,latency:M}}),this.type=s,this.voices=r,this.title=i.title,this.id=t?.id,this.paths=e.paths,this.worklet=_,this.state=Ln(this._state),this.tables=this.makeTables(e),_&&(_.port.addEventListener("message",S=>{const A=S.data;A&&(A.state&&(this._state.value=Object.freeze({...A.state})),A.ready&&this.sendLinks(),A.tableAck!==void 0&&(this._tableAcked=Math.max(this._tableAcked,A.tableAck),this._tableWaiters.get(A.tableAck)?.({frame:A.frame??0,late:A.late===!0}),this._tableWaiters.delete(A.tableAck),this.releaseSettled()),A.linkAck!==void 0&&(this._answers=!0,this._acked=Math.max(this._acked,A.linkAck),this.releaseSettled()))}),_.port.start()),this._internals=e,this._make=v,this._extraNodes=c,this._signals=m,this._built=g,this._cleanups=p,this._activeParam=f,this._active=r;const w={};for(const[S,A]of l){const y=e.description.jacks[S];w[S]=new xn({name:S,label:y.label,description:y.description,direction:A.direction,signal:A.signal,moves:y.moves,depth:y.depth,port:y.port,voices:A.voices===!0,copy:A.copy,kind:A.kind,spread:o[S],node:a[S],owner:this,onLink:this.worklet&&A.direction==="in"?d=>{this._links[S]=d,this.sendLinks()}:void 0})}this.jacks=Object.freeze(w),this._jackList=Object.values(w)}get input(){return this._jackList.find(n=>n.direction==="in")?.node}get output(){return this._jackList.find(n=>n.direction==="out")?.node}createWorklet(n,e){return this._make(n,e)}sendLinks(){!this.worklet||this._moduleDisposed||this.worklet.port.postMessage({connected:{...this._links},linkSeq:++this._sent})}makeTables(n){const e=n.dspSpec?.kernel.tables??{},t={};for(const[s,r]of Object.entries(e))t[s]=Object.freeze({length:r.length,set:(a,o)=>this.setTable(s,r.length,a,o)});const i=this.type;return new Proxy(Object.freeze(t),{get(s,r){if(typeof r=="symbol"||r in s)return Reflect.get(s,r);throw new Error(`Module "${i}" has no table "${r}"; its tables: ${Object.keys(s).join(", ")||"none"}`)}})}setTable(n,e,t,i){const s=this.type;if(t.length!==e)throw new RangeError(`Module "${s}": table "${n}" takes exactly ${e} samples; got ${t.length}`);const r=i?.fade??sM;if(!Number.isFinite(r)||r<0)throw new RangeError(`Module "${s}": table "${n}" fade must be a finite number of seconds, 0 or more; got ${r}`);const a=i?.at;if(a!==void 0&&!Number.isFinite(a))throw new RangeError(`Module "${s}": table "${n}" at must be a finite context time in seconds; got ${a}`);const o=i?.transfer===!0&&t instanceof Float32Array&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength,l=o?t:Float32Array.from(t);for(let h=0;h<l.length;h++)if(!Number.isFinite(l[h]))throw new RangeError(`Module "${s}": table "${n}" has a value that is not finite at index ${h}; got ${l[h]}`);if(!this.worklet||this._moduleDisposed)return Promise.resolve({frame:0,late:!1});const c=this.context.sampleRate,u=++this._tableSent;return new Promise(h=>{this._tableWaiters.set(u,h),this.worklet.port.postMessage({table:n,data:l,at:a===void 0?void 0:Math.round(a*c),fade:Math.round(r*c),seq:u},o?[l.buffer]:[])})}releaseSettled(){if(this._acked>=this._sent&&this._tableAcked>=this._tableSent)for(const n of this._settledWaiters.splice(0))n()}settled(){return!(this.worklet&&(this._internals.dspSpec!==void 0||this._answers))||this._answers&&this._acked>=this._sent&&this._tableAcked>=this._tableSent?Promise.resolve():new Promise(n=>{this._settledWaiters.push(n),setTimeout(n,2e3)})}get activeVoices(){return this._active}set activeVoices(n){if(!Number.isInteger(n)||n<1||n>this.voices)throw new Error(`Module "${this.type}": activeVoices must be a whole number from 1 to ${this.voices}; got ${n}`);this._active=n,this._activeParam&&(this._activeParam.value=n);for(const e of[...this._activeListeners])e(n)}onActiveVoices(n){return this._activeListeners.add(n),()=>{this._activeListeners.delete(n)}}sumVoices(n){if(n.owner!==this||!n.voices)throw new Error(`Module "${this.type}": sumVoices: jack "${n.name}" does not carry voices`);return mh(this.context,n.node,this._extraNodes)}jack(n){return Object.prototype.hasOwnProperty.call(this.jacks,n)?this.jacks[n]:void 0}describe(){const n=this._internals.description,e={};for(const[i,s]of Object.entries(n.params))e[i]={...s,value:this.params[i].value};const t={...structuredClone({...n,params:{}}),params:e,voices:this.voices};return this.id!==void 0&&(t.id=this.id),t}reset(){this.worklet?.port.postMessage({reset:!0}),this._built?.reset?.()}dispose(){if(this._moduleDisposed)return;this._moduleDisposed=!0;for(const[,e]of this._tableWaiters)e({frame:0,late:!1});this._tableWaiters.clear();const n=new Set(this._jackList);Ol(this.context,(e,t)=>n.has(e)||n.has(t)),this._built?.dispose?.();for(const e of this._cleanups)e();for(const e of this._jackList)e.node.disconnect();for(const e of this._extraNodes)e.disconnect();for(const e of this._signals){try{e.stop()}catch{}e.disconnect()}super.dispose()}};function dM(n){const e=uM(n),t=e.definition;class i extends fM{static type=t.type;static title=t.title;constructor(r,a){super(r,e,a)}static describe(){return structuredClone(e.description)}static async load(r){e.loaded.has(r)||(e.worklet&&await Bl(r,e.worklet.name,e.worklet.source),e.needsOctaves&&t.build&&await Bl(r,Tc,oM),t.load&&await t.load(r),e.loaded.add(r))}}return e.dspSpec&&Object.defineProperty(i,pM,{value:e.dspSpec}),i}const pM=Symbol.for("audiorective.dspSpec");var mM=class extends Error{constructor(n){super(n),this.name="EngineEnvironmentError"}},Eo=class extends Error{constructor(n){super(`${n}'s path latency is unknown: it hasn't appeared in a defineGraph or a connect edge. Place it in a defineGraph — either its own processor's or the engine's — or connect it with processor.connect(...) to make its path latency known.`),this.name="LatencyUnknownError"}};function gM(){if(!(typeof AudioContext<"u"))throw new mM(typeof window>"u"?"createEngine() is client-only: this environment has no AudioContext (a server or build-time render). audiorective does not run under SSR — render the audio subtree client-only (next/dynamic with ssr: false, Astro client:only) so its modules are never evaluated on the server. See the docs guide on server-rendered frameworks.":"createEngine() found no AudioContext constructor in this environment (a DOM without Web Audio, e.g. jsdom). Pass a context explicitly — createEngine(setup, { context }) — or run in a browser.")}const vM=50,_M=500,Hr=5,xM=4e3,MM=400,yM=100,SM=3e4,wM=320,bM=.006,EM=3,TM=.05,AM=.0015,gh=1e3,vh=1.5;function Vr(n){const e=[...n].sort((i,s)=>i-s),t=e.length>>1;return e.length%2?e[t]:(e[t-1]+e[t])/2}var RM=class{context;graphLatency;samples=[];history=[];steps=[];lastContextTime=NaN;lastPerformanceTime=NaN;deviantRun=0;sampler;pending=new Set;constructor(n,e={}){this.context=n,this.graphLatency=e.graphLatency??(()=>0);const t=()=>this.context.state==="running"?this.startSampling():this.stopSampling();n.addEventListener?.("statechange",t),t()}get heard(){return this.heardAt(performance.now())}heardAt(n){return this.outputAt(n)-this.graphLatency()}outputAt(n){const e=this.offset();if(e!==void 0)return e+n/1e3;const t=typeof this.context.outputLatency=="number"?this.context.outputLatency:0;return this.context.currentTime-t+(n-performance.now())/1e3}performanceAt(n){const e=this.offset();if(e!==void 0)return(n+this.graphLatency()-e)*1e3;const t=typeof this.context.outputLatency=="number"?this.context.outputLatency:0;return performance.now()+(n+this.graphLatency()-(this.context.currentTime-t))*1e3}atHeard(n,e){let t;const i=()=>{t!==void 0&&clearTimeout(t),t=void 0,this.pending.delete(i)},s=()=>{const r=this.performanceAt(n)-performance.now();if(r<=vh){i(),e();return}t=setTimeout(s,Math.max(1,r-vh))};return this.pending.add(i),t=setTimeout(s,0),i}watch(n={}){const e=n.since??performance.now();let t;const i=()=>t??this.report(e),s=()=>{t??=this.report(e),this.pending.delete(s)};return this.pending.add(s),{get stable(){return i().stable},get reason(){return i().reason},get stats(){return i().stats},dispose:s}}dispose(){for(const n of[...this.pending])n()}startSampling(){if(this.sampler!==void 0)return;const n=new WeakRef(this),e=setInterval(()=>{const t=n.deref();t?t.offset():clearInterval(e)},vM);e.unref?.(),this.sampler=e}stopSampling(){this.sampler!==void 0&&clearInterval(this.sampler),this.sampler=void 0}report(n){this.offset();const e=performance.now(),t=this.history.filter(m=>m.at>=n),i=this.steps.filter(m=>m.at>=n),s=t[0],r=t[t.length-1],a=s&&r?r.at-s.at:0;let o=0;if(a>=gh){const m=Math.max(1,Math.min(8,t.length>>1)),_=t.slice(0,m),v=t.slice(-m),g=(_h(v.map(M=>M.at))-_h(_.map(M=>M.at)))/1e3;g>0&&(o=Math.abs(Vr(v.map(M=>M.offset))-Vr(_.map(M=>M.offset)))/g)}let l=0;if(t.length>=Hr){const m=t.map(_=>_.offset).sort((_,v)=>_-v);l=m[Math.floor(.9*(m.length-1))]-m[Math.floor(.1*(m.length-1))]}const c=i[i.length-1],u={pairs:t.length,duration:a/1e3,spread:l,step:i.reduce((m,_)=>Math.max(m,_.size),0),slew:o,sinceStep:c?(e-c.at)/1e3:Number.POSITIVE_INFINITY},h=m=>(m*1e3).toFixed(1);let p=!1,f;return this.context.state!=="running"?f=`context is not running (${this.context.state})`:c?f=`stepped ${h(u.step)} ms, ${u.sinceStep.toFixed(1)} s ago`:o>AM?f=`slewing ${h(o)} ms per second`:(p=!0,f=this.samples.length===0?"no output timestamp pair (the map reads currentTime minus outputLatency)":a<gh?`steady so far: no step in ${u.duration.toFixed(1)} s (a slew needs 1 s to show)`:`steady: spread ${h(l)} ms, slew ${h(o)} ms per second over ${u.duration.toFixed(1)} s`),{stable:p,reason:f,stats:u}}offset(){const n=this.context.getOutputTimestamp?.(),e=performance.now();if(n&&typeof n.contextTime=="number"&&typeof n.performanceTime=="number"&&Number.isFinite(n.contextTime)&&Number.isFinite(n.performanceTime)&&n.contextTime>0&&n.performanceTime>0&&(n.contextTime!==this.lastContextTime||n.performanceTime!==this.lastPerformanceTime)&&(this.lastContextTime=n.contextTime,this.lastPerformanceTime=n.performanceTime,this.add({at:e,offset:n.contextTime-n.performanceTime/1e3})),this.samples.length===0)return;const t=this.samples.filter(i=>e-i.at<=_M);return Vr((t.length>=Hr?t:this.samples.slice(-1)).map(i=>i.offset))}add(n){const e=this.samples.slice(-21);if(e.length>=Hr){const r=Vr(e.map(l=>l.offset));Math.abs(n.offset-r)>bM?this.deviantRun++:this.deviantRun=0;const a=Math.abs(n.offset-r),o=a>TM;(this.deviantRun>=EM||o)&&(this.samples=o?[]:this.samples.slice(-2),this.steps.push({at:n.at,size:a}),this.deviantRun=0)}this.samples.push(n);const t=this.history[this.history.length-1];(!t||n.at-t.at>=yM)&&this.history.push(n);const i=n.at-SM;for(;this.history.length>wM||this.history.length>0&&this.history[0].at<i;)this.history.shift();for(;this.steps.length>0&&this.steps[0].at<i;)this.steps.shift();const s=n.at-xM;for(;this.samples.length>MM||this.samples.length>Hr&&this.samples[0].at<s;)this.samples.shift()}};function _h(n){let e=0;for(const t of n)e+=t;return e/n.length}const xh=new WeakMap;function CM(n,e){let t=xh.get(n);return t?e?.graphLatency&&(t.graphLatency=e.graphLatency):(t=new RM(n,e),xh.set(n,t)),t}const PM=["click","keydown","touchstart"];function gd(n){const e=Hs.get(n);if(!e||e.size===0)throw new Eo(n.constructor.name);let t,i=!1;for(const[s,{owner:r,sink:a}]of e){if(!s.reaches(n,a))continue;let o;try{o=s.arrivalOf(a)-s.arrivalOf(n)}catch(u){if(!(u instanceof Sc))throw u;continue}if(o<0)continue;let l;if(r)try{l=o+gd(r)}catch(u){if(!(u instanceof Eo))throw u;continue}else l=o;const c=r===void 0;(t===void 0||c&&!i||c===i&&l>t)&&(t=l,i=c)}if(t===void 0||t<0)throw new Eo(n.constructor.name);return t}var LM=class{_context;_processors=[];_stateCell=tn("suspended");state=Ln(this._stateCell);_waiters=[];_ownsContext;_onStateChange;_cachedPromise=null;_heldSuspended=!1;_disposed=!1;_abortSignal;_onAbort=()=>this.dispose();_stopWatchingConnections;_graphs=[];_keyeds=new Set;_meters=new Set;_time;_graphLatency=new Map;_latencyCell=tn(0);latency=Ln(this._latencyCell);constructor(n,e){n===void 0&&gM(),this._ownsContext=n===void 0,this._context=n??new AudioContext,this._stateCell.value=this._contextState(),this._onStateChange=()=>this._syncState(),this._context.addEventListener("statechange",this._onStateChange);const t={};this._stopWatchingConnections=Xx(this._context,i=>this._recordSolve(t,i)),this._abortSignal=e?.signal,this.time,this._abortSignal?.aborted?this.dispose():this._abortSignal?.addEventListener("abort",this._onAbort,{once:!0})}_contextState(){const n=this._context.state;return n==="running"||n==="closed"?n:"suspended"}_peek(){return Ct(()=>this._stateCell.value)}_syncState(){this._disposed||this._setState(this._contextState())}_rejectWaiters(){this._cachedPromise=null;const n=this._waiters;this._waiters=[];const e=new Error("AudioEngine disposed before it became ready");for(const t of n)t.reject(e)}_setState(n){if(this._stateCell.value=n,n==="closed"&&this._rejectWaiters(),n==="running"){this._cachedPromise=null;const e=this._waiters;this._waiters=[];for(const t of e)t.resolve()}}_recordSolve(n,e){try{this._graphLatency.set(n,e.arrivalOf(this._context.destination))}catch(t){if(!(t instanceof Sc))throw t;this._graphLatency.delete(n)}this._recomputeLatency()}get context(){return this._context}get time(){return this._time??=CM(this._context,{graphLatency:()=>this._latencyCell.value/this._context.sampleRate})}defineGraph(n,e){const t={},i=bc(n,{...e,context:this._context,onSolve:a=>{this._recordSolve(t,a),e?.onSolve?.(a)}}),s={dispose:()=>{i.dispose(),this._graphLatency.delete(t),this._recomputeLatency();const a=this._graphs.indexOf(s);a!==-1&&this._graphs.splice(a,1)},arrivalOf:a=>i.arrivalOf(a),snapshot:()=>i.snapshot(),idOf:a=>i.idOf(a),reaches:(a,o)=>i.reaches(a,o),check:(a,o)=>i.check(a,o),refused:i.refused},r=ss.get(i);return r&&ss.set(s,r),this._graphs.push(s),this._disposed&&s.dispose(),s}_recomputeLatency(){let n=0;for(const e of this._graphLatency.values())e>n&&(n=e);this._latencyCell.value=n}meter(n,e){this._assertLive();const t=iM(this._context,n,e);this._meters.add(t);const i=t.dispose.bind(t);return t.dispose=()=>{this._meters.delete(t),i()},t}resources(){let n=$x(this._context);for(const e of this._graphs)n+=ss.get(e)?.wireCount()??0;return{processors:this._processors.length,edges:n}}keyed(n,e){this._assertLive();const t=tn(new Map);let i=new Map;const s=new Map;let r=!1;const a=f=>{let m=0;for(const _ of this._graphs)m=Math.max(m,ss.get(_)?.busyUntil(f)??0);return m},o=f=>{if(this._context.state==="closed"||a(f)<=this._context.currentTime)return f.dispose();const m=()=>{const _=a(f);this._disposed||this._context.state==="closed"||_<=this._context.currentTime?(s.delete(f),f.dispose()):s.set(f,setTimeout(m,Math.min(50,Math.max(1,(_-this._context.currentTime)*1e3+5))))};s.set(f,setTimeout(m,1))},l=f=>{const m=new Map;for(const g of f){const M=e.key(g);if(m.has(M))throw new Error(`AudioEngine.keyed: two items have the key "${M}"; keys must be unique`);let w=i.get(M);w===void 0&&(w=e.create(g),w instanceof Nn&&this.register(w)),m.set(M,w)}const _=[...i].filter(([g])=>!m.has(g)).map(([,g])=>g),v=m.size===i.size&&[...m].every(([g,M],w)=>[...i][w]?.[0]===g&&i.get(g)===M);i=m,v||(t.value=m);for(const g of _)o(g)};let c,u=!0;const h=Ct(()=>ds(()=>{if(r)return;const f=n();Ct(()=>{try{l(f)}catch(m){if(!u)throw m;c=m}})}));u=!1;const p={get:f=>t.value.get(f),values:()=>[...t.value.values()],dispose:()=>{if(r)return;r=!0,h(),this._keyeds.delete(p);for(const[m,_]of s)clearTimeout(_),m.dispose();s.clear();const f=[...i.values()];i=new Map,t.value=new Map;for(const m of f)m.dispose()}};if(this._keyeds.add(p),c!==void 0)throw p.dispose(),c;return p}getPathLatency(n){return gd(n)}untilReady(){const n=this._peek();return n==="running"?Promise.resolve():n==="closed"?Promise.reject(new Error("AudioEngine disposed before it became ready")):(this._cachedPromise??=new Promise((e,t)=>{this._waiters.push({resolve:e,reject:t})}),this._cachedPromise)}_assertLive(){if(this._disposed)throw new DOMException("AudioEngine is disposed.","InvalidStateError")}async suspend(){this._assertLive(),this._heldSuspended=!0,this._context.state==="running"&&await this._context.suspend(),!(this._disposed||this._peek()==="closed")&&this._setState("suspended")}async resume(){this._assertLive(),this._heldSuspended=!1,this._context.state!=="running"&&await this._context.resume(),!(this._disposed||this._peek()==="closed")&&this._setState("running")}register(n){return this._disposed?n.dispose():this._processors.includes(n)||(this._processors.push(n),kl.add(n,this)),n}unregister(n){const e=this._processors.indexOf(n);return e!==-1&&this._processors.splice(e,1),kl.remove(n,this),n}autoStart(n,e){const t=e?.events??PM;let i=null;const s=()=>{if(i)return;const o=()=>{this._heldSuspended||(r(),this.resume().catch(()=>{}))};for(const l of t)n.addEventListener(l,o);i=()=>{for(const l of t)n.removeEventListener(l,o);i=null}},r=()=>{i?.()},a=ds(()=>{const o=this._stateCell.value;if(o==="closed"){r();return}o!=="running"?s():r()});return()=>{a(),r()}}dispose(){if(this._disposed)return;this._disposed=!0,this._abortSignal?.removeEventListener("abort",this._onAbort),this._stopWatchingConnections();for(const e of[...this._graphs])e.dispose();this._graphs=[],this._graphLatency.clear();for(const e of[...this._keyeds])e.dispose();this._keyeds.clear();for(const e of[...this._meters])e.dispose();this._meters.clear(),this.time.dispose();const n=this._processors;this._processors=[];for(const e of n)e.dispose();this._context.removeEventListener("statechange",this._onStateChange),this._ownsContext&&this._context.state!=="closed"&&this._context.close(),this._setState("closed")}[Symbol.dispose](){this.dispose()}};function DM(n,e){const t=new LM(e?.context,{signal:e?.signal}),i=n(t.context,{defineGraph:(s,r)=>t.defineGraph(s,r)});if("core"in i)throw new Error('createEngine: setup returned reserved key "core"');for(const s of Object.values(i))s instanceof Nn&&t.register(s);return{...i,core:t}}async function NM(n,e){const t=await fetch(e);if(!t.ok)throw new Error(`loadAudioBuffer: failed to fetch ${e} (${t.status})`);const i=await t.arrayBuffer();return n.decodeAudioData(i)}var To=class{segments=[];constructor(n,e){this.param=n,this.initial=e}value(n){const e=this.segments.findLast(t=>t.start<=n);return e?n>=e.end?e.to:e.from+(e.to-e.from)*(n-e.start)/(e.end-e.start):this.initial}write(n,e,t,i){const s=this.value(e),r=this.segments.findLastIndex(a=>a.start<=n);for(r>0&&this.segments.splice(0,r);this.segments.length&&this.segments.at(-1).start>=e;)this.segments.pop();this.segments.push({start:e,end:t,from:s,to:i}),this.param.cancelAndHoldAtTime(e),t===e?this.param.setValueAtTime(i,e):(this.param.setValueAtTime(s,e),this.param.linearRampToValueAtTime(i,t))}freeze(n){this.param.cancelAndHoldAtTime(n),this.segments=this.segments.filter(t=>t.start<n);const e=this.segments.at(-1);e&&e.end>n&&(e.to=this.value(n),e.end=n)}},IM=class{pitch;gain;bend;level;constructor(n,e,t,i){this.source=n,this.output=e,this.destination=t,this.scoredPitch=i}apply(n,e,t){const i=this.source.context,s=i.currentTime,{when:r=s,ramp:a=0,gain:o,gainFactor:l,pitchCents:c}=n,u=Math.max(s,e,r);if(Number.isFinite(r)&&u>=t)return!1;const h=u+a;if(o!==void 0&&l!==void 0)throw new Error("Supply either gain or gainFactor.");const p=l===void 0?o:(this.gain?.value(u)??1)*l;if(c===void 0&&p===void 0||a<0||!Number.isFinite(h)||!Number.isFinite(r)||c!==void 0&&!Number.isFinite(Math.fround(c))||l!==void 0&&(!Number.isFinite(l)||l<0)||p!==void 0&&(!Number.isFinite(Math.fround(p))||p<0))throw new Error("Supply a finite pitchCents or nonnegative gain or gainFactor, finite when and nonnegative ramp seconds.");return c!==void 0&&(this.pitch||(this.scoredPitch?(this.bend=new ConstantSourceNode(i,{offset:0}),this.bend.connect(this.source.detune),this.bend.start(),this.pitch=new To(this.bend.offset,0)):this.pitch=new To(this.source.detune,0)),this.pitch.write(s,u,h,c),h>t&&this.pitch.freeze(t)),p!==void 0&&(this.gain||(this.level=new GainNode(i),this.output.disconnect(this.destination),this.output.connect(this.level).connect(this.destination),this.gain=new To(this.level.gain,1)),this.gain.write(s,u,h,p),h>t&&this.gain.freeze(t)),!0}freeze(n){this.pitch?.freeze(n),this.gain?.freeze(n)}dispose(){this.bend?.stop(),this.bend?.disconnect(),this.level?.disconnect()}};const UM='Sound needs a note name like "C4", an AudioBuffer or a sound factory function.',FM=/^([A-G])([#b]?)(-?\d+)$/,OM={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function vd(n){const e=FM.exec(n);if(!e)return;const t=12*(Number(e[3])+1)+OM[e[1]]+(e[2]==="#"?1:e[2]==="b"?-1:0);return 440*Math.pow(2,(t-69)/12)}function Wl(n){if(typeof n!="function"&&!(typeof n=="string"&&vd(n)!==void 0)&&!(typeof AudioBuffer<"u"&&n instanceof AudioBuffer))throw new Error(UM)}const kM=/^([A-Ga-g])([#b]?)(-?\d+)$/,zM={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function Ao(n){let e;if(typeof n=="number")e=n;else{const t=kM.exec(String(n));t&&(e=12*(Number(t[3])+1)+zM[t[1].toUpperCase()]+(t[2]==="#"?1:t[2]==="b"?-1:0))}if(e===void 0||!Number.isFinite(e)||e<0||e>127)throw new Error('Note needs a MIDI number from 0 to 127 or a note name like "C4".');return e}const Mh=n=>typeof n=="object"&&n!==null&&typeof n.start=="function"&&typeof n.stop=="function",yh=.5,BM=.004,GM=.05,HM=.02;function Sh(n,e,t,i){n.setValueAtTime(i+e[0].value,t);for(const s of e)s.time>0&&n.linearRampToValueAtTime(i+s.value,t+s.time)}function VM(n,e,t,i){const s=(t.detune??0)!==0||!!t.expression?.pitch?.length,r=!!t.expression?.gain?.length,a=u=>{if(!r)return u;const h=new GainNode(n,{gain:0});return Sh(h.gain,t.expression.gain,t.when,0),u.connect(h),h},o=u=>{s&&Sh(u.detune,t.expression?.pitch?.length?t.expression.pitch:[{time:0,value:0}],t.when,t.detune??0)};if(typeof e=="string"){const u=new OscillatorNode(n,{type:"triangle",frequency:vd(e)*2**(t.pitch/12)});o(u);const h=new GainNode(n);u.connect(h);const{when:p}=t,f=a(h);if(h.gain.setValueAtTime(0,p),h.gain.linearRampToValueAtTime(yh,p+BM),!Number.isFinite(t.duration))return{output:f,sources:[u],own:void 0};const m=Math.max(t.duration,GM);return h.gain.exponentialRampToValueAtTime(Math.max(yh*.001,1e-5),p+m),h.gain.setValueAtTime(0,p+m+1e-4),{output:f,sources:[u],own:m+HM}}if(typeof e!="function"){const u=2**(t.pitch/12),h=new AudioBufferSourceNode(n,{buffer:e,playbackRate:u});return o(h),i.loop?(h.loop=!0,i.loop.start!==void 0&&(h.loopStart=i.loop.start),i.loop.end!==void 0&&(h.loopEnd=i.loop.end),{output:a(h),sources:[h],own:void 0,start:[i.offset,void 0]}):{output:a(h),sources:[h],own:void 0,start:[i.offset,i.span]}}const l=e(n,t);if(Mh(l))return{output:l,sources:[l],own:void 0};const c=l;if(c&&typeof c=="object"&&c.output instanceof AudioNode&&Array.isArray(c.sources)&&c.sources.length>0&&c.sources.every(Mh)){if(c.duration!==void 0&&(!Number.isFinite(c.duration)||c.duration<0))throw new Error("Sound factory duration needs finite seconds from 0.");return{output:c.output,sources:c.sources,own:c.duration}}throw new Error("Sound factory needs to return an AudioScheduledSourceNode or { output, sources } with at least one source.")}var WM=class{note;when;state=tn(!0);playing=Ln(this.state);begun=tn(!0);started=Ln(this.begun);gain;output;sources;velocity;release;onFree;startTimer;freed=!1;context;limit;heldEnd=1/0;explicit=null;open=0;done=!1;live;express;constructor(n,e,t,i,s,r){const a=r.hold??!0;this.onFree=r.onFree,this.context=n,this.note=r.note??null,this.when=i.when,this.release=s,this.velocity=i.velocity;const{output:o,sources:l,own:c,start:u}=VM(n,e,i,{offset:r.offset??0,span:r.span,loop:r.loop?{start:r.loopStart,end:r.loopEnd}:void 0});this.output=o,this.sources=l,this.limit=c===void 0?1/0:i.when+c,this.gain=new GainNode(n,{gain:i.velocity}),o.connect(this.gain),this.gain.connect(t),u&&(this.express=h=>{if(this.done||n.state==="closed")return!1;const p=Math.min(this.heldEnd,this.explicit??1/0);return n.currentTime>=p?!1:(this.live??=new IM(l[0],o,this.gain,!!(i.detune||i.expression?.pitch?.length)),this.live.apply(h,i.when,p))}),i.when>n.currentTime&&(this.begun.value=!1,this.awaitStart()),this.open=l.length;for(const h of l)h.addEventListener("ended",()=>this.ended(),{once:!0}),u&&h instanceof AudioBufferSourceNode?h.start(i.when,u[0],u[1]):h.start(i.when);if(c!==void 0)for(const h of l)h.stop(i.when+c);else(!u||r.loop)&&a&&Number.isFinite(i.duration)&&(this.heldEnd=i.when+Math.max(0,i.duration),this.fade())}fade(){const n=Math.min(this.heldEnd,this.explicit??1/0);if(!Number.isFinite(n))return;this.live?.freeze(n);const{gain:e}=this.gain;e.cancelScheduledValues(0),e.setValueAtTime(this.velocity,n);const t=Math.max(0,this.release());e.linearRampToValueAtTime(0,n+t);for(const i of this.sources)try{i.stop(Math.min(n+t,this.limit))}catch{}}awaitStart(){const n=Math.max(1,Math.ceil((this.when-this.context.currentTime)*1e3));this.startTimer=setTimeout(()=>{this.startTimer=void 0,!this.done&&(this.context.currentTime>=this.when?this.begun.value=!0:this.awaitStart())},n)}stop(n){if(this.done)return;const e=this.context.currentTime;if(this.explicit!==null&&this.explicit<=e)return;const t=Math.max(n??e,e);if(this.explicit=t,t<=this.when){for(const i of this.sources)try{i.stop(t)}catch{}this.cleanup(),this.finish();return}this.fade(),t<=e&&this.finish()}ended(){--this.open>0||(this.cleanup(),this.finish())}cleanup(){this.output.disconnect(),this.gain.disconnect(),!this.freed&&(this.freed=!0,this.live?.dispose(),this.onFree?.())}finish(){this.done||(this.done=!0,this.startTimer!==void 0&&clearTimeout(this.startTimer),this.startTimer=void 0,this.state.value=!1)}};function qM(n,e,t,i,s={}){if(Wl(e),!Number.isFinite(i.when))throw new Error("Sound hit needs a finite time in seconds.");if(!Number.isFinite(i.velocity))throw new Error("Sound hit needs a velocity from 0 to 1.");if(!Number.isFinite(i.pitch))throw new Error("Sound hit needs finite semitones for pitch.");if(i.detune!==void 0&&!Number.isFinite(i.detune))throw new Error("Sound hit needs finite cents for detune.");for(const l of[i.expression?.pitch,i.expression?.gain,i.expression?.timbre])if(l!==void 0&&!(Array.isArray(l)&&l.every(c=>Number.isFinite(c?.time)&&c.time>=0&&Number.isFinite(c?.value))))throw new Error("Sound hit needs expression curves of finite points with times from 0.");for(const l of[s.offset,s.span])if(l!==void 0&&(!Number.isFinite(l)||l<0))throw new Error("Sound hit needs finite seconds from 0 for offset and duration.");for(const l of[s.loopStart,s.loopEnd])if(l!==void 0&&(!Number.isFinite(l)||l<0))throw new Error("Sound hit needs finite seconds from 0 for loopStart and loopEnd.");const r=s.release,a=typeof r=="function"?r:()=>r??.005,o=Math.max(i.when,n.currentTime);return new WM(n,e,t,{...i,when:o,velocity:Math.min(1,Math.max(0,i.velocity))},a,s)}var XM=class extends Nn{appliesExpression=!0;_output;_active;_held;_sound;_rootNote;_lowNote;_highNote;_polyphony;_steal;_signal;_onAbort=()=>this.dispose();_voices=[];_sustained=new Set;_released=new WeakMap;_closed=!1;constructor(n,e={}){const t=new GainNode(n,{gain:e.volume??1}),i=tn(0),s=tn([]);super(n,({param:r})=>({params:{volume:r({default:e.volume??1,bind:t.gain,min:0,max:1}),release:r({default:Math.max(0,e.release??.005),min:0}),sustain:r({default:!1})},cells:{activeVoices:Ln(i),heldNotes:Ln(s)}})),e.sound!==void 0&&Wl(e.sound),this._output=t,this._active=i,this._held=s,this._sound=tn(e.sound??null),this._rootNote=e.rootNote!==void 0?Ao(e.rootNote):60,this._lowNote=e.lowNote??0,this._highNote=e.highNote??127,this._polyphony=Math.max(1,e.polyphony??32),this._steal=e.steal??"oldest",this.effect(()=>{this.params.sustain.value||Ct(()=>this.releaseSustained())}),this._signal=e.signal,this._signal&&(this._signal.aborted?this.dispose():this._signal.addEventListener("abort",this._onAbort,{once:!0}))}get output(){return this._output}get sound(){return this._sound.value}set sound(n){n!==null&&Wl(n),this._sound.value=n}trigger(n={}){return this.start(null,n.pitch??0,n)}noteOn(n,e={}){const t=Ao(n);return t<this._lowNote||t>this._highNote?null:this.start(t,t-this._rootNote+(e.pitch??0),e)}releaseSustained(){for(const n of[...this._sustained])this._sustained.delete(n),this._released.set(n,this.context.currentTime),n.stop()}noteOff(n,e){const t=Ao(n),i=e??this.context.currentTime,s=Ct(()=>this.params.sustain.value);for(const r of[...this._voices]){if(r.note!==t||this._sustained.has(r))continue;const a=this._released.get(r);if(a!==void 0){i<a&&(this._released.set(r,i),r.stop(i));continue}r.when>i||(s?this._sustained.add(r):(this._released.set(r,i),r.stop(e)))}}stopAll(n){for(const e of[...this._voices])e.stop(n)}dispose(){if(!this._closed){this._closed=!0,this._signal?.removeEventListener("abort",this._onAbort);for(const n of[...this._voices])n.stop();this._output.disconnect(),super.dispose()}}publish(){const n=this._voices.filter(t=>Ct(()=>t.started.value&&t.playing.value)),e=[...new Set(n.map(t=>t.note).filter(t=>t!==null))].sort((t,i)=>t-i);Il(()=>{this._active.value=n.length;const t=Ct(()=>this._held.value);(t.length!==e.length||t.some((i,s)=>i!==e[s]))&&(this._held.value=e)})}start(n,e,t){if(this._closed)throw new Error("Sampler is disposed.");const i=Ct(()=>this._sound.value);if(!i)return null;let s;if(this._voices.length>=this._polyphony){if(this._steal==="none")return null;s=this._voices[0]}const r=qM(this.context,i,this._output,{when:t.when??this.context.currentTime,velocity:t.velocity??1,pitch:e,duration:t.duration??1/0,...t.detune?{detune:t.detune}:{},...t.expression?{expression:t.expression}:{}},{release:()=>Ct(()=>this.params.release.value),note:n,offset:t.offset,span:t.duration,loop:t.loop,loopStart:t.loopStart,loopEnd:t.loopEnd});return Il(()=>{s&&this._voices.shift(),this._voices.push(r),r.started.subscribe(()=>this.publish());const a=r.playing.subscribe(o=>{if(o)return;a();const l=this._voices.indexOf(r);l!==-1&&this._voices.splice(l,1),this._sustained.delete(r),this.publish()});s?.stop(),this.publish()}),r}},$M=class extends Nn{_output;_baseRate;_playing;_source=null;constructor(n,e={}){const t=new GainNode(n,{gain:e.volume??1}),i=tn(!1),s={};super(n,({param:r,schedulableParam:a})=>({params:{volume:r({default:e.volume??1,bind:t.gain,min:0,max:1}),rate:a({default:e.playbackRate??1}),buffer:r({default:e.buffer??null}),loop:r({default:e.loop??!1,bind:{set:o=>s.player?._applyLoop(o)}}),loopStart:r({default:e.loopStart??0,bind:{set:o=>s.player?._applyLoopStart(o)}}),loopEnd:r({default:e.loopEnd??0,bind:{set:o=>s.player?._applyLoopEnd(o)}})},cells:{isPlaying:Ln(i)}})),s.player=this,this._playing=i,this._output=t,this._baseRate=e.playbackRate??1}get output(){return this._output}get buffer(){return this.params.buffer.value}set buffer(n){this.params.buffer.value=n}start(n=this.context.currentTime,e=0){const{buffer:t,loop:i,loopStart:s,loopEnd:r}=Ct(()=>({buffer:this.params.buffer.value,loop:this.params.loop.value,loopStart:this.params.loopStart.value,loopEnd:this.params.loopEnd.value}));if(this._source||!t)return;const a=new AudioBufferSourceNode(this.context,{buffer:t,loop:i,playbackRate:this._baseRate});i&&(a.loopStart=s,a.loopEnd=r||t.duration),a.connect(this._output),a.onended=()=>{a===this._source&&this._finish()},this.params.rate.rebind(a.playbackRate,{reassert:!1}),this.params.rate.value=this._baseRate,a.start(n,e),this._source=a,this._playing.value=!0}stop(n){const e=this._source;if(e){if(n!=null&&n>this.context.currentTime){try{e.stop(n)}catch{}return}this._source=null;try{e.stop()}catch{}e.disconnect(),this._playing.value=!1}}get loop(){return this.params.loop.value}set loop(n){this.params.loop.value=n}get loopStart(){return this.params.loopStart.value}set loopStart(n){this.params.loopStart.value=n}get loopEnd(){return this.params.loopEnd.value}set loopEnd(n){this.params.loopEnd.value=n}_applyLoop(n){if(this._source&&(this._source.loop=n,n)){const{loopStart:e,loopEnd:t}=Ct(()=>({loopStart:this.params.loopStart.value,loopEnd:this.params.loopEnd.value}));this._source.loopStart=e,this._source.loopEnd=t||Ct(()=>this.params.buffer.value)?.duration||0}}_applyLoopStart(n){this._source&&(this._source.loopStart=n)}_applyLoopEnd(n){this._source&&(this._source.loopEnd=n||Ct(()=>this.params.buffer.value)?.duration||0)}dispose(){this.stop(),this._output.disconnect(),super.dispose()}_finish(){this._source?.disconnect(),this._source=null,this._playing.value=!1}};dM({type:"voice-mix",title:"Voice mix",description:"Sums the voices of a voices input into a stereo pair, spread across the stereo field.",params:{level:ph.number({label:"Level",default:1,min:0,max:2,unit:"x"}),spread:ph.number({label:"Spread",default:0,min:0,max:1,unit:"%"})},jacks:{in:mo.audioIn({label:"In",description:"The voices to fold down.",voices:!0}),left:mo.audioOut({label:"Left"}),right:mo.audioOut({label:"Right"})},build:({context:n,jacks:e,params:t,signals:i,voices:s,sum:r})=>{const a=new GainNode(n,{gain:0}),o=new GainNode(n,{gain:0});i.level.connect(a.gain),i.level.connect(o.gain),a.connect(e.left),o.connect(e.right);const l=[a,o];let c=()=>{};if(s===1){const u=r(e.in);u.connect(a),u.connect(o)}else{const u=new ChannelSplitterNode(n,{numberOfOutputs:s});e.in.connect(u);const h=[],p=[];for(let f=0;f<s;f++){const m=new GainNode(n),_=new GainNode(n);u.connect(m,f,0),u.connect(_,f,0),m.connect(a),_.connect(o),h.push(m),p.push(_)}l.push(u,...h,...p),c=t.spread.subscribe(f=>{for(let m=0;m<s;m++){const _=f*(2*m/(s-1)-1);h[m].gain.value=Math.min(1,1-_),p[m].gain.value=Math.min(1,1+_)}},{immediate:!0})}return{dispose:()=>{c();for(const u of l)u.disconnect()}}}});const Ee={begin:0,gather:27.5,soften:29.5,light:45,surge:64,black:65.3,glass:67.5,handLight:69.8,shake:98.4,flake:113.5,shakeAgain:120,rise:124,turn:127,chamber:129},YM=[3.849,9.519,15.188,20.857,26.526],KM=[98.4,100.25,102.1,103.95,120,120.8,121.6,122.4,124],ZM=.1,JM=128.52,Yt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Vt=(n,e,t)=>n+(e-n)*t,fn=n=>{const e=Yt(n);return e*e*(3-2*e)},Is=(n,e,t)=>fn((n-e)/t),wh=(n,e,t)=>n<e?0:(1-Yt((n-e)/t))**2;function Jt(n,e){if(n<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(n<e[t][0])return Vt(e[t-1][1],e[t][1],fn((n-e[t-1][0])/(e[t][0]-e[t-1][0])));return e[e.length-1][1]}const QM=n=>`./sounds/${n}.mp3`,kn=n=>10**(n/20),vn=DM((n,{defineGraph:e})=>{const t=new $M(n),i=(g,M=.02,w=1)=>new XM(n,{volume:Math.min(1,g),release:M,polyphony:w,steal:"none"}),s=i(1),r=i(1),a=i(1,.02,3),o=i(1),l=new GainNode(n,{gain:kn(15)}),c=Array.from({length:10},()=>i(kn(-5),.02,3)),u=Array.from({length:3},()=>i(kn(-10),1.5)),h={crack:Array.from({length:8},()=>i(kn(-7),.02,2)),break:Array.from({length:6},()=>i(kn(-5),.05,2)),water:Array.from({length:8},()=>i(kn(-9),.05,2)),shatter:Array.from({length:3},()=>i(kn(-1),.1,1))},p=(g,M,w=.05)=>Array.from({length:g},()=>i(kn(M),w,3)),f={knock:p(8,-9),litter:p(5,-11),creak:p(6,-7),ripple:p(8,-9),swirl:p(5,-9),breath:p(5,-8),stone:p(8,-7)},m=i(0,.3),_=i(kn(-5),.5),v=i(kn(-9),.6);for(const g of[t,s,r,a,...c,...u,...Object.values(h).flat(),...Object.values(f).flat(),_,v,m])g.output.connect(n.destination);return o.output.connect(l).connect(n.destination),{song:t,pull:s,letGo:r,fly:a,roll:o,hits:c,hum:u,glass:h,hand:f,charge:_,field:v,rustle:m}});let ql=null,Xl=0;async function jM(n){const{song:e,pull:t,letGo:i,fly:s,roll:r,hits:a,hum:o,glass:l,hand:c,charge:u,field:h,rustle:p}=vn,f=[["bgm",_=>e.buffer=_],["mask_pull",_=>t.sound=_],["mask_release",_=>i.sound=_],["ball_fly2",_=>s.sound=_],["ball_roll",_=>r.sound=_],...a.map((_,v)=>[`collide/${v+1}`,g=>_.sound=g]),...o.map((_,v)=>[`light${v+1}`,g=>_.sound=g]),...Object.entries(l).flatMap(([_,v])=>v.map((g,M)=>[`glass/${_}${M+1}`,w=>g.sound=w])),...Object.entries(c).flatMap(([_,v])=>v.map((g,M)=>[`hand/${_}${M+1}`,w=>g.sound=w])),["hand/charge",_=>u.sound=_],["hand/field",_=>h.sound=_],["hand/rustle",_=>p.sound=_]];let m=0;await Promise.all(f.map(async([_,v])=>{try{v(await NM(vn.core.context,QM(_)))}catch(g){if(_==="bgm")throw g;console.warn(`no sound for ${_}`,g)}n(++m,f.length)}))}async function _d(n=0){await vn.core.resume(),vn.song.stop();const e=vn.core.context.currentTime+.03;n<JM&&vn.song.start(e,n),ql=e,Xl=n}function xd(){return ql===null?0:Math.max(Xl,Xl+vn.core.time.heard-ql)}const bh=new Map;function an(n,e=1,t=0){let i=Math.floor(Math.random()*(n.length-1));i>=(bh.get(n)??n.length)&&i++,bh.set(n,i),n[i].trigger({velocity:e,pitch:t})}function Wr(n){n.cells.activeVoices.value===0&&n.trigger()}const nn=`
float h31(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 h33(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vnoise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + 1.), f.x), f.y), f.z); }
// slope of the noise, taken in her own space, so that relief has no pixel steps in it
vec3 dnoise(vec3 p) { const vec2 e = vec2(.06, 0.); return vec3(vnoise(p + e.xyy) - vnoise(p - e.xyy), vnoise(p + e.yxy) - vnoise(p - e.yxy), vnoise(p + e.yyx) - vnoise(p - e.yyx)) / .12; }
float fbm3(vec3 p) { return .54 * vnoise(p) + .28 * vnoise(p * 2.03 + 11.7) + .15 * vnoise(p * 4.1 + 23.); }
float fbm(vec3 p) { float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= .5; } return s; }
`,vi=`
uniform float uHaze, uWorldTime; uniform vec3 uBack; // the way from her to the light behind her
vec3 studio(vec3 d, float r) { // soft lights in a dark violet room
  float s = .02 + r * .55; vec3 c = mix(vec3(.010, .008, .026), vec3(.10, .08, .22), smoothstep(-.6, .9, d.y)) * (1. + r);
  float top = smoothstep(.62 - s, .62 + s, d.y) * smoothstep(-.75 - s, -.2 + s, d.z + .55); c += vec3(3.4, 3.1, 4.6) * top;
  float left = smoothstep(.55 + s, .28 - s, abs(d.y - .12)) * smoothstep(.80 - s, .90 + s, -d.x); c += vec3(1.25, .75, 2.9) * left;
  float right = smoothstep(.62 + s, .40 - s, abs(d.y - .05)) * smoothstep(.86 - s, .93 + s, d.x + d.z * .12); c += vec3(1.0, 1.7, 3.2) * right;
  float strip = smoothstep(.055 + s, .030 - s * .3, abs(d.x - .34)) * smoothstep(.75, .55, abs(d.y - .1)) * smoothstep(.1, .5, d.z); c += vec3(2.6, 2.3, 3.4) * strip * (1. - r);
  return c;
}
vec3 haze(vec3 d) { // backlit: hot behind her, deep violet at the edge of the picture
  float k = max(dot(d, uBack), 0.), a = atan(d.x, -d.z + 1e-4);
  float veil = fbm(d * vec3(2.1, 1.2, 2.1) + vec3(0., -uWorldTime * .025, uWorldTime * .012) + .8 * fbm(d * 3.3 + 7.)); float smoke = .45 + 1.1 * smoothstep(.28, .74, veil);
  vec3 c = vec3(.016, .010, .050) + vec3(.075, .046, .190) * smoothstep(-.7, .9, d.y) * smoke;
  c += (vec3(.17, .115, .36) * pow(k, 4.) + vec3(.34, .26, .58) * pow(k, 16.) + vec3(.40, .34, .52) * pow(k, 70.)) * (.62 + .38 * smoke);
  float shaft = .5 + .5 * sin(a * 9. + sin(a * 4. + uWorldTime * .05) * 2.); c += vec3(.40, .31, .66) * pow(shaft, 3.) * smoothstep(.05, .95, d.y) * (.35 + .65 * k);
  return c;
}
vec3 world(vec3 d, float r) { vec3 night = studio(d, r); vec3 day = haze(d) + studio(d, r) * .28; return mix(night, day, uHaze); }
`,Eh=[["IN EVERY AGE WE CARVED A FACE","TO HOLD THE THINGS WE CHOSE TO TRUST,","FROM PRIMAL ROOT TO POST-TECH GRACE —","SHE ROSE FROM US, RETURNS TO DUST.","AND IF YOU ASK WHAT FUTURES GLEAM:","ONLY THE SAME RETURNING DREAM."],["FROM PRIMAL ROOT TO POST-TECH LIGHT","WE SHAPED HER FACE TO LEAD OUR FLIGHT,","AND ALL THE FUTURES WE PURSUE","ARE VISIONS DREAMING US ANEW."],["WHAT COMES NEXT? THE STONE REPLIES:","ANOTHER FACE, ANOTHER RISE —","FOR EVERY AGE MUST DREAM HER TRUE,","THE OLDEST VISION, EVER NEW."]],ey="https://www.facebook.com/events/1852794901530594/",ty=new O(-20,6,6),Th=(n,e)=>n.line===0&&e%2===0?1:0,Ah=12,ny=10,Ro=new O(400,280,400),Md='600 %px "Gelasio", Georgia, serif';function iy(n){const e=document.createElement("canvas");e.width=256,e.height=1024;const t=e.getContext("2d"),i=n.replace(/[—:;,.?]/g,"").split(/\s+/).filter(Boolean),s=874/i.length;t.textAlign="center",t.textBaseline="middle",t.fillStyle="#fff",i.forEach((a,o)=>{let l=Math.min(62,s*.74);do t.font=Md.replace("%",String(l));while(t.measureText(a).width>214&&--l>20);t.fillText(a,128,75+s*(o+.5))});const r=new vf(e);return r.anisotropy=8,r}function sy(n){const e=document.createElement("canvas");e.width=e.height=2048;const t=e.getContext("2d");let i=100;do t.font=Md.replace("%",String(i));while(Math.max(...n.map(r=>t.measureText(r).width))>1780&&--i>40);t.textAlign="center",t.textBaseline="middle",t.fillStyle="#fff",n.forEach((r,a)=>t.fillText(r,1024,1024+(a-(n.length-1)/2)*i*1.9));const s=new vf(e);return s.anisotropy=8,s}const ry="varying vec2 vUv; uniform sampler2D uMap; uniform float uShow, uHeat; void main() { float core = texture2D(uMap, vUv).r, glow = 0.; for (int i = 1; i < 5; i++) glow += textureLod(uMap, vUv, float(i) + 1.2).r * .32; vec3 c = vec3(1.05, .95, 1.5) * core * (1.05 + uHeat * .8) + vec3(.42, .26, 1.15) * glow * (.30 + uHeat * .5); gl_FragColor = vec4(c * uShow, 1.); }";class ay{group=new Hn;portrait;poem=Eh[Math.floor(Math.random()*Eh.length)];charms=[];lines=[];ceiling;completed=-1;read=0;facing=0;near=!1;get reading(){return this.completed>=0}last=0;lamps=Array.from({length:12},()=>new ut);touches=Array.from({length:5},()=>new ut);marks=0;touch(e){this.touches[this.marks++%5].set(e.x,e.y,e.z,1)}wall;constructor(e,t,i){for(const r of[e,t])r.wrapS=r.wrapT=cs,r.anisotropy=16;this.wall=new yt({uniforms:{uStone:{value:e},uSlope:{value:t},uLamps:{value:this.lamps},uTouch:{value:this.touches},uTime:{value:0},uShow:{value:1},uPoem:{value:0}},side:qt,vertexShader:"varying vec3 vP, vN; void main() { vP = position; vN = -normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vP, vN; uniform sampler2D uStone, uSlope; uniform vec4 uLamps[12], uTouch[5]; uniform float uTime, uShow, uPoem; ${nn}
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
          gl_FragColor = vec4(col * uShow, 1.); }`.replace("SIZE_","vec3(400., 280., 400.)")});const s=new Mt(new _s(Ro.x,Ro.y,Ro.z),this.wall);i.colorSpace=Qt,this.portrait=new Mt(new rr(8,64,48),new yt({uniforms:{uMap:{value:i},uTime:{value:0},uShow:{value:1},uSeen:{value:0}},vertexShader:"varying vec2 vUv; varying vec3 vN, vW; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec2 vUv; varying vec3 vN, vW; uniform sampler2D uMap; uniform float uTime, uShow, uSeen; ${nn} void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); float f = pow(1. - max(dot(n, v), 0.), 2.6); vec3 smoke = mix(vec3(.05, .03, .12), vec3(.42, .32, .80), smoothstep(.3, .75, fbm(n * 1.6 + vec3(0., -uTime * .12, uTime * .05)))); vec2 q = vUv + (n.xy - v.xy) * .035; vec3 pic = texture2D(uMap, q).rgb; pic = mix(vec3(dot(pic, vec3(.3, .6, .1))) * vec3(.92, .82, 1.18), pic, .55); vec3 c = mix(smoke, pic * .85, uSeen * smoothstep(.0, .35, uSeen + fbm(n * 3.) - .5)) * (1.15 - .35 * f) + vec3(.55, .40, 1.15) * f * 1.5; vec3 h = normalize(normalize(vec3(-.35, .86, .5)) + v); c += vec3(.8, .75, 1.) * pow(max(dot(n, h), 0.), 120.) * 1.2; gl_FragColor = vec4(c * uShow, 1.); }`})),this.portrait.position.set(0,52,0),this.group.add(s,this.portrait),this.write(),this.group.visible=!1}letters(e){return new yt({transparent:!0,depthWrite:!1,side:Zt,blending:ls,uniforms:{uMap:{value:e},uShow:{value:0},uHeat:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:ry})}write(){const e=this.poem.length;this.lines=this.poem.map(()=>({caught:!1,since:0})),this.poem.forEach((t,i)=>{const s=iy(t);for(let r=0;r<2;r++){const a=i*2+r,o=new Mt(new si(9,36),this.letters(s));this.group.add(o),this.charms.push({mesh:o,line:i,clock:5.5,caught:!1,pin:0,hush:0,w:[.13+a%5*.05,.11+a%4*.055,.15+a%3*.047],a:[70+a%3*26,52+a%4*16,70+(a+1)%3*26],p:[a*2.39,a*1.71,a*3.11],seat:new O((i-(e-1)/2)*32,112,0)})}}),this.ceiling=new Mt(new si(250,250),this.letters(sy(this.poem))),this.ceiling.rotation.x=Math.PI/2,this.ceiling.position.y=137,this.group.add(this.ceiling)}get free(){return this.charms.filter(e=>!e.caught&&e.hush<.5).map(e=>e.mesh)}pin(e,t){const i=this.charms.find(s=>s.mesh===e);!i||this.lines[i.line].caught||(this.lines[i.line]={caught:!0,since:t},i.caught=!0,this.lines.every(s=>s.caught)&&(this.completed=t))}gather(e){this.completed>=0||(this.lines.forEach(t=>{t.caught=!0,t.since=e}),this.charms.forEach((t,i)=>t.caught=i%2===0),this.completed=e)}update(e,t){const i=Math.min(.05,Math.max(0,e-this.last)),s=i*60,r=u=>u*u*(3-2*u);this.last=e;for(const u of this.touches)u.w*=Math.exp(-1.5*i);this.completed>=0&&e-this.completed>ny?(this.lines.forEach(u=>u.caught=!1),this.charms.forEach(u=>u.caught=!1),this.completed=-1):this.completed<0&&this.lines.forEach((u,h)=>{u.caught&&e-u.since>Ah&&(u.caught=!1,this.charms.forEach(p=>{p.line===h&&(p.caught=!1)}))});const a=this.completed>=0;this.read=Math.min(1,Math.max(0,this.read+(a?.012:-.012)*s));const o=r(this.read),l=1+1.6*(this.lines.filter(u=>u.caught).length/this.lines.length);this.charms.forEach((u,h)=>{const p=this.lines[u.line];u.pin=Math.min(1,Math.max(0,u.pin+(u.caught?.03:-.055)*s)),u.hush=Math.min(1,Math.max(0,u.hush+(p.caught&&!u.caught?.05:-.05)*s)),u.clock+=i*l;const f=r(u.pin),m=(S,A)=>(Math.sin(u.clock*u.w[S]+u.p[S])+.45*Math.sin(u.clock*u.w[S]*A+u.p[S]*1.7))*u.a[S]*.72;u.mesh.position.set(m(0,2.33),28+m(1,2.1),m(2,2.61)).lerp(ty,Th(u,h)*(1-Math.min(1,Math.max(0,(e-143)/8)))).lerp(u.seat,f),u.mesh.lookAt(t.position),u.mesh.scale.setScalar(1+.5*Th(u,h)*(1-Math.min(1,Math.max(0,(e-143)/8)))),u.mesh.rotateZ(Math.sin(e*.45+h*1.7)*.1*(1-f));const _=.62+.3*Math.sin(e*.5+h*1.7),v=Ah-(e-p.since),g=u.line===0&&h%2===0,M=Math.min(1,Math.max(0,(e-(g?130.2:139.5+h*.7))/2.5));let w=(_+(1.25-_)*f)*(g?1.15:Vt(.42,.8,Math.min(1,Math.max(0,(e-150)/10))))*M*(1-u.hush)*(1-o);u.caught&&!a&&v<3&&(w*=.55+.45*Math.sin(e*9)),u.mesh.material.uniforms.uShow.value=w,u.mesh.material.uniforms.uHeat.value=f,h<11&&this.lamps[h+1].set(u.mesh.position.x,u.mesh.position.y,u.mesh.position.z,.72*w)});for(let u=this.charms.length+1;u<12;u++)this.lamps[u].w=0;this.lamps[0].set(0,52,0,1.75+.12*Math.sin(e*.8)),this.read<=.02&&(this.facing=Math.atan2(t.position.x,t.position.z),this.ceiling.quaternion.setFromAxisAngle(new O(0,1,0),this.facing).multiply(new Lt().setFromAxisAngle(new O(1,0,0),Math.PI/2)),this.ceiling.position.set(-Math.sin(this.facing)*62,137,-Math.cos(this.facing)*62)),this.ceiling.material.uniforms.uShow.value=o*.85,this.ceiling.material.uniforms.uHeat.value=.4,this.portrait.lookAt(t.position),this.portrait.rotateX(-.36),this.portrait.rotateY(-1.06+.1*Math.sin(e*.3)),this.wall.uniforms.uTime.value=e;const c=this.portrait.material.uniforms;c.uTime.value=e,c.uSeen.value+=((this.near||e>146?1:0)-c.uSeen.value)*Math.min(1,i*1.6)}}const oy=`
attribute vec3 aRest; attribute vec4 aInfo;
attribute float aShard; uniform highp sampler2D uPieces; varying vec2 vShard; uniform float uLid, uTime, uPixel;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI;
${nn}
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
}`,ly=`
const vec2 EYE_L = vec2(-6.2, 9.15), EYE_R = vec2(5.85, 8.75);
uniform vec4 uBass; uniform highp sampler2D uMap; varying vec2 vShard; uniform float uShut, uLid, uCrack, uWhole; uniform float uMetal, uTime, uFlash, uAlpha, uCarved, uInner, uSeen, uField; uniform vec3 uHandLight; uniform vec2 uGaze; uniform vec3 uHandColor, uKey, uFill, uForestDim;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI; uniform float uWarm, uDusk; uniform sampler2D uCap, uGrain, uCarve, uBehind; uniform vec2 uScreen; uniform mat3 normalMatrix;
${nn}
${vi}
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
  vec3 toW = vec3(0.); vec3 wn, wv = normalize(cameraPosition - vW);
  mat3 iv = transpose(mat3(viewMatrix));
  vec3 col = vec3(0.); float alpha = 1., neck_ = 1.;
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
      float H[4]; for (int i = 0; i < 4; i++) { vec3 q = vR + (i == 1 ? vec3(.07, 0., 0.) : i == 2 ? vec3(0., .07, 0.) : i == 3 ? vec3(0., 0., .07) : vec3(0.)); float sw = fbm3(q * .11 + vec3(0., -uTime * .045, uTime * .02)), rn = fbm3(q * vec3(.20, .085, .20) + vec3(3., uTime * .09, 0.) + sw * 1.4); float e = rn + (sw - .5) * .35 - mix(.86, .30, uMetal); H[i] = .55 * smoothstep(-.01, .085, e) + rn * 1.5; if (i == 0) { edge = e; run = rn; } }
      mp = vec3(H[1] - H[0], H[2] - H[0], H[3] - H[0]) / .07; }
    float torn_ = 0., rift = 9.;
    if (AGE == 2) { // the triangle belongs to several pieces: here it is cut along the line where they meet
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
    if (inner) { // the head within: a dark bronze that has never been touched
      vec3 dg = dnoise(vR * 2.6) * .022, bn = normalize(n - normalMatrix * (dg - on * dot(dg, on))); float seam_ = 0.;
      if (vR.z > 9.) { vec2 q = vR.xy - (vR.x > 0. ? EYE_R : EYE_L) - vec2(0., -1.9); float bag = exp(-pow(length(q / vec2(3.4, 1.7)), 4.)); bn = normalize(mix(bn, normalMatrix * normalize(vec3(q.x * .10 + (vR.x > 0. ? .25 : -.25), .10, 1.)), bag * .62)); ao = mix(ao, 1., bag * .6); }
      if (uShut > .001 && vR.z > 10.) { // the lids: a smooth cover over the carved eye, with the lashes lying in a dark line
        vec2 q = vR.xy - (vR.x > 0. ? EYE_R : EYE_L); float ex = q.x / 2.85, arch = max(1. - ex * ex, 0.), up_ = 1.5 * arch + .25, low = -1.45 * arch, sh = clamp(uShut + (vR.x > 0. ? .05 : 0.) * uShut * (1. - uShut) * 2., 0., 1.), edge_ = mix(up_, low, sh), on_ = smoothstep(1.04, .90, abs(ex)) * smoothstep(edge_ - .05, edge_ + .05, q.y) * smoothstep(up_ + .75, up_ - .15, q.y);
        float yy = (q.y - .1) / 1.9; vec3 lid = normalize(vec3(ex * .62 + (vR.x > 0. ? .22 : -.22), yy * .55 - .06, 1.)); bn = normalize(mix(bn, normalMatrix * lid, on_ * .92)); ao = mix(ao, .92, on_); seam_ = smoothstep(.17, .03, abs(q.y - edge_)) * smoothstep(1.02, .85, abs(ex)) * smoothstep(0., .3, uShut); }
      float iris_ = 0., pupil_ = 0., spark_ = 0.;
      if (vR.z > 10.) { // drilled eyes, as the old bronze casters made them: a ring, a deep pupil, and one point of light left standing in it
        vec2 q = vR.xy - (vR.x > 0. ? EYE_R : EYE_L) - vec2(vR.x > 0. ? -.10 : .10, .02) - uGaze; float r = length(q), ex = (q.x) / 2.7, sh = clamp(uShut + (vR.x > 0. ? .05 : 0.) * uShut * (1. - uShut) * 2., 0., 1.), lidY = mix(1.05 * (1. - ex * ex), -1.45 * (1. - ex * ex), sh), open_ = smoothstep(lidY + .04, lidY - .10, q.y) * smoothstep(-1.12, -.92, q.y) * step(r, 1.4) * (1. - smoothstep(.9, 1., uShut));
        iris_ = smoothstep(.13, .03, abs(r - 1.02)) * open_; pupil_ = smoothstep(.56, .40, r) * open_; spark_ = smoothstep(.17, .07, length(q - vec2(-.20, .24))) * open_; }
      vec3 bm = iv * bn; vec3 f0 = mix(vec3(.140, .084, .074), vec3(.178, .110, .099), fbm3(vR * .3)); vec3 br = reflect(-wv, bm); float bf = pow(1. - max(dot(bm, wv), 0.), 5.); if (!gl_FrontFacing) f0 *= .12;
      g = (f0 + (1. - f0) * bf * .6) * (world(br, .30) * .80) * mix(.12, 1., ao * ao) + vec3(.012, .006, .007) * (.4 + .6 * bm.y) * ao; g += f0 * uKey * (pow(max(dot(bm, normalize(normalize(vec3(-.52, .74, .60)) + wv)), 0.), 22.) * .42 + max(dot(bm, normalize(vec3(-.52, .74, .60))), 0.) * .17) * ao;
      g *= (1. - .82 * seam_) * (1. - .60 * iris_) * (1. - .94 * pupil_); g += vec3(.95, .80, 1.05) * spark_;
      cover *= step(.001, uInner) * smoothstep(0., .4, uInner) * (vR.z > -4. ? smoothstep(.85, 1.25, length((vR.xy - vec2(-.2, -.6)) / vec2(5.4, 8.6))) : 1.) * (1. - smoothstep(6.6, 5.6, abs(vR.x + .2)) * smoothstep(-10.5, -9., vR.y) * smoothstep(1., 0., vR.y)); // it runs off her nose and mouth first, and none stands between her lips
      // the casting is broken off at the neck
      float torn = vR.y + 14.5 + 4.5 * fbm3(vR * .28) + 1.2 * vnoise(vR * 1.3); torn += max(vR.z - 1., 0.) * 1.5; float gone = torn - 1.8 - 5. * (1. - smoothstep(.0, 1., uWhole)); if (gone < 0.) discard; neck_ = smoothstep(0., gl_FrontFacing ? 5. : 2., gone + 3.4 * (vnoise(vR * vec3(1.1, .35, 1.1) + vec3(0., uTime * .5, 0.)) - .5)); neck_ = max(neck_, uDusk);
      { float low = smoothstep(-6.5, -14., vR.y), pores = .80 + .28 * vnoise(vR * 5.5) + .16 * (vnoise(vR * vec3(1.6, 7., 1.6)) - .5); g *= mix(1., pores * mix(1., .10, low), uDusk); } // among the roots the neck goes down into the shade, with a clean edge
    }
    if (metal || eye) { cover = 1.; vec3 hg = dnoise(vR * .8) * .30; vec3 hm = iv * normalize(n - normalMatrix * (hg - on * dot(hg, on))), wm = world(reflect(-wv, hm), .06 + haste); mc = vec3(.80, .74, .84) * wm / (1. + wm.b * .30) * mix(.25, 1., ao * vI.y); if (eye) mc *= .5; }
    vec3 c = mix(g, mc, cover); vec3 hl = uHandLight - vW; float hd = length(hl); c += uHandColor * (ggx(max(dot(wn, normalize(hl / hd + wv)), 0.), .16) * .030 + .05) / (1. + hd * hd * .0012);
    col = c; if (neck_ < h31(vec3(gl_FragCoord.xy, floor(uWorldTime * 24.)))) discard; // the neck goes over into grain
  }
#endif
  { float l = dot(col, vec3(.34, .42, .24)); col = mix(col, l * mix(vec3(.98, .37, .22), vec3(1.05, .62, .46), smoothstep(.10, .9, l)) * .62, uWarm); } // skin in a warm light
  col += uFlash * vec3(.9, .82, 1.2) * (.25 + pow(1. - max(dot(n, v), 0.), 2.));
  
  if (uAlpha < .999 && h31(vec3(gl_FragCoord.xy, 1.)) > uAlpha) discard; // she gathers out of the light grain by grain
  gl_FragColor = vec4(col * alpha, alpha);
}`,Kt={uHaze:{value:0},uWorldTime:{value:0},uBack:{value:new O(0,0,-1)},uNight:{value:0}};function cy(){const n=e=>({value:e});return{...Kt,uMetal:n(0),uTime:n(0),uFlash:n(0),uAlpha:n(1),uCarved:n(.5),uGaze:{value:new Be},uCarve:{value:null},uInner:n(0),uSeen:n(1),uField:n(0),uPixel:n(.001),uLid:n(0),uShut:n(0),uPieces:{value:null},uMap:{value:null},uWhole:n(1),uCap:{value:null},uWarm:n(0),uDusk:n(0),uGrain:{value:null},uCrack:n(0),uBass:{value:new ut},uBehind:{value:null},uScreen:{value:new Be(1,1)},uHandLight:{value:new O(0,0,60)},uHandColor:{value:new Ve(0,0,0)},uKey:{value:new Ve(3.1,2.7,4.6)},uFill:{value:new Ve(.9,1,2.6)},uForestDim:{value:new Ve(1,1,1)}}}const Rh=0,Ch=1,Ph=2,uy=3;function Lh(...n){const e=cy();return n.map(t=>new yt({defines:{AGE:t},vertexShader:oy,fragmentShader:ly,uniforms:e,blending:Vh,blendSrc:Fo,blendDst:na,blendSrcAlpha:Fo,blendDstAlpha:na,transparent:!0,depthWrite:!0,side:Zt}))}const en=-35,Sa=`
uniform float uNight;
vec3 night(vec3 d) { float k = max(dot(d, uBack), 0.), veil = .5 + .8 * fbm(d * vec3(3., 7., 3.) + vec3(0., 0., uWorldTime * .02)); float h = exp(-abs(d.y - .02) * 9.); return vec3(.0025, .002, .007) + uNight * (vec3(.030, .023, .075) + vec3(.13, .10, .27) * pow(k, 10.)) * h * veil; }
vec3 deep(vec3 d) { float k = max(dot(d, uBack), 0.); return haze(d) * mix(vec3(.20, .17, .25), vec3(1.02, .98, 1.), smoothstep(.78, .995, k)); }
vec3 air(vec3 d) { return mix(night(d), deep(d), uHaze); }`,yd=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};class hy{pos=[];nor=[];uv=[];idx=[];stand=[];at=[0,0,0];tube(e,t,i,s,r){const a=this.pos.length/3,o=new O(1,0,.2);for(let l=0;l<=t;l++){const c=l/t,[u,h,p,f]=e(c),m=e(Math.max(0,c-.012)),_=e(c+.012),v=new O(_[0]-m[0],_[1]-m[1],_[2]-m[2]).normalize(),g=o.addScaledVector(v,-o.dot(v)).normalize(),M=v.clone().cross(g);for(let w=0;w<=i;w++){const S=w%i/i*Math.PI*2,A=f*(1+s*(Math.sin(S*2+c*9+r)*.5+Math.sin(S*3-c*15+r*2)*.35+Math.sin(c*40+r)*.2)),y=o.clone().multiplyScalar(Math.cos(S)).addScaledVector(M,Math.sin(S));this.pos.push(u+y.x*A,h+y.y*A,p+y.z*A),this.nor.push(y.x,y.y,y.z),this.uv.push(w/i*Math.max(1,Math.round(f/3.2)),l/t*11+r),this.stand.push(...this.at)}}for(let l=0;l<t;l++)for(let c=0;c<i;c++){const u=a+l*(i+1)+c,h=u+i+1;this.idx.push(u,u+1,h,h,u+1,h+1)}}done(){const e=new Tt;return e.setAttribute("position",new pt(this.pos,3)),e.setAttribute("normal",new pt(this.nor,3)),e.setAttribute("uv",new pt(this.uv,2)),e.setAttribute("aStand",new pt(this.stand,3)),e.setIndex(this.idx),e.computeVertexNormals(),e}}function*fy(){const n=new hy,e=yd(7),t=function*(i,s,r){const a=Math.sign(i),o=26,l=(e()-.5)*2.4;n.at=[i,s,r+24];for(let c=0;c<o;c++){const u=c/o*6.283+e()*.5,h=c%5===0?.25:1,p=r*(.09+.17*e()**1.5),f=e()*6,m=e()*6,_=e(),v=330+90*e(),g=.8+.5*e(),M=e()**2;yield,n.tube(w=>{const S=en-14+v*w**2.1,A=Math.max(0,S-en),y=1+(.9+1.3*M)*g*Math.exp(-A/19)+.5*Math.exp(-A/90),d=Math.max(0,A-110)/200,x=u+l*w+.4*Math.sin(w*7+f),R=r*.62*h*y*(1+.9*d*d);return[i+Math.cos(x)*R+5*Math.sin(A*.02+m)-a*d*d*(30+60*_),S,s+Math.sin(x)*R+5*Math.sin(A*.017+f),p*(1-.45*w)*(1+.25*Math.exp(-A/30))]},46,8,.13,c*1.7+i)}for(let c=0;c<9;c++){const u=i-a*r*(.4+2.2*e()),h=s+(e()-.5)*r*5,p=.5+1.3*e()*e(),f=e()*6,m=e()<.6?en-4:en+20+90*e();n.at=[u,h,24],n.tube(_=>{const v=m+(300-m)*_;return[u+3*Math.sin(v*.03+f),v,h+3*Math.cos(v*.024+f),p*(.7+.8*_)]},26,5,.1,c)}};for(let i=0;i<9;i++)for(const s of[-1,1]){const r=300-i*122+(e()-.5)*46;yield*t(s*(128+e()*26+Math.max(0,i-5)*-7),r,25+12*e()),i>1&&(yield*t(s*(250+e()*90),r-60,32+14*e()))}return yield,n.done()}const Co=640;function Dh(n){const e=new Tt,t=new Float32Array(Co*4*4),i=yd(3),s=new Float32Array(Co*4);for(let o=0;o<t.length;o++)t[o]=i();for(let o=0;o<s.length;o++)s[o]=o%4;e.setAttribute("position",new at(new Float32Array(Co*12),3)),e.setAttribute("aSeed",new at(t,4)),e.setAttribute("aWho",new at(s,1));const r=new yt({transparent:!0,depthWrite:!1,uniforms:{...Kt,uTime:{value:0},uPixel:{value:800},uDrop:{value:Array.from({length:4},()=>new ut(0,0,-99,0))}},vertexShader:`attribute vec4 aSeed; attribute float aWho; uniform float uTime, uPixel; uniform vec4 uDrop[4]; varying float vA; void main() {${n?" vec4 d = uDrop[int(aWho + .5)]; float e = uTime - d.z - aSeed.w * .10, f = abs(d.w), s_ = sign(d.w); vec3 v = vec3(s_ * (16. + 44. * aSeed.x * aSeed.x), 20. * (aSeed.y - .25), 30. * (aSeed.z - .4)) * (.5 + .7 * f); vec3 p = vec3(d.x + s_ * 7. + 5. * (aSeed.w - .5), d.y + (aSeed.y - .45) * 40., 2. + 10. * aSeed.z) + v * (e + .02) - vec3(0., 26. * e * e, 0.); vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = (.20 + .95 * pow(fract(aSeed.x * 17.3 + aSeed.y * 5.), 6.)) * step(fract(aSeed.z * 31.), .22 + .4 * f); gl_PointSize = clamp(s * uPixel / -mv.z, 0., 14.); vA = step(0., e) * step(LEVEL_, p.y) * step(.02, f) * step(.01, s) * smoothstep(1.7, 1.2, e) * clamp(s * uPixel / -mv.z, .25, 1.); } void unused() {".replace("LEVEL_",en.toFixed(1)):""} vec4 d = uDrop[int(aWho + .5)]; float e = uTime - d.z - aSeed.w * .07, a = aSeed.x * 6.2832, pow_ = d.w * (.45 + .75 * aSeed.y * aSeed.y); vec3 v = vec3(cos(a) * (9. + 13. * aSeed.z), 52. * (.35 + .65 * aSeed.w), sin(a) * (9. + 13. * aSeed.z)) * pow_; vec3 p = vec3(d.x, ${en.toFixed(1)}, d.y) + vec3(cos(a), 0., sin(a)) * (4. + 5. * d.w) + v * e - vec3(0., 34. * e * e, 0.); vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = (.22 + 1.15 * pow(aSeed.z, 4.)); gl_PointSize = clamp(s * uPixel / -mv.z, 1., 14.); vA = step(0., e) * step(${en.toFixed(1)}, p.y) * step(.02, d.w) * clamp(s * uPixel / -mv.z, .25, 1.); }`,fragmentShader:`varying float vA; ${nn} ${vi} ${Sa} void main() { vec2 q = (gl_PointCoord - .5) * 2.; float r = dot(q, q); if (r > 1. || vA < .01) discard; vec3 n = vec3(q.x, -q.y, sqrt(1. - r)); float k = pow(max(dot(n, normalize(vec3(-.5, .7, .5))), 0.), 12.); vec3 c = mix(vec3(.05, .04, .11), vec3(.55, .45, .85), pow(1. - n.z, 1.5)) * (.6 + .8 * uHaze) + vec3(2.6, 2.4, 3.2) * k; gl_FragColor = vec4(c, vA * smoothstep(1., .8, r)); }`}),a=new lc(e,r);return a.frustumCulled=!1,a.renderOrder=5,a}class dy{drops=Dh(!1);spray=Dh(!0);plain=!1;group=new Hn;water;giants;mirror=new Wt(4,4,{type:un,samples:2});eye=new dn;constructor(e,t,i){this.giants=new Mt(i,new yt({side:Zt,uniforms:{...Kt,uMap:{value:e},uSlope:{value:t}},vertexShader:"attribute vec3 aStand; varying vec3 vW, vN; varying vec2 vUv; varying float vClear; void main() { vec2 a = cameraPosition.xz, d = -a; float l = length(d), k = dot(aStand.xy - a, d) / (l * l); vClear = k > 1. - 30. / l || k < -.2 ? 99. : length(aStand.xy - a - d * max(k, 0.)) - aStand.z; /* whole roots give way when they come between the lens and her */ vW = position; vN = normal; vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vW, vN; varying vec2 vUv; uniform sampler2D uMap, uSlope; varying float vClear; ${nn} ${vi} ${Sa}
        void main() {
          vec3 V = vW - cameraPosition; float dist = length(V); V /= dist; if (dist < 90. && vnoise(vW * .16) > (dist - 28.) / 62.) discard; if (vClear < 5. * vnoise(vW * .16)) discard; vec3 n = normalize(vN); if (dot(n, V) > 0.) n = -n;
          vec3 dx = dFdx(vW), dy = dFdy(vW); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 a = cross(dy, n), b = cross(n, dx), T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float q = max(dot(T, T), dot(B, B)); vec3 s = texture2D(uSlope, vUv).xyz * 2. - 1.; if (q > 1e-14) n = normalize(n + (T * s.x + B * s.y) * inversesqrt(q) * 2.6 * (1. - smoothstep(250., 700., dist)));
          vec3 al = pow(texture2D(uMap, vUv).rgb, vec3(1.6)); al = mix(vec3(dot(al, vec3(.33))), al, .4) * 1.25; float h = vW.y - (${en.toFixed(1)}); float wet = exp(-max(h, 0.) / 13.); al *= mix(1., .35, wet); float ao = mix(.45, 1., smoothstep(0., 60., h)) * mix(1., .55 + .45 * smoothstep(-.4, .6, n.y + dot(n, -V)), .8);
          float day = uHaze, rim = pow(1. - max(dot(n, -V), 0.), 2.6);
          vec3 back = normalize(vec3(uBack.x, .25, uBack.z)); float graze = pow(max(dot(n, back) * .5 + .5, 0.), 3.);
          vec3 key = normalize(vec3(-.55, .75, .35)); vec3 L = mix(vec3(.10, .085, .21), vec3(.36, .27, .74), day) * (.35 + .65 * n.y * .5 + .3) + mix(vec3(.60, .54, 1.05), vec3(1.0, .82, 1.55), day) * max(dot(n, key), 0.) * .8 + vec3(1.1, .85, 1.9) * graze * mix(.5, 1.2, day);
          vec3 c = al * L * ao + (rim * .20 + pow(max(dot(reflect(V, n), back), 0.), mix(14., 40., wet)) * (.10 + .5 * wet)) * mix(vec3(.18, .15, .36), vec3(.75, .6, 1.25), day) * ao;
          float f = 1. - exp(-pow(dist / mix(620., 640., uHaze), 1.6)); f = max(f, (1. - exp(-dist / 260.)) * exp(-max(h, 0.) / 20.) * .42); // mist lies on the water
          gl_FragColor = vec4(mix(c, air(normalize(vec3(V.x, V.y, V.z))), clamp(f, 0., 1.)), 1.); }`})),this.giants.frustumCulled=!1;const s=new cc(1500,96);s.rotateX(-Math.PI/2),this.water=new Mt(s,new yt({side:Zt,uniforms:{...Kt,uMirror:{value:this.mirror.texture},uMat:{value:new it},uDrop:{value:Array.from({length:8},()=>new ut(0,0,-99,0))},uTime:{value:0}},vertexShader:"varying vec3 vW; varying vec4 vM; uniform mat4 uMat; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vM = uMat * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW; varying vec4 vM; uniform sampler2D uMirror; uniform vec4 uDrop[8]; uniform float uTime; ${nn} ${vi} ${Sa}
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
          float f = 1. - exp(-pow(dist / 900., 2.4)); vec3 hd = normalize(vec3(V.x, max(V.y, 0.) + .004, V.z)); gl_FragColor = vec4(mix(c, air(hd), clamp(f, 0., 1.)), 1.); }`})),this.water.position.y=en,this.water.renderOrder=-4,this.water.frustumCulled=!1,this.group.add(this.drops,this.spray,this.water,this.giants)}touches=[];touch(e,t,i,s){this.touches.push([e,s,t,i]),this.touches.length>10&&this.touches.shift()}resize(e,t){const i=this.plain?.28:.5;this.mirror.setSize(Math.ceil(e*i),Math.ceil(t*i))}reflect(e){const t=this.eye;t.position.copy(e.position),t.position.y=2*en-t.position.y;const i=new O(0,0,-1).applyQuaternion(e.quaternion),s=new O(0,1,0).applyQuaternion(e.quaternion);i.y*=-1,s.y*=-1,t.up.copy(s),t.lookAt(t.position.clone().add(i)),t.updateMatrixWorld(),t.projectionMatrix.copy(e.projectionMatrix),t.near=e.near,t.far=e.far,this.water.material.uniforms.uMat.value.copy(t.projectionMatrix).multiply(t.matrixWorldInverse);const r=new Tn(new O(0,1,0),-en+.05).applyMatrix4(t.matrixWorldInverse),a=new ut(r.normal.x,r.normal.y,r.normal.z,r.constant),o=t.projectionMatrix.elements,l=new ut((Math.sign(a.x)+o[8])/o[0],(Math.sign(a.y)+o[9])/o[5],-1,(1+o[10])/o[14]);a.multiplyScalar(2/a.dot(l)),o[2]=a.x,o[6]=a.y,o[10]=a.z+1,o[14]=a.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}set(e,t,i,s,r){const a=this.water.material.uniforms,o=[];for(const[f,m,_,v]of r)o.push([f,.1+.1*v,m,_]);o.push(...this.touches),a.uTime.value=e;for(let f=25;f<34;f++)(f<26||f>29)&&o.push([.07+f*480/127,.42,0]);for(const f of i)o.push([f[0]+.06,.45+.6*Math.abs(f[1]),13*f[1]]);const l=this.drops.material.uniforms,c=i.filter(f=>f[0]+.05<=e&&e-f[0]<3).slice(-4);l.uTime.value=e,l.uPixel.value=t,l.uDrop.value.forEach((f,m)=>{const _=c[m];_?f.set(13*_[1],0,_[0]+.05,.35+.75*Math.abs(_[1])):f.set(0,0,-99,0)});const u=this.spray.material.uniforms,h=s.filter(f=>f.at<=e&&e-f.at<2.2).slice(-4);u.uTime.value=e,u.uPixel.value=t,u.uDrop.value.forEach((f,m)=>{const _=h[m];_?f.set(_.x*.4,1+_.y,_.at,_.force):f.set(0,0,-99,0)});const p=o.filter(f=>f[0]<=e&&e-f[0]<9).sort((f,m)=>m[0]-f[0]).slice(0,8);a.uDrop.value.forEach((f,m)=>{const _=p[m];_?f.set(_[2],_[3]??0,_[0],_[1]):f.set(0,0,-99,0)})}}function py(n,e){const t=new Be(0,0),i=new im,s=new Tn,r=new O,a=new it,o=new Map;let l=!1,c=!1,u=0,h=!1,p=!1,f=0,m=0,_=0;const v=L=>{t.set(L.clientX/innerWidth*2-1,-(L.clientY/innerHeight)*2+1),i.setFromCamera(t,n.camera)},g=()=>n.time<Ee.soften,M=()=>n.time>=Ee.soften&&n.time<Ee.glass,w=()=>n.time>=Ee.chamber,{pull:S,letGo:A,fly:y,hum:d,hits:x,roll:R,glass:T,hand:C,field:D,rustle:N}=vn,U=()=>{const L=n.camera.position.clone().sub(n.mask.position).normalize();if(s.setFromNormalAndCoplanarPoint(L,n.mask.position.clone().addScaledVector(L,10)),!c){const Q=n.meets(i);if(!Q)return;c=!0,n.springs.grab(Q.clone().applyMatrix4(a.copy(n.mask.matrixWorld).invert())),Wr(S),e.style.cursor="grabbing"}i.ray.intersectPlane(s,r)&&n.springs.drag(r.clone().applyMatrix4(a.copy(n.mask.matrixWorld).invert()))},z=()=>{c&&(n.springs.release(),S.stopAll(),Wr(A)),c=l=!1,e.style.cursor=""},H=L=>{n.swarm.scatter(L),y.trigger()},B=()=>n.time>=Ee.handLight&&n.time<Ee.flake+2.6,W=()=>{const L=n.meets(i);L&&(a.copy(n.mask.matrixWorld).invert(),n.shell.strike(L.applyMatrix4(a),i.ray.direction.clone().transformDirection(a))&&an(T.crack,.7+.3*Math.random()))},G=new Be,Z=new Be,se=new Be,he=new O,Oe=new Tn(new O(0,1,0),-en),Y=new xi(new O(-200,-140,-200),new O(200,140,200));let re=0,me=-9,Ae=0,F=0,V=0,ae=0,J=0,ne=0,ge=0,de=0;const Pe=(L,Q)=>re-L>Q,Re=()=>n.time>=Ee.glass+1&&n.time<Ee.chamber,Je=L=>{se.set((t.x-G.x)*n.camera.aspect,t.y-G.y);const Q=se.length();if(Q<L)return null;const Le=Q/Math.max(.016,re-Ae);return G.copy(t),Ae=re,Le},Ze=()=>{if(!Pe(F,.2))return;const L=Je(.05);if(L===null||L<.2)return;const Q=Math.min(1,L/3);if(F=re,M()){n.forest.brush(i.ray.direction,se.normalize().multiplyScalar(1.4+2.2*Q),n.time,!1),Q>.15&&Pe(V,1.5+Math.random())&&(V=re,an(C.creak,.35+.5*Q,-11+4*Math.random())),Pe(de,5)&&(de=re,an(C.breath,.55,-7+2*Math.random()));return}n.forest.brush(i.ray.direction,se.normalize().multiplyScalar(2.5+9*Q),n.time),Q>.3&&Pe(ae,.45+.5*Math.random())&&(ae=re,an(C.knock,.3+.7*Q,-3+5*Math.random())),Q>.45&&Pe(V,2.6)&&(V=re,an(C.creak,.3+.5*Q,-3+4*Math.random())),Q>.5&&Pe(J,1.8)&&(J=re,an(C.litter,.4+.6*Q,-2+4*Math.random()))},ot=(L,Q=0)=>{!i.ray.intersectPlane(Oe,he)||he.length()>420||(n.lake.touch(n.time,he.x,he.z,L),Q>2.4&&Pe(V,.7)?(V=F=re,an(C.swirl,Math.min(1,Q/6))):Pe(F,.13)&&(F=re,an(C.ripple,Math.min(1,.35+L),-4+8*Math.random())))},lt=()=>{Je(.09)===null||!i.ray.intersectBox(Y,he)||(n.chamber.touch(he),Pe(F,.24)&&(F=re,an(C.stone,.5+.5*Math.random(),-3+6*Math.random())))};e.addEventListener("pointerdown",L=>{if(e.setPointerCapture(L.pointerId),o.set(L.pointerId,{x:L.clientX,y:L.clientY}),v(L),n.handSeen=Math.max(n.handSeen,.5),u=0,o.size===2){const[Q,Le]=[...o.values()];m=Math.hypot(Q.x-Le.x,Q.y-Le.y),z();return}if(L.button===0){if(l=!0,M())U();else if(B()&&n.meets(i))W();else if(Re())ot(.55);else if(g()){const Q=L.timeStamp;H(Q-_<320),_=Q}}}),e.addEventListener("pointermove",L=>{const Q=o.get(L.pointerId),Le=Q?L.clientX-Q.x:0,Xe=Q?L.clientY-Q.y:0;if(Q&&(Q.x=L.clientX,Q.y=L.clientY,u+=Math.abs(Le)+Math.abs(Xe)),o.size===2){const[oe,ht]=[...o.values()],ke=Math.hypot(oe.x-ht.x,oe.y-ht.y);gt((ke-m)*.006),m=ke;return}v(L),h=!0,l&&w()&&(n.look.angle-=Le*.0042,n.look.tilt=Yt(n.look.tilt+Xe*.0035,-1.25,1.25))});const ft=L=>{if(o.delete(L.pointerId),l&&w()&&u<6){const Q=i.intersectObjects(n.chamber.free,!1)[0];Q?n.chamber.pin(Q.object,n.time):i.intersectObject(n.chamber.portrait,!1)[0]&&window.open(ey,"_blank","noopener")}z()};e.addEventListener("pointerup",ft),e.addEventListener("pointercancel",ft),e.addEventListener("pointerleave",()=>{h=!1,l||(p=!1)});const gt=L=>{w()?n.look.far=Yt(n.look.far*(1-L*.6),24,150):n.lean=Yt(n.lean+L*.35)};e.addEventListener("wheel",L=>{L.preventDefault(),gt(-Math.sign(L.deltaY)*Math.min(.3,Math.abs(L.deltaY)*.0022))},{passive:!1}),window.addEventListener("keydown",L=>{L.key==="ArrowLeft"&&(n.turn=-1),L.key==="ArrowRight"&&(n.turn=1)}),n.swarm.onHit=L=>{x[Math.floor(Math.random()*x.length)].trigger({velocity:.35+.65*L})},n.swarm.onRoll=()=>Wr(R),n.shell.onBreak=(L,Q)=>{Q?an(T.shatter):L&&an(T.break,Math.min(1,.45+L*.08))};let _t=0;return n.shell.onSplash=L=>{const Q=performance.now();Q-_t<70||(_t=Q,an(T.water,Math.min(1,.35+L*.12)))},L=>{i.setFromCamera(t,n.camera),re+=L,h?me=re:re-me>.15&&(G.copy(t),Ae=re),l&&M()?U():c&&z(),s.setFromNormalAndCoplanarPoint(n.camera.getWorldDirection(new O).negate(),n.camera.position.clone().setLength(30)),i.ray.intersectPlane(s,r)&&n.hand.lerp(r,1-Math.exp(-L*9)),n.handSeen+=((h||l?1:.25)-n.handSeen)*(1-Math.exp(-L*2.5)),n.company=l||re-me<5,ge=l&&g()?ge+L:0;const Q=n.swarm.magnet.hand,Le=Q.on;Q.on=ge>.28,Q.on?(a.copy(n.mask.matrixWorld).invert(),he.copy(n.hand).applyMatrix4(a),Q.x=he.x,Q.y=he.y,Q.z=he.z,Le||D.trigger({loop:!0,loopStart:.5,loopEnd:4.5})):D.cells.activeVoices.value>0&&D.stopAll(),ne+=(Math.hypot((t.x-Z.x)*n.camera.aspect,t.y-Z.y)/Math.max(L,.004)-ne)*(1-Math.exp(-L*10)),Z.copy(t),h||n.time>=Ee.surge?n.among=n.time>1&&n.time<Ee.surge&&!c&&!Q.on&&n.meets(i)===null:re-me>2.5&&(n.among=!1);const Xe=n.among?Math.min(1,ne/2.4)**.8:0,oe=N.params.volume;if(oe.value+=(.62*Xe-oe.value)*(1-Math.exp(-L*(Xe>oe.value?14:3.5))),Xe>.03&&N.cells.activeVoices.value===0?N.trigger({loop:!0,loopStart:.5,loopEnd:5.1,offset:.5+4*Math.random()}):oe.value<.002&&N.cells.activeVoices.value>0&&N.stopAll(),h&&n.among)Ze();else if(h&&Re()&&!(B()&&p)){const Fe=Je(.06);Fe!==null&&Fe>.2&&ot(Math.min(.3,.07+.05*Fe),Fe)}n.time>Ee.flake+2.6&&n.time<Ee.turn&&n.company&&Pe(de,3.6)&&(he.copy(n.face.position).project(n.camera),Math.hypot((he.x-t.x)*n.camera.aspect,he.y-t.y)<.55&&(de=re,an(C.breath,.9)));const ht=n.time>=Ee.handLight&&n.time<Ee.shake;B()&&h&&(p=n.meets(i)!==null),ht&&h&&p?Wr(d[f]):d[f].cells.activeVoices.value>0&&(!ht||!h||!p)&&(d[f].stopAll(),f=(f+1)%d.length),M()&&h&&!l?e.style.cursor=n.meets(i)?"grab":"":B()?h&&(e.style.cursor=p?"pointer":""):!M()&&!w()&&!l&&(e.style.cursor="");const ke=h;if(h=!1,w()){const Fe=!l&&i.intersectObject(n.chamber.portrait,!1).length>0;n.chamber.near=Fe,ke&&!Fe&&!l&&lt(),e.style.cursor=Fe||i.intersectObjects(n.chamber.free,!1).length?"pointer":l?"grabbing":"grab";const P=n.look,b=n.turn;P.speed=Fe?Math.min(46,P.speed+L*14):P.speed+(.8-P.speed)*(1-Math.exp(-L*2.2)),n.chamber.reading&&!l&&(P.tilt+=(-.98-P.tilt)*(1-Math.exp(-L*1.4)),P.speed*=Math.exp(-L*4)),l||(P.angle-=P.speed*b*L*(n.chamber.reading?.01:.105)),P.speed>30&&n.chamber.gather(n.time)}}}class my{root=document.querySelector("#opening");seed;grown=0;near=!1;holding=!1;onHold=()=>{};hand={x:0,y:0};constructor(){this.root.addEventListener("pointermove",e=>{this.hand.x=e.clientX/innerWidth*2-1,this.hand.y=1-e.clientY/innerHeight*2}),this.seed=this.root.querySelector("button");for(const[e,t]of[["pointerenter","pointerleave"],["focus","blur"]])this.seed.addEventListener(e,()=>this.near=!0),this.seed.addEventListener(t,()=>this.near=!1)}progress(e){this.grown=Math.max(this.grown,Math.min(1,e));const t=Math.floor(this.grown*100),i=this.root.querySelector(".ring");i.style.setProperty("--done",String(100-this.grown*100)),i.setAttribute("aria-valuenow",String(t)),this.root.querySelector(".wait span").textContent=`${t}%`}say(e){this.root.querySelector(".hint").textContent=e}ready(){return this.root.classList.add("ready"),this.say("touch the light, sound on"),this.seed.disabled=!1,new Promise(e=>{const t=this.seed;let i=!1;const s=()=>{i||(i=!0,this.holding=!1,this.root.classList.add("lit"),setTimeout(()=>this.root.remove(),1300),e())};t.addEventListener("pointerdown",r=>{r.button===0&&(this.holding=!0,this.onHold(!0))}),t.addEventListener("pointerup",()=>{this.holding&&(this.onHold(!1),s())});for(const r of["pointerleave","pointercancel"])t.addEventListener(r,()=>{this.holding&&!i&&(this.holding=!1,this.onHold(!1))});t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("click",s)})}fail(e){this.say(e),this.root.classList.add("failed")}remove(){this.root.remove()}}function _i(n){let e=n;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const gy=()=>new rr(1,32,20),vy=Float32Array.from(Array.from({length:150},(n,e)=>{const t=1-(2*e+1)/150,i=Math.sqrt(1-t*t),s=e*2.39996323;return[Math.cos(s)*i,t,Math.sin(s)*i]}).flat()),_y=[[68.1,.8],[71.88,1],[74,.6],[74.7,.6],[75.18,.55],[75.67,1.1],[79.45,1],[81.53,.7],[83.22,.8],[84.98,.5],[86.53,.5],[87.02,.8],[89.72,.7],[90.8,.9],[92.42,.5],[94.57,.8],[97.27,.6]],Nh=[111.57,111.78,111.9,112.25,112.6,112.97,113.33],Sd=[[98.4,.5,[-10,14,5],[58,0,-10],4.5],[100.25,-.62,[9.5,-6,7],[-64,-6,-10],4.5],[102.13,.78,[-9,-10,7],[66,5,-12],5],[104.02,-1,[2,28,6],[-8,-72,-12],5.5],[105.91,1.35,[-9,4,8],[70,8,-10],6.5],[107.8,-.6,[8,20,6],[-56,-10,-8],5],[109.69,-.95,[9,-2,8],[-74,8,-12],6],[111.57,.6,[-6,-14,8],[46,14,-10],5]],Ih=Sd.map(([n,,e,t,i])=>({at:n,on:e,push:t,reach:i})),Po=(()=>{const n=_i(3),e=Array.from({length:300},()=>new O(n()*30-15,n()*27-7,n()*30-15));return new Wp(e)})(),xy=n=>{const e=(t,i,s)=>{const r=60*Math.max(0,t);return(i*r+s*r*r/2)/10};return e(Math.min(n,Ee.flake)-Ee.shake,1,.003)+e(Math.min(n,Ee.rise)-Ee.shakeAgain,1.5,.01)},Uh=n=>n<1.43?1.8*n*n:3.7+5.1*(n-1.43)+38*(n-1.43)**2,Fh=(()=>{const n=_i(8),e=new O;return Array.from({length:200},(t,i)=>{const s=.02+5e-4*i;return e.add(new O(n()-.5,n()-.5,n()-.5).multiplyScalar(2*s)).clone()})})(),wd=()=>({x:0,y:0,z:0,q:new Lt});function bd(n){const e=Po.points.length-1,t=xy(n)/e,i=Po.getPoint(t),s=Po.getPoint(Math.min(1,t+.1/e));return{x:i.x,y:i.y,z:i.z,q:new Lt().setFromRotationMatrix(new it().lookAt(s,i,My))}}const My=new O(0,1,0);function wa(n){return n<Ee.shake?{x:0,y:.9*Math.sin(n*.61+1),z:0,q:new Lt().setFromEuler(new ii(0,.05*Math.sin(n*.29),0))}:n<Ee.flake?bd(n):{...wd(),x:.24*Uh(n-Ee.flake),z:Uh(n-Ee.flake)}}function yy(n){if(n<Ee.flake)return wa(n);if(n<Ee.shakeAgain)return wd();if(n<Ee.rise)return bd(n);const e=(Math.min(n,Ee.turn)-Ee.rise)*60,t=Math.min(198,Math.floor(e)),i=Fh[t].clone().lerp(Fh[t+1],e-t),s=(Math.max(0,n-Ee.turn)/2.2)**3;return{x:0,y:286*s,z:-198*s,q:new Lt().setFromEuler(new ii(.08+i.x*.5,-.32+i.y*.6,i.z*.5))}}const ta=Sd.map(([n,e])=>{const t=wa(n+.01);return{at:n,force:e,x:t.x,y:t.y}}),Sy=n=>Nh.reduce((e,t)=>e+Yt((n-t)/.05)*(.8+.2*Math.exp(-6*Math.max(0,n-t))),0)/Nh.length,ns=()=>new Promise(n=>{document.hidden?setTimeout(n,16):requestAnimationFrame(()=>n())});async function Ws(n){for(let e=performance.now();;){const t=n.next();if(t.done)return t.value;performance.now()-e>6&&(await ns(),e=performance.now())}}const Oh=[1.15,.62,.2,.2];function*wy(n){const e=new DataView(n).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e)));let i=4+e;const s=new Uint16Array(n,i,t.nodes*3);i+=t.nodes*6;const r=new Uint16Array(n,i,t.nodes);i+=t.nodes*2;const a=new Uint8Array(n,i,t.verts),o=new Uint8Array(n,i+t.verts,t.verts),l=new Uint8Array(n,i+2*t.verts,t.verts),c=[];let u=0,h=0;for(let p=0;p<3;p++){const f=t.strands.filter(C=>C[4]===p),m=f.reduce((C,D)=>C+D[0]*(D[1]+1),0),_=f.reduce((C,D)=>C+(D[0]-1)*D[1]*6,0),v=new Float32Array(m*3),g=new Int8Array(m*4),M=new Int8Array(m*4),w=new Float32Array(m),S=new Float32Array(m*2),A=new Uint8Array(m*4),y=new Uint32Array(_),d=new Float32Array(m*2);let x=0,R=0;for(const[C,D,N,U]of f){yield;const z=[];for(let F=0;F<C;F++)z.push(new O(...[0,1,2].map(V=>t.lo[V]+s[(u+F)*3+V]/65535*(t.hi[V]-t.lo[V]))));const H=Math.imul(u+1,2654435761)>>>24&255,B=new O,W=new O,G=new O,Z=new O(0,1,0),se=[];for(let F=0;F<C;F++)U&&(F===0||F===C-1)?B.copy(z[1]).sub(z[C-2]).add(new O(0,0,t.height)):B.copy(z[Math.min(F+1,C-1)]).sub(z[Math.max(F-1,0)]),B.normalize(),W.crossVectors(B,Z).normalize(),G.crossVectors(B,W),se.push({a:W.clone(),b:G.clone(),t:B.clone(),r:r[u+F]/65535*t.rmax});const he=se.reduce((F,V)=>F+V.r,0)/C,Oe=Math.max(1,Math.round(2*Math.PI*he/Oh[N])),Y=z.reduce((F,V)=>F+V.x,0)/C,re=z.reduce((F,V)=>F+V.y,0)/C;let me=0;const Ae=x;for(let F=0;F<C;F++){F&&(me+=z[F].distanceTo(z[F-1]));const V=se[F];for(let ae=0;ae<=D;ae++){const J=ae%D,ne=2*Math.PI*J/D,ge=h+F*D+J,de=V.r*(.5+a[ge]/255),Pe=Math.cos(ne),Re=Math.sin(ne),Je=Pe*V.a.x+Re*V.b.x,Ze=Pe*V.a.y+Re*V.b.y,ot=Pe*V.a.z+Re*V.b.z,lt=V.r*(.5+a[h+F*D+(J+1)%D]/255),ft=V.r*(.5+a[h+F*D+(J+D-1)%D]/255),gt=(lt-ft)/(2*Math.max(de,1e-5)*(2*Math.PI/D)),_t=Je-gt*(-Re*V.a.x+Pe*V.b.x),L=Ze-gt*(-Re*V.a.y+Pe*V.b.y),Q=ot-gt*(-Re*V.a.z+Pe*V.b.z),Le=Math.hypot(_t,L,Q);if(v.set([z[F].x,z[F].z,-z[F].y],x*3),g.set([Je*127,ot*127,-Ze*127,0],x*4),d.set([Y,-re],x*2),M.set([_t/Le*127,Q/Le*127,-L/Le*127,0],x*4),w[x]=!U&&(F===0||F===C-1)?de*.04:!U&&N===1&&(F===1||F===C-2)?de*.7:de,S.set([ae/D*Oe,me/Oh[N]+H*.37],x*2),A.set([o[ge],l[ge],N*85,H],x*4),F<C-1&&ae<D){const Xe=Ae+F*(D+1)+ae,oe=Xe+D+1;y.set([Xe,oe,Xe+1,Xe+1,oe,oe+1],R),R+=6}x++}}u+=C,h+=C*D}const T=new Tt;T.setAttribute("position",new at(v,3)),T.setAttribute("aOut",new at(g,4,!0)),T.setAttribute("normal",new at(M,4,!0)),T.setAttribute("aSize",new at(w,1)),T.setAttribute("uv",new at(S,2)),T.setAttribute("aLight",new at(A,4,!0)),T.setAttribute("aStand",new at(d,2)),T.setIndex(new at(y,1)),T.userData.light=[t.keyMax,t.skyMax],yield,c.push([T,by(T,f)]),yield}return{depth:t.depth,height:t.height,curtains:c}}function by(n,e){const t=[];let i=0;e.forEach(([r,a,o],l)=>{if(o<2||o===2&&l%4===0||o===3&&r>20&&l%4===0){const c=a%2===0?2:1,u=r>90?3:r>40?2:3;for(let h=0;h<r-1;h+=u)for(let p=0;p<a;p+=c){const f=Math.min(r-1,h+u),m=i+h*(a+1)+p,_=i+f*(a+1)+p;t.push(m,_,m+c,m+c,_,_+c)}}i+=r*(a+1)});const s=new Tt;for(const r in n.attributes)s.setAttribute(r,n.attributes[r]);return s.setIndex(new at(new Uint32Array(t),1)),s}const Bn=26,Ey=`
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
}`,Ty=`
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
}`,Ay=36;function Ry(n){const e=new si(1,1),t=Ay*8,i=_i(17);e.setAttribute("aBit",new la(Float32Array.from({length:t*4},i),4)),e.setAttribute("aWhich",new la(Float32Array.from({length:t},(a,o)=>o%8),1));const s=new yt({uniforms:n,side:Zt,vertexShader:`attribute vec4 aBit; attribute float aWhich; uniform vec4 uStroke[8]; uniform vec2 uPush[8]; uniform float uNow; varying float vA; varying vec3 vN; varying vec2 q;
      void main() { int i = int(aWhich + .5); float e = uNow - uStroke[i].w - aBit.w * .5, life = 1.6 + 1.4 * aBit.y; q = position.xy; vA = 0.; gl_Position = vec4(0., 0., 3., 1.); if (e < 0. || e > life || length(uPush[i]) * .11 < aBit.w) return;
        float far = 62. + 66. * aBit.z; vec3 way = uStroke[i].xyz, p = cameraPosition + way * (far / max(-(mat3(viewMatrix) * way).z, .05)); p += vec3((aBit.x - .5) * 15., (aBit.y - .2) * 16., 0.) + vec3(uPush[i] * .25 * (1. - exp(-3. * e)), 0.); float heavy = .4 + aBit.x; p.y -= 13. * heavy * (e - (1. - exp(-2.2 * e)) / 2.2); p.x += (1.4 - heavy) * 1.1 * sin(e * (3. + 3. * aBit.z) + aBit.x * 30.);
        float a = e * (2. + 7. * aBit.y) + aBit.x * 6.3, b = e * (3. + 5. * aBit.x), s = .22 + .50 * aBit.z * aBit.y; vec3 u = vec3(cos(a), sin(a), 0.), w = vec3(-sin(a) * cos(b), cos(a) * cos(b), sin(b)); vN = normalize(mat3(viewMatrix) * cross(u, w)); vA = min(1., e * 8.) * min(1., (life - e) * 2.5); gl_Position = projectionMatrix * viewMatrix * vec4(p + (u * position.x * 1.8 + w * position.y) * s * vA, 1.); }`,fragmentShader:"varying float vA; varying vec3 vN; varying vec2 q; uniform vec3 uKey, uMoonColor; void main() { if (length(q * vec2(1., 1. + 1.2 * abs(q.x))) > .5) discard; float l = abs(dot(normalize(vN), normalize(vec3(-.5, .7, .5)))); gl_FragColor = vec4(vec3(.075, .066, .125) * (uKey * .35 + uMoonColor * l * .55), 1.); }"}),r=new ac(e,s,t);return r.frustumCulled=!1,r.visible=!1,r}class Cy{group=new Hn;uniforms={uTime:{value:0},uPixel:{value:.001},uClick:{value:0},uFrame:{value:.6},uTension:{value:0},uStroke:{value:Array.from({length:8},()=>new ut(0,0,0,-99))},uPush:{value:Array.from({length:8},()=>new Be)},uStrokes:{value:0},uReachWay:{value:new O(0,0,-1)},uReach:{value:0},uBreath:{value:0},uFlesh:{value:0},uFront:{value:0},uNow:{value:0},uHer:{value:new O(0,3,0)},uHand:{value:new O(0,0,-999)},uHandPull:{value:new Be},uBark:{value:null},uBarkN:{value:null},uFine:{value:null},uFineN:{value:null},uKey:{value:new Ve(.62,.52,1)},uSky:{value:new Ve(.1,.09,.2)},uFog:{value:new Ve(.0028,.0024,.0085)},uGlow:{value:new Ve(.3,.25,.6)},uMist:{value:new Ve(0,0,0)},uMid:{value:new O},uScale:{value:new Be(1,1)},uFogDensity:{value:.0058},uWet:{value:.8},uFade:{value:1},uDim:{value:1},uLamp:{value:new O},uLampColor:{value:new Ve(0,0,0)},uMoon:{value:new O},uMoonColor:{value:new Ve}};meshes=[];plain=!1;tile;m=new it;async load(e,t){const[i,...s]=await Promise.all([fetch(`${t}data/forest.bin`).then(l=>{if(!l.ok)throw new Error(`forest ${l.status}`);return l.arrayBuffer()}),...["hackberry","hackberry-n","camphor","camphor-n"].map(l=>e.loadAsync(`${t}tex/${l}.webp`))]);s.forEach((l,c)=>{l.wrapS=l.wrapT=cs,l.anisotropy=8,c%2===0&&(l.colorSpace=Qt)}),[this.uniforms.uBark.value,this.uniforms.uBarkN.value,this.uniforms.uFine.value,this.uniforms.uFineN.value]=s,this.tile=await Ws(wy(i));const[r,a]=this.tile.curtains[0][0].userData.light;this.uniforms.uScale.value.set(r,a);const o=new yt({uniforms:this.uniforms,vertexShader:Ey,fragmentShader:Ty,alphaToCoverage:!0,side:pi});for(const l of this.tile.curtains){this.group.add(this.litter);const c=l.map(u=>{const h=new ac(u,o,24);return h.frustumCulled=!1,this.group.add(h),h});this.meshes.push(c)}}litter=Ry(this.uniforms);solo=-1;next=0;brush(e,t,i,s=!0){const r=this.uniforms,a=this.next++%8;r.uStroke.value[a].set(e.x,e.y,e.z,i),r.uPush.value[a].copy(t),this.litter.visible=s}place(e,t,i,s=13.5){const{depth:r,height:a}=this.tile,o=r/3,l=i.position.z/Bn,c=i.position.length()/Bn,u=Math.tan(i.fov*Math.PI/360);this.meshes.forEach((h,p)=>{const f=[0,0];for(let m=-3;m<=4;m++){const _=m*r-(e%r+r)%r,v=_+p*o,g=v+o;if(g<-l-.3||v>s)continue;const M=!this.plain&&v<3.1&&g>-.7?0:1,w=(Math.max(g+c,.5)*u*1.15+Math.abs(i.position.y/Bn)*1.4+1.5)*1.05;for(let S=-4;S<=4;S++){const A=S*a-(t%a+a)%a-2.25;if(A>w||A+a<-w)continue;this.m.makeScale(Bn,Bn,Bn).setPosition(0,A*Bn+3,-_*Bn);const y=M===0&&A<2.3&&A+a>-2.3?0:1;f[y]<24&&h[y].setMatrixAt(f[y]++,this.m)}}h.forEach((m,_)=>{m.count=f[_],m.visible=f[_]>0&&(this.solo<0||this.solo===p*2+_),m.instanceMatrix.needsUpdate=!0})})}}function Py(n){const e=new DataView(n).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e;let s=i;return t.map(({v:r,f:a,lo:o,hi:l})=>{const c=new Uint16Array(n,s,r*3),u=new Uint16Array(n,s+r*6,a*3);s+=r*6+a*6,s+=(4-(s-i)%4)%4;const h=new Uint8Array(n,s,r*4);return s+=r*4,{cage:Float32Array.from(c,(p,f)=>o[f%3]+p/65535*(l[f%3]-o[f%3])),faces:u,info:h}})}class ba{constructor(e,t,i){this.shape=e;const{cage:s,faces:r,info:a}=e;this.count=t.length,this.start=new Uint32Array(this.count+1),t.forEach((c,u)=>this.start[u+1]=this.start[u]+c.length),this.from=Uint32Array.from(t.flatMap(c=>c.map(u=>u[0]))),this.weight=Float32Array.from(t.flatMap(c=>c.map(u=>u[1]))),this.index=new Uint32Array(r.length*4);for(let c=0,u=0;c<r.length;c+=3){const[h,p,f]=[r[c],r[c+1],r[c+2]],m=i(h,p),_=i(p,f),v=i(f,h);for(const g of[h,m,v,m,p,_,v,_,f,m,_,v])this.index[u++]=g}this.position=new Float32Array(this.count*3),this.normal=new Float32Array(this.count*3);const o=new Uint8Array(this.count*4);for(let c=0;c<this.count;c++)for(let u=0;u<4;u++){let h=0;for(let p=this.start[c];p<this.start[c+1];p++)h+=a[this.from[p]*4+u]*this.weight[p];o[c*4+u]=h}const l=this.geometry;this.follow(s),l.setAttribute("position",new at(this.position,3).setUsage(qc)),l.setAttribute("normal",new at(this.normal,3).setUsage(qc)),l.setAttribute("aRest",new at(this.position.slice(),3)),l.setAttribute("aInfo",new at(o,4,!0)),l.setIndex(new at(this.index,1)),l.boundingSphere=new ri(new O,80)}shape;geometry=new Tt;count;start;from;weight;index;position;normal;static*grow(e){const{cage:t,faces:i}=e,s=t.length/3,r=new Map,a=Array.from({length:s},()=>new Set),o=Array.from({length:s},()=>[]),l=(h,p)=>h<p?h*65536+p:p*65536+h;let c=s;for(let h=0;h<i.length;h+=3)for(let p=0;p<3;p++){p===0&&h%1536===0&&(yield);const f=i[h+p],m=i[h+(p+1)%3],_=i[h+(p+2)%3],v=r.get(l(f,m));a[f].add(m),a[m].add(f),v?v.o.push(_):r.set(l(f,m),{a:f,b:m,o:[_],id:c++})}for(const h of r.values())h.o.length===1&&(o[h.a].push(h.b),o[h.b].push(h.a));const u=[];for(let h=0;h<s;h++){h%1024===0&&(yield);const p=[...a[h]],f=p.length;if(o[h].length===2)u.push([[h,.75],[o[h][0],.125],[o[h][1],.125]]);else if(o[h].length||f<3)u.push([[h,1]]);else{const m=f===3?.1875:3/(8*f);u.push([[h,1-f*m],...p.map(_=>[_,m])])}}for(const h of r.values())u[h.id]=h.o.length===2?[[h.a,.375],[h.b,.375],[h.o[0],.125],[h.o[1],.125]]:[[h.a,.5],[h.b,.5]];return yield,new ba(e,u,(h,p)=>r.get(l(h,p)).id)}rest;lean0;lean;follow(e){const{start:t,from:i,weight:s,position:r,normal:a,count:o}=this,l=this.geometry.attributes,c=!this.lean;for(let u=0,h=0;u<o;u++,h+=3){let p=0,f=0,m=0;for(let _=t[u];_<t[u+1];_++){const v=i[_]*3,g=s[_];p+=e[v]*g,f+=e[v+1]*g,m+=e[v+2]*g}r[h]=p,r[h+1]=f,r[h+2]=m}if(this.lean??=new Float32Array(e.length),kh(e,this.shape.faces,this.lean),c)this.lean0=this.lean.slice(),kh(r,this.index,a),this.rest=a.slice();else{const u=this.lean,h=this.lean0,p=this.rest;for(let f=0,m=0;f<o;f++,m+=3){let _=p[m],v=p[m+1],g=p[m+2];for(let w=t[f];w<t[f+1];w++){const S=i[w]*3,A=s[w];_+=(u[S]-h[S])*A,v+=(u[S+1]-h[S+1])*A,g+=(u[S+2]-h[S+2])*A}const M=Math.sqrt(_*_+v*v+g*g)||1;a[m]=_/M,a[m+1]=v/M,a[m+2]=g/M}}l.position&&(l.position.needsUpdate=l.normal.needsUpdate=!0)}}function kh(n,e,t){t.fill(0);for(let i=0;i<e.length;i+=3){const s=e[i]*3,r=e[i+1]*3,a=e[i+2]*3,o=n[r]-n[s],l=n[r+1]-n[s+1],c=n[r+2]-n[s+2],u=n[a]-n[s],h=n[a+1]-n[s+1],p=n[a+2]-n[s+2],f=l*p-c*h,m=c*u-o*p,_=o*h-l*u;t[s]+=f,t[s+1]+=m,t[s+2]+=_,t[r]+=f,t[r+1]+=m,t[r+2]+=_,t[a]+=f,t[a+1]+=m,t[a+2]+=_}for(let i=0;i<t.length;i+=3){const s=Math.sqrt(t[i]*t[i]+t[i+1]*t[i+1]+t[i+2]*t[i+2])||1;t[i]/=s,t[i+1]/=s,t[i+2]/=s}}const Qi=[[-.4,30,2,1.5],[-6.5,27.5,5,1.1],[6,27.5,5,1.1],[-.4,27,9,.8],[-8.6,21,2,1],[7.8,21,2,1],[-7.2,14.5,7,.8],[6.6,14.5,7,.8],[-.4,9.5,11,.7],[-10.5,6,2,1],[9.7,6,2,1],[-11,-1,4,1],[10.2,-1,4,1],[-.4,4,12,.6],[-9.5,-8,6,1],[8.7,-8,6,1],[-7,-13.5,8,.9],[6.2,-13.5,8,.9],[-4.5,-19,8,1.2],[3.7,-19,8,1.2],[-.4,-23,6,1.6],[-.4,-17.5,10.5,.7]],Ed=6,Ut=1/60/Ed;class Ly{constructor(e,t){this.count=e,this.touch=t;const i=s=>new Float64Array(e*s);this.p=i(3),this.v=i(3),this.w=i(3),this.p0=i(3),this.q=i(4),this.q0=i(4),this.size=i(1),this.touched=i(1),this.sat=i(1),this.depth=i(1),this.eager=i(1),this.was=i(1),this.calm=i(1),this.lay=i(3),this.reset()}count;touch;p;q;size;v;w;p0;q0;touched;sat;pole=new Float64Array(Qi.length);was;calm;lay;asleep(e){return this.calm[e]>18}n=new Float64Array(3);depth;eager;off=0;fling=0;rnd=_i(7);strength=0;hand={on:!1,x:0,y:0,z:0};onHit=()=>{};onRoll=()=>{};reset(){const e=this.rnd=_i(7);for(let t=0;t<this.count;t++){this.size[t]=.3+.92*e()**2;const i=e()*6.283,s=60+e()*60,r=t*3;this.eager[t]=9+62*(t*.618%1)**2,this.p[r]=Math.cos(i)*s,this.p[r+1]=(e()-.5)*120,this.p[r+2]=Math.sin(i)*s*.8-10;for(let h=0;h<3;h++)this.v[r+h]=0,this.w[r+h]=(e()-.5)*6;const a=e()-.5,o=e()-.5,l=e()-.5,c=e()-.5,u=Math.hypot(a,o,l,c);this.q.set([a/u,o/u,l/u,c/u],t*4),this.touched[t]=-9,this.sat[t]=this.calm[t]=0}this.off=this.fling=this.strength=0,this.hand.on=!1}scatter(e){this.fling=e?2:1}step(e,t){const{p:i,v:s,w:r,size:a,count:o,pole:l}=this,c=this.rnd;if(this.fling){const h=this.fling;this.fling=0,this.off=.22;for(let p=0;p<o;p++){const f=p*3,m=h===2||c()>.25,_=c(),v=c(),g=c(),M=c();if(!m)continue;const w=i[f]+.4,S=(i[f+1]-3.2)*.45,A=i[f+2]-1.5,y=Math.hypot(w,S,A)||1,d=(h===2?120:74)*(.55+_*.75);s[f]=(w/y+(v-.5)*.7)*d,s[f+1]=(S/y+(g-.35)*.8)*d,s[f+2]=(A/y+(M-.5)*.7)*d;for(let x=0;x<3;x++)r[f+x]=(c()-.5)*16;this.sat[p]=0}}this.off=Math.max(0,this.off-1/60);{const h=this.off>0?0:1;this.strength+=(h-this.strength)*(h<this.strength?.3:.07)}for(let h=0;h<l.length;h++){let p=0;for(let f=0;f<o;f++){if(this.sat[f]<=0)continue;const m=f*3;(i[m]-Qi[h][0])**2+(i[m+1]-Qi[h][1])**2+(i[m+2]-Qi[h][2])**2<49&&(p+=a[f]**2)}l[h]=Qi[h][3]/(1+.78*p)}(this.off>0||this.hand.on)&&this.calm.fill(0);const u=new Float64Array(o);for(let h=0;h<Ed;h++)this.sub(e,u);for(let h=0;h<o;h++){{const f=h*3,m=this.lay;this.sat[h]<.6||Math.abs(i[f]-m[f])+Math.abs(i[f+1]-m[f+1])+Math.abs(i[f+2]-m[f+2])>.09?(this.calm[h]=0,m[f]=i[f],m[f+1]=i[f+1],m[f+2]=i[f+2]):this.calm[h]++}const p=this.depth[h]>-.06;u[h]>9&&!t&&(e-this.touched[h]>.2?this.onHit(Math.min(1,u[h]/80)):this.onRoll()),p?(this.touched[h]=e,this.sat[h]+=1/60):e-this.touched[h]>.1&&(this.sat[h]=0)}}sub(e,t){const{p:i,v:s,w:r,q:a,p0:o,q0:l,size:c,count:u,n:h,pole:p,touch:f,depth:m}=this,_=this.off>0?0:1;for(let v=0;v<u;v++){if(this.asleep(v)){const W=v*3,G=v*4;for(let Z=0;Z<3;Z++)o[W+Z]=i[W+Z];for(let Z=0;Z<4;Z++)l[G+Z]=a[G+Z];continue}const g=v*3,M=i[g],w=i[g+1],S=i[g+2];let A=0,y=0,d=0;if(this.hand.on&&this.off<=0){const W=this.hand.x-M,G=this.hand.y-w,Z=this.hand.z-S,se=Math.hypot(W,G,Z)||1,he=Math.min(520,34*se)/se,Oe=70/(6+se);this.sat[v]=0,s[g]+=(W*he-G*Oe)*Ut,s[g+1]+=(G*he+W*Oe)*Ut,s[g+2]+=Z*he*Ut;const Y=Math.exp(-3.4*Ut);s[g]*=Y,s[g+1]*=Y,s[g+2]*=Y}else{for(let Y=0;Y<p.length;Y++){const re=Qi[Y],me=re[0]-M,Ae=re[1]-w,F=re[2]-S,V=me*me+Ae*Ae+F*F+3,ae=p[Y]/(V*V);A+=me*ae,y+=Ae*ae,d+=F*ae}const W=Math.hypot(A,y,d)||1,G=Math.hypot(M+.4,(w-3.2)*.5,S-1.5),Z=Math.max(0,Math.min(1,(26-G)/12));let se=_*(this.eager[v]+900/Math.max(9,G))*(1+Z*1.6);const he=Z>0?.6+Z*1.6:.9;if(this.sat[v]>0){f.out(M,w,S,h);const Y=this.was[v]>c[v]*.22,re=Y?-160:_*340;s[g]+=(-h[0]*re+A/W*se*.1)*Ut,s[g+1]+=(-h[1]*re+y/W*se*.1-.6)*Ut,s[g+2]+=(-h[2]*re+d/W*se*.1)*Ut,se=0}else s[g]+=A/W*se*Ut,s[g+1]+=(y/W*se-5)*Ut,s[g+2]+=d/W*se*Ut,G>26&&(s[g]-=d/W*26*Ut,s[g+2]+=A/W*26*Ut);const Oe=Math.exp(-he*Ut);for(let Y=0;Y<3;Y++)s[g+Y]*=Oe}const x=Math.exp(-(this.sat[v]>0?5:.5)*Ut);for(let W=0;W<3;W++)r[g+W]*=x,o[g+W]=i[g+W],i[g+W]+=s[g+W]*Ut;const R=v*4,T=a[R],C=a[R+1],D=a[R+2],N=a[R+3],U=Ut*.5,z=r[g],H=r[g+1],B=r[g+2];l[R]=T,l[R+1]=C,l[R+2]=D,l[R+3]=N,this.put(R,T+U*(z*N+H*D-B*C),C+U*(H*N+B*T-z*D),D+U*(B*N+z*C-H*T),N-U*(z*T+H*C+B*D)),this.was[v]=m[v],m[v]=-9}for(let v=0;v<u;v++)for(let g=v+1;g<u;g++){const M=v*3,w=g*3,S=i[w]-i[M],A=i[w+1]-i[M+1],y=i[w+2]-i[M+2],d=(c[v]+c[g])*.9,x=S*S+A*A+y*y;if(x>=d*d||x===0)continue;const R=this.asleep(v),T=this.asleep(g);if(R&&T)continue;const C=Math.sqrt(x),D=d-C<.25,N=R&&D?0:1/c[v]**3,U=T&&D?0:1/c[g]**3,z=(d-C)/C/(N+U);i[M]-=S*z*N,i[M+1]-=A*z*N,i[M+2]-=y*z*N,i[w]+=S*z*U,i[w+1]+=A*z*U,i[w+2]+=y*z*U}for(let v=0;v<u;v++){const g=v*3,M=v*4,w=c[v];if(this.asleep(v)||f.far(i[g],i[g+1],i[g+2])>w*1.55)continue;const S=vy,A=2.5/(w*w);for(let y=0;y<S.length;y+=3){const d=S[y]*w,x=S[y+1]*w,R=S[y+2]*w,T=a[M],C=a[M+1],D=a[M+2],N=a[M+3],U=2*(C*R-D*x),z=2*(D*d-T*R),H=2*(T*x-C*d),B=d+N*U+C*H-D*z,W=x+N*z+D*U-T*H,G=R+N*H+T*z-C*U,Z=i[g]+B,se=i[g+1]+W,he=i[g+2]+G,Oe=-f.far(Z,se,he);if(Oe>m[v]&&(m[v]=Oe),Oe<=0)continue;f.out(Z,se,he,h);const Y=h[0],re=h[1],me=h[2],Ae=s[g]*Y+s[g+1]*re+s[g+2]*me;-Ae>t[v]&&e-this.touched[v]>.03&&(t[v]=-Ae);const F=Math.min(Oe,.35*w);this.shove(g,M,B,W,G,Y,re,me,F/(1+this.lever(B,W,G,Y,re,me,A)),A);const V=S[y]*w,ae=S[y+1]*w,J=S[y+2]*w,ne=l[M],ge=l[M+1],de=l[M+2],Pe=l[M+3],Re=2*(ge*J-de*ae),Je=2*(de*V-ne*J),Ze=2*(ne*ae-ge*V);let ot=Z-(o[g]+V+Pe*Re+ge*Ze-de*Je),lt=se-(o[g+1]+ae+Pe*Je+de*Re-ne*Ze),ft=he-(o[g+2]+J+Pe*Ze+ne*Je-ge*Re);const gt=ot*Y+lt*re+ft*me;ot-=gt*Y,lt-=gt*re,ft-=gt*me;const _t=Math.hypot(ot,lt,ft);if(_t<1e-7)continue;const L=Math.min(_t,F*2.2+(this.sat[v]>.05?.004:0))/_t;ot*=-L,lt*=-L,ft*=-L;const Q=Math.hypot(ot,lt,ft)||1;this.shove(g,M,B,W,G,ot/Q,lt/Q,ft/Q,Q/(1+this.lever(B,W,G,ot/Q,lt/Q,ft/Q,A)),A)}}for(let v=0;v<u;v++){const g=v*3,M=v*4;for(let z=0;z<3;z++)s[g+z]=(i[g+z]-o[g+z])/Ut;const w=a[M],S=a[M+1],A=a[M+2],y=a[M+3],d=-l[M],x=-l[M+1],R=-l[M+2],T=l[M+3],C=y*T-w*d-S*x-A*R,D=2/Ut*(C<0?-1:1);r[g]=D*(y*d+w*T+S*R-A*x),r[g+1]=D*(y*x-w*R+S*T+A*d),r[g+2]=D*(y*R+w*x-S*d+A*T);const N=Math.hypot(s[g],s[g+1],s[g+2]);if(N>170)for(let z=0;z<3;z++)s[g+z]*=170/N;const U=Math.hypot(r[g],r[g+1],r[g+2]);if(U>22)for(let z=0;z<3;z++)r[g+z]*=22/U}}lever(e,t,i,s,r,a,o){const l=t*a-i*r,c=i*s-e*a,u=e*r-t*s;return(l*l+c*c+u*u)*o}shove(e,t,i,s,r,a,o,l,c,u){const{p:h,q:p}=this;h[e]+=a*c,h[e+1]+=o*c,h[e+2]+=l*c;const f=(s*l-r*o)*c*u*.5,m=(r*a-i*l)*c*u*.5,_=(i*o-s*a)*c*u*.5,v=p[t],g=p[t+1],M=p[t+2],w=p[t+3];this.put(t,v+f*w+m*M-_*g,g+m*w+_*v-f*M,M+_*w+f*g-m*v,w-f*v-m*g-_*M)}put(e,t,i,s,r){const a=this.q,o=Math.hypot(t,i,s,r);a[e]=t/o,a[e+1]=i/o,a[e+2]=s/o,a[e+3]=r/o}}const Lo=110;class Dy{group=new Hn;material;magnet;mesh;clock=Ee.begin;constructor(e){this.material=new yt({uniforms:{...Kt,uKey:{value:new Ve(3.1,2.7,4.6)},uShow:{value:1},uDim:{value:new Ve(1,1,1)}},vertexShader:"varying vec3 vN, vW, vL; void main() { mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.); vW = w.xyz; vL = position + vec3(instanceMatrix[3].w); vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vN, vW, vL; uniform vec3 uKey, uDim; uniform float uShow; ${nn} ${vi}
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
          c *= uDim * uShow; c = c / (1. + max(c.r, max(c.g, c.b)) * .55); float air = 1. - exp(-pow(max(length(cameraPosition - vW) - 60., 0.) * .0062, 1.3)); c = mix(c, haze(-v), air * uHaze); gl_FragColor = vec4(c, 1.); }`}),this.magnet=new Ly(Lo,e),this.mesh=new ac(gy(),this.material,Lo),this.mesh.frustumCulled=!1,this.group.add(this.mesh)}set onHit(e){this.magnet.onHit=e}set onRoll(e){this.magnet.onRoll=e}reset(){this.magnet.reset(),this.clock=Ee.begin}scatter(e){this.magnet.scatter(e)}step(e){const t=this.clock+.016666666666666666;YM.some(i=>i>this.clock&&i<=t)&&this.scatter(!1),this.magnet.step(t,e),this.clock=t}draw(e){const t=this.magnet,i=new it,s=new O,r=new Lt,a=new O;e.updateMatrixWorld();for(let o=0;o<Lo;o++)this.mesh.setMatrixAt(o,i.compose(s.fromArray(t.p,o*3),r.fromArray(t.q,o*4),a.setScalar(t.size[o])).premultiply(e.matrixWorld));this.mesh.instanceMatrix.needsUpdate=!0}}class Ny{mesh;constructor(){this.mesh=new Mt(new rr(900,48,32),new yt({side:qt,depthWrite:!1,uniforms:{...Kt,uShow:{value:1}},vertexShader:"varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform float uShow; ${nn} ${vi} ${Sa} void main() { vec3 n = normalize(d); vec3 c = mix(mix(vec3(.002, .0018, .006), night(n), uNight), mix(haze(n), deep(n), uNight), uHaze); gl_FragColor = vec4(c * uShow, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9}}const Iy=Math.PI*2;function Uy(n,e,t){const i=t*.28,s=e/2,r=t/2,a=[[-s+i,r],[s-i,r],[s,r-i],[s,-r+i],[s-i,-r],[-s+i,-r],[-s,-r+i],[-s,r-i]],o=[],l=[],c=[],u=[],h=256;for(let f=0;f<8;f++){const m=a[f],_=a[(f+1)%8],v=_[0]-m[0],g=_[1]-m[1],M=Math.hypot(v,g),w=-g/M,S=v/M,A=o.length/3;for(let y=0;y<=h;y++)for(const[d,x]of[[m,0],[_,1]]){const R=y/h*Iy,T=n+d[1];o.push(Math.cos(R)*T,Math.sin(R)*T,d[0]),l.push(Math.cos(R)*S,Math.sin(R)*S,w),c.push(y/h,f===0?1+(x?1-i/e:i/e)*.98:f===4?3+x:-1)}for(let y=0;y<h;y++){const d=A+y*2;u.push(d,d+2,d+1,d+1,d+2,d+3)}}const p=new Tt;return p.setAttribute("position",new pt(o,3)),p.setAttribute("normal",new pt(l,3)),p.setAttribute("uv",new pt(c,2)),p.setIndex(u),p}function Fy(){const e=new Tt,t=_i(31),i=Float32Array.from({length:1500*4},t);e.setAttribute("position",new at(new Float32Array(1500*3),3)),e.setAttribute("aSeed",new at(i,4));const s=new yt({transparent:!0,depthWrite:!1,blending:ls,uniforms:{uTime:{value:0},uShow:{value:0},uPixel:{value:800}},vertexShader:"attribute vec4 aSeed; uniform float uTime, uPixel, uShow; varying float vA; void main() { vec3 p = (aSeed.xyz - .5) * vec3(230., 170., 250.) + vec3(sin(uTime * .11 + aSeed.w * 40.) * 9., mod(uTime * (.5 + aSeed.w) * 1.3 + aSeed.y * 170., 170.) - aSeed.y * 170., cos(uTime * .09 + aSeed.x * 40.) * 9.); vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = .10 + .34 * pow(aSeed.w, 6.); gl_PointSize = clamp(s * uPixel / -mv.z, 1., 7.); vA = uShow * clamp(s * uPixel / -mv.z, .15, 1.) * (.4 + .6 * sin(uTime * .8 + aSeed.x * 60.)) * smoothstep(6., 30., -mv.z); }",fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(1.0, .88, 1.5) * max(vA, 0.) * smoothstep(.5, .1, d), 1.); }"}),r=new lc(e,s);return r.frustumCulled=!1,r.renderOrder=6,r}class Oy{group=new Hn;metal;plasma;rings=[];halo;constructor(){this.metal=new yt({side:Zt,transparent:!0,uniforms:{...Kt,uShow:{value:0},uTime:{value:0},uNone:{value:0}},vertexShader:"varying vec3 vN, vW; varying vec2 vUv; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vN, vW; varying vec2 vUv; uniform float uShow, uTime; ${nn} ${vi}
        float groove(float x, float w) { float d = fwidth(x); return 1. - smoothstep(w, w + max(d, .002) * 1.5, abs(x)); }
        float cut(vec2 p) { // graduations and invented characters, engraved in the outer and inner face
          float a = p.x * 360., s = 0.; s = max(s, groove(p.y - .10, .012)); s = max(s, groove(p.y - .90, .012)); s = max(s, groove(p.y - .36, .008));
          float f1 = abs(fract(a) - .5), f10 = abs(fract(a / 10.) - .5); s = max(s, (1. - smoothstep(.06, .06 + fwidth(a) * 1.5, .5 - f1)) * step(.10, p.y) * step(p.y, .24)); s = max(s, (1. - smoothstep(.012, .012 + fwidth(a / 10.) * 1.5, .5 - f10)) * step(.10, p.y) * step(p.y, .36));
          vec2 g = vec2(a / 5., (p.y - .42) / .42); if (g.y > 0. && g.y < 1.) { vec2 id = vec2(floor(g.x), 3.), q = vec2(fract(g.x), g.y); vec3 r = h33(vec3(id, 1.)), t = h33(vec3(id, 7.)); float d = 9.; vec2 A = vec2(.25 + .5 * r.x, .12 + .3 * r.y), B = vec2(.25 + .5 * t.x, .6 + .3 * t.y), C = vec2(.25 + .5 * r.z, .5); vec2 e = B - A, u = q - A; d = min(d, length(u - e * clamp(dot(u, e) / dot(e, e), 0., 1.))); e = C - B; u = q - B; d = min(d, length(u - e * clamp(dot(u, e) / dot(e, e), 0., 1.))); d = min(d, abs(length(q - vec2(.5, .34 + .3 * t.z)) - .13 * step(.45, t.x) - 9. * step(t.x, .45))); s = max(s, 1. - smoothstep(.045, .045 + fwidth(g.x) * 1.4, d)); }
          return s; }
        void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; float s = 0.; if (vUv.y > .999) { vec2 p = vec2(vUv.x, fract(vUv.y - (vUv.y >= 3. ? 3. : 1.))); s = cut(p); }
          float brush = vnoise(vec3(vUv.x * 2600., vUv.y * 40., 1.)); n = normalize(n + (brush - .5) * .10 * vec3(0., 0., 1.)); vec3 rf = reflect(-v, n); float wear = fbm(vW * .11); vec3 f0 = mix(vec3(.34, .31, .42), vec3(.66, .61, .74), wear); float fr = pow(1. - max(dot(n, v), 0.), 5.);
          vec3 c = (f0 + (1. - f0) * fr) * (studio(rf, .24) * .42 + haze(rf) * uHaze * .34); c = mix(c, vec3(.030, .022, .060) + vec3(.55, .42, 1.2) * .10, s * .92);
          float dist = length(cameraPosition - vW); vec3 air = mix(vec3(.004, .0035, .011), haze(-v) , uHaze); c = mix(c, air, (1. - exp(-pow(max(dist - 120., 0.) * .0034, 1.4))) * .85); gl_FragColor = vec4(c, uShow); }`});const e=[[58,3,1,.045,[.4,0,0]],[43.5,1.6,.7,.11,[.46,4.3,0]]];for(const[r,a,o,l,c]of e){const u=new Mt(Uy(r,a,o),this.metal);u.renderOrder=3,this.rings.push({mesh:u,speed:l,lean:c[0],phase:c[1]}),this.group.add(u)}const t=42e3,i=new Float32Array(t*4);for(let r=0;r<t*4;r++)i[r]=Math.random();const s=new Tt;s.setAttribute("position",new at(new Float32Array(t*3),3)),s.setAttribute("aSeed",new at(i,4)),this.plasma=new yt({transparent:!0,depthWrite:!0,blending:ls,uniforms:{uTime:{value:0},uShow:{value:0},uRadius:{value:47},uPixel:{value:800},uWild:{value:.3}},vertexShader:`attribute vec4 aSeed; uniform float uTime, uRadius, uPixel, uWild, uShow; varying float vA; varying vec3 vC; ${nn}
        void main() { float life = fract(aSeed.w + uTime * (.22 + .3 * aSeed.z)), a = aSeed.x * 6.28318 + uTime * .55 + life * .9 * (aSeed.z - .2); vec3 ring = vec3(cos(a), 0., sin(a)); vec3 q = ring * 2.4 + vec3(0., uTime * .5, 0.);
          vec3 tear = vec3(vnoise(q * 1.7) - .5, vnoise(q * 1.7 + 17.) - .5, vnoise(q * 1.7 + 41.) - .5); float loose = pow(aSeed.y, 1.7) * (1. + 5. * uWild * vnoise(q * .8 + 5.)); float rag = smoothstep(.30, .62, vnoise(ring * 3.1 + vec3(0., uTime * .7, 0.))); vec3 p = ring * (uRadius + (aSeed.z - .5) * 1.6) + tear * (3.2 + 15. * loose * life) + vec3(0., (aSeed.y - .5) * .7, 0.) + ring * loose * life * 7.;
          vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = mix(.75, .22, loose) * (1. - life * .6); gl_PointSize = clamp(s * uPixel / -mv.z * .58, 1.2, 6.5); vA = (1. - life) * smoothstep(0., .1, life) * uShow * mix(.62, .8, loose) * (.22 + .95 * rag); vC = mix(vec3(1.6, 1.5, 2.6), vec3(.42, .36, 1.9), smoothstep(.0, .8, loose + life * .5)); }`,fragmentShader:"varying float vA; varying vec3 vC; void main() { float d = length(gl_PointCoord - .5); if (d > .46 || vA < .02) discard; float a = smoothstep(.5, .08, d); gl_FragColor = vec4(vC * a * vA * .62, 1.); }"}),this.halo=new lc(s,this.plasma),this.halo.frustumCulled=!1,this.halo.renderOrder=4,this.group.add(this.halo)}place(e,t,i,s){const r=new O(0,0,1),a=new O(1,0,0),o=new Lt,l=new Lt().setFromUnitVectors(r,s.clone().sub(i).normalize());this.group.position.copy(i);for(const c of this.rings){const u=c.phase+e*c.speed*9,h=c.lean+.13*Math.sin(e*.8+c.phase)+t*.12;c.mesh.quaternion.copy(l).multiply(o.setFromAxisAngle(r,u)).multiply(new Lt().setFromAxisAngle(a,h)).multiply(new Lt().setFromAxisAngle(r,e*c.speed*4-u))}this.halo.rotation.set(.3+.07*Math.sin(e*.5)+t*.05,0,.1+.05*Math.cos(e*.37))}}const zh=[{at:-1,from:[0,0,112],aim:[0,0,0],fov:38},{at:Ee.glass,from:[0,0,136],aim:[0,-7,0],fov:38},{at:Ee.flake,from:[0,0,100],aim:[0,-3,0],fov:38}],ky=n=>zh.findLast(e=>n>=e.at)??zh[0],Bh="float a = .5 + .5 * sin(t * .92 + 1.3 * sin(t * .37)), b = .5 + .5 * sin(t * .53 + 2. + .8 * sin(t * .23)); return a * a * (3. - 2. * a) * (.40 + .60 * b);";class zy{hand=new Be;charge=0;to=new Be;roll(e){this.to.lerp(this.hand,.03),this.rock.rotation.set(.25+.13*Math.sin(e*.17)-.3*this.to.y,.085*e+.32*Math.sin(e*.13)+.42*this.to.x,.1*Math.sin(e*.11+1))}group=new Hn;uniforms={...Kt,uTime:{value:0},uGlow:{value:0},uOpen:{value:0},uFade:{value:1},uAir:{value:1}};rock;air;constructor(){const e=`uniform float uTime;
      float breath(float t) { ${Bh} }
      vec4 cells(vec3 p) { vec3 i = floor(p), f = fract(p), id = vec3(0.); float a = 8., b = 8.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), o = h33(i + g), r = g + o - f; float d = dot(r, r); if (d < a) { b = a; a = d; id = i + g + o; } else if (d < b) b = d; } return vec4(id, sqrt(b) - sqrt(a)); }
      vec3 warp(vec3 p) { return p * .98 + .75 * (vec3(vnoise(p * 1.9), vnoise(p * 1.9 + 9.), vnoise(p * 1.9 + 21.)) - .5) + .20 * (vec3(vnoise(p * 7.), vnoise(p * 7. + 9.), vnoise(p * 7. + 21.)) - .5); }
      float seam(vec3 p) { return cells(warp(p)).w; }
      // a breath goes through the stone from one side to the other, and that side wanders
      float late(vec3 p) { return 1.1 * (1. + dot(normalize(p + .01), normalize(vec3(sin(uTime * .11), cos(uTime * .17), sin(uTime * .07 + 2.) + .3)))); }
      float shape(vec3 p) { vec4 c = cells(warp(p)); float up = .035 * breath(uTime - late(c.xyz)) + .05 * vnoise(c.xyz * 3. + uTime * .16); // every plate rides on it for itself
        return 1. + .34 * (fbm(p * 1.4 + 3.) - .45) + .13 * (abs(vnoise(p * 2.6 + 8.) - .5) * 2. - .4) + .03 * (vnoise(p * 7.) - .5) - .07 * smoothstep(.12, .0, c.w) + up * smoothstep(.0, .10, c.w); }`;this.rock=new Mt(new fc(1,60),new yt({uniforms:this.uniforms,transparent:!0,vertexShader:`centroid varying vec3 vL, vW, vN; uniform float uOpen; ${nn} ${e}
          void main() { vec3 p = normalize(position), t = normalize(cross(p, vec3(.31, .9, .2))), b = cross(p, t); float e = .012; vec3 a0 = p * shape(p), a1 = normalize(p + t * e), a2 = normalize(p + b * e); a1 *= shape(a1); a2 *= shape(a2); vec3 n = normalize(cross(a1 - a0, a2 - a0)); if (dot(n, p) < 0.) n = -n; vL = p; vN = normalize(mat3(modelMatrix) * n); vec4 w = modelMatrix * vec4(a0, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`centroid varying vec3 vL, vW, vN; uniform float uGlow, uOpen, uFade; ${nn} ${vi} ${e}
          void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); n = normalize(n - (dnoise(vL * 9.) - n * dot(dnoise(vL * 9.), n)) * .16 - (dnoise(vL * 26.) - n * dot(dnoise(vL * 26.), n)) * .06);
            float s = seam(vL), px = min(fwidth(s), .05) + .002, facing = smoothstep(.04, .34, dot(normalize(vN), v)), now = breath(uTime - late(vL)), live = .34 + .55 * vnoise(vL * 2.2 + vec3(0., -uTime * .32, uTime * .11)) + .55 * now, alive = smoothstep(.30, .56, vnoise(vL * 1.5 + 11.)), wide = (.006 + .075 * pow(vnoise(vL * 2.7 + 4.), 2.)) * (.25 + .75 * uGlow) * (1. + .45 * now) * alive + uOpen * 1.6; float core = smoothstep(wide + px, wide * .35, s) * facing, lip = exp(-max(s - wide, 0.) * 26.) * alive * facing; // at the rim a crack is thinner than a pixel, and would glitter
            float rough = fbm3(vL * 3.); vec3 rock = mix(vec3(.006, .005, .008), vec3(.034, .027, .038), rough * rough * 1.6) * (.25 + 1.6 * max(dot(n, normalize(vec3(-.5, .8, .5))), 0.)); vec3 c = rock + (.04 + .3 * rough) * studio(reflect(-v, n), .35) * (.04 + .18 * pow(1. - max(dot(n, v), 0.), 4.));
            float vein = .55 + .9 * vnoise(vL * 5. + vec3(0., -uTime * .55, 0.)); c += vec3(.24, .085, .80) * lip * .60 * uGlow * live * vein; c = mix(c, (vec3(1.5, .85, 3.4) + vec3(3.4, 2.7, 3.2) * smoothstep(wide * .5, 0., s)) * vein * live * 1.35, core * smoothstep(0., .15, uGlow)); c += vec3(2.2, 1.5, 4.) * uOpen * uOpen; gl_FragColor = vec4(c, uFade); }`})),this.air=new Mt(new si(1,1),new yt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,depthTest:!1,blending:ls,vertexShader:"varying vec2 q; void main() { q = position.xy * 2.; vec4 c = viewMatrix * modelMatrix[3]; c.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec2 q; uniform float uTime, uGlow, uOpen, uAir; ${nn} float breath(float t) { ${Bh} } void main() { float r = length(q); vec2 d = q / max(r, .001); float ray = .55 + .9 * vnoise(vec3(d * 2.6, uTime * .13)) * vnoise(vec3(d * 7., uTime * .21 + 4.)), smoke = .6 + .8 * fbm(vec3(q * 3.2 + vec2(0., -uTime * .06), uTime * .05)); float a = (exp(-r * r * 9.) * .55 + exp(-r * 4.2) * .5 * ray) * smoke * smoothstep(1., .55, r); gl_FragColor = vec4(vec3(.100, .066, .32) * a * uGlow * (.78 + .32 * breath(uTime - 1.1)) * (1. + 14. * uOpen) * uAir, 1.); }`})),this.air.frustumCulled=!1,this.air.renderOrder=.5,this.rock.renderOrder=1,this.group.add(this.rock,this.air)}place(e,t,i,s,r,a){this.uniforms.uAir.value=(1-s)**1.5;const o=1-(1-s)**2,l=o<.4?1+3.5*o:2.4+5*(o-.4);this.uniforms.uTime.value=t;const c=this.charge;this.uniforms.uGlow.value=i*(1+.35*c),this.uniforms.uOpen.value=Math.min(1,.55*Math.min(1,o*1.6)+.07*c*c*(1-o)),this.uniforms.uFade.value=Math.max(0,1-Math.max(0,(o-.35)/.3))**1.5;const u=(2.6+3.6*Math.min(1,i))*l*r*(1+.5*c*o)*(1-.07*c*(1-o));this.rock.scale.setScalar(Math.max(.001,u)),this.roll(t),this.rock.material.depthTest=a,this.rock.renderOrder=a?1:7,this.air.scale.setScalar(74*r*(1+.35*(l-1))),this.group.position.copy(e);{const h=.1*c*c*(1-o)*r;this.group.position.x+=h*Math.sin(t*71),this.group.position.y+=h*Math.sin(t*83+1)}this.group.visible=s<1}}const Do=1.36,By=.97,Gy=.5,Hy=25,Vy=.04;class Wy{constructor(e,t){this.rest=e,this.n=e.length/3,this.now=e.slice(),this.last=e.slice(),this.hold=new Float32Array(this.n);const i=new Set,s=[];for(let r=0;r<t.length;r+=3)for(let a=0;a<3;a++){const o=t[r+a],l=t[r+(a+1)%3],c=Math.min(o,l)*65536+Math.max(o,l);i.has(c)||(i.add(c),s.push(o,l))}this.thread=Uint16Array.from(s),this.length=Float32Array.from({length:s.length/2},(r,a)=>Math.hypot(...[0,1,2].map(o=>e[s[a*2]*3+o]-e[s[a*2+1]*3+o])))}rest;now;last;n;thread;length;hold;held=-1;awake=0;goal=new O;tension=0;lean=new O;grip=new O(0,0,-999);get holding(){return this.held>=0}grab(e){let t=1/0;const i=this.now,s=this.rest;for(let a=0;a<i.length;a+=3){const o=(i[a]-e.x)**2+(i[a+1]-e.y)**2+(i[a+2]-e.z)**2;o<t&&(t=o,this.held=a)}const r=this.held;for(let a=0;a<this.n;a++){const o=Math.hypot(s[a*3]-s[r],s[a*3+1]-s[r+1],s[a*3+2]-s[r+2]);this.hold[a]=o<Hy?Math.max(0,1-Vy*o):0}this.grip.set(s[r],s[r+1],s[r+2]),this.goal.set(i[r],i[r+1],i[r+2])}drag(e){this.goal.copy(e)}release(){this.held=-1}reset(){this.held=-1,this.awake=0,this.now.set(this.rest),this.last.set(this.rest),this.tension=0,this.lean.set(0,0,0)}step(){const{now:e,last:t,rest:i,n:s,thread:r,length:a,hold:o,held:l}=this;if(l>=0?this.awake=150:this.awake>0&&this.awake--,this.awake<=0)return this.tension>0?(this.reset(),!0):!1;for(let c=0;c<s*3;c+=3){const u=e[c],h=e[c+1],p=e[c+2],f=i[c]-u,m=i[c+1]-h,_=i[c+2]-p,v=f*f+m*m+_*_<(i[c]-t[c])**2+(i[c+1]-t[c+1])**2+(i[c+2]-t[c+2])**2?Gy:By;e[c]+=(u-t[c])*v+f*Do,e[c+1]+=(h-t[c+1])*v+m*Do,e[c+2]+=(p-t[c+2])*v+_*Do,t[c]=u,t[c+1]=h,t[c+2]=p}for(let c=0;c<2;c++){if(l>=0){const u=this.goal.x-e[l],h=this.goal.y-e[l+1],p=this.goal.z-e[l+2];for(let f=0,m=0;f<s;f++,m+=3){const _=o[f];_>0&&(e[m]+=u*_,e[m+1]+=h*_,e[m+2]+=p*_)}}for(let u=0,h=a.length;u<h;u++){const p=c?h-1-u:u,f=r[p*2]*3,m=r[p*2+1]*3,_=e[m]-e[f],v=e[m+1]-e[f+1],g=e[m+2]-e[f+2],M=Math.sqrt(_*_+v*v+g*g);if(M===0)continue;const w=.5*(1-a[p]/M);e[f]+=_*w,e[f+1]+=v*w,e[f+2]+=g*w,e[m]-=_*w,e[m+1]-=v*w,e[m+2]-=g*w}}return l>=0?this.lean.set(e[l]-i[l],e[l+1]-i[l+1],e[l+2]-i[l+2]):this.lean.multiplyScalar(.8),this.tension=Math.min(1,this.lean.length()/30),!0}}const Td=8,zn=1/60/Td,Gh=12;function*qy(n,e,t=130){const i=_i(11),s=n.position,r=s.length/3,a=[],o=new Float32Array(r).fill(1e9),l=x=>{let R=1;for(const T of e)R=Math.min(R,.52+.48*Math.min(1,Math.hypot(s[x*3]-T.on[0],s[x*3+1]-T.on[1],s[x*3+2]-T.on[2])/13));return R},c=new Float32Array(r);for(let x=0;x<r;x++)c[x]=(.75+.5*i())/l(x);for(let x=7,R=0;R<t;R++){yield,a.push(x);let T=-1,C=0;for(let D=0;D<r;D++){const N=Math.hypot(s[D*3]-s[x*3],s[D*3+1]-s[x*3+1],s[D*3+2]-s[x*3+2]);N<o[D]&&(o[D]=N);const U=o[D]*c[D];U>T&&(T=U,C=D)}x=C}const u=Float64Array.from(a.flatMap(x=>[s[x*3],s[x*3+1],s[x*3+2]])),h=(x,R)=>Math.hypot(s[x*3]-u[R*3],s[x*3+1]-u[R*3+1],s[x*3+2]-u[R*3+2]),p=[],f=new Map,m=[],_=[],v=[],g=[],M=[],w=new Int16Array(r),S=new Map;for(let x=0;x<r;x++){x%256===0&&(yield);let R=1e9,T=0;const C=new Float32Array(t);for(let N=0;N<t;N++)C[N]=h(x,N),C[N]<R&&(R=C[N],T=N);w[x]=T;const D=[];for(let N=0;N<t;N++)C[N]<R+1.7&&D.push(N);p.push(D)}const A=(x,R)=>{const T=x*256+R;let C=f.get(T);if(C===void 0){C=m.length/3,f.set(T,C);for(let D=0;D<3;D++)m.push(s[x*3+D]),_.push(n.normal[x*3+D]);for(let D=0;D<4;D++)v.push(n.info[x*4+D]);g.push(R)}return C},y=new Float64Array(t),d=new Float64Array(t*3);for(let x=0;x<n.index.length;x+=3){x%1536===0&&(yield);const[R,T,C]=[n.index[x],n.index[x+1],n.index[x+2]],D=new Set([...p[R],...p[T],...p[C]]);for(const U of D)M.push(A(R,U),A(T,U),A(C,U));const N=w[R];y[N]++;for(let U=0;U<3;U++)d[N*3+U]+=s[R*3+U];for(const[U,z]of[[R,T],[T,C],[C,R]]){const H=Math.min(w[U],w[z]),B=Math.max(w[U],w[z]);if(H!==B){const W=S.get(H*256+B)??[0,0,0,0];W[0]++;for(let G=0;G<3;G++)W[G+1]+=(s[U*3+G]+s[z*3+G])/2;S.set(H*256+B,W)}}}return{R:i,S:u,pos:m,nor:_,inf:v,own:g,idx:M,area:y,sum:d,touch:S,n:t}}class Xy{constructor({R:e,S:t,pos:i,nor:s,inf:r,own:a,idx:o,area:l,sum:c,touch:u,n:h},p,f,m,_){this.begin=p,this.knocks=f,this.pose=m,this.water=_,this.count=h;const v=this.geometry;v.setAttribute("position",new pt(i,3)),v.setAttribute("aRest",new pt(i,3)),v.setAttribute("normal",new pt(s,3)),v.setAttribute("aInfo",new at(Uint8Array.from(r),4,!0)),v.setAttribute("aShard",new pt(a,1)),v.setIndex(o),v.boundingSphere=new ri(new O,120);const g=d=>new Float64Array(h*d),M=[...u.entries()].filter(([,d])=>d[0]>3);this.c=g(3),this.r=g(1),this.mass=g(1),this.p=g(3),this.q=g(4),this.v=g(3),this.w=g(3),this.p0=g(3),this.q0=g(4),this.held=new Uint8Array(h),this.grip=g(1),this.lost=new Uint8Array(h),this.free=new Uint8Array(h);for(let d=0;d<h;d++){const x=Math.max(1,l[d]);for(let R=0;R<3;R++)this.c[d*3+R]=l[d]?c[d*3+R]/x:t[d*3+R];this.r[d]=Math.max(.6,Math.sqrt(x*.055)),this.mass[d]=Math.max(.15,x/550)}this.pair=new Int16Array(M.length*2),this.mid=new Float64Array(M.length*3),this.force=new Float64Array(M.length),this.whole=new Uint8Array(M.length),this.slot=new Int32Array(M.length*2).fill(-1);const w=Gh+1,S=new Float32Array(w*h*4).fill(-1),A=new Uint8Array(h);for(let d=0;d<h;d++)S.set([t[d*3],t[d*3+1],t[d*3+2],this.r[d]],d*w*4);M.forEach(([d,x],R)=>{const T=d>>8,C=d&255;this.pair[R*2]=T,this.pair[R*2+1]=C;for(let D=0;D<3;D++)this.mid[R*3+D]=x[D+1]/x[0];this.force[R]=Math.sqrt(x[0])*(.35+1.3*e()*e())});for(let d=0;d<h;d++){const x=Array.from({length:h},(C,D)=>D).filter(C=>C!==d).sort((C,D)=>Math.hypot(t[C*3]-t[d*3],t[C*3+1]-t[d*3+1],t[C*3+2]-t[d*3+2])-Math.hypot(t[D*3]-t[d*3],t[D*3+1]-t[d*3+1],t[D*3+2]-t[d*3+2])),R=x.filter(C=>u.has(Math.min(C,d)*256+Math.max(C,d))),T=[...R,...x.filter(C=>!R.includes(C))].slice(0,Gh);for(const C of T){const D=(d*w+1+A[d])*4;S.set([t[C*3],t[C*3+1],t[C*3+2],0],D),M.forEach((N,U)=>{this.pair[U*2]===d&&this.pair[U*2+1]===C&&(this.slot[U*2]=D+3),this.pair[U*2]===C&&this.pair[U*2+1]===d&&(this.slot[U*2+1]=D+3)}),A[d]++}}const y=(d,x,R)=>{const T=new rc(d,x,R,An,on);return T.needsUpdate=!0,T};this.map=y(S,w,h),this.pieces=y(new Float32Array(h*8),2,h),this.clock=p,this.reset()}begin;knocks;pose;water;geometry=new Tt;count;pieces;map;c;r;mass;p;q;v;w;p0;q0;pair;mid;force;whole;held;grip;lost;slot;clock;splashes=[];struck=[];free;onBreak=()=>{};onSplash=()=>{};listen=-1;head=new it;turn=new Lt;reset(){const e=_i(5);this.clock=this.begin,this.frame(this.begin),this.splashes.length=0,this.was=1,this.listen=-1,this.struck.length=0;const t=new O;for(let s=0;s<this.count;s++)t.set(this.c[s*3],this.c[s*3+1],this.c[s*3+2]).applyMatrix4(this.head),this.p.set([t.x,t.y,t.z],s*3),this.q.set([this.turn.x,this.turn.y,this.turn.z,this.turn.w],s*4),this.held[s]=1,this.lost[s]=this.free[s]=0,this.grip[s]=1.1+1.6*e();this.v.fill(0),this.w.fill(0),this.whole.fill(1);const i=this.map.image.data;for(const s of this.slot)s>=0&&(i[s]=0);this.map.needsUpdate=!0}frame(e){const t=this.pose(e);this.turn.copy(t.q),this.head.makeRotationFromQuaternion(this.turn).setPosition(t.x,t.y,t.z)}get broken(){let e=0;for(const t of this.whole)e+=1-t;return e/this.whole.length}get left(){let e=0;for(const t of this.held)e+=t;return e/this.count}nearest(e,t,i){let s=8,r=-1;for(let a=0;a<this.count;a++)if(this.held[a]){const o=Math.hypot(this.c[a*3]-e,this.c[a*3+1]-t,this.c[a*3+2]-i);o<s&&(s=o,r=a)}return r}strike(e,t){if(this.nearest(e.x,e.y,e.z)<0)return!1;const i=Math.min(3,this.struck.filter(a=>Math.hypot(a.on[0]-e.x,a.on[1]-e.y,a.on[2]-e.z)<9).length),s=this.left<.66,r=new O(e.x*.07,.25+e.y*.012,.8).normalize().addScaledVector(t,-.3).multiplyScalar(s?82:62+10*i);return this.struck.push({at:this.clock+.001,on:[e.x,e.y,e.z],push:[r.x,r.y,r.z],reach:s?60:5.8+1.2*i,all:s}),!0}to(e){e<this.clock-1e-4&&this.reset();const t=Math.min(...[...this.knocks,...this.struck].map(i=>i.at>this.begin?i.at:1/0))-1/60;if(this.clock<t){this.clock=Math.min(e,t),this.frame(this.clock);const i=new O;for(let s=0;s<this.count;s++)i.set(this.c[s*3],this.c[s*3+1],this.c[s*3+2]).applyMatrix4(this.head).toArray(this.p,s*3),this.turn.toArray(this.q,s*4)}for(;this.clock+1/60<=e+1e-6;)this.step(this.clock+1/60)}step(e){const{p:t,v:i,w:s,c:r,mass:a,count:o,lost:l,r:c}=this,u=new O;for(const h of[...this.knocks,...this.struck])if(h.at>this.clock&&h.at<=e){this.frame(h.at-.001);const p=this.struck.includes(h);if(p&&this.listen<0&&(this.listen=e+.07,this.was=this.left),p)if(h.all)this.held.fill(0);else{const f=this.nearest(...h.on);f>=0&&(this.held[f]=0,this.free[f]=1)}for(let f=0;f<o;f++){const m=f*3,_=Math.hypot(r[m]-h.on[0],r[m+1]-h.on[1],r[m+2]-h.on[2])/h.reach,v=Math.exp(-_*_);if(v<.01)continue;p&&(v>.3||h.all)&&(this.free[f]=1),u.set(r[m]-h.on[0],r[m+1]-h.on[1],r[m+2]-h.on[2]+5).normalize().multiplyScalar(.75*Math.hypot(...h.push)).add(new O(...h.push).multiplyScalar(.55)).multiplyScalar(v/Math.sqrt(a[f]+.35)).applyQuaternion(this.turn),i[m]+=u.x,i[m+1]+=u.y,i[m+2]+=u.z;const g=1.6*v/c[f];s[m]+=u.y*g,s[m+1]-=u.x*g,s[m+2]+=(u.x-u.y)*g*.5}}this.frame(this.clock);for(let h=0;h<Td;h++)this.sub(this.clock+(h+1)*zn);for(let h=0;h<o;h++)l[h]===1&&t[h*3+1]<this.water&&(l[h]=2,this.splashes.push([e,t[h*3],t[h*3+2],c[h]]),this.free[h]&&this.onSplash(c[h]),i[h*3]*=.2,i[h*3+1]*=.15,i[h*3+2]*=.2);this.clock=e,this.listen>0&&e>=this.listen&&(this.listen=-1,this.onBreak(Math.round((this.was-this.left)*this.count),this.left<.04))}was=1;sub(e){const{p:t,q:i,v:s,w:r,p0:a,q0:o,c:l,count:c,held:u,lost:h,grip:p,pair:f,mid:m,force:_,whole:v,r:g}=this,M=new O,w=this.turn;for(let y=0;y<c;y++)if(u[y]){const d=y*3;M.set(l[d],l[d+1],l[d+2]).applyMatrix4(this.head),t[d]-=M.x,t[d+1]-=M.y,t[d+2]-=M.z}const S=w.clone().invert(),A=new Lt;this.frame(e),S.premultiply(w);for(let y=0;y<c;y++)if(u[y]){const d=y*3;M.set(l[d],l[d+1],l[d+2]).applyMatrix4(this.head),t[d]+=M.x,t[d+1]+=M.y,t[d+2]+=M.z,A.fromArray(i,y*4).premultiply(S).toArray(i,y*4)}for(let y=0;y<c;y++){const d=y*3,x=y*4;if(h[y]){s[d+1]-=(h[y]===2?5:46)*zn;const B=Math.exp(-(h[y]===2?3:.15)*zn);for(let W=0;W<3;W++)s[d+W]*=B,r[d+W]*=B}else if(!u[y]){M.set(l[d]*1.16,l[d+1]*1.05,l[d+2]*1.2+1.5).applyMatrix4(this.head);const B=Math.exp(-2.1*zn);for(let G=0;G<3;G++)s[d+G]=(s[d+G]+((G?G===1?M.y:M.z:M.x)-t[d+G])*9*zn)*B,r[d+G]*=Math.exp(-.55*zn);const W=Math.hypot(M.x-t[d],M.y-t[d+1],M.z-t[d+2]);(this.free[y]?W>5:W>13&&y*.618%1>.66)&&(h[y]=1)}u[y]&&Math.hypot(s[d],s[d+1],s[d+2])>17*p[y]&&(u[y]=0);for(let B=0;B<3;B++)a[d+B]=t[d+B],t[d+B]+=s[d+B]*zn;const R=i[x],T=i[x+1],C=i[x+2],D=i[x+3],N=zn*.5,U=r[d],z=r[d+1],H=r[d+2];o[x]=R,o[x+1]=T,o[x+2]=C,o[x+3]=D,this.put(x,R+N*(U*D+z*C-H*T),T+N*(z*D+H*R-U*C),C+N*(H*D+U*T-z*R),D-N*(U*R+z*T+H*C))}for(let y=0;y<v.length;y++){if(!v[y])continue;const d=f[y*2],x=f[y*2+1];this.arm(d,m,y*3,Us),this.arm(x,m,y*3,Fs);const R=t[x*3]+Fs[0]-t[d*3]-Us[0],T=t[x*3+1]+Fs[1]-t[d*3+1]-Us[1],C=t[x*3+2]+Fs[2]-t[d*3+2]-Us[2],D=Math.hypot(R,T,C),N=1-Math.abs(i[d*4]*i[x*4]+i[d*4+1]*i[x*4+1]+i[d*4+2]*i[x*4+2]+i[d*4+3]*i[x*4+3]);if(D>.055*_[y]||N>9e-4*_[y]||h[d]||h[x]){this.part(y);continue}D>1e-7&&this.pull(d,x,Us,Fs,R/D,T/D,C/D,D);for(let U=0;U<4;U++){const z=i[d*4]*i[x*4]+i[d*4+1]*i[x*4+1]+i[d*4+2]*i[x*4+2]+i[d*4+3]*i[x*4+3]<0?-1:1,H=(i[d*4+U]+z*i[x*4+U])/2;i[d*4+U]+=(H-i[d*4+U])*.5,i[x*4+U]+=(z*H-i[x*4+U])*.5}this.norm(d*4),this.norm(x*4)}for(let y=0;y<c;y++){const d=y*3,x=y*4;if(u[y]){M.set(l[d],l[d+1],l[d+2]).applyMatrix4(this.head);const R=M.x-t[d],T=M.y-t[d+1],C=M.z-t[d+2];if(Math.hypot(R,T,C)>.075*p[y])u[y]=0;else{t[d]+=R*.55,t[d+1]+=T*.55,t[d+2]+=C*.55;const N=i[x]*w.x+i[x+1]*w.y+i[x+2]*w.z+i[x+3]*w.w<0?-1:1;i[x]+=(N*w.x-i[x])*.5,i[x+1]+=(N*w.y-i[x+1])*.5,i[x+2]+=(N*w.z-i[x+2])*.5,i[x+3]+=(N*w.w-i[x+3])*.5,this.norm(x)}}else if(!h[y]){M.set(t[d],t[d+1],t[d+2]).applyMatrix4($y.copy(this.head).invert());const R=M.x/10.5,T=(M.y-2)/13,C=(M.z+1)/12,D=Math.hypot(R,T,C);D<1&&D>0&&(M.set(M.x/D,(M.y-2)/D+2,(M.z+1)/D-1).applyMatrix4(this.head),t[d]+=(M.x-t[d])*.12,t[d+1]+=(M.y-t[d+1])*.12,t[d+2]+=(M.z-t[d+2])*.12)}}for(let y=0;y<c;y++)if(!u[y]&&h[y]<2){for(let d=y+1;d<c;d++)if(!u[d]&&h[d]<2){const x=t[d*3]-t[y*3],R=t[d*3+1]-t[y*3+1],T=t[d*3+2]-t[y*3+2],C=(g[y]+g[d])*.42,D=x*x+R*R+T*T;if(D<C*C&&D>0){const N=Math.sqrt(D),U=(C-N)/N*.25;t[y*3]-=x*U,t[y*3+1]-=R*U,t[y*3+2]-=T*U,t[d*3]+=x*U,t[d*3+1]+=R*U,t[d*3+2]+=T*U}}}for(let y=0;y<c;y++){const d=y*3,x=y*4;for(let se=0;se<3;se++)s[d+se]=(t[d+se]-a[d+se])/zn;const R=Math.hypot(s[d],s[d+1],s[d+2]);if(R>160)for(let se=0;se<3;se++)s[d+se]*=160/R;const T=i[x],C=i[x+1],D=i[x+2],N=i[x+3],U=-o[x],z=-o[x+1],H=-o[x+2],B=o[x+3],W=N*B-T*U-C*z-D*H,G=2/zn*(W<0?-1:1);r[d]=G*(N*U+T*B+C*H-D*z),r[d+1]=G*(N*z-T*H+C*B+D*U),r[d+2]=G*(N*H+T*z-C*U+D*B);const Z=Math.hypot(r[d],r[d+1],r[d+2]);if(Z>14)for(let se=0;se<3;se++)r[d+se]*=14/Z}}part(e){this.whole[e]=0;const t=this.map.image.data;for(const i of[this.slot[e*2],this.slot[e*2+1]])i>=0&&(t[i]=1);this.map.needsUpdate=!0}arm(e,t,i,s){const r=this.q,a=e*4,o=t[i]-this.c[e*3],l=t[i+1]-this.c[e*3+1],c=t[i+2]-this.c[e*3+2],u=r[a],h=r[a+1],p=r[a+2],f=r[a+3],m=2*(h*c-p*l),_=2*(p*o-u*c),v=2*(u*l-h*o);s[0]=o+f*m+h*v-p*_,s[1]=l+f*_+p*m-u*v,s[2]=c+f*v+u*_-h*m}pull(e,t,i,s,r,a,o,l){const{p:c,mass:u,r:h}=this,p=2.5/(h[e]*h[e])/u[e],f=2.5/(h[t]*h[t])/u[t],m=i[1]*o-i[2]*a,_=i[2]*r-i[0]*o,v=i[0]*a-i[1]*r,g=s[1]*o-s[2]*a,M=s[2]*r-s[0]*o,w=s[0]*a-s[1]*r,S=1/u[e],A=1/u[t],y=l/(S+A+(m*m+_*_+v*v)*p+(g*g+M*M+w*w)*f);c[e*3]+=r*y*S,c[e*3+1]+=a*y*S,c[e*3+2]+=o*y*S,c[t*3]-=r*y*A,c[t*3+1]-=a*y*A,c[t*3+2]-=o*y*A,this.spin(e*4,m*y*p,_*y*p,v*y*p),this.spin(t*4,-g*y*f,-M*y*f,-w*y*f)}spin(e,t,i,s){const r=this.q,a=r[e],o=r[e+1],l=r[e+2],c=r[e+3];t*=.5,i*=.5,s*=.5,this.put(e,a+t*c+i*l-s*o,o+i*c+s*a-t*l,l+s*c+t*o-i*a,c-t*a-i*o-s*l)}norm(e){const t=this.q;this.put(e,t[e],t[e+1],t[e+2],t[e+3])}put(e,t,i,s,r){const a=this.q,o=Math.hypot(t,i,s,r);a[e]=t/o,a[e+1]=i/o,a[e+2]=s/o,a[e+3]=r/o}show(){this.frame(this.clock);const e=this.pieces.image.data,t=this.head.clone().invert(),i=this.turn.clone().invert(),s=new O,r=new Lt;for(let a=0;a<this.count;a++){s.set(this.p[a*3],this.p[a*3+1],this.p[a*3+2]).applyMatrix4(t),r.set(this.q[a*4],this.q[a*4+1],this.q[a*4+2],this.q[a*4+3]).premultiply(i);const o=a*3;let l=this.held[a]?0:1;this.lost[a]&&(l=2);const c=new O(this.c[o],this.c[o+1],this.c[o+2]),u=s.sub(c.clone().applyQuaternion(r));e.set([u.x,u.y,u.z,l,r.x,r.y,r.z,r.w],a*8)}this.pieces.needsUpdate=!0}}const Us=new Float64Array(3),Fs=new Float64Array(3),$y=new it;class Yy{grid;nx;nxy;max;at;step;unit;band;constructor(e){const t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));this.grid=new Int8Array(e,4+t),this.nx=i.n[0],this.nxy=i.n[0]*i.n[1],this.max=i.n.map(s=>s-1.001),this.at=i.at,this.step=i.step,this.band=i.band,this.unit=i.band/127}far(e,t,i){const s=(e-this.at[0])/this.step,r=(t-this.at[1])/this.step,a=(i-this.at[2])/this.step,o=this.max;if(!(s>0&&r>0&&a>0&&s<o[0]&&r<o[1]&&a<o[2]))return this.band;const l=s|0,c=r|0,u=a|0,h=s-l,p=r-c,f=a-u,m=this.grid,_=this.nx,v=this.nxy,g=l+_*c+v*u,M=m[g]+(m[g+1]-m[g])*h,w=m[g+_]+(m[g+_+1]-m[g+_])*h,S=m[g+v]+(m[g+v+1]-m[g+v])*h,A=m[g+v+_]+(m[g+v+_+1]-m[g+v+_])*h,y=M+(w-M)*p;return(y+(S+(A-S)*p-y)*f)*this.unit}out(e,t,i,s){const a=this.far(e+.4,t,i)-this.far(e-.4,t,i),o=this.far(e,t+.4,i)-this.far(e,t-.4,i),l=this.far(e,t,i+.4)-this.far(e,t,i-.4),c=Math.hypot(a,o,l);if(c<1e-6){const u=Math.hypot(e,t*.4,i)||1;s[0]=e/u,s[1]=t*.4/u,s[2]=i/u;return}s[0]=a/c,s[1]=o/c,s[2]=l/c}}const Ky="varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }",ur="varying vec2 u; uniform vec2 uTexel;",Zy=ur+`
uniform sampler2D tColor, tDepth; uniform vec2 uLens; uniform float uFocus, uRange, uAperture;
float dist(vec2 p) { float z = texture2D(tDepth, p).r * 2. - 1.; return 2. * uLens.x * uLens.y / (uLens.y + uLens.x - z * (uLens.y - uLens.x)); }
void main() {
  vec3 c = vec3(0.); float w = 0., coc = 0., nearest = 1e9;
  for (int i = 0; i < 4; i++) { vec2 p = u + (vec2(float(i & 1), float(i >> 1)) - .5) * uTexel; vec3 s = min(texture2D(tColor, p).rgb, vec3(40.)); float k = 1. / (1. + max(s.r, max(s.g, s.b))); c += s * k; w += k; float d = dist(p); nearest = min(nearest, d); }
  float d = nearest; coc = (d - uFocus); coc = sign(coc) * max(abs(coc) - uRange, 0.) / d * uAperture;
  gl_FragColor = vec4(c / w, clamp(coc, -1., 1.));
}`,Jy=ur+`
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
}`,Qy=ur+`
uniform sampler2D tIn; uniform float uFirst, uKnee;
void main() {
  vec2 t = uTexel; vec3 a = texture2D(tIn, u + t * vec2(-1., -1.)).rgb, b = texture2D(tIn, u + t * vec2(1., -1.)).rgb, c = texture2D(tIn, u + t * vec2(-1., 1.)).rgb, d = texture2D(tIn, u + t * vec2(1., 1.)).rgb, e = texture2D(tIn, u).rgb;
  vec3 s = (a + b + c + d) * .125 + e * .5;
  if (uFirst > .5) { float l = max(s.r, max(s.g, s.b)); s *= smoothstep(uKnee * .5, uKnee * 1.6, l) / (1. + l * .05); }
  gl_FragColor = vec4(s, 1.);
}`,jy=ur+`
uniform sampler2D tIn, tAdd; uniform float uSpread;
void main() { vec3 s = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += texture2D(tIn, u + vec2(float(x), float(y)) * uTexel).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(s / 16. * uSpread + texture2D(tAdd, u).rgb, 1.); }`,e1=ur+`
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
}`,Os=(n,e,t={})=>new yt({vertexShader:Ky,fragmentShader:n,uniforms:{uTexel:{value:new Be},...e},defines:t,depthTest:!1,depthWrite:!1}),tt=n=>({value:n});class t1{constructor(e,t,i){this.renderer=e;const s=un;this.target=new Wt(4,4,{type:s,samples:t,depthTexture:new Ni(4,4,Cn)}),this.half=[0,1].map(()=>new Wt(4,4,{type:s,depthBuffer:!1}));for(let r=0;r<6;r++)this.chain.push(new Wt(4,4,{type:s,depthBuffer:!1})),this.up.push(new Wt(4,4,{type:s,depthBuffer:!1}));this.blur=Os(Jy,{tPrep:tt(null),uRadius:tt(1),uJitter:tt(0)},{TAPS:i}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}renderer;look={focus:160,range:14,aperture:1.25,exposure:1,bloom:.5,knee:1,grain:.05,vignette:.62,fringe:.006,white:0,black:0,sat:1,iris:0,streak:0,ring:0,ringAt:0,ringX:0,ringY:0,time:0};whiteColor=new Ve("#f3ecff");tint=new Ve(1,1,1);shadow=new Ve(.012,.009,.026);target;blind=!1;half;chain=[];up=[];scene=new df;eye=new Sf(-1,1,1,-1,0,1);quad=new Mt(new si(2,2));prep=Os(Zy,{tColor:tt(null),tDepth:tt(null),uLens:tt(new Be),uFocus:tt(1),uRange:tt(1),uAperture:tt(1)});blur;down=Os(Qy,{tIn:tt(null),uFirst:tt(0),uKnee:tt(1)});rise=Os(jy,{tIn:tt(null),tAdd:tt(null),uSpread:tt(.9)});print=Os(e1,{tColor:tt(null),tBlur:tt(null),tBloom:tt(null),tPrep:tt(null),uExposure:tt(1),uBloom:tt(0),uGrain:tt(0),uTime:tt(0),uVignette:tt(0),uFringe:tt(0),uWhite:tt(0),uBlack:tt(0),uAspect:tt(1),uSat:tt(1),uIris:tt(0),uStreak:tt(0),uRing:tt(new ut),uWhiteColor:tt(this.whiteColor),uShadow:tt(this.shadow),uTint:tt(this.tint)});async ready(){for(const[e,t]of[[this.prep,this.half[0]],[this.blur,this.half[0]],[this.down,this.half[0]],[this.rise,this.half[0]],[this.print,null]]){this.quad.material=e,this.renderer.setRenderTarget(t);const i=this.renderer.compileAsync(this.scene,this.eye);this.renderer.setRenderTarget(null),await i}}settle(){this.renderer.readRenderTargetPixels(this.chain[5],0,0,1,1,new Uint16Array(4))}resize(e,t){this.target.setSize(e,t);for(const i of this.half)i.setSize(Math.ceil(e/2),Math.ceil(t/2));this.chain.forEach((i,s)=>{const r=4<<s;i.setSize(Math.max(2,Math.ceil(e/r)),Math.max(2,Math.ceil(t/r))),this.up[s].setSize(i.width,i.height)})}draw(e,t,i){e.uniforms.uTexel.value.set(1/i.width,1/i.height),this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.eye)}render(e,t){const i=this.look,s=this.renderer,r=(c,u)=>{for(const h in u)c.uniforms[h].value=u[h]};s.setRenderTarget(this.target),s.clear(),s.render(e,t);const[a,o]=this.half;this.prep.uniforms.uLens.value.set(t.near,t.far),r(this.prep,{tColor:this.target.texture,tDepth:this.target.depthTexture,uFocus:i.focus,uRange:i.range,uAperture:i.aperture}),this.draw(this.prep,a,this.target),r(this.blur,{tPrep:a.texture,uRadius:a.height*.03}),this.draw(this.blur,o,a);let l=a;this.chain.forEach((c,u)=>{r(this.down,{tIn:l.texture,uFirst:u===0?1:0,uKnee:i.knee}),this.draw(this.down,c,l),l=c});for(let c=this.chain.length-2;c>=0;c--)r(this.rise,{tIn:l.texture,tAdd:this.chain[c].texture}),this.draw(this.rise,this.up[c],l),l=this.up[c];this.print.uniforms.uRing.value.set(i.ringX,i.ringY,i.ringAt,i.ring),r(this.print,{tColor:this.target.texture,tBlur:o.texture,tBloom:l.texture,tPrep:a.texture,uExposure:i.exposure,uBloom:i.bloom,uGrain:i.grain,uTime:i.time,uVignette:i.vignette,uFringe:i.fringe,uWhite:i.white,uBlack:i.black,uAspect:this.target.width/this.target.height,uSat:i.sat,uIris:i.iris,uStreak:i.streak}),this.blind||this.draw(this.print,null,this.target)}}const n1=[..._y.map(([n,e])=>[n,e*.12]),...ta.map(n=>[n.at,n.force])],No=1.2,i1=new O(0,1,0),s1=new Be;function hi(n,e,t){const i=n*e+t*17.13,s=Math.floor(i),r=i-s,a=o=>{const l=Math.sin(o*127.1+t*311.7)*43758.5453;return(l-Math.floor(l))*2-1};return Vt(a(s),a(s+1),r*r*r*(r*(r*6-15)+10))}function r1(n){const e=(i,s,r)=>n<i?0:s*(1-Math.exp(-(n-i)/.18))*Math.exp(-(n-i)/r);return Jt(n,[[0,0],[6.5,.17],[16,.13],[23,.19],[28.4,.02],[29.5,.02],[37,.09],[44,.04],[45.3,.04],[54,.1],[63.5,0]])*(1+.28*Math.sin(n*.61+.8)+.16*Math.sin(n*.27+2))+e(Ee.soften,.52,2.4)+e(Ee.light+.34,.42,2.1)}class a1 extends Dn{constructor(e){super(),this.one=e}one;traverse(e){e(this.one)}traverseVisible(){}}class o1{constructor(e,t,i){this.renderer=e,this.post=new t1(e,t,i),this.scene.add(this.dust,this.seed.group)}renderer;scene=new df;camera=new dn(38,1,2,2200);post;forest=new Cy;swarm;sky=new Ny;instrument=new Oy;dust=Fy();seed=new zy;waited=0;chamber;lake;mask;face;ages;springs;shell;touch;skin;turn=1;lean=0;hand=new O(0,0,60);handSeen=0;company=!1;orbit=0;spun=0;last=-1;time=0;look={angle:.6,tilt:-.72,far:96,speed:.8};async load(e,t){const i=new tm,s=async M=>{const w=await M;return t(),w},[,r,a,o,l,c,u,h,p,f]=await Promise.all([s(this.forest.load(i,e).then(()=>{this.scene.add(this.forest.group)})),s(fetch(`${e}data/her.bin`).then(M=>{if(!M.ok)throw new Error(`her ${M.status}`);return M.arrayBuffer()})),s(i.loadAsync(`${e}tex/stone.webp`)),s(i.loadAsync(`${e}tex/stone-n.webp`)),s(i.loadAsync(`${e}img/portrait.webp`)),s(i.loadAsync(`${e}tex/carving.webp`)),s(i.loadAsync(`${e}tex/rubber.webp`)),s(i.loadAsync(`${e}tex/rubber-grain.webp`)),s(fetch(`${e}data/song.bin`).then(M=>M.arrayBuffer())),s(fetch(`${e}data/touch.bin`).then(M=>{if(!M.ok)throw new Error(`touch ${M.status}`);return M.arrayBuffer()})),s(document.fonts.load('600 40px "Gelasio"'))]);this.pulse=new Uint8Array(p),this.wind();const[m,_]=Py(r);this.skin=await Ws(ba.grow(m)),this.swarm=new Dy(new Yy(f)),this.springs=new Wy(m.cage,m.faces),this.mask=new Mt(this.skin.geometry,(this.ages=Lh(Rh,Ch,Ph))[0]);const v={position:this.skin.position,normal:this.skin.normal,info:this.skin.geometry.attributes.aInfo.array,index:this.skin.geometry.index.array};this.shell=new Xy(await Ws(qy(v,Ih)),Ee.glass,Ih,wa,en-3),await ns(),this.mask.material.uniforms.uPieces.value=this.shell.pieces,this.mask.material.uniforms.uMap.value=this.shell.map;const g=new Tt().setAttribute("position",new at(this.springs.now,3)).setIndex(new at(m.faces,1));g.boundingSphere=new ri(new O(0,3,0),90),this.touch=new Mt(g),this.touch.matrixAutoUpdate=!1,this.face=new Mt((await Ws(ba.grow(_))).geometry,Lh(uy)[0]),await ns(),h.wrapS=h.wrapT=cs,h.anisotropy=8,this.mask.material.uniforms.uCap.value=u,this.mask.material.uniforms.uGrain.value=h,this.face.material.uniforms.uShut.value=.16,c.anisotropy=8,this.mask.material.uniforms.uCarve.value=this.face.material.uniforms.uCarve.value=c,this.mask.material.uniforms.uBehind.value=this.behind.texture,this.mask.renderOrder=1,this.face.renderOrder=2,this.mask.frustumCulled=this.face.frustumCulled=!1,this.chamber=new ay(a,o,l),await ns();{const M=this.forest.uniforms;this.lake=new dy(M.uBark.value,M.uBarkN.value,await Ws(fy())),this.scene.add(this.lake.group)}this.scene.add(this.sky.mesh,this.swarm.group,this.face,this.mask,this.instrument.group,this.chamber.group)}meets(e){return this.mask.updateMatrixWorld(),this.touch.matrixWorld.copy(this.mask.matrixWorld),e.intersectObject(this.touch,!1)[0]?.point??null}async first(){await this.post.ready(),await this.make(this.seed.group),await this.make(this.dust)}async make(e){this.renderer.setRenderTarget(this.post.target);const t=this.renderer.compileAsync(e,this.camera,this.scene);this.renderer.setRenderTarget(null),await t}async warm(e){const t=new Set,i=[],s=new Set;this.scene.traverse(c=>{const u=c.material;if(u&&!t.has(u)){t.add(u),i.push(c);for(const h of Object.values(u.uniforms??{}))h.value instanceof Ot&&h.value.image&&!h.value.isRenderTargetTexture&&s.add(h.value)}});let r=0;const a=[3,40,80,100,117,126,131],o=s.size+i.length+this.ages.length+6+a.length,l=()=>(e(++r/o),ns());for(const c of s){const u=c.image;u.decode&&await u.decode().catch(()=>{}),this.renderer.initTexture(c),await l()}for(const c of i)await this.make(new a1(c)),await l();for(const c of this.ages){const u=new Mt(this.shell.geometry,c);await this.make(u),await l()}this.post.blind=!0;for(let c=0;c<6;c++)this.forest.solo=c,this.draw(3),this.post.settle(),await l();this.forest.solo=-1;for(const c of a)this.draw(c),this.post.settle(),await l();this.post.blind=!1,this.reset()}wait(e,t,i){const s=this.post.look;this.waited=e;for(const a of this.scene.children)a.visible=a===this.dust||a===this.seed.group;const r=this.frame(0,!0);this.openSeed(0,t*(1+.35*i),!0),this.dust.material.uniforms.uTime.value=e,this.dust.material.uniforms.uShow.value=.18*t,Kt.uHaze.value=0,Object.assign(s,{time:e,white:0,black:0,iris:0,streak:0,sat:1,exposure:1.12,aperture:.72,grain:.05,bloom:.62+.25*i,knee:1,vignette:.62,focus:r-8,range:22}),this.last=-1,this.post.render(this.scene,this.camera)}openSeed(e,t,i=!1){const s=this.forest.uniforms,r=new O(0,3,15),a=Yt(e/No),o=e+this.waited;let l=1;if(i||(this.camera.getWorldDirection(r).multiplyScalar(90).add(this.camera.position),l=90/248*(Math.tan(this.camera.fov*Math.PI/360)/Math.tan(15*Math.PI/360))),this.seed.place(r,o,t,a,l,i),a<1){const c=t*(1+this.seed.charge)*(1+7*fn(e/.25))*(1-a)**2;s.uLamp.value.set(0,3,22).applyMatrix4(this.camera.matrixWorldInverse),s.uLampColor.value.add(new Ve(2.7,2,8.6).multiplyScalar(c))}}reset(){this.orbit=this.spun=0,this.last=-1,this.swarm.reset(),this.springs.reset(),this.skin.follow(this.springs.now),this.look.angle=.6}resize(e,t,i,s=i){this.renderer.getPixelRatio()!==i&&this.renderer.setPixelRatio(i);const r=this.renderer.getSize(new Be);(r.x!==e||r.y!==t)&&this.renderer.setSize(e,t);const a=new Be(Math.round(e*s),Math.round(t*s));this.post.resize(a.x,a.y),this.behind.setSize(Math.ceil(a.x/2),Math.ceil(a.y/2)),this.camera.aspect=e/t,this.height=a.y,this.lens()}height=1;lens(){const e=Math.tan(this.camera.fov*Math.PI/360)*2;this.camera.updateProjectionMatrix(),this.forest.uniforms.uFrame.value=e/2*Math.max(.62,this.camera.aspect),this.forest.uniforms.uPixel.value=e/this.height,this.mask&&(this.mask.material.uniforms.uPixel.value=this.face.material.uniforms.uPixel.value=e/this.height),this.instrument.plasma.uniforms.uPixel.value=this.dust.material.uniforms.uPixel.value=this.height/e}ahead(e){return this.read(this.way,Math.min(e,Ee.glass))}climbed(e){const t=Math.max(0,e-Ee.soften),i=Math.max(0,Math.min(e,69)-Ee.surge);return 7e-4*t*t+3.4*i**2.6}draw(e){const t=this.last<0||e<this.last||e-this.last>1?0:e-this.last;t===0&&e!==this.last&&this.jump(),this.last=this.time=e,this.forest.uniforms.uNow.value=e,this.forest.uniforms.uStrokes.value=this.forest.uniforms.uStroke.value.some(o=>e-o.w<5&&e>=o.w)?8:0;const i=e>=Ee.glass,s=e>=Ee.chamber,r=this.post.look;r.time=e,Kt.uWorldTime.value=e,this.feel(e,t)&&this.skin.follow(this.springs.now),this.seed.group.visible=!1,this.forest.group.visible=!i,this.sky.mesh.visible=!s,this.mask.visible=!s&&e<Ee.rise,this.face.visible=!s,this.swarm.group.visible=e<Ee.soften,this.dust.visible=!s,this.instrument.group.visible=i&&!s,this.chamber.group.visible=s,this.post.shadow.setRGB(.012,.009,.026),r.white=r.black=r.iris=r.streak=r.ring=0,r.sat=1,r.exposure=1,r.aperture=.72,r.grain=.05,r.bloom=.5,r.knee=1,r.vignette=.62,this.watch(t);{const o=this.forest.uniforms;o.uReach.value+=((this.among&&e<Ee.surge?1:0)-o.uReach.value)*(1-Math.exp(-(e<Ee.soften?3.2:1.5)*t)),o.uReachWay.value.copy(this.hand).sub(this.camera.position).normalize()}s?this.drawChamber(e):i?this.drawOrbit(e,t):this.drawForest(e),this.mask?.material.uniforms.uScreen.value.set(this.post.target.width,this.post.target.height);const a=i&&!s;if(this.lake.group.visible=a,Kt.uNight.value=a?1:0,a){const o=this.lake,l=this.post.target;o.resize(l.width,l.height),o.set(e,this.instrument.plasma.uniforms.uPixel.value,n1,ta,this.shell.splashes),o.reflect(this.camera),o.water.visible=!1;const c=this.dust.visible;this.dust.visible=!1,this.renderer.setRenderTarget(o.mirror),this.renderer.clear(),this.renderer.render(this.scene,o.eye),this.dust.visible=c,o.water.visible=!0}i&&this.mask.visible&&(this.mask.visible=!1,this.window(e>=Ee.shake||this.shell.left<1),this.renderer.setRenderTarget(this.behind),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.mask.visible=!0),this.post.render(this.scene,this.camera)}among=!1;watch(e){const t=this.face.material.uniforms.uGaze.value,i=this.company?1:0,s=this.face.position;t.lerp(s1.set(.02+i*.36*Yt((this.hand.x-s.x)/34,-1,1),.04+i*.2*Yt((this.hand.y-s.y-3)/26,-1,1)),1-Math.exp(-7*e))}feel(e,t){const i=this.swarm,s=this.springs;let r=!1;if(e<Ee.soften)for(e<i.clock-.5&&i.reset();i.clock+1/60<=e+1e-6;)i.step(e-i.clock>.25);if(e<Ee.soften||e>=Ee.glass||t===0)return s.tension>0&&(s.reset(),r=!0),this.owed=0,r;for(this.owed=Math.min(this.owed+t,3/60);this.owed>=1/60;)this.owed-=1/60,r=s.step()||r;return r}owed=0;jump(){this.orbit=0}frame(e,t=!1){const i=ky(e),s=new O(...i.aim),r=new O(...i.from).sub(s).multiplyScalar(t?262/112:1),a=r.length(),o=t?15:i.fov;return r.multiplyScalar(Vt(1,.42,this.lean)*Math.min(1.5,Math.max(1,.92/this.camera.aspect))).applyAxisAngle(i1,this.orbit),s.y+=3,this.camera.position.copy(s).add(r),t&&s.set(0,3.5,14),this.camera.fov!==o&&(this.camera.fov=o,this.lens()),e>=Ee.glass&&(this.camera.position.y=Math.max(this.camera.position.y,en+3.2)),this.camera.lookAt(s),this.camera.updateMatrixWorld(),a}way=new Float32Array(1);turned=new Float32Array(1);wind(){const e=this.pulse.length/3;this.turned=new Float32Array(e+1),this.way=new Float32Array(e+1);for(let t=0;t<e;t++)this.way[t+1]=this.way[t]+r1(t/60)/60;for(let t=Ee.glass*60;t<e;t++)this.turned[t+1]=this.turned[t]+.5*this.spinSpeed(t/60)/60}read(e,t){const i=Math.max(0,Math.min(e.length-1.001,t*60)),s=Math.floor(i);return Vt(e[s],e[s+1]??e[s],i-s)}pulse=new Uint8Array(3);hits(e,t){const i=Math.max(0,e*60),s=Math.floor(i),r=this.pulse[s*3+t]??0,a=this.pulse[s*3+3+t]??0;return Vt(r,a,i-s)/255}window(e){const t=this.behind,i=t.width,s=t.height,r=new O;if(t.scissorTest=!e,e)return;let a=1,o=-1,l=1,c=-1;this.mask.updateMatrixWorld();for(let p=0;p<8;p++)r.set(p&1?15:-16,p&2?32:-25,p&4?15:-12).applyMatrix4(this.mask.matrixWorld).project(this.camera),a=Math.min(a,r.x),o=Math.max(o,r.x),l=Math.min(l,r.y),c=Math.max(c,r.y);const u=Math.max(0,Math.floor((a/2+.38)*i)),h=Math.max(0,Math.floor((l/2+.34)*s));t.scissor.set(u,h,Math.min(i,Math.ceil((o/2+.62)*i))-u,Math.min(s,Math.ceil((c/2+.66)*s))-h)}async measure(){let e=1e9;for(let t=0;t<14;t++){const i=performance.now();if(this.post.blind=!0,this.draw(80+t/60),this.post.settle(),this.post.blind=!1,e=Math.min(e,performance.now()-i),t>2&&e>150)break;await ns()}return this.reset(),e}behind=new Wt(4,4,{type:un});spinSpeed(e){return Jt(e,[[67.5,1.5],[70,.55],[98,.6],[104,1.7],[113.5,1.1],[120,2.4],[127,1.6]])}drawForest(e){const t=this.mask.material.uniforms,i=this.face.material.uniforms,s=this.forest.uniforms,r=this.post.look,a=e>=Ee.soften?1:0,o=Math.max(0,e-Ee.surge),l=Is(e,Ee.gather,2)*(1-a),c=wh(e,Ee.soften,.72),u=wh(e,Ee.light+.34,1.35),h=this.springs.lean,p=this.springs.tension,f=105*o**2.6;this.mask.position.set(.7*Math.sin(e*.43),.9*Math.sin(e*.61+1)+f,0),this.mask.rotation.set(.03*Math.sin(e*.37+2),.055*Math.sin(e*.29),.014*Math.sin(e*.33));const m=this.frame(e);this.face.position.set(this.mask.position.x+.6,this.mask.position.y-2.2,-19),this.face.rotation.copy(this.mask.rotation),this.face.scale.setScalar(.98),this.face.visible=!0,this.mask.scale.set(1,1,1),this.mask.geometry=this.skin.geometry,this.mask.material=this.ages[a?Ch:Rh],t.uTime.value=e,i.uWhole.value=1,i.uInner.value=i.uMetal.value=0,i.uTime.value=e;const _=(.02+.98*fn(e/No))*(1+l*.5+(e<27.5?.42*this.hits(e,2):0));t.uKey.value.setRGB(5,4.5,5.9).multiplyScalar(_*(1+c*3+u*5)),t.uFill.value.setRGB(1.15,1.2,3.1).multiplyScalar(_*(1+u*2)),i.uKey.value.copy(t.uKey.value).multiplyScalar(.55),i.uWarm.value=a,i.uDusk.value=1,i.uHandLight.value.copy(this.hand),i.uHandColor.value.setRGB(.7,.5,.8).multiplyScalar(this.handSeen),t.uGaze.value.set(Yt((this.hand.x-0)/70,-1,1)*.34*this.handSeen+.05*hi(e,.7,40),Yt((this.hand.y-18)/60,-1,1)*.16*this.handSeen+.03*hi(e,.6,41));const v=[18.5,21.3,24.13,27.32];t.uLid.value=Yt(Jt(e,[[15.62,1],[16.02,.05],[17.2,.12]])+(e>17?.04*Math.sin(e*.7)-.1*l:0)+v.reduce((y,d)=>y+(e<d?fn(1-(d-e)/.11):fn(1-(e-d-.04)/.32)),0));const g=t.uGaze.value;g.x+=Jt(e,[[15.9,-.3],[16.7,-.28],[16.84,.02],[19,.02],[19.12,.36],[21.2,.34],[21.34,-.1],[22.7,-.42],[24.5,-.4],[24.66,0],[26.4,.02],[26.52,.26],[27.15,.26],[27.3,0]]),g.y+=Jt(e,[[27.5,0],[29.3,.12]]),s.uClick.value=this.hits(e,2)*Jt(e,[[0,.5],[15,.5],[27,1.1],[29.4,1.2],[29.5,.4]]),t.uFlash.value=l*.16+c*.6,t.uCrack.value=0,t.uBass.value.setScalar(this.hits(e,0));const M=this.swarm.magnet.strength;t.uField.value=a?0:M*(.3+.45*this.hits(e,0)+.8*l);const w=this.handSeen*(e<Ee.soften?1:.55);t.uHandLight.value.copy(this.hand),t.uHandColor.value.setRGB(1.5,1.15,2.6).multiplyScalar(w),s.uLamp.value.copy(this.hand).applyMatrix4(this.camera.matrixWorldInverse),s.uLampColor.value.setRGB(a?2.6:1.1,a?.95:.85,a?1.2:2).multiplyScalar(w*.9),s.uMoon.value.set(-96,118,92).applyMatrix4(this.camera.matrixWorldInverse),s.uMoonColor.value.setRGB(3.3,2.95,4.7).multiplyScalar(_*(.85+.25*hi(e,.2,9))*(1+u*5+c*2+o)),s.uTime.value=e+this.waited,s.uHer.value.copy(this.mask.position).add(new O(0,3,0)),s.uTension.value=p,s.uHand.value.copy(this.springs.grip).add(this.mask.position),s.uHandPull.value.set(h.x,h.y).multiplyScalar(.55);const S=Jt(e,[[0,.08],[No,1],[27.5,1],[29.4,2.1],[29.5,1.35],[34,1.05],[45,1.1],[64,1.35],[65.3,3]])+u*5+c*2;s.uKey.value.setRGB(.62,.52,1).multiplyScalar(S),s.uMist.value.setRGB(.05,.04,.14).multiplyScalar(.55+.45*S),s.uSky.value.setRGB(.1,.09,.2).multiplyScalar(.7+.3*S);{const y=s.uHer.value.clone().applyMatrix4(this.camera.matrixWorldInverse);s.uMid.value.set(y.x/-y.z,y.y/-y.z+.05,-y.z+26),Kt.uBack.value.set(0,3,0).sub(this.camera.position).normalize()}const A=Math.max(0,e-Ee.soften);s.uFlesh.value=a,s.uFront.value=1.5*(1-Math.exp(-1.25*A)),s.uWet.value=Vt(.8,1.15,fn(A/3)),s.uBreath.value=Jt(e,[[0,.05],[12,.12],[27.5,.16],[29.5,.3],[40,.2],[60,.26],[64,.42]])+.22*a*s.uReach.value,this.openSeed(e,1),this.mask.visible=!0,this.forest.place(this.ahead(e),this.climbed(e),this.camera),a||(this.swarm.draw(this.mask),this.swarm.material.uniforms.uKey.value.copy(t.uKey.value),this.swarm.material.uniforms.uShow.value=_*(1+u*1.5)),this.dust.material.uniforms.uTime.value=e,this.dust.material.uniforms.uShow.value=.1+.25*l+u+.12*this.handSeen,Kt.uHaze.value=0;{const y=fn(A/2.4);this.post.tint.setRGB(Vt(1,1.05,y),Vt(1,.97,y),1),this.post.shadow.setRGB(Vt(.012,.026,y),Vt(.009,.006,y),Vt(.026,.018,y))}r.focus=m-4,r.range=26,r.aperture=1.05,r.white=c**1.4+u**1.6,r.bloom=.5+l*.5+c*1.6+u*2.4,r.exposure=1.12+o*.4,r.streak=Yt((o-.75)/.6)*.34,this.wave(e,Ee.soften,1.4,.06,.84),this.wave(e,Ee.light+.34,1.5,.04,.64),r.iris=e>=Ee.light&&e<Ee.light+.34?fn((e-Ee.light)/.34):0,r.black=fn((e-Ee.black)/.12)}wave(e,t,i,s,r){const a=(e-t)/i,o=this.post.look;if(a<0||a>=1)return;const l=this.mask.position.clone().add(new O(0,3,0)).project(this.camera);o.ring=.95*(1-a),o.ringAt=Vt(s,r,1-(1-a)**4),o.ringX=l.x/2,o.ringY=l.y/2}drawOrbit(e,t){const i=this.mask.material.uniforms,s=this.face.material.uniforms,r=this.post.look;this.orbit+=(this.turn<0?-.16:this.orbit<-.004?.16:0)*t,this.turn>0&&this.orbit>0&&(this.orbit=0),this.spun=this.read(this.turned,e);const a=S=>ta.reduce((A,y)=>{const d=e-S-y.at;return d<0||d>4?A:A+y.force*(1-Math.exp(-26*d))*Math.exp(-2.1*d)*(.78+.22*Math.cos(6.5*d))},0),o=e*.45,l=e>=Ee.shake,c=Math.max(0,e-Ee.flake),u=.55*(l?1:0)*(c?0:1)*this.hits(e,0),h=this.frame(e),p=KM.some(S=>e>=S&&e<S+ZM);e>Ee.turn&&this.camera.rotateZ(.26*((e-Ee.turn)/2.2)**3);const f=c&&e<Ee.shakeAgain?.06+.45*Yt(c/6):0,m=fn((c-1.4)/1.6),_=yy(e),v=new O(hi(e,21,21),hi(e,23,22),hi(e,22,23)).multiplyScalar(f);this.face.quaternion.copy(_.q),f&&this.face.rotateX(.024*f*hi(e,20,24)).rotateY(.024*f*hi(e,19,25)),this.face.position.set(.4,-.5-m,-7.5+m*3.5).applyQuaternion(_.q).add(v).add(new O(_.x,_.y,_.z)),this.face.scale.setScalar(.62+.2*m),this.mask.geometry=this.shell.geometry,this.mask.material=this.ages[Ph],this.mask.scale.set(1,1,1);{const S=wa(e);this.mask.position.set(S.x,S.y,S.z),this.mask.quaternion.copy(S.q),this.mask.visible=S.z<150,this.mask.visible&&(this.shell.to(e),this.shell.show())}s.uWhole.value=1,s.uWarm.value=s.uDusk.value=0;for(const S of[i,s])S.uTime.value=o,S.uFlash.value=0,S.uKey.value.setRGB(4.4,3.9,5.6);i.uMetal.value=Jt(e,[[67.5,.16],[76,.44],[98.4,.6],[113.5,.7]])+.14*Math.abs(a(.12)),i.uCrack.value=l?ta.reduce((S,A)=>S+.085*(.5+Math.abs(A.force))*Is(e,A.at,.1),0)+.55*Sy(e):1;for(const S of[i,s])S.uBass.value.setScalar(u);s.uInner.value=Jt(e,[[98.4,0],[120,.25],[127,.8]]),s.uMetal.value=Jt(e,[[98.4,0],[120,.42],[122.9,.5],[125.4,.1]]);const g=e>=Ee.handLight&&e<Ee.shake?this.handSeen*Is(e,Ee.handLight,1.2):0;for(const S of[i,s])S.uHandLight.value.copy(this.hand),S.uHandColor.value.setRGB(3.4,3,5).multiplyScalar(g);Kt.uBack.value.set(0,3,0).sub(this.camera.position).normalize().add(new O(0,.1,0)).normalize(),Kt.uHaze.value=p?0:Jt(e,[[67.5,1],[124,1],[126,1.15]]);const M=this.instrument;M.metal.uniforms.uShow.value=1-Is(e,Ee.flake,8),M.metal.uniforms.uTime.value=e,M.plasma.uniforms.uTime.value=o,M.plasma.uniforms.uShow.value=Jt(e,[[67.5,.8],[70,1],[78,1],[88,.7]])*(1-Is(e,Ee.flake,8)),M.plasma.uniforms.uWild.value=.25+.6*Math.abs(a(.05)),M.halo.position.y=Jt(e,[[96,-7],[98.4,-19],[113,-19],[115,-9]]),M.place(this.spun,1.6*a(.02),new O(0,3,0),this.camera.position),this.dust.material.uniforms.uTime.value=e,this.dust.material.uniforms.uShow.value=.35,r.focus=h-5,r.range=h>122?90:h>90?26:13,r.aperture=.75,r.bloom=p?.16:.24,r.knee=1.7,r.vignette=.5;const w=fn((e-119)/4);this.post.tint.setRGB(Vt(.93,1.07,w),Vt(1,.99,w),Vt(1.07,.93,w)),r.black=1-(1-(1-Yt((e-Ee.black-2.52)/.7))**2)}drawChamber(e){this.post.tint.setRGB(1,1,1);const t=this.chamber,i=this.post.look,s=this.look,r=15+s.far*Math.sin(s.tilt),a=s.far*Math.cos(s.tilt);this.camera.position.set(Math.sin(s.angle)*a,r,Math.cos(s.angle)*a),this.camera.fov!==42&&(this.camera.fov=42,this.lens()),this.camera.lookAt(0,15,0),this.camera.updateMatrixWorld(),t.update(e,this.camera),i.focus=s.far+40,i.range=90,i.aperture=.35,i.bloom=.24,i.vignette=.6,i.exposure=1}}function l1(n,e){const t=Math.min(Math.max(n,e?1:1.5),e?1.5:2),i=[t,...[1.5,1.25].filter(r=>r<t)],s=i[i.length-1];return[...i.map(r=>({fine:r,plain:e})),...e?[]:[{fine:s,plain:!0}],...[1,.8].filter(r=>r<s).map(r=>({fine:r,plain:!0}))]}class c1{constructor(e){this.list=e}list;step=0;mean=1/60;slow=0;well=0;since=0;climbed=!1;best=0;from=0;before=0;settled=!1;get now(){return this.list[this.step]}begin(e,t){const i=r=>e*(this.list[r].fine/this.list[0].fine)**2,s=this.list.length-1;if(e>30)for(;this.step<s&&i(this.step)>20;)this.step++;else if(e>12)for(;this.step<s&&this.list[this.step].fine>t&&this.list[this.step+1].fine>=t&&!this.list[this.step+1].plain;)this.step++;this.best=this.step}feel(e){if(this.mean+=(e-this.mean)*.04,this.since+=e,this.settled)return!1;if(this.slow=this.mean>1/47?this.slow+e:0,this.well=this.mean<1/56?this.well+e:0,this.slow>1.5&&this.since>2.5){if(this.climbed&&this.since<12&&(this.best=this.step+1),this.step<=this.from||!this.before)this.from=this.step,this.before=this.mean;else if(this.step-this.from>=2&&this.mean>this.before*.93)return this.settled=!0,this.go(this.from,!0);if(this.step<this.list.length-1)return this.go(this.step+1,!1)}return this.well>6&&this.step>this.best?(this.before=0,this.go(this.step-1,!0)):!1}go(e,t){return this.step=e,this.climbed=t,this.slow=this.well=this.since=0,!0}}const u1="./",Ad=new URLSearchParams(location.search),Rd=matchMedia("(pointer: coarse)").matches,ys=new tx({antialias:!1,powerPreference:"high-performance"});document.body.append(ys.domElement);const cn=new my,Ft=new o1(ys,4,Rd?28:48),Ac=()=>Math.min(devicePixelRatio,2),Pi=new c1(l1(Ac(),Rd)),Ca=()=>{Ft.resize(innerWidth,innerHeight,Ac(),Pi.now.fine),Ft.forest.plain=Pi.now.plain,Ft.lake&&(Ft.lake.plain=Pi.now.plain)};addEventListener("resize",Ca);Ca();const Rc=Ad.has("still");let os=performance.now(),Hh=0,Io=0,Uo=0;const h1=n=>{const e=Math.min(.1,(n-os)/1e3);os=n,Hh+=e,Io+=(.12+.88*cn.grown-Io)*(1-Math.exp(-e*1.8)),Uo+=((cn.near?1:0)-Uo)*(1-Math.exp(-e*5)),Ft.seed.charge=Math.min(1,Math.max(0,Ft.seed.charge+(cn.holding?e/2.8:-e*1.6))),Ft.seed.hand.set(cn.hand.x,cn.hand.y),Ft.wait(Hh,Io,Uo)};Rc||Ft.first().then(()=>{os=performance.now(),ys.setAnimationLoop(h1)});try{let n=0,e=0;const t=()=>cn.progress(n*.225+e/11*.225);await Promise.all([jM((i,s)=>{n=i/s,t()}),Ft.load(u1,()=>{e++,t()})]),Rc||(await Ft.warm(i=>cn.progress(.45+.52*i)),Pi.begin(await Ft.measure(),Ac()),Ca(),cn.progress(1))}catch(n){throw cn.fail("the light did not catch — please reload"),n}Ft.lake.plain=Pi.now.plain;const f1=py(Ft,ys.domElement);Object.assign(window,{__show:{at:n=>Ft.draw(n),show:Ft,engine:vn,renderer:ys,quality:Pi,post:Ft.post,songTime:xd,startSong:_d},__ready:!0});Rc?cn.remove():(cn.onHold=n=>{n?vn.core.resume().then(()=>{cn.holding&&vn.charge.trigger()}):vn.charge.stopAll()},await cn.ready(),await _d(Number(Ad.get("t")??0)),os=performance.now(),ys.setAnimationLoop(n=>{const e=Math.min(.1,(n-os)/1e3);os=n,f1(e),Ft.draw(xd()),!(document.hidden||e>=.1)&&Pi.feel(e)&&Ca()}));
