(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Sc="188",pp=0,yu=1,mp=2,ha=1,gp=2,js=3,wi=0,sn=1,Gt=2,xs=0,ar=1,ws=2,Mu=3,Su=4,wc=5,ps=100,vp=101,_p=102,xp=103,yp=104,Mp=200,wa=201,Sp=202,wp=203,wf=204,hr=205,bp=206,Ep=207,Tp=208,Ap=209,Rp=210,Cp=211,Pp=212,Lp=213,Dp=214,cl=0,fr=1,ul=2,dr=3,hl=4,fl=5,dl=6,pl=7,bf=0,Np=1,Ip=2,li=0,Ef=1,Tf=2,Af=3,Rf=4,Cf=5,Pf=6,Lf=7,Df=300,bi=301,Hi=302,fa=303,da=304,Vi=1e3,ri=1001,ml=1002,Lt=1003,eo=1004,wu=1005,cn=1006,Up=1007,bs=1008,yn=1009,Nf=1010,If=1011,pr=1012,bc=1013,Un=1014,mn=1015,hn=1016,Ec=1017,Tc=1018,Es=1020,Uf=35902,Ff=35899,Of=1021,kf=1022,Nn=1023,hi=1026,ti=1027,Ac=1028,Rc=1029,Wi=1030,Cc=1031,Pc=1033,pa=33776,ma=33777,ga=33778,va=33779,gl=35840,vl=35841,_l=35842,xl=35843,yl=36196,Ml=37492,Sl=37496,wl=37488,bl=37489,ba=37490,El=37491,Tl=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Ll=37813,Dl=37814,Nl=37815,Il=37816,Ul=37817,Fl=37818,Ol=37819,kl=37820,zl=37821,Bl=36492,Gl=36494,Hl=36495,Vl=36283,Wl=36284,Ea=36285,ql=36286,Fp=3200,bu=0,Op=1,Mi="",ln="srgb",Ta="srgb-linear",Aa="linear",_t="srgb",to=7680,kp=519,zp=512,Bp=513,Gp=514,zf=515,Hp=516,Vp=517,Bf=518,Gf=519,Wp=35044,Ra=35048,Eu="300 es",In=2e3,Ca=2001;function qp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xp(){const n=mr("canvas");return n.style.display="block",n}const Tu={};function Au(...n){const e="THREE."+n.shift();console.log(e,...n)}function Hf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=Hf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=Hf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ai(...n){const e=n.join(" ");e in Tu||(Tu[e]=!0,qe(...n))}function $p(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Yp={[cl]:cl,[ul]:dl,[hl]:hl,[dr]:fl,[fr]:fr,[dl]:ul,[pl]:pl,[fl]:dr};class Xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],no=Math.PI/180,Xl=180/Math.PI;function Mr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function Kp(n,e){return(n%e+e)%e}function io(n,e,t){return(1-t)*n+t*e}function $l(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Lc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Jp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class ke{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==d||h!==g){let v=l*f+c*d+h*g+u*_;v<0&&(f=-f,d=-d,g=-g,_=-_,v=-v);let m=1-o;if(v<.9995){const x=Math.acos(v),M=Math.sin(x);m=Math.sin(m*x)/M,o=Math.sin(o*x)/M,l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+_*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+_*o;const x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ru.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return so.copy(this).projectOnVector(e),this.sub(so)}reflect(e){return this.sub(so.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const so=new U,Ru=new Ht;class $e{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=s[0],v=s[3],m=s[6],x=s[1],M=s[4],w=s[7],A=s[2],S=s[5],p=s[8];return r[0]=a*_+o*x+l*A,r[3]=a*v+o*M+l*S,r[6]=a*m+o*w+l*p,r[1]=c*_+h*x+u*A,r[4]=c*v+h*M+u*S,r[7]=c*m+h*w+u*p,r[2]=f*_+d*x+g*A,r[5]=f*v+d*M+g*S,r[8]=f*m+d*w+g*p,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ro.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ro.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ro=new $e,Cu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){const n={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ta]:{primaries:e,whitePoint:i,transfer:Aa,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}const rt=Qp();function ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Yi;class jp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yi===void 0&&(Yi=mr("canvas")),Yi.width=e.width,Yi.height=e.height;const s=Yi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Yi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ci(t[i]/255)*255):t[i]=ci(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let em=0;class Dc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ao(s[a].image)):r.push(ao(s[a]))}else r=ao(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ao(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}let tm=0;const oo=new U;class Kt extends Xi{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,i=ri,s=ri,r=cn,a=bs,o=Nn,l=yn,c=Kt.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Mr(),this.name="",this.source=new Dc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oo).x}get height(){return this.source.getSize(oo).y}get depth(){return this.source.getSize(oo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Df;Kt.DEFAULT_ANISOTROPY=1;class at{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=nt(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],v=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+v)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,w=(d+1)/2,A=(m+1)/2,S=(h+f)/4,p=(u+_)/4,y=(g+v)/4;return M>w&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=p/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=y/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=p/r,s=y/r),this.set(i,s,r,t),this}let x=Math.sqrt((v-g)*(v-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(v-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nm extends Xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qt extends nm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Vf extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class im extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class lt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,u,f,d,g,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,d,g,_,v)}set(e,t,i,s,r,a,o,l,c,h,u,f,d,g,_,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){const f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sm,e,rm)}lookAt(e,t,i){const s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),mi.crossVectors(i,fn),mi.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),mi.crossVectors(i,fn)),mi.normalize(),Dr.crossVectors(fn,mi),s[0]=mi.x,s[4]=Dr.x,s[8]=fn.x,s[1]=mi.y,s[5]=Dr.y,s[9]=fn.y,s[2]=mi.z,s[6]=Dr.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],v=i[10],m=i[14],x=i[3],M=i[7],w=i[11],A=i[15],S=s[0],p=s[4],y=s[8],T=s[12],b=s[1],C=s[5],P=s[9],L=s[13],N=s[2],I=s[6],z=s[10],O=s[14],q=s[3],W=s[7],V=s[11],te=s[15];return r[0]=a*S+o*b+l*N+c*q,r[4]=a*p+o*C+l*I+c*W,r[8]=a*y+o*P+l*z+c*V,r[12]=a*T+o*L+l*O+c*te,r[1]=h*S+u*b+f*N+d*q,r[5]=h*p+u*C+f*I+d*W,r[9]=h*y+u*P+f*z+d*V,r[13]=h*T+u*L+f*O+d*te,r[2]=g*S+_*b+v*N+m*q,r[6]=g*p+_*C+v*I+m*W,r[10]=g*y+_*P+v*z+m*V,r[14]=g*T+_*L+v*O+m*te,r[3]=x*S+M*b+w*N+A*q,r[7]=x*p+M*C+w*I+A*W,r[11]=x*y+M*P+w*z+A*V,r[15]=x*T+M*L+w*O+A*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],v=e[11],m=e[15],x=l*d-c*f,M=o*d-c*u,w=o*f-l*u,A=a*d-c*h,S=a*f-l*h,p=a*u-o*h;return t*(_*x-v*M+m*w)-i*(g*x-v*A+m*S)+s*(g*M-_*A+m*p)-r*(g*w-_*S+v*p)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],v=e[14],m=e[15],x=t*o-i*a,M=t*l-s*a,w=t*c-r*a,A=i*l-s*o,S=i*c-r*o,p=s*c-r*l,y=h*_-u*g,T=h*v-f*g,b=h*m-d*g,C=u*v-f*_,P=u*m-d*_,L=f*m-d*v,N=x*L-M*P+w*C+A*b-S*T+p*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/N;return e[0]=(o*L-l*P+c*C)*I,e[1]=(s*P-i*L-r*C)*I,e[2]=(_*p-v*S+m*A)*I,e[3]=(f*S-u*p-d*A)*I,e[4]=(l*b-a*L-c*T)*I,e[5]=(t*L-s*b+r*T)*I,e[6]=(v*w-g*p-m*M)*I,e[7]=(h*p-f*w+d*M)*I,e[8]=(a*P-o*b+c*y)*I,e[9]=(i*b-t*P-r*y)*I,e[10]=(g*S-_*w+m*x)*I,e[11]=(u*w-h*S-d*x)*I,e[12]=(o*T-a*C-l*y)*I,e[13]=(t*C-i*T+s*y)*I,e[14]=(_*M-g*A-v*x)*I,e[15]=(h*A-u*M+f*x)*I,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,_=a*h,v=a*u,m=o*u,x=l*c,M=l*h,w=l*u,A=i.x,S=i.y,p=i.z;return s[0]=(1-(_+m))*A,s[1]=(d+w)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(d-w)*S,s[5]=(1-(f+m))*S,s[6]=(v+x)*S,s[7]=0,s[8]=(g+M)*p,s[9]=(v-x)*p,s[10]=(1-(f+_))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ki.set(s[0],s[1],s[2]).length();const o=Ki.set(s[4],s[5],s[6]).length(),l=Ki.set(s[8],s[9],s[10]).length();r<0&&(a=-a),An.copy(this);const c=1/a,h=1/o,u=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=In,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===In)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ca)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=In,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===In)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ca)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ki=new U,An=new lt,sm=new U(0,0,0),rm=new U(1,1,1),mi=new U,Dr=new U,fn=new U,Lu=new lt,Du=new Ht;class $n{constructor(e=0,t=0,i=0,s=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Du.setFromEuler(this),this.setFromQuaternion(Du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class Nc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let am=0;const Nu=new U,Zi=new Ht,Zn=new lt,Nr=new U,Os=new U,om=new U,lm=new Ht,Iu=new U(1,0,0),Uu=new U(0,1,0),Fu=new U(0,0,1),Ou={type:"added"},cm={type:"removed"},Ji={type:"childadded",child:null},lo={type:"childremoved",child:null};let co=!0,uo=!0;class kn extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();const e=new U,t=new $n,i=new Ht,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new $e}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=co,this.matrixWorldAutoUpdate=uo,this.matrixWorldNeedsUpdate=!1,this.layers=new Nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Uu,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return Nu.copy(e).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Uu,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nr.copy(e):Nr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Os,Nr,this.up):Zn.lookAt(Nr,Os,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Zn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ou),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),lo.child=e,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ou),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),co}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),co=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uo=e}}kn.DEFAULT_UP=new U(0,1,0);class Mn extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const um={type:"move"};class ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),m=this._getHandJoint(c,_);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(um)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Li={h:0,s:0,l:0};function fo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class He{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=Kp(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=fo(a,r,e+1/3),this.g=fo(a,r,e),this.b=fo(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){const i=Wf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return rt.workingToColorSpace(nn.copy(this),e),Math.round(nt(nn.r*255,0,255))*65536+Math.round(nt(nn.g*255,0,255))*256+Math.round(nt(nn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(nn.copy(this),t);const i=nn.r,s=nn.g,r=nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=ln){rt.workingToColorSpace(nn.copy(this),e);const t=nn.r,i=nn.g,s=nn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(Li),Rn.s===0&&(Rn.h=Li.h),Li.s===0&&(Li.h=Rn.h);const i=io(Rn.h,Li.h,t),s=io(Rn.s,Li.s,t),r=io(Rn.l,Li.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new He;He.NAMES=Wf;class Ic extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Cn=new U,Jn=new U,po=new U,Qn=new U,Qi=new U,ji=new U,ku=new U,mo=new U,go=new U,vo=new U,_o=new at,xo=new at,yo=new at;class Si{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Cn.subVectors(e,t),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Cn.subVectors(s,t),Jn.subVectors(i,t),po.subVectors(e,t);const a=Cn.dot(Cn),o=Cn.dot(Jn),l=Cn.dot(po),c=Jn.dot(Jn),h=Jn.dot(po),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return _o.setScalar(0),xo.setScalar(0),yo.setScalar(0),_o.fromBufferAttribute(e,t),xo.fromBufferAttribute(e,i),yo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_o,r.x),a.addScaledVector(xo,r.y),a.addScaledVector(yo,r.z),a}static isFrontFacing(e,t,i,s){return Cn.subVectors(i,t),Jn.subVectors(e,t),Cn.cross(Jn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Cn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Si.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Qi.subVectors(s,i),ji.subVectors(r,i),mo.subVectors(e,i);const l=Qi.dot(mo),c=ji.dot(mo);if(l<=0&&c<=0)return t.copy(i);go.subVectors(e,s);const h=Qi.dot(go),u=ji.dot(go);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Qi,a);vo.subVectors(e,r);const d=Qi.dot(vo),g=ji.dot(vo);if(g>=0&&d<=g)return t.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ji,o);const v=h*g-d*u;if(v<=0&&u-h>=0&&d-g>=0)return ku.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(ku,o);const m=1/(v+_+f);return a=_*m,o=f*m,t.copy(i).addScaledVector(Qi,a).addScaledVector(ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ti{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ir.copy(i.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ks),Ur.subVectors(this.max,ks),es.subVectors(e.a,ks),ts.subVectors(e.b,ks),ns.subVectors(e.c,ks),!Mo(hm,es,ts,ns,Ur)))return!1;gi.subVectors(ts,es),vi.subVectors(ns,ts),Di.subVectors(es,ns);let t=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Di.z,Di.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Di.z,0,-Di.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Di.y,Di.x,0];return Mo(t,es,ts,ns,Ur)?(Fr.crossVectors(gi,vi),t=[Fr.x,Fr.y,Fr.z],Mo(t,es,ts,ns,Ur)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const jn=[new U,new U,new U,new U,new U,new U,new U,new U],Pn=new U,Ir=new Ti,es=new U,ts=new U,ns=new U,gi=new U,vi=new U,Di=new U,ks=new U,Ur=new U,Fr=new U,Ni=new U,hm=[1,0,0,0,1,0,0,0,1];function Mo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ni.fromArray(n,r);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),h=i.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ut=new U,Or=new ke;let fm=0;class Ke extends Xi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wp,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?Lc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zp(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jp(e,this.array)}}class qf extends Ke{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xf extends Ke{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ot extends Ke{constructor(e,t,i){super(new Float32Array(e),t,i)}}const dm=new Ti,zs=new U,So=new U;class di{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):dm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);const t=zs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(zs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(So.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(So)),this.expandByPoint(zs.copy(e.center).sub(So))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let pm=0;const vn=new lt,wo=new kn,is=new U,dn=new Ti,Bs=new Ti,Gn=new U,kr=new U,zr=new U;class Et extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qp(e)?Xf:qf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return wo.lookAt(e),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(kr.addVectors(this.boundingBox.min,dn.min),zr.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(kr),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(kr.addVectors(dn.min,Bs.min),zr.addVectors(dn.max,Bs.max),dn.expandByPoint(kr),dn.expandByPoint(zr)):(dn.expandByPoint(Bs.min),dn.expandByPoint(Bs.max))}dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gn.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(e,c),Gn.add(is)),s=Math.max(s,i.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new U,l[T]=new U;const h=new U,u=new U,f=new U,d=new ke,g=new ke,_=new ke,v=new U,m=new U;function x(T,b,C){c[T]=c[b]=c[C]=1,h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,C),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,b),_.fromBufferAttribute(r,C),u.sub(h),f.sub(h),g.sub(d),_.sub(d);const P=1/(g.x*_.y-_.x*g.y);isFinite(P)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(P),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(P),o[T].add(v),o[b].add(v),o[C].add(v),l[T].add(m),l[b].add(m),l[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,b=M.length;T<b;++T){const C=M[T],P=C.start,L=C.count;for(let N=P,I=Math.min(e.count,P+L);N<I;N+=3)x(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const w=new U,A=new U,S=new U,p=new U;function y(T){S.fromBufferAttribute(s,T),p.copy(S);const b=o[T];w.copy(b),w.sub(S.multiplyScalar(S.dot(b))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),A.crossVectors(p,b);const P=A.dot(l[T])<0?-1:1;a.setXYZW(T,w.x,w.y,w.z,P)}for(let T=0,b=i.count;T<b;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ke(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),_=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,v),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,v=l.length;_<v;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Ke(f,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bo=new U,mm=new U,gm=new $e;class Dn{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=bo.subVectors(i,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(bo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||gm.getNormalMatrix(e),s=this.coplanarPoint(bo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vm=0;class Sr extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=ar,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wf,this.blendDst=hr,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Dn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ei=new U,Eo=new U,Br=new U,Gr=new U;class Uc{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Eo.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Eo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Br),o=Gr.dot(this.direction),l=-Gr.dot(Br),c=Gr.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Eo).addScaledVector(Br,f),d}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);const i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,_=t.y-a.y,v=t.z-a.z,m=i.x-a.x,x=i.y-a.y,M=i.z-a.z,w=Math.abs(l),A=Math.abs(c),S=Math.abs(h);let p,y,T,b,C,P,L,N,I,z,O,q;if(w>=A&&w>=S?(T=l,P=u,I=g,q=m,l>=0?(p=c,y=h,b=f,C=d,L=_,N=v,z=x,O=M):(p=h,y=c,b=d,C=f,L=v,N=_,z=M,O=x)):A>=S?(T=c,P=f,I=_,q=x,c>=0?(p=h,y=l,b=d,C=u,L=v,N=g,z=M,O=m):(p=l,y=h,b=u,C=d,L=g,N=v,z=m,O=M)):(T=h,P=d,I=v,q=M,h>=0?(p=l,y=c,b=u,C=f,L=g,N=_,z=m,O=x):(p=c,y=l,b=f,C=u,L=_,N=g,z=x,O=m)),T===0)return null;const W=p/T,V=y/T,te=1/T,le=b-W*P,Ce=C-V*P,$=L-W*I,se=N-V*I,ae=z-W*q,Me=O-V*q,B=ae*se-Me*$,X=le*Me-Ce*ae,oe=$*Ce-se*le;if(s){if(B<0||X<0||oe<0)return null}else if((B<0||X<0||oe<0)&&(B>0||X>0||oe>0))return null;const Q=B+X+oe;if(Q===0)return null;const j=te*(B*P+X*I+oe*q);return(Q>0?j<0:j>0)?null:this.at(j/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $f extends Sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zu=new lt,Ii=new Uc,Hr=new di,Bu=new U,Vr=new U,Wr=new U,qr=new U,Gu=new U,Hu=new U,Vu=new U,Xr=new ke,$r=new ke,Yr=new ke,To=new at,Kr=new at,Wu=new U,Zr=new U;class xt extends kn{constructor(e=new Et,t=new $f){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){Kr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const u=l[c];u!==0&&(To.fromBufferAttribute(a[c],t),o?Kr.addScaledVector(To,u):Kr.addScaledVector(To.sub(i),u))}i.add(Kr)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(r),Ii.copy(e.ray).recast(e.near),!(Hr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Hr,Bu)===null||Ii.origin.distanceToSquared(Bu)>(e.far-e.near)**2))&&(zu.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(zu),!(i.boundingBox!==null&&Ii.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const v=f[g],m=a[v.materialIndex],x=Math.max(v.start,d.start),M=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let w=x,A=M;w<A;w+=3){const S=o.getX(w),p=o.getX(w+1),y=o.getX(w+2);s=Jr(this,m,e,i,c,h,u,S,p,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let v=g,m=_;v<m;v+=3){const x=o.getX(v),M=o.getX(v+1),w=o.getX(v+2);s=Jr(this,a,e,i,c,h,u,x,M,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const v=f[g],m=a[v.materialIndex],x=Math.max(v.start,d.start),M=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let w=x,A=M;w<A;w+=3){const S=w,p=w+1,y=w+2;s=Jr(this,m,e,i,c,h,u,S,p,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let v=g,m=_;v<m;v+=3){const x=v,M=v+1,w=v+2;s=Jr(this,a,e,i,c,h,u,x,M,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function _m(n,e,t,i,s,r,a,o){let l;if(e.side===sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===wi,o),l===null)return null;Zr.copy(o),Zr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:n}}function Jr(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Vr),n.getVertexAttribute("position",l,Wr),n.getVertexAttribute("position",c,qr);const h=_m(n,e,t,i,Vr,Wr,qr,Wu);if(h){const u=new U;Si.getBarycoord(Wu,Vr,Wr,qr,u),s&&(n.getVertexAttribute("uv",o,Xr),n.getVertexAttribute("uv",l,$r),n.getVertexAttribute("uv",c,Yr),h.uv=new ke().addScaledVector(Xr,u.x).addScaledVector($r,u.y).addScaledVector(Yr,u.z)),r&&(n.getVertexAttribute("uv1",o,Xr),n.getVertexAttribute("uv1",l,$r),n.getVertexAttribute("uv1",c,Yr),h.uv1=new ke().addScaledVector(Xr,u.x).addScaledVector($r,u.y).addScaledVector(Yr,u.z)),a&&(n.getVertexAttribute("normal",o,Gu),n.getVertexAttribute("normal",l,Hu),n.getVertexAttribute("normal",c,Vu),h.normal=new U().addScaledVector(Gu,u.x).addScaledVector(Hu,u.y).addScaledVector(Vu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new U,materialIndex:0};Si.getNormal(Vr,Wr,qr,f.normal),h.face=f,h.barycoord=u}return h}class Fc extends Kt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Lt,h=Lt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pa extends Ke{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ss=new lt,qu=new lt,Qr=[],Xu=new Ti,xm=new lt,Gs=new xt,Hs=new di;class Oc extends xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ss),Xu.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(Xu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ss),Hs.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(i),e.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),qu.multiplyMatrices(i,ss),Gs.matrixWorld=qu,Gs.raycast(e,Qr);for(let a=0,o=Qr.length;a<o;a++){const l=Qr[a];l.instanceId=r,l.object=this,t.push(l)}Qr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fc(new Float32Array(s*this.count),s,this.count,Ac,mn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ui=new di,ym=new ke(.5,.5),jr=new U;class La{constructor(e=new Dn,t=new Dn,i=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=In,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],v=r[10],m=r[11],x=r[12],M=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,m-g,A-x).normalize(),s[1].setComponents(c+a,d+h,m+g,A+x).normalize(),s[2].setComponents(c+o,d+u,m+_,A+M).normalize(),s[3].setComponents(c-o,d-u,m-_,A-M).normalize(),i)s[4].setComponents(l,f,v,w).normalize(),s[5].setComponents(c-l,d-f,m-v,A-w).normalize();else if(s[4].setComponents(c-l,d-f,m-v,A-w).normalize(),t===In)s[5].setComponents(c+l,d+f,m+v,A+w).normalize();else if(t===Ca)s[5].setComponents(l,f,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);const t=ym.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(jr.x=s.normal.x>0?e.max.x:e.min.x,jr.y=s.normal.y>0?e.max.y:e.min.y,jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $u=new lt;class kc{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];$u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new La),i[s].setFromProjectionMatrix($u,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new La),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new kc().copy(this)}}class Mm extends Sr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yu=new lt,Yl=new Uc,ea=new di,ta=new U;class wr extends kn{constructor(e=new Et,t=new Mm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,e.ray.intersectsSphere(ea)===!1)return;Yu.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(Yu);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,_=d;g<_;g++){const v=c.getX(g);ta.fromBufferAttribute(u,v),Ku(ta,v,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,_=d;g<_;g++)ta.fromBufferAttribute(u,g),Ku(ta,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ku(n,e,t,i,s,r,a){const o=Yl.distanceSqToPoint(n);if(o<t){const l=new U;Yl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Yf extends Kt{constructor(e=[],t=bi,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kf extends Kt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qi extends Kt{constructor(e,t,i=Un,s,r,a,o=Lt,l=Lt,c,h=hi,u=1){if(h!==hi&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Zf extends qi{constructor(e,t=Un,i=bi,s,r,a=Lt,o=Lt,l,c=hi){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Jf extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ds extends Et{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(_,v,m,x,M,w,A,S,p,y,T){const b=w/p,C=A/y,P=w/2,L=A/2,N=S/2,I=p+1,z=y+1;let O=0,q=0;const W=new U;for(let V=0;V<z;V++){const te=V*C-L;for(let le=0;le<I;le++){const Ce=le*b-P;W[_]=Ce*x,W[v]=te*M,W[m]=N,c.push(W.x,W.y,W.z),W[_]=0,W[v]=0,W[m]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(le/p),u.push(1-V/y),O+=1}}for(let V=0;V<y;V++)for(let te=0;te<p;te++){const le=f+te+I*V,Ce=f+te+I*(V+1),$=f+(te+1)+I*(V+1),se=f+(te+1)+I*V;l.push(le,Ce,se),l.push(Ce,$,se),q+=6}o.addGroup(d,q,T),d+=q,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class zc extends Et{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new U,h=new ke;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Bc extends Et{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],v=i/2;let m=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function x(){const w=new U,A=new U;let S=0;const p=(t-e)/i;for(let y=0;y<=r;y++){const T=[],b=y/r,C=b*(t-e)+e;for(let P=0;P<=s;P++){const L=P/s,N=L*l+o,I=Math.sin(N),z=Math.cos(N);A.x=C*I,A.y=-b*i+v,A.z=C*z,u.push(A.x,A.y,A.z),w.set(I,p,z).normalize(),f.push(w.x,w.y,w.z),d.push(L,1-b),T.push(g++)}_.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){const b=_[T][y],C=_[T+1][y],P=_[T+1][y+1],L=_[T][y+1];(e>0||T!==0)&&(h.push(b,C,L),S+=3),(t>0||T!==r-1)&&(h.push(C,P,L),S+=3)}c.addGroup(m,S,0),m+=S}function M(w){const A=g,S=new ke,p=new U;let y=0;const T=w===!0?e:t,b=w===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,v*b,0),f.push(0,b,0),d.push(.5,.5),g++;const C=g;for(let P=0;P<=s;P++){const N=P/s*l+o,I=Math.cos(N),z=Math.sin(N);p.x=T*z,p.y=v*b,p.z=T*I,u.push(p.x,p.y,p.z),f.push(0,b,0),S.x=I*.5+.5,S.y=z*.5*b+.5,d.push(S.x,S.y),g++}for(let P=0;P<s;P++){const L=A+P,N=C+P;w===!0?h.push(N,N+1,L):h.push(N+1,N,L),y+=3}c.addGroup(m,y,w===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gc extends Et{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new U,w=new U,A=new U;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],w),d(t[S+2],A),l(M,w,A,x)}function l(x,M,w,A){const S=A+1,p=[];for(let y=0;y<=S;y++){p[y]=[];const T=x.clone().lerp(w,y/S),b=M.clone().lerp(w,y/S),C=S-y;for(let P=0;P<=C;P++)P===0&&y===S?p[y][P]=T:p[y][P]=T.clone().lerp(b,P/C)}for(let y=0;y<S;y++)for(let T=0;T<2*(S-y)-1;T++){const b=Math.floor(T/2);T%2===0?(f(p[y][b+1]),f(p[y+1][b]),f(p[y][b])):(f(p[y][b+1]),f(p[y+1][b+1]),f(p[y+1][b]))}}function c(x){const M=new U;for(let w=0;w<r.length;w+=3)M.x=r[w+0],M.y=r[w+1],M.z=r[w+2],M.normalize().multiplyScalar(x),r[w+0]=M.x,r[w+1]=M.y,r[w+2]=M.z}function h(){const x=new U;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const w=v(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;a.push(w,1-A)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const M=a[x+0],w=a[x+2],A=a[x+4],S=Math.max(M,w,A),p=Math.min(M,w,A);S>.9&&p<.1&&(M<.2&&(a[x+0]+=1),w<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,M){const w=x*3;M.x=e[w+0],M.y=e[w+1],M.z=e[w+2]}function g(){const x=new U,M=new U,w=new U,A=new U,S=new ke,p=new ke,y=new ke;for(let T=0,b=0;T<r.length;T+=9,b+=6){x.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),w.set(r[T+6],r[T+7],r[T+8]),S.set(a[b+0],a[b+1]),p.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),A.copy(x).add(M).add(w).divideScalar(3);const C=v(A);_(S,b+0,x,C),_(p,b+2,M,C),_(y,b+4,w,C)}}function _(x,M,w,A){A<0&&x.x===1&&(a[M]=x.x-1),w.x===0&&w.z===0&&(a[M]=A/2/Math.PI+.5)}function v(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gc(e.vertices,e.indices,e.radius,e.detail)}}class Hc extends Gc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hc(e.radius,e.detail)}}class Ai extends Et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],_=[],v=[];for(let m=0;m<h;m++){const x=m*f-a;for(let M=0;M<c;M++){const w=M*u-r;g.push(w,-x,0),_.push(0,0,1),v.push(M/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){const M=x+c*m,w=x+c*(m+1),A=x+1+c*(m+1),S=x+1+c*m;d.push(M,w,S),d.push(w,A,S)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vc extends Et{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const f=(t-e)/s,d=new U,g=new ke;for(let _=0;_<=s;_++){for(let v=0;v<=i;v++){const m=r+v/i*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const v=_*(i+1);for(let m=0;m<i;m++){const x=m+v,M=x,w=x+i+1,A=x+i+2,S=x+1;o.push(M,w,S),o.push(w,A,S)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class br extends Et{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new U,f=new U,d=[],g=[],_=[],v=[];for(let m=0;m<=i;m++){const x=[],M=m/i,w=a+M*o,A=e*Math.cos(w),S=Math.sqrt(e*e-A*A);let p=0;m===0&&a===0?p=.5/t:m===i&&l===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){const T=y/t,b=s+T*r;u.x=-S*Math.cos(b),u.y=A,u.z=S*Math.sin(b),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),v.push(T+p,1-M),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){const M=h[m][x+1],w=h[m][x],A=h[m+1][x],S=h[m+1][x+1];(m!==0||a>0)&&d.push(M,w,S),(m!==i-1||l<Math.PI)&&d.push(w,A,S)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ts(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Zu(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Zu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function an(n){const e={};for(let t=0;t<n.length;t++){const i=Ts(n[t]);for(const s in i)e[s]=i[s]}return e}function Zu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const wm={clone:Ts,merge:an};var bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vt extends Sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=Sm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(s.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new at().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Tm extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Am extends Sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rm extends Sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ao={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ju(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ju(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ju(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Cm{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Pm=new Cm;class Wc{constructor(e){this.manager=e!==void 0?e:Pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Wc.DEFAULT_MATERIAL_NAME="__DEFAULT";const rs=new WeakMap;class Lm extends Wc{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ao.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=rs.get(a);u===void 0&&(u=[],rs.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=mr("img");function l(){h(),t&&t(this);const u=rs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}rs.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ao.remove(`image:${e}`);const f=rs.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}rs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ao.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Dm extends Wc{constructor(e){super(e)}load(e,t,i,s){const r=new Kt,a=new Lm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}const na=new U,ia=new Ht,Hn=new U;class jf extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(na,ia,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(na,ia,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const _i=new U,Qu=new ke,ju=new ke;class _n extends jf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xl*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,ju),t.subVectors(ju,Qu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(no*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class qc extends jf{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const as=-90,os=1;class Xc extends kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(as,os,e,t);s.layers=this.layers,this.add(s);const r=new _n(as,os,e,t);r.layers=this.layers,this.add(r);const a=new _n(as,os,e,t);a.layers=this.layers,this.add(a);const o=new _n(as,os,e,t);o.layers=this.layers,this.add(o);const l=new _n(as,os,e,t);l.layers=this.layers,this.add(l);const c=new _n(as,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===In)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Nm extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const eh=new lt;class Im{constructor(e,t,i=0,s=1/0){this.ray=new Uc(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Nc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return eh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eh),this}intersectObject(e,t=!0,i=[]){return Kl(e,this,i,t),i.sort(th),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Kl(e[s],this,i,t);return i.sort(th),i}}function th(n,e){return n.distance-e.distance}function Kl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Kl(r[a],e,t,!0)}}function nh(n,e,t,i){const s=Um(i);switch(t){case Of:return n*e;case Ac:return n*e/s.components*s.byteLength;case Rc:return n*e/s.components*s.byteLength;case Wi:return n*e*2/s.components*s.byteLength;case Cc:return n*e*2/s.components*s.byteLength;case kf:return n*e*3/s.components*s.byteLength;case Nn:return n*e*4/s.components*s.byteLength;case Pc:return n*e*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ga:case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vl:case xl:return Math.max(n,16)*Math.max(e,8)/4;case gl:case _l:return Math.max(n,8)*Math.max(e,8)/2;case yl:case Ml:case wl:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sl:case ba:case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bl:case Gl:case Hl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ea:case ql:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Um(n){switch(n){case yn:case Nf:return{byteLength:1,components:1};case pr:case If:case hn:return{byteLength:2,components:1};case Ec:case Tc:return{byteLength:2,components:4};case Un:case bc:case mn:return{byteLength:4,components:1};case Uf:case Ff:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sc}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sc);function ed(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Fm(n){const e=new WeakMap;function t(l,c){const h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){const u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){const _=f[d],v=f[g];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++d,f[d]=v)}f.length=d+1;for(let g=0,_=f.length;g<_;g++){const v=f[g];n.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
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
#endif`,Wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ANISOTROPY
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,I0=`uniform sampler2D dfgLUT;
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
}`,U0=`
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform float backgroundBlurriness;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,Vg=`#if DEPTH_PACKING == 3200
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
}`,Wg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
}`,ev=`#define MATCAP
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
}`,tv=`#define MATCAP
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
}`,nv=`#define NORMAL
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
}`,iv=`#define NORMAL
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
}`,sv=`#define PHONG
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
}`,rv=`#define PHONG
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
}`,av=`#define STANDARD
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
}`,ov=`#define STANDARD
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
}`,lv=`#define TOON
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
}`,cv=`#define TOON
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
}`,uv=`uniform float size;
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
}`,hv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,dv=`uniform vec3 color;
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
}`,pv=`uniform float rotation;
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
}`,mv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Om,alphahash_pars_fragment:km,alphamap_fragment:zm,alphamap_pars_fragment:Bm,alphatest_fragment:Gm,alphatest_pars_fragment:Hm,aomap_fragment:Vm,aomap_pars_fragment:Wm,batching_pars_vertex:qm,batching_vertex:Xm,begin_vertex:$m,beginnormal_vertex:Ym,bsdfs:Km,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:a0,defaultnormal_vertex:o0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:u0,emissivemap_pars_fragment:h0,colorspace_fragment:f0,colorspace_pars_fragment:d0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:R0,envmap_vertex:_0,fog_vertex:x0,fog_pars_vertex:y0,fog_fragment:M0,fog_pars_fragment:S0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:b0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:N0,lights_physical_pars_fragment:I0,lights_fragment_begin:U0,lights_fragment_maps:F0,lights_fragment_end:O0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:H0,map_fragment:V0,map_pars_fragment:W0,map_particle_fragment:q0,map_particle_pars_fragment:X0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:K0,morphcolor_vertex:Z0,morphnormal_vertex:J0,morphtarget_pars_vertex:Q0,morphtarget_vertex:j0,normal_fragment_begin:eg,normal_fragment_maps:tg,normal_pars_fragment:ng,normal_pars_vertex:ig,normal_vertex:sg,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:lg,iridescence_pars_fragment:cg,opaque_fragment:ug,packing:hg,premultiplied_alpha_fragment:fg,project_vertex:dg,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:xg,shadowmap_vertex:yg,shadowmask_pars_fragment:Mg,skinbase_vertex:Sg,skinning_pars_vertex:wg,skinning_vertex:bg,skinnormal_vertex:Eg,specularmap_fragment:Tg,specularmap_pars_fragment:Ag,tonemapping_fragment:Rg,tonemapping_pars_fragment:Cg,transmission_fragment:Pg,transmission_pars_fragment:Lg,uv_pars_fragment:Dg,uv_pars_vertex:Ng,uv_vertex:Ig,worldpos_vertex:Ug,background_vert:Fg,background_frag:Og,backgroundCube_vert:kg,backgroundCube_frag:zg,cube_vert:Bg,cube_frag:Gg,depth_vert:Hg,depth_frag:Vg,distance_vert:Wg,distance_frag:qg,equirect_vert:Xg,equirect_frag:$g,linedashed_vert:Yg,linedashed_frag:Kg,meshbasic_vert:Zg,meshbasic_frag:Jg,meshlambert_vert:Qg,meshlambert_frag:jg,meshmatcap_vert:ev,meshmatcap_frag:tv,meshnormal_vert:nv,meshnormal_frag:iv,meshphong_vert:sv,meshphong_frag:rv,meshphysical_vert:av,meshphysical_frag:ov,meshtoon_vert:lv,meshtoon_frag:cv,points_vert:uv,points_frag:hv,shadow_vert:fv,shadow_frag:dv,sprite_vert:pv,sprite_frag:mv};class $c extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:xs});r.uniforms.tEquirect.value=t;const a=new xt(s,r),o=t.minFilter;return t.minFilter===bs&&(t.minFilter=cn),new Xc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class td{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xc(1,10,null),this._boxMesh=new xt(new Ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===bi||e.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ih(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Da(n,e,t){return new $c(n,{minFilter:bs,generateMipmaps:e,type:hn,colorSpace:Ta,depthBuffer:t})}function Ns(n,e,t){return new vt({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:sn,blending:xs,depthTest:!1,depthWrite:!1})}function ih(n){return Ns(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sh(n){return Ns(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const gv=256,rh=256,vv=512;class _v{constructor(e){this._cubeMapGenerator=new td(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($l(6/r),16),gv),o=Math.min(2*a,rh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Da(a,!1,!1),i.texture.minFilter=cn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xv());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===bi||e.mapping===Hi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max($l(s),rh),vv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Da(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function xv(){return Ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Te={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Xn={basic:{uniforms:an([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:an([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:an([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:an([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:an([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new He(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:an([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:an([Te.points,Te.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:an([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:an([Te.common,Te.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:an([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:an([Te.sprite,Te.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:an([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:an([Te.lights,Te.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Xn.physical={uniforms:an([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const sa={r:0,b:0,g:0},yv=new lt,nd=new $e;nd.set(-1,0,0,0,1,0,0,0,1);function Mv(n,e,t,i,s,r){const a=new He(0);let o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){const p=S.mapping;(p===bi||p===Hi||p===fa||p===da)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=v(A):S=e.get(S)}return S}function v(A){const S=A.background;let p=d.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(A,p));const y=A.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==y){const T=S.image;if(!(T&&(S.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;g===null&&(g=new _v(n)),p.renderTarget=g.fromTexture(S,y,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function m(A){let S=!1;const p=_(A);p===null?M(a,o):p&&p.isColor&&(M(p,1),S=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(A,S){const p=_(S);p&&p.isCubeTexture?(c===void 0&&(c=new xt(new Ds(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Ts(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nd),c.material.toneMapped=rt.getTransfer(p.colorSpace)!==_t,(h!==p||u!==p.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new xt(new Ai(2,2),new vt({name:"BackgroundMaterial",uniforms:Ts(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=rt.getTransfer(p.colorSpace)!==_t,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,S){A.getRGB(sa,Qf(n)),t.buffers.color.setClear(sa.r,sa.g,sa.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:m,addToRenderList:x,dispose:w}}function Sv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(C,P,L,N,I){let z=!1;const O=u(C,N,L,P);r!==O&&(r=O,c(r.object)),z=d(C,N,L,I),z&&g(C,N,L,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,w(C,P,L,N),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,P,L,N){const I=N.wireframe===!0;let z=i[P.id];z===void 0&&(z={},i[P.id]=z);const O=C.isInstancedMesh===!0?C.id:0;let q=z[O];q===void 0&&(q={},z[O]=q);let W=q[L.id];W===void 0&&(W={},q[L.id]=W);let V=W[I];return V===void 0&&(V=f(l()),W[I]=V),V}function f(C){const P=[],L=[],N=[];for(let I=0;I<t;I++)P[I]=0,L[I]=0,N[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:N,object:C,attributes:{},index:null}}function d(C,P,L,N){const I=r.attributes,z=P.attributes;let O=0;const q=L.getAttributes();for(const W in q)if(q[W].location>=0){const te=I[W];let le=z[W];if(le===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(le=C.instanceColor)),te===void 0||te.attribute!==le||le&&te.data!==le.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function g(C,P,L,N){const I={},z=P.attributes;let O=0;const q=L.getAttributes();for(const W in q)if(q[W].location>=0){let te=z[W];te===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(te=C.instanceColor));const le={};le.attribute=te,te&&te.data&&(le.data=te.data),I[W]=le,O++}r.attributes=I,r.attributesNum=O,r.index=N}function _(){const C=r.newAttributes;for(let P=0,L=C.length;P<L;P++)C[P]=0}function v(C){m(C,0)}function m(C,P){const L=r.newAttributes,N=r.enabledAttributes,I=r.attributeDivisors;L[C]=1,N[C]===0&&(n.enableVertexAttribArray(C),N[C]=1),I[C]!==P&&(n.vertexAttribDivisor(C,P),I[C]=P)}function x(){const C=r.newAttributes,P=r.enabledAttributes;for(let L=0,N=P.length;L<N;L++)P[L]!==C[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function M(C,P,L,N,I,z,O){O===!0?n.vertexAttribIPointer(C,P,L,I,z):n.vertexAttribPointer(C,P,L,N,I,z)}function w(C,P,L,N){_();const I=N.attributes,z=L.getAttributes(),O=P.defaultAttributeValues;for(const q in z){const W=z[q];if(W.location>=0){let V=I[q];if(V===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),V!==void 0){const te=V.normalized,le=V.itemSize,Ce=e.get(V);if(Ce===void 0)continue;const $=Ce.buffer,se=Ce.type,ae=Ce.bytesPerElement,Me=se===n.INT||se===n.UNSIGNED_INT||V.gpuType===bc;if(V.isInterleavedBufferAttribute){const B=V.data,X=B.isInterleavedBuffer===!0?B.stride:B.itemSize,oe=V.offset;if(B.isInstancedInterleavedBuffer||B.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q,B.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Q=0;Q<W.locationSize;Q++)v(W.location+Q);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Q=0;Q<W.locationSize;Q++)M(W.location+Q,le/W.locationSize,se,te,X*ae,(oe+le/W.locationSize*Q)*ae,Me)}else{if(V.isInstancedBufferAttribute){for(let B=0;B<W.locationSize;B++)m(W.location+B,V.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let B=0;B<W.locationSize;B++)v(W.location+B);n.bindBuffer(n.ARRAY_BUFFER,$);for(let B=0;B<W.locationSize;B++)M(W.location+B,le/W.locationSize,se,te,le*ae,le/W.locationSize*B*ae,Me)}}else if(O!==void 0){const te=O[q];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(W.location,te);break;case 3:n.vertexAttrib3fv(W.location,te);break;case 4:n.vertexAttrib4fv(W.location,te);break;default:n.vertexAttrib1fv(W.location,te)}}}}x()}function A(){T();for(const C in i){const P=i[C];for(const L in P){const N=P[L];for(const I in N){const z=N[I];for(const O in z)h(z[O].object),delete z[O];delete N[I]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;const P=i[C.id];for(const L in P){const N=P[L];for(const I in N){const z=N[I];for(const O in z)h(z[O].object),delete z[O];delete N[I]}}delete i[C.id]}function p(C){for(const P in i){const L=i[P];for(const N in L){const I=L[N];if(I[C.id]===void 0)continue;const z=I[C.id];for(const O in z)h(z[O].object),delete z[O];delete I[C.id]}}}function y(C){for(const P in i){const L=i[P],N=C.isInstancedMesh===!0?C.id:0,I=L[N];if(I!==void 0){for(const z in I){const O=I[z];for(const q in O)h(O[q].object),delete O[q];delete I[z]}delete L[N],Object.keys(L).length===0&&delete i[P]}}}function T(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:v,disableUnusedAttributes:x}}function wv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Nn&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){const y=p===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==yn&&p!==mn&&!y&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:w,maxSamples:A,samples:S}}function Ev(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Dn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,v=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!v)r?h(null):c();else{const x=r?0:i,M=x*4;let w=m.clippingState||null;l.value=w,w=h(g,f,M,d);for(let A=0;A!==M;++A)w[A]=t[A];m.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let v=null;if(_!==0){if(v=l.value,g!==!0||v===null){const m=d+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<m)&&(v=new Float32Array(m));for(let M=0,w=d;M!==_;++M,w+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(v,w),v[w+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}const ah=256,Tv=3,Av=20,id=256,sd=16,Rv=3,Cv=new U,Pv=new He;class Na{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new td(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Cv}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Pv));const v=new Xc(i,s,h);return v.position.copy(o),v.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ah,$l(e))}_fromTexture(e,t){e.mapping===bi||e.mapping===Hi?this._setSize(e.image.length===0?ah:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Da(e,!1,!1),i=Math.log2(e)-Tv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Da(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lv(),this._integrationMaterial=Dv());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sd);for(let a=0;a<=i;a++){const o=Na.lodToRoughness(a,i);if(a>i-Rv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(id*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Nv());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function Lv(){return Ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${id}u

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
	`)}function Dv(){return Ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sd}},`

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
	`)}function Nv(){return Ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Av}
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
	`)}function Iv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===fa||d===da)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const _=new $c(g.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,g=d===fa||d===da,_=d===bi||d===Hi;if(g||_){let v=t.get(f);const m=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Na(n)),v=g?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const x=f.image;return g&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new Na(n)),v=g?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",h),v.texture):null}}}return f}function o(f,d){return d===fa?f.mapping=bi:d===da&&(f.mapping=Hi),f}function l(f){let d=0;const g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function c(f){const d=f.target;d.removeEventListener("dispose",c);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Uv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ai("WebGLRenderer: "+i+" extension not supported."),s}}}function Fv(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){const _=g.attributes;for(const v in _)e.update(_[v],n.ARRAY_BUFFER)}function u(g){const _=g.index,v=g.attributes.position;let m=0;if(v===void 0)return;const x=_!==null?_.count:v.count-1,M=v.count>=65535?Xf:qf,w=new M(Math.ceil(x/3)*6,1),A=w.array;if(_!==null){const p=_.array;m=_.version;for(let y=0,T=0;y<x;y+=3){const b=p[y+0],C=p[y+1],P=p[y+2];A[T++]=b,A[T++]=C,A[T++]=C,A[T++]=P,A[T++]=P,A[T++]=b}}else{m=v.version;for(let p=0,y=0;p<x;p+=3){const T=p+0,b=p+1,C=p+2;A[y++]=T,A[y++]=b,A[y++]=b,A[y++]=C,A[y++]=C,A[y++]=T}}w.version=m;const S=r.get(g);S&&e.remove(S),r.set(g,w)}function f(g){const _=r.get(g);if(_){const v=g.index;v!==null&&_.version<v.version&&u(g)}else u(g);return r.get(g)}function d(){for(const g in s){const _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Ov(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let v=0;v<d;v++)_+=f[v];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function kv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function zv(n,e,t){const i=new WeakMap,s=new at;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let T=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;d===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let w=o.attributes.position.count*M,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const S=new Float32Array(w*A*4*u),p=new Vf(S,w,A,u);p.type=mn,p.needsUpdate=!0;const y=M*4;for(let b=0;b<u;b++){const C=v[b],P=m[b],L=x[b],N=w*A*4*b;for(let I=0;I<C.count;I++){const z=I*y;d===!0&&(s.fromBufferAttribute(C,I),S[N+z+0]=s.x,S[N+z+1]=s.y,S[N+z+2]=s.z,S[N+z+3]=0),g===!0&&(s.fromBufferAttribute(P,I),S[N+z+4]=s.x,S[N+z+5]=s.y,S[N+z+6]=s.z,S[N+z+7]=0),_===!0&&(s.fromBufferAttribute(L,I),S[N+z+8]=s.x,S[N+z+9]=s.y,S[N+z+10]=s.z,S[N+z+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:p,size:new ke(w,A)},i.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Bv(n,e,t,i,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Gv={[Ef]:"LINEAR_TONE_MAPPING",[Tf]:"REINHARD_TONE_MAPPING",[Af]:"CINEON_TONE_MAPPING",[Rf]:"ACES_FILMIC_TONE_MAPPING",[Pf]:"AGX_TONE_MAPPING",[Lf]:"NEUTRAL_TONE_MAPPING",[Cf]:"CUSTOM_TONE_MAPPING"};function Hv(n,e,t,i,s,r){const a=new Qt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Et;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));const u=new Tm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xt(h,u),d=new qc(-1,1,1,-1,0,1);let g=null,_=null,v=!1,m,x=null,M=[],w=!1,A=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let y=0;y<M.length;y++){const T=M[y];T.setSize&&T.setSize(S,p)}},this.setEffects=function(S){M=S,w=M.length>0&&M[0].isRenderPass===!0;const p=a.width,y=a.height;M.length>0&&o===null&&(o=new Qt(p,y,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new Qt(p,y,{type:hn,depthBuffer:!1,stencilBuffer:!1}));const T=s===!0&&M.some(b=>b.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new qi(p,y),r===!0&&(c.format=ti,c.type=Es)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let b=0;b<M.length;b++){const C=M[b];C.setSize&&C.setSize(p,y),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,p){if(v||S.toneMapping===li&&M.length===0)return!1;if(x=p,p!==null){const y=p.width,T=p.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return w===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=li,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=m,v=!0;const p=performance.now(),y=(p-A)/1e3;A=p;let T=a,b=o;for(let C=0;C<M.length;C++){const P=M[C];P.enabled!==!1&&(P.render(S,b,T,y),P.needsSwap!==!1&&(T=b,b=b===o?l:o))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,u.defines={},rt.getTransfer(g)===_t&&(u.defines.SRGB_TRANSFER="");const C=Gv[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(x),S.render(f,d),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const rd=new Kt,ad=new qi(1,1),od=new Zf(1),ld=new Vf,cd=new im,ud=new Yf,oh=[],lh=[],ch=new Float32Array(16),uh=new Float32Array(9),hh=new Float32Array(4);function Is(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=oh[s];if(r===void 0&&(r=new Float32Array(s),oh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ya(n,e){let t=lh[e];t===void 0&&(t=new Int32Array(e),lh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Vv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function Xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function $v(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;hh.set(i),n.uniformMatrix2fv(this.addr,!1,hh),Wt(t,i)}}function Yv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;uh.set(i),n.uniformMatrix3fv(this.addr,!1,uh),Wt(t,i)}}function Kv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;ch.set(i),n.uniformMatrix4fv(this.addr,!1,ch),Wt(t,i)}}function Zv(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function Qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function jv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function e_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function t_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function n_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function i_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function Ka(n){return n.version===0&&(n.compareFunction=Gf,n.needsUpdate=!0),n}function s_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ka(ad):r=rd,t.setTexture2D(e||r,s)}function r_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cd,s)}function a_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ka(od):r=ud,t.setTextureCube(e||r,s)}function o_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ld,s)}function l_(n){switch(n){case 5126:return Vv;case 35664:return Wv;case 35665:return qv;case 35666:return Xv;case 35674:return $v;case 35675:return Yv;case 35676:return Kv;case 5124:case 35670:return Zv;case 35667:case 35671:return Jv;case 35668:case 35672:return Qv;case 35669:case 35673:return jv;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}function c_(n,e){n.uniform1fv(this.addr,e)}function u_(n,e){const t=Is(e,this.size,2);n.uniform2fv(this.addr,t)}function h_(n,e){const t=Is(e,this.size,3);n.uniform3fv(this.addr,t)}function f_(n,e){const t=Is(e,this.size,4);n.uniform4fv(this.addr,t)}function d_(n,e){const t=Is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function p_(n,e){const t=Is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function m_(n,e){const t=Is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function g_(n,e){n.uniform1iv(this.addr,e)}function v_(n,e){n.uniform2iv(this.addr,e)}function __(n,e){n.uniform3iv(this.addr,e)}function x_(n,e){n.uniform4iv(this.addr,e)}function y_(n,e){n.uniform1uiv(this.addr,e)}function M_(n,e){n.uniform2uiv(this.addr,e)}function S_(n,e){n.uniform3uiv(this.addr,e)}function w_(n,e){n.uniform4uiv(this.addr,e)}function b_(n,e,t){const i=this.cache,s=e.length,r=Ya(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ka(ad):a=rd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function E_(n,e,t){const i=this.cache,s=e.length,r=Ya(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cd,r[a])}function T_(n,e,t){const i=this.cache,s=e.length,r=Ya(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ka(od):a=ud;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function A_(n,e,t){const i=this.cache,s=e.length,r=Ya(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ld,r[a])}function R_(n){switch(n){case 5126:return c_;case 35664:return u_;case 35665:return h_;case 35666:return f_;case 35674:return d_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return v_;case 35668:case 35672:return __;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return M_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}class C_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=l_(t.type)}}class P_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}}class L_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function fh(n,e){n.seq.push(e),n.map[e.id]=e}function D_(n,e,t){const i=n.name,s=i.length;for(Ro.lastIndex=0;;){const r=Ro.exec(i),a=Ro.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fh(t,c===void 0?new C_(o,n,e):new P_(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new L_(o),fh(t,u)),t=u}}}class _a{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);D_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function dh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const N_=37297;let I_=0;function U_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const ph=new $e;function F_(n){rt._getMatrix(ph,rt.workingColorSpace,n);const e=`mat3( ${ph.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case Aa:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+U_(n.getShaderSource(e),o)}else return r}function O_(n,e){const t=F_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const k_={[Ef]:"Linear",[Tf]:"Reinhard",[Af]:"Cineon",[Rf]:"ACESFilmic",[Pf]:"AgX",[Lf]:"Neutral",[Cf]:"Custom"};function z_(n,e){const t=k_[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ra=new U;function B_(){rt.getLuminanceCoefficients(ra);const n=ra.x.toFixed(4),e=ra.y.toFixed(4),t=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function H_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function V_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function er(n){return n!==""}function gh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const W_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(n){return n.replace(W_,q_)}function q_(n,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zl(t)}const X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(n){return n.replace(X_,$_)}function $_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Y_={[ha]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function K_(n){return Y_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Z_={[Hi]:"ENVMAP_MODE_REFRACTION"};function J_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Z_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Q_={[bf]:"ENVMAP_BLENDING_MULTIPLY",[Np]:"ENVMAP_BLENDING_MIX",[Ip]:"ENVMAP_BLENDING_ADD"};function j_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Q_[n.combine]||"ENVMAP_BLENDING_NONE"}function ex(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=K_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J_(t),u=j_(t),f=G_(t),d=H_(r),g=s.createProgram();let _,v,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(er).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(er).join(`
`),v.length>0&&(v+=`
`)):(_=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),v=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?je.tonemapping_pars_fragment:"",t.toneMapping!==li?z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(er).join(`
`)),a=Zl(a),a=gh(a,t),a=vh(a,t),o=Zl(o),o=gh(o,t),o=vh(o,t),a=_h(a),o=_h(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const x=m+_+a,M=m+v+o,w=dh(s,s.VERTEX_SHADER,x),A=dh(s,s.FRAGMENT_SHADER,M);s.attachShader(g,w),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(b){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(A)||"",N=C.trim(),I=P.trim(),z=L.trim();let O=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,A);else{const W=mh(s,w,"vertex"),V=mh(s,A,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+W+`
`+V)}else N!==""?qe("WebGLProgram: Program Info Log:",N):(I===""||z==="")&&(q=!1);q&&(b.diagnostics={runnable:O,programLog:N,vertexShader:{log:I,prefix:_},fragmentShader:{log:z,prefix:v}})}s.deleteShader(w),s.deleteShader(A),p=new _a(s,g),y=V_(s,g)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,N_)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}let tx=0;class nx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ix(e),t.set(e,i)),i}}class ix{constructor(e){this.id=tx++,this.code=e,this.usedTimes=0}}function sx(n){return n===Wi||n===ba||n===Ea}function rx(n,e,t,i,s,r){const a=new Nc,o=new nx,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,y,T,b,C,P){const L=b.fog,N=C.geometry,I=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?b.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=e.get(p.envMap||I,z),q=f[p.type];let W=i.precision;p.precision!==null&&(W=i.getMaxPrecision(p.precision),W!==p.precision&&qe("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));const V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,te=V!==void 0?V.length:0;let le=0;N.morphAttributes.position!==void 0&&(le=1),N.morphAttributes.normal!==void 0&&(le=2),N.morphAttributes.color!==void 0&&(le=3);let Ce,$,se,ae;if(q){const Ee=Xn[q];Ce=Ee.vertexShader,$=Ee.fragmentShader}else{Ce=p.vertexShader,$=p.fragmentShader;const Ee=o.getVertexShaderStage(p),Qe=o.getFragmentShaderStage(p);o.update(p,Ee,Qe),se=Ee.id,ae=Qe.id}const Me=n.getRenderTarget(),B=n.state.buffers.depth.getReversed(),X=C.isInstancedMesh===!0,oe=C.isBatchedMesh===!0,Q=!!p.map,j=!!p.matcap,de=!!O,pe=de&&O.isPMREMTexture===!0,Ne=!!p.aoMap,Re=!!p.lightMap,Xe=!!p.bumpMap&&p.wireframe===!1,Ze=!!p.normalMap,ct=!!p.displacementMap,ut=!!p.emissiveMap,yt=!!p.metalnessMap,ht=!!p.roughnessMap,St=p.anisotropy>0,G=p.clearcoat>0,we=p.diffuseRoughness>0,Ie=p.dispersion>0,it=p.retroreflectivity>0,fe=p.iridescence>0,pt=p.sheen>0,Ue=p.transmission>0,Ve=St&&!!p.anisotropyMap,D=G&&!!p.clearcoatMap,E=G&&!!p.clearcoatNormalMap,F=G&&!!p.clearcoatRoughnessMap,ne=we&&!!p.diffuseRoughnessMap,ee=fe&&!!p.iridescenceMap,me=fe&&!!p.iridescenceThicknessMap,ve=pt&&!!p.sheenColorMap,ie=pt&&!!p.sheenRoughnessMap,Z=!!p.specularMap,he=!!p.specularColorMap,Pe=!!p.specularIntensityMap,k=Ue&&!!p.transmissionMap,re=Ue&&!!p.thicknessMap,ce=!!p.gradientMap,ge=!!p.alphaMap,Se=p.alphaTest>0,be=!!p.alphaHash,Ge=!!p.extensions;let ue=li;p.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ue=n.toneMapping);const Je=pe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Oe={shaderID:q,shaderType:p.type,shaderName:p.name,vertexShader:Ce,fragmentShader:$,defines:p.defines,customVertexShaderID:se,customFragmentShaderID:ae,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:oe,batchingColor:oe&&C._colorsTexture!==null,instancing:X,instancingColor:X&&C.instanceColor!==null,instancingMorph:X&&C.morphTexture!==null,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Q,matcap:j,envMap:de,envMapMode:de&&O.mapping,envMapPMREM:pe,envMapMaxLod:pe?Je.length-1:null,envMapSize:pe?Je[0].width:null,aoMap:Ne,lightMap:Re,bumpMap:Xe,normalMap:Ze,displacementMap:ct,emissiveMap:ut,normalMapObjectSpace:Ze&&p.normalMapType===Op,normalMapTangentSpace:Ze&&p.normalMapType===bu,packedNormalMap:Ze&&p.normalMapType===bu&&sx(p.normalMap.format),metalnessMap:yt,roughnessMap:ht,anisotropy:St,anisotropyMap:Ve,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:F,diffuseRoughness:we,diffuseRoughnessMap:ne,dispersion:Ie,retroreflection:it,iridescence:fe,iridescenceMap:ee,iridescenceThicknessMap:me,sheen:pt,sheenColorMap:ve,sheenRoughnessMap:ie,specularMap:Z,specularColorMap:he,specularIntensityMap:Pe,transmission:Ue,transmissionMap:k,thicknessMap:re,gradientMap:ce,opaque:p.transparent===!1&&p.blending===ar&&p.alphaToCoverage===!1,alphaMap:ge,alphaTest:Se,alphaHash:be,combine:p.combine,mapUv:Q&&d(p.map.channel),aoMapUv:Ne&&d(p.aoMap.channel),lightMapUv:Re&&d(p.lightMap.channel),bumpMapUv:Xe&&d(p.bumpMap.channel),normalMapUv:Ze&&d(p.normalMap.channel),displacementMapUv:ct&&d(p.displacementMap.channel),emissiveMapUv:ut&&d(p.emissiveMap.channel),metalnessMapUv:yt&&d(p.metalnessMap.channel),roughnessMapUv:ht&&d(p.roughnessMap.channel),anisotropyMapUv:Ve&&d(p.anisotropyMap.channel),clearcoatMapUv:D&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(p.sheenRoughnessMap.channel),specularMapUv:Z&&d(p.specularMap.channel),specularColorMapUv:he&&d(p.specularColorMap.channel),specularIntensityMapUv:Pe&&d(p.specularIntensityMap.channel),transmissionMapUv:k&&d(p.transmissionMap.channel),thicknessMapUv:re&&d(p.thicknessMap.channel),alphaMapUv:ge&&d(p.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ze||St),vertexNormals:!!N.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Q||ge),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||N.attributes.normal===void 0&&Ze===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:B,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:le,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:Q&&p.map.isVideoTexture===!0&&rt.getTransfer(p.map.colorSpace)===_t,decodeVideoTextureEmissive:ut&&p.emissiveMap.isVideoTexture===!0&&rt.getTransfer(p.emissiveMap.colorSpace)===_t,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Gt,flipSided:p.side===sn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ge&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&p.extensions.multiDraw===!0||oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function _(p){const y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(const T in p.defines)y.push(T),y.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(v(y,p),m(y,p)),y.push(p.customProgramCacheKey),y.join()}function v(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function m(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function x(p){const y=f[p.type];let T;if(y){const b=Xn[y];T=wm.clone(b.uniforms)}else T=p.uniforms;return T}function M(p,y){let T=h.get(y);return T!==void 0?++T.usedTimes:(T=new ex(n,y,p,s),c.push(T),h.set(y,T)),T}function w(p){if(--p.usedTimes===0){const y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:M,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:S}}function ax(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ox(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function yh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,_,v,m){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:v,group:m},n[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=g,x.materialVariant=a(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=v,x.group=m),e++,x}function l(f,d,g,_,v,m,x){x.reversedDepth===!0&&(v=-v);const M=o(f,d,g,_,v,m);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(f,d,g,_,v,m){const x=o(f,d,g,_,v,m);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||ox),i.length>1&&i.sort(d||yh),s.length>1&&s.sort(d||yh)}function u(){for(let f=e,d=n.length;f<d;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function lx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Mh,n.set(i,[a])):s>=r.length?(a=new Mh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function cx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new He};break;case"SpotLight":t={position:new U,direction:new U,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function ux(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let hx=0;function fx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function dx(n){const e=new cx,t=ux(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new lt,a=new lt;function o(c){let h=0,u=0,f=0,d=0,g=0,_=0,v=0,m=0,x=0,M=0,w=0,A=0,S=0,p=0,y=0,T=0;c.sort(fx);for(let C=0,P=c.length;C<P;C++){const L=c[C],N=L.color,I=L.intensity,z=L.distance;let O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Wi?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=N.r*I,u+=N.g*I,f+=N.b*I;else if(L.isSunLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,V=t.get(L);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=V,i.sunShadowMap[g]=O;const te=W.getViewportCount();for(let le=0;le<te;le++)i.sunShadowMatrix[_+le]=W.getMatrix(le),i.sunShadowCascade[_+le]=W._cascadeData[le];_+=te,g++}i.sun[d]=q,d++}else if(L.isDirectionalLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,V=t.get(L);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,i.directionalShadow[v]=V,i.directionalShadowMap[v]=O,i.directionalShadowMatrix[v]=L.shadow.matrix,A++}i.directional[v]=q,v++}else if(L.isSpotLight){const q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(N).multiplyScalar(I),q.distance=z,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[x]=q;const W=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,W.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[x]=W.matrix,L.castShadow){const V=t.get(L);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=O,p++}x++}else if(L.isRectAreaLight){const q=e.get(L);q.color.copy(N).multiplyScalar(I),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=q,M++}else if(L.isPointLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const W=L.shadow,V=t.get(L);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=L.shadow.matrix,S++}i.point[m]=q,m++}else if(L.isHemisphereLight){const q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(I),q.groundColor.copy(L.groundColor).multiplyScalar(I),i.hemi[w]=q,w++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const b=i.hash;(b.sunLength!==d||b.directionalLength!==v||b.pointLength!==m||b.spotLength!==x||b.rectAreaLength!==M||b.hemiLength!==w||b.numSunShadows!==g||b.numDirectionalShadows!==A||b.numPointShadows!==S||b.numSpotShadows!==p||b.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=v,i.spot.length=x,i.rectArea.length=M,i.point.length=m,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,b.sunLength=d,b.directionalLength=v,b.pointLength=m,b.spotLength=x,b.rectAreaLength=M,b.hemiLength=w,b.numSunShadows=g,b.numDirectionalShadows=A,b.numPointShadows=S,b.numSpotShadows=p,b.numSpotMaps=y,i.version=hx++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,v=0;const m=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){const w=c[x];if(w.isSunLight){const A=i.sun[u];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),u++}else if(w.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(w.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(w.isRectAreaLight){const A=i.rectArea[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){const A=i.point[d];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){const A=i.hemi[v];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Sh(n){const e=new dx(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function px(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Sh(n),e.set(s,[o])):r>=a.length?(o=new Sh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gx=`uniform sampler2D shadow_pass;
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
}`,vx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],_x=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],wh=new lt,Vs=new U,Co=new U;function xx(n,e,t){let i=new La;const s=new ke,r=new ke,a=new at,o=new Am,l=new Rm,c={},h=t.maxTextureSize,u={[wi]:sn,[sn]:wi,[Gt]:Gt},f=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:mx,fragmentShader:gx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Et;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xt(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let m=this.type;this.render=function(S,p,y){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===gp&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);const T=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(xs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=m!==this.type;L&&p.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(I=>I.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,I=S.length;N<I;N++){const z=S[N],O=z.shadow;if(O===void 0){qe("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const q=O.getFrameExtents();s.multiply(q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,O.mapSize.y=r.y));const W=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===js){if(z.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Qt(s.x,s.y,{format:Wi,type:hn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new qi(s.x,s.y,mn),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=hi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Lt,O.map.depthTexture.magFilter=Lt}else z.isPointLight?(O.map=new $c(s.x),O.map.depthTexture=new Zf(s.x,Un)):(O.map=new Qt(s.x,s.y),O.map.depthTexture=new qi(s.x,s.y,Un)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=hi,this.type===ha?(O.map.depthTexture.compareFunction=W?Bf:zf,O.map.depthTexture.minFilter=cn,O.map.depthTexture.magFilter=cn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Lt,O.map.depthTexture.magFilter=Lt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);const V=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,y);const te=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let le=0;le<V;le++){const Ce=O.getCamera(le);if(z.isPointLight){const $=O.camera,se=O.matrix,ae=z.distance||$.far;ae!==$.far&&($.far=ae,$.updateProjectionMatrix()),Vs.setFromMatrixPosition(z.matrixWorld),$.position.copy(Vs),Co.copy($.position),Co.add(vx[le]),$.up.copy(_x[le]),$.lookAt(Co),$.updateMatrixWorld(),se.makeTranslation(-Vs.x,-Vs.y,-Vs.z),wh.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(wh,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,le),n.clear();else{le===0&&(n.setRenderTarget(O.map),n.clear());const $=O.getViewport(le);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),P.viewport(a)}i=O.getFrustum(le),w(p,y,Ce,z,te,this.type)}O.isPointLightShadow!==!0&&this.type===js&&x(O,y),O.needsUpdate=!1}m=this.type,v.needsUpdate=!1,n.setRenderTarget(T,b,C)};function x(S,p){const y=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Qt(s.x,s.y,{format:Wi,type:hn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(p,null,y,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(p,null,y,d,_,null)}function M(S,p,y,T){let b=null;const C=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=y.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const P=b.uuid,L=p.uuid;let N=c[P];N===void 0&&(N={},c[P]=N);let I=N[L];I===void 0&&(I=b.clone(),N[L]=I,p.addEventListener("dispose",A)),b=I}if(b.visible=p.visible,b.wireframe=p.wireframe,T===js?b.side=p.shadowSide!==null?p.shadowSide:p.side:b.side=p.shadowSide!==null?p.shadowSide:u[p.side],b.alphaMap=p.alphaMap,b.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,b.map=p.map,b.clipShadows=p.clipShadows,b.clippingPlanes=p.clippingPlanes,b.clipIntersection=p.clipIntersection,b.displacementMap=p.displacementMap,b.displacementScale=p.displacementScale,b.displacementBias=p.displacementBias,b.wireframeLinewidth=p.wireframeLinewidth,b.linewidth=p.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const P=n.properties.get(b);P.light=y}return b}function w(S,p,y,T,b,C){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===js)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const N=e.update(S),I=S.material;if(Array.isArray(I)){const z=N.groups;for(let O=0,q=z.length;O<q;O++){const W=z[O],V=I[W.materialIndex];if(V&&V.visible){const te=M(S,V,T,C);S.onBeforeShadow(n,S,p,y,N,te,W),n.renderBufferDirect(y,null,N,te,S,W),S.onAfterShadow(n,S,p,y,N,te,W)}}}else if(I.visible){const z=M(S,I,T,C);S.onBeforeShadow(n,S,p,y,N,z,null),n.renderBufferDirect(y,null,N,z,S,null),S.onAfterShadow(n,S,p,y,N,z,null)}}const L=S.children;for(let N=0,I=L.length;N<I;N++)w(L[N],p,y,T,b,C)}function A(S){S.target.removeEventListener("dispose",A);for(const y in c){const T=c[y],b=S.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}function yx(n,e){function t(){let k=!1;const re=new at;let ce=null;const ge=new at(0,0,0,0);return{setMask:function(Se){ce!==Se&&!k&&(n.colorMask(Se,Se,Se,Se),ce=Se)},setLocked:function(Se){k=Se},setClear:function(Se,be,Ge,ue,Je){Je===!0&&(Se*=ue,be*=ue,Ge*=ue),re.set(Se,be,Ge,ue),ge.equals(re)===!1&&(n.clearColor(Se,be,Ge,ue),ge.copy(re))},reset:function(){k=!1,ce=null,ge.set(-1,0,0,0)}}}function i(){let k=!1,re=!1,ce=null,ge=null,Se=null;return{setReversed:function(be){if(re!==be){const Ge=e.get("EXT_clip_control");be?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),re=be;const ue=Se;Se=null,this.setClear(ue)}},getReversed:function(){return re},setTest:function(be){be?B(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(be){ce!==be&&!k&&(n.depthMask(be),ce=be)},setFunc:function(be){if(re&&(be=Yp[be]),ge!==be){switch(be){case cl:n.depthFunc(n.NEVER);break;case fr:n.depthFunc(n.ALWAYS);break;case ul:n.depthFunc(n.LESS);break;case dr:n.depthFunc(n.LEQUAL);break;case hl:n.depthFunc(n.EQUAL);break;case fl:n.depthFunc(n.GEQUAL);break;case dl:n.depthFunc(n.GREATER);break;case pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=be}},setLocked:function(be){k=be},setClear:function(be){Se!==be&&(Se=be,re&&(be=1-be),n.clearDepth(be))},reset:function(){k=!1,ce=null,ge=null,Se=null,re=!1}}}function s(){let k=!1,re=null,ce=null,ge=null,Se=null,be=null,Ge=null,ue=null,Je=null;return{setTest:function(Oe){k||(Oe?B(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(Oe){re!==Oe&&!k&&(n.stencilMask(Oe),re=Oe)},setFunc:function(Oe,Ee,Qe){(ce!==Oe||ge!==Ee||Se!==Qe)&&(n.stencilFunc(Oe,Ee,Qe),ce=Oe,ge=Ee,Se=Qe)},setOp:function(Oe,Ee,Qe){(be!==Oe||Ge!==Ee||ue!==Qe)&&(n.stencilOp(Oe,Ee,Qe),be=Oe,Ge=Ee,ue=Qe)},setLocked:function(Oe){k=Oe},setClear:function(Oe){Je!==Oe&&(n.clearStencil(Oe),Je=Oe)},reset:function(){k=!1,re=null,ce=null,ge=null,Se=null,be=null,Ge=null,ue=null,Je=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,g=[],_=null,v=!1,m=null,x=null,M=null,w=null,A=null,S=null,p=null,y=new He(0,0,0),T=0,b=!1,C=null,P=null,L=null,N=null,I=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,q=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=q>=2);let V=null,te={};const le=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),$=new at().fromArray(le),se=new at().fromArray(Ce);function ae(k,re,ce,ge){const Se=new Uint8Array(4),be=n.createTexture();n.bindTexture(k,be),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<ce;Ge++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(re+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return be}const Me={};Me[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(n.DEPTH_TEST),a.setFunc(dr),Ze(!1),ct(yu),B(n.CULL_FACE),Re(xs);function B(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function X(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function oe(k,re){return k===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===re&&f[n.READ_FRAMEBUFFER]===re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,re),f[n.DRAW_FRAMEBUFFER]=re,f[n.READ_FRAMEBUFFER]=re,!0):f[k]===re?!1:(n.bindFramebuffer(k,re),f[k]=re,!0)}function Q(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),f[k]||null}function j(k,re){let ce=g,ge=!1;if(k){ce=d.get(re),ce===void 0&&(ce=[],d.set(re,ce));const Se=k.textures;if(ce.length!==Se.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Ge=Se.length;be<Ge;be++)ce[be]=n.COLOR_ATTACHMENT0+be;ce.length=Se.length,ge=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,ge=!0);ge&&n.drawBuffers(ce)}function de(k){return _!==k?(n.useProgram(k),_=k,!0):!1}const pe={[ps]:n.FUNC_ADD,[vp]:n.FUNC_SUBTRACT,[_p]:n.FUNC_REVERSE_SUBTRACT};pe[xp]=n.MIN,pe[yp]=n.MAX;const Ne={[Mp]:n.ZERO,[wa]:n.ONE,[Sp]:n.SRC_COLOR,[wf]:n.SRC_ALPHA,[Rp]:n.SRC_ALPHA_SATURATE,[Tp]:n.DST_COLOR,[bp]:n.DST_ALPHA,[wp]:n.ONE_MINUS_SRC_COLOR,[hr]:n.ONE_MINUS_SRC_ALPHA,[Ap]:n.ONE_MINUS_DST_COLOR,[Ep]:n.ONE_MINUS_DST_ALPHA,[Cp]:n.CONSTANT_COLOR,[Pp]:n.ONE_MINUS_CONSTANT_COLOR,[Lp]:n.CONSTANT_ALPHA,[Dp]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(k,re,ce,ge,Se,be,Ge,ue,Je,Oe){if(k===xs){v===!0&&(X(n.BLEND),v=!1);return}if(v===!1&&(B(n.BLEND),v=!0),k!==wc){if(k!==m||Oe!==b){if((x!==ps||A!==ps)&&(n.blendEquation(n.FUNC_ADD),x=ps,A=ps),Oe)switch(k){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ws:n.blendFunc(n.ONE,n.ONE);break;case Mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",k);break}else switch(k){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mu:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",k);break}M=null,w=null,S=null,p=null,y.set(0,0,0),T=0,m=k,b=Oe}return}Se=Se||re,be=be||ce,Ge=Ge||ge,(re!==x||Se!==A)&&(n.blendEquationSeparate(pe[re],pe[Se]),x=re,A=Se),(ce!==M||ge!==w||be!==S||Ge!==p)&&(n.blendFuncSeparate(Ne[ce],Ne[ge],Ne[be],Ne[Ge]),M=ce,w=ge,S=be,p=Ge),(ue.equals(y)===!1||Je!==T)&&(n.blendColor(ue.r,ue.g,ue.b,Je),y.copy(ue),T=Je),m=k,b=!1}function Xe(k,re){k.side===Gt?X(n.CULL_FACE):B(n.CULL_FACE);let ce=k.side===sn;re&&(ce=!ce),Ze(ce),k.blending===ar&&k.transparent===!1?Re(xs):Re(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const ge=k.stencilWrite;o.setTest(ge),ge&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),yt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?B(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(k){C!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),C=k)}function ct(k){k!==pp?(B(n.CULL_FACE),k!==P&&(k===yu?n.cullFace(n.BACK):k===mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),P=k}function ut(k){k!==L&&(O&&n.lineWidth(k),L=k)}function yt(k,re,ce){k?(B(n.POLYGON_OFFSET_FILL),(N!==re||I!==ce)&&(N=re,I=ce,a.getReversed()&&(re=-re,ce=-ce),n.polygonOffset(re,ce))):X(n.POLYGON_OFFSET_FILL)}function ht(k){k?B(n.SCISSOR_TEST):X(n.SCISSOR_TEST)}function St(k){k===void 0&&(k=n.TEXTURE0+z-1),V!==k&&(n.activeTexture(k),V=k)}function G(k,re,ce){ce===void 0&&(V===null?ce=n.TEXTURE0+z-1:ce=V);let ge=te[ce];ge===void 0&&(ge={type:void 0,texture:void 0},te[ce]=ge),(ge.type!==k||ge.texture!==re)&&(V!==ce&&(n.activeTexture(ce),V=ce),n.bindTexture(k,re||Me[k]),ge.type=k,ge.texture=re)}function we(){const k=te[V];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ie(){try{n.compressedTexImage2D(...arguments)}catch(k){dt("WebGLState:",k)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(k){dt("WebGLState:",k)}}function fe(){try{n.texSubImage2D(...arguments)}catch(k){dt("WebGLState:",k)}}function pt(){try{n.texSubImage3D(...arguments)}catch(k){dt("WebGLState:",k)}}function Ue(){try{n.compressedTexSubImage2D(...arguments)}catch(k){dt("WebGLState:",k)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(k){dt("WebGLState:",k)}}function D(){try{n.texStorage2D(...arguments)}catch(k){dt("WebGLState:",k)}}function E(){try{n.texStorage3D(...arguments)}catch(k){dt("WebGLState:",k)}}function F(){try{n.texImage2D(...arguments)}catch(k){dt("WebGLState:",k)}}function ne(){try{n.texImage3D(...arguments)}catch(k){dt("WebGLState:",k)}}function ee(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function me(k,re){u[k]!==re&&(n.pixelStorei(k,re),u[k]=re)}function ve(k){$.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),$.copy(k))}function ie(k){se.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),se.copy(k))}function Z(k,re){let ce=c.get(re);ce===void 0&&(ce=new WeakMap,c.set(re,ce));let ge=ce.get(k);ge===void 0&&(ge=n.getUniformBlockIndex(re,k.name),n.uniformBlockBinding(re,ge,ge),ce.set(k,ge))}function he(k,re,ce){const Se=c.get(re).get(k);l[Se]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,ce),l[Se]=ce)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,te={},f={},l={},d=new WeakMap,g=[],_=null,v=!1,m=null,x=null,M=null,w=null,A=null,S=null,p=null,y=new He(0,0,0),T=0,b=!1,C=null,P=null,L=null,N=null,I=null,$.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:B,disable:X,bindFramebuffer:oe,getBoundFramebuffer:Q,drawBuffers:j,useProgram:de,setBlending:Re,setMaterial:Xe,setFlipSided:Ze,setCullFace:ct,setLineWidth:ut,setPolygonOffset:yt,setScissorTest:ht,activeTexture:St,bindTexture:G,unbindTexture:we,compressedTexImage2D:Ie,compressedTexImage3D:it,texImage2D:F,texImage3D:ne,pixelStorei:me,getParameter:ee,updateUBOMapping:Z,uniformBlockBinding:he,texStorage2D:D,texStorage3D:E,texSubImage2D:fe,texSubImage3D:pt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ve,scissor:ve,viewport:ie,reset:Pe}}function Mx(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,u=new Set;let f;const d=new WeakMap,g=new Set,_=new FinalizationRegistry(D=>g.delete(D));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return v?new OffscreenCanvas(D,E):mr("canvas")}function x(D,E,F){let ne=1;const ee=Ve(D);if((ee.width>F||ee.height>F)&&(ne=F/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const me=Math.floor(ne*ee.width),ve=Math.floor(ne*ee.height);f===void 0&&(f=m(me,ve));const ie=E?m(me,ve):f;return ie.width=me,ie.height=ve,ie.getContext("2d").drawImage(D,0,0,me,ve),qe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+me+"x"+ve+")."),ie}else return"data"in D&&qe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),D;return D}function M(D){return D.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function w(D){n.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,E,F,ne,ee,me=!1){if(D!==null){if(n[D]!==void 0)return n[D];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ve;ne&&(ve=e.get("EXT_texture_norm16"),ve||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=E;if(E===n.RED&&(F===n.FLOAT&&(ie=n.R32F),F===n.HALF_FLOAT&&(ie=n.R16F),F===n.UNSIGNED_BYTE&&(ie=n.R8),F===n.UNSIGNED_SHORT&&ve&&(ie=ve.R16_EXT),F===n.SHORT&&ve&&(ie=ve.R16_SNORM_EXT)),E===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(ie=n.R8UI),F===n.UNSIGNED_SHORT&&(ie=n.R16UI),F===n.UNSIGNED_INT&&(ie=n.R32UI),F===n.BYTE&&(ie=n.R8I),F===n.SHORT&&(ie=n.R16I),F===n.INT&&(ie=n.R32I)),E===n.RG&&(F===n.FLOAT&&(ie=n.RG32F),F===n.HALF_FLOAT&&(ie=n.RG16F),F===n.UNSIGNED_BYTE&&(ie=n.RG8),F===n.UNSIGNED_SHORT&&ve&&(ie=ve.RG16_EXT),F===n.SHORT&&ve&&(ie=ve.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(ie=n.RG8UI),F===n.UNSIGNED_SHORT&&(ie=n.RG16UI),F===n.UNSIGNED_INT&&(ie=n.RG32UI),F===n.BYTE&&(ie=n.RG8I),F===n.SHORT&&(ie=n.RG16I),F===n.INT&&(ie=n.RG32I)),E===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),F===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),F===n.UNSIGNED_INT&&(ie=n.RGB32UI),F===n.BYTE&&(ie=n.RGB8I),F===n.SHORT&&(ie=n.RGB16I),F===n.INT&&(ie=n.RGB32I)),E===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),F===n.UNSIGNED_INT&&(ie=n.RGBA32UI),F===n.BYTE&&(ie=n.RGBA8I),F===n.SHORT&&(ie=n.RGBA16I),F===n.INT&&(ie=n.RGBA32I)),E===n.RGB&&(F===n.UNSIGNED_SHORT&&ve&&(ie=ve.RGB16_EXT),F===n.SHORT&&ve&&(ie=ve.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),E===n.RGBA){const Z=me?Aa:rt.getTransfer(ee);F===n.FLOAT&&(ie=n.RGBA32F),F===n.HALF_FLOAT&&(ie=n.RGBA16F),F===n.UNSIGNED_BYTE&&(ie=Z===_t?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&ve&&(ie=ve.RGBA16_EXT),F===n.SHORT&&ve&&(ie=ve.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function p(D,E){let F;return D?E===null||E===Un||E===Es?F=n.DEPTH24_STENCIL8:E===mn?F=n.DEPTH32F_STENCIL8:E===pr&&(F=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Un||E===Es?F=n.DEPTH_COMPONENT24:E===mn?F=n.DEPTH_COMPONENT32F:E===pr&&(F=n.DEPTH_COMPONENT16),F}function y(D,E){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Lt&&D.minFilter!==cn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function T(D){const E=new WeakRef(D);i.get(D).__ref=E,g.add(E),_.register(D,E,E)}function b(D){const E=i.get(D).__ref;E!==void 0&&(g.delete(E),_.unregister(E))}function C(D){L(D.target)}function P(D){N(D.target)}function L(D){D.removeEventListener("dispose",C),b(D),z(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function N(D){D.removeEventListener("dispose",P),b(D),q(D)}function I(){for(const D of g){const E=D.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):L(E))}g.clear(),u.clear()}function z(D){const E=i.get(D);if(E.__webglInit===void 0)return;const F=D.source,ne=d.get(F);if(ne){const ee=ne[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&O(D),Object.keys(ne).length===0&&d.delete(F)}i.remove(D)}function O(D){const E=i.get(D);n.deleteTexture(E.__webglTexture);const F=D.source,ne=d.get(F);delete ne[E.__cacheKey],a.memory.textures--}function q(D){const E=i.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();const F=D.depthTexture;if(F&&F.renderTarget===D&&L(F),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let me=0;me<E.__webglFramebuffer[ee].length;me++)n.deleteFramebuffer(E.__webglFramebuffer[ee][me]);else n.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)n.deleteFramebuffer(E.__webglFramebuffer[ee]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ne=D.textures;for(let ee=0,me=ne.length;ee<me;ee++){const ve=i.get(ne[ee]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),i.remove(ne[ee])}i.remove(D)}let W=0;function V(){W=0}function te(){return W}function le(D){W=D}function Ce(){const D=W;return D>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function $(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function se(D,E){const F=i.get(D);if(D.isVideoTexture&&pt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&F.__version!==D.version){const ne=D.image;if(ne===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(F,D,E);return}}else D.isExternalTexture&&(F.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+E)}function ae(D,E){const F=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){Re(F,D,E);return}else D.isExternalTexture&&(F.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+E)}function Me(D,E){const F=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){Re(F,D,E);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+E)}function B(D,E){const F=i.get(D);if(D.version>0&&F.__version!==D.version){Xe(F,D,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+E)}const X={[Vi]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[ml]:n.MIRRORED_REPEAT},oe={[Lt]:n.NEAREST,[eo]:n.NEAREST_MIPMAP_NEAREST,[wu]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Up]:n.LINEAR_MIPMAP_NEAREST,[bs]:n.LINEAR_MIPMAP_LINEAR},Q={[zp]:n.NEVER,[Gf]:n.ALWAYS,[Bp]:n.LESS,[zf]:n.LEQUAL,[Gp]:n.EQUAL,[Bf]:n.GEQUAL,[Hp]:n.GREATER,[Vp]:n.NOTEQUAL};function j(D,E){let F=E.magFilter,ne=E.minFilter;if(E.type===mn&&E.format!==hi&&E.format!==ti&&e.has("OES_texture_float_linear")===!1&&((F!==Lt||ne!==Lt&&ne!==eo)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=Lt,ne=ne!==Lt&&ne!==cn&&E.mipmaps.length>0?eo:Lt),n.texParameteri(D,n.TEXTURE_WRAP_S,X[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,X[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,X[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,oe[F]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,oe[ne]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Q[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Lt||E.minFilter!==wu&&E.minFilter!==bs||E.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function de(D,E){let F=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",C),T(E));const ne=E.source;let ee=d.get(ne);ee===void 0&&(ee={},d.set(ne,ee));const me=$(E);if(me!==D.__cacheKey){ee[me]===void 0&&(ee[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),ee[me].usedTimes++;const ve=ee[D.__cacheKey];ve!==void 0&&(ee[D.__cacheKey].usedTimes--,ve.usedTimes===0&&O(E)),D.__cacheKey=me,D.__webglTexture=ee[me].texture}return F}function pe(D,E,F){return Math.floor(Math.floor(D/F)/E)}function Ne(D,E,F,ne){const me=D.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,F,ne,E.data);else{me.sort((Pe,k)=>Pe.start-k.start);let ve=0;for(let Pe=1;Pe<me.length;Pe++){const k=me[ve],re=me[Pe],ce=k.start+k.count,ge=pe(re.start,E.width,4),Se=pe(k.start,E.width,4);re.start<=ce+1&&ge===Se&&pe(re.start+re.count-1,E.width,4)===ge?k.count=Math.max(k.count,re.start+re.count-k.start):(++ve,me[ve]=re)}me.length=ve+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Pe=0,k=me.length;Pe<k;Pe++){const re=me[Pe],ce=Math.floor(re.start/4),ge=Math.ceil(re.count/4),Se=ce%E.width,be=Math.floor(ce/E.width),Ge=ge,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,be),t.texSubImage2D(n.TEXTURE_2D,0,Se,be,Ge,ue,F,ne,E.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function Re(D,E,F){let ne=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=n.TEXTURE_3D);const ee=de(D,E),me=E.source;t.bindTexture(ne,D.__webglTexture,n.TEXTURE0+F);const ve=i.get(me);if(me.version!==ve.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ue=rt.getPrimaries(rt.workingColorSpace),Je=E.colorSpace===Mi?null:rt.getPrimaries(E.colorSpace),Oe=E.colorSpace===Mi||ue===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=x(E.image,!1,s.maxTextureSize);Z=Ue(E,Z);const he=r.convert(E.format,E.colorSpace),Pe=r.convert(E.type);let k=S(E.internalFormat,he,Pe,E.normalized,E.colorSpace,E.isVideoTexture);j(ne,E);let re;const ce=E.mipmaps,ge=E.isVideoTexture!==!0,Se=ve.__version===void 0||ee===!0,be=me.dataReady,Ge=y(E,Z);if(E.isDepthTexture)k=p(E.format===ti,E.type),Se&&(ge?t.texStorage2D(n.TEXTURE_2D,1,k,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,k,Z.width,Z.height,0,he,Pe,null));else if(E.isDataTexture)if(ce.length>0){ge&&Se&&t.texStorage2D(n.TEXTURE_2D,Ge,k,ce[0].width,ce[0].height);for(let ue=0,Je=ce.length;ue<Je;ue++)re=ce[ue],ge?be&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,re.width,re.height,he,Pe,re.data):t.texImage2D(n.TEXTURE_2D,ue,k,re.width,re.height,0,he,Pe,re.data);E.generateMipmaps=!1}else ge?(Se&&t.texStorage2D(n.TEXTURE_2D,Ge,k,Z.width,Z.height),be&&Ne(E,Z,he,Pe)):t.texImage2D(n.TEXTURE_2D,0,k,Z.width,Z.height,0,he,Pe,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ge&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,k,ce[0].width,ce[0].height,Z.depth);for(let ue=0,Je=ce.length;ue<Je;ue++)if(re=ce[ue],E.format!==Nn)if(he!==null)if(ge){if(be)if(E.layerUpdates.size>0){const Oe=nh(re.width,re.height,E.format,E.type);for(const Ee of E.layerUpdates){const Qe=re.data.subarray(Ee*Oe/re.data.BYTES_PER_ELEMENT,(Ee+1)*Oe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Ee,re.width,re.height,1,he,Qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,re.width,re.height,Z.depth,he,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,k,re.width,re.height,Z.depth,0,re.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,re.width,re.height,Z.depth,he,Pe,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,k,re.width,re.height,Z.depth,0,he,Pe,re.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ge&&Se&&t.texStorage2D(n.TEXTURE_2D,Ge,k,ce[0].width,ce[0].height);for(let ue=0,Je=ce.length;ue<Je;ue++)re=ce[ue],E.format!==Nn?he!==null?ge?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,re.width,re.height,he,re.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,k,re.width,re.height,0,re.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?be&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,re.width,re.height,he,Pe,re.data):t.texImage2D(n.TEXTURE_2D,ue,k,re.width,re.height,0,he,Pe,re.data)}else if(E.isDataArrayTexture)if(ge){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,k,Z.width,Z.height,Z.depth),be)if(E.layerUpdates.size>0){const ue=nh(Z.width,Z.height,E.format,E.type);for(const Je of E.layerUpdates){const Oe=Z.data.subarray(Je*ue/Z.data.BYTES_PER_ELEMENT,(Je+1)*ue/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,Z.width,Z.height,1,he,Pe,Oe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,he,Pe,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,Z.width,Z.height,Z.depth,0,he,Pe,Z.data);else if(E.isData3DTexture)ge?(Se&&t.texStorage3D(n.TEXTURE_3D,Ge,k,Z.width,Z.height,Z.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,he,Pe,Z.data)):t.texImage3D(n.TEXTURE_3D,0,k,Z.width,Z.height,Z.depth,0,he,Pe,Z.data);else if(E.isFramebufferTexture){if(Se)if(ge)t.texStorage2D(n.TEXTURE_2D,Ge,k,Z.width,Z.height);else{let ue=Z.width,Je=Z.height;for(let Oe=0;Oe<Ge;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,k,ue,Je,0,he,Pe,null),ue>>=1,Je>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ue){ue.appendChild(Z),u.add(E),ue.onpaint=Qe=>{const It=Qe.changedElements;for(const En of u)It.includes(En.image)&&(En.needsUpdate=!0)},ue.requestPaint();return}let Je;try{Je=ue.getElementImageDefaultSize(Z)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ue.requestPaint();return}const Oe=Math.ceil(Je.width),Ee=Math.ceil(Je.height);if(Oe===0||Ee===0)return;(Se||D.__width!==Oe||D.__height!==Ee)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Oe,Ee,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=Oe,D.__height=Ee),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Oe,height:Ee}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ge&&Se){const ue=Ve(ce[0]);t.texStorage2D(n.TEXTURE_2D,Ge,k,ue.width,ue.height)}for(let ue=0,Je=ce.length;ue<Je;ue++)re=ce[ue],ge?be&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,he,Pe,re):t.texImage2D(n.TEXTURE_2D,ue,k,he,Pe,re);E.generateMipmaps=!1}else if(ge){if(Se){const ue=Ve(Z);t.texStorage2D(n.TEXTURE_2D,Ge,k,ue.width,ue.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,Pe,Z)}else t.texImage2D(n.TEXTURE_2D,0,k,he,Pe,Z);M(E)&&E.mipmapsAutoUpdate===!0&&w(ne),ve.__version=me.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Xe(D,E,F){if(E.image.length!==6)return;const ne=de(D,E),ee=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+F);const me=i.get(ee);if(ee.version!==me.__version||ne===!0){t.activeTexture(n.TEXTURE0+F);const ve=rt.getPrimaries(rt.workingColorSpace),ie=E.colorSpace===Mi?null:rt.getPrimaries(E.colorSpace),Z=E.colorSpace===Mi||ve===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const he=E.isCompressedTexture||E.image[0].isCompressedTexture,Pe=E.image[0]&&E.image[0].isDataTexture,k=[];for(let Ee=0;Ee<6;Ee++)!he&&!Pe?k[Ee]=x(E.image[Ee],!0,s.maxCubemapSize):k[Ee]=Pe?E.image[Ee].image:E.image[Ee],k[Ee]=Ue(E,k[Ee]);const re=k[0],ce=r.convert(E.format,E.colorSpace),ge=r.convert(E.type);let Se=S(E.internalFormat,ce,ge,E.normalized,E.colorSpace);const be=E.isVideoTexture!==!0,Ge=me.__version===void 0||ne===!0,ue=ee.dataReady;let Je=y(E,re);j(n.TEXTURE_CUBE_MAP,E);let Oe;if(E.isDepthTexture){if(Se=p(E.format===ti,E.type),Ge)if(be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,re.width,re.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,re.width,re.height,0,ce,ge,null)}else if(he){be&&Ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,Se,re.width,re.height);for(let Ee=0;Ee<6;Ee++){Oe=k[Ee].mipmaps;for(let Qe=0;Qe<Oe.length;Qe++){const It=Oe[Qe];E.format!==Nn?ce!==null?be?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,0,0,It.width,It.height,ce,It.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,Se,It.width,It.height,0,It.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,0,0,It.width,It.height,ce,ge,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,Se,It.width,It.height,0,ce,ge,It.data)}}}else{if(Oe=E.mipmaps,be&&Ge){Oe.length>0&&Je++;const Ee=Ve(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,Se,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Pe){be?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,k[Ee].width,k[Ee].height,ce,ge,k[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,k[Ee].width,k[Ee].height,0,ce,ge,k[Ee].data);for(let Qe=0;Qe<Oe.length;Qe++){const En=Oe[Qe].image[Ee].image;be?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,0,0,En.width,En.height,ce,ge,En.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,Se,En.width,En.height,0,ce,ge,En.data)}}else{be?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ce,ge,k[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,ce,ge,k[Ee]);for(let Qe=0;Qe<Oe.length;Qe++){const It=Oe[Qe];be?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,0,0,ce,ge,It.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,Se,ce,ge,It.image[Ee])}}}M(E)&&E.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),me.__version=ee.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Ze(D,E,F,ne,ee,me){const ve=r.convert(F.format,F.colorSpace),ie=r.convert(F.type),Z=S(F.internalFormat,ve,ie,F.normalized,F.colorSpace),he=i.get(E),Pe=i.get(F);if(Pe.__renderTarget=E,!he.__hasExternalTextures){const k=Math.max(1,E.width>>me),re=Math.max(1,E.height>>me);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,me,Z,k,re,E.depth,0,ve,ie,null):t.texImage2D(ee,me,Z,k,re,0,ve,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),fe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ee,Pe.__webglTexture,0,it(E)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ee,Pe.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(D,E,F){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){const ne=E.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,me=p(E.stencilBuffer,ee),ve=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(E),me,E.width,E.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(E),me,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,me,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,D)}else{const ne=E.textures;for(let ee=0;ee<ne.length;ee++){const me=ne[ee],ve=r.convert(me.format,me.colorSpace),ie=r.convert(me.type),Z=S(me.internalFormat,ve,ie,me.normalized,me.colorSpace);fe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(E),Z,E.width,E.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(E),Z,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Z,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ut(D,E,F){const ne=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(E.depthTexture);ee.__renderTarget=E;const me=ne?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||me.width!==E.width||me.height!==E.height)&&(me.width=E.width,me.height=E.height,E.depthTexture.needsUpdate=!0),ne?B(E.depthTexture,0):se(E.depthTexture,0);const ve=ee.__webglTexture,ie=it(E),Z=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,he=E.depthTexture.format===ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===hi)fe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Z,ve,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,he,Z,ve,0);else if(E.depthTexture.format===ti)fe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Z,ve,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,he,Z,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(D){const E=i.get(D),F=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const ne=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){const ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=ne}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(F)for(let ne=0;ne<6;ne++)ut(E.__webglFramebuffer[ne],D,ne);else D.texture.mipmaps.length>0?ut(E.__webglFramebuffer[0],D,0):ut(E.__webglFramebuffer,D,0);else if(F){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=n.createRenderbuffer(),ct(E.__webglDepthbuffer[ne],D,!1);else{const ee=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,me)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ct(E.__webglDepthbuffer,D,!1);else{const ee=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(D,E,F){const ne=i.get(D);E!==void 0&&Ze(ne.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&yt(D)}function St(D){const E=D.texture,F=i.get(D),ne=i.get(E);D.addEventListener("dispose",P),T(D);const ee=D.textures,me=D.isWebGLCubeRenderTarget===!0,ve=ee.length>1;if(ve||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=E.version,a.memory.textures++),me){F.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0){F.__webglFramebuffer[ie]=[];for(let Z=0;Z<E.mipmaps.length;Z++)F.__webglFramebuffer[ie][Z]=n.createFramebuffer()}else F.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(E.mipmaps.length>0){F.__webglFramebuffer=[];for(let ie=0;ie<E.mipmaps.length;ie++)F.__webglFramebuffer[ie]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(ve)for(let ie=0,Z=ee.length;ie<Z;ie++){const he=i.get(ee[ie]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&fe(D)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ie=0;ie<ee.length;ie++){const Z=ee[ie];F.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[ie]);const he=r.convert(Z.format,Z.colorSpace),Pe=r.convert(Z.type),k=S(Z.internalFormat,he,Pe,Z.normalized,Z.colorSpace,D.isXRRenderTarget===!0),re=it(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,k,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,F.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(F.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),j(n.TEXTURE_CUBE_MAP,E);for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)Ze(F.__webglFramebuffer[ie][Z],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Z);else Ze(F.__webglFramebuffer[ie],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);M(E)?w(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ie=0,Z=ee.length;ie<Z;ie++){const he=ee[ie],Pe=i.get(he);let k=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(k=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,Pe.__webglTexture),j(k,he),Ze(F.__webglFramebuffer,D,he,n.COLOR_ATTACHMENT0+ie,k,0),M(he)&&w(k)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,ne.__webglTexture),j(ie,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)Ze(F.__webglFramebuffer[Z],D,E,n.COLOR_ATTACHMENT0,ie,Z);else Ze(F.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,ie,0);M(E)?w(ie):E.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&yt(D)}function G(D){const E=D.textures;for(let F=0,ne=E.length;F<ne;F++){const ee=E[F];if(M(ee)&&ee.mipmapsAutoUpdate===!0){const me=A(D),ve=i.get(ee).__webglTexture;t.bindTexture(me,ve),w(me),t.unbindTexture()}}}const we=[];function Ie(D){if(D.samples>0){if(fe(D)===!1){const E=D.textures,F=D.width,ne=D.height;let ee=n.COLOR_BUFFER_BIT;const me=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(D),ie=E.length>1;if(ie)for(let he=0;he<E.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let he=0;he<E.length;he++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[he]);const Pe=i.get(E[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,F,ne,0,0,F,ne,ee,n.NEAREST),l===!0&&(we.length=0,we.push(n.COLOR_ATTACHMENT0+he),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&we.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let he=0;he<E.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,ve.__webglColorRenderbuffer[he]);const Pe=i.get(E[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function it(D){return Math.min(s.maxSamples,D.samples)}function fe(D){const E=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pt(D){const E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Ue(D,E){const F=D.colorSpace,ne=D.format,ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||F!==Ta&&F!==Mi&&(rt.getTransfer(F)===_t?(ne!==Nn||ee!==yn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",F)),E}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Ce,this.resetTextureUnits=V,this.getTextureUnits=te,this.setTextureUnits=le,this.setTexture2D=se,this.setTexture2DArray=ae,this.setTexture3D=Me,this.setTextureCube=B,this.rebindTextures=ht,this.setupRenderTarget=St,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=fe,this.dispose=I}function Sx(n,e){function t(i,s=Mi){let r;const a=rt.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===Ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ff)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nf)return n.BYTE;if(i===If)return n.SHORT;if(i===pr)return n.UNSIGNED_SHORT;if(i===bc)return n.INT;if(i===Un)return n.UNSIGNED_INT;if(i===mn)return n.FLOAT;if(i===hn)return n.HALF_FLOAT;if(i===Of)return n.ALPHA;if(i===kf)return n.RGB;if(i===Nn)return n.RGBA;if(i===hi)return n.DEPTH_COMPONENT;if(i===ti)return n.DEPTH_STENCIL;if(i===Ac)return n.RED;if(i===Rc)return n.RED_INTEGER;if(i===Wi)return n.RG;if(i===Cc)return n.RG_INTEGER;if(i===Pc)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===va)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gl||i===vl||i===_l||i===xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yl||i===Ml||i===Sl||i===wl||i===bl||i===ba||i===El)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yl||i===Ml)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wl)return r.COMPRESSED_R11_EAC;if(i===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ba)return r.COMPRESSED_RG11_EAC;if(i===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Ll||i===Dl||i===Nl||i===Il||i===Ul||i===Fl||i===Ol||i===kl||i===zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ol)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bl||i===Gl||i===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Bl)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vl||i===Wl||i===Ea||i===ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`;class Ex{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Jf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vt({vertexShader:wx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tx extends Xi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",v=new Ex,m={},x=t.getContextAttributes();let M=null,w=null;const A=[],S=[],p=new ke;let y=null,T=null;const b=new _n;b.viewport=new at;const C=new _n;C.viewport=new at;const P=[b,C],L=new Nm;let N=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=A[$];return se===void 0&&(se=new ho,A[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=A[$];return se===void 0&&(se=new ho,A[$]=se),se.getGripSpace()},this.getHand=function($){let se=A[$];return se===void 0&&(se=new ho,A[$]=se),se.getHandSpace()};function z($){const se=S.indexOf($.inputSource);if(se===-1)return;const ae=A[se];ae!==void 0&&(ae.update($.inputSource,$.frame,c||a),ae.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let $=0;$<A.length;$++){const se=S[$];se!==null&&(S[$]=null,A[$].disconnect(se))}N=null,I=null,v.reset();for(const $ in m)delete m[$];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,w=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),T!==null){const $=T.camera;$.fov=T.fov,$.zoom=T.zoom,$.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Me=null,B=null;x.depth&&(B=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=x.stencil?ti:hi,Me=x.stencil?Es:Un);const X={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(X),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Qt(f.textureWidth,f.textureHeight,{format:Nn,type:yn,depthTexture:new qi(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ae={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Qt(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q($){for(let se=0;se<$.removed.length;se++){const ae=$.removed[se],Me=S.indexOf(ae);Me>=0&&(S[Me]=null,A[Me].disconnect(ae))}for(let se=0;se<$.added.length;se++){const ae=$.added[se];let Me=S.indexOf(ae);if(Me===-1){for(let X=0;X<A.length;X++)if(X>=S.length){S.push(ae),Me=X;break}else if(S[X]===null){S[X]=ae,Me=X;break}if(Me===-1)break}const B=A[Me];B&&B.connect(ae)}}function W($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,ae=$.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(ae=v.depthFar)),L.near=C.near=b.near=se,L.far=C.far=b.far=ae,(N!==L.near||I!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,I=L.far),L.layers.mask=$.layers.mask|6,b.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;const Me=$.parent,B=L.cameras;W(L,Me);for(let X=0;X<B.length;X++)W(B[X],Me);L.projectionMatrix.copy(b.projectionMatrix),L.projectionMatrixInverse.copy(b.projectionMatrixInverse),T===null&&$.isPerspectiveCamera&&(T={camera:$,fov:$.fov,zoom:$.zoom}),V($,L,Me)};function V($,se,ae){ae===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(ae.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Xl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(L)},this.getCameraTexture=function($){return m[$]};let te=null;function le($,se){if(h=se.getViewerPose(c||a),g=se,h!==null){const ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let Me=!1;ae.length!==L.cameras.length&&(L.cameras.length=0,Me=!0);for(let Q=0;Q<ae.length;Q++){const j=ae[Q];let de=null;if(d!==null)de=d.getViewport(j);else{const Ne=u.getViewSubImage(f,j);de=Ne.viewport,Q===0&&(e.setRenderTargetTextures(w,Ne.colorTexture,Ne.depthStencilTexture),e.setRenderTarget(w))}let pe=P[Q];pe===void 0&&(pe=new _n,pe.layers.enable(Q),pe.viewport=new at,P[Q]=pe),pe.matrix.fromArray(j.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(j.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(de.x,de.y,de.width,de.height),Q===0&&(L.matrix.copy(pe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Me===!0&&L.cameras.push(pe)}const B=s.enabledFeatures;if(B&&B.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const Q=u.getDepthInformation(ae[0]);Q&&Q.isValid&&Q.texture&&v.init(Q,s.renderState)}if(B&&B.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Q=0;Q<ae.length;Q++){const j=ae[Q].camera;if(j){let de=m[j];de||(de=new Jf,m[j]=de);const pe=u.getCameraImage(j);de.sourceTexture=pe}}}}for(let ae=0;ae<A.length;ae++){const Me=S[ae],B=A[ae];Me!==null&&B!==void 0&&B.update(Me,se,c||a)}te&&te($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const Ce=new ed;Ce.setAnimationLoop(le),this.setAnimationLoop=function($){te=$},this.dispose=function(){}}}const Ax=new lt,hd=new $e;hd.set(-1,0,0,0,1,0,0,0,1);function Rx(n,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,Qf(n)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,x,M,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(v,m):m.isMeshLambertMaterial?(r(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(v,m),u(v,m)):m.isMeshPhongMaterial?(r(v,m),h(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(v,m),f(v,m),m.isMeshPhysicalMaterial&&d(v,m,w)):m.isMeshMatcapMaterial?(r(v,m),g(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),_(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?l(v,m,x,M):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===sn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===sn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const x=e.get(m),M=x.envMap,w=x.envMapRotation;M&&(v.envMap.value=M,v.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(hd),v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,x,M){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*x,v.scale.value=M*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function u(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function f(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,x){v.ior.value=m.ior,m.diffuseRoughness>0&&(v.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.retroreflectivity>0&&(v.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,m){m.matcap&&(v.matcap.value=m.matcap)}function _(v,m){const x=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cx(n,e,t,i){let s={},r={};function a(x,M){const w=M.program;i.uniformBlockBinding(x,w,s[x.id])}function o(x,M){let w=s[x.id];w===void 0&&(g(x),w=l(x),s[x.id]=w,x.addEventListener("dispose",v));const A=M.program;i.updateUBOMapping(x,A);const S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){const M=n.createBuffer(),w=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(x){const M=s[x.id],w=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,p=w.length;S<p;S++){const y=w[S];if(Array.isArray(y))for(let T=0,b=y.length;T<b;T++)h(y[T],S,T,A);else h(y,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,M,w,A){if(f(x,M,w,A)===!0){const S=x.__offset,p=x.value;if(Array.isArray(p)){let y=0;for(let T=0;T<p.length;T++){const b=p[T],C=_(b,!0);u(b,x.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function u(x,M,w){typeof x=="number"||typeof x=="boolean"?M[w]=x:x.isMatrix3?(M[w]=x.elements[0],M[w+1]=x.elements[1],M[w+2]=x.elements[2],M[w+3]=0,M[w+4]=x.elements[3],M[w+5]=x.elements[4],M[w+6]=x.elements[5],M[w+7]=0,M[w+8]=x.elements[6],M[w+9]=x.elements[7],M[w+10]=x.elements[8],M[w+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-w),w):x.toArray(M,w)}function f(x,M,w,A){const S=x.value,p=M+"_"+w;if(Array.isArray(S)){A[p]===void 0&&(A[p]=[]);const y=A[p];let T=!1;for(let b=0;b<S.length;b++)d(S[b],y,b)===!0&&(T=!0);return T}return d(S,A,p)}function d(x,M,w){if(M[w]===void 0)return typeof x=="number"||typeof x=="boolean"?M[w]=x:ArrayBuffer.isView(x)?M[w]=x.slice():M[w]=x.clone(),!0;{const A=M[w];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return M[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){const M=x.uniforms;let w=0;const A=16;for(let p=0,y=M.length;p<y;p++){const T=Array.isArray(M[p])?M[p]:[M[p]];for(let b=0,C=T.length;b<C;b++){const P=T[b],L=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(M[p])||Array.isArray(P.value);let I=w;for(let O=0,q=L.length;O<q;O++){const W=L[O],V=_(W,N),te=w%A,le=te%V.boundary,Ce=te+le;w+=le,Ce!==0&&A-Ce<V.storage&&(w+=A-Ce),O===0&&(I=w),w+=V.storage}const z=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new z((w-I)/Float32Array.BYTES_PER_ELEMENT),P.__offset=I}}const S=w%A;return S>0&&(w+=A-S),x.__size=w,x.__cache={},this}function _(x,M){const w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function v(x){const M=x.target;M.removeEventListener("dispose",v),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}const Px=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vn=null;function Lx(){return Vn===null&&(Vn=new Fc(Px,16,16,Wi,hn),Vn.name="DFG_LUT",Vn.minFilter=cn,Vn.magFilter=cn,Vn.wrapS=ri,Vn.wrapT=ri,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}class Dx{constructor(e={}){const{canvas:t=Xp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=yn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const _=d,v=new Set([Pc,Cc,Rc]),m=new Set([yn,Un,pr,Es,Ec,Tc]),x=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,S=null;const p=[],y=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let C=!1,P=null,L=null,N=null,I=null;this._outputColorSpace=ln;let z=0,O=0,q=null,W=-1,V=null;const te=new at,le=new at;let Ce=null;const $=new He(0);let se=0,ae=t.width,Me=t.height,B=1,X=null,oe=null;const Q=new at(0,0,ae,Me),j=new at(0,0,ae,Me);let de=!1;const pe=new La,Ne=new kc;let Re=!1,Xe=!1;const Ze=new lt,ct=new U,ut=new at,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function St(){return q===null?B:1}let G=i;function we(R,H){return t.getContext(R,H)}let Ie,it,fe,pt,Ue,Ve,D,E,F,ne,ee,me,ve,ie,Z,he,Pe,k,re,ce,ge,Se,be;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sc}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),G===null){const H="webgl2";if(G=we(H,R),G===null)throw we(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(R){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),dt("WebGLRenderer: "+R.message),R}function Ge(){Ie=new Uv(G),Ie.init(),ge=new Sx(G,Ie),it=new bv(G,Ie,e,ge),fe=new yx(G,Ie),it.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),L=G.createFramebuffer(),N=G.createFramebuffer(),I=G.createFramebuffer(),pt=new kv(G),Ue=new ax,Ve=new Mx(G,Ie,fe,Ue,it,ge,pt),D=new Iv(b),E=new Fm(G),Se=new Sv(G,E),F=new Fv(G,E,pt,Se),ne=new Bv(G,F,E,Se,pt),k=new zv(G,it,Ve),Z=new Ev(Ue),ee=new rx(b,D,Ie,it,Se,Z),me=new Rx(b,Ue),ve=new lx,ie=new px(Ie),Pe=new Mv(b,D,fe,ne,g,l),he=new xx(b,ne,it),be=new Cx(G,pt,it,fe),re=new wv(G,Ie,pt),ce=new Ov(G,Ie,pt),pt.programs=ee.programs,b.capabilities=it,b.extensions=Ie,b.properties=Ue,b.renderLists=ve,b.shadowMap=he,b.state=fe,b.info=pt}_!==yn&&(T=new Hv(_,t.width,t.height,o,s,r));const ue=new Tx(b,G);this.xr=ue,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const R=Ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R===void 0||R===B||(B=R,this.setSize(ae,Me,!1))},this.getSize=function(R){return R.set(ae,Me)},this.setSize=function(R,H,J=!0){if(ue.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=R,Me=H,t.width=Math.floor(R*B),t.height=Math.floor(H*B),J===!0&&(t.style.width=R+"px",t.style.height=H+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(ae*B,Me*B).floor()},this.setDrawingBufferSize=function(R,H,J){ae=R,Me=H,B=J,t.width=Math.floor(R*J),t.height=Math.floor(H*J),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(_===yn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(te)},this.getViewport=function(R){return R.copy(Q)},this.setViewport=function(R,H,J,Y){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,H,J,Y),fe.viewport(te.copy(Q).multiplyScalar(St()).round())},this.getScissor=function(R){return R.copy(j)},this.setScissor=function(R,H,J,Y){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,H,J,Y),fe.scissor(le.copy(j).multiplyScalar(St()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){fe.setScissorTest(de=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){oe=R},this.getClearColor=function(R){return R.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,J=!0){let Y=0;if(R){let K=!1;if(q!==null){const xe=q.texture.format;K=v.has(xe)}if(K){const xe=q.texture.type,Le=m.has(xe),ye=Pe.getClearColor(),Ae=Pe.getClearAlpha(),ze=ye.r,We=ye.g,tt=ye.b;Le?(x[0]=ze,x[1]=We,x[2]=tt,x[3]=Ae,G.clearBufferuiv(G.COLOR,0,x)):(M[0]=ze,M[1]=We,M[2]=tt,M[3]=Ae,G.clearBufferiv(G.COLOR,0,M))}else Y|=G.COLOR_BUFFER_BIT}H&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),T!==null&&T.dispose(),Pe.dispose(),ve.dispose(),ie.dispose(),Ve.dispose(),Ue.dispose(),D.dispose(),ne.dispose(),F.dispose(),Se.dispose(),be.dispose(),ee.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",uu),ue.removeEventListener("sessionend",hu),Ri.stop()};function Je(R){R.preventDefault(),Au("WebGLRenderer: Context Lost."),C=!0}function Oe(){Au("WebGLRenderer: Context Restored."),C=!1;const R=pt.autoReset,H=he.enabled,J=he.autoUpdate,Y=he.needsUpdate,K=he.type;Ge(),pt.autoReset=R,he.enabled=H,he.autoUpdate=J,he.needsUpdate=Y,he.type=K}function Ee(R){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Qe(R){const H=R.target;H.removeEventListener("dispose",Qe),It(H)}function It(R){En(R),Ue.remove(R)}function En(R){const H=Ue.get(R).programs;H!==void 0&&(H.forEach(function(J){ee.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,J,Y,K,xe){H===null&&(H=yt);const Le=K.isMesh&&K.matrixWorld.determinantAffine()<0,ye=hp(R,H,J,Y,K);fe.setMaterial(Y,Le);let Ae=J.index,ze=1;if(Y.wireframe===!0){if(Ae=F.getWireframeAttribute(J),Ae===void 0)return;ze=2}const We=J.drawRange,tt=J.attributes.position;let Fe=We.start*ze,et=(We.start+We.count)*ze;xe!==null&&(Fe=Math.max(Fe,xe.start*ze),et=Math.min(et,(xe.start+xe.count)*ze)),Ae!==null?(Fe=Math.max(Fe,0),et=Math.min(et,Ae.count)):tt!=null&&(Fe=Math.max(Fe,0),et=Math.min(et,tt.count));const Ct=et-Fe;if(Ct<0||Ct===1/0)return;Se.setup(K,Y,ye,J,Ae);let wt,Mt=re;if(Ae!==null&&(wt=E.get(Ae),Mt=ce,Mt.setIndex(wt)),K.isMesh)Y.wireframe===!0?(fe.setLineWidth(Y.wireframeLinewidth*St()),Mt.setMode(G.LINES)):Mt.setMode(G.TRIANGLES);else if(K.isLine){let jt=Y.linewidth;jt===void 0&&(jt=1),fe.setLineWidth(jt*St()),K.isLineSegments?Mt.setMode(G.LINES):K.isLineLoop?Mt.setMode(G.LINE_LOOP):Mt.setMode(G.LINE_STRIP)}else K.isPoints?Mt.setMode(G.POINTS):K.isSprite&&Mt.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))Mt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const jt=K._multiDrawStarts,De=K._multiDrawCounts,rn=K._multiDrawCount,mt=Ae?E.get(Ae).bytesPerElement:1,Ci=Ue.get(Y).currentProgram.getUniforms();for(let en=0;en<rn;en++)Ci.setValue(G,"_gl_DrawID",en),Mt.render(jt[en]/mt,De[en])}else if(K.isInstancedMesh)Mt.renderInstances(Fe,Ct,K.count);else if(J.isInstancedBufferGeometry){const jt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,De=Math.min(J.instanceCount,jt);Mt.renderInstances(Fe,Ct,De)}else Mt.render(Fe,Ct)};function cu(R,H,J,Y){P!==null&&R.isNodeMaterial&&P.setObject(Y,R),Re===!0&&Z.setState(R,J,!1),R.transparent===!0&&R.side===Gt&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,Fs(R,H,Y),R.side=wi,R.needsUpdate=!0,Fs(R,H,Y),R.side=Gt):Fs(R,H,Y)}this.compile=function(R,H,J=null){J===null&&(J=R),P!==null&&P.renderStart(R,H,J),S=ie.get(J),S.init(H),y.push(S),J.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),R!==J&&R.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),Xe=this.localClippingEnabled,Re=Z.init(this.clippingPlanes,Xe),Re===!0&&Z.setGlobalState(this.clippingPlanes,H),P!==null&&he.render(S.state.shadowsArray,J,H);const Y=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const xe=K.material;if(xe)if(Array.isArray(xe))for(let Le=0;Le<xe.length;Le++){const ye=xe[Le];cu(ye,J,H,K),Y.add(ye)}else cu(xe,J,H,K),Y.add(xe)}),S=y.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(R,H,J=null){const Y=this.compile(R,H,J);return new Promise(K=>{function xe(){if(Y.forEach(function(Le){const Ae=Ue.get(Le).currentProgram;(Ae===void 0||Ae.isReady())&&Y.delete(Le)}),Y.size===0){K(R);return}setTimeout(xe,10)}Ie.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Qa=null;function cp(R){Qa&&Qa(R)}function uu(){Ri.stop()}function hu(){Ri.start()}const Ri=new ed;Ri.setAnimationLoop(cp),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(R){Qa=R,ue.setAnimationLoop(R),R===null?Ri.stop():Ri.start()},ue.addEventListener("sessionstart",uu),ue.addEventListener("sessionend",hu),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(R,H);const J=ue.enabled===!0&&ue.isPresenting===!0,Y=T!==null&&(q===null||J)&&T.begin(b,q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(H),H=ue.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,H,q),S=ie.get(R,y.length),S.init(H),S.state.textureUnits=Ve.getTextureUnits(),y.push(S),Ze.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ne.setFromArrayCamera(H):pe.setFromProjectionMatrix(Ze,In,H.reversedDepth),Xe=this.localClippingEnabled,Re=Z.init(this.clippingPlanes,Xe),A=ve.get(R,p.length),A.init(),p.push(A),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const Le=b.xr.getDepthSensingMesh();Le!==null&&ja(Le,H,-1/0,b.sortObjects)}ja(R,H,0,b.sortObjects),A.finish(),P!==null&&P.updateLights(S.state.lightsArray),b.sortObjects===!0&&A.sort(X,oe),ht=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ht&&Pe.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),Re===!0&&Z.beginShadows();const K=S.state.shadowsArray;if(he.render(K,R,H),Re===!0&&Z.endShadows(),(Y&&T.hasRenderPass())===!1){const Le=A.opaque,ye=A.transmissive;if(S.setupLights(),H.isArrayCamera){const Ae=H.cameras;if(ye.length>0)for(let ze=0,We=Ae.length;ze<We;ze++){const tt=Ae[ze];du(Le,ye,R,tt)}ht&&Pe.render(R);for(let ze=0,We=Ae.length;ze<We;ze++){const tt=Ae[ze];fu(A,R,tt,tt.viewport)}}else ye.length>0&&du(Le,ye,R,H),ht&&Pe.render(R),fu(A,R,H)}q!==null&&O===0&&(Ve.updateMultisampleRenderTarget(q),Ve.updateRenderTargetMipmap(q)),Y&&T.end(b),R.isScene===!0&&R.onAfterRender(b,R,H),Se.resetDefaultState(),W=-1,V=null,y.pop(),y.length>0?(S=y[y.length-1],Ve.setTextureUnits(S.state.textureUnits),Re===!0&&Z.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,P!==null&&P.renderEnd()};function ja(R,H,J,Y){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){const Le=H.isArrayCamera?Ne:pe;if(!R.frustumCulled||R.intersectsFrustum(Le)){Y&&ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ze);const ye=ne.update(R),Ae=R.material;Ae.visible&&A.push(R,ye,Ae,J,ut.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){const Le=H.isArrayCamera?Ne:pe;if(!R.frustumCulled||R.intersectsFrustum(Le)){const ye=ne.update(R),Ae=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ut.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),ut.copy(ye.boundingSphere.center)),ut.applyMatrix4(R.matrixWorld).applyMatrix4(Ze)),Array.isArray(Ae)){const ze=ye.groups;for(let We=0,tt=ze.length;We<tt;We++){const Fe=ze[We],et=Ae[Fe.materialIndex];et&&et.visible&&A.push(R,ye,et,J,ut.z,Fe,H)}}else Ae.visible&&A.push(R,ye,Ae,J,ut.z,null,H)}}}const xe=R.children;for(let Le=0,ye=xe.length;Le<ye;Le++)ja(xe[Le],H,J,Y)}function fu(R,H,J,Y){const{opaque:K,transmissive:xe,transparent:Le}=R;S.setupLightsView(J),Re===!0&&Z.setGlobalState(b.clippingPlanes,J),Y&&fe.viewport(te.copy(Y)),K.length>0&&Pr(K,H,J),xe.length>0&&Pr(xe,H,J),Le.length>0&&Pr(Le,H,J),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function du(R,H,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){const Fe=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new Qt(1,1,{generateMipmaps:!0,type:Fe?hn:yn,minFilter:bs,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}const xe=S.state.transmissionRenderTarget[Y.id],Le=Y.viewport||te;xe.setSize(Le.z*b.transmissionResolutionScale,Le.w*b.transmissionResolutionScale);const ye=b.getRenderTarget(),Ae=b.getActiveCubeFace(),ze=b.getActiveMipmapLevel();b.setRenderTarget(xe),b.getClearColor($),se=b.getClearAlpha(),se<1&&b.setClearColor(16777215,.5),b.clear(),ht&&Pe.render(J);const We=b.toneMapping;b.toneMapping=li;const tt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),Re===!0&&Z.setGlobalState(b.clippingPlanes,Y),Pr(R,J,Y),Ve.updateMultisampleRenderTarget(xe),Ve.updateRenderTargetMipmap(xe),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let et=0,Ct=H.length;et<Ct;et++){const wt=H[et],{object:Mt,geometry:jt,material:De,group:rn}=wt;if(De.side===Gt&&Mt.layers.test(Y.layers)){const mt=De.side;De.side=sn,De.needsUpdate=!0,pu(Mt,J,Y,jt,De,rn),De.side=mt,De.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ve.updateMultisampleRenderTarget(xe),Ve.updateRenderTargetMipmap(xe))}b.setRenderTarget(ye,Ae,ze),b.setClearColor($,se),tt!==void 0&&(Y.viewport=tt),b.toneMapping=We}function Pr(R,H,J){const Y=H.isScene===!0?H.overrideMaterial:null;for(let K=0,xe=R.length;K<xe;K++){const Le=R[K],{object:ye,geometry:Ae,group:ze}=Le;let We=Le.material;We.allowOverride===!0&&Y!==null&&(We=Y),ye.layers.test(J.layers)&&pu(ye,H,J,Ae,We,ze)}}function pu(R,H,J,Y,K,xe){P!==null&&K.isNodeMaterial&&P.setObject(R,K),R.onBeforeRender(b,H,J,Y,K,xe),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(b,H,J,Y,R,xe),K.transparent===!0&&K.side===Gt&&K.forceSinglePass===!1?(K.side=sn,K.needsUpdate=!0,b.renderBufferDirect(J,H,Y,K,R,xe),K.side=wi,K.needsUpdate=!0,b.renderBufferDirect(J,H,Y,K,R,xe),K.side=Gt):b.renderBufferDirect(J,H,Y,K,R,xe),R.onAfterRender(b,H,J,Y,K,xe)}function mu(R){let H=0;for(const J of R)J.texture!==null&&H++;return H}function Fs(R,H,J){H.isScene!==!0&&(H=yt);const Y=Ue.get(R),K=S.state.lights,xe=S.state.shadowsArray,Le=K.state.version,ye=ee.getParameters(R,K.state,xe,H,J,S.state.lightProbeGridArray),Ae=ee.getProgramCacheKey(ye);let ze=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;const We=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=D.get(R.envMap||Y.environment,We),Y.envMapRotation=Y.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,ze===void 0&&(R.addEventListener("dispose",Qe),ze=new Map,Y.programs=ze,Y.programVariants=new Map);let tt=ze.get(Ae);if(tt!==void 0){if(Y.currentProgram===tt&&Y.lightsStateVersion===Le)return vu(R,ye),tt}else ye.uniforms=ee.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,J,ye),R.onBeforeCompile(ye,b),tt=ee.acquireProgram(ye,Ae),ze.set(Ae,tt),Y.uniforms=ye.uniforms;const Fe=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=Z.uniform),vu(R,ye),Y.needsLights=dp(R),Y.lightsStateVersion=Le,Y.needsLights&&(Fe.ambientLightColor.value=K.state.ambient,Fe.sunLights.value=K.state.sun,Fe.sunLightShadows.value=K.state.sunShadow,Fe.directionalLights.value=K.state.directional,Fe.directionalLightShadows.value=K.state.directionalShadow,Fe.spotLights.value=K.state.spot,Fe.spotLightShadows.value=K.state.spotShadow,Fe.rectAreaLights.value=K.state.rectArea,Fe.ltc_1.value=K.state.rectAreaLTC1,Fe.ltc_2.value=K.state.rectAreaLTC2,Fe.pointLights.value=K.state.point,Fe.pointLightShadows.value=K.state.pointShadow,Fe.hemisphereLights.value=K.state.hemi,Fe.sunShadowMatrix.value=K.state.sunShadowMatrix,Fe.sunShadowCascade.value=K.state.sunShadowCascade,Fe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Fe.spotLightMatrix.value=K.state.spotLightMatrix,Fe.spotLightMap.value=K.state.spotLightMap,Fe.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=mu(S.state.lightProbeGridArray),Y.currentProgram=tt,Y.uniformsList=null,tt}function up(R,H,J,Y,K){const xe=Ue.get(R),Le=xe.currentProgram.id+","+Y+","+K;let ye=xe.programVariants.get(Le);return ye===void 0?(ye=Fs(R,H,J),xe.programVariants.set(Le,ye)):(xe.currentProgram=ye,xe.uniformsList=null,xe.outputColorSpace=Y,xe.toneMapping=K),ye}function gu(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=_a.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function vu(R,H){const J=Ue.get(R);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function hp(R,H,J,Y,K){H.isScene!==!0&&(H=yt),Ve.resetTextureUnits();const xe=H.fog,Le=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,ye=q===null?b.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:rt.workingColorSpace,Ae=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,ze=D.get(Y.envMap||Le,Ae),We=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,tt=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Fe=!!J.morphAttributes.position,et=!!J.morphAttributes.normal,Ct=!!J.morphAttributes.color;let wt=li;Y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(wt=b.toneMapping);const Mt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,jt=Mt!==void 0?Mt.length:0,De=Ue.get(Y),rn=S.state.lights;if(Re===!0&&(Xe===!0||R!==V)){const Tt=R===V&&Y.id===W;Z.setState(Y,R,Tt)}let mt=!1,Ci=!1;Y.version===De.__version?De.needsLights&&De.lightsStateVersion!==rn.state.version||K.isBatchedMesh&&De.batching===!1||!K.isBatchedMesh&&De.batching===!0||K.isBatchedMesh&&De.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&De.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&De.instancing===!1||!K.isInstancedMesh&&De.instancing===!0||K.isSkinnedMesh&&De.skinning===!1||!K.isSkinnedMesh&&De.skinning===!0||K.isInstancedMesh&&De.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&De.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&De.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&De.instancingMorph===!1&&K.morphTexture!==null||De.envMap!==ze||Y.fog===!0&&De.fog!==xe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Z.numPlanes||De.numIntersection!==Z.numIntersection)||De.vertexAlphas!==We||De.vertexTangents!==tt||De.morphTargets!==Fe||De.morphNormals!==et||De.morphColors!==Ct||De.morphTargetsCount!==jt||De.numLightProbeGrids!==mu(S.state.lightProbeGridArray)?mt=!0:(De.outputColorSpace!==ye||De.toneMapping!==wt)&&(Ci=!0):(mt=!0,De.__version=Y.version);let en=De.currentProgram;(mt===!0||Ci===!0)&&(en=Ci===!0?up(Y,H,K,ye,wt):Fs(Y,H,K),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,en,De));let Lr=!1,pi=!1,Pi=!1;const ft=en.getUniforms(),qt=De.uniforms;if(fe.useProgram(en.program)&&(Lr=!0,pi=!0,Pi=!0),Y.id!==W&&(W=Y.id,pi=!0),Lr||V!==R){fe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ft.setValue(G,"projectionMatrix",R.projectionMatrix),ft.setValue(G,"viewMatrix",R.matrixWorldInverse);const kt=ft.map.cameraPosition;kt!==void 0&&kt.setValue(G,ct.setFromMatrixPosition(R.matrixWorld)),it.logarithmicDepthBuffer&&ft.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ft.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,pi=!0,Pi=!0)}if(De.needsLights&&(rn.state.sunShadowMap.length>0&&ft.setValue(G,"sunShadowMap",rn.state.sunShadowMap,Ve),rn.state.directionalShadowMap.length>0&&ft.setValue(G,"directionalShadowMap",rn.state.directionalShadowMap,Ve),rn.state.spotShadowMap.length>0&&ft.setValue(G,"spotShadowMap",rn.state.spotShadowMap,Ve),rn.state.pointShadowMap.length>0&&ft.setValue(G,"pointShadowMap",rn.state.pointShadowMap,Ve)),K.isSkinnedMesh){ft.setOptional(G,K,"bindMatrix"),ft.setOptional(G,K,"bindMatrixInverse");const Tt=K.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ft.setValue(G,"boneTexture",Tt.boneTexture,Ve))}K.isBatchedMesh&&(ft.setOptional(G,K,"batchingTexture"),ft.setValue(G,"batchingTexture",K._matricesTexture,Ve),ft.setOptional(G,K,"batchingIdTexture"),ft.setValue(G,"batchingIdTexture",K._indirectTexture,Ve),ft.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&ft.setValue(G,"batchingColorTexture",K._colorsTexture,Ve));const Tn=J.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&k.update(K,J,en),(pi||De.receiveShadow!==K.receiveShadow)&&(De.receiveShadow=K.receiveShadow,ft.setValue(G,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(qt.envMapIntensity.value=H.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=Lx()),pi){if(ft.setValue(G,"toneMappingExposure",b.toneMappingExposure),De.needsLights&&fp(qt,Pi),xe&&Y.fog===!0&&me.refreshFogUniforms(qt,xe),me.refreshMaterialUniforms(qt,Y,B,Me,S.state.transmissionRenderTarget[R.id]),De.needsLights&&De.numLightProbeGrids>0){const Tt=w;let kt=0;for(const Bn of S.state.lightProbeGridArray)Bn.texture!==null&&(Tt.textures[kt]=Bn.texture,Tt.min[kt]=Bn.boundingBox.min,Tt.max[kt]=Bn.boundingBox.max,Tt.resolution[kt]=Bn.resolution,Tt.intensity[kt]=Bn.intensity,kt++);for(const Bn in Tt)Tt[Bn].length=kt;qt.probesSH.value=Tt.textures,qt.probesMin.value=Tt.min,qt.probesMax.value=Tt.max,qt.probesResolution.value=Tt.resolution,qt.probesIntensity.value=Tt.intensity}_a.upload(G,gu(De),qt,Ve)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(_a.upload(G,gu(De),qt,Ve),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ft.setValue(G,"center",K.center),ft.setValue(G,"modelViewMatrix",K.modelViewMatrix),ft.setValue(G,"normalMatrix",K.normalMatrix),ft.setValue(G,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){const Tt=Y.uniformsGroups;for(let kt=0,Bn=Tt.length;kt<Bn;kt++){const xu=Tt[kt];be.update(xu,en),be.bind(xu,en)}}return en}function fp(R,H){R.ambientLightColor.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function dp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(R,H,J){const Y=Ue.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ue.get(R.texture).__webglTexture=H,Ue.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const J=Ue.get(R);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,J=0){q=R,z=H,O=J;let Y=null,K=!1,xe=!1;if(R){const ye=Ue.get(R);if(ye.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(G.FRAMEBUFFER,ye.__webglFramebuffer),te.copy(R.viewport),le.copy(R.scissor),Ce=R.scissorTest,fe.viewport(te),fe.scissor(le),fe.setScissorTest(Ce),W=-1;return}else if(ye.__webglFramebuffer===void 0)Ve.setupRenderTarget(R);else if(ye.__hasExternalTextures)Ve.rebindTextures(R,Ue.get(R.texture).__webglTexture,Ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const We=R.depthTexture;if(ye.__boundDepthTexture!==We){if(We!==null&&Ue.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(R)}}const Ae=R.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(xe=!0);const ze=Ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ze[H])?Y=ze[H][J]:Y=ze[H],K=!0):R.samples>0&&Ve.useMultisampledRTT(R)===!1?Y=Ue.get(R).__webglMultisampledFramebuffer:Array.isArray(ze)?Y=ze[J]:Y=ze,te.copy(R.viewport),le.copy(R.scissor),Ce=R.scissorTest}else te.copy(Q).multiplyScalar(B).round(),le.copy(j).multiplyScalar(B).round(),Ce=de;if(J!==0&&(Y=L),fe.bindFramebuffer(G.FRAMEBUFFER,Y)&&fe.drawBuffers(R,Y),fe.viewport(te),fe.scissor(le),fe.setScissorTest(Ce),K){const ye=Ue.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,ye.__webglTexture,J)}else if(xe){const ye=H;for(let Ae=0;Ae<R.textures.length;Ae++){const ze=Ue.get(R.textures[Ae]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ae,ze.__webglTexture,J,ye)}}else if(R!==null&&J!==0){const ye=Ue.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ye.__webglTexture,J)}W=-1};function _u(R){const H=Ue.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=it.textureFormatReadable(R.format),H.__typeReadable=it.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,J,Y,K,xe,Le,ye=0){if(!(R&&R.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){const ze=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,Ae);try{const We=R.textures[ye],tt=We.format,Fe=We.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ye);const et=_u(We);if(et.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Y&&J>=0&&J<=R.height-K&&G.readPixels(H,J,Y,K,ge.convert(tt),ge.convert(Fe),xe)}finally{fe.bindFramebuffer(G.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,H,J,Y,K,xe,Le,ye=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(H>=0&&H<=R.width-Y&&J>=0&&J<=R.height-K){const ze=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,Ae);const We=R.textures[ye],tt=We.format,Fe=We.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ye);const et=_u(We);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ct=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ct),G.bufferData(G.PIXEL_PACK_BUFFER,xe.byteLength,G.STREAM_READ),G.readPixels(H,J,Y,K,ge.convert(tt),ge.convert(Fe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(G.READ_FRAMEBUFFER,ze);const wt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await $p(G,wt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ct),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ct),G.deleteSync(wt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,J=0){const Y=Math.pow(2,-J),K=Math.floor(R.image.width*Y),xe=Math.floor(R.image.height*Y),Le=H!==null?H.x:0,ye=H!==null?H.y:0;Ve.setTexture2D(R,0),fe.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Le,ye,K,xe),fe.unbindTexture()},this.copyTextureToTexture=function(R,H,J=null,Y=null,K=0,xe=0){let Le,ye,Ae,ze,We,tt,Fe,et,Ct;const wt=R.isCompressedTexture?R.mipmaps[xe]:R.image;if(J!==null)Le=J.max.x-J.min.x,ye=J.max.y-J.min.y,Ae=J.isBox3?J.max.z-J.min.z:1,ze=J.min.x,We=J.min.y,tt=J.isBox3?J.min.z:0;else{const ft=Math.pow(2,-K);Le=Math.floor(R.width*ft),ye=Math.floor(R.height*ft),R.isDataArrayTexture?Ae=wt.depth:R.isData3DTexture?Ae=Math.floor(wt.depth*ft):Ae=1,ze=0,We=0,tt=0}Y!==null?(Fe=Y.x,et=Y.y,Ct=Y.z):(Fe=0,et=0,Ct=0);const Mt=ge.convert(H.format),jt=ge.convert(H.type);let De;H.isData3DTexture?(Ve.setTexture3D(H,0),De=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ve.setTexture2DArray(H,0),De=G.TEXTURE_2D_ARRAY):(Ve.setTexture2D(H,0),De=G.TEXTURE_2D),fe.activeTexture(G.TEXTURE0),fe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),fe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),fe.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);const rn=fe.getParameter(G.UNPACK_ROW_LENGTH),mt=fe.getParameter(G.UNPACK_IMAGE_HEIGHT),Ci=fe.getParameter(G.UNPACK_SKIP_PIXELS),en=fe.getParameter(G.UNPACK_SKIP_ROWS),Lr=fe.getParameter(G.UNPACK_SKIP_IMAGES);fe.pixelStorei(G.UNPACK_ROW_LENGTH,wt.width),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,wt.height),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,ze),fe.pixelStorei(G.UNPACK_SKIP_ROWS,We),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,tt);const pi=R.isDataArrayTexture||R.isData3DTexture,Pi=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const ft=Ue.get(R),qt=Ue.get(H),Tn=Ue.get(ft.__renderTarget),Tt=Ue.get(qt.__renderTarget);fe.bindFramebuffer(G.READ_FRAMEBUFFER,Tn.__webglFramebuffer),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let kt=0;kt<Ae;kt++)pi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.get(R).__webglTexture,K,tt+kt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.get(H).__webglTexture,xe,Ct+kt)),G.blitFramebuffer(ze,We,ze+Le,We+ye,Fe,et,Fe+Le,et+ye,G.DEPTH_BUFFER_BIT,G.NEAREST);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Ue.has(R)){const ft=Ue.get(R),qt=Ue.get(H);fe.bindFramebuffer(G.READ_FRAMEBUFFER,N),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,I);for(let Tn=0;Tn<Ae;Tn++)pi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ft.__webglTexture,K,tt+Tn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ft.__webglTexture,K),Pi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.__webglTexture,xe,Ct+Tn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,qt.__webglTexture,xe),K!==0?G.blitFramebuffer(ze,We,ze+Le,We+ye,Fe,et,Fe+Le,et+ye,G.COLOR_BUFFER_BIT,G.NEAREST):Pi?G.copyTexSubImage3D(De,xe,Fe,et,Ct+Tn,ze,We,Le,ye):G.copyTexSubImage2D(De,xe,Fe,et,ze,We,Le,ye);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Pi?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(De,xe,Fe,et,Ct,Le,ye,Ae,Mt,jt,wt.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(De,xe,Fe,et,Ct,wt.width,wt.height,Ae,Mt,wt.data):G.texSubImage3D(De,xe,Fe,et,Ct,Le,ye,Ae,Mt,jt,wt):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,xe,Fe,et,Le,ye,Mt,jt,wt.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,xe,Fe,et,wt.width,wt.height,Mt,wt.data):G.texSubImage2D(G.TEXTURE_2D,xe,Fe,et,Le,ye,Mt,jt,wt);fe.pixelStorei(G.UNPACK_ROW_LENGTH,rn),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,mt),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,Ci),fe.pixelStorei(G.UNPACK_SKIP_ROWS,en),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,Lr),xe===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(De),fe.unbindTexture()},this.initRenderTarget=function(R){Ue.get(R).__webglFramebuffer===void 0&&Ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ve.setTextureCube(R,0):R.isData3DTexture?Ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ve.setTexture2DArray(R,0):Ve.setTexture2D(R,0),fe.unbindTexture()},this.resetState=function(){z=0,O=0,q=null,fe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}function Nx({update:n,notify:e,unwatched:t}){return{link:i,unlink:s,propagate:r,checkDirty:a,shallowPropagate:o};function i(c,h,u){const f=h.depsTail;if(f!==void 0&&f.dep===c)return;const d=f!==void 0?f.nextDep:h.deps;if(d!==void 0&&d.dep===c){d.version=u,h.depsTail=d;return}const g=c.subsTail;if(g!==void 0&&g.version===u&&g.sub===h)return;const _=h.depsTail=c.subsTail={version:u,dep:c,sub:h,prevDep:f,nextDep:d,prevSub:g,nextSub:void 0};d!==void 0&&(d.prevDep=_),f!==void 0?f.nextDep=_:h.deps=_,g!==void 0?g.nextSub=_:c.subs=_}function s(c,h=c.sub){const{dep:u,prevDep:f,nextDep:d,nextSub:g,prevSub:_}=c;return d!==void 0?d.prevDep=f:h.depsTail=f,f!==void 0?f.nextDep=d:h.deps=d,g!==void 0?g.prevSub=_:u.subsTail=_,_!==void 0?_.nextSub=g:(u.subs=g)===void 0&&t(u),d}function r(c,h){let u=c.nextSub,f;e:do{const d=c.sub;let g=d.flags;if(g&60?g&12?g&4?!(g&48)&&l(c,d)?(d.flags=g|40,g&=1):g=0:d.flags=g&-9|32:g=0:(d.flags=g|32,h&&(d.flags|=8)),g&2&&e(d),g&1){const _=d.subs;if(_!==void 0){const v=(c=_).nextSub;v!==void 0&&(f={value:u,prev:f},u=v);continue}}if((c=u)!==void 0){u=c.nextSub;continue}for(;f!==void 0;)if(c=f.value,f=f.prev,c!==void 0){u=c.nextSub;continue e}break}while(!0)}function a(c,h){let u,f=0,d=!1;e:do{const g=c.dep,_=g.flags;if(h.flags&16)d=!0;else if((_&17)===17){const v=g.subs;n(g)&&(v.nextSub!==void 0&&o(v),d=!0)}else if((_&33)===33){u={value:c,prev:u},c=g.deps,h=g,++f;continue}if(!d){const v=c.nextDep;if(v!==void 0){c=v;continue}}for(;f--;){if(c=u.value,u=u.prev,d){const m=h.subs;if(n(h)){m.nextSub!==void 0&&o(m),h=c.sub;continue}d=!1}else h.flags&=-33;h=c.sub;const v=c.nextDep;if(v!==void 0){c=v;continue e}}return d&&!!h.flags}while(!0)}function o(c){do{const h=c.sub,u=h.flags;(u&48)===32&&(h.flags=u|16,(u&6)===2&&e(h))}while((c=c.nextSub)!==void 0)}function l(c,h){let u=h.depsTail;for(;u!==void 0;){if(u===c)return!0;u=u.prevDep}return!1}}const Ia=64;let Za=0,gr=0,Yc=0,Fi=0,or=0,wn;const ni=[],{link:Kc,unlink:Er,propagate:Ix,checkDirty:fd,shallowPropagate:dd}=Nx({update(n){return"getter"in n?vd(n):"currentValue"in n?_d(n):(n.flags=1,!0)},notify(n){let e=or,t=e;do if(ni[e++]=n,n.flags&=-3,n=n.subs?.sub,n===void 0||!(n.flags&2))break;while(!0);for(or=e;t<--e;){const i=ni[t];ni[t++]=ni[e],ni[e]=i}},unwatched(n){"getter"in n?n.depsTail!==void 0&&(n.flags=17,wd(n)):"currentValue"in n||("fn"in n?Md.call(n):Sd.call(n))}});function pd(){return wn}function Sn(n){const e=wn;return wn=n,e}function Ux(){++Yc}function Fx(){--Yc||xd()}function md(n){return zx.bind({currentValue:n,pendingValue:n,subs:void 0,subsTail:void 0,flags:1})}function gd(n){return kx.bind({value:void 0,subs:void 0,subsTail:void 0,deps:void 0,depsTail:void 0,flags:0,getter:n})}function As(n){const e={fn:n,cleanup:void 0,subs:void 0,subsTail:void 0,deps:void 0,depsTail:void 0,flags:6},t=Sn(e);t!==void 0&&(Kc(e,t,0),t.flags|=Ia);try{++gr,e.cleanup=e.fn()}finally{--gr,wn=t,e.flags&=-5}return Md.bind(e)}function vd(n){if(n.flags&Ia){let t=n.depsTail;for(;t!==void 0;){const i=t.prevDep,s=t.dep;!("getter"in s)&&!("currentValue"in s)&&Er(t,n),t=i}}n.depsTail=void 0,n.flags=5;const e=Sn(n);try{++Za;const t=n.value;return t!==(n.value=n.getter(t))}finally{wn=e,n.flags&=-5,bd(n)}}function _d(n){return n.flags=1,n.currentValue!==(n.currentValue=n.pendingValue)}function Ox(n){const e=n.flags;if(e&16||e&32&&fd(n.deps,n)){if(e&Ia){let i=n.depsTail;for(;i!==void 0;){const s=i.prevDep,r=i.dep;!("getter"in r)&&!("currentValue"in r)&&Er(i,n),i=s}}if(n.cleanup&&(yd(n),!n.flags))return;n.depsTail=void 0,n.flags=6;const t=Sn(n);try{++Za,++gr,n.cleanup=n.fn()}finally{--gr,wn=t,n.flags&=-5,bd(n)}}else n.deps!==void 0&&(n.flags=2|e&Ia)}function xd(){try{for(;Fi<or;){const n=ni[Fi];ni[Fi++]=void 0,Ox(n)}}finally{for(;Fi<or;){const n=ni[Fi];ni[Fi++]=void 0,n.flags|=10}Fi=0,or=0}}function kx(){const n=this.flags;if(n&16||n&32&&(fd(this.deps,this)||(this.flags=n&-33,!1))){if(vd(this)){const t=this.subs;t!==void 0&&dd(t)}}else if(!n){this.flags=5;const t=Sn(this);try{this.value=this.getter()}finally{wn=t,this.flags&=-5}}const e=wn;return e!==void 0&&Kc(this,e,Za),this.value}function zx(...n){if(n.length){if(this.pendingValue!==(this.pendingValue=n[0])){this.flags=17;const e=this.subs;e!==void 0&&(Ix(e,!!gr),Yc||xd())}}else{if(this.flags&16&&_d(this)){const t=this.subs;t!==void 0&&dd(t)}const e=wn;return e!==void 0&&Kc(this,e,Za),this.currentValue}}function yd(n){const e=n.cleanup;n.cleanup=void 0;const t=wn;wn=void 0;try{e()}finally{wn=t}}function Md(){Sd.call(this),this.cleanup&&yd(this)}function Sd(){this.flags=0,wd(this);const n=this.subs;n!==void 0&&Er(n)}function wd(n){let e=n.depsTail;for(;e!==void 0;){const t=e.prevDep;Er(e,n),e=t}}function bd(n){const e=n.depsTail;let t=e!==void 0?e.nextDep:n.deps;for(;t!==void 0;)t=Er(t,n)}var Ed=Symbol.for("immer-nothing"),bh=Symbol.for("immer-draftable"),Zt=Symbol.for("immer-state");function gn(n,...e){throw new Error(`[Immer] minified error nr: ${n}. Full error at: https://bit.ly/3cXEKWf`)}var Rt=Object,Ei=Rt.getPrototypeOf,Ua="constructor",ii="prototype",xa="configurable",lr="enumerable",tr="writable",Rs="value",Yn=n=>!!n&&!!n[Zt];function Fn(n){return!n||typeof n!="object"&&typeof n!="function"?!1:Tr(n)||Td(n)||!!n[bh]||!!n[Ua]?.[bh]||Ar(n)||Rr(n)}var Bx=Rt[ii][Ua].toString(),Eh=new WeakMap;function Td(n){if(!n||!Jc(n))return!1;const e=Ei(n);if(e===null||e===Rt[ii])return!0;const t=Rt.hasOwnProperty.call(e,Ua)&&e[Ua];if(t===Object)return!0;if(!ms(t))return!1;let i=Eh.get(t);return i===void 0&&(i=Function.toString.call(t),Eh.set(t,i)),i===Bx}function Zc(n,e,t=!0){const i=$i(n);if(i===0){const s=t?Reflect.ownKeys(n):Rt.keys(n);for(let r=0;r<s.length;r++){const a=s[r];e(a,n[a],n)}}else if(i===1)for(let s=0;s<n.length;s++)e(s,n[s],n);else n.forEach((s,r)=>e(r,s,n))}function $i(n){const e=n[Zt];return e?e.type_:Tr(n)?1:Ar(n)?2:Rr(n)?3:0}var Th=(n,e,t=$i(n))=>t===2?n.has(e):Rt[ii].hasOwnProperty.call(n,e),Ja=(n,e,t=$i(n))=>t===2?n.get(e):n[e],Fa=(n,e,t,i=$i(n))=>{i===2?n.set(e,t):i===3?n.add(t):n[e]=t};function Gx(n,e){return n===e?n!==0||1/n===1/e:n!==n&&e!==e}var Tr=Array.isArray,Ar=n=>n instanceof Map,Rr=n=>n instanceof Set,Jc=n=>typeof n=="object",ms=n=>typeof n=="function",Po=n=>typeof n=="boolean";function Qc(n){const e=+n;return e>>>0===e&&""+e==""+n}var xn=n=>n.copy_||n.base_,cr=n=>n.modified_?n.copy_:n.base_,Hx=Array[ii][Symbol.iterator],Ad=n=>typeof n=="string"&&n.charCodeAt(0)-48<10&&Qc(n);function ya(n,e,t){if(Ar(n))return new Map(n);if(Rr(n))return new Set(n);if(Tr(n))return Rt.isFrozen(n)&&Rt.getPrototypeOf(n)===Array[ii]&&n[Symbol.iterator]===Hx&&(e!==!0||!n.includes(void 0))?[...n]:Array[ii].slice.call(n);const i=Td(n);if(e===!0||e==="class_only"&&!i){const s=Ei(n),r=s===Rt[ii]||s===null,a=Reflect.ownKeys(n),o=s===Rt[ii]?{}:Rt.create(s);for(let l=0;l<a.length;l++){const c=a[l];if(c===Zt)continue;const h=Rt.getOwnPropertyDescriptor(n,c);h.get||h.set?Rt.defineProperty(o,c,{[xa]:!0,[tr]:!0,[lr]:h[lr],[Rs]:n[c]}):r&&h[lr]&&(h[xa]||h[tr]===!1)&&c!=="__proto__"?o[c]=h[Rs]:(h[tr]===!1&&(h[tr]=!0,h[xa]=!0),Rt.defineProperty(o,c,h))}return o}else{const s=Ei(n);if(s!==null&&i)return t&&!Rt[ii].hasOwnProperty.call(n,"__proto__")?Rt.assign({},n):{...n};const r=Rt.create(s);return Rt.assign(r,n)}}function Bi(n,e=!1){if(!Ah(n)||!e)return n;const t=[n];function i(s){Ah(s)&&t.push(s)}for(;t.length;){const s=t.pop(),r=$i(s);if(r<2){const a=r===0?Rt.keys(s):void 0,o=a?a.length:s.length;for(let l=0;l<o;l++)i(s[a?a[l]:l])}else s.forEach(i)}return n}function Ah(n){return Cs(n)||Yn(n)||!Fn(n)?!1:($i(n)>1&&(Rt.defineProperties(n,{set:ls,add:ls,clear:ls,delete:ls}),Ar(n)&&Rt.defineProperties(n,{getOrInsert:ls,getOrInsertComputed:ls})),Rt.freeze(n),!0)}function Vx(){gn(2)}var ls={[Rs]:Vx};function Cs(n){return n===null||!Jc(n)?!0:Rt.isFrozen(n)}var Jl="MapSet",Oa="Patches",Wx="ArrayMethods",Rd={};function vr(n){const e=Rd[n];return e||gn(0,n),e}function Ql(n){return Rd[n]}var _r,Cd=()=>_r,qx=(n,e)=>({drafts_:[],parent_:n,immer_:e,unfinalizedDrafts_:0,handledSet_:void 0,processedForPatches_:void 0,mapSetPlugin_:Ql(Jl),arrayMethodsPlugin_:Ql(Wx)});function Rh(n,e){e&&(n.patchPlugin_=vr(Oa),n.patches_=[],n.inversePatches_=[],n.patchListener_=e)}function jl(n){ec(n),n.drafts_.forEach(Xx),n.drafts_=null}function ec(n){n===_r&&(_r=n.parent_)}var Ch=n=>_r=qx(_r,n);function Xx(n){n.type_===0||n.type_===1?n.revoke_():n.revoked_=!0}function Ph(n,e){e.unfinalizedDrafts_=e.drafts_.length;const t=e.drafts_[0].draft_;if(n!==void 0&&n!==t){t[Zt].modified_&&(jl(e),gn(4)),Fn(n)&&(n=Lh(e,n));const{patchPlugin_:s}=e;s&&s.generateReplacementPatches_(t[Zt].base_,n,e)}else n=Lh(e,t);return Pd(e)&&($x(e),Bi(n,!0)),jl(e),e.patches_&&e.patchListener_(e.patches_,e.inversePatches_),n!==Ed?n:void 0}function Lh(n,e){if(Cs(e))return e;const t=e[Zt];return t?ur(t,n)?t.modified_?(t.finalized_||(Zx(n,t.callbacks_),Id(t,n)),t.copy_):t.base_:e:tc(e,n)}var Pd=n=>!n.parent_&&n.immer_.autoFreeze_;function $x(n){const e=n.drafts_;for(let t=e.length-1;t>=0;t--){const i=e[t],{copy_:s}=i;if(!i.modified_||!s||Cs(s))continue;if(!Cs(i.base_)||i.type_===3){Bi(s,!0);continue}const{assigned_:r}=i;if(i.type_===1&&i.allIndicesReassigned_){if(Yx(r)){Bi(s,!0);continue}}else r&&r.forEach((a,o)=>{a&&Ld(i,s,o)&&Bi(Ja(s,o,i.type_),!0)});Bi(s)}}function Yx(n){for(const[e,t]of n)if(t&&e!=="length")return!0;return!1}function Ld(n,e,t){switch(n.type_){case 2:return!0;case 1:return Qc(t);default:return typeof t=="string"&&Object.prototype.propertyIsEnumerable.call(e,t)}}function Dd(n){n.finalized_=!0,n.scope_.unfinalizedDrafts_--}function Lo(n,e){!n.finalized_&&!(n.modified_&&e.patches_)&&Dd(n)}var ur=(n,e)=>n.scope_===e,Kx=[];function Nd(n,e,t,i){const s=xn(n),r=n.type_;if(i!==void 0&&Ja(s,i,r)===e){Fa(s,i,t,r);return}if(r===1&&!n.draftLocations_&&n.scope_.drafts_.length<=16&&(n.draftLocations_={values_:s,remaining_:4}),!n.draftLocations_&&r===0&&!n.scope_.immer_.useStrictShallowCopy_&&!Object.getOwnPropertySymbols(s).length&&(n.draftLocations_={values_:Object.values(s),remaining_:16}),n.draftLocations_&&!(n.draftLocations_ instanceof Map)){const o=n.draftLocations_;if(o.absent_===e)return;if(o.remaining_>0){if(o.remaining_--,r===1){let l=0;for(;(l=Array.prototype.indexOf.call(s,e,l))!==-1;)s[l++]=t;return}if(!o.values_.includes(e)){o.absent_=e;return}}else if(r===0&&!o.values_.some(Yn)){n.draftLocations_=new Map;return}n.draftLocations_=void 0}if(!n.draftLocations_){const o=n.draftLocations_=new Map;Zc(s,(l,c)=>{if(Yn(c)){const h=o.get(c)||[];h.push(l),o.set(c,h)}})}const a=n.draftLocations_.get(e)??Kx;for(const o of a)Fa(s,o,t,r)}function Zx(n,e){const t=n.drafts_,i=n.mapSetPlugin_;for(let r=t.length-1;r>=0;r--){const a=t[r];i?.fixSetContents(a);const o=a.parent_;o?.copy_&&a.key_!==void 0&&Nd(o,a.draft_,cr(a),a.key_)}for(;e.length>0;)e.pop()(n);const{patchPlugin_:s}=n;for(let r=t.length-1;r>=0;r--){const a=t[r];a.parent_&&a.key_!==void 0?Id(a,n):a.modified_&&s&&s.generatePatches_(a,[],n)}}function Id(n,e){if(n.modified_&&!n.finalized_&&(n.type_===3||n.type_===1&&n.allIndicesReassigned_||(n.assigned_?.size??0)>0)){const{patchPlugin_:i}=e;if(i){const s=i.getPath(n);s&&i.generatePatches_(n,s,e)}Dd(n)}}function Jx(n,e,t){const{scope_:i}=n;if(Yn(t)){const s=t[Zt];ur(s,i)&&s.callbacks_.push(function(){vs(n,e);const a=cr(s);Nd(n,t,a,e)})}else Fn(t)&&n.callbacks_.push(function(){const r=xn(n);if(n.type_===3)r.has(t)&&tc(t,i);else{if(i.drafts_.length<2||!n.copy_)return;const{assigned_:a,allIndicesReassigned_:o}=n;(Ja(r,e,n.type_)===t?a.get(e)===!0:o&&r.includes(t))&&tc(t,i,Ld(n,n.copy_,e))}})}function tc(n,e,t=!0){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return n;if(!Yn(n)&&Fn(n)){const i=e.immer_.shouldUseStrictIteration(),s=t&&!i&&Pd(e);Qx(n,e,s?void 0:e.handledSet_??(e.handledSet_=new Set),i,s)}return n}function Qx(n,e,t,i,s){const r=[n];for(;r.length;){const a=r.pop();if(Cs(a)||t?.has(a))continue;if(!i){if(Tr(a)){const c=a.length;let h=!1;for(let u=0;u<c;u++){const f=a[u];if(f===null||typeof f!="object")continue;h=!0;const d=f[Zt];if(d){if(ur(d,e)){const g=cr(d);a[u]=g,Lo(d,e),s&&!d.modified_&&r.push(g)}}else r.push(f)}t&&(h||c>8)&&t.add(a),s&&Object.freeze(a);continue}if(Ei(a)===Object.prototype){let c=!1,h=0;for(const u in a){h++;const f=a[u];if(f===null||typeof f!="object")continue;c=!0;const d=f[Zt];if(d){if(ur(d,e)){const g=cr(d);a[u]=g,Lo(d,e),s&&!d.modified_&&r.push(g)}}else r.push(f)}t&&(c||h>8)&&t.add(a),s&&Object.freeze(a);continue}if(!Fn(a))continue}const o=$i(a);t?.add(a);const l=o===3?new Set(a):a;o===3&&a.clear(),Zc(l,(c,h)=>{if(h===null||typeof h!="object"&&typeof h!="function")o===3&&a.add(h);else if(Yn(h)){const u=h[Zt];if(ur(u,e)){const f=cr(u);Fa(a,c,f,o),Lo(u,e),s&&!u.modified_&&r.push(f)}else o===3&&a.add(h)}else Fn(h)&&r.push(h),o===3&&a.add(h)},i),s&&Bi(a)}}function jx(n,e){const t=Tr(n),i={type_:t?1:0,scope_:e?e.scope_:Cd(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:e,base_:n,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0,childKey_:void 0,childDraft_:void 0,baseIsDraft_:!!n[Zt]};let s=i,r=xr;t&&(s=[i],r=ka);const{revoke:a,proxy:o}=Proxy.revocable(s,r);return i.draft_=o,i.revoke_=a,[o,i]}var Dh=Object.prototype.hasOwnProperty,xr={get(n,e){if(e===Zt)return n;const t=xn(n);if(!Dh.call(t,e)){if(n.type_===1&&typeof e=="string"){const s=n.scope_.arrayMethodsPlugin_;if(s?.isArrayOperationMethod(e))return s.createMethodInterceptor(n,e)}return t1(n,t,e)}const i=t[e];if(n.finalized_||i===null||typeof i!="object"&&typeof i!="function")return i;if(i===(n.baseIsDraft_?Do(n.base_,e):n.base_[e])||e1(n,e,i)){if(!Fn(i)||n.type_===1&&n.operationMethod&&typeof e=="string"&&Qc(e))return i;const s=n.type_===1?+e:e;if(!n.copy_){if(n.childDraft_===void 0)return n.childKey_=s,n.childDraft_=za(n.scope_,i,n,s);if(n.childKey_===s)return n.childDraft_}vs(n,e);const r=za(n.scope_,i,n,s);return n.copy_[s]=r}return i},has(n,e){return e in xn(n)},ownKeys(n){return Reflect.ownKeys(xn(n))},set(n,e,t){const i=xn(n),s=Dh.call(i,e)?void 0:Ud(i,e);if(s?.set)return s.set.call(n.draft_,t),!0;if(!n.modified_){const r=nc(n,e)??Do(xn(n),e),a=r?.[Zt];if(a&&a.base_===t)return vs(n,e),n.copy_[e]=t,n.assigned_.delete(e),!0;if(Gx(t,r)&&(t!==void 0||Th(n.base_,e,n.type_)))return!0;vs(n,e),Nh(n)}return n.copy_[e]===t&&(t!==void 0||Th(n.copy_,e,n.type_))||Number.isNaN(t)&&Number.isNaN(n.copy_[e])||(n.copy_[e]=t,n.assigned_.set(e,!0),Jx(n,e,t)),!0},deleteProperty(n,e){return vs(n,e),Do(n.base_,e)!==void 0||e in n.base_?(n.assigned_.set(e,!1),Nh(n)):n.assigned_.delete(e),n.copy_&&delete n.copy_[e],!0},getOwnPropertyDescriptor(n,e){const t=xn(n),i=Reflect.getOwnPropertyDescriptor(t,e);return i&&{[tr]:!0,[xa]:n.type_!==1||e!=="length",[lr]:i[lr],[Rs]:nc(n,e)??t[e]}},defineProperty(){gn(11)},getPrototypeOf(n){return Ei(n.base_)},setPrototypeOf(){gn(12)}},ka={get(n,e,t){return xr.get(n[0],e,t)},has(n,e){return e in xn(n[0])},ownKeys(n){return Reflect.ownKeys(xn(n[0]))},getOwnPropertyDescriptor(n,e){return xr.getOwnPropertyDescriptor(n[0],e)},defineProperty(){gn(11)},getPrototypeOf(n){return Ei(n[0].base_)},setPrototypeOf(){gn(12)}};ka.deleteProperty=function(n,e){return ka.set.call(this,n,e,void 0)};ka.set=function(n,e,t){const i=n[0];if(e!=="length"||!Ql(Oa))return xr.set.call(this,i,e,t,i);const s=xn(i).length,r=xr.set.call(this,i,e,t,i),a=Math.min(s,i.base_.length);for(let o=+t;o<a;o++)i.assigned_.set(""+o,!0);return r};function nc(n,e){if(n.copy_||n.childDraft_===void 0)return;const t=n.type_===1?+e:e;return n.childKey_===t?n.childDraft_:void 0}function Do(n,e){const t=n[Zt];return t?nc(t,e)??xn(t)[e]:n[e]}function e1(n,e,t){if(n.type_!==1||!n.allIndicesReassigned_||!Fn(t)||t[Zt])return!1;const i=n;return(i.baseRefs_??(i.baseRefs_=new Set(i.base_))).has(t)}function t1(n,e,t){const i=Ud(e,t);return i?Rs in i?i[Rs]:i.get?.call(n.draft_):void 0}function Ud(n,e){if(!(e in n))return;let t=Ei(n);for(;t;){const i=Object.getOwnPropertyDescriptor(t,e);if(i)return i;t=Ei(t)}}function Nh(n){let e=n;for(;e&&!e.modified_;){e.modified_=!0;const t=e.parent_;t&&!t.copy_&&t.type_<2&&vs(t,e.key_),e=t}}function vs(n,e){if(!n.copy_){n.assigned_=new Map,n.copy_=ya(n.base_,n.scope_.immer_.useStrictShallowCopy_,n.type_===0&&Ad(e));const t=n.childDraft_;if(t!==void 0){const i=n;n.copy_[i.childKey_]=t,i.childKey_=i.childDraft_=void 0}}}var n1=class{constructor(n){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(t,i,s)=>{if(ms(t)&&!ms(i)){const a=i;i=t;const o=this;return function(c=a,...h){return o.produce(c,u=>i.call(this,u,...h))}}ms(i)||gn(6),s!==void 0&&!ms(s)&&gn(7);let r;if(Fn(t)){const a=Ch(this),o=za(a,t,void 0);let l=!0;try{r=i(o),l=!1}finally{l?jl(a):ec(a)}return Rh(a,s),Ph(r,a)}else if(!t||!Jc(t)){if(r=i(t),r===void 0&&(r=t),r===Ed&&(r=void 0),this.autoFreeze_&&Bi(r,!0),s){const a=[],o=[];vr(Oa).generateReplacementPatches_(t,r,{patches_:a,inversePatches_:o}),s(a,o)}return r}else gn(1,t)},this.produceWithPatches=(t,i)=>{if(ms(t)){const o=i,l=this;return function(h=o,...u){return l.produceWithPatches(h,f=>t.call(this,f,...u))}}let s,r;return[this.produce(t,i,(o,l)=>{s=o,r=l}),s,r]},Po(n?.autoFreeze)&&this.setAutoFreeze(n.autoFreeze);const e=n?.useStrictShallowCopy;(Po(e)||e==="class_only")&&this.setUseStrictShallowCopy(e),Po(n?.useStrictIteration)&&this.setUseStrictIteration(n.useStrictIteration)}createDraft(n){Fn(n)||gn(8),Yn(n)&&(n=i1(n));const e=Ch(this),t=za(e,n,void 0);return t[Zt].isManual_=!0,ec(e),t}finishDraft(n,e){const t=n&&n[Zt];(!t||!t.isManual_)&&gn(9);const{scope_:i}=t;return Rh(i,e),Ph(void 0,i)}setAutoFreeze(n){this.autoFreeze_=n}setUseStrictShallowCopy(n){this.useStrictShallowCopy_=n}setUseStrictIteration(n){this.useStrictIteration_=n}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(n,e){let t;for(t=e.length-1;t>=0;t--){const s=e[t];if(s.path.length===0&&s.op==="replace"){n=s.value;break}}t>-1&&(e=e.slice(t+1));const i=vr(Oa).applyPatches_;return Yn(n)?i(n,e):this.produce(n,s=>i(s,e))}};function za(n,e,t,i){const[s,r]=Ar(e)?vr(Jl).proxyMap_(e,t):Rr(e)?vr(Jl).proxySet_(e,t):jx(e,t);return(t?.scope_??Cd()).drafts_.push(r),r.callbacks_=t?.callbacks_??[],r.key_=i,s}function i1(n){return Yn(n)||gn(10,n),ic(n)}function ic(n){if(!Fn(n)||Cs(n))return n;const e=n[Zt],t=e&&Yn(e.base_);let i,s=!0,r;if(e){if(!e.modified_)return t?ic(e.base_):e.base_;s=e.scope_.immer_.shouldUseStrictIteration();const{copy_:h}=e;e.type_===0?(r=s?Reflect.ownKeys(h):Object.keys(h),i=ya(h,e.scope_.immer_.useStrictShallowCopy_,Ad(r[0]))):i=ya(e.type_===3?n:h,e.scope_.immer_.useStrictShallowCopy_)}else i=ya(n,!0);const a=i,o=Rr(i);o&&(i=new Set);const l=e&&!o&&!t?e.base_:void 0,c=(h,u)=>{if(l!==void 0&&u===Ja(l,h,e.type_))return;const f=ic(u);(o||f!==u)&&Fa(i,h,f)};if(r)for(let h=0;h<r.length;h++)c(r[h],a[r[h]]);else Zc(a,c,s);return i}var s1=globalThis.Iterator;s1?.from;var r1=new n1,a1=r1.produce;function Fd(n,e){return e?(e(n()),((...t)=>{if(t.length===0)return n();e(t[0]),n(t[0])})):n}function jc(n,e,t){let i=!0;const s=pd();Sn(void 0);try{return As(()=>{const r=n(),a=i;if(i=!1,a&&!t?.immediate)return;const o=Sn(void 0);try{e(r)}finally{Sn(o)}})}finally{Sn(s)}}var sc=class{$;constructor(n,e){this.$=Fd(md(n),e?.validate)}subscribe=(n,e)=>jc(()=>this.$(),n,e);get value(){return this.$()}set value(n){this.$(n)}update(n){this.$(a1(this.$(),n))}};function un(n,e){return new sc(n,e)}var Od=class{$;constructor(n){const e=gd(typeof n=="function"?n:()=>n.$());this.$=()=>e()}subscribe=(n,e)=>jc(()=>this.$(),n,e);get value(){return this.$()}};function On(n){return new Od(n)}function Ot(n){const e=Sn(void 0);try{return n()}finally{Sn(e)}}function rc(n){Ux();try{return n()}finally{Fx()}}function kd(n,e){if(n==="log"&&!(e!==void 0&&e>0))throw new RangeError(`Param scale "log" needs a positive min; got ${e}.`)}const ac=(n,e)=>Number.isFinite(n)&&Number.isFinite(e)&&n<e;function zd(n){if(!ac(n.min,n.max))throw new RangeError(`Normalized position needs a finite min below max; got ${n.min} to ${n.max}.`);kd(n.scale,n.min)}function o1(n,e){if(zd(n),!Number.isFinite(e))return NaN;const{min:t,max:i}=n,s=n.scale==="log"?Math.log(Math.min(i,Math.max(t,e))/t)/Math.log(i/t):(e-t)/(i-t);return Math.min(1,Math.max(0,s))}const Ih=n=>{const[e="",t="0"]=String(n).split("e");return Math.max(0,(e.split(".")[1]?.length??0)-Number(t))};function l1(n,e){if(zd(n),!Number.isFinite(e))return NaN;const{min:t,max:i,step:s}=n,r=Math.min(1,Math.max(0,e)),a=r===0?t:r===1?i:n.scale==="log"?t*Math.exp(r*Math.log(i/t)):t+r*(i-t);if(s===void 0||!(s>0))return a;let o=Math.round((a-t)/s);return t+o*s>i&&(o-=1),Number((t+o*s).toFixed(Math.min(20,Math.max(Ih(s),Ih(t)))))}const c1={hz:"Hz",hertz:"Hz",s:"s",sec:"s",seconds:"s",ms:"ms",milliseconds:"ms",db:"dB",decibel:"dB",decibels:"dB","%":"%",percent:"%",normalized:"normalized",st:"st",semitones:"st"};function Ws(n){return n===0?"0":String(Math.abs(n)>=100?Math.round(n):Number(n.toPrecision(3)))}function u1(n,e){if(Number.isNaN(n))return"NaN";const t=e===void 0||e===""?void 0:c1[e.toLowerCase()]??e;return Number.isFinite(n)?t===void 0?Ws(n):t==="Hz"&&Math.abs(n)>=1e3?`${Ws(n/1e3)} kHz`:t==="s"&&Math.abs(n)<1?`${Ws(n*1e3)} ms`:t==="normalized"?`${Ws(n*100)} %`:`${Ws(n)} ${t}`:`${n<0?"-":""}∞${t===void 0||t==="normalized"?"":` ${t}`}`}const qs=n=>typeof n=="string"?JSON.stringify(n):String(n),No=n=>n===null?"null":typeof n,Bd=n=>n.map(e=>String(e)).join(", ");function h1(n,e){return n?t=>{if(!n.includes(t))throw new RangeError(`${JSON.stringify(t)} is not one of the choices: ${Bd(n)}.`);e?.(t)}:e}var nr=class{$;label;min;max;step;choices;unit;scale;defaultValue;display;_stopEffect;_validate;subscribe=(n,e)=>jc(()=>this.$(),n,e);constructor(n){const e=n.bind?.get?.(),t=n.choices===void 0?void 0:Object.freeze([...n.choices]);if(t){if(t.length===0)throw new RangeError("Param choices must not be empty.");if(!t.includes(n.default))throw new RangeError(`Param default ${JSON.stringify(n.default)} is not one of its choices: ${Bd(t)}.`)}kd(n.scale,n.min);const i=h1(t,n.validate);if(this._validate=i,this.$=Fd(md(e===void 0?n.default:e),i),this.defaultValue=n.default,this.unit=n.unit,this.scale=n.scale??"linear",this.choices=t,this.label=n.label,this.min=n.min,this.max=n.max,this.step=n.step,this.display=n.display,n.bind?.set){const s=n.bind.set,r=pd();Sn(void 0);try{this._stopEffect=As(()=>{s(this.value)})}finally{Sn(r)}}}get value(){return this.$()}set value(n){this.$(n)}get kind(){return this.choices?"choice":typeof this.defaultValue=="boolean"?"toggle":typeof this.defaultValue=="number"?"number":"other"}get position(){const n=this.$(),{min:e,max:t}=this;return typeof n!="number"||e===void 0||t===void 0||!ac(e,t)?NaN:o1({min:e,max:t,scale:this.scale},n)}set position(n){const{min:e,max:t}=this;if(typeof this.defaultValue!="number"||e===void 0||t===void 0||!ac(e,t))throw new RangeError(`Param position needs a numeric param with a finite min below max; this one has min ${this.min}, max ${this.max}.`);if(typeof n!="number"||!Number.isFinite(n))throw new RangeError(`Param position must be a finite number between 0 and 1; got ${qs(n)}.`);this.$(l1({min:e,max:t,scale:this.scale,step:this.step},n))}format(n=this.$()){return this.display?this.display(n):typeof n=="number"?u1(n,this.unit):typeof n=="boolean"?n?"on":"off":String(n)}reset(){this.$(this.defaultValue)}check(n){const e=t=>({ok:!1,message:t});if(this.choices){if(!this.choices.includes(n))return e(`${qs(n)} is not one of the choices: ${this.choices.map(qs).join(", ")}.`)}else{const t=No(this.$());if(No(n)!==t)return e(`expected a ${t}, got ${No(n)}.`);if(typeof n=="number"){const{min:i,max:s}=this,r=i!==void 0&&s!==void 0?`${i} to ${s} (inclusive)`:i!==void 0?`at least ${i}`:s!==void 0?`at most ${s}`:"any finite number";if(!Number.isFinite(n))return e(`${qs(n)} is not a finite number; allowed: ${r}.`);if(i!==void 0&&n<i||s!==void 0&&n>s)return e(`${qs(n)} is outside ${r}; nothing is clamped.`)}}try{this._validate?.(n)}catch(t){return e(t instanceof Error?t.message:String(t))}return{ok:!0,value:n}}dispose(){this._stopEffect?.(),this._stopEffect=void 0}[Symbol.dispose](){this.dispose()}};const f1=100,Uh=new WeakMap;var Fh=class Gd{_params=new Map;_rafId=null;static for(e){let t=Uh.get(e);return t||(t=new Gd,Uh.set(e,t)),t}constructor(){}register(e,t=f1){this._params.set(e,{intervalMs:t,lastSyncTime:0}),this._params.size===1&&this._start()}unregister(e){this._params.delete(e),this._params.size===0&&this._stop()}get size(){return this._params.size}get running(){return this._rafId!==null}_start(){this._rafId===null&&this._loop()}_stop(){this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null)}_loop=()=>{try{const e=performance.now();for(const[t,i]of this._params)if(e-i.lastSyncTime>=i.intervalMs){i.lastSyncTime=e;try{t.syncFromAudio()}catch(s){queueMicrotask(()=>{throw s})}}}finally{this._rafId=this._params.size>0?requestAnimationFrame(this._loop):null}}};const Oh=.01;var gs=class extends nr{_audioParam;_audioContext;_signal;_ready=!1;_settleAt=0;_to;_from;smoothing=0;get audioParam(){return this._audioParam}constructor(n){super(n);const e=n.map?.to??(s=>s);this._to=e,this._from=n.map?.from??(s=>s);const t=this.$;this._signal=t;const i=((...s)=>{if(s.length===0)return t();t(s[0]),this.smoothing>0&&this._ready&&this._audioContext.currentTime>0?(this._audioParam.setTargetAtTime(e(s[0]),this._audioContext.currentTime+Oh,this.smoothing/5),this._settleAt=this._audioContext.currentTime+Oh+this.smoothing):(this._audioParam.value=e(s[0]),this._settleAt=0)});this.$=i,this._audioContext=n.audioContext,this._audioParam=n.audioParam,Fh.for(this._audioContext).register(this,n.syncInterval),this.value=n.default,this.smoothing=n.smoothing??0,this._ready=!0}rebind(n,e){this._audioParam=n,(e?.reassert??!0)&&(this._audioParam.value=this._to(this.value))}read(){return this._from(this._audioParam.value)}syncFromAudio(){if(this._audioContext.currentTime<this._settleAt)return;const n=this._audioParam.value;Math.fround(this._to(this._signal()))!==n&&this._signal(this._from(n))}setValueAtTime(n,e){return this._settleAt=0,this._audioParam.setValueAtTime(this._to(n),e),this}linearRampToValueAtTime(n,e){return this._settleAt=0,this._audioParam.linearRampToValueAtTime(this._to(n),e),this}exponentialRampToValueAtTime(n,e){return this._settleAt=0,this._audioParam.exponentialRampToValueAtTime(this._to(n),e),this}setTargetAtTime(n,e,t){return this._settleAt=0,this._audioParam.setTargetAtTime(this._to(n),e,t),this}cancelScheduledValues(n){return this._settleAt=0,this._audioParam.cancelScheduledValues(n),this}cancelAndHoldAtTime(n){return this._settleAt=0,this._audioParam.cancelAndHoldAtTime(n),this}dispose(){super.dispose(),Fh.for(this._audioContext).unregister(this)}};const Io={audioIn:(n={})=>({...n,direction:"in",signal:"audio"}),audioOut:(n={})=>({...n,direction:"out",signal:"audio"}),controlIn:(n={})=>({...n,direction:"in",signal:"control"}),controlOut:(n={})=>({...n,direction:"out",signal:"control"})};var bn=class{name;label;description;direction;signal;moves;depth;port;voices;copy;kind;spread;node;owner;connected;constructor(n){this.name=n.name,this.label=n.label,this.description=n.description,this.direction=n.direction,this.signal=n.signal,this.moves=n.moves,this.depth=n.depth,this.port=n.port,this.voices=n.voices===!0,this.copy=n.copy!==!1,this.kind=n.kind,this.spread=n.spread,this.node=n.node,this.owner=n.owner;const e={links:0,cell:un(!1),onLink:n.onLink};this.connected=On(e.cell),Hd.set(this,e),Vd.set(this.node,this)}};const Hd=new WeakMap;function kh(n,e){const t=Hd.get(n);t.links=Math.max(0,t.links+e);const i=t.links>0;i!==Ot(()=>t.cell.value)&&(t.cell.value=i,t.onLink?.(i))}const Vd=new WeakMap;function zh(n){return n instanceof AudioParam?void 0:Vd.get(n)}const Wd=Symbol.for("audiorective.module");var eu=class extends Error{constructor(){super("defineGraph: node not present in the last solve"),this.name="NodeNotInSolveError"}};const ir=new WeakMap,_s=new WeakMap,tu=(n,e)=>e??n.constructor.name;function qd(n,e){if(typeof AudioWorkletNode<"u"&&n instanceof AudioWorkletNode)throw new Error(`defineGraph: ${tu(n,e)} is a bare AudioWorkletNode — it has unknowable latency; wrap it in an AudioProcessor that declares latency`)}const Ps=n=>n instanceof zn&&n[Wd]===!0,Bh=n=>typeof DelayNode<"u"&&n instanceof DelayNode,oc=n=>n.id??n.title;function Ls(n){return n instanceof bn?`${oc(n.owner)}.${n.name}`:Ps(n)?oc(n):n.constructor.name}const Ba=(n,e,t)=>t||`${Ls(n)} -> ${Ls(e)}`,d1=(n,e)=>{if(n instanceof bn)return{node:n.node,owner:n.owner};if(n instanceof zn){const t=n.output;if(!t)throw new Error(`defineGraph: ${tu(n,e)} used as source has no output`);return{node:t,owner:n}}return qd(n,e),{node:n}},p1=(n,e)=>{if(n instanceof bn)return{node:n.node,owner:n.owner};if(n instanceof zn){const t=n.input;if(!t)throw new Error(`defineGraph: ${tu(n,e)} used as sink has no input`);return{node:t,owner:n}}return n instanceof gs?{node:n.audioParam}:n instanceof AudioParam?{node:n}:(qd(n,e),{node:n})};function Uo(n,e,t){const i=Ba(n,e,t);if(n instanceof bn&&n.direction!=="out")return`defineGraph: ${i}: ${Ls(n)} is an input jack, and an edge starts at an output jack`;if(e instanceof bn&&e.direction!=="in")return`defineGraph: ${i}: ${Ls(e)} is an output jack, and an edge ends at an input jack`}function Ga(n,e){return n instanceof bn?n:Ps(n)?Object.values(n.jacks).find(t=>t.direction===e):void 0}function Fo(n,e,t){const i=Ga(n,"out");if(!i||i.direction!=="out"||!i.voices)return;const s=Ga(e,"in");if(!s?.voices)return`defineGraph: ${Ba(n,e,t)}: ${Ls(i)} carries one signal per voice and ${Ls(s??e)} takes a single signal; fold the voices down first (a VoiceMix module sums them), or give the receiving jack voices: true`}function m1(n,e){const t=Ga(e,"in");if(!t?.spread)return;const i=Ga(n,"out");return i?.voices&&i.owner.voices>1?void 0:t.spread}function g1(n){return Ps(n)?Object.values(n.jacks).filter(e=>e.direction==="in").map(e=>e.node):n.input?[n.input]:[]}function Oo(n){const e=[];for(const t of n){if(Ps(t)){for(const r of t.paths){const a=t.jack(r.from),o=t.jack(r.to);a&&o&&e.push({fromNode:a.node,to:o.node,output:0,input:0,virtual:!0,delays:r.delays})}continue}const i=t.input,s=t.output;i&&s&&i!==s&&e.push({fromNode:i,to:s,output:0,input:0,virtual:!0,delays:!0})}return e}function Xs(n,e){return`${e(n.fromNode)}>${e(n.to)}@${n.output},${n.input}`}function v1(n,e,t){const i=new Map([[e,null]]),s=[e];for(;s.length>0;){const r=s.pop();if(r===t){const a=[];for(let o=r;o;o=i.get(o))a.unshift(o);return a}for(const a of n.get(r)??[])i.has(a)||(i.set(a,r),s.push(a))}}function ko(n,e,t){const i=n.get(e);i?i.push(t):n.set(e,[t])}const zo=n=>!(n.to instanceof AudioParam)&&!n.breaks;function _1(n){n.to instanceof AudioParam?n.fromNode.connect(n.to,n.output):n.fromNode.connect(n.via??n.to,n.output,n.via?0:n.input)}function x1(n){try{n.to instanceof AudioParam?n.fromNode.disconnect(n.to,n.output):n.fromNode.disconnect(n.via??n.to,n.output,n.via?0:n.input)}catch{}}function $s(n,e,t){const i=n.get(e);i?i.push(t):n.set(e,[t])}const Bo=.003,y1=8;function M1(n,e,t,i){const s=new Set;for(const p of n)p.to instanceof AudioParam||(s.add(p.fromNode),s.add(p.to));for(const p of e)s.add(p.fromNode),s.add(p.to);const r=new Map,a=p=>{let y=r.get(p)??p;for(;r.get(y)&&r.get(y)!==y;)y=r.get(y);return r.set(p,y),y},o=(p,y)=>{const T=a(p),b=a(y);T!==b&&r.set(T,b)};for(const p of e)o(p.fromNode,p.to);const l=new Map,c=new Set;for(const p of n){if(p.to instanceof AudioParam)continue;const y=a(p.fromNode);c.add(y),c.add(a(p.to)),$s(l,y,p)}const h=0,u=1,f=2,d=new Map,g=new Set;for(const p of c){if(d.has(p))continue;const y=[{node:p,edges:l.get(p)??[],idx:0}];for(d.set(p,u);y.length>0;){const T=y[y.length-1];if(T.idx<T.edges.length){const b=T.edges[T.idx++],C=a(b.to),P=d.get(C)??h;P===h?(d.set(C,u),y.push({node:C,edges:l.get(C)??[],idx:0})):P===u&&g.add(b)}else d.set(T.node,f),y.pop()}}const _=new Map,v=new Map;for(const p of n)p.to instanceof AudioParam||g.has(p)||($s(_,p.fromNode,p),$s(v,p.to,p));for(const p of e)$s(_,p.fromNode,p),$s(v,p.to,p);const m=new Map;for(const p of s)m.set(p,(v.get(p)??[]).length);const x=[];for(const p of s)m.get(p)===0&&x.push(p);const M=[];for(;x.length>0;){const p=x.shift();M.push(p);for(const y of _.get(p)??[]){const T=y.to,b=(m.get(T)??0)-1;m.set(T,b),b===0&&x.push(T)}}const w=new Map;for(const p of M){if(p===i){w.set(p,0);continue}const y=v.get(p)??[];let T=0;for(const b of y){if(b.noComp)continue;const C=(w.get(b.fromNode)??0)+t(b.fromNode);C>T&&(T=C)}w.set(p,T)}const A=new Map;for(const p of M){const y=v.get(p)??[];if(y.length===0)continue;const T=w.get(p)??0;for(const b of y){if(b.noComp)continue;const C=(w.get(b.fromNode)??0)+t(b.fromNode);A.set(b,T-C)}}const S=new Map;for(const[p,y]of _)S.set(p,y.map(T=>T.to));return{arrival:w,diffs:A,backEdges:g,forwardAdj:S}}function Go(n){return n instanceof bn?n.node:n instanceof zn?n.output:n}function nu(n,e){const t=e.context,i=e.fade??0;if(!Number.isFinite(i)||i<0)throw new Error(`defineGraph: fade must be a finite number of seconds, 0 or more; got ${i}`);let s=new Map;const r=new WeakMap;let a=1;const o=B=>r.get(B)??(r.set(B,a),a++),l=128/t.sampleRate,c=new Map,h=new Set,u=new Set;let f=!1,d=new Map,g=new Map,_=new Map,v=[],m=new Set,x=new Map,M=new Map,w=new Set,A=0;const S=un([]);let p=[],y=new Set,T=new Set;function b(B){B.retire!==void 0&&(clearTimeout(B.retire),u.delete(B.retire),B.retire=void 0)}function C(B,X){b(X);try{B.wire.fromNode.disconnect(X.delay??X.gate,B.wire.output)}catch{}X.delay?.disconnect(),X.gate.disconnect(),B.branches.delete(X),B.branches.size===0&&h.delete(B)}function P(B,X,oe){const Q=new GainNode(t,{gain:oe});Q.gain.setValueAtTime(oe,t.currentTime);const j=X>0?new DelayNode(t,{delayTime:X,maxDelayTime:X}):void 0,de={gate:Q,delay:j,seconds:X};return B.wire.fromNode.connect(j??Q,B.wire.output),j&&j.connect(Q),B.wire.to instanceof AudioParam?Q.connect(B.wire.to):Q.connect(B.wire.via??B.wire.to,0,B.wire.via?0:B.wire.input),B.branches.add(de),de}function L(B,X){const oe=t.currentTime;B.gate.gain.setValueAtTime(0,oe),B.gate.gain.linearRampToValueAtTime(1,oe+X)}function N(B,X,oe,Q=!1){b(X);const j=()=>{X.retire!==void 0&&u.delete(X.retire),X.retire=void 0,!(f||!B.branches.has(X))&&(t.state!=="closed"&&t.currentTime<oe?de():(Q||B.target!==X)&&C(B,X))},de=()=>{X.retire=setTimeout(j,Math.min(50,Math.max(1,(oe-t.currentTime)*1e3+5))),u.add(X.retire)};de()}function I(B,X){const oe=zh(B.fromNode);oe&&kh(oe,X);const Q=zh(B.to);Q&&kh(Q,X)}function z(B,X){I(X,1);const oe=X.fade??0;if(oe<=0&&(X.to instanceof AudioParam||X.noComp))return _1(X);const Q={wire:X,branches:new Set,target:void 0,fresh:!0,fade:oe};Q.target=P(Q,0,oe>0?0:1),oe>0&&L(Q.target,oe),c.set(B,Q)}function O(B,X){I(X,-1);const oe=c.get(B);if(!oe)return x1(X);if(c.delete(B),oe.fade>0&&!f&&t.state!=="closed"){const Q=t.currentTime,j=Q+oe.fade;oe.until=j+2*l,h.add(oe);for(const de of oe.branches)de.gate.gain.cancelAndHoldAtTime(Q),de.gate.gain.setTargetAtTime(0,Q,oe.fade/y1),de.gate.gain.setValueAtTime(0,j),N(oe,de,oe.until,!0);return}for(const Q of[...oe.branches])C(oe,Q)}function q(B,X){for(const[oe,Q]of B){const j=c.get(oe);if(!j)continue;const de=Math.max(0,X.get(Q)??0)/t.sampleRate;if(j.target.seconds!==de)if(j.fresh||t.currentTime===0){for(const pe of[...j.branches])C(j,pe);j.target=P(j,de,j.fade>0?0:1),j.fade>0&&L(j.target,j.fade)}else{const pe=t.currentTime+de+256/t.sampleRate,Ne=pe+10*Bo,Re=P(j,de,0);j.target=Re;for(const Xe of j.branches)Xe!==Re&&(Xe.gate.gain.cancelAndHoldAtTime(pe),Xe.gate.gain.setTargetAtTime(0,pe,Bo),Xe.gate.gain.setValueAtTime(0,Ne),N(j,Xe,Ne));Re.gate.gain.setValueAtTime(0,pe),Re.gate.gain.setTargetAtTime(1,pe,Bo),Re.gate.gain.setValueAtTime(1,Ne)}j.fresh=!1}}const W=B=>{const[X,oe,Q]=B,j=d1(X,Q?.label),de=p1(oe,Q?.label),pe=Q?.fade??i;if(!Number.isFinite(pe)||pe<0)throw new Error(`defineGraph: fade must be a finite number of seconds, 0 or more; got ${pe}`);const Ne=Re=>Re!==void 0&&!Ps(Re);return{fromNode:j.node,to:de.node,output:Q?.output??0,input:Q?.input??0,label:Q?.label,fromOwner:j.owner,toOwner:de.owner,via:m1(X,oe),fade:pe,noComp:e.compensate===!1||Q?.compensate===!1,breaks:Bh(j.node)||!(de.node instanceof AudioParam)&&Bh(de.node)||Ne(j.owner)||Ne(de.owner)}},V=(B,X)=>zo(B)?v1(X,B.to,B.fromNode):void 0,te=(B,X,oe)=>{const Q=[],j=[];for(const de of X){const pe=oe.get(de),Ne=pe?oc(pe.owner):de.constructor.name;pe&&Q[Q.length-1]!==pe.owner&&Q.push(pe.owner),j[j.length-1]!==Ne&&j.push(Ne)}return{ok:!1,reason:"delay-free-loop",message:`defineGraph: ${Ba(B[0],B[1],B[2]?.label)} would close a delay-free loop (${j.join(" -> ")} -> ${j[0]}). A feedback loop needs a DelayNode, a module path declared with delays: true, or an AudioProcessor in it.`,loop:Q}},le=B=>{const X=new Map;for(const oe of B)if(Ps(oe))for(const Q of Object.values(oe.jacks))X.set(Q.node,Q);return X},Ce=(B,X)=>{const oe=new Map;for(const Q of X)Q.delays||ko(oe,Q.fromNode,Q.to);for(const Q of B)zo(Q)&&ko(oe,Q.fromNode,Q.to);return oe},$={dispose(){if(!f){f=!0,Me();for(const[B,X]of s)O(B,X);for(const B of[...h])for(const X of[...B.branches])C(B,X);h.clear();for(const B of u)clearTimeout(B);u.clear(),s=new Map,d=new Map,g=new Map,_=new Map,v=[],m=new Set,x=new Map,M=new Map,w=new Set;for(const B of T)ir.get(B)?.delete($);T=new Set}},refused:On(S),check(B,X){const oe=Uo(B[0],B[1],B[2]?.label);if(oe)return{ok:!1,reason:"direction",message:oe};const Q=Fo(B[0],B[1],B[2]?.label);if(Q)return{ok:!1,reason:"voices",message:Q};const j=W(B),de=new Set((X?.without??[]).filter(Re=>!Uo(Re[0],Re[1],Re[2]?.label)&&!Fo(Re[0],Re[1],Re[2]?.label)).map(Re=>Xs(W(Re),o)));if(s.has(Xs(j,o))&&!de.has(Xs(j,o)))return{ok:!1,reason:"duplicate",message:`defineGraph: ${Ba(B[0],B[1],B[2]?.label)} is already in the graph`};const pe=new Set(w);j.fromOwner&&pe.add(j.fromOwner),j.toOwner&&pe.add(j.toOwner);const Ne=V(j,Ce([...s].filter(([Re])=>!de.has(Re)).map(([,Re])=>Re),Oo(pe)));return Ne?te(B,Ne,le(pe)):{ok:!0}},arrivalOf(B){const X=Go(B);if(!X||!d.has(X))throw new eu;return(d.get(X)??0)+(g.get(X)?.latency.value??0)},snapshot(){const B=new Map,X=[],oe=j=>g.get(j)?.latency.value??0,Q=j=>{const de=o(j);if(B.has(de))return de;const pe=g.get(j)??_.get(j);return B.set(de,{id:de,kind:pe?"processor":"native",label:(pe??j).constructor.name,latency:oe(j),arrival:d.get(j)??0}),de};for(const j of s.values()){const de=Q(j.fromNode);if(j.to instanceof AudioParam){const Xe=o(j.to);B.has(Xe)||B.set(Xe,{id:Xe,kind:"native",label:"AudioParam",latency:0,arrival:0}),X.push({from:de,to:Xe,label:j.label,kind:"param",compensationSamples:0});continue}const pe=Q(j.to),Ne=m.has(j)?"back":"audio",Re=Ne==="audio"&&e.compensate!==!1&&!j.noComp?x.get(j)??0:0;X.push({from:de,to:pe,label:j.label,kind:Ne,compensationSamples:Re})}for(const j of v){const de=Q(j.fromNode),pe=Q(j.to);X.push({from:de,to:pe,kind:"virtual",compensationSamples:0})}return{solveId:A,nodes:[...B.values()],edges:X}},idOf(B){if(B instanceof bn)return o(B.node);if(B instanceof zn){const X=B.output;if(!X)throw new Error(`defineGraph: ${B.constructor.name} has no output`);return o(X)}return o(B)},reaches(B,X){const oe=Go(B),Q=Go(X);if(!oe||!Q)return!1;if(oe===Q)return!0;const j=new Set([oe]),de=[oe];for(;de.length>0;){const pe=de.pop();for(const Ne of M.get(pe)??[]){if(Ne===Q)return!0;j.has(Ne)||(j.add(Ne),de.push(Ne))}}return!1}};_s.set($,{wireCount:()=>s.size,busyUntil:B=>{let X=0;const oe=t.currentTime;for(const Q of s.values())(Q.fromOwner===B||Q.toOwner===B)&&(Q.fade??0)>0&&(X=Math.max(X,oe+Q.fade+2*l));for(const Q of h)(Q.wire.fromOwner===B||Q.wire.toOwner===B)&&Q.until!==void 0&&(X=Math.max(X,Q.until));return X}});const se=B=>{const X=new Set;for(const{edge:oe,message:Q}of B){const j=`${o(oe[0])}>${o(oe[1])}@${oe[2]?.output??0},${oe[2]?.input??0}`;if(!y.has(j)&&!X.has(j))try{Ot(()=>console.warn(`${Q.replace(/\.$/,"")}. The edge is left out of the graph, and listed in \`refused\` on the graph's handle.`))}catch{}X.add(j)}y=X},ae=B=>{const X=[],oe=[],Q=new Set,j=new Set;for(const we of B){if(!we)continue;const Ie=Uo(we[0],we[1],we[2]?.label);if(Ie){X.push({edge:we,reason:"direction",message:Ie});continue}const it=Fo(we[0],we[1],we[2]?.label);if(it){X.push({edge:we,reason:"voices",message:it});continue}const fe=W(we),pt=Xs(fe,o);Q.has(pt)||(Q.add(pt),oe.push({edge:we,wire:fe}),fe.fromOwner&&j.add(fe.fromOwner),fe.toOwner&&j.add(fe.toOwner))}const de=Ce([],Oo(j)),pe=le(j),Ne=[];for(const we of oe){const Ie=V(we.wire,de);if(Ie){const{reason:it,message:fe,loop:pt}=te(we.edge,Ie,pe);X.push({edge:we.edge,reason:it,message:fe,loop:pt});continue}zo(we.wire)&&ko(de,we.wire.fromNode,we.wire.to),Ne.push(we)}const Re=new Map,Xe=new Map,Ze=new Set,ct=new Set,ut=e.owner??e.context.destination;for(const{wire:we}of Ne){const Ie=we.to instanceof AudioParam;we.fromOwner&&(Xe.set(we.fromNode,we.fromOwner),Ze.add(we.fromOwner),Ie||ct.add(we.fromOwner)),we.toOwner&&(Ze.add(we.toOwner),ct.add(we.toOwner)),Re.set(Xs(we,o),we)}for(const we of ct){let Ie=ir.get(we);Ie||(Ie=new Map,ir.set(we,Ie)),Ie.set($,{owner:e.owner,sink:ut})}for(const we of T)ct.has(we)||ir.get(we)?.delete($);T=ct;for(const[we,Ie]of s)Re.has(we)||O(we,Ie);for(const[we,Ie]of Re)s.has(we)||z(we,Ie);s=Re,g=Xe,w=Ze;const yt=Oo(Ze),ht=new Map;for(const we of Ze)for(const Ie of g1(we))ht.set(Ie,we);const St=we=>Xe.get(we)?.latency.value??0,G=M1([...s.values()],yt,St,e.owner?.input);if(d=G.arrival,_=ht,v=yt,m=G.backEdges,x=G.diffs,M=G.forwardAdj,A++,e.compensate!==!1&&q(s,G.diffs),e.owner&&!e.owner.declaredLatency){const we=e.owner.output;if(we){const Ie=(d.get(we)??0)+St(we);e.owner.latency.value!==Ie&&(e.owner.latency.value=Ie)}}se(X),X.length===p.length&&X.every((we,Ie)=>we.edge===p[Ie].edge&&we.reason===p[Ie].reason)||(p=X,S.value=X),e.onSolve?.($)},Me=Ot(()=>As(()=>ae(n())));return $}const Ha=new WeakMap;function Xd(n){let e=Ha.get(n);if(e)return e;const t=un([]),i=new Set;return e={edges:t,handle:Ot(()=>nu(()=>t.value,{context:n,onSolve:s=>{for(const r of[...i])r(s)}})),listeners:i},Ha.set(n,e),e}function S1(n,e,t,i,s){const r=Xd(n),a=Ot(()=>r.edges.value);for(const o of a)if(o[0]===e&&o[1]===t&&(o[2]?.output??0)===i&&(o[2]?.input??0)===s)return;r.edges.value=[...a,[e,t,{output:i,input:s}]]}function lc(n,e){const t=Ha.get(n);if(!t)return;const i=Ot(()=>t.edges.value),s=i.filter(r=>!e(r[0],r[1],{output:r[2]?.output??0,input:r[2]?.input??0}));s.length!==i.length&&(t.edges.value=s)}function w1(n,e){const t=Xd(n);return t.listeners.add(e),e(t.handle),()=>{t.listeners.delete(e)}}function b1(n){const e=Ha.get(n);return e?_s.get(e.handle)?.wireCount()??0:0}const cs=new WeakMap,cc={add(n,e){let t=cs.get(n);t||cs.set(n,t=new Set),t.add(e)},remove(n,e){const t=cs.get(n);t&&(t.delete(e),t.size===0&&cs.delete(n))},releaseAll(n){const e=cs.get(n);if(e){cs.delete(n);for(const t of[...e])t.unregister(n)}}},Ho=new WeakMap;var zn=class uc{context;params;cells;latency;declaredLatency;_silencer;_ownsLatency;_constantSources=new Set;_effects=[];_graphs=[];_worklets=new Set;_watched=new Map;_settleSeq=0;_settleWaiters=new Map;_workletError=new sc(null);workletError=On(this._workletError);_nativeWires=[];_disposed=!1;constructor(e,t){this.context=e,this._silencer=new GainNode(e),this._silencer.gain.value=0,this._silencer.connect(e.destination);const i=t({param:(r=>{const{bind:a}=r;if(a&&"param"in a&&a.param instanceof AudioParam){const{bind:o,...l}=r;return new gs({...l,audioContext:e,audioParam:a.param,map:{to:a.map,from:a.unmap}})}if(a instanceof AudioParam){const{bind:o,...l}=r;return new gs({...l,audioContext:e,audioParam:a})}return new nr(r)}),schedulableParam:r=>{const{bind:a,...o}=r;if(a)return new gs({...o,audioContext:e,audioParam:a});const l=e.createConstantSource();return l.connect(this._silencer),l.start(),this._constantSources.add(l),new gs({...o,audioContext:e,audioParam:l.offset})},cell:(r,a)=>new sc(r,a),worklet:(r,a,o)=>{const l=new AudioWorkletNode(e,r,a);return this._worklets.add(l),this.watchWorklet(l,{label:r,...o}),l}});this.params=Object.freeze(i.params??{}),this.cells=Object.freeze(i.cells??{});const s="latency"in i?i.latency:void 0;this.declaredLatency=s!==void 0,this._ownsLatency=!(s instanceof nr),this.latency=s instanceof nr?s:new nr({default:s??0})}get input(){}computed(e){return gd(e)}effect(e){const t=Ot(()=>As(e));return this._effects.push(t),t}watchWorklet(e,t={}){this.unwatch(e);const i=t.label??"worklet",s=l=>{const c=l.message?`: ${l.message}`:"",h=new Error(`${this.constructor.name}: AudioWorkletNode "${i}" threw in process() and is silent from now on${c}`);this._workletError.value=h,console.error(h)},r=e.onprocessorerror,a=function(l){s(l),r?.call(this,l)};e.onprocessorerror=a;const o={label:i,settles:t.settles===!0,handler:a,previous:r};if(o.settles){o.onMessage=c=>{const h=c.data?.settled;typeof h=="number"&&this._settleWaiters.get(h)?.()},e.port.addEventListener("message",o.onMessage),e.port.start();let l=Ho.get(this.context);l||Ho.set(this.context,l=new Set),l.add(this)}return this._watched.set(e,o),e}unwatch(e){const t=this._watched.get(e);t&&(e.onprocessorerror===t.handler&&(e.onprocessorerror=t.previous),t.onMessage&&e.port.removeEventListener("message",t.onMessage),this._watched.delete(e),[...this._watched.values()].some(i=>i.settles)||Ho.get(this.context)?.delete(this))}async settled(e=2e3){const t=[...this._watched].filter(([,i])=>i.settles);await Promise.all(t.map(([i,s])=>new Promise((r,a)=>{const o=++this._settleSeq,l=()=>{clearTimeout(c),this._settleWaiters.delete(o),r()},c=setTimeout(()=>{this._settleWaiters.delete(o),a(new Error(`${this.constructor.name}.settled: worklet "${s.label}" did not answer { settle: ${o} } with { settled: ${o} } within ${e} ms`))},e);this._settleWaiters.set(o,l),i.port.postMessage({settle:o})})))}defineGraph(e,t){const i=nu(e,{context:this.context,compensate:t?.compensate,owner:this});return this._graphs.push(i),i}connect(e,t=0,i=0){const s=this.constructor.name;if(this._disposed)throw new Error(`${s} is disposed.`);const r=this.output;if(!r)throw new Error(`AudioProcessor.connect: ${s} has no output`);if(e instanceof uc&&!e.input)throw new Error(`AudioProcessor.connect: ${e.constructor.name} has no input`);return typeof AudioWorkletNode<"u"&&e instanceof AudioWorkletNode?(this._nativeWires.some(a=>a.to===e&&a.output===t&&a.input===i)||(r.connect(e,t,i),this._nativeWires.push({to:e,output:t,input:i})),e):(S1(this.context,this,e,t,i),e)}disconnect(e,t,i){const s=c=>c instanceof bn?c.node:c instanceof uc?c.input:c instanceof gs?c.audioParam:c,r=e===void 0?void 0:s(e),a=(c,h)=>t!==void 0&&h.output!==t||i!==void 0&&h.input!==i?!1:e===void 0||c===e?!0:r!==void 0&&s(c)===r;lc(this.context,(c,h,u)=>c===this&&a(h,u));const o=this.output,l=[];for(const c of this._nativeWires)if(a(c.to,c))try{o?.disconnect(c.to,c.output,c.input)}catch{}else l.push(c);this._nativeWires=l}dispose(){if(!this._disposed){this._disposed=!0,cc.releaseAll(this),this.disconnect(),lc(this.context,(e,t)=>t===this);for(const e of this._graphs)e.dispose();this._graphs=[];for(const e of this._effects)e();this._effects=[];for(const e of Object.values(this.params))e.dispose();this._ownsLatency&&this.latency.dispose();for(const e of this._constantSources){try{e.stop()}catch{}e.disconnect()}this._constantSources=new Set;for(const e of[...this._watched.keys()])this.unwatch(e);for(const e of[...this._settleWaiters.values()])e();for(const e of this._worklets)e.port.onmessage=null,e.port.postMessage({dispose:!0}),e.port.close(),e.disconnect();this._worklets=new Set,this._silencer.disconnect()}}[Symbol.dispose](){this.dispose()}},E1=class extends Error{constructor(n){super(`registerWorklet: this AudioContext has no audioWorklet, so "${n}" cannot be loaded. Run in a browser with AudioWorklet support.`),this.name="WorkletUnavailableError"}};const Gh=new WeakMap;function hc(n,e,t){if(!n.audioWorklet)return Promise.reject(new E1(e));let i=Gh.get(n);i||(i=new Map,Gh.set(n,i));let s=i.get(e);if(!s){const r=URL.createObjectURL(new Blob([t],{type:"application/javascript"}));s=n.audioWorklet.addModule(r).finally(()=>URL.revokeObjectURL(r)).catch(a=>{throw i.delete(e),a}),i.set(e,s)}return s}const iu="ar-meter-bank",sr=32,T1=30,A1=.3,R1=`class ArMeterBank extends AudioWorkletProcessor {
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
registerProcessor(${JSON.stringify(iu)}, ArMeterBank);
`,C1=Object.freeze({peak:0,rms:0,hold:0}),fc=new WeakSet,dc=new WeakMap;async function P1(n){fc.has(n)||(await hc(n,iu,R1),fc.add(n))}function L1(n,e){let t=dc.get(n);t||dc.set(n,t=new Map);let i=t.get(e);i||t.set(e,i=[]);let s=i.find(r=>r.free.length>0);if(!s){const r=new AudioWorkletNode(n,iu,{numberOfInputs:sr,numberOfOutputs:0,...e===0?{channelCountMode:"max"}:{channelCount:e,channelCountMode:"explicit"},channelInterpretation:"discrete",processorOptions:{slots:sr}});s={width:e,node:r,free:Array.from({length:sr},(o,l)=>sr-1-l),taps:new Map};const a=s;r.port.onmessage=o=>{rc(()=>{for(const l of o.data){const c=a.taps.get(l[0]);if(!c)continue;const h=l[1],u=[];for(let f=0;f<h;f++)u.push({peak:l[2+f*3],rms:l[3+f*3],hold:l[4+f*3]});c(u)}})},i.push(s)}return{bank:s,slot:s.free.pop()}}function D1(n,e,t){if(e.taps.delete(t),e.node.port.postMessage({remove:t}),e.free.push(t),e.free.length===sr){e.node.port.postMessage({dispose:!0}),e.node.port.onmessage=null,e.node.port.close(),e.node.disconnect();const i=dc.get(n).get(e.width);i.splice(i.indexOf(e),1)}}var N1=class extends Od{_ready;_tap;_stop;constructor(n,e,t){super(n),this._tap=e,this._stop=t;const i=this.subscribe,s=this.$;Object.defineProperty(this,"subscribe",{value:(...r)=>(this.ready,i(...r))}),Object.defineProperty(this,"$",{value:()=>(this.ready,s())})}get ready(){return this._ready??=this._tap()}get value(){return this.ready,super.value}get peak(){let n=0;for(const e of this.value)e.hold>n&&(n=e.hold);return n}get rms(){let n=0;for(const e of this.value)e.rms>n&&(n=e.rms);return n}dispose(){this._stop()}[Symbol.dispose](){this.dispose()}};function I1(n,e,t={}){const i=t.rate??T1,s=t.decay??A1;if(!Number.isFinite(i)||i<1||i>120)throw new RangeError(`meter: rate must be from 1 to 120 per second; got ${i}`);if(!Number.isFinite(s)||s<=0)throw new RangeError(`meter: decay must be a positive number of seconds; got ${s}`);if(t.voices!==void 0&&(!Number.isInteger(t.voices)||t.voices<1||t.voices>16))throw new RangeError(`meter: voices must be a whole number from 1 to 16; got ${t.voices}`);let r,a=1,o;if(e instanceof bn)r=e.node,e.voices&&(a=e.owner.voices,t.voices===void 0&&(o=e.owner));else if(e instanceof zn){const x=e.output;if(!x)throw new Error(`meter: ${e.constructor.name} has no output to listen to`);r=x}else r=e;let l=t.voices??(o?o.activeVoices:16);a=Math.min(a,l);const c=un(Array.from({length:a},()=>C1)),h=x=>typeof e=="object"&&e instanceof bn?e.voices?Math.min(16,2**Math.ceil(Math.log2(x))):1:0;let u=!1,f,d;const g=()=>{f=L1(n,h(l));const{bank:x,slot:M}=f;x.taps.set(M,w=>{c.value=w.length>l?w.slice(0,l):w}),x.node.port.postMessage({add:M,rate:i,decay:s,limit0:l}),r.connect(x.node,0,M)},_=()=>{if(f){try{r.disconnect(f.bank.node,0,f.slot)}catch{}D1(n,f.bank,f.slot),f=void 0}},v=()=>{u||(g(),o&&(d=o.onActiveVoices(x=>{l=x,c.value.length>x&&(c.value=c.value.slice(0,x)),f&&f.bank.width!==h(x)?(_(),g()):f&&f.bank.node.port.postMessage({limit:f.slot,n:x})})))},m=()=>{if(u)return Promise.resolve();if(fc.has(n))return v(),Promise.resolve();const x=P1(n).then(v);return x.catch(()=>{}),x};return new N1(c,m,()=>{u||(u=!0,d?.(),_())})}const Va="__voices",Hh=["window","document","navigator","localStorage","sessionStorage","location","performance","requestAnimationFrame"];function Vo(n,e,t){if(typeof n!="function")throw new Error(`defineModule "${t}": dsp ${e} must be a function; got ${typeof n}`);const i=Function.prototype.toString.call(n).trim();if(/\{\s*\[native code\]\s*\}$/.test(i))throw new Error(`defineModule "${t}": dsp ${e} is a native or bound function and cannot be copied into the worklet; write it as a plain function`);return/^(async\s+)?function\b/.test(i)||i.startsWith("(")||/^(async\s+)?[A-Za-z_$][\w$]*\s*=>/.test(i)||i.startsWith("class")?`(${i})`:`(function ${i})`}const aa=n=>JSON.stringify(n),Vh=1048576,U1=.005,F1=`let __fi = 0;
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
}`;function pc(n,e){const{type:t,kernel:i}=e,s=JSON.stringify,r=[...e.params.map(f=>({name:f.key,defaultValue:f.default,minValue:f.min,maxValue:f.max,automationRate:"k-rate"})),{name:Va,defaultValue:16,minValue:1,maxValue:16,automationRate:"k-rate"}],a=f=>e.mods.filter(d=>d.param===f),o=i.reportRate??30,l=[],c=Object.entries(i.tables??{}),h=c.length>0;l.push(i.prelude??""),h&&l.push(F1),l.push(`const __sample = ${Vo(i.sample,"sample",t)};`),l.push(`const __state = ${i.state?Vo(i.state,"state",t):"null"};`),l.push(`class __Dsp extends AudioWorkletProcessor {
  static get parameterDescriptors() { return ${s(r)}; }
  constructor(options) {
    super(options);
    const po = (options && options.processorOptions) || {};
    this.nv = po.voices > 0 ? po.voices : 1;
    this.states = [];
    this.live = [];
    for (let v = 0; v < this.nv; v++) { this.states.push(__state ? __state() : undefined); this.live.push(true); }
    this.conn = ${s(Object.fromEntries(e.inputs.map(f=>[f.key,!1])))};
    this.rep = {};
    this.repDirty = false;
    this.frame = 0;
    this.repNext = 0;
    this.repEvery = Math.max(1, Math.round(sampleRate / ${aa(o)}));
    const self = this;
    this.io = { inputs: {}, outputs: {}, params: {}, state: undefined, sampleRate: sampleRate, connected: this.conn, voice: 0,
      report: function (o) { const r = self.rep; for (const k in o) if (r[k] !== o[k]) { r[k] = o[k]; self.repDirty = true; } } };
    this.alive = true;
${h?`    this.tabs = {};
    this.io.tables = {};
${c.map(([f,d])=>`    { const T = __tableMake(${aa(d.length)}, ${d.init?Vo(d.init,`table "${f}" init`,t):"null"}); this.tabs[${s(f)}] = T; this.io.tables[${s(f)}] = T.api; }`).join(`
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
    let act = parameters[${s(Va)}][0] | 0;
    act = act < 1 ? 1 : act > this.nv ? this.nv : act;
    // a voice that is no longer computed lets go of its state, so it starts clean when it is switched on again
    for (let v = act; v < this.nv; v++) if (this.live[v]) { this.states[v] = __state ? __state() : undefined; this.live[v] = false; }`);for(const f of e.params)f.kind==="number"&&a(f.key).length>0?l.push(`    const b_${e.params.indexOf(f)} = parameters[${s(f.key)}][0];`):l.push(`    par[${s(f.key)}] = parameters[${s(f.key)}][0];`);h&&l.push(`    let __s = 0;
    while (__s < n) {
    let __e = n;
    for (const k in this.tabs) { const e = __tableStep(this.tabs[k], currentFrame + __s, currentFrame, __s, n); if (e < __e) __e = e; }`),l.push(`    for (let v = 0; v < act; v++) {
      this.live[v] = true;
      io.state = this.states[v];
      io.voice = v;`),e.inputs.forEach((f,d)=>l.push(`      const i${d} = inputs[${d}] ? inputs[${d}][${f.voices?"v":"0"}] : undefined;`)),e.outputs.forEach((f,d)=>l.push(`      const o${d} = outputs[${d}] ? ${f.voices?`outputs[${d}][v]`:`(v === 0 ? outputs[${d}][0] : undefined)`} : undefined;`)),l.push(h?`      for (let i = __s; i < __e; i++) {
        __fi = i;`:"      for (let i = 0; i < n; i++) {");const u=new Set(e.mods.map(f=>f.port));e.inputs.forEach((f,d)=>{u.has(d)||l.push(`        ins[${s(f.key)}] = i${d} ? i${d}[i] : 0;`)});for(const f of e.params){const d=a(f.key);if(f.kind!=="number"||d.length===0)continue;const g=d.filter(M=>typeof M.depth=="number"),_=d.filter(M=>typeof M.depth!="number"),v=M=>`(i${M.port} ? i${M.port}[i] : 0)`;let m=`b_${e.params.indexOf(f)}`;for(const M of g)m+=` + ${aa(M.depth)} * ${v(M)}`;const x=_.map(M=>`${aa(M.depth.octaves)} * ${v(M)}`).join(" + ");l.push(`        par[${s(f.key)}] = ${_.length?`(${m}) * Math.pow(2, ${x})`:m};`)}for(const f of e.outputs)l.push(`        outs[${s(f.key)}] = 0;`);return l.push("        __sample(io);"),e.outputs.forEach((f,d)=>l.push(`        if (o${d}) o${d}[i] = outs[${s(f.key)}];`)),l.push(`      }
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
`)}function O1(n,e){const t=pc(n,e),i=l=>new Proxy({},{get(){throw new ReferenceError(`${l} is not defined`)}});let s;try{s=new Function("AudioWorkletProcessor","registerProcessor","sampleRate","currentFrame",...Hh,t)}catch(l){if(l instanceof EvalError)return;throw new Error(`defineModule "${e.type}": the dsp kernel does not compile as worklet code: ${l instanceof Error?l.message:String(l)}`)}let r;class a{port={onmessage:null,postMessage(){}}}const o=l=>{const c=l instanceof Error?l.message:String(l),h=/^(\w+) is not defined/.exec(c)?.[1];throw l instanceof ReferenceError&&h?new Error(`defineModule "${e.type}": the dsp kernel uses "${h}", which does not exist inside the worklet. The kernel functions are serialised into an AudioWorklet, so they cannot use variables from the surrounding code or the page; put constants and helpers in the kernel's prelude string, or inside the function.`):l};try{if(s(a,(u,f)=>{r=f},48e3,0,...Hh.map(i)),!r)return;const l=new r({processorOptions:{voices:1,...e.kernel.options?.processorOptions??{}}}),c=()=>[new Float32Array(128)],h={[Va]:new Float32Array([1])};for(const u of e.params)h[u.key]=new Float32Array([u.default]);l.process(e.inputs.map(c),e.outputs.map(c),h)}catch(l){l instanceof ReferenceError&&o(l)}}const su="ar-octaves",k1=`class ArOctaves extends AudioWorkletProcessor {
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
registerProcessor(${JSON.stringify(su)}, ArOctaves);
`,Wh=16,qh={number:n=>({...n,kind:"number"}),choice:n=>({...n,kind:"choice"}),toggle:n=>({...n,kind:"toggle"})},z1=n=>Object.keys(n).join(", ");function Nt(n,e){throw new Error(`defineModule "${n}": ${e}`)}const B1=n=>(n.max-n.min)/2;function G1(n){const e=n.type;if(typeof e!="string"||e==="")throw new Error('defineModule: needs a type, a non-empty string such as "vcf"');if((typeof n.title!="string"||n.title==="")&&Nt(e,"needs a title"),[n.worklet,n.build,n.dsp].filter(d=>d!==void 0).length!==1&&Nt(e,"give exactly one of worklet, build and dsp"),n.dsp){(typeof n.dsp!="object"||typeof n.dsp.sample!="function")&&Nt(e,"dsp needs a kernel with a sample function (see dsp())");for(const g of Object.keys(n.params))g.startsWith("__")&&Nt(e,`param "${g}" starts with "__", which dsp modules reserve for the library`);const d=n.dsp.reportRate;d!==void 0&&(!Number.isFinite(d)||d<1||d>120)&&Nt(e,`dsp reportRate must be from 1 to 120 per second; got ${d}`);for(const[g,_]of Object.entries(n.dsp.tables??{}))(typeof _!="object"||_===null||!Number.isInteger(_.length)||_.length<2||_.length>Vh)&&Nt(e,`dsp table "${g}" needs a length that is a whole number from 2 to ${Vh}; got ${String(_===null||typeof _!="object"?_:_.length)}`),_.init!==void 0&&typeof _.init!="function"&&Nt(e,`dsp table "${g}" init must be a function; got ${typeof _.init}`)}const t=Object.entries(n.params).filter(([,d])=>d.kind==="number"),i=Object.entries(n.jacks),s={type:e,title:n.title,params:{},jacks:{},paths:[]};n.description!==void 0&&(s.description=n.description);for(const[d,g]of Object.entries(n.params)){const _={kind:g.kind,label:g.label??d,default:g.default};g.kind==="number"?(_.min=g.min,_.max=g.max,g.step!==void 0&&(_.step=g.step),g.unit!==void 0&&(_.unit=g.unit),_.scale=g.scale??"linear"):g.kind==="choice"&&(_.choices=[...g.choices]),s.params[d]=_}let r=!1;const a={in:new Map,out:new Map},o={in:0,out:0};for(const[d,g]of i){const _={label:g.label??d,direction:g.direction,signal:g.signal};if(g.description!==void 0&&(_.description=g.description),g.voices===!0&&(_.voices=!0),g.copy!==void 0&&!(g.voices===!0&&g.direction==="in")&&Nt(e,`jack "${d}" has copy but is not a voices input`),g.copy===!1&&(_.copy=!1),g.kind!==void 0&&((g.signal!=="control"||g.kind!=="pitch"&&g.kind!=="gate")&&Nt(e,`jack "${d}" has kind ${JSON.stringify(g.kind)}; only a control jack takes kind "pitch" or "gate"`),_.kind=g.kind),g.moves!==void 0){g.direction!=="in"&&Nt(e,`jack "${d}" is an output and cannot move a param`),g.port!==void 0&&Nt(e,`jack "${d}" has both port and moves; a moves jack feeds a param, not a worklet port`);const v=n.params[g.moves];(!v||v.kind!=="number")&&Nt(e,`jack "${d}" moves "${g.moves}", which is not a number param; number params: ${t.map(([M])=>M).join(", ")||"(none)"}`),g.voices===!0&&!n.dsp&&Nt(e,`jack "${d}" moves "${g.moves}" and carries voices; a voices control input that moves a param needs a dsp module (per-voice params)`);const m=g.depth,x=M=>typeof M=="number"&&Number.isFinite(M);m!==void 0&&!x(m)&&!(typeof m=="object"&&m!==null&&x(m.octaves))&&Nt(e,`jack "${d}" depth must be a finite number in the param's unit, or { octaves: number }`),typeof m=="object"&&m!==null&&(n.worklet&&Nt(e,`jack "${d}" has an octave depth { octaves }, which a custom worklet module cannot apply; use a dsp or build module`),r=!0),_.moves=g.moves,_.depth=m??B1(v)}else g.depth!==void 0&&Nt(e,`jack "${d}" has a depth but moves no param`);if(n.dsp&&g.port!==void 0&&Nt(e,`a dsp module wires its jacks by order, so jack "${d}" cannot have a port`),n.dsp||n.worklet&&g.moves===void 0){const v=g.direction,m=g.port??o[v];(!Number.isInteger(m)||m<0)&&Nt(e,`jack "${d}" needs a port that is a whole number from 0; got ${m}`);const x=a[v].get(m);x!==void 0&&Nt(e,`jacks "${x}" and "${d}" both use ${v==="in"?"input":"output"} port ${m}`),a[v].set(m,d),g.port!==void 0&&(_.port=g.port),o[v]++}else g.port!==void 0&&!n.worklet&&!n.dsp&&(_.port=g.port);s.jacks[d]=_}const l=i.filter(([,d])=>d.direction==="in").map(([d])=>d),c=i.filter(([,d])=>d.direction==="out").map(([d])=>d),h=[];if(n.paths)for(const d of n.paths){const g=`path ${d.from} -> ${d.to}`;l.includes(d.from)||Nt(e,`${g}: "${d.from}" is not an input jack; inputs: ${l.join(", ")||"(none)"}`),c.includes(d.to)||Nt(e,`${g}: "${d.to}" is not an output jack; outputs: ${c.join(", ")||"(none)"}`),h.push({from:d.from,to:d.to,delays:d.delays===!0})}else for(const d of l)for(const g of c)h.push({from:d,to:g,delays:!1});s.paths=h.map(d=>({...d}));let u=n.worklet,f;if(n.dsp){const d=n.dsp,g=M=>i.filter(([,w])=>w.direction===M).map(([w,A])=>({key:w,voices:A.voices===!0})),_=Object.entries(n.params).map(([M,w])=>w.kind==="number"?{key:M,kind:"number",default:w.default,min:w.min,max:w.max}:w.kind==="choice"?{key:M,kind:"choice",default:w.choices.indexOf(w.default),min:0,max:Math.max(0,w.choices.length-1)}:{key:M,kind:"toggle",default:w.default?1:0,min:0,max:1}),v=g("in").map(M=>M.key),m=[];for(const[M,w]of i)w.moves!==void 0&&m.push({port:v.indexOf(M),param:w.moves,depth:s.jacks[M].depth});f={type:e,kernel:d,inputs:g("in"),outputs:g("out"),params:_,mods:m};const x=`ar-dsp-${e}-${H1(pc("x",f))}`;O1(x,f),u={name:x,source:pc(x,f),latency:d.latency,options:d.options}}return{definition:n,description:s,paths:h,needsLoad:u!==void 0||n.load!==void 0||r,loaded:new WeakSet,worklet:u,dspSpec:f,needsOctaves:r}}function Xh(n,e,t){const i=new GainNode(n,{channelCount:1,channelCountMode:"explicit"});if(t.push(i),e.channelCount===1)e.connect(i);else{const s=new ChannelSplitterNode(n,{numberOfOutputs:e.channelCount});e.connect(s);for(let r=0;r<e.channelCount;r++)s.connect(i,r,0);t.push(s)}return i}function H1(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return(e>>>0).toString(36)}var V1=class extends zn{type;title;id;voices;jacks;paths;worklet;[Wd]=!0;state;_state=un(Object.freeze({}));tables;_tableSent=0;_tableAcked=0;_tableWaiters=new Map;_links={};_sent=0;_acked=0;_answers=!1;_settledWaiters=[];_make;_internals;_jackList;_extraNodes;_signals;_cleanups;_activeParam;_active;_activeListeners=new Set;_built;_moduleDisposed=!1;constructor(n,e,t){const{definition:i}=e,s=i.type;if(e.needsLoad&&!e.loaded.has(n))throw new Error(`Module "${s}" is not loaded for this context: await the module class's load(context) once before constructing it (a catalog's load(context) loads every type).`);const r=t?.voices??1;if(!Number.isInteger(r)||r<1||r>Wh)throw new Error(`Module "${s}": voices must be a whole number from 1 to ${Wh}; got ${r}`);const a={},o={},l=Object.entries(i.jacks),c=[];for(const[w,A]of l){const S=new GainNode(n,A.voices===!0?{channelCount:r,channelCountMode:"explicit",channelInterpretation:"discrete"}:void 0);if(a[w]=S,A.voices===!0&&A.direction==="in"&&A.copy!==!1&&r>1){const p=new GainNode(n,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete"}),y=new ChannelMergerNode(n,{numberOfInputs:r});for(let T=0;T<r;T++)p.connect(y,0,T);y.connect(S),o[w]=p,c.push(p,y)}}const h={},u=new Map,f=[];let d;const g=[];let _,v,m,x;super(n,w=>{v=w.worklet;const A=new Map;if(e.worklet){const p=e.worklet,y=e.dspSpec!==void 0,T=l.filter(([,z])=>z.direction==="in"&&(y||z.moves===void 0)),b=l.filter(([,z])=>z.direction==="out"),C=(z,O)=>{const q=z.findIndex(([W])=>W===O);return i.jacks[O].port??q},P=z=>z.reduce((O,[q])=>Math.max(O,C(z,q)+1),0),L={numberOfInputs:P(T),numberOfOutputs:b.length===0?0:P(b),...y?{channelInterpretation:"discrete"}:{},...p.options};if(y&&(L.processorOptions={...p.options?.processorOptions,voices:r}),L.outputChannelCount===void 0&&L.numberOfOutputs>0){const z=Array(L.numberOfOutputs).fill(1);for(const[O,q]of b)q.voices===!0&&(z[C(b,O)]=r);L.outputChannelCount=z}const N=w.worklet(p.name,L);_=N;for(const[z]of T)a[z].connect(N,0,C(T,z));for(const[z]of b)N.connect(a[z],C(b,z),0);const I=z=>N.parameters.get(z);for(const z of Object.keys(i.params)){if(!y&&i.params[z].kind!=="number")continue;const O=I(z);if(!O)throw new Error(`Module "${s}": worklet "${p.name}" has no AudioParam "${z}"; its AudioParams: ${[...N.parameters.keys()].join(", ")||"(none)"}`);i.params[z].kind==="number"?A.set(z,O):u.set(z,O)}y&&(d=I(Va),d&&(d.value=r))}else{for(const[p,y]of Object.entries(i.params)){if(y.kind!=="number")continue;const T=new ConstantSourceNode(n,{offset:0});T.start(),h[p]=T,g.push(T),A.set(p,T.offset)}for(const p of Object.keys(h))for(const[y,T]of l){if(T.moves!==p||typeof T.depth!="object")continue;const b=w.worklet(su,{numberOfInputs:2,numberOfOutputs:1,outputChannelCount:[1],channelCount:1,channelCountMode:"explicit",processorOptions:{octaves:T.depth.octaves}});h[p].connect(b,0,0),a[y].connect(b,0,1),h[p]=b,c.push(b)}}const S={};for(const[p,y]of Object.entries(i.params))y.kind==="number"?S[p]=w.param({default:y.default,min:y.min,max:y.max,step:y.step,label:y.label??p,unit:y.unit,scale:y.scale,smoothing:y.smoothing,bind:A.get(p)}):y.kind==="choice"?S[p]=w.param({default:y.default,choices:y.choices,label:y.label??p}):S[p]=w.param({default:y.default,label:y.label??p});for(const[p,y]of u){const T=i.params[p],b=T.kind==="choice"?C=>T.choices.indexOf(C):C=>C?1:0;f.push(S[p].subscribe(C=>{y.value=b(C)},{immediate:!0}))}for(const[p,y]of l){if(y.moves===void 0||e.dspSpec)continue;const T=e.description.jacks[p].depth;if(typeof T!="number")continue;let b=a[p];if(T!==1){const C=new GainNode(n,{gain:T});b.connect(C),c.push(C),b=C}b.connect(A.get(y.moves))}if(t?.params)for(const[p,y]of Object.entries(t.params)){const T=S[p];if(!T)throw new Error(`Module "${s}" has no param "${p}"; it has: ${z1(S)}`);const b=T.check(y);if(!b.ok)throw new Error(`Module "${s}": param "${p}": ${b.message}`);T.value=y}if(i.build){const p=T=>Xh(n,T,c),y={context:n,id:t?.id,voices:r,params:S,jacks:a,signals:h,sum:p,worklet:w.worklet};m=i.build(y)||void 0,x=m?.latency}else x=e.worklet.latency;return{params:S,latency:x}}),this.type=s,this.voices=r,this.title=i.title,this.id=t?.id,this.paths=e.paths,this.worklet=_,this.state=On(this._state),this.tables=this.makeTables(e),_&&(_.port.addEventListener("message",w=>{const A=w.data;A&&(A.state&&(this._state.value=Object.freeze({...A.state})),A.ready&&this.sendLinks(),A.tableAck!==void 0&&(this._tableAcked=Math.max(this._tableAcked,A.tableAck),this._tableWaiters.get(A.tableAck)?.({frame:A.frame??0,late:A.late===!0}),this._tableWaiters.delete(A.tableAck),this.releaseSettled()),A.linkAck!==void 0&&(this._answers=!0,this._acked=Math.max(this._acked,A.linkAck),this.releaseSettled()))}),_.port.start()),this._internals=e,this._make=v,this._extraNodes=c,this._signals=g,this._built=m,this._cleanups=f,this._activeParam=d,this._active=r;const M={};for(const[w,A]of l){const S=e.description.jacks[w];M[w]=new bn({name:w,label:S.label,description:S.description,direction:A.direction,signal:A.signal,moves:S.moves,depth:S.depth,port:S.port,voices:A.voices===!0,copy:A.copy,kind:A.kind,spread:o[w],node:a[w],owner:this,onLink:this.worklet&&A.direction==="in"?p=>{this._links[w]=p,this.sendLinks()}:void 0})}this.jacks=Object.freeze(M),this._jackList=Object.values(M)}get input(){return this._jackList.find(n=>n.direction==="in")?.node}get output(){return this._jackList.find(n=>n.direction==="out")?.node}createWorklet(n,e){return this._make(n,e)}sendLinks(){!this.worklet||this._moduleDisposed||this.worklet.port.postMessage({connected:{...this._links},linkSeq:++this._sent})}makeTables(n){const e=n.dspSpec?.kernel.tables??{},t={};for(const[s,r]of Object.entries(e))t[s]=Object.freeze({length:r.length,set:(a,o)=>this.setTable(s,r.length,a,o)});const i=this.type;return new Proxy(Object.freeze(t),{get(s,r){if(typeof r=="symbol"||r in s)return Reflect.get(s,r);throw new Error(`Module "${i}" has no table "${r}"; its tables: ${Object.keys(s).join(", ")||"none"}`)}})}setTable(n,e,t,i){const s=this.type;if(t.length!==e)throw new RangeError(`Module "${s}": table "${n}" takes exactly ${e} samples; got ${t.length}`);const r=i?.fade??U1;if(!Number.isFinite(r)||r<0)throw new RangeError(`Module "${s}": table "${n}" fade must be a finite number of seconds, 0 or more; got ${r}`);const a=i?.at;if(a!==void 0&&!Number.isFinite(a))throw new RangeError(`Module "${s}": table "${n}" at must be a finite context time in seconds; got ${a}`);const o=i?.transfer===!0&&t instanceof Float32Array&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength,l=o?t:Float32Array.from(t);for(let u=0;u<l.length;u++)if(!Number.isFinite(l[u]))throw new RangeError(`Module "${s}": table "${n}" has a value that is not finite at index ${u}; got ${l[u]}`);if(!this.worklet||this._moduleDisposed)return Promise.resolve({frame:0,late:!1});const c=this.context.sampleRate,h=++this._tableSent;return new Promise(u=>{this._tableWaiters.set(h,u),this.worklet.port.postMessage({table:n,data:l,at:a===void 0?void 0:Math.round(a*c),fade:Math.round(r*c),seq:h},o?[l.buffer]:[])})}releaseSettled(){if(this._acked>=this._sent&&this._tableAcked>=this._tableSent)for(const n of this._settledWaiters.splice(0))n()}settled(){return!(this.worklet&&(this._internals.dspSpec!==void 0||this._answers))||this._answers&&this._acked>=this._sent&&this._tableAcked>=this._tableSent?Promise.resolve():new Promise(n=>{this._settledWaiters.push(n),setTimeout(n,2e3)})}get activeVoices(){return this._active}set activeVoices(n){if(!Number.isInteger(n)||n<1||n>this.voices)throw new Error(`Module "${this.type}": activeVoices must be a whole number from 1 to ${this.voices}; got ${n}`);this._active=n,this._activeParam&&(this._activeParam.value=n);for(const e of[...this._activeListeners])e(n)}onActiveVoices(n){return this._activeListeners.add(n),()=>{this._activeListeners.delete(n)}}sumVoices(n){if(n.owner!==this||!n.voices)throw new Error(`Module "${this.type}": sumVoices: jack "${n.name}" does not carry voices`);return Xh(this.context,n.node,this._extraNodes)}jack(n){return Object.prototype.hasOwnProperty.call(this.jacks,n)?this.jacks[n]:void 0}describe(){const n=this._internals.description,e={};for(const[i,s]of Object.entries(n.params))e[i]={...s,value:this.params[i].value};const t={...structuredClone({...n,params:{}}),params:e,voices:this.voices};return this.id!==void 0&&(t.id=this.id),t}reset(){this.worklet?.port.postMessage({reset:!0}),this._built?.reset?.()}dispose(){if(this._moduleDisposed)return;this._moduleDisposed=!0;for(const[,e]of this._tableWaiters)e({frame:0,late:!1});this._tableWaiters.clear();const n=new Set(this._jackList);lc(this.context,(e,t)=>n.has(e)||n.has(t)),this._built?.dispose?.();for(const e of this._cleanups)e();for(const e of this._jackList)e.node.disconnect();for(const e of this._extraNodes)e.disconnect();for(const e of this._signals){try{e.stop()}catch{}e.disconnect()}super.dispose()}};function W1(n){const e=G1(n),t=e.definition;class i extends V1{static type=t.type;static title=t.title;constructor(r,a){super(r,e,a)}static describe(){return structuredClone(e.description)}static async load(r){e.loaded.has(r)||(e.worklet&&await hc(r,e.worklet.name,e.worklet.source),e.needsOctaves&&t.build&&await hc(r,su,k1),t.load&&await t.load(r),e.loaded.add(r))}}return e.dspSpec&&Object.defineProperty(i,q1,{value:e.dspSpec}),i}const q1=Symbol.for("audiorective.dspSpec");var X1=class extends Error{constructor(n){super(n),this.name="EngineEnvironmentError"}},Wo=class extends Error{constructor(n){super(`${n}'s path latency is unknown: it hasn't appeared in a defineGraph or a connect edge. Place it in a defineGraph — either its own processor's or the engine's — or connect it with processor.connect(...) to make its path latency known.`),this.name="LatencyUnknownError"}};function $1(){if(!(typeof AudioContext<"u"))throw new X1(typeof window>"u"?"createEngine() is client-only: this environment has no AudioContext (a server or build-time render). audiorective does not run under SSR — render the audio subtree client-only (next/dynamic with ssr: false, Astro client:only) so its modules are never evaluated on the server. See the docs guide on server-rendered frameworks.":"createEngine() found no AudioContext constructor in this environment (a DOM without Web Audio, e.g. jsdom). Pass a context explicitly — createEngine(setup, { context }) — or run in a browser.")}const Y1=50,K1=500,oa=5,Z1=4e3,J1=400,Q1=100,j1=3e4,ey=320,ty=.006,ny=3,iy=.05,sy=.0015,$h=1e3,Yh=1.5;function la(n){const e=[...n].sort((i,s)=>i-s),t=e.length>>1;return e.length%2?e[t]:(e[t-1]+e[t])/2}var ry=class{context;graphLatency;samples=[];history=[];steps=[];lastContextTime=NaN;lastPerformanceTime=NaN;deviantRun=0;sampler;pending=new Set;constructor(n,e={}){this.context=n,this.graphLatency=e.graphLatency??(()=>0);const t=()=>this.context.state==="running"?this.startSampling():this.stopSampling();n.addEventListener?.("statechange",t),t()}get heard(){return this.heardAt(performance.now())}heardAt(n){return this.outputAt(n)-this.graphLatency()}outputAt(n){const e=this.offset();if(e!==void 0)return e+n/1e3;const t=typeof this.context.outputLatency=="number"?this.context.outputLatency:0;return this.context.currentTime-t+(n-performance.now())/1e3}performanceAt(n){const e=this.offset();if(e!==void 0)return(n+this.graphLatency()-e)*1e3;const t=typeof this.context.outputLatency=="number"?this.context.outputLatency:0;return performance.now()+(n+this.graphLatency()-(this.context.currentTime-t))*1e3}atHeard(n,e){let t;const i=()=>{t!==void 0&&clearTimeout(t),t=void 0,this.pending.delete(i)},s=()=>{const r=this.performanceAt(n)-performance.now();if(r<=Yh){i(),e();return}t=setTimeout(s,Math.max(1,r-Yh))};return this.pending.add(i),t=setTimeout(s,0),i}watch(n={}){const e=n.since??performance.now();let t;const i=()=>t??this.report(e),s=()=>{t??=this.report(e),this.pending.delete(s)};return this.pending.add(s),{get stable(){return i().stable},get reason(){return i().reason},get stats(){return i().stats},dispose:s}}dispose(){for(const n of[...this.pending])n()}startSampling(){if(this.sampler!==void 0)return;const n=new WeakRef(this),e=setInterval(()=>{const t=n.deref();t?t.offset():clearInterval(e)},Y1);e.unref?.(),this.sampler=e}stopSampling(){this.sampler!==void 0&&clearInterval(this.sampler),this.sampler=void 0}report(n){this.offset();const e=performance.now(),t=this.history.filter(g=>g.at>=n),i=this.steps.filter(g=>g.at>=n),s=t[0],r=t[t.length-1],a=s&&r?r.at-s.at:0;let o=0;if(a>=$h){const g=Math.max(1,Math.min(8,t.length>>1)),_=t.slice(0,g),v=t.slice(-g),m=(Kh(v.map(x=>x.at))-Kh(_.map(x=>x.at)))/1e3;m>0&&(o=Math.abs(la(v.map(x=>x.offset))-la(_.map(x=>x.offset)))/m)}let l=0;if(t.length>=oa){const g=t.map(_=>_.offset).sort((_,v)=>_-v);l=g[Math.floor(.9*(g.length-1))]-g[Math.floor(.1*(g.length-1))]}const c=i[i.length-1],h={pairs:t.length,duration:a/1e3,spread:l,step:i.reduce((g,_)=>Math.max(g,_.size),0),slew:o,sinceStep:c?(e-c.at)/1e3:Number.POSITIVE_INFINITY},u=g=>(g*1e3).toFixed(1);let f=!1,d;return this.context.state!=="running"?d=`context is not running (${this.context.state})`:c?d=`stepped ${u(h.step)} ms, ${h.sinceStep.toFixed(1)} s ago`:o>sy?d=`slewing ${u(o)} ms per second`:(f=!0,d=this.samples.length===0?"no output timestamp pair (the map reads currentTime minus outputLatency)":a<$h?`steady so far: no step in ${h.duration.toFixed(1)} s (a slew needs 1 s to show)`:`steady: spread ${u(l)} ms, slew ${u(o)} ms per second over ${h.duration.toFixed(1)} s`),{stable:f,reason:d,stats:h}}offset(){const n=this.context.getOutputTimestamp?.(),e=performance.now();if(n&&typeof n.contextTime=="number"&&typeof n.performanceTime=="number"&&Number.isFinite(n.contextTime)&&Number.isFinite(n.performanceTime)&&n.contextTime>0&&n.performanceTime>0&&(n.contextTime!==this.lastContextTime||n.performanceTime!==this.lastPerformanceTime)&&(this.lastContextTime=n.contextTime,this.lastPerformanceTime=n.performanceTime,this.add({at:e,offset:n.contextTime-n.performanceTime/1e3})),this.samples.length===0)return;const t=this.samples.filter(i=>e-i.at<=K1);return la((t.length>=oa?t:this.samples.slice(-1)).map(i=>i.offset))}add(n){const e=this.samples.slice(-21);if(e.length>=oa){const r=la(e.map(l=>l.offset));Math.abs(n.offset-r)>ty?this.deviantRun++:this.deviantRun=0;const a=Math.abs(n.offset-r),o=a>iy;(this.deviantRun>=ny||o)&&(this.samples=o?[]:this.samples.slice(-2),this.steps.push({at:n.at,size:a}),this.deviantRun=0)}this.samples.push(n);const t=this.history[this.history.length-1];(!t||n.at-t.at>=Q1)&&this.history.push(n);const i=n.at-j1;for(;this.history.length>ey||this.history.length>0&&this.history[0].at<i;)this.history.shift();for(;this.steps.length>0&&this.steps[0].at<i;)this.steps.shift();const s=n.at-Z1;for(;this.samples.length>J1||this.samples.length>oa&&this.samples[0].at<s;)this.samples.shift()}};function Kh(n){let e=0;for(const t of n)e+=t;return e/n.length}const Zh=new WeakMap;function ay(n,e){let t=Zh.get(n);return t?e?.graphLatency&&(t.graphLatency=e.graphLatency):(t=new ry(n,e),Zh.set(n,t)),t}const oy=["click","keydown","touchstart"];function $d(n){const e=ir.get(n);if(!e||e.size===0)throw new Wo(n.constructor.name);let t,i=!1;for(const[s,{owner:r,sink:a}]of e){if(!s.reaches(n,a))continue;let o;try{o=s.arrivalOf(a)-s.arrivalOf(n)}catch(h){if(!(h instanceof eu))throw h;continue}if(o<0)continue;let l;if(r)try{l=o+$d(r)}catch(h){if(!(h instanceof Wo))throw h;continue}else l=o;const c=r===void 0;(t===void 0||c&&!i||c===i&&l>t)&&(t=l,i=c)}if(t===void 0||t<0)throw new Wo(n.constructor.name);return t}var ly=class{_context;_processors=[];_stateCell=un("suspended");state=On(this._stateCell);_waiters=[];_ownsContext;_onStateChange;_cachedPromise=null;_heldSuspended=!1;_disposed=!1;_abortSignal;_onAbort=()=>this.dispose();_stopWatchingConnections;_graphs=[];_keyeds=new Set;_meters=new Set;_time;_graphLatency=new Map;_latencyCell=un(0);latency=On(this._latencyCell);constructor(n,e){n===void 0&&$1(),this._ownsContext=n===void 0,this._context=n??new AudioContext,this._stateCell.value=this._contextState(),this._onStateChange=()=>this._syncState(),this._context.addEventListener("statechange",this._onStateChange);const t={};this._stopWatchingConnections=w1(this._context,i=>this._recordSolve(t,i)),this._abortSignal=e?.signal,this.time,this._abortSignal?.aborted?this.dispose():this._abortSignal?.addEventListener("abort",this._onAbort,{once:!0})}_contextState(){const n=this._context.state;return n==="running"||n==="closed"?n:"suspended"}_peek(){return Ot(()=>this._stateCell.value)}_syncState(){this._disposed||this._setState(this._contextState())}_rejectWaiters(){this._cachedPromise=null;const n=this._waiters;this._waiters=[];const e=new Error("AudioEngine disposed before it became ready");for(const t of n)t.reject(e)}_setState(n){if(this._stateCell.value=n,n==="closed"&&this._rejectWaiters(),n==="running"){this._cachedPromise=null;const e=this._waiters;this._waiters=[];for(const t of e)t.resolve()}}_recordSolve(n,e){try{this._graphLatency.set(n,e.arrivalOf(this._context.destination))}catch(t){if(!(t instanceof eu))throw t;this._graphLatency.delete(n)}this._recomputeLatency()}get context(){return this._context}get time(){return this._time??=ay(this._context,{graphLatency:()=>this._latencyCell.value/this._context.sampleRate})}defineGraph(n,e){const t={},i=nu(n,{...e,context:this._context,onSolve:a=>{this._recordSolve(t,a),e?.onSolve?.(a)}}),s={dispose:()=>{i.dispose(),this._graphLatency.delete(t),this._recomputeLatency();const a=this._graphs.indexOf(s);a!==-1&&this._graphs.splice(a,1)},arrivalOf:a=>i.arrivalOf(a),snapshot:()=>i.snapshot(),idOf:a=>i.idOf(a),reaches:(a,o)=>i.reaches(a,o),check:(a,o)=>i.check(a,o),refused:i.refused},r=_s.get(i);return r&&_s.set(s,r),this._graphs.push(s),this._disposed&&s.dispose(),s}_recomputeLatency(){let n=0;for(const e of this._graphLatency.values())e>n&&(n=e);this._latencyCell.value=n}meter(n,e){this._assertLive();const t=I1(this._context,n,e);this._meters.add(t);const i=t.dispose.bind(t);return t.dispose=()=>{this._meters.delete(t),i()},t}resources(){let n=b1(this._context);for(const e of this._graphs)n+=_s.get(e)?.wireCount()??0;return{processors:this._processors.length,edges:n}}keyed(n,e){this._assertLive();const t=un(new Map);let i=new Map;const s=new Map;let r=!1;const a=d=>{let g=0;for(const _ of this._graphs)g=Math.max(g,_s.get(_)?.busyUntil(d)??0);return g},o=d=>{if(this._context.state==="closed"||a(d)<=this._context.currentTime)return d.dispose();const g=()=>{const _=a(d);this._disposed||this._context.state==="closed"||_<=this._context.currentTime?(s.delete(d),d.dispose()):s.set(d,setTimeout(g,Math.min(50,Math.max(1,(_-this._context.currentTime)*1e3+5))))};s.set(d,setTimeout(g,1))},l=d=>{const g=new Map;for(const m of d){const x=e.key(m);if(g.has(x))throw new Error(`AudioEngine.keyed: two items have the key "${x}"; keys must be unique`);let M=i.get(x);M===void 0&&(M=e.create(m),M instanceof zn&&this.register(M)),g.set(x,M)}const _=[...i].filter(([m])=>!g.has(m)).map(([,m])=>m),v=g.size===i.size&&[...g].every(([m,x],M)=>[...i][M]?.[0]===m&&i.get(m)===x);i=g,v||(t.value=g);for(const m of _)o(m)};let c,h=!0;const u=Ot(()=>As(()=>{if(r)return;const d=n();Ot(()=>{try{l(d)}catch(g){if(!h)throw g;c=g}})}));h=!1;const f={get:d=>t.value.get(d),values:()=>[...t.value.values()],dispose:()=>{if(r)return;r=!0,u(),this._keyeds.delete(f);for(const[g,_]of s)clearTimeout(_),g.dispose();s.clear();const d=[...i.values()];i=new Map,t.value=new Map;for(const g of d)g.dispose()}};if(this._keyeds.add(f),c!==void 0)throw f.dispose(),c;return f}getPathLatency(n){return $d(n)}untilReady(){const n=this._peek();return n==="running"?Promise.resolve():n==="closed"?Promise.reject(new Error("AudioEngine disposed before it became ready")):(this._cachedPromise??=new Promise((e,t)=>{this._waiters.push({resolve:e,reject:t})}),this._cachedPromise)}_assertLive(){if(this._disposed)throw new DOMException("AudioEngine is disposed.","InvalidStateError")}async suspend(){this._assertLive(),this._heldSuspended=!0,this._context.state==="running"&&await this._context.suspend(),!(this._disposed||this._peek()==="closed")&&this._setState("suspended")}async resume(){this._assertLive(),this._heldSuspended=!1,this._context.state!=="running"&&await this._context.resume(),!(this._disposed||this._peek()==="closed")&&this._setState("running")}register(n){return this._disposed?n.dispose():this._processors.includes(n)||(this._processors.push(n),cc.add(n,this)),n}unregister(n){const e=this._processors.indexOf(n);return e!==-1&&this._processors.splice(e,1),cc.remove(n,this),n}autoStart(n,e){const t=e?.events??oy;let i=null;const s=()=>{if(i)return;const o=()=>{this._heldSuspended||(r(),this.resume().catch(()=>{}))};for(const l of t)n.addEventListener(l,o);i=()=>{for(const l of t)n.removeEventListener(l,o);i=null}},r=()=>{i?.()},a=As(()=>{const o=this._stateCell.value;if(o==="closed"){r();return}o!=="running"?s():r()});return()=>{a(),r()}}dispose(){if(this._disposed)return;this._disposed=!0,this._abortSignal?.removeEventListener("abort",this._onAbort),this._stopWatchingConnections();for(const e of[...this._graphs])e.dispose();this._graphs=[],this._graphLatency.clear();for(const e of[...this._keyeds])e.dispose();this._keyeds.clear();for(const e of[...this._meters])e.dispose();this._meters.clear(),this.time.dispose();const n=this._processors;this._processors=[];for(const e of n)e.dispose();this._context.removeEventListener("statechange",this._onStateChange),this._ownsContext&&this._context.state!=="closed"&&this._context.close(),this._setState("closed")}[Symbol.dispose](){this.dispose()}};function cy(n,e){const t=new ly(e?.context,{signal:e?.signal}),i=n(t.context,{defineGraph:(s,r)=>t.defineGraph(s,r)});if("core"in i)throw new Error('createEngine: setup returned reserved key "core"');for(const s of Object.values(i))s instanceof zn&&t.register(s);return{...i,core:t}}async function Yd(n,e){const t=await fetch(e);if(!t.ok)throw new Error(`loadAudioBuffer: failed to fetch ${e} (${t.status})`);const i=await t.arrayBuffer();return n.decodeAudioData(i)}var qo=class{segments=[];constructor(n,e){this.param=n,this.initial=e}value(n){const e=this.segments.findLast(t=>t.start<=n);return e?n>=e.end?e.to:e.from+(e.to-e.from)*(n-e.start)/(e.end-e.start):this.initial}write(n,e,t,i){const s=this.value(e),r=this.segments.findLastIndex(a=>a.start<=n);for(r>0&&this.segments.splice(0,r);this.segments.length&&this.segments.at(-1).start>=e;)this.segments.pop();this.segments.push({start:e,end:t,from:s,to:i}),this.param.cancelAndHoldAtTime(e),t===e?this.param.setValueAtTime(i,e):(this.param.setValueAtTime(s,e),this.param.linearRampToValueAtTime(i,t))}freeze(n){this.param.cancelAndHoldAtTime(n),this.segments=this.segments.filter(t=>t.start<n);const e=this.segments.at(-1);e&&e.end>n&&(e.to=this.value(n),e.end=n)}},uy=class{pitch;gain;bend;level;constructor(n,e,t,i){this.source=n,this.output=e,this.destination=t,this.scoredPitch=i}apply(n,e,t){const i=this.source.context,s=i.currentTime,{when:r=s,ramp:a=0,gain:o,gainFactor:l,pitchCents:c}=n,h=Math.max(s,e,r);if(Number.isFinite(r)&&h>=t)return!1;const u=h+a;if(o!==void 0&&l!==void 0)throw new Error("Supply either gain or gainFactor.");const f=l===void 0?o:(this.gain?.value(h)??1)*l;if(c===void 0&&f===void 0||a<0||!Number.isFinite(u)||!Number.isFinite(r)||c!==void 0&&!Number.isFinite(Math.fround(c))||l!==void 0&&(!Number.isFinite(l)||l<0)||f!==void 0&&(!Number.isFinite(Math.fround(f))||f<0))throw new Error("Supply a finite pitchCents or nonnegative gain or gainFactor, finite when and nonnegative ramp seconds.");return c!==void 0&&(this.pitch||(this.scoredPitch?(this.bend=new ConstantSourceNode(i,{offset:0}),this.bend.connect(this.source.detune),this.bend.start(),this.pitch=new qo(this.bend.offset,0)):this.pitch=new qo(this.source.detune,0)),this.pitch.write(s,h,u,c),u>t&&this.pitch.freeze(t)),f!==void 0&&(this.gain||(this.level=new GainNode(i),this.output.disconnect(this.destination),this.output.connect(this.level).connect(this.destination),this.gain=new qo(this.level.gain,1)),this.gain.write(s,h,u,f),u>t&&this.gain.freeze(t)),!0}freeze(n){this.pitch?.freeze(n),this.gain?.freeze(n)}dispose(){this.bend?.stop(),this.bend?.disconnect(),this.level?.disconnect()}};const hy='Sound needs a note name like "C4", an AudioBuffer or a sound factory function.',fy=/^([A-G])([#b]?)(-?\d+)$/,dy={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function Kd(n){const e=fy.exec(n);if(!e)return;const t=12*(Number(e[3])+1)+dy[e[1]]+(e[2]==="#"?1:e[2]==="b"?-1:0);return 440*Math.pow(2,(t-69)/12)}function mc(n){if(typeof n!="function"&&!(typeof n=="string"&&Kd(n)!==void 0)&&!(typeof AudioBuffer<"u"&&n instanceof AudioBuffer))throw new Error(hy)}const py=/^([A-Ga-g])([#b]?)(-?\d+)$/,my={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function Xo(n){let e;if(typeof n=="number")e=n;else{const t=py.exec(String(n));t&&(e=12*(Number(t[3])+1)+my[t[1].toUpperCase()]+(t[2]==="#"?1:t[2]==="b"?-1:0))}if(e===void 0||!Number.isFinite(e)||e<0||e>127)throw new Error('Note needs a MIDI number from 0 to 127 or a note name like "C4".');return e}const Jh=n=>typeof n=="object"&&n!==null&&typeof n.start=="function"&&typeof n.stop=="function",Qh=.5,gy=.004,vy=.05,_y=.02;function jh(n,e,t,i){n.setValueAtTime(i+e[0].value,t);for(const s of e)s.time>0&&n.linearRampToValueAtTime(i+s.value,t+s.time)}function xy(n,e,t,i){const s=(t.detune??0)!==0||!!t.expression?.pitch?.length,r=!!t.expression?.gain?.length,a=h=>{if(!r)return h;const u=new GainNode(n,{gain:0});return jh(u.gain,t.expression.gain,t.when,0),h.connect(u),u},o=h=>{s&&jh(h.detune,t.expression?.pitch?.length?t.expression.pitch:[{time:0,value:0}],t.when,t.detune??0)};if(typeof e=="string"){const h=new OscillatorNode(n,{type:"triangle",frequency:Kd(e)*2**(t.pitch/12)});o(h);const u=new GainNode(n);h.connect(u);const{when:f}=t,d=a(u);if(u.gain.setValueAtTime(0,f),u.gain.linearRampToValueAtTime(Qh,f+gy),!Number.isFinite(t.duration))return{output:d,sources:[h],own:void 0};const g=Math.max(t.duration,vy);return u.gain.exponentialRampToValueAtTime(Math.max(Qh*.001,1e-5),f+g),u.gain.setValueAtTime(0,f+g+1e-4),{output:d,sources:[h],own:g+_y}}if(typeof e!="function"){const h=2**(t.pitch/12),u=new AudioBufferSourceNode(n,{buffer:e,playbackRate:h});return o(u),i.loop?(u.loop=!0,i.loop.start!==void 0&&(u.loopStart=i.loop.start),i.loop.end!==void 0&&(u.loopEnd=i.loop.end),{output:a(u),sources:[u],own:void 0,start:[i.offset,void 0]}):{output:a(u),sources:[u],own:void 0,start:[i.offset,i.span]}}const l=e(n,t);if(Jh(l))return{output:l,sources:[l],own:void 0};const c=l;if(c&&typeof c=="object"&&c.output instanceof AudioNode&&Array.isArray(c.sources)&&c.sources.length>0&&c.sources.every(Jh)){if(c.duration!==void 0&&(!Number.isFinite(c.duration)||c.duration<0))throw new Error("Sound factory duration needs finite seconds from 0.");return{output:c.output,sources:c.sources,own:c.duration}}throw new Error("Sound factory needs to return an AudioScheduledSourceNode or { output, sources } with at least one source.")}var yy=class{note;when;state=un(!0);playing=On(this.state);begun=un(!0);started=On(this.begun);gain;output;sources;velocity;release;onFree;startTimer;freed=!1;context;limit;heldEnd=1/0;explicit=null;open=0;done=!1;live;express;constructor(n,e,t,i,s,r){const a=r.hold??!0;this.onFree=r.onFree,this.context=n,this.note=r.note??null,this.when=i.when,this.release=s,this.velocity=i.velocity;const{output:o,sources:l,own:c,start:h}=xy(n,e,i,{offset:r.offset??0,span:r.span,loop:r.loop?{start:r.loopStart,end:r.loopEnd}:void 0});this.output=o,this.sources=l,this.limit=c===void 0?1/0:i.when+c,this.gain=new GainNode(n,{gain:i.velocity}),o.connect(this.gain),this.gain.connect(t),h&&(this.express=u=>{if(this.done||n.state==="closed")return!1;const f=Math.min(this.heldEnd,this.explicit??1/0);return n.currentTime>=f?!1:(this.live??=new uy(l[0],o,this.gain,!!(i.detune||i.expression?.pitch?.length)),this.live.apply(u,i.when,f))}),i.when>n.currentTime&&(this.begun.value=!1,this.awaitStart()),this.open=l.length;for(const u of l)u.addEventListener("ended",()=>this.ended(),{once:!0}),h&&u instanceof AudioBufferSourceNode?u.start(i.when,h[0],h[1]):u.start(i.when);if(c!==void 0)for(const u of l)u.stop(i.when+c);else(!h||r.loop)&&a&&Number.isFinite(i.duration)&&(this.heldEnd=i.when+Math.max(0,i.duration),this.fade())}fade(){const n=Math.min(this.heldEnd,this.explicit??1/0);if(!Number.isFinite(n))return;this.live?.freeze(n);const{gain:e}=this.gain;e.cancelScheduledValues(0),e.setValueAtTime(this.velocity,n);const t=Math.max(0,this.release());e.linearRampToValueAtTime(0,n+t);for(const i of this.sources)try{i.stop(Math.min(n+t,this.limit))}catch{}}awaitStart(){const n=Math.max(1,Math.ceil((this.when-this.context.currentTime)*1e3));this.startTimer=setTimeout(()=>{this.startTimer=void 0,!this.done&&(this.context.currentTime>=this.when?this.begun.value=!0:this.awaitStart())},n)}stop(n){if(this.done)return;const e=this.context.currentTime;if(this.explicit!==null&&this.explicit<=e)return;const t=Math.max(n??e,e);if(this.explicit=t,t<=this.when){for(const i of this.sources)try{i.stop(t)}catch{}this.cleanup(),this.finish();return}this.fade(),t<=e&&this.finish()}ended(){--this.open>0||(this.cleanup(),this.finish())}cleanup(){this.output.disconnect(),this.gain.disconnect(),!this.freed&&(this.freed=!0,this.live?.dispose(),this.onFree?.())}finish(){this.done||(this.done=!0,this.startTimer!==void 0&&clearTimeout(this.startTimer),this.startTimer=void 0,this.state.value=!1)}};function My(n,e,t,i,s={}){if(mc(e),!Number.isFinite(i.when))throw new Error("Sound hit needs a finite time in seconds.");if(!Number.isFinite(i.velocity))throw new Error("Sound hit needs a velocity from 0 to 1.");if(!Number.isFinite(i.pitch))throw new Error("Sound hit needs finite semitones for pitch.");if(i.detune!==void 0&&!Number.isFinite(i.detune))throw new Error("Sound hit needs finite cents for detune.");for(const l of[i.expression?.pitch,i.expression?.gain,i.expression?.timbre])if(l!==void 0&&!(Array.isArray(l)&&l.every(c=>Number.isFinite(c?.time)&&c.time>=0&&Number.isFinite(c?.value))))throw new Error("Sound hit needs expression curves of finite points with times from 0.");for(const l of[s.offset,s.span])if(l!==void 0&&(!Number.isFinite(l)||l<0))throw new Error("Sound hit needs finite seconds from 0 for offset and duration.");for(const l of[s.loopStart,s.loopEnd])if(l!==void 0&&(!Number.isFinite(l)||l<0))throw new Error("Sound hit needs finite seconds from 0 for loopStart and loopEnd.");const r=s.release,a=typeof r=="function"?r:()=>r??.005,o=Math.max(i.when,n.currentTime);return new yy(n,e,t,{...i,when:o,velocity:Math.min(1,Math.max(0,i.velocity))},a,s)}var Sy=class extends zn{appliesExpression=!0;_output;_active;_held;_sound;_rootNote;_lowNote;_highNote;_polyphony;_steal;_signal;_onAbort=()=>this.dispose();_voices=[];_sustained=new Set;_released=new WeakMap;_closed=!1;constructor(n,e={}){const t=new GainNode(n,{gain:e.volume??1}),i=un(0),s=un([]);super(n,({param:r})=>({params:{volume:r({default:e.volume??1,bind:t.gain,min:0,max:1}),release:r({default:Math.max(0,e.release??.005),min:0}),sustain:r({default:!1})},cells:{activeVoices:On(i),heldNotes:On(s)}})),e.sound!==void 0&&mc(e.sound),this._output=t,this._active=i,this._held=s,this._sound=un(e.sound??null),this._rootNote=e.rootNote!==void 0?Xo(e.rootNote):60,this._lowNote=e.lowNote??0,this._highNote=e.highNote??127,this._polyphony=Math.max(1,e.polyphony??32),this._steal=e.steal??"oldest",this.effect(()=>{this.params.sustain.value||Ot(()=>this.releaseSustained())}),this._signal=e.signal,this._signal&&(this._signal.aborted?this.dispose():this._signal.addEventListener("abort",this._onAbort,{once:!0}))}get output(){return this._output}get sound(){return this._sound.value}set sound(n){n!==null&&mc(n),this._sound.value=n}trigger(n={}){return this.start(null,n.pitch??0,n)}noteOn(n,e={}){const t=Xo(n);return t<this._lowNote||t>this._highNote?null:this.start(t,t-this._rootNote+(e.pitch??0),e)}releaseSustained(){for(const n of[...this._sustained])this._sustained.delete(n),this._released.set(n,this.context.currentTime),n.stop()}noteOff(n,e){const t=Xo(n),i=e??this.context.currentTime,s=Ot(()=>this.params.sustain.value);for(const r of[...this._voices]){if(r.note!==t||this._sustained.has(r))continue;const a=this._released.get(r);if(a!==void 0){i<a&&(this._released.set(r,i),r.stop(i));continue}r.when>i||(s?this._sustained.add(r):(this._released.set(r,i),r.stop(e)))}}stopAll(n){for(const e of[...this._voices])e.stop(n)}dispose(){if(!this._closed){this._closed=!0,this._signal?.removeEventListener("abort",this._onAbort);for(const n of[...this._voices])n.stop();this._output.disconnect(),super.dispose()}}publish(){const n=this._voices.filter(t=>Ot(()=>t.started.value&&t.playing.value)),e=[...new Set(n.map(t=>t.note).filter(t=>t!==null))].sort((t,i)=>t-i);rc(()=>{this._active.value=n.length;const t=Ot(()=>this._held.value);(t.length!==e.length||t.some((i,s)=>i!==e[s]))&&(this._held.value=e)})}start(n,e,t){if(this._closed)throw new Error("Sampler is disposed.");const i=Ot(()=>this._sound.value);if(!i)return null;let s;if(this._voices.length>=this._polyphony){if(this._steal==="none")return null;s=this._voices[0]}const r=My(this.context,i,this._output,{when:t.when??this.context.currentTime,velocity:t.velocity??1,pitch:e,duration:t.duration??1/0,...t.detune?{detune:t.detune}:{},...t.expression?{expression:t.expression}:{}},{release:()=>Ot(()=>this.params.release.value),note:n,offset:t.offset,span:t.duration,loop:t.loop,loopStart:t.loopStart,loopEnd:t.loopEnd});return rc(()=>{s&&this._voices.shift(),this._voices.push(r),r.started.subscribe(()=>this.publish());const a=r.playing.subscribe(o=>{if(o)return;a();const l=this._voices.indexOf(r);l!==-1&&this._voices.splice(l,1),this._sustained.delete(r),this.publish()});s?.stop(),this.publish()}),r}},wy=class extends zn{_output;_baseRate;_playing;_source=null;constructor(n,e={}){const t=new GainNode(n,{gain:e.volume??1}),i=un(!1),s={};super(n,({param:r,schedulableParam:a})=>({params:{volume:r({default:e.volume??1,bind:t.gain,min:0,max:1}),rate:a({default:e.playbackRate??1}),buffer:r({default:e.buffer??null}),loop:r({default:e.loop??!1,bind:{set:o=>s.player?._applyLoop(o)}}),loopStart:r({default:e.loopStart??0,bind:{set:o=>s.player?._applyLoopStart(o)}}),loopEnd:r({default:e.loopEnd??0,bind:{set:o=>s.player?._applyLoopEnd(o)}})},cells:{isPlaying:On(i)}})),s.player=this,this._playing=i,this._output=t,this._baseRate=e.playbackRate??1}get output(){return this._output}get buffer(){return this.params.buffer.value}set buffer(n){this.params.buffer.value=n}start(n=this.context.currentTime,e=0){const{buffer:t,loop:i,loopStart:s,loopEnd:r}=Ot(()=>({buffer:this.params.buffer.value,loop:this.params.loop.value,loopStart:this.params.loopStart.value,loopEnd:this.params.loopEnd.value}));if(this._source||!t)return;const a=new AudioBufferSourceNode(this.context,{buffer:t,loop:i,playbackRate:this._baseRate});i&&(a.loopStart=s,a.loopEnd=r||t.duration),a.connect(this._output),a.onended=()=>{a===this._source&&this._finish()},this.params.rate.rebind(a.playbackRate,{reassert:!1}),this.params.rate.value=this._baseRate,a.start(n,e),this._source=a,this._playing.value=!0}stop(n){const e=this._source;if(e){if(n!=null&&n>this.context.currentTime){try{e.stop(n)}catch{}return}this._source=null;try{e.stop()}catch{}e.disconnect(),this._playing.value=!1}}get loop(){return this.params.loop.value}set loop(n){this.params.loop.value=n}get loopStart(){return this.params.loopStart.value}set loopStart(n){this.params.loopStart.value=n}get loopEnd(){return this.params.loopEnd.value}set loopEnd(n){this.params.loopEnd.value=n}_applyLoop(n){if(this._source&&(this._source.loop=n,n)){const{loopStart:e,loopEnd:t}=Ot(()=>({loopStart:this.params.loopStart.value,loopEnd:this.params.loopEnd.value}));this._source.loopStart=e,this._source.loopEnd=t||Ot(()=>this.params.buffer.value)?.duration||0}}_applyLoopStart(n){this._source&&(this._source.loopStart=n)}_applyLoopEnd(n){this._source&&(this._source.loopEnd=n||Ot(()=>this.params.buffer.value)?.duration||0)}dispose(){this.stop(),this._output.disconnect(),super.dispose()}_finish(){this._source?.disconnect(),this._source=null,this._playing.value=!1}};W1({type:"voice-mix",title:"Voice mix",description:"Sums the voices of a voices input into a stereo pair, spread across the stereo field.",params:{level:qh.number({label:"Level",default:1,min:0,max:2,unit:"x"}),spread:qh.number({label:"Spread",default:0,min:0,max:1,unit:"%"})},jacks:{in:Io.audioIn({label:"In",description:"The voices to fold down.",voices:!0}),left:Io.audioOut({label:"Left"}),right:Io.audioOut({label:"Right"})},build:({context:n,jacks:e,params:t,signals:i,voices:s,sum:r})=>{const a=new GainNode(n,{gain:0}),o=new GainNode(n,{gain:0});i.level.connect(a.gain),i.level.connect(o.gain),a.connect(e.left),o.connect(e.right);const l=[a,o];let c=()=>{};if(s===1){const h=r(e.in);h.connect(a),h.connect(o)}else{const h=new ChannelSplitterNode(n,{numberOfOutputs:s});e.in.connect(h);const u=[],f=[];for(let d=0;d<s;d++){const g=new GainNode(n),_=new GainNode(n);h.connect(g,d,0),h.connect(_,d,0),g.connect(a),_.connect(o),u.push(g),f.push(_)}l.push(h,...u,...f),c=t.spread.subscribe(d=>{for(let g=0;g<s;g++){const _=d*(2*g/(s-1)-1);u[g].gain.value=Math.min(1,1-_),f[g].gain.value=Math.min(1,1+_)}},{immediate:!0})}return{dispose:()=>{c();for(const h of l)h.disconnect()}}}});const _e={begin:0,gather:27.5,soften:29.5,light:45,surge:64,black:65.3,glass:67.5,handLight:69.8,shake:98.4,flake:113.5,rise:124,turn:127,chamber:136.6},by=[3.849,9.519,15.188,20.857,26.526],Ey=[98.4,100.25,102.1,103.95,120,120.8,121.6,122.4,124],Ty=.1,Xt={tight:15.1,tighter:22.7,melt:25.4,strain:52.9,last:59.7,groove:83.2},ef=[[11.7,1],[16.9,.87],[22.7,.87],[28.5,.79],[29.49,.79],[29.52,1],[46,1],[52.9,.94],[58.7,.86],[63.8,.84],[65.4,.84],[65.6,1],[83.18,1],[83.75,.86],[97,.8],[98.39,.8],[98.5,.88],[111.5,.78],[113.5,.78],[113.5,1]],Ay=128.52,gt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Pt=(n,e,t)=>n+(e-n)*t,Be=n=>{const e=gt(n);return e*e*(3-2*e)},xi=(n,e,t)=>Be((n-e)/t),pn=(n,e,t)=>n<e?0:(1-gt((n-e)/t))**2;function Ft(n,e){if(n<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(n<e[t][0])return Pt(e[t-1][1],e[t][1],Be((n-e[t-1][0])/(e[t][0]-e[t-1][0])));return e[e.length-1][1]}const Wa=[47.29,49.17,51.08,52.98,54.86,56.74,58.65],Zd=n=>Ft(n,[[45.4,0],[47.3,.3],[52.9,.58],[58.65,1],[60.4,.8],[63.2,0]]),Ry=n=>Wa.reduce((e,t,i)=>{const s=n-t;return s<0?e:Math.max(e,(.4+.1*i)*(1-Math.exp(-22*s))*Math.exp(-2.3*s))},0),Jd=n=>`./sounds/${n}.mp3`,on=n=>10**(n/20),Ye=cy((n,{defineGraph:e})=>{const t=new GainNode(n,{gain:.72});t.connect(n.destination);const i=new wy(n),s=(V,te=.02,le=1)=>new Sy(n,{volume:Math.min(1,V),release:te,polyphony:le,steal:"none"}),r=s(on(-4)),a=s(on(-2)),o=s(1,.02,3),l=s(1),c=new GainNode(n,{gain:on(15)}),h=Array.from({length:10},()=>s(on(-8),.02,3)),u=Array.from({length:3},()=>s(on(-10),1.5)),f=s(1),d=(V,te)=>Array.from({length:V},()=>s(on(te),.05,3)),g={knock:d(4,0),run:d(6,-1)},_={break:Array.from({length:6},()=>s(on(-5),.05,2)),water:Array.from({length:8},()=>s(on(-9),.05,2))},v=(V,te,le=.05)=>Array.from({length:V},()=>s(on(te),le,3)),m={knock:v(8,-9),litter:v(5,-11),creak:v(6,-7),ripple:v(8,-9),swirl:v(5,-9),breath:v(5,-8),stone:v(8,-7)},x=s(0,.3),M=s(on(-5),.5),w=s(on(-9),.6),A=Array.from({length:6},()=>s(1,.35)),S=new AnalyserNode(n,{fftSize:1024}),p=s(1,.2),y=s(on(-2),.2),T=s(on(-6),.2),b=s(on(-12),.4);for(const V of[p,y,T,b])V.output.connect(t);const C=s(1,2.5),P=new BiquadFilterNode(n,{type:"lowpass",frequency:1200,Q:0}),L=new BiquadFilterNode(n,{type:"lowshelf",frequency:170,gain:-6}),N=new BiquadFilterNode(n,{type:"peaking",frequency:520,Q:.8,gain:3}),I=new GainNode(n,{gain:0});C.output.connect(P).connect(L).connect(N).connect(I).connect(t);for(const V of A)V.output.connect(S);S.connect(t);const z=new BiquadFilterNode(n,{type:"lowpass",frequency:22e3,Q:0}),O=new GainNode(n,{gain:1});i.output.connect(z).connect(O).connect(t);for(const V of[f,...Object.values(g).flat(),r,a,...u,...Object.values(_).flat(),...Object.values(m).flat(),M,w,x])V.output.connect(t);const q=new GainNode(n,{gain:1/6}),W=new WaveShaperNode(n,{curve:Float32Array.from({length:4097},(V,te)=>{const le=(te/2048-1)*6,Ce=Math.abs(le);return Ce<.3?le:Math.sign(le)*(.3+.3*Math.tanh((Ce-.3)/.3))})});for(const V of[...h,o])V.output.connect(q);return l.output.connect(c).connect(q),q.connect(W).connect(t),{song:i,pull:r,letGo:a,fly:o,roll:l,hits:h,hum:u,glass:_,hand:m,charge:M,field:w,rustle:x,voice:A,ear:S,skin:z,duck:O,out:t,finale:f,blow:g,after:C,room:P,bed:I,plunge:p,shards:y,under:T,rise:b}});let gc=null,vc=0;async function Cy(n){const{song:e,pull:t,letGo:i,fly:s,roll:r,hits:a,hum:o,glass:l,hand:c,charge:h,field:u,rustle:f}=Ye,d=[["bgm",_=>e.buffer=_],["mask_pull",_=>t.sound=_],["mask_release",_=>i.sound=_],["ball_fly2",_=>s.sound=_],["ball_roll",_=>r.sound=_],...a.map((_,v)=>[`collide/${v+1}`,m=>_.sound=m]),...o.map((_,v)=>[`light${v+1}`,m=>_.sound=m]),...Object.entries(l).flatMap(([_,v])=>v.map((m,x)=>[`glass/${_}${x+1}`,M=>m.sound=M])),...Object.entries(c).flatMap(([_,v])=>v.map((m,x)=>[`hand/${_}${x+1}`,M=>m.sound=M])),["glass/finale",_=>Ye.finale.sound=_],...Object.entries(Ye.blow).flatMap(([_,v])=>v.map((m,x)=>[`glass/${_}${x+1}`,M=>m.sound=M])),["after/hum",_=>Ye.after.sound=_],["water/splash",_=>Ye.plunge.sound=_],["water/shards",_=>Ye.shards.sound=_],["water/below",_=>Ye.under.sound=_],["water/gather",_=>Ye.rise.sound=_],["hand/charge",_=>h.sound=_],["hand/field",_=>u.sound=_],["hand/rustle",_=>f.sound=_]];let g=0;await Promise.all(d.map(async([_,v])=>{try{v(await Yd(Ye.core.context,Jd(_)))}catch(m){if(_==="bgm")throw m;console.warn(`no sound for ${_}`,m)}n(++g,d.length)}))}const Py=2.6;function Ly(n,e){for(let t=0;t<e;t++)Yd(Ye.core.context,Jd(`voice/${n+1}-${t+1}`)).then(i=>Ye.voice[t].sound=i).catch(i=>console.warn(`no voice for line ${t+1}`,i))}function tf(){const n=Ye.duck.gain,e=Ye.core.context.currentTime;n.cancelScheduledValues(e),n.setTargetAtTime(.4,e,.004),n.setTargetAtTime(1,e+.22,.28)}function Dy(n,e=!1){if(!e)for(const t of Ye.voice)t.stopAll();Ye.voice[n]?.trigger()}function Ny(n,e,t){const{after:i,room:s,bed:r,core:a}=Ye,o=a.context.currentTime,l=i.sound;n&&l&&i.cells.activeVoices.value===0?i.trigger({loop:!0,loopStart:.5,loopEnd:l.duration-.5}):!n&&i.cells.activeVoices.value>0&&i.stopAll();const c=Math.min(1,t*3);r.gain.setTargetAtTime(n?(.68+.22*e)*(1-.45*c):0,o,n?c>.1?.25:1.1:.2),s.frequency.setTargetAtTime(1500*7**e,o,.9)}const Iy=n=>{const e=Ye.voice[n]?.sound;return e?e.duration-Py:3.4},$o=new Float32Array(1024);function Uy(){Ye.ear.getFloatTimeDomainData($o);let n=0;for(const e of $o)n+=e*e;return Math.min(1,Math.sqrt(n/$o.length)*7)}async function Qd(n=0,e=0){await Ye.core.resume(),Ye.song.stop();const t=Ye.core.context.currentTime+.03,i=Ye.song.params.volume;i.cancelScheduledValues(0),e?i.setValueAtTime(.03,t).linearRampToValueAtTime(.3,t+e*.5).linearRampToValueAtTime(1,t+e):i.setValueAtTime(1,t),n<Ay&&Ye.song.start(t,n),gc=t,vc=n}function jd(){return gc===null?0:Math.max(vc,vc+Ye.core.time.heard-gc)}const nf=new Map;function bt(n,e=1,t=0){let i=Math.floor(Math.random()*(n.length-1));i>=(nf.get(n)??n.length)&&i++,nf.set(n,i),n[i].trigger({velocity:e,pitch:t})}function ca(n){n.cells.activeVoices.value===0&&n.trigger()}const Yt=`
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
`,ui=`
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
`,Fy=`
vec3 paint(vec3 d) { // backlit: hot behind her, deep violet at the edge of the picture
  float k = max(dot(d, uBack), 0.), a = atan(d.x, -d.z + 1e-4);
  float veil = fbm(d * vec3(2.1, 1.2, 2.1) + vec3(0., -uWorldTime * .025, uWorldTime * .012) + .8 * fbm(d * 3.3 + 7.)); float smoke = .45 + 1.1 * smoothstep(.28, .74, veil);
  vec3 c = vec3(.016, .010, .050) + vec3(.075, .046, .190) * smoothstep(-.7, .9, d.y) * smoke;
  c += (vec3(.17, .115, .36) * pow(k, 4.) + vec3(.34, .26, .58) * pow(k, 16.) + vec3(.40, .34, .52) * pow(k, 70.)) * (.62 + .38 * smoke);
  float shaft = .5 + .5 * sin(a * 9. + sin(a * 4. + uWorldTime * .05) * 2.); c += vec3(.40, .31, .66) * pow(shaft, 3.) * smoothstep(.05, .95, d.y) * (.35 + .65 * k);
  return c;
}
`;function fi(n){let e=n;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Oy=()=>new br(1,32,20),sf=Float32Array.from(Array.from({length:150},(n,e)=>{const t=1-(2*e+1)/150,i=Math.sqrt(1-t*t),s=e*2.39996323;return[Math.cos(s)*i,t,Math.sin(s)*i]}).flat()),ky=12,zy=9,By='600 %px "Gelasio", Georgia, serif',Yo="ABCDEFGHIJKLMNOPQRSTUVWXYZ,.:;?'-—",us=8,Ys=100,ru=n=>Math.min(1,Math.max(0,n)),hs=n=>{const e=ru(n);return e*e*(3-2*e)},rf=(n,e)=>Math.max(Math.exp(-(((Math.abs(n+.42)-5.65)/2.9)**4)-((e-8.7)/1.5)**4),.8*Math.exp(-(((n+1.1)/4.3)**4)-((e+2.9)/1.9)**4));function Gy(n,e,t,i,s=4400){const r=document.createElement("canvas");r.width=256,r.height=366;const a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0,256,366);const o=a.getImageData(0,0,256,366).data,l=fi(41),c=t.length/3,h=new Float64Array(c+1),u=n,f=e;for(let v=0;v<c;v++){const[m,x,M]=[t[v*3]*3,t[v*3+1]*3,t[v*3+2]*3],w=f[m+2]>.18&&u[m+2]>0&&u[m+1]>-13;h[v+1]=h[v]+(w?Math.abs((u[x]-u[m])*(u[M+1]-u[m+1])-(u[x+1]-u[m+1])*(u[M]-u[m]))*(1+7*rf((u[m]+u[x]+u[M])/3,(u[m+1]+u[x+1]+u[M+1])/3)):0)}const d=new Float32Array(s*3),g=new Float32Array(s),_=new Float32Array(s);for(let v=0,m=0;v<s&&m<s*40;m++){const x=l()*h[c];let M=0,w=c;for(;w-M>1;){const O=M+w>>1;h[O]<=x?M=O:w=O}const[A,S,p]=[t[M*3]*3,t[M*3+1]*3,t[M*3+2]*3];let y=l(),T=l();y+T>1&&(y=1-y,T=1-T);const b=[0,1,2].map(O=>u[A+O]+(u[S+O]-u[A+O])*y+(u[p+O]-u[A+O])*T),C=(Math.min(365,Math.max(0,Math.round((20-b[1])/40*366)))*256+Math.min(255,Math.max(0,Math.round((b[0]+14)/28*256))))*4,P=Math.abs(b[0]+.5)<11.5&&b[1]<17&&b[1]>-10,L=P?(.3*o[C]+.55*o[C+1]+.15*o[C+2])/255:.33,N=rf(b[0],b[1]),I=N+(1-N)*(.34+.72*Math.max(0,-.3*f[A]+.34*f[A+1]+.89*f[A+2])),z=ru((L*2.2-.26-.1*N)*I);l()>.05+.95*z||(d.set(b,v*3),_[v]=.95-.52*N+.25*z*(1-N),g[v++]=z)}return{at:d,light:g,size:_}}class Hy{constructor(e,t,i){this.heart=t,this.likeness=i;const s=document.createElement("canvas");s.width=s.height=1024;const r=s.getContext("2d"),a=1024/us,o=a*.7;r.font=By.replace("%",String(o));const l=x=>r.measureText(x).width/o,c=fi(5),h=3.05;this.lines=e.map((x,M)=>{const w=13+M*(e.length>4?3.9:5.2),A=new xt(new Vc(w-1.9,w+2.2,64),new $f({side:Gt}));return A.visible=!1,{text:x,radius:w,mesh:A,caught:!1,since:0,open:0,near:0,angle:c()*6.28,way:(M%2?-1:1)*(.16-M*.012),tilt:.2,phase:M*.22}});let u=0;this.lines.forEach((x,M)=>{const w=l(x.text)+.02*x.text.length,A=Math.max(1,Math.floor(2*Math.PI*x.radius/h/(w+1.6))),S=2*Math.PI/A;u=Math.max(u,w);for(let p=0;p<A;p++){let y=0;for(const T of x.text){const b=l(T)+.02;T!==" "&&this.letters.push({line:M,copy:p,x:y+b/2-w/2,ring:p*S+(y+b/2)/(w+1.6)*S}),y+=b}}}),this.widest=u;const f=this.letters.length,d=this.n=Math.max(f,i.light.length+this.letters.filter(x=>x.copy===0).length),g=new Float32Array(d);this.at=new Float32Array(d*3),this.form=new Float32Array(d*3),this.seed=Float32Array.from({length:d*3},c);let _=0;for(const x of this.lines)for(let M=0;this.letters.filter(A=>A.line===this.lines.indexOf(x)&&A.copy===M).length;M++)for(const A of x.text)A!==" "&&(g[_++]=Math.max(0,Yo.indexOf(A)));for(;_<d;_++)g[_]=Math.floor(c()*26);r.textAlign="center",r.textBaseline="alphabetic",r.fillStyle="#fff";for(let x=0;x<Yo.length;x++)r.fillText(Yo[x],(x%us+.5)*a,(Math.floor(x/us)+.5)*a+o*.34);const v=new Kf(s);v.flipY=!1,v.anisotropy=4;const m=new Et;m.setAttribute("position",new Ke(this.at,3).setUsage(Ra)),m.setAttribute("aForm",new Ke(this.form,3).setUsage(Ra)),m.setAttribute("aSign",new Ke(g,1)),this.points=new wr(m,new vt({transparent:!0,depthWrite:!1,blending:ws,uniforms:{uSigns:{value:v},uPixel:{value:800}},vertexShader:`attribute vec3 aForm; attribute float aSign; uniform float uPixel; varying float vA, vTurn; varying vec2 vSign; void main() { vec4 mv = viewMatrix * vec4(position, 1.); gl_Position = aForm.z < .004 ? vec4(0., 0., 3., 1.) : projectionMatrix * mv; gl_PointSize = clamp(aForm.x * ${(1/.7).toFixed(3)} * uPixel / -mv.z, 2., 400.); vA = aForm.z; vTurn = aForm.y; vSign = vec2(mod(aSign, ${us}.), floor(aSign / ${us}.)); }`,fragmentShader:`varying float vA, vTurn; varying vec2 vSign; uniform sampler2D uSigns; void main() { vec2 q = vec2(gl_PointCoord.x - .5, .5 - gl_PointCoord.y); float c = cos(vTurn), s = sin(vTurn); q = vec2(q.x * c - q.y * s, q.x * s + q.y * c); if (max(abs(q.x), abs(q.y)) > .49) discard; vec2 u = (vSign + vec2(q.x, -q.y) + .5) / ${us}.; float core = texture2D(uSigns, u).r, glow = textureLod(uSigns, u, 3.2).r; gl_FragColor = vec4((vec3(1.12, 1., 1.55) * core + vec3(.40, .25, 1.1) * glow * .32) * vA, 1.); }`})),this.points.frustumCulled=!1,this.points.renderOrder=6}heart;likeness;points;lines;letters=[];n;at;form;seed;widest;whole=-1;said=0;face=0;over=null;fit=1;voice=0;say=()=>{};length=()=>3.4;get reading(){return this.whole>=0}get free(){return this.reading?[]:this.lines.filter(e=>!e.caught).map(e=>e.mesh)}spot(e,t=2.2){const i=this.lines[e];return new U(Math.cos(t)*i.radius,Math.sin(t)*i.radius,0).applyMatrix4(i.mesh.matrixWorld)}pin(e,t){const i=this.lines.findIndex(r=>r.mesh===e),s=this.lines[i];!s||s.caught||this.reading||(s.caught=!0,s.since=t,this.lines.every(r=>r.caught)?this.gather(t):this.say(i,!1))}gather(e){if(!this.reading){this.whole=e,this.said=0;for(const t of this.lines)t.caught=!1,t.since=e}}begins(e){let t=2.6;for(let i=0;i<e;i++)t+=this.length(i)+.75;return t}right=new U;up=new U;to=new U;m=new lt;update(e,t,i,s){const{right:r,up:a,to:o,m:l,lines:c,at:h,form:u,seed:f}=this,d=this.whole<0?-1:e-this.whole,g=c.length,_=this.begins(g)+zy;if(d>_){this.whole=-1;for(const V of c)V.open=Math.min(V.open,1)}const v=this.whole>=0;v&&this.said<g&&d>=this.begins(this.said)&&this.say(this.said++,this.said>1),this.face=Math.min(1,Math.max(0,this.face+(v&&d<_-1.5?t/2.3:-t/1.8))),i.matrixWorld.extractBasis(r,a,o);const m=Math.tan(i.fov*Math.PI/360)*Ys,x=m*i.aspect,M=i.position,w=Math.min(2.9,x*1.8/this.widest),A=w*1.5,S=this.heart.clone().sub(M).normalize(),p=M.clone().addScaledVector(S,Ys/Math.max(.3,-S.dot(o))),y=this.fit=Math.min(1,x*(this.heart.distanceTo(M)/Ys)*.97/(c[g-1].radius+2));c.forEach((V,te)=>{V.caught&&e-V.since>ky&&(V.caught=!1);const le=v?d>this.begins(te)-.5&&d<_:V.caught;V.open=ru(V.open+(le?t/1.3:-t/1.6));const Ce=!v&&!V.caught&&this.over===V.mesh;V.near+=((Ce?1:0)-V.near)*(1-Math.exp(-t*7)),V.angle+=V.way*t*(1-.9*V.near);const $=V.tilt*Math.sin(e*.23+V.phase),se=V.tilt*Math.cos(e*.19+V.phase*1.7),ae=o.clone().addScaledVector(r,$).addScaledVector(a,se).normalize(),Me=a.clone().cross(ae).normalize(),B=ae.clone().cross(Me);V.mesh.matrixAutoUpdate=!1,l.makeBasis(Me.multiplyScalar(y),B.multiplyScalar(y),ae).setPosition(this.heart),V.mesh.matrix.copy(l),V.mesh.matrixWorld.copy(l)});const T=.16*Math.sin(e*.4),b=Math.cos(T),C=Math.sin(T),P=m*1.02/40,L=new U,N=new U,I=new U,z=c.map(V=>{const te=new U,le=new U,Ce=new U;return V.mesh.matrixWorld.extractBasis(te,le,Ce),[te,le]}),O=Math.max(...c.map(V=>hs(V.open))),q=-m*.3;let W=0;for(let V=0;V<this.n;V++){const te=f[V*3],le=f[V*3+1],Ce=f[V*3+2],$=this.letters[V],se=$?.copy===0;let ae=.9,Me=0,B=0;if($){const X=c[$.line],oe=hs((e-_e.chamber-.9-$.line*.28-te*.4)/1.7),Q=Math.PI/2-X.angle-$.ring,j=5+(X.radius-5)*oe,[de,pe]=z[$.line],Ne=Math.cos(Q),Re=Math.sin(Q);I.set(de.x*Ne+pe.x*Re,de.y*Ne+pe.y*Re,de.z*Ne+pe.z*Re),L.copy(this.heart).addScaledVector(I,j),Me=Math.atan2(I.dot(r),I.dot(a)),ae=3.05*y,B=oe*(.5+.1*Math.sin(e*.7+X.phase)+.75*X.near)*(1-.82*this.face),I.copy(L).sub(M),O>0&&I.dot(a)/Math.max(1,-I.dot(o))*Ys<q&&(B*=1-.88*O);const Xe=hs(X.open*1.5-.5*le);if(se){const Ze=-m*.36-($.line+(6-g)*.35)*A;I.copy(M).addScaledVector(o,-Ys).addScaledVector(r,$.x*w).addScaledVector(a,Ze);const ct=Math.sin(Xe*Math.PI)*(4+7*Ce);L.lerp(I,Xe).addScaledVector(a,ct*(te-.3)).addScaledVector(o,ct),Me*=1-Xe,ae+=(w-ae)*Xe;const ut=v&&this.said-1===$.line?.5*this.voice+.25:X.caught?.4*this.voice:0;B+=(1+ut-B)*Xe}else B*=1-hs(X.open*2)}else{const X=te*6.283+e*(.02+.03*le),oe=38+26*le**1.5;L.copy(this.heart).addScaledVector(r,Math.cos(X)*oe).addScaledVector(a,Math.sin(X)*oe*.92).addScaledVector(o,(Ce-.5)*30),Me=Ce*6.28+e*.1*(le-.5),ae=.6+.9*Ce,B=.07*hs((e-133-3*le)/3)*(.6+.4*Math.sin(e*.8+te*40))}if(!se&&this.face>0){const X=W++%this.likeness.light.length,oe=this.likeness.at,Q=oe[X*3]+1,j=oe[X*3+1]-3,de=oe[X*3+2]-6,pe=hs(this.face*1.7-.7*le),Ne=this.likeness.light[X];N.copy(p).addScaledVector(r,(Q*b+de*C)*P).addScaledVector(a,(j+.15*Math.sin(e*1.3))*P+m*.1).addScaledVector(o,(de*b-Q*C)*P);const Re=Math.sin(pe*Math.PI)*14;L.lerp(N,pe).addScaledVector(r,Re*(te-.5)).addScaledVector(o,Re*Ce),Me+=((Ce-.5)*.7-Me%6.283)*pe,ae+=(this.likeness.size[X]*P*1.2-ae)*pe,B+=((.03+.46*Ne**1.6)*(.92+.1*Math.sin(e*3+te*50))*(1+.55*this.voice)-B)*pe}else se||W++;L.toArray(h,V*3),u[V*3]=ae,u[V*3+1]=Me,u[V*3+2]=B}this.points.geometry.attributes.position.needsUpdate=this.points.geometry.attributes.aForm.needsUpdate=!0,this.points.material.uniforms.uPixel.value=s}}const af=[["IN EVERY AGE WE CARVED A FACE","TO HOLD THE THINGS WE CHOSE TO TRUST,","FROM PRIMAL ROOT TO POST-TECH GRACE —","SHE ROSE FROM US, RETURNS TO DUST.","AND IF YOU ASK WHAT FUTURES GLEAM:","ONLY THE SAME RETURNING DREAM."],["FROM PRIMAL ROOT TO POST-TECH LIGHT","WE SHAPED HER FACE TO LEAD OUR FLIGHT,","AND ALL THE FUTURES WE PURSUE","ARE VISIONS DREAMING US ANEW."],["WHAT COMES NEXT? THE STONE REPLIES:","ANOTHER FACE, ANOTHER RISE —","FOR EVERY AGE MUST DREAM HER TRUE,","THE OLDEST VISION, EVER NEW."]],Vy="https://www.facebook.com/events/1852794901530594/",Ko=new U(400,280,400);class Wy{group=new Mn;portrait;which=Math.floor(Math.random()*af.length);verse;near=!1;last=0;lamps=Array.from({length:12},()=>new at);touches=Array.from({length:5},()=>new at);marks=0;touch(e){this.touches[this.marks++%5].set(e.x,e.y,e.z,1)}wall;constructor(e,t,i,s){for(const a of[e,t])a.wrapS=a.wrapT=Vi,a.anisotropy=16;this.wall=new vt({uniforms:{uStone:{value:e},uSlope:{value:t},uLamps:{value:this.lamps},uTouch:{value:this.touches},uTime:{value:0},uShow:{value:1},uPoem:{value:0}},side:sn,vertexShader:"varying vec3 vP, vN; void main() { vP = position; vN = -normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vP, vN; uniform sampler2D uStone, uSlope; uniform vec4 uLamps[12], uTouch[5]; uniform float uTime, uShow, uPoem; ${Yt}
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
          gl_FragColor = vec4(col * uShow, 1.); }`.replace("SIZE_","vec3(400., 280., 400.)")});const r=new xt(new Ds(Ko.x,Ko.y,Ko.z),this.wall);i.colorSpace=ln,this.portrait=new xt(new br(8,64,48),new vt({uniforms:{uMap:{value:i},uTime:{value:0},uShow:{value:1},uSeen:{value:0}},vertexShader:"varying vec2 vUv; varying vec3 vN, vW; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec2 vUv; varying vec3 vN, vW; uniform sampler2D uMap; uniform float uTime, uShow, uSeen; ${Yt} void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); float f = pow(1. - max(dot(n, v), 0.), 2.6); vec3 smoke = mix(vec3(.05, .03, .12), vec3(.42, .32, .80), smoothstep(.3, .75, fbm(n * 1.6 + vec3(0., -uTime * .12, uTime * .05)))); vec2 q = vUv + (n.xy - v.xy) * .035; vec3 pic = texture2D(uMap, q).rgb; pic = mix(vec3(dot(pic, vec3(.3, .6, .1))) * vec3(.92, .82, 1.18), pic, .55); vec3 c = mix(smoke, pic * .85, uSeen * smoothstep(.0, .35, uSeen + fbm(n * 3.) - .5)) * (1.15 - .35 * f) + vec3(.55, .40, 1.15) * f * 1.5; vec3 h = normalize(normalize(vec3(-.35, .86, .5)) + v); c += vec3(.8, .75, 1.) * pow(max(dot(n, h), 0.), 120.) * 1.2; gl_FragColor = vec4(c * uShow, 1.); }`})),this.portrait.position.set(0,52,0),this.verse=new Hy(af[this.which],this.portrait.position,s),this.group.add(r,this.portrait,this.verse.points,...this.verse.lines.map(a=>a.mesh)),this.group.visible=!1}update(e,t,i){const s=Math.min(.05,Math.max(0,e-this.last)),r=this.verse;this.last=e;for(const h of this.touches)h.w*=Math.exp(-1.5*s);r.update(e,s,t,i);const a=this.portrait.position.y,o=Math.min(1,Math.max(0,(e-_e.chamber-1)/2)),l=r.face;this.lamps[0].set(0,a,0,(1.75+.12*Math.sin(e*.8))*(1-.55*l));for(let h=1;h<12;h++){const u=h*2.4+e*.12,f=26+5*(h%4);this.lamps[h].set(Math.cos(u)*f,a-8+14*Math.sin(u*1.7),Math.sin(u)*f,o*(.2+.22*l*(1+r.voice)))}this.portrait.lookAt(t.position),this.portrait.rotateX(-.36),this.portrait.rotateY(-1.06+.1*Math.sin(e*.3)),this.wall.uniforms.uTime.value=e;const c=this.portrait.material.uniforms;c.uTime.value=e,c.uSeen.value+=((this.near||e>146?1:0)-c.uSeen.value)*Math.min(1,s*1.6),this.portrait.scale.setScalar(Math.max(.001,(1-l*1.6)*r.fit)),this.wall.uniforms.uShow.value=1-.62*l}}const ep=`
uniform vec4 uLaced[6], uOut[6];
attribute vec3 aRest; attribute vec4 aInfo;
attribute float aShard; uniform highp sampler2D uPieces; varying vec2 vShard; uniform float uLid, uTime, uPixel;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI;
${Yt}
void main() {
  vO = normal; vec3 p = position; vR = aRest; vI = aInfo;
  float bust_ = step(.5, aInfo.z * 5.1) * step(aInfo.z * 5.1, 1.5);
  vec3 nn = normal;
  if (AGE == 0 && bust_ > .5 && aRest.z > 6.) { // the upper lid comes down over the eyeball, and the brow goes a little with it
    float sd = aRest.x > -.4 ? 1. : 0., ex = (aRest.x - mix(-4.35, 3.55, sd)) / 1.55, H = max(1. - pow(abs(ex), 2.8), 0.), yy = aRest.y - (1. - sd) * .07, w = smoothstep(20.12, 20.55, yy) * (1. - smoothstep(21.05, 22.9, yy)) * H; p.y -= 1.09 * uLid * w; p.z += .90 * uLid * w; nn = normalize(nn + vec3(0., -.35, 0.) * uLid * w); }
#if AGE == 1
  for (int i = 0; i < 6; i++) { if (uLaced[i].w < .01) continue; vec3 r = p - uLaced[i].xyz; float s = dot(r, uOut[i].xyz); r -= s * uOut[i].xyz; float l = length(r); if (l > 14. || s < -9.) continue; // a root is laced round it here: thin under the coil, round beyond it
    float waist = exp(-s * s / (s < 0. ? 15. : 6.)), knob = smoothstep(1.5, 3.4, s), want = mix(l, min(l, uOut[i].w * (.72 + .28 * smoothstep(0., 6., l))), waist * uLaced[i].w * smoothstep(14., 9., l)); want = mix(want, want * 1.10 + .5 * smoothstep(0., .8, l), knob * uLaced[i].w); p += r * (want / max(l, 1e-3) - 1.); }
#endif
  if (AGE == 2) { int k = int(aShard + .5); vec4 T = texelFetch(uPieces, ivec2(0, k), 0), Q = texelFetch(uPieces, ivec2(1, k), 0); p += 2. * cross(Q.xyz, cross(Q.xyz, p) + Q.w * p) + T.xyz; nn += 2. * cross(Q.xyz, cross(Q.xyz, nn) + Q.w * nn); vShard = vec2(aShard, T.w); } // every piece where physics/shell.ts has put it
  float dist = length((viewMatrix * modelMatrix * vec4(p, 1.)).xyz); if (abs(aInfo.z * 5.1 - 3.) < .45) p += normal * max(0., dist * uPixel * .75 - .17); // rings never get thinner than the picture can hold
  vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vWN = normalize(mat3(modelMatrix) * nn);
  vec4 mv = viewMatrix * w; vP = mv.xyz; vN = normalMatrix * nn;
  gl_Position = projectionMatrix * mv;
}`,qy=`
uniform float uSeam, uSea; uniform vec2 uRange;
const vec2 EYE_L = vec2(-6.2, 9.15), EYE_R = vec2(5.85, 8.75);
uniform vec4 uBass; uniform highp sampler2D uMap; varying vec2 vShard; uniform float uHeat, uShut, uLid, uCrack, uWhole; uniform float uMetal, uTime, uFlash, uAlpha, uCarved, uInner, uSeen, uField; uniform vec3 uHandLight; uniform vec2 uGaze; uniform vec3 uHandColor, uKey, uFill, uForestDim;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI; uniform float uWarm, uDusk, uSplit, uVein; uniform sampler2D uCap, uGrain, uCarve, uBehind, uSkin; uniform vec2 uScreen; uniform mat3 normalMatrix;
${Yt}
${ui}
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
  if (part == 4.) {
      // the casting is broken off at the neck
      float torn = vR.y + 14.5 + 4.5 * fbm3(vR * .28) + 1.2 * vnoise(vR * 1.3); torn += max(vR.z - 1., 0.) * 1.5; float cut_ = torn - 1.8 - 5. * (1. - smoothstep(.0, 1., uWhole)); if (cut_ < 0.) discard;
    }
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
    c += mix(vec3(.060, .034, .190), vec3(.42, .035, .060), uHeat) * smoothstep(.05, .34, -cut) * (.10 + .9 * uField) * (.6 + .4 * sin(uTime * 1.4 - length(vR - vec3(-.4, 3.4, 10.)) * .35)) * ao;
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
    c *= 1. + .45 * uField; c += vec3(1.7, .62, 1.10) * uField * smoothstep(.03, .32, -cut) * (.55 + .45 * sin(vR.y * .32 - uTime * 3.2)); /* she has seen the light: it wells up in the cuts */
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
    if (inner) { // the head within: the skin of the first release, seen from the front; at the sides it goes over into plain skin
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
      cover *= step(.001, uInner) * smoothstep(0., .4, uInner) * (vR.z > -4. ? smoothstep(.85, 1.25, length((vR.xy - vec2(-.2, -.6)) / vec2(5.4, 8.6))) : 1.) * (1. - smoothstep(6.6, 5.6, abs(vR.x + .2)) * smoothstep(-10.5, -9., vR.y) * smoothstep(1., 0., vR.y)); // it runs off her nose and mouth first, and none stands between her lips
    }
    if (metal || eye) { cover = 1.; vec3 hg = dnoise(vR * .8) * .30; vec3 hm = iv * normalize(n - normalMatrix * (hg - on * dot(hg, on))), wm = world(reflect(-wv, hm), .06 + haste); mc = vec3(.80, .74, .84) * wm / (1. + wm.b * .30) * mix(.25, 1., ao * vI.y); if (eye) mc *= .5; }
    vec3 c = mix(g, mc, cover); vec3 hl = uHandLight - vW; float hd = length(hl); c += uHandColor * (ggx(max(dot(wn, normalize(hl / hd + wv)), 0.), .16) * .030 + .05) / (1. + hd * hd * .0012);
    col = c;
  }
#endif
  { float vein = 1. - smoothstep(.0, .016, abs(fbm3(vR * .30 + 1.5 * vec3(vnoise(vR * .33 + 5.), vnoise(vR * .33 + 17.), vnoise(vR * .33 + 29.)) + 7.) - .47)); col += vec3(1.5, .95, 3.) * vein * uVein; }
#ifdef RANGE
  col += vec3(1.5, 1.0, 3.0) * exp(-abs(vW.y - uSea) * 1.1) * 1.3; // where she and her image touch
  { float x = vR.x + 1.5 * (vnoise(vR * vec3(.5, .55, .5)) - .5) + .5 * (vnoise(vR * 2.2) - .5), e = min(x - uRange.x, uRange.y - x); if (e < 0.) discard; col += vec3(1.7, 1.05, 3.4) * uSeam * exp(-e * 5.); if (!gl_FrontFacing) col = mix(col, vec3(.018, .009, .045), .9) + vec3(.5, .25, 1.1) * exp(-e * 1.6) * uSeam; }
#endif
  col += uFlash * vec3(.9, .82, 1.2) * (.25 + pow(1. - max(dot(n, v), 0.), 2.));
  
  if (uAlpha < .999 && h31(vec3(gl_FragCoord.xy, 1.)) > uAlpha) discard; // she gathers out of the light grain by grain
  gl_FragColor = vec4(col * alpha, alpha);
}`,zt={uAir:{value:null},uHaze:{value:0},uWorldTime:{value:0},uBack:{value:new U(0,0,-1)},uNight:{value:0}};function Xy(){const n=e=>({value:e});return{...zt,uMetal:n(0),uTime:n(0),uFlash:n(0),uAlpha:n(1),uCarved:n(.5),uGaze:{value:new ke},uCarve:{value:null},uSkin:{value:null},uInner:n(0),uSeen:n(1),uField:n(0),uPixel:n(.001),uLid:n(0),uShut:n(0),uHeat:n(0),uPieces:{value:null},uMap:{value:null},uWhole:n(1),uCap:{value:null},uWarm:n(0),uDusk:n(0),uVein:n(0),uSplit:n(1),uSeam:n(0),uSea:n(-999),uLaced:{value:Array.from({length:6},()=>new at)},uOut:{value:Array.from({length:6},()=>new at(1,0,0,2))},uGrain:{value:null},uCrack:n(0),uBass:{value:new at},uBehind:{value:null},uScreen:{value:new ke(1,1)},uHandLight:{value:new U(0,0,60)},uHandColor:{value:new He(0,0,0)},uKey:{value:new He(3.1,2.7,4.6)},uFill:{value:new He(.9,1,2.6)},uForestDim:{value:new He(1,1,1)}}}const Zo=0,Ma=1,of=2,lf=3;function cf(...n){return tp(n,Xy())}function $y(n,...e){return e.map(t=>tp([t],{...n.uniforms,uRange:{value:new ke}},{RANGE:1})[0])}function Yy(n){return new vt({defines:{AGE:Ma},uniforms:n.uniforms,transparent:!0,colorWrite:!1,depthFunc:fr,side:Gt,vertexShader:ep.replace(/}\s*$/," gl_Position.z = gl_Position.w * .999999; }"),fragmentShader:"void main() { gl_FragColor = vec4(0.); }"})}function tp(n,e,t={}){return n.map(i=>new vt({defines:{AGE:i,...t},vertexShader:ep,fragmentShader:qy,uniforms:e,blending:wc,blendSrc:wa,blendDst:hr,blendSrcAlpha:wa,blendDstAlpha:hr,transparent:!0,depthWrite:!0,side:Gt}))}const Bt=-35,qa=`
uniform float uNight;
vec3 night(vec3 d) { float k = max(dot(d, uBack), 0.), veil = .5 + .8 * air_(d).a; float h = exp(-abs(d.y - .02) * 9.); return vec3(.0025, .002, .007) + uNight * (vec3(.030, .023, .075) + vec3(.13, .10, .27) * pow(k, 10.)) * h * veil; }
vec3 deep(vec3 d) { float k = max(dot(d, uBack), 0.); return haze(d) * mix(vec3(.20, .17, .25), vec3(1.02, .98, 1.), smoothstep(.78, .995, k)); }
vec3 air(vec3 d) { return mix(night(d), deep(d), uHaze); }`,np=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};class Ky{pos=[];nor=[];uv=[];idx=[];stand=[];at=[0,0,0];tube(e,t,i,s,r){const a=this.pos.length/3,o=new U(1,0,.2);for(let l=0;l<=t;l++){const c=l/t,[h,u,f,d]=e(c),g=e(Math.max(0,c-.012)),_=e(c+.012),v=new U(_[0]-g[0],_[1]-g[1],_[2]-g[2]).normalize(),m=o.addScaledVector(v,-o.dot(v)).normalize(),x=v.clone().cross(m);for(let M=0;M<=i;M++){const w=M%i/i*Math.PI*2,A=d*(1+s*(Math.sin(w*2+c*9+r)*.5+Math.sin(w*3-c*15+r*2)*.35+Math.sin(c*40+r)*.2)),S=o.clone().multiplyScalar(Math.cos(w)).addScaledVector(x,Math.sin(w));this.pos.push(h+S.x*A,u+S.y*A,f+S.z*A),this.nor.push(S.x,S.y,S.z),this.uv.push(M/i*Math.max(1,Math.round(d/3.2)),l/t*11+r),this.stand.push(...this.at)}}for(let l=0;l<t;l++)for(let c=0;c<i;c++){const h=a+l*(i+1)+c,u=h+i+1;this.idx.push(h,h+1,u,u,h+1,u+1)}}parts=[];sorted(){return this.parts.map(([t,i],s)=>({far:i,own:this.idx.slice(t,this.parts[s+1]?.[0])})).sort((t,i)=>t.far-i.far).flatMap(t=>t.own)}done(){const e=new Et;return e.setAttribute("position",new ot(this.pos,3)),e.setAttribute("normal",new ot(this.nor,3)),e.setAttribute("uv",new ot(this.uv,2)),e.setAttribute("aStand",new ot(this.stand,3)),e.setIndex(this.sorted()),e.computeVertexNormals(),e}}function*Zy(){const n=new Ky,e=np(7),t=function*(i,s,r){const a=Math.hypot(i,s-110),o=a>420,l=Math.sign(i),c=26,h=(e()-.5)*2.4;n.at=[i,s,r+24],n.parts.push([n.idx.length,a]);for(let u=0;u<c;u++){const f=u/c*6.283+e()*.5,d=u%5===0?.25:1,g=r*(.09+.17*e()**1.5),_=e()*6,v=e()*6,m=e(),x=330+90*e(),M=.8+.5*e(),w=e()**2;yield,n.tube(A=>{const S=Bt-14+x*A**2.1,p=Math.max(0,S-Bt),y=1+(.9+1.3*w)*M*Math.exp(-p/19)+.5*Math.exp(-p/90),T=Math.max(0,p-110)/200,b=f+h*A+.4*Math.sin(A*7+_),C=r*.62*d*y*(1+.9*T*T);return[i+Math.cos(b)*C+5*Math.sin(p*.02+v)-l*T*T*(30+60*m),S,s+Math.sin(b)*C+5*Math.sin(p*.017+_),g*(1-.45*A)*(1+.25*Math.exp(-p/30))]},o?30:46,o?6:8,.13,u*1.7+i)}for(let u=0;u<9;u++){const f=i-l*r*(.4+2.2*e()),d=s+(e()-.5)*r*5,g=.5+1.3*e()*e(),_=e()*6,v=e()<.6?Bt-4:Bt+20+90*e();n.at=[f,d,24],n.tube(m=>{const x=v+(300-v)*m;return[f+3*Math.sin(x*.03+_),x,d+3*Math.cos(x*.024+_),g*(.7+.8*m)]},26,5,.1,u)}};for(let i=0;i<9;i++)for(const s of[-1,1]){const r=300-i*122+(e()-.5)*46;yield*t(s*(128+e()*26+Math.max(0,i-5)*-7),r,25+12*e()),i>1&&(yield*t(s*(250+e()*90),r-60,32+14*e()))}return yield,n.done()}const Jo=640;function uf(n){const e=new Et,t=new Float32Array(Jo*4*4),i=np(3),s=new Float32Array(Jo*4);for(let o=0;o<t.length;o++)t[o]=i();for(let o=0;o<s.length;o++)s[o]=o%4;e.setAttribute("position",new Ke(new Float32Array(Jo*12),3)),e.setAttribute("aSeed",new Ke(t,4)),e.setAttribute("aWho",new Ke(s,1));const r=new vt({transparent:!0,depthWrite:!1,uniforms:{...zt,uTime:{value:0},uPixel:{value:800},uDrop:{value:Array.from({length:4},()=>new at(0,0,-99,0))}},vertexShader:`attribute vec4 aSeed; attribute float aWho; uniform float uTime, uPixel; uniform vec4 uDrop[4]; varying float vA; void main() {${n?" vec4 d = uDrop[int(aWho + .5)]; float e = uTime - d.z - aSeed.w * .10, f = abs(d.w), s_ = sign(d.w); vec3 v = vec3(s_ * (16. + 44. * aSeed.x * aSeed.x), 20. * (aSeed.y - .25), 30. * (aSeed.z - .4)) * (.5 + .7 * f); vec3 p = vec3(d.x + s_ * 7. + 5. * (aSeed.w - .5), d.y + (aSeed.y - .45) * 40., 2. + 10. * aSeed.z) + v * (e + .02) - vec3(0., 26. * e * e, 0.); vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = (.20 + .95 * pow(fract(aSeed.x * 17.3 + aSeed.y * 5.), 6.)) * step(fract(aSeed.z * 31.), .22 + .4 * f); gl_PointSize = clamp(s * uPixel / -mv.z, 0., 14.); vA = step(0., e) * step(LEVEL_, p.y) * step(.02, f) * step(.01, s) * smoothstep(1.7, 1.2, e) * clamp(s * uPixel / -mv.z, .25, 1.); } void unused() {".replace("LEVEL_",Bt.toFixed(1)):""} vec4 d = uDrop[int(aWho + .5)]; float e = uTime - d.z - aSeed.w * .07, a = aSeed.x * 6.2832, pow_ = d.w * (.45 + .75 * aSeed.y * aSeed.y); vec3 v = vec3(cos(a) * (9. + 13. * aSeed.z), 52. * (.35 + .65 * aSeed.w), sin(a) * (9. + 13. * aSeed.z)) * pow_; vec3 p = vec3(d.x, ${Bt.toFixed(1)}, d.y) + vec3(cos(a), 0., sin(a)) * (4. + 5. * d.w) + v * e - vec3(0., 34. * e * e, 0.); vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = (.22 + 1.15 * pow(aSeed.z, 4.)); gl_PointSize = clamp(s * uPixel / -mv.z, 1., 14.); vA = step(0., e) * step(${Bt.toFixed(1)}, p.y) * step(.02, d.w) * clamp(s * uPixel / -mv.z, .25, 1.); }`,fragmentShader:`varying float vA; ${Yt} ${ui} ${qa} void main() { vec2 q = (gl_PointCoord - .5) * 2.; float r = dot(q, q); if (r > 1. || vA < .01) discard; vec3 n = vec3(q.x, -q.y, sqrt(1. - r)); float k = pow(max(dot(n, normalize(vec3(-.5, .7, .5))), 0.), 12.); vec3 c = mix(vec3(.05, .04, .11), vec3(.55, .45, .85), pow(1. - n.z, 1.5)) * (.6 + .8 * uHaze) + vec3(2.6, 2.4, 3.2) * k; gl_FragColor = vec4(c, vA * smoothstep(1., .8, r)); }`}),a=new wr(e,r);return a.frustumCulled=!1,a.renderOrder=5,a}class Jy{drops=uf(!1);crown=new xt(new Bc(1,1,1,144,20,!0).translate(0,.5,0),new vt({transparent:!0,depthWrite:!1,side:Gt,uniforms:{...zt,uE:{value:-1}},vertexShader:`uniform float uE; varying vec3 vW; varying float vH, vEdge; ${Yt} vec3 at(float a, float h) { float k = clamp(uE / .62, 0., 1.), up = sin(3.1416 * pow(k, .62)), n = .45 + .9 * vnoise(vec3(cos(a) * 3.2, sin(a) * 3.2, 2.)) + .45 * vnoise(vec3(cos(a) * 11., sin(a) * 11., uE * 3.)), H = 23. * up * n, r = 13. + 26. * uE + h * h * (5. + 11. * k); return vec3(cos(a) * r, ${Bt.toFixed(1)} - .5 + H * h, sin(a) * r - 4.); }
      void main() { float a = atan(position.z, position.x); vec3 p = at(a, position.y); vW = p; vH = position.y; vEdge = vnoise(vec3(cos(a) * 14., sin(a) * 14., position.y * 5. - uE * 9.)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform float uE; varying vec3 vW; varying float vH, vEdge; ${Yt} ${ui} void main() { float k = clamp(uE / .62, 0., 1.); if (vEdge < smoothstep(.45, 1., vH) * .62 + k * k * .75 - .12) discard; vec3 v = normalize(cameraPosition - vW), n = normalize(cross(dFdx(vW), dFdy(vW))); if (dot(n, v) < 0.) n = -n; n = normalize(n + .55 * (vec3(vnoise(vW * .5), vnoise(vW * .5 + 9.), vnoise(vW * .5 + 17.)) - .5)); float f = .06 + .94 * pow(1. - max(dot(n, v), 0.), 4.); vec3 c = world(reflect(-v, n), .06) * (.25 + f) + vec3(1.8, 1.6, 2.4) * pow(max(dot(n, normalize(normalize(vec3(-.5, .7, .5)) + v)), 0.), 40.) * .6 + vec3(.20, .15, .36) * .5; gl_FragColor = vec4(c, (.30 + .55 * f + .25 * vH) * (1. - k * .6)); }`}));spray=uf(!0);pillars(e){const t=this.giants.geometry;t.setDrawRange(0,this.plain?Math.floor(t.index.count*e/3)*3:1/0)}plain=!1;group=new Mn;water;giants;mirror=new Qt(4,4,{type:hn,samples:2});eye=new _n;constructor(e,t,i){this.giants=new xt(i,new vt({side:Gt,uniforms:{...zt,uMap:{value:e},uSlope:{value:t}},vertexShader:"attribute vec3 aStand; varying vec3 vW, vN; varying vec2 vUv; varying float vClear; void main() { vec2 a = cameraPosition.xz, d = -a; float l = length(d), k = dot(aStand.xy - a, d) / (l * l); vClear = k > 1. - 30. / l || k < -.2 ? 99. : length(aStand.xy - a - d * max(k, 0.)) - aStand.z; /* whole roots give way when they come between the lens and her */ vW = position; vN = normal; vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vW, vN; varying vec2 vUv; uniform sampler2D uMap, uSlope; varying float vClear; ${Yt} ${ui} ${qa}
        void main() {
          vec3 V = vW - cameraPosition; float dist = length(V); V /= dist; if (dist < 90. && vnoise(vW * .16) > (dist - 28.) / 62.) discard; if (vClear < 5. && vClear < 5. * vnoise(vW * .16)) discard; vec3 n = normalize(vN); if (dot(n, V) > 0.) n = -n;
          vec3 dx = dFdx(vW), dy = dFdy(vW); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 a = cross(dy, n), b = cross(n, dx), T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float q = max(dot(T, T), dot(B, B)); vec3 s = texture2D(uSlope, vUv).xyz * 2. - 1.; if (q > 1e-14) n = normalize(n + (T * s.x + B * s.y) * inversesqrt(q) * 2.6 * (1. - smoothstep(250., 700., dist)));
          vec3 al = pow(texture2D(uMap, vUv).rgb, vec3(1.6)); al = mix(vec3(dot(al, vec3(.33))), al, .4) * 1.25; float h = vW.y - (${Bt.toFixed(1)}); float wet = exp(-max(h, 0.) / 13.); al *= mix(1., .35, wet); float ao = mix(.45, 1., smoothstep(0., 60., h)) * mix(1., .55 + .45 * smoothstep(-.4, .6, n.y + dot(n, -V)), .8);
          float day = uHaze, rim = pow(1. - max(dot(n, -V), 0.), 2.6);
          vec3 back = normalize(vec3(uBack.x, .25, uBack.z)); float graze = pow(max(dot(n, back) * .5 + .5, 0.), 3.);
          vec3 key = normalize(vec3(-.55, .75, .35)); vec3 L = mix(vec3(.10, .085, .21), vec3(.36, .27, .74), day) * (.35 + .65 * n.y * .5 + .3) + mix(vec3(.60, .54, 1.05), vec3(1.0, .82, 1.55), day) * max(dot(n, key), 0.) * .8 + vec3(1.1, .85, 1.9) * graze * mix(.5, 1.2, day);
          vec3 c = al * L * ao + (rim * .20 + pow(max(dot(reflect(V, n), back), 0.), mix(14., 40., wet)) * (.10 + .5 * wet)) * mix(vec3(.18, .15, .36), vec3(.75, .6, 1.25), day) * ao;
          float f = 1. - exp(-pow(dist / mix(620., 640., uHaze), 1.6)); f = max(f, (1. - exp(-dist / 260.)) * exp(-max(h, 0.) / 20.) * .42); // mist lies on the water
          gl_FragColor = vec4(mix(c, air(normalize(vec3(V.x, V.y, V.z))), clamp(f, 0., 1.)), 1.); }`})),this.giants.frustumCulled=!1;const s=new zc(1500,96);s.rotateX(-Math.PI/2),this.water=new xt(s,new vt({side:Gt,uniforms:{...zt,uMirror:{value:this.mirror.texture},uMat:{value:new lt},uDrop:{value:Array.from({length:8},()=>new at(0,0,-99,0))},uTime:{value:0},uStill:{value:0},uDeep:{value:0}},vertexShader:"varying vec3 vW; varying vec4 vM; uniform mat4 uMat; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vM = uMat * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW; varying vec4 vM; uniform sampler2D uMirror; uniform vec4 uDrop[8]; uniform float uTime, uStill, uDeep; ${Yt} ${ui} ${qa}
        float wave(vec2 p) { float h = 0.; if (dot(p, p) > 90000.) return h; for (int i = 0; i < 8; i++) { float e = uTime - uDrop[i].z; if (e < 0. || e > 9.) continue; float r = length(p - uDrop[i].xy), x = r - 34. * e - 2.; h += uDrop[i].w * 1.25 * exp(-x * x / (50. + 60. * e)) * cos(x * .62) * exp(-e * .42) / (1. + r * .008); } return h; }
        void main() {
          vec3 V = vW - cameraPosition; float dist = length(V); V /= dist; vec2 p = vW.xz; float calm = 1. / (1. + dist * .004);
          const float E = .35; float h0 = wave(p); vec2 g = vec2(wave(p + vec2(E, 0.)) - h0, wave(p + vec2(0., E)) - h0) / E;
          vec3 q = vec3(p.x * .055, uTime * .16, p.y * .055); g += (dnoise(q).xz * .030 + dnoise(q * vec3(3.7, 1.7, 3.7) + 9.).xz * .016) * calm * (1. - .72 * uStill);
          vec3 n = normalize(vec3(-g.x, 1., -g.y)); float nv = max(dot(n, -V), 0.02);
          vec2 m = vM.xy / vM.w * .5 + .5; vec3 vn = mat3(viewMatrix) * vec3(n.x, 0., n.z); vec2 o = vec2(vn.x, vn.y - vn.z * .6) * .55 * (1. - .62 * uStill) / (1. + dist * .002);
          vec3 r = vec3(0.); float ws = 0.; for (int i = -3; i <= 3; i++) { float w = exp(-float(i * i) * .22); r += min(texture2D(uMirror, clamp(m + o + vec2(0., float(i) * .0028 * (.4 + dist * .004)), .002, .998)).rgb, vec3(12.)) * w; ws += w; } r /= ws;
          float fr = .02 + .98 * pow(1. - nv, 5.); fr = mix(mix(.17, .85, pow(fr, .85)), .92, uStill * .85); // blacker and brighter than water: a mirror of ink
          vec3 c = vec3(.004, .003, .012) + r * fr * vec3(.86, .84, .98);
          { vec2 s = p + g * 60.; float r = length(s), ray = .7 + .5 * vnoise(vec3(atan(s.y, s.x) * 3., uTime * 1.5, r * .05)); c += vec3(.62, .40, 1.45) * uDeep * (exp(-r * r / 260.) * 1.5 + exp(-r / 26.) * .55 * ray); }
          vec3 R = reflect(V, n); c += world(R, .1) * .05 * length(g) * 3.;
          float f = 1. - exp(-pow(dist / 900., 2.4)); vec3 hd = normalize(vec3(V.x, max(V.y, 0.) + .004, V.z)); gl_FragColor = vec4(mix(c, air(hd), clamp(f, 0., 1.)), 1.); }`})),this.water.position.y=Bt,this.water.renderOrder=-4,this.water.frustumCulled=!1,this.crown.frustumCulled=!1,this.crown.visible=!1,this.crown.renderOrder=4,this.group.add(this.crown),this.group.add(this.drops,this.spray,this.water,this.giants)}touches=[];touch(e,t,i,s){this.touches.push([e,s,t,i]),this.touches.length>10&&this.touches.shift()}resize(e,t){const i=this.plain?.28:.5;this.mirror.setSize(Math.ceil(e*i),Math.ceil(t*i))}reflect(e){const t=this.eye;t.position.copy(e.position),t.position.y=2*Bt-t.position.y;const i=new U(0,0,-1).applyQuaternion(e.quaternion),s=new U(0,1,0).applyQuaternion(e.quaternion);i.y*=-1,s.y*=-1,t.up.copy(s),t.lookAt(t.position.clone().add(i)),t.updateMatrixWorld(),t.projectionMatrix.copy(e.projectionMatrix),t.near=e.near,t.far=e.far,this.water.material.uniforms.uMat.value.copy(t.projectionMatrix).multiply(t.matrixWorldInverse);const r=new Dn(new U(0,1,0),-Bt+.05).applyMatrix4(t.matrixWorldInverse),a=new at(r.normal.x,r.normal.y,r.normal.z,r.constant),o=t.projectionMatrix.elements,l=new at((Math.sign(a.x)+o[8])/o[0],(Math.sign(a.y)+o[9])/o[5],-1,(1+o[10])/o[14]);a.multiplyScalar(2/a.dot(l)),o[2]=a.x,o[6]=a.y,o[10]=a.z+1,o[14]=a.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}set(e,t,i,s,r){const a=this.water.material.uniforms,o=[];for(const[d,g,_,v]of r)o.push([d,.1+.1*v,g,_]);o.push(...this.touches),a.uTime.value=e;for(let d=25;d<34;d++)(d<26||d>29)&&o.push([.07+d*480/127,.42,0]);for(const d of i)o.push([d[0]+.06,.45+.6*Math.abs(d[1]),d[2]??13*d[1]]);const l=this.drops.material.uniforms,c=i.filter(d=>d[0]+.05<=e&&e-d[0]<3).slice(-4);l.uTime.value=e,l.uPixel.value=t,l.uDrop.value.forEach((d,g)=>{const _=c[g];_?d.set(_[2]??13*_[1],0,_[0]+.05,.35+.75*Math.abs(_[1])):d.set(0,0,-99,0)});const h=this.spray.material.uniforms,u=s.filter(d=>d.at<=e&&e-d.at<2.2).slice(-4);h.uTime.value=e,h.uPixel.value=t,h.uDrop.value.forEach((d,g)=>{const _=u[g];_?d.set(_.x*.4,1+_.y,_.at,_.force):d.set(0,0,-99,0)});const f=o.filter(d=>d[0]<=e&&e-d[0]<9).sort((d,g)=>g[0]-d[0]).slice(0,8);a.uDrop.value.forEach((d,g)=>{const _=f[g];_?d.set(_[2],_[3]??0,_[0],_[1]):d.set(0,0,-99,0)})}}function Qy(n,e){const t=new ke(0,0),i=new Im,s=new Dn,r=new U,a=new lt,o=new Map;let l=!1,c=!1,h=0,u=!1,f=!1,d=0,g=0;const _=E=>{t.set(E.clientX/innerWidth*2-1,-(E.clientY/innerHeight)*2+1),i.setFromCamera(t,n.camera)},v=()=>n.time<_e.soften,m=()=>n.time>=_e.soften&&n.time<_e.glass,x=()=>n.time>=_e.chamber,{pull:M,letGo:w,fly:A,hum:S,hits:p,roll:y,glass:T,hand:b,field:C,rustle:P}=Ye,{skin:L,blow:N}=Ye;let I=0,z=-1,O=0,q=0,W=0,V=-9;const te=()=>{const E=n.camera.position.clone().sub(n.mask.position).normalize();if(s.setFromNormalAndCoplanarPoint(E,n.mask.position.clone().addScaledVector(E,10)),!c){a.copy(n.mask.matrixWorld).invert();const F=i.ray.intersectPlane(s,r)!==null&&n.springs.unhook(r.clone().applyMatrix4(a),7),ne=F?null:n.meets(i);if(!ne&&!F)return;c=!0,ne&&n.springs.grab(ne.clone().applyMatrix4(a)),ca(M),I=0,e.style.cursor="grabbing"}if(i.ray.intersectPlane(s,r)){const F=n.springs.grip,ne=Math.hypot(r.x-n.mask.position.x-F.x,r.y-n.mask.position.y-F.y),ee=gt((ne-10)/20);s.setFromNormalAndCoplanarPoint(E,n.mask.position.clone().addScaledVector(E,10+26*ee*ee*(3-2*ee)))}i.ray.intersectPlane(s,r)&&n.springs.drag(r.clone().applyMatrix4(a.copy(n.mask.matrixWorld).invert()));{const F=[.5,.75,.95].filter(ne=>n.springs.tension>ne).length;F>I&&(M.stopAll(),M.trigger({velocity:.55+.12*F,pitch:2*F-3}),bt(b.creak,.25+.15*F,-9+F)),I=F}},le=()=>{if(c){const E=n.springs,F=E.grip.x+E.lean.x,ne=E.grip.y+E.lean.y,ee=h<6&&E.hooks.length>0;M.stopAll(),m()&&E.hooks.length<6&&((F+.4)/17)**2+((ne-3.4)/33)**2>1&&E.tension>.3?(E.hang(),bt(b.litter,.7,-2),bt(b.creak,.45,3),n.forest.brush(i.ray.direction,B.set(-E.lean.x,-E.lean.y).normalize().multiplyScalar(5),n.time,!1)):(E.release(),ee?(z=.15,n.vines.loosen(),bt(b.creak,.6,5)):ca(w))}c=l=!1,e.style.cursor=""},Ce=E=>{n.swarm.scatter(E),A.trigger()},$=()=>n.time>=_e.handLight&&n.time<_e.flake+2.6,se=()=>{const E=n.meets(i);if(E&&(a.copy(n.mask.matrixWorld).invert(),n.shell.strike(E.applyMatrix4(a),i.ray.direction.clone().transformDirection(a))&&n.shell.burstAt<0)){const F=n.shell.strained,ne=Math.random()-.5;bt(N.knock,.8+.2*F,2*ne),bt(N.run,.35+.65*F,1.5*ne)}},ae=new ke,Me=new ke,B=new ke,X=new U,oe=new Dn(new U(0,1,0),-Bt),Q=new Ti(new U(-200,-140,-200),new U(200,140,200));let j=0,de=-9,pe=0,Ne=0,Re=0,Xe=0,Ze=0,ct=0,ut=0,yt=0;const ht=(E,F)=>j-E>F,St=()=>n.time>=_e.glass+1&&n.time<_e.chamber,G=E=>{B.set((t.x-ae.x)*n.camera.aspect,t.y-ae.y);const F=B.length();if(F<E)return null;const ne=F/Math.max(.016,j-pe);return ae.copy(t),pe=j,ne},we=()=>{if(!ht(Ne,.2))return;const E=G(.05);if(E===null||E<.2)return;const F=Math.min(1,E/3);if(Ne=j,m()){n.forest.brush(i.ray.direction,B.normalize().multiplyScalar(1.4+2.2*F),n.time,!1),F>.15&&ht(Re,1.5+Math.random())&&(Re=j,bt(b.creak,.35+.5*F,-11+4*Math.random())),ht(yt,5)&&(yt=j,bt(b.breath,.55,-7+2*Math.random()));return}n.forest.brush(i.ray.direction,B.normalize().multiplyScalar(2.5+9*F),n.time),F>.3&&ht(Xe,.45+.5*Math.random())&&(Xe=j,bt(b.knock,.3+.7*F,-3+5*Math.random())),F>.45&&ht(Re,2.6)&&(Re=j,bt(b.creak,.3+.5*F,-3+4*Math.random())),F>.5&&ht(Ze,1.8)&&(Ze=j,bt(b.litter,.4+.6*F,-2+4*Math.random()))},Ie=(E,F=0)=>{!i.ray.intersectPlane(oe,X)||X.length()>420||(n.lake.touch(n.time,X.x,X.z,E),E>.3&&n.breakImage(),F>2.4&&ht(Re,.7)?(Re=Ne=j,bt(b.swirl,Math.min(1,F/6))):ht(Ne,.13)&&(Ne=j,bt(b.ripple,Math.min(1,.35+E),-4+8*Math.random())))},it=()=>{G(.09)===null||!i.ray.intersectBox(Q,X)||(n.chamber.touch(X),ht(Ne,.24)&&(Ne=j,bt(b.stone,.2+.2*Math.random(),-4+5*Math.random())))};e.addEventListener("pointerdown",E=>{if(e.setPointerCapture(E.pointerId),o.set(E.pointerId,{x:E.clientX,y:E.clientY}),_(E),n.handSeen=Math.max(n.handSeen,.5),h=0,o.size===2){const[F,ne]=[...o.values()];g=Math.hypot(F.x-ne.x,F.y-ne.y),le();return}E.button===0&&(l=!0,m()?te():$()&&n.meets(i)?se():St()?Ie(.55):v()&&(W=E.timeStamp))}),e.addEventListener("pointermove",E=>{const F=o.get(E.pointerId),ne=F?E.clientX-F.x:0,ee=F?E.clientY-F.y:0;if(F&&(F.x=E.clientX,F.y=E.clientY,h+=Math.abs(ne)+Math.abs(ee)),o.size===2){const[me,ve]=[...o.values()],ie=Math.hypot(me.x-ve.x,me.y-ve.y);pt((ie-g)*.006),g=ie;return}_(E),u=!0,l&&x()&&(n.look.angle-=ne*.0042,n.look.tilt=gt(n.look.tilt+ee*.0035,-1.25,1.25))});const fe=E=>{if(o.delete(E.pointerId),l&&v()&&ut<.2&&E.timeStamp-W<220&&E.type==="pointerup"&&(Ce(E.timeStamp-V<420),V=E.timeStamp),l&&x()&&h<6){const F=i.intersectObjects(n.chamber.verse.free,!1)[0];F?n.chamber.verse.pin(F.object,n.time):i.intersectObject(n.chamber.portrait,!1)[0]&&window.open(Vy,"_blank","noopener")}le()};e.addEventListener("pointerup",fe),e.addEventListener("pointercancel",fe),e.addEventListener("pointerleave",()=>{u=!1,l||(f=!1)});const pt=E=>{x()?n.look.far=gt(n.look.far*(1-E*.6),24,150):n.lean=gt(n.lean+E*.35)};e.addEventListener("wheel",E=>{E.preventDefault(),pt(-Math.sign(E.deltaY)*Math.min(.3,Math.abs(E.deltaY)*.0022))},{passive:!1}),window.addEventListener("keydown",E=>{E.key==="ArrowLeft"&&(n.turn=-1),E.key==="ArrowRight"&&(n.turn=1)});let Ue=0;n.swarm.onHit=E=>{const F=performance.now();if(E<.16||F-Ue<55+90*(1-E))return;Ue=F,p[Math.floor(Math.random()*p.length)].trigger({velocity:.35+.65*E})},n.vines.onTight=()=>{bt(b.creak,.9,-7),bt(b.knock,.45,-9)},n.onDip=()=>{tf(),Ye.plunge.trigger(),setTimeout(()=>Ye.under.trigger(),290)},n.onGather=()=>Ye.rise.trigger(),n.onWin=(E,F)=>{const ne=F?.9:.4;E===0?(bt(b.stone,ne,-8),bt(b.knock,.6*ne,-8)):E===2?(w.stopAll(),w.trigger({velocity:.55*ne,pitch:-4})):bt(b.breath,ne,0)},n.swarm.onRoll=()=>ca(y),n.swarm.magnet.onPluck=E=>{const F=performance.now();F-q<45||(q=F,p[Math.floor(Math.random()*p.length)].trigger({velocity:.22,pitch:5+Math.min(9,E*.2)}))};let Ve=0;n.swarm.magnet.onHome=(E,F,ne)=>{{const ee=performance.now();E>.35&&ee-Ve>110&&(Ve=ee,bt(b.knock,.5+.5*E,-11))}n.struck=Math.min(1,n.struck+.12*E),n.shove(-F*.12*E,-(ne-3)*.04*E,-5.5*E)},n.shell.onBurst=()=>{tf(),Ye.finale.trigger(),setTimeout(()=>Ye.shards.trigger(),1350)},n.shell.onBreak=E=>{E&&bt(T.break,Math.min(1,.45+E*.08))},n.chamber.verse.say=Dy,n.chamber.verse.length=Iy;let D=0;return n.shell.onSplash=E=>{const F=performance.now();F-D<70||n.shell.burstAt>=0||(D=F,bt(T.water,Math.min(1,.35+E*.12)))},E=>{if(i.setFromCamera(t,n.camera),j+=E,u?de=j:j-de>.15&&(ae.copy(t),pe=j),l&&m()?te():c&&le(),n.springs.hooks.length&&n.time>=_e.surge&&z<0&&(z=.1,n.vines.loosen()),z>=0&&(z-=E)<0){const Z=n.springs,he=Z.hooks.length;Z.drop()?(w.stopAll(),w.trigger({velocity:he===1?1:.6,pitch:he===1?-8:he-5}),he===1&&bt(b.knock,.8,-14),n.shove(0,0,he===1?-26:-9),z=he>1?.09:-1):z=-1}{const Z=n.springs,he=n.shell.burstAt<0?9:n.time-n.shell.burstAt,Pe=m()?Math.min(1,(c?Z.tension:0)+.38*Z.hung):he<.98?.85:.8*n.sunk;O+=(Pe-O)*(1-Math.exp(-E*(Pe>O?9:30))),L.frequency.setTargetAtTime(22e3*.016**O,Ye.core.context.currentTime,.012),L.Q.setTargetAtTime(9*O,Ye.core.context.currentTime,.012)}s.setFromNormalAndCoplanarPoint(n.camera.getWorldDirection(new U).negate(),n.camera.position.clone().setLength(30)),i.ray.intersectPlane(s,r)&&n.hand.lerp(r,1-Math.exp(-E*9)),n.handSeen+=((u||l?1:.25)-n.handSeen)*(1-Math.exp(-E*2.5)),n.company=l||j-de<5,ut=l&&v()?ut+E:0;const F=n.swarm.magnet.hand,ne=F.on;F.on=ut>.2,F.on?(a.copy(n.mask.matrixWorld).invert(),s.setFromNormalAndCoplanarPoint(new U(0,0,1),new U(0,0,22)),i.ray.intersectPlane(s,r)&&(X.copy(r).applyMatrix4(a),F.x=X.x,F.y=X.y,F.z=X.z),ne||C.trigger({loop:!0,loopStart:.5,loopEnd:4.5})):C.cells.activeVoices.value>0&&C.stopAll(),ct+=(Math.hypot((t.x-Me.x)*n.camera.aspect,t.y-Me.y)/Math.max(E,.004)-ct)*(1-Math.exp(-E*10)),Me.copy(t),u||n.time>=_e.surge?n.among=n.time>1&&n.time<_e.surge&&!c&&!F.on&&n.meets(i)===null:j-de>2.5&&(n.among=!1);const ee=n.among?Math.min(1,ct/2.4)**.8:0,me=P.params.volume;if(me.value+=(.62*ee-me.value)*(1-Math.exp(-E*(ee>me.value?14:3.5))),ee>.03&&P.cells.activeVoices.value===0?P.trigger({loop:!0,loopStart:.5,loopEnd:5.1,offset:.5+4*Math.random()}):me.value<.002&&P.cells.activeVoices.value>0&&P.stopAll(),u&&n.among)we();else if(u&&St()&&!($()&&f)){const Z=G(.06);Z!==null&&Z>.2&&Ie(Math.min(.3,.07+.05*Z),Z)}n.time>_e.flake+2.6&&n.time<_e.turn&&n.company&&ht(yt,3.6)&&(X.copy(n.face.position).project(n.camera),Math.hypot((X.x-t.x)*n.camera.aspect,X.y-t.y)<.55&&(yt=j,bt(b.breath,.9)));const ve=n.time>=_e.handLight&&n.time<_e.shake;$()&&u&&(f=n.meets(i)!==null),ve&&u&&f?ca(S[d]):S[d].cells.activeVoices.value>0&&(!ve||!u||!f)&&(S[d].stopAll(),d=(d+1)%S.length),v()&&!l?u&&(e.style.cursor=n.meets(i)?"grab":""):v()?e.style.cursor=F.on?"grabbing":"":m()&&u&&!l?e.style.cursor=n.meets(i)?"grab":"":$()?u&&(e.style.cursor=f?"pointer":""):!m()&&!x()&&!l&&(e.style.cursor="");const ie=u;u=!1;{const Z=n.chamber.verse;Ny(n.time>_e.turn,n.time<_e.chamber?0:Math.max(Z.face,1-Z.free.length/Z.lines.length),Z.voice)}if(x()){const Z=!l&&i.intersectObject(n.chamber.portrait,!1).length>0;n.chamber.near=Z,ie&&!Z&&!l&&it(),n.chamber.verse.voice+=(Uy()-n.chamber.verse.voice)*(1-Math.exp(-E*16)),n.chamber.verse.over=Z||l?null:i.intersectObjects(n.chamber.verse.free,!1)[0]?.object??null,e.style.cursor=Z||n.chamber.verse.over?"pointer":l?"grabbing":"grab";const he=n.look,Pe=n.turn;he.speed=Z?Math.min(46,he.speed+E*14):he.speed+(.8-he.speed)*(1-Math.exp(-E*2.2)),n.chamber.verse.reading&&(he.speed*=Math.exp(-E*4)),l||(he.angle-=he.speed*Pe*E*(n.chamber.verse.reading?.01:.105)),he.speed>30&&n.chamber.verse.gather(n.time)}}}class jy{root=document.querySelector("#opening");seed;grown=0;near=!1;holding=!1;leaving=!1;onHold=()=>{};onTouch=()=>{};early=!1;open=!1;hand={x:0,y:0};constructor(){this.root.addEventListener("pointermove",e=>{this.hand.x=e.clientX/innerWidth*2-1,this.hand.y=1-e.clientY/innerHeight*2}),this.seed=this.root.querySelector("button"),this.root.addEventListener("pointerdown",e=>{e.button!==0||this.leaving||(this.onTouch(),this.open||(this.early=!0,this.root.classList.add("early")))});for(const[e,t]of[["pointerenter","pointerleave"],["focus","blur"]])this.seed.addEventListener(e,()=>this.near=!0),this.seed.addEventListener(t,()=>this.near=!1)}progress(e){this.grown=Math.max(this.grown,Math.min(1,e));const t=Math.floor(this.grown*100),i=this.root.querySelector(".ring");i.style.setProperty("--done",String(100-this.grown*100)),i.setAttribute("aria-valuenow",String(t)),this.root.querySelector(".wait span").textContent=`${t}%`}say(e){this.root.querySelector(".hint").textContent=e}ready(){return this.root.classList.add("ready"),this.open=!0,this.say("touch the light, sound on"),this.seed.disabled=!1,new Promise(e=>{const t=this.seed,i=this.root;let s=!1;const r=()=>{s||(s=this.leaving=!0,this.holding=!1,this.root.classList.add("lit"),setTimeout(()=>this.root.remove(),1300),e())};i.addEventListener("pointerdown",a=>{a.button===0&&(this.holding=!0,this.onHold(!0))}),i.addEventListener("pointerup",()=>{this.holding&&r()});for(const a of["pointerleave","pointercancel"])i.addEventListener(a,()=>{this.holding&&!s&&(this.holding=!1,this.onHold(!1))});t.addEventListener("contextmenu",a=>a.preventDefault()),t.addEventListener("click",r),this.early&&r()})}fail(e){this.say(e),this.root.classList.add("failed")}remove(){this.root.remove()}}const eM=[[68.1,.8],[71.88,1],[74,.6],[74.7,.6],[75.18,.55],[75.67,1.1],[79.45,1],[81.53,.7],[83.22,.8],[84.98,.5],[86.53,.5],[87.02,.8],[89.72,.7],[90.8,.9],[92.42,.5],[94.57,.8],[97.27,.6]],_c=[111.57,111.78,111.9,112.25,112.6,112.97,113.33],ip=[[87.02,.5,[-8.5,20,5],[-52,20,34],6],[90.8,.8,[6.5,17,8],[44,26,58],7.5],[94.57,-.75,[-8,-14,7],[-54,12,40],7],[98.4,.9,[-.5,3,12],[30,16,84],9.5],[100.25,-.62,[9.5,-6,7],[-64,-6,-10],4.5],[102.13,.78,[-9,-10,7],[66,5,-12],5.2],[104.02,-1,[2,24,8],[-14,40,62],6.5],[105.91,1.35,[-9,4,8],[70,8,-10],6.5],[107.8,-.6,[8,20,6],[-56,-10,-8],5],[109.69,-.95,[9,-2,8],[-74,8,-12],6],[110.62,.5,[-10,16,5],[60,10,10],4.6],[111.57,.6,[-6,-14,8],[46,14,-10],5],[112.25,-.45,[10,12,5],[-56,8,14],4.6],[112.61,.45,[-9,8,6],[54,12,12],4.6],[112.97,-.5,[8,-14,6],[-52,16,12],4.8]],hf=ip.map(([n,,e,t,i])=>({at:n,on:e,push:t,reach:i})),ff=n=>n<1.43?1.8*n*n:3.7+5.1*(n-1.43)+38*(n-1.43)**2,tM=()=>({x:0,y:0,z:0,q:new Ht});function Xa(n){return n<_e.flake?{x:0,y:.9*Math.sin(n*.61+1),z:0,q:new Ht().setFromEuler(new $n(0,.05*Math.sin(n*.29),0))}:{...tM(),y:.9*Math.sin(n*.61+1)*(1-gt((n-_e.flake)/2)),x:.24*ff(n-_e.flake),z:ff(n-_e.flake)}}const Dt=[115.31,117.2,119.09,120.98,122.87,124.76,126.65],sp=[[115.91,0],[116.15,1],[116.62,2],[117.2,0],[117.81,1],[118.51,2],[118.87,0],[119.1,1],[119.69,0],[119.93,2],[120.4,1],[120.99,0],[121.35,1],[121.7,2],[122.05,0],[122.3,1],[122.65,0],[122.88,2],[123.23,1],[123.59,0],[124.06,1],[124.41,2],[124.76,0],[125.01,1],[125.25,0],[125.6,1],[125.95,0],[126.18,1],[126.3,0]],nM=[[116.15,-5.2,2.4],[117.2,9,11.5],[118.15,-12.5,-10],[119.09,-5.4,2.4]],Qo=[Dt[2]+.945,Dt[3]+.945,Dt[4]+.945],iM=[[71.88,6,-3,9,3.4],[75.67,-7,5,8,3.8],[79.45,1,14,11,4.2],[81.53,-6,-11,8,4],[83.22,0,2,12,7.5],[85,8,9,7,5],[86.53,-8,19,5,5.5],[88.6,6,17,8,6],[89.72,-9,17,5,5],[92.42,-6,-14,8,6.5],[97.27,0,3,12,9]];function sM(n){return n<Dt[0]||n>Dt[6]+.3?0:.16*gt((n-Dt[0])/1.9)+.13*Dt.slice(1,6).reduce((e,t)=>e+gt((n-t)/.12),0)+.25*sp.reduce((e,[t])=>n<t?e:Math.exp(-6*(n-t)),0)*gt((n-Dt[0])/3.8)}const Ms=n=>Ft(n,[[_e.flake,0],[_e.flake+.12,1],[114.6,.92],[115.4,.5],[116.5,0]]),rM=n=>_c.reduce((e,t,i)=>{const s=n-t;return s<0||s>.6?e:e+(i%2?-1:1)*(.35+.11*i)*Math.exp(-7*s)*Math.sin(52*s)},0);function xc(n,e=0){if(n<_e.flake)return Xa(n);const t=(sM(n)+1.15*Ms(n))*(1-.92*e),i=n*(127/60)*2*Math.PI,s=(f,d)=>Math.sin(i*f+d),r=s(2,0),o=.86*(Math.sign(r)*Math.abs(r)**.45)*(.72+.28*s(.37,1))+.16*s(3,1.3),l=.2*s(1.5,.6)+.13*s(3.3,2),c=.17*s(1.25,2.2)+.1*s(2.6,.4),h=gt((n-_e.rise)/5),u=.012*Math.sin(n*1.9);return{x:t*1.6*s(2,.5),y:t*.9*s(1.7,1)+3.2*h*h,z:0,q:new Ht().setFromEuler(new $n(t*l+u-.05*h,t*o,t*c))}}const Sa=ip.map(([n,e])=>{const t=Xa(n+.01);return{at:n,force:e,x:t.x,y:t.y}}),aM=n=>_c.reduce((e,t)=>e+gt((n-t)/.05)*(.8+.2*Math.exp(-6*Math.max(0,n-t))),0)/_c.length,ki=()=>new Promise(n=>{document.hidden?setTimeout(n,16):requestAnimationFrame(()=>n())});async function rr(n){for(let e=performance.now();;){const t=n.next();if(t.done)return t.value;performance.now()-e>6&&(await ki(),e=performance.now())}}const df=[1.15,.62,.2,.2];function*oM(n){const e=new DataView(n).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e)));let i=4+e;const s=new Uint16Array(n,i,t.nodes*3);i+=t.nodes*6;const r=new Uint16Array(n,i,t.nodes);i+=t.nodes*2;const a=new Uint8Array(n,i,t.verts),o=new Uint8Array(n,i+t.verts,t.verts),l=new Uint8Array(n,i+2*t.verts,t.verts),c=[];let h=0,u=0;for(let f=0;f<3;f++){const d=t.strands.filter(T=>T[4]===f),g=d.reduce((T,b)=>T+b[0]*(b[1]+1),0),_=new Float32Array(g*3),v=new Int8Array(g*4),m=new Int8Array(g*4),x=new Float32Array(g),M=new Float32Array(g*2),w=new Uint8Array(g*4),A=new Float32Array(g*2);let S=0;for(const[T,b,C,P]of d){yield;const L=[];for(let se=0;se<T;se++)L.push(new U(...[0,1,2].map(ae=>t.lo[ae]+s[(h+se)*3+ae]/65535*(t.hi[ae]-t.lo[ae]))));const N=Math.imul(h+1,2654435761)>>>24&255,I=new U,z=new U,O=new U,q=new U(0,1,0),W=[];for(let se=0;se<T;se++)P&&(se===0||se===T-1)?I.copy(L[1]).sub(L[T-2]).add(new U(0,0,t.height)):I.copy(L[Math.min(se+1,T-1)]).sub(L[Math.max(se-1,0)]),I.normalize(),z.crossVectors(I,q).normalize(),O.crossVectors(I,z),W.push({a:z.clone(),b:O.clone(),t:I.clone(),r:r[h+se]/65535*t.rmax});const V=W.reduce((se,ae)=>se+ae.r,0)/T,te=Math.max(1,Math.round(2*Math.PI*V/df[C])),le=L.reduce((se,ae)=>se+ae.x,0)/T,Ce=L.reduce((se,ae)=>se+ae.y,0)/T;let $=0;for(let se=0;se<T;se++){se&&($+=L[se].distanceTo(L[se-1]));const ae=W[se];for(let Me=0;Me<=b;Me++){const B=Me%b,X=2*Math.PI*B/b,oe=u+se*b+B,Q=ae.r*(.5+a[oe]/255),j=Math.cos(X),de=Math.sin(X),pe=j*ae.a.x+de*ae.b.x,Ne=j*ae.a.y+de*ae.b.y,Re=j*ae.a.z+de*ae.b.z,Xe=ae.r*(.5+a[u+se*b+(B+1)%b]/255),Ze=ae.r*(.5+a[u+se*b+(B+b-1)%b]/255),ct=(Xe-Ze)/(2*Math.max(Q,1e-5)*(2*Math.PI/b)),ut=pe-ct*(-de*ae.a.x+j*ae.b.x),yt=Ne-ct*(-de*ae.a.y+j*ae.b.y),ht=Re-ct*(-de*ae.a.z+j*ae.b.z),St=Math.hypot(ut,yt,ht);_.set([L[se].x,L[se].z,-L[se].y],S*3),v.set([pe*127,Re*127,-Ne*127,0],S*4),A.set([le,-Ce],S*2),m.set([ut/St*127,ht/St*127,-yt/St*127,0],S*4),x[S]=!P&&(se===0||se===T-1)?Q*.04:!P&&C===1&&(se===1||se===T-2)?Q*.7:Q,M.set([Me/b*te,$/df[C]+N*.37],S*2),w.set([o[oe],l[oe],C*85,N],S*4),S++}}h+=T,u+=T*b}const p=new Et;p.setAttribute("position",new Ke(_,3)),p.setAttribute("aOut",new Ke(v,4,!0)),p.setAttribute("normal",new Ke(m,4,!0)),p.setAttribute("aSize",new Ke(x,1)),p.setAttribute("uv",new Ke(M,2)),p.setAttribute("aLight",new Ke(w,4,!0)),p.setAttribute("aStand",new Ke(A,2)),p.userData.light=[t.keyMax,t.skyMax];const y=[];{let T=0;for(const[b,C]of d){let P=1/0;for(let L=0;L<b;L++)P=Math.min(P,Math.abs(_[(T+L*(C+1))*3]));y.push(P),T+=b*(C+1)}}yield,c.push([jo(p,d,y,0),jo(p,d,y,1),jo(p,d,y,2)]),yield}return{depth:t.depth,height:t.height,curtains:c}}function jo(n,e,t,i){const s=[],r=[],a=[],o=[];let l=0;for(const[h,u]of e)r.push(l),l+=h*(u+1);for(const h of e.map((u,f)=>f).sort((u,f)=>t[u]-t[f])){const[u,f,d]=e[h];if(i===0||d<2||d===2&&h%(4*i)===0||d===3&&i===1&&u>20&&h%4===0){const g=i===0?1:i===2&&f%4===0&&f>4?f/4:f%2===0?2:1,_=(i===0?1:u>90?3:u>40?2:3)*(i===2?2:1);for(let v=0;v<u-1;v+=_)for(let m=0;m<f;m+=g){const x=Math.min(u-1,v+_),M=r[h]+v*(f+1)+m,w=r[h]+x*(f+1)+m;s.push(M,w,M+g,M+g,w,w+g)}}a.push(t[h]),o.push(s.length)}const c=new Et;for(const h in n.attributes)c.setAttribute(h,n.attributes[h]);return c.setIndex(new Ke(new Uint32Array(s),1)),c.userData={light:n.userData.light,aside:{x:Float32Array.from(a),end:Uint32Array.from(o)}},c}function lM({x:n,end:e},t){let i=0,s=n.length;for(;i<s;){const r=i+s>>1;n[r]<=t?i=r+1:s=r}return i?e[i-1]:0}const qn=26,cM=`
attribute vec4 aOut; attribute vec2 aStand; attribute float aSize; attribute vec4 aLight;
uniform float uTime, uPixel, uTension, uFrame, uClick; uniform vec3 uHer, uHand; uniform vec2 uHandPull; uniform vec4 uStroke[8]; uniform vec2 uPush[8]; uniform vec3 uReachWay; uniform float uReach, uBreath, uSwell; uniform int uStrokes; uniform float uNow, uFlesh;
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
  if (r < 1.6) { float k = 1. - smoothstep(.55, 1.6, r); vec2 st = (im * vec4(aStand.x, 0., aStand.y, 1.)).xz, d = normalize(q.xz * vec2(1., .8) + vec2(st.x < uHer.x ? -.22 : .22, 0.)); c.xz += d * k * 9. * (1. + .25 * uTension + uSwell + uBreath * (.5 * sin(uTime * .84) + .5 * sin(uTime * .84 + c.z * .045 - c.y * .03))); } // the way she is in is alive: it widens and closes, and the squeeze runs along it
  // nothing may stand between the lens and her: roots that cross the line of sight are bent aside
  vec3 eye = cameraPosition, ax = uHer - eye; float len = length(ax), al = dot(c - eye, ax) / (len * len); float d = max(al, 0.) * len, wide = d * uFrame, door = smoothstep(7., 46., len - d), gap = max(wide * (.80 + .14 * sin(aLight.w * 40.)), 20.) * door;
  vec2 dir = normalize(ax.xz + vec2(1e-4, 0.)), perp = vec2(-dir.y, dir.x), stand = (im * vec4(aStand.x, 0., aStand.y, 1.)).xz; float rx = dot(c.xz - eye.xz, perp), mid_ = dot(stand - eye.xz, perp), sd = mid_ < 0. ? -1. : 1.; float slip = mix(1., smoothstep(.4, 7., abs(mid_)), clamp(gap / 6., 0., 1.)); /* a strand on the line itself thins to nothing, so that it can change sides unseen */ c.xz += perp * (sd * sqrt(rx * rx + gap * gap) - rx); // the curtain opens like a door, whichever side the lens comes from
  vec3 h = c - uHand; float hk = exp(-dot(h, h) / 620.) * uTension; c.xy += uHandPull * hk * (.35 + .65 * loose);
  // Wood, not rubber: a root gives way along its whole length, the thin ones far, the old ones hardly at all, and each in its own time.
  if (uReach > .001 || uStrokes > 0) {
    float thick = aSize * ${qn.toFixed(1)}, give = .30 / (.24 + thick) * (kind < .5 ? .35 : 1.), own = fract(aLight.w * 7.31 + aStand.x * 3.17), tall = 17. + 16. * min(thick, 1.); vec3 e0 = c - cameraPosition; float far = -(viewMatrix * vec4(c, 1.)).z;
    // the hand holds them aside for as long as it is there
    { vec3 h = uReachWay * (far / max(-(mat3(viewMatrix) * uReachWay).z, .05)); vec2 o = e0.xy - h.xy; float R = 4.5 + far * .032, w = max(0., 1. - abs(o.x) / R) * exp(-o.y * o.y / (tall * tall)); if (uFlesh < .5) { c.x += o.x / (abs(o.x) + .5) * w * R * .62 * min(give, 1.1) * uReach; c.z -= w * w * 3.5 * min(give, 1.) * uReach; }
      else { float wide_ = 9. + far * .07, g = exp(-o.x * o.x / (wide_ * wide_) - o.y * o.y / (tall * tall * 1.3)) * uReach * min(.30 + give, 1.) * (.75 + .25 * sin(uTime * 1.1 + own * 6.3)); c.x -= o.x * g * .62; c.z += g * 5. * own; } } // in the second age they are alive: they lean towards the hand and close round it
    // what it has let go of swings to rest like something heavy that hangs, and knocks its neighbours on
    for (int i = 0; i < uStrokes; i++) { vec3 h = uStroke[i].xyz * (far / max(-(mat3(viewMatrix) * uStroke[i].xyz).z, .05)); vec2 o = e0.xy - h.xy; float R = 6. + far * .045, g = exp(-o.x * o.x / (R * R) - o.y * o.y / (tall * tall * 1.7)); if (g < .01) continue;
      float e = uNow - uStroke[i].w - .10 * own - abs(o.x) * .016; if (e < 0.) continue; float period = mix(1.5, 2.7, own) + min(thick, 2.) * .9, swing = (1. - exp(-7. * e)) * exp(-e * (.95 + .5 * own)) * cos(6.2832 * e / period);
      c.xy += uPush[i] * vec2(1., .12) * give * g * swing; c.z += (own - .5) * length(uPush[i]) * give * g * swing * .7; c.x += step(1.5, kind) * .10 * sin(e * 21. + own * 40. + c.y * .5) * exp(-3.2 * e) * g * length(uPush[i]) * .4; }
  }
  vec4 mv = viewMatrix * vec4(c, 1.);
  float px = -mv.z * uPixel, r0 = slip * aSize * ${qn.toFixed(1)}, rr = max(r0, px * 1.05);
  vThin = clamp(r0 / rr, 0., 1.);
  mv.xyz += mat3(viewMatrix) * aOut.xyz * rr;
  vN = normalize(mat3(viewMatrix) * normal); vP = mv.xyz; vUv = uv; vL = aLight; vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,uM=`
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
}`,hM=36;function fM(n){const e=new Ai(1,1),t=hM*8,i=fi(17);e.setAttribute("aBit",new Pa(Float32Array.from({length:t*4},i),4)),e.setAttribute("aWhich",new Pa(Float32Array.from({length:t},(a,o)=>o%8),1));const s=new vt({uniforms:n,side:Gt,vertexShader:`attribute vec4 aBit; attribute float aWhich; uniform vec4 uStroke[8]; uniform vec2 uPush[8]; uniform float uNow; varying float vA; varying vec3 vN; varying vec2 q;
      void main() { int i = int(aWhich + .5); float e = uNow - uStroke[i].w - aBit.w * .5, life = 1.6 + 1.4 * aBit.y; q = position.xy; vA = 0.; gl_Position = vec4(0., 0., 3., 1.); if (e < 0. || e > life || length(uPush[i]) * .11 < aBit.w) return;
        float far = 62. + 66. * aBit.z; vec3 way = uStroke[i].xyz, p = cameraPosition + way * (far / max(-(mat3(viewMatrix) * way).z, .05)); p += vec3((aBit.x - .5) * 15., (aBit.y - .2) * 16., 0.) + vec3(uPush[i] * .25 * (1. - exp(-3. * e)), 0.); float heavy = .4 + aBit.x; p.y -= 13. * heavy * (e - (1. - exp(-2.2 * e)) / 2.2); p.x += (1.4 - heavy) * 1.1 * sin(e * (3. + 3. * aBit.z) + aBit.x * 30.);
        float a = e * (2. + 7. * aBit.y) + aBit.x * 6.3, b = e * (3. + 5. * aBit.x), s = .22 + .50 * aBit.z * aBit.y; vec3 u = vec3(cos(a), sin(a), 0.), w = vec3(-sin(a) * cos(b), cos(a) * cos(b), sin(b)); vN = normalize(mat3(viewMatrix) * cross(u, w)); vA = min(1., e * 8.) * min(1., (life - e) * 2.5); gl_Position = projectionMatrix * viewMatrix * vec4(p + (u * position.x * 1.8 + w * position.y) * s * vA, 1.); }`,fragmentShader:"varying float vA; varying vec3 vN; varying vec2 q; uniform vec3 uKey, uMoonColor; void main() { if (length(q * vec2(1., 1. + 1.2 * abs(q.x))) > .5) discard; float l = abs(dot(normalize(vN), normalize(vec3(-.5, .7, .5)))); gl_FragColor = vec4(vec3(.075, .066, .125) * (uKey * .35 + uMoonColor * l * .55), 1.); }"}),r=new Oc(e,s,t);return r.frustumCulled=!1,r.visible=!1,r}class dM{group=new Mn;uniforms={uTime:{value:0},uPixel:{value:.001},uClick:{value:0},uFrame:{value:.6},uTension:{value:0},uStroke:{value:Array.from({length:8},()=>new at(0,0,0,-99))},uPush:{value:Array.from({length:8},()=>new ke)},uStrokes:{value:0},uReachWay:{value:new U(0,0,-1)},uReach:{value:0},uBreath:{value:0},uSwell:{value:0},uFlesh:{value:0},uFront:{value:0},uNow:{value:0},uHer:{value:new U(0,3,0)},uHand:{value:new U(0,0,-999)},uHandPull:{value:new ke},uBark:{value:null},uBarkN:{value:null},uFine:{value:null},uFineN:{value:null},uKey:{value:new He(.62,.52,1)},uSky:{value:new He(.1,.09,.2)},uFog:{value:new He(.0028,.0024,.0085)},uGlow:{value:new He(.3,.25,.6)},uMist:{value:new He(0,0,0)},uMid:{value:new U},uScale:{value:new ke(1,1)},uFogDensity:{value:.0058},uWet:{value:.8},uFade:{value:1},uDim:{value:1},uLamp:{value:new U},uLampColor:{value:new He(0,0,0)},uMoon:{value:new U},uMoonColor:{value:new He}};meshes=[];plain=!1;bare=!1;tile;m=new lt;async load(e,t){const[i,...s]=await Promise.all([fetch(`${t}data/forest.bin`).then(l=>{if(!l.ok)throw new Error(`forest ${l.status}`);return l.arrayBuffer()}),...["hackberry","hackberry-n","camphor","camphor-n"].map(l=>e.loadAsync(`${t}tex/${l}.webp`))]);s.forEach((l,c)=>{l.wrapS=l.wrapT=Vi,l.anisotropy=8,c%2===0&&(l.colorSpace=ln)}),[this.uniforms.uBark.value,this.uniforms.uBarkN.value,this.uniforms.uFine.value,this.uniforms.uFineN.value]=s,this.tile=await rr(oM(i));const[r,a]=this.tile.curtains[0][0].userData.light;this.uniforms.uScale.value.set(r,a);const o=new vt({uniforms:this.uniforms,vertexShader:cM,fragmentShader:uM,alphaToCoverage:!0,side:wi});for(const l of this.tile.curtains){this.group.add(this.litter);const c=l.map(h=>{const u=new Oc(h,o,24);return u.frustumCulled=!1,this.group.add(u),u});this.meshes.push(c)}}litter=fM(this.uniforms);solo=-1;next=0;brush(e,t,i,s=!0){const r=this.uniforms,a=this.next++%8;r.uStroke.value[a].set(e.x,e.y,e.z,i),r.uPush.value[a].copy(t),this.litter.visible=s}place(e,t,i,s=13.5){const{depth:r,height:a}=this.tile,o=r/3,l=i.position.z/qn,c=i.position.length()/qn,h=Math.tan(i.fov*Math.PI/360);this.meshes.forEach((u,f)=>{const d=[0,0,0],g=[99,99,99],_=[0,0,0];for(let v=-3;v<=4;v++){const m=v*r-(e%r+r)%r,x=m+f*o,M=x+o;if(M<-l-.3||x>s)continue;const w=!this.plain&&x<3.1&&M>-.7?0:1,A=(Math.max(M+c,.5)*h*1.15+Math.abs(i.position.y/qn)*1.4+1.5)*1.05;for(let S=-4;S<=4;S++){const p=S*a-(t%a+a)%a-2.25;if(p>A||p+a<-A)continue;this.m.makeScale(qn,qn,qn).setPosition(0,p*qn+3,-m*qn);const y=w===0&&p<2.3&&p+a>-2.3?0:this.plain&&x>(this.bare?.1:1.6)?2:1;_[y]=Math.max(_[y],M+c),g[y]=Math.min(g[y],Math.abs(x+o/2+l)),d[y]<24&&u[y].setMatrixAt(d[y]++,this.m)}}u.forEach((v,m)=>{v.count=d[m],v.renderOrder=g[m]*.005,v.geometry.setDrawRange(0,lM(v.geometry.userData.aside,_[m]*h*i.aspect*1.12+1.5)),v.visible=d[m]>0&&(this.solo<0||this.solo===f*3+m),v.instanceMatrix.needsUpdate=!0})})}}function pM(n){const e=new DataView(n).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e;let s=i;return t.map(({v:r,f:a,lo:o,hi:l})=>{const c=new Uint16Array(n,s,r*3),h=new Uint16Array(n,s+r*6,a*3);s+=r*6+a*6,s+=(4-(s-i)%4)%4;const u=new Uint8Array(n,s,r*4);return s+=r*4,{cage:Float32Array.from(c,(f,d)=>o[d%3]+f/65535*(l[d%3]-o[d%3])),faces:h,info:u}})}class $a{constructor(e,t,i){this.shape=e;const{cage:s,faces:r,info:a}=e;this.count=t.length,this.start=new Uint32Array(this.count+1),t.forEach((c,h)=>this.start[h+1]=this.start[h]+c.length),this.from=Uint32Array.from(t.flatMap(c=>c.map(h=>h[0]))),this.weight=Float32Array.from(t.flatMap(c=>c.map(h=>h[1]))),this.index=new Uint32Array(r.length*4);for(let c=0,h=0;c<r.length;c+=3){const[u,f,d]=[r[c],r[c+1],r[c+2]],g=i(u,f),_=i(f,d),v=i(d,u);for(const m of[u,g,v,g,f,_,v,_,d,g,_,v])this.index[h++]=m}this.position=new Float32Array(this.count*3),this.normal=new Float32Array(this.count*3);const o=new Uint8Array(this.count*4);for(let c=0;c<this.count;c++)for(let h=0;h<4;h++){let u=0;for(let f=this.start[c];f<this.start[c+1];f++)u+=a[this.from[f]*4+h]*this.weight[f];o[c*4+h]=u}const l=this.geometry;this.follow(s),l.setAttribute("position",new Ke(this.position,3).setUsage(Ra)),l.setAttribute("normal",new Ke(this.normal,3).setUsage(Ra)),l.setAttribute("aRest",new Ke(this.position.slice(),3)),l.setAttribute("aInfo",new Ke(o,4,!0)),l.setIndex(new Ke(this.index,1)),l.boundingSphere=new di(new U,80)}shape;geometry=new Et;count;start;from;weight;index;position;normal;static*grow(e){const{cage:t,faces:i}=e,s=t.length/3,r=new Map,a=Array.from({length:s},()=>new Set),o=Array.from({length:s},()=>[]),l=(u,f)=>u<f?u*65536+f:f*65536+u;let c=s;for(let u=0;u<i.length;u+=3)for(let f=0;f<3;f++){f===0&&u%1536===0&&(yield);const d=i[u+f],g=i[u+(f+1)%3],_=i[u+(f+2)%3],v=r.get(l(d,g));a[d].add(g),a[g].add(d),v?v.o.push(_):r.set(l(d,g),{a:d,b:g,o:[_],id:c++})}for(const u of r.values())u.o.length===1&&(o[u.a].push(u.b),o[u.b].push(u.a));const h=[];for(let u=0;u<s;u++){u%1024===0&&(yield);const f=[...a[u]],d=f.length;if(o[u].length===2)h.push([[u,.75],[o[u][0],.125],[o[u][1],.125]]);else if(o[u].length||d<3)h.push([[u,1]]);else{const g=d===3?.1875:3/(8*d);h.push([[u,1-d*g],...f.map(_=>[_,g])])}}for(const u of r.values())h[u.id]=u.o.length===2?[[u.a,.375],[u.b,.375],[u.o[0],.125],[u.o[1],.125]]:[[u.a,.5],[u.b,.5]];return yield,new $a(e,h,(u,f)=>r.get(l(u,f)).id)}rest;lean0;lean;turn;follow(e,t=!1){const{position:i,normal:s,count:r}=this,a=this.geometry.attributes,o=e.length/3,l=this.shape.faces;if(!this.lean){this.lean=new Float32Array(e.length),this.lean0=this.lean.slice(),el(e,l,this.lean0),this.turn=new Float32Array(e.length),this.rest=new Float32Array(i.length),this.lay(0,r,e,1),el(i,this.index,s),this.rest.set(s);return}if(t){this.lay(0,o,e,1),this.edges(e,1),a.position.needsUpdate=!0,(this.odd=!this.odd)?this.bend(e):(this.lay(0,o,e,2),this.edges(e,2),a.normal.needsUpdate=!0);return}this.bend(e),this.lay(0,o,e,3),this.edges(e,3),a.position.needsUpdate=a.normal.needsUpdate=!0}odd=!1;bend(e){const t=this.lean,i=this.lean0,s=this.turn;el(e,this.shape.faces,t);for(let r=0;r<s.length;r++)s[r]=t[r]-i[r]}edges(e,t){const{start:i,from:s,weight:r,position:a,normal:o,count:l,turn:c,rest:h}=this,u=e.length/3;for(let f=u,d=u*3;f<l;f++,d+=3){const g=i[f];if(i[f+1]-g!==4){this.lay(f,f+1,e,t);continue}const _=s[g]*3,v=s[g+1]*3,m=s[g+2]*3,x=s[g+3]*3,M=r[g],w=r[g+2];if(t&1&&(a[d]=(e[_]+e[v])*M+(e[m]+e[x])*w,a[d+1]=(e[_+1]+e[v+1])*M+(e[m+1]+e[x+1])*w,a[d+2]=(e[_+2]+e[v+2])*M+(e[m+2]+e[x+2])*w),t&2){const A=h[d]+(c[_]+c[v])*M+(c[m]+c[x])*w,S=h[d+1]+(c[_+1]+c[v+1])*M+(c[m+1]+c[x+1])*w,p=h[d+2]+(c[_+2]+c[v+2])*M+(c[m+2]+c[x+2])*w,y=1/(Math.sqrt(A*A+S*S+p*p)||1);o[d]=A*y,o[d+1]=S*y,o[d+2]=p*y}}}lay(e,t,i,s){const{start:r,from:a,weight:o,position:l,normal:c,turn:h,rest:u}=this;for(let f=e*3;e<t;e++,f+=3){const d=r[e+1];if(s&1){let g=0,_=0,v=0;for(let m=r[e];m<d;m++){const x=a[m]*3,M=o[m];g+=i[x]*M,_+=i[x+1]*M,v+=i[x+2]*M}l[f]=g,l[f+1]=_,l[f+2]=v}if(s&2){let g=u[f],_=u[f+1],v=u[f+2];for(let x=r[e];x<d;x++){const M=a[x]*3,w=o[x];g+=h[M]*w,_+=h[M+1]*w,v+=h[M+2]*w}const m=Math.sqrt(g*g+_*_+v*v)||1;c[f]=g/m,c[f+1]=_/m,c[f+2]=v/m}}}}function el(n,e,t){t.fill(0);for(let i=0;i<e.length;i+=3){const s=e[i]*3,r=e[i+1]*3,a=e[i+2]*3,o=n[r]-n[s],l=n[r+1]-n[s+1],c=n[r+2]-n[s+2],h=n[a]-n[s],u=n[a+1]-n[s+1],f=n[a+2]-n[s+2],d=l*f-c*u,g=c*h-o*f,_=o*u-l*h;t[s]+=d,t[s+1]+=g,t[s+2]+=_,t[r]+=d,t[r+1]+=g,t[r+2]+=_,t[a]+=d,t[a+1]+=g,t[a+2]+=_}for(let i=0;i<t.length;i+=3){const s=Math.sqrt(t[i]*t[i]+t[i+1]*t[i+1]+t[i+2]*t[i+2])||1;t[i]/=s,t[i+1]/=s,t[i+2]/=s}}const au=Dt[6]-.12,Ln=Dt[6]+.01,tl=Ln+.16,zi=Dt[6]+3.5,mM=n=>Math.min(90,980*Math.max(0,n-au)**2);class gM{group=new Mn;bounds=[new ke(-99,-5.4),new ke(-5.4,2.6),new ke(2.6,99)];a=-5.4;b=2.6;va=0;vb=0;constructor(e,t){t.forEach((i,s)=>{i.uniforms.uRange.value=this.bounds[s];const r=new xt(e,i);r.frustumCulled=!1,r.renderOrder=2,this.group.add(r)}),this.group.visible=!1}reset(){this.a=-30,this.b=30,this.va=this.vb=0}set(e,t,i){const s=Ms(e),r=gt((e-_e.flake)/.5),a=sp.findLast(([v])=>v<=e),o=a?Math.exp(-3.2*(e-a[0])):0,l=a?.[1]??2,c=Math.sin(e*5.1)*1.6+Math.sin(e*8.3+1)*1.1;let h=-5.4+c,u=2.4+c*.8;l===0?(h+=9*o,u+=7*o):l===1&&(h-=7*o,u-=9*o);const f=nM.find(([v])=>e<v);f&&(h=f[1],u=f[2]),i!==null&&(i<-5?(h=7,u=9.5):i>2?(h=-11.5,u=-9):(h=-12.5+c*.6,u=9+c*.6)),e>au-.12&&(h=-5.2,u=2.4),e<Dt[0]&&(h=-4.5+8*Math.sin(e*17),u=2.6+8*Math.sin(e*21+1)),r===0&&(h=-30,u=30);const d=gt((e-Dt[2])/7),g=190+420*Math.max(d,s),_=17+9*Math.max(d,s);for(let v=0,m=Math.max(1,Math.ceil(t*240)),x=t/m;v<m;v++)this.va+=((h-this.a)*g-this.va*_)*x,this.vb+=((u-this.b)*g-this.vb*_)*x,this.a+=this.va*x,this.b+=this.vb*x;this.b=Math.max(this.b,this.a+.8)}jolt(e){this.va+=e*260,this.vb+=e*230}show(e,t,i){const s=Be(t),r=-17+(this.a+17)*s,a=14+(this.b-14)*s,o=xc(e,1).q,l=1+1.1*Ms(e)+.55*gt((e-Dt[2])/7)+1.3*gt((e-Dt[6]+.62)/.5)**2;this.bounds[0].y=this.bounds[1].x=r,this.bounds[1].y=this.bounds[2].x=a,this.group.children.forEach((c,h)=>{const u=h-1;c.quaternion.copy(o).slerp(xM.copy(xc(e-.07*(h+1),h===1?Math.max(i,.55):i).q).multiply(_M.setFromEuler(vM.set(0,u*.1*l,-u*.04*l))),s),c.position.set(u*.9*l*s,0,h===1?0:-.4*s)})}get at(){return[this.a,this.b]}}const vM=new $n,_M=new Ht,xM=new Ht,pf="INEVERYAGEWECARVEDFACETOHLDSHPURMQBKXZJ",Ks=8;function yM(){const n=document.createElement("canvas");n.width=n.height=1024;const e=n.getContext("2d"),t=1024/Ks;e.font=`600 ${t*.72}px "Gelasio", Georgia, serif`,e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff";for(let s=0;s<Ks*Ks;s++)e.fillText(pf[s%pf.length],(s%Ks+.5)*t,(Math.floor(s/Ks)+.54)*t);const i=new Kf(n);return i.flipY=!1,i}class MM{points;constructor(e,t){const i=e.light.length,s=fi(61),r=new Et;r.setAttribute("position",new Ke(e.at,3)),r.setAttribute("aLight",new Ke(e.light,1)),r.setAttribute("aSize",new Ke(e.size,1)),r.setAttribute("aSeed",new Ke(Float32Array.from({length:i*4},s),4)),this.points=new wr(r,new vt({transparent:!0,depthWrite:!1,depthTest:!1,blending:wc,blendSrc:wa,blendDst:hr,uniforms:{uSigns:{value:yM()},uT:{value:0},uPixel:{value:800}},vertexShader:`attribute vec4 aSeed; attribute float aLight, aSize; uniform float uT, uPixel; varying float vA, vTurn, vHot; varying vec2 vSign; ${Yt}
        void main() {
          const float LAST = ${(_e.chamber-zi).toFixed(3)}; float eyes = exp(-dot(position.xy - vec2(-.4, 8.6), (position.xy - vec2(-.4, 8.6)) * vec2(.016, .07))), mouth = exp(-dot(position.xy - vec2(-1.2, -2.9), (position.xy - vec2(-1.2, -2.9)) * vec2(.05, .16))), T = min(uT, LAST), in_ = max(uT - LAST, 0.), order_ = clamp(.70 * pow(aSeed.z, .55) + .14 * vnoise(position * .22 + 4.) + .30 * max(eyes, mouth) - .05, 0., 1.), d = 3.25 * order_, k0 = clamp((T - d) / (1.35 + .45 * aSeed.w), 0., 1.), k = k0 * k0 * (3. - 2. * k0); gl_Position = vec4(0., 0., 3., 1.); vA = vHot = 0.; if (T < d) return;
          vec3 to = position * .84 + vec3(.6, -12.5, -3.), from = vec3(to.x * 1.5 + (aSeed.x - .5) * 44., ${(t-4).toFixed(1)}, to.z + (aSeed.y - .5) * 40.);
          vec3 p = mix(from, to, k); p += sin(k * 3.1416) * vec3(9. * (vnoise(vec3(aSeed.xy * 30., uT * .5)) - .5), 2. + 9. * aSeed.w, 7. * (aSeed.x - .5)); { float a = (1. - k) * (1. - k) * (1.5 * aSeed.x - .3), c = cos(a), s = sin(a); p.xz = mat2(c, -s, s, c) * p.xz; }
          p += .22 * vec3(sin(uT * 7. + aSeed.x * 40.), sin(uT * 6. + aSeed.y * 40.), 0.) * k;
          float L = max(0., T - LAST + .75 * aSeed.y) * .8; p += normalize(vec3(position.x, 4., position.z)) * 16. * L + vec3(0., 24. * L + 70. * L * L * (.5 + aSeed.w), 0.); // and up
          float home = smoothstep(0., 1., (in_ - .7 * aSeed.z) / 2.1); vec3 way = vec3(0., 52., 0.) - p; p += way * home * home + cross(normalize(way + .01), vec3(0., 1., 0.)) * sin(home * 3.1416) * 16.;
          vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = aSize * mix(2.2 + 4.2 * smoothstep(.95, 1., aSeed.w), 1.5, k) * (1. - .6 * home); gl_PointSize = clamp(s * uPixel / -mv.z, 2., 60.);
          float dry = in_ > 0. ? 1. : smoothstep(${(t-.6).toFixed(1)}, ${(t+.8).toFixed(1)}, p.y); vHot = .45 * (1. - k) + exp(-abs(T - d - 1.2) * 5.) * .55; /* it lights up when it finds its place */ vA = dry * mix(.42, .03 + .85 * aLight * aLight, k) * (1. - smoothstep(.80, 1., home)) * smoothstep(8., 26., -mv.z); vTurn = (1. - k) * (aSeed.z - .5) * 6. + (aSeed.z - .5) * (.25 + 5. * L); float c = floor(aSeed.x * 64.); vSign = vec2(mod(c, 8.), floor(c / 8.)); }`,fragmentShader:"varying float vA, vTurn, vHot; varying vec2 vSign; uniform sampler2D uSigns; void main() { vec2 q = gl_PointCoord - .5; float c = cos(vTurn), s = sin(vTurn); q = mat2(c, -s, s, c) * q * 1.25; if (max(abs(q.x), abs(q.y)) > .5 || vA < .01) discard; vec2 u = (vSign + q + .5) / 8.; float core = texture2D(uSigns, u).r, glow = textureLod(uSigns, u, 3.).r; gl_FragColor = vec4(mix(vec3(1.05, .86, 1.5), vec3(2.2, 1.9, 2.8), vHot) * core * min(vA, 1.5) + vec3(.20, .12, .55) * glow * .28 * vA, min(core * vA, 1.) * .8); }"})),this.points.frustumCulled=!1,this.points.renderOrder=8,this.points.visible=!1}set(e){const t=e-zi;this.points.visible=t>0&&e<_e.chamber+4,this.points.material.uniforms.uT.value=t}}const yi=132,si=9,SM=8,wM=2.35,mf=1.75;class bM{group=new Mn;laced=Array.from({length:6},()=>new at);out=Array.from({length:6},()=>new at(1,0,0,2));veil=new vt({transparent:!0,colorWrite:!1,depthFunc:fr,side:Gt,vertexShader:"void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .999999; }",fragmentShader:"void main() { gl_FragColor = vec4(0.); }"});all=[];material;onTight=()=>{};constructor(e){this.material=new vt({side:Gt,transparent:!0,uniforms:{uFine:e.uFine,uFineN:e.uFineN,uKey:e.uKey,uMoon:{value:new U(-96,118,92)}},vertexShader:"attribute float aThick; varying vec3 vN, vW; varying vec2 vUv; varying float vT; void main() { vW = position; vN = normal; vUv = uv; vT = aThick; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vN, vW; varying vec2 vUv; varying float vT; uniform sampler2D uFine, uFineN; uniform vec3 uKey, uMoon;
        void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; vec3 dx = dFdx(vW), dy = dFdy(vW); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 a = cross(dy, n), b = cross(n, dx), T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float q = max(dot(T, T), dot(B, B)); vec3 s = texture2D(uFineN, vUv).xyz * 2. - 1.; if (q > 1e-14) n = normalize(n + (T * s.x + B * s.y) * inversesqrt(q) * 1.5);
          vec3 al = pow(texture2D(uFine, vUv).rgb, vec3(1.7)); float L = dot(al, vec3(.3, .6, .1)) * 1.15, key = max(dot(n, normalize(uMoon - vW)), 0.), rim = pow(1. - max(dot(n, v), 0.), 3.), wet = pow(max(dot(n, normalize(normalize(uMoon - vW) + v)), 0.), 46.);
          float l = L * (.05 + 1.25 * key * key + .12 * max(n.y, 0.)) + .035 * rim + wet * .30 * smoothstep(.02, .2, L); l *= .35 + .65 * smoothstep(-.5, .6, dot(n, v)); vec3 c = l * mix(vec3(1.95, .50, .92), vec3(2.15, .82, .98), smoothstep(0., .35, l)) + vec3(.016, .003, .008); gl_FragColor = vec4(c * 1.25, 1.); }`})}reset(){for(const e of this.all)this.group.remove(e.mesh),e.mesh.geometry.dispose();this.all.length=0;for(const e of this.laced)e.w=0}loosen(){for(const e of this.all)e.left<0&&(e.left=0)}get busy(){return this.all.length>0}step(e,t,i,s,r,a){for(const l of i)if(!this.all.some(c=>c.hook===l)&&this.all.length<SM){const c=new Et,h=yi*(si+1);c.setAttribute("position",new Ke(new Float32Array(h*3),3)),c.setAttribute("normal",new Ke(new Float32Array(h*3),3)),c.setAttribute("uv",new Ke(new Float32Array(h*2),2)),c.setAttribute("aThick",new Ke(new Float32Array(h),1)),c.setIndex(new Ke(EM,1));const u=new xt(c,this.material);u.frustumCulled=!1,u.renderOrder=1.5,this.group.add(u);{const m=new xt(c,this.veil);m.frustumCulled=!1,m.renderOrder=.98,u.add(m)}const f=[],d=r[l.point],g=r[l.point+1],_=r[l.point+2];for(let m=0;m<r.length;m+=3){const x=r[m]-d,M=r[m+1]-g,w=r[m+2]-_;x*x+M*M+w*w<420&&f.push(m)}const v=l.at.x-r[l.point];this.all.push({hook:l,age:0,left:-1,side:Math.abs(v)>4?Math.sign(v):l.at.x<-.4?-1:1,seed:this.all.length*2.39+Math.abs(l.at.y),tip:new U,into:new U,neck:new U,thick:4,close:f,mesh:u})}for(const l of this.laced)l.w=0;a.updateMatrixWorld(),NM.copy(a.matrixWorld).invert();let o=0;for(let l=this.all.length-1;l>=0;l--){const c=this.all[l],h=c.age;if(c.age+=e,c.hook&&!i.includes(c.hook)&&(c.hook=null,c.left<0&&(c.left=0)),c.left>=0&&(c.left+=e),c.left>1.9){this.group.remove(c.mesh),c.mesh.geometry.dispose(),this.all.splice(l,1);continue}if(c.hook){const d=c.hook.point;c.tip.set(s[d],s[d+1],s[d+2]),c.into.set(r[d],r[d+1],r[d+2]-3).sub(c.tip).normalize();const[g,_,v]=[c.tip.x,c.tip.y,c.tip.z],[m,x,M]=[c.into.x,c.into.y,c.into.z];let w=0,A=0,S=0,p=0,y=0;for(const T of c.close){const b=s[T]-g,C=s[T+1]-_,P=s[T+2]-v,L=b*m+C*x+P*M;L<4||L>6.4||b*b+C*C+P*P-L*L>170||(w++,A+=b,S+=C,p+=P)}if(w>5){fs.set(g+A/w,_+S/w,v+p/w);for(const b of c.close){const C=s[b]-g,P=s[b+1]-_,L=s[b+2]-v,N=C*m+P*x+L*M;if(N<4||N>6.4||C*C+P*P+L*L-N*N>170)continue;const I=s[b]-fs.x,z=s[b+1]-fs.y,O=s[b+2]-fs.z,q=I*m+z*x+O*M;y+=I*I+z*z+O*O-q*q}const T=c.age<.03?1:1-Math.exp(-14*e);c.neck.lerp(fs,T),c.thick+=(Math.sqrt(y/w)-c.thick)*T}}const u=Be((c.age-.1)/.42)*(c.left<0?1:1-Be(c.left/.24)),f=Be((c.age-.46)/.22)*(c.left<0?1:1-Be(c.left/.1));h<.5&&c.age>=.5&&c.left<0&&this.onTight(),c.hook&&o<6&&f>0&&(this.laced[o].set(c.neck.x,c.neck.y,c.neck.z,f),this.out[o++].set(-c.into.x,-c.into.y,-c.into.z,mf)),this.draw(c,t,u,f,a.matrixWorld)}}draw(e,t,i,s,r){const a=Math.max(0,e.left),o=TM.copy(e.neck).applyMatrix4(r),l=AM.copy(e.into).transformDirection(r),c=e.left<0?0:9*Math.exp(-2.2*a)*Math.sin(7.5*a),h=78*(1-Be(e.age/.34))+115*Be((a-.45)/1.35),u=RM.set(o.x+e.side*(11+3*Math.sin(e.seed))+.6*Math.sin(t*.7+e.seed),84,o.z-5),f=Pt(Math.max(4.5,e.thick*1.45+1.4),mf+.75,s)+.1*Math.sin(t*1.7+e.seed),d=CM.copy(u).sub(o);d.addScaledVector(l,-d.dot(l)).normalize();const g=PM.copy(l).cross(d).multiplyScalar(e.side),_=Math.PI/2,v=.56,m=.8,x=LM.copy(o).addScaledVector(g,f).addScaledVector(l,-1.7),M=e.mesh.geometry,w=M.attributes.position.array,A=M.attributes.normal.array,S=M.attributes.uv.array,p=u.distanceTo(x),y=IM;for(let T=0;T<yi;T++){const b=T/(yi-1),C=y[T];if(b<v){const N=b/v,I=N*N,z=I*N,O=2*z-3*I+1,q=z-2*I+N,W=-2*z+3*I,V=z-I;C.copy(u).multiplyScalar(O).addScaledVector(DM,q*p*1.15).addScaledVector(x,W).addScaledVector(d,-V*p*.75)}else{const N=Math.min(1,(b-v)/(m-v)),I=_+N*wM*6.2832,z=f*(1+.05*Math.sin(I*1.3+e.seed));if(C.copy(o).addScaledVector(d,Math.cos(I)*z).addScaledVector(g,Math.sin(I)*z).addScaledVector(l,-1.7+3.6*N),b>m){const O=(b-m)/(1-m),q=15;C.addScaledVector(d,-Math.sin(I)*O*q*.55).addScaledVector(g,Math.cos(I)*O*q*.55),C.y-=q*O*O*.8,C.x+=e.side*q*.5*O*O+Math.sin(O*5+t*1.1+e.seed)*.8*O,C.z+=2.5*O}}const P=gf.set(u.x+e.side*3+Math.sin(b*5+e.seed)*1.6+c*b*b,84-b*(84-o.y+26),o.z-3+Math.cos(b*4+e.seed)*1.5),L=gt(i*1.35-.35*(1-b));C.lerp(P,1-L),C.y+=h}Oi.set(0,0,1);for(let T=0,b=0;T<yi;T++){const C=T/(yi-1),P=gf.copy(y[Math.min(yi-1,T+1)]).sub(y[Math.max(0,T-1)]).normalize();Oi.addScaledVector(P,-Oi.dot(P)).normalize();const L=fs.copy(P).cross(Oi),N=(C<v?Pt(1.7,.98,C/v):C<m?.98-.26*((C-v)/(m-v)):.72*(1-((C-m)/(1-m))**1.6)+.05)*(1+.1*Math.sin(C*61+e.seed)+.07*Math.sin(C*23));for(let I=0;I<=si;I++,b++){const z=I/si*6.2832,O=Math.cos(z),q=Math.sin(z),W=Oi.x*O+L.x*q,V=Oi.y*O+L.y*q,te=Oi.z*O+L.z*q;w[b*3]=y[T].x+W*N,w[b*3+1]=y[T].y+V*N,w[b*3+2]=y[T].z+te*N,A[b*3]=W,A[b*3+1]=V,A[b*3+2]=te,S[b*2]=I/si,S[b*2+1]=C*15+e.seed}}M.attributes.position.needsUpdate=M.attributes.normal.needsUpdate=!0,M.attributes.uv.needsUpdate=!0}}const EM=Uint16Array.from(Array.from({length:(yi-1)*si},(n,e)=>{const t=Math.floor(e/si)*(si+1)+e%si,i=t+si+1;return[t,i,t+1,i,i+1,t+1]}).flat()),Kn=()=>new U,TM=Kn(),AM=Kn(),RM=Kn(),CM=Kn(),PM=Kn(),LM=Kn(),gf=Kn(),fs=Kn(),Oi=Kn(),DM=new U(0,-1,0),NM=new lt,IM=Array.from({length:yi},Kn),ds=[[-.4,30,2,1.5],[-6.5,27.5,5,1.1],[6,27.5,5,1.1],[-.4,27,9,.8],[-8.6,21,2,1],[7.8,21,2,1],[-7.2,14.5,7,.8],[6.6,14.5,7,.8],[-.4,9.5,11,.7],[-10.5,6,2,1],[9.7,6,2,1],[-11,-1,4,1],[10.2,-1,4,1],[-.4,4,12,.6],[-9.5,-8,6,1],[8.7,-8,6,1],[-7,-13.5,8,.9],[6.2,-13.5,8,.9],[-4.5,-19,8,1.2],[3.7,-19,8,1.2],[-.4,-23,6,1.6],[-.4,-17.5,10.5,.7]],rp=6,$t=1/60/rp;class UM{constructor(e,t){this.count=e,this.touch=t;const i=s=>new Float64Array(e*s);this.p=i(3),this.v=i(3),this.w=i(3),this.p0=i(3),this.q=i(4),this.q0=i(4),this.size=i(1),this.touched=i(1),this.sat=i(1),this.depth=i(1),this.eager=i(1),this.was=i(1),this.calm=i(1),this.lay=i(3),this.seen=i(7),this.clear=new Float32Array(e*sf.length/3),this.strain=i(1),this.carried=new Uint8Array(e),this.back=new Uint8Array(e),this.reset()}count;touch;p;q;size;v;w;p0;q0;touched;sat;pole=new Float64Array(ds.length);was;calm;lay;asleep(e){return this.calm[e]>18}n=new Float64Array(3);depth;eager;seen;clear;off=0;fling=0;rnd=fi(7);strength=0;hand={on:!1,x:0,y:0,z:0};carried;strain;back;get load(){let e=0;for(const t of this.carried)e+=t;return e}charge=0;greed=1;onPluck=()=>{};onHome=()=>{};onHit=()=>{};onRoll=()=>{};reset(){const e=this.rnd=fi(7);for(let t=0;t<this.count;t++){this.size[t]=.3+.92*e()**2;const i=e()*6.283,s=60+e()*60,r=t*3;this.eager[t]=9+62*(t*.618%1)**2,this.p[r]=Math.cos(i)*s,this.p[r+1]=(e()-.5)*120,this.p[r+2]=Math.sin(i)*s*.8-10;for(let u=0;u<3;u++)this.v[r+u]=0,this.w[r+u]=(e()-.5)*6;const a=e()-.5,o=e()-.5,l=e()-.5,c=e()-.5,h=Math.hypot(a,o,l,c);this.q.set([a/h,o/h,l/h,c/h],t*4),this.seen[t*7]=1e9,this.touched[t]=-9,this.sat[t]=this.calm[t]=0}this.off=this.fling=this.strength=this.charge=0,this.hand.on=!1,this.carried.fill(0),this.back.fill(0),this.strain.fill(0)}scatter(e){this.fling=e?2:1}contend(){const{p:e,v:t,size:i,hand:s,carried:r,strain:a,back:o}=this,l=Math.hypot(s.x+.4,(s.y-3)*.75);let c=this.load;for(let h=0;h<this.count;h++){const u=h*3,f=(112-e[u+2])/(112-s.z),d=Math.hypot(e[u]-s.x*f,e[u+1]-s.y*f);if(r[h]){if(s.on&&!(l>34&&this.rnd()<(l-34)/40*(.2+.012*c)*(1.5-i[h])/60))continue;const g=Math.max(-9.5,Math.min(8.8,e[u])),_=Math.max(-19,Math.min(29,e[u+1])),v=g*.85-e[u],m=_*.9-e[u+1],x=2-e[u+2],M=Math.hypot(v,m,x)||1,w=Math.min(165,55+2.6*M)/M;t[u]=v*w,t[u+1]=m*w,t[u+2]=x*w,r[h]=0,o[h]=1,c--}else s.on&&!o[h]&&c<80&&d<(this.sat[h]>0?14:24)&&(this.sat[h]<=0||e[u+2]>-3)?(a[h]+=(this.sat[h]>0?(1-d/14)*9:30)/(.5+i[h])/60,a[h]>1&&(a[h]=0,r[h]=1,c++,this.touched[h]=-9,t[u+2]+=46,this.onPluck(c))):a[h]*=.9}}step(e,t){const{p:i,v:s,w:r,size:a,count:o,pole:l}=this,c=this.rnd;if(this.fling){const u=this.fling;this.fling=0,this.off=.22;for(let f=0;f<o;f++){const d=f*3,g=!this.carried[f]&&(u===2||c()>.25),_=c(),v=c(),m=c(),x=c();if(!g)continue;const M=i[d]+.4,w=(i[d+1]-3.2)*.45,A=i[d+2]-1.5,S=Math.hypot(M,w,A)||1,p=(u===2?120:74)*(.55+_*.75);s[d]=(M/S+(v-.5)*.7)*p,s[d+1]=(w/S+(m-.35)*.8)*p,s[d+2]=(A/S+(x-.5)*.7)*p;for(let y=0;y<3;y++)r[d+y]=(c()-.5)*16;this.sat[f]=0}}this.contend(),this.off=Math.max(0,this.off-1/60);{const u=this.off>0?0:1;this.strength+=(u-this.strength)*(u<this.strength?.3:.07)}for(let u=0;u<l.length;u++){let f=0;for(let d=0;d<o;d++){if(this.sat[d]<=0)continue;const g=d*3;(i[g]-ds[u][0])**2+(i[g+1]-ds[u][1])**2+(i[g+2]-ds[u][2])**2<49&&(f+=a[d]**2)}l[u]=ds[u][3]/(1+.78*f)}(this.off>0||this.hand.on)&&this.calm.fill(0);const h=new Float64Array(o);for(let u=0;u<rp;u++)this.sub(e,h);for(let u=0;u<o;u++){{const d=u*3,g=this.lay;this.sat[u]<.6||Math.abs(i[d]-g[d])+Math.abs(i[d+1]-g[d+1])+Math.abs(i[d+2]-g[d+2])>.09?(this.calm[u]=0,g[d]=i[d],g[d+1]=i[d+1],g[d+2]=i[d+2]):this.calm[u]++}const f=this.depth[u]>-.06&&!this.carried[u];if(this.back[u]&&f){const d=Math.min(1,h[u]/110);this.back[u]=0,this.charge=Math.min(1,this.charge+.009*d),this.onHome(d,i[u*3],i[u*3+1])}h[u]>9&&!t&&(e-this.touched[u]>.2?this.onHit(Math.min(1,h[u]/80)):this.onRoll()),f?(this.touched[u]=e,this.sat[u]+=1/60):e-this.touched[u]>.1&&(this.sat[u]=0)}}sub(e,t){const{p:i,v:s,w:r,q:a,p0:o,q0:l,size:c,count:h,n:u,pole:f,touch:d,depth:g}=this,_=this.off>0?0:1;for(let v=0;v<h;v++){if(this.asleep(v)){const q=v*3,W=v*4;for(let V=0;V<3;V++)o[q+V]=i[q+V];for(let V=0;V<4;V++)l[W+V]=a[W+V];continue}const m=v*3,x=i[m],M=i[m+1],w=i[m+2];let A=0,S=0,p=0;if(this.carried[v]){const q=this.hand.x-x,W=this.hand.y-M,V=this.hand.z-w,te=Math.hypot(q,W,V)||1,le=Math.min(900,60*te)/te,Ce=70/(6+te);this.sat[v]=0,s[m]+=(q*le-W*Ce)*$t,s[m+1]+=(W*le+q*Ce)*$t,s[m+2]+=V*le*$t;const $=Math.exp(-3.4*$t);s[m]*=$,s[m+1]*=$,s[m+2]*=$}else{for(let $=0;$<f.length;$++){const se=ds[$],ae=se[0]-x,Me=se[1]-M,B=se[2]-w,X=ae*ae+Me*Me+B*B+3,oe=f[$]/(X*X);A+=ae*oe,S+=Me*oe,p+=B*oe}const q=Math.hypot(A,S,p)||1,W=Math.hypot(x+.4,(M-3.2)*.5,w-1.5),V=Math.max(0,Math.min(1,(26-W)/12));let te=_*(this.eager[v]+900/Math.max(9,W))*this.greed*(1+V*1.6);const le=V>0?.6+V*1.6:.9;if(this.sat[v]>0){d.out(x,M,w,u);const $=this.was[v]>c[v]*.22,se=$?-160:_*340;s[m]+=(-u[0]*se+A/q*te*.1)*$t,s[m+1]+=(-u[1]*se+S/q*te*.1-.6)*$t,s[m+2]+=(-u[2]*se+p/q*te*.1)*$t,te=0}else s[m]+=A/q*te*$t,s[m+1]+=(S/q*te-5)*$t,s[m+2]+=p/q*te*$t,W>26&&(s[m]-=p/q*26*$t,s[m+2]+=A/q*26*$t);const Ce=Math.exp(-le*$t);for(let $=0;$<3;$++)s[m+$]*=Ce}const y=Math.exp(-(this.sat[v]>0?5:.5)*$t);for(let q=0;q<3;q++)r[m+q]*=y,o[m+q]=i[m+q],i[m+q]+=s[m+q]*$t;const T=v*4,b=a[T],C=a[T+1],P=a[T+2],L=a[T+3],N=$t*.5,I=r[m],z=r[m+1],O=r[m+2];l[T]=b,l[T+1]=C,l[T+2]=P,l[T+3]=L,this.put(T,b+N*(I*L+z*P-O*C),C+N*(z*L+O*b-I*P),P+N*(O*L+I*C-z*b),L-N*(I*b+z*C+O*P)),this.was[v]=g[v],g[v]=-9}for(let v=0;v<h;v++)for(let m=v+1;m<h;m++){const x=v*3,M=m*3,w=i[M]-i[x];if(w>2.2||w<-2.2)continue;const A=i[M+1]-i[x+1],S=i[M+2]-i[x+2],p=(c[v]+c[m])*.9,y=w*w+A*A+S*S;if(y>=p*p||y===0)continue;const T=this.asleep(v),b=this.asleep(m);if(T&&b)continue;const C=Math.sqrt(y),P=p-C<.25,L=T&&P?0:1/c[v]**3,N=b&&P?0:1/c[m]**3,I=(p-C)/C/(L+N);i[x]-=w*I*L,i[x+1]-=A*I*L,i[x+2]-=S*I*L,i[M]+=w*I*N,i[M+1]+=A*I*N,i[M+2]+=S*I*N}for(let v=0;v<h;v++){const m=v*3,x=v*4,M=c[v];if(this.asleep(v)||d.far(i[m],i[m+1],i[m+2])>M*1.55)continue;const w=sf,A=2.5/(M*M),S=w.length/3,p=this.clear;let y=this.gone(v),T=y>.3*M;if(T){const b=this.seen,C=v*7;for(let P=0;P<3;P++)b[C+P]=i[m+P];for(let P=0;P<4;P++)b[C+3+P]=a[x+P];y=0}for(let b=0,C=v*S;b<w.length;b+=3,C++){if(!T&&p[C]>y)continue;const P=w[b]*M,L=w[b+1]*M,N=w[b+2]*M,I=a[x],z=a[x+1],O=a[x+2],q=a[x+3],W=2*(z*N-O*L),V=2*(O*P-I*N),te=2*(I*L-z*P),le=P+q*W+z*te-O*V,Ce=L+q*V+O*W-I*te,$=N+q*te+I*V-z*W,se=i[m]+le,ae=i[m+1]+Ce,Me=i[m+2]+$,B=-d.far(se,ae,Me);if(T&&(p[C]=(-B-.08)/1.5-y),B>g[v]&&(g[v]=B),B<=0)continue;d.out(se,ae,Me,u);const X=u[0],oe=u[1],Q=u[2],j=s[m]*X+s[m+1]*oe+s[m+2]*Q;-j>t[v]&&e-this.touched[v]>.03&&(t[v]=-j);const de=Math.min(B,.35*M);this.shove(m,x,le,Ce,$,X,oe,Q,de/(1+this.lever(le,Ce,$,X,oe,Q,A)),A);const pe=w[b]*M,Ne=w[b+1]*M,Re=w[b+2]*M,Xe=l[x],Ze=l[x+1],ct=l[x+2],ut=l[x+3],yt=2*(Ze*Re-ct*Ne),ht=2*(ct*pe-Xe*Re),St=2*(Xe*Ne-Ze*pe);let G=se-(o[m]+pe+ut*yt+Ze*St-ct*ht),we=ae-(o[m+1]+Ne+ut*ht+ct*yt-Xe*St),Ie=Me-(o[m+2]+Re+ut*St+Xe*ht-Ze*yt);const it=G*X+we*oe+Ie*Q;G-=it*X,we-=it*oe,Ie-=it*Q;const fe=Math.hypot(G,we,Ie);if(fe<1e-7){y=this.gone(v);continue}const pt=Math.min(fe,de*2.2+(this.sat[v]>.05?.004:0))/fe;G*=-pt,we*=-pt,Ie*=-pt;const Ue=Math.hypot(G,we,Ie)||1;this.shove(m,x,le,Ce,$,G/Ue,we/Ue,Ie/Ue,Ue/(1+this.lever(le,Ce,$,G/Ue,we/Ue,Ie/Ue,A)),A),y=this.gone(v)}}for(let v=0;v<h;v++){const m=v*3,x=v*4;for(let I=0;I<3;I++)s[m+I]=(i[m+I]-o[m+I])/$t;const M=a[x],w=a[x+1],A=a[x+2],S=a[x+3],p=-l[x],y=-l[x+1],T=-l[x+2],b=l[x+3],C=S*b-M*p-w*y-A*T,P=2/$t*(C<0?-1:1);r[m]=P*(S*p+M*b+w*T-A*y),r[m+1]=P*(S*y-M*T+w*b+A*p),r[m+2]=P*(S*T+M*y-w*p+A*b);const L=Math.hypot(s[m],s[m+1],s[m+2]);if(L>170)for(let I=0;I<3;I++)s[m+I]*=170/L;const N=Math.hypot(r[m],r[m+1],r[m+2]);if(N>22)for(let I=0;I<3;I++)r[m+I]*=22/N}}gone(e){const{p:t,q:i,seen:s}=this,r=e*3,a=e*4,o=e*7,l=i[a],c=i[a+1],h=i[a+2],u=i[a+3],f=l*s[o+3]+c*s[o+4]+h*s[o+5]+u*s[o+6]<0?-1:1;return Math.sqrt((t[r]-s[o])**2+(t[r+1]-s[o+1])**2+(t[r+2]-s[o+2])**2)+2*this.size[e]*Math.sqrt((l-f*s[o+3])**2+(c-f*s[o+4])**2+(h-f*s[o+5])**2+(u-f*s[o+6])**2)}lever(e,t,i,s,r,a,o){const l=t*a-i*r,c=i*s-e*a,h=e*r-t*s;return(l*l+c*c+h*h)*o}shove(e,t,i,s,r,a,o,l,c,h){const{p:u,q:f}=this;u[e]+=a*c,u[e+1]+=o*c,u[e+2]+=l*c;const d=(s*l-r*o)*c*h*.5,g=(r*a-i*l)*c*h*.5,_=(i*o-s*a)*c*h*.5,v=f[t],m=f[t+1],x=f[t+2],M=f[t+3];this.put(t,v+d*M+g*x-_*m,m+g*M+_*v-d*x,x+_*M+d*m-g*v,M-d*v-g*m-_*x)}put(e,t,i,s,r){const a=this.q,o=Math.hypot(t,i,s,r);a[e]=t/o,a[e+1]=i/o,a[e+2]=s/o,a[e+3]=r/o}}const nl=110;class FM{group=new Mn;material;magnet;mesh;clock=_e.begin;constructor(e){this.material=new vt({uniforms:{...zt,uKey:{value:new He(3.1,2.7,4.6)},uShow:{value:1},uDim:{value:new He(1,1,1)}},vertexShader:"varying vec3 vN, vW, vL; void main() { mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.); vW = w.xyz; vL = position + vec3(instanceMatrix[3].w); vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vN, vW, vL; uniform vec3 uKey, uDim; uniform float uShow; ${Yt} ${ui}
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
          c *= uDim * uShow; c = c / (1. + max(c.r, max(c.g, c.b)) * .55); float air = 1. - exp(-pow(max(length(cameraPosition - vW) - 60., 0.) * .0062, 1.3)); c = mix(c, haze(-v), air * uHaze); gl_FragColor = vec4(c, 1.); }`}),this.magnet=new UM(nl,e),this.mesh=new Oc(Oy(),this.material,nl),this.mesh.frustumCulled=!1,this.group.add(this.mesh)}set onHit(e){this.magnet.onHit=e}set onRoll(e){this.magnet.onRoll=e}reset(){this.magnet.reset(),this.clock=_e.begin}scatter(e){this.magnet.scatter(e)}step(e){const t=this.clock+.016666666666666666;this.magnet.charge<1&&by.some(i=>i>this.clock&&i<=t)&&this.scatter(!1),this.magnet.step(t,e),this.clock=t}draw(e){const t=this.magnet,i=new lt,s=new U,r=new Ht,a=new U;e.updateMatrixWorld();for(let o=0;o<nl;o++)this.mesh.setMatrixAt(o,i.compose(s.fromArray(t.p,o*3),r.fromArray(t.q,o*4),a.setScalar(t.size[o])).premultiply(e.matrixWorld));this.mesh.instanceMatrix.needsUpdate=!0}}class OM{mesh;constructor(){this.mesh=new xt(new br(900,48,32),new vt({side:sn,depthWrite:!1,uniforms:{...zt,uShow:{value:1}},vertexShader:"varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform float uShow; ${Yt} ${ui} ${qa} void main() { vec3 n = normalize(d); vec3 c = mix(mix(vec3(.002, .0018, .006), night(n), uNight), mix(haze(n), deep(n), uNight), uHaze); gl_FragColor = vec4(c * uShow, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9}}const kM=Math.PI*2;function zM(n,e,t){const i=t*.28,s=e/2,r=t/2,a=[[-s+i,r],[s-i,r],[s,r-i],[s,-r+i],[s-i,-r],[-s+i,-r],[-s,-r+i],[-s,r-i]],o=[],l=[],c=[],h=[],u=256;for(let d=0;d<8;d++){const g=a[d],_=a[(d+1)%8],v=_[0]-g[0],m=_[1]-g[1],x=Math.hypot(v,m),M=-m/x,w=v/x,A=o.length/3;for(let S=0;S<=u;S++)for(const[p,y]of[[g,0],[_,1]]){const T=S/u*kM,b=n+p[1];o.push(Math.cos(T)*b,Math.sin(T)*b,p[0]),l.push(Math.cos(T)*w,Math.sin(T)*w,M),c.push(S/u,d===0?1+(y?1-i/e:i/e)*.98:d===4?3+y:-1)}for(let S=0;S<u;S++){const p=A+S*2;h.push(p,p+2,p+1,p+1,p+2,p+3)}}const f=new Et;return f.setAttribute("position",new ot(o,3)),f.setAttribute("normal",new ot(l,3)),f.setAttribute("uv",new ot(c,2)),f.setIndex(h),f}function BM(){const e=new Et,t=fi(31),i=Float32Array.from({length:1500*4},t);e.setAttribute("position",new Ke(new Float32Array(1500*3),3)),e.setAttribute("aSeed",new Ke(i,4));const s=new vt({transparent:!0,depthWrite:!1,blending:ws,uniforms:{uTime:{value:0},uShow:{value:0},uPixel:{value:800}},vertexShader:"attribute vec4 aSeed; uniform float uTime, uPixel, uShow; varying float vA; void main() { vec3 p = (aSeed.xyz - .5) * vec3(230., 170., 250.) + vec3(sin(uTime * .11 + aSeed.w * 40.) * 9., mod(uTime * (.5 + aSeed.w) * 1.3 + aSeed.y * 170., 170.) - aSeed.y * 170., cos(uTime * .09 + aSeed.x * 40.) * 9.); vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = .10 + .34 * pow(aSeed.w, 6.); gl_PointSize = clamp(s * uPixel / -mv.z, 1., 7.); vA = uShow * clamp(s * uPixel / -mv.z, .15, 1.) * (.4 + .6 * sin(uTime * .8 + aSeed.x * 60.)) * smoothstep(6., 30., -mv.z); }",fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(1.0, .88, 1.5) * max(vA, 0.) * smoothstep(.5, .1, d), 1.); }"}),r=new wr(e,s);return r.frustumCulled=!1,r.renderOrder=6,r}class GM{group=new Mn;metal;plasma;rings=[];halo;constructor(){this.metal=new vt({side:Gt,transparent:!0,uniforms:{...zt,uShow:{value:0},uTime:{value:0},uNone:{value:0}},vertexShader:"varying vec3 vN, vW; varying vec2 vUv; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vN, vW; varying vec2 vUv; uniform float uShow, uTime; ${Yt} ${ui}
        float groove(float x, float w) { float d = fwidth(x); return 1. - smoothstep(w, w + max(d, .002) * 1.5, abs(x)); }
        float cut(vec2 p) { // graduations and invented characters, engraved in the outer and inner face
          float a = p.x * 360., s = 0.; s = max(s, groove(p.y - .10, .012)); s = max(s, groove(p.y - .90, .012)); s = max(s, groove(p.y - .36, .008));
          float f1 = abs(fract(a) - .5), f10 = abs(fract(a / 10.) - .5); s = max(s, (1. - smoothstep(.06, .06 + fwidth(a) * 1.5, .5 - f1)) * step(.10, p.y) * step(p.y, .24)); s = max(s, (1. - smoothstep(.012, .012 + fwidth(a / 10.) * 1.5, .5 - f10)) * step(.10, p.y) * step(p.y, .36));
          vec2 g = vec2(a / 5., (p.y - .42) / .42); if (g.y > 0. && g.y < 1.) { vec2 id = vec2(floor(g.x), 3.), q = vec2(fract(g.x), g.y); vec3 r = h33(vec3(id, 1.)), t = h33(vec3(id, 7.)); float d = 9.; vec2 A = vec2(.25 + .5 * r.x, .12 + .3 * r.y), B = vec2(.25 + .5 * t.x, .6 + .3 * t.y), C = vec2(.25 + .5 * r.z, .5); vec2 e = B - A, u = q - A; d = min(d, length(u - e * clamp(dot(u, e) / dot(e, e), 0., 1.))); e = C - B; u = q - B; d = min(d, length(u - e * clamp(dot(u, e) / dot(e, e), 0., 1.))); d = min(d, abs(length(q - vec2(.5, .34 + .3 * t.z)) - .13 * step(.45, t.x) - 9. * step(t.x, .45))); s = max(s, 1. - smoothstep(.045, .045 + fwidth(g.x) * 1.4, d)); }
          return s; }
        void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; float s = 0.; if (vUv.y > .999) { vec2 p = vec2(vUv.x, fract(vUv.y - (vUv.y >= 3. ? 3. : 1.))); s = cut(p); }
          float brush = vnoise(vec3(vUv.x * 2600., vUv.y * 40., 1.)); n = normalize(n + (brush - .5) * .10 * vec3(0., 0., 1.)); vec3 rf = reflect(-v, n); float wear = fbm(vW * .11); vec3 f0 = mix(vec3(.34, .31, .42), vec3(.66, .61, .74), wear); float fr = pow(1. - max(dot(n, v), 0.), 5.);
          vec3 c = (f0 + (1. - f0) * fr) * (studio(rf, .24) * .42 + haze(rf) * uHaze * .34); c = mix(c, vec3(.030, .022, .060) + vec3(.55, .42, 1.2) * .10, s * .92);
          float dist = length(cameraPosition - vW); vec3 air = mix(vec3(.004, .0035, .011), haze(-v) , uHaze); c = mix(c, air, (1. - exp(-pow(max(dist - 120., 0.) * .0034, 1.4))) * .85); gl_FragColor = vec4(c, uShow); }`});const e=[[58,3,1,.045,[.4,0,0]],[43.5,1.6,.7,.11,[.46,4.3,0]]];for(const[r,a,o,l,c]of e){const h=new xt(zM(r,a,o),this.metal);h.renderOrder=3,this.rings.push({mesh:h,speed:l,lean:c[0],phase:c[1]}),this.group.add(h)}const t=42e3,i=new Float32Array(t*4);for(let r=0;r<t*4;r++)i[r]=Math.random();const s=new Et;s.setAttribute("position",new Ke(new Float32Array(t*3),3)),s.setAttribute("aSeed",new Ke(i,4)),this.plasma=new vt({transparent:!0,depthWrite:!0,blending:ws,uniforms:{uTime:{value:0},uShow:{value:0},uRadius:{value:47},uPixel:{value:800},uWild:{value:.3}},vertexShader:`attribute vec4 aSeed; uniform float uTime, uRadius, uPixel, uWild, uShow; varying float vA; varying vec3 vC; ${Yt}
        void main() { float life = fract(aSeed.w + uTime * (.22 + .3 * aSeed.z)), a = aSeed.x * 6.28318 + uTime * .55 + life * .9 * (aSeed.z - .2); vec3 ring = vec3(cos(a), 0., sin(a)); vec3 q = ring * 2.4 + vec3(0., uTime * .5, 0.);
          vec3 tear = vec3(vnoise(q * 1.7) - .5, vnoise(q * 1.7 + 17.) - .5, vnoise(q * 1.7 + 41.) - .5); float loose = pow(aSeed.y, 1.7) * (1. + 5. * uWild * vnoise(q * .8 + 5.)); float rag = smoothstep(.30, .62, vnoise(ring * 3.1 + vec3(0., uTime * .7, 0.))); vec3 p = ring * (uRadius + (aSeed.z - .5) * 1.6) + tear * (3.2 + 15. * loose * life) + vec3(0., (aSeed.y - .5) * .7, 0.) + ring * loose * life * 7.;
          vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = mix(.75, .22, loose) * (1. - life * .6); gl_PointSize = clamp(s * uPixel / -mv.z * .58, 1.2, 6.5); vA = (1. - life) * smoothstep(0., .1, life) * uShow * mix(.62, .8, loose) * (.22 + .95 * rag); vC = mix(vec3(1.6, 1.5, 2.6), vec3(.42, .36, 1.9), smoothstep(.0, .8, loose + life * .5)); }`,fragmentShader:"varying float vA; varying vec3 vC; void main() { float d = length(gl_PointCoord - .5); if (d > .46 || vA < .02) discard; float a = smoothstep(.5, .08, d); gl_FragColor = vec4(vC * a * vA * .62, 1.); }"}),this.halo=new wr(s,this.plasma),this.halo.frustumCulled=!1,this.halo.renderOrder=4,this.group.add(this.halo)}place(e,t,i,s){const r=new U(0,0,1),a=new U(1,0,0),o=new Ht,l=new Ht().setFromUnitVectors(r,s.clone().sub(i).normalize());this.group.position.copy(i);for(const c of this.rings){const h=c.phase+e*c.speed*9,u=c.lean+.13*Math.sin(e*.8+c.phase)+t*.12;c.mesh.quaternion.copy(l).multiply(o.setFromAxisAngle(r,h)).multiply(new Ht().setFromAxisAngle(a,u)).multiply(new Ht().setFromAxisAngle(r,e*c.speed*4-h))}this.halo.rotation.set(.3+.07*Math.sin(e*.5)+t*.05,0,.1+.05*Math.cos(e*.37))}}const yc=[{at:-1,from:[0,0,112],aim:[0,0,0],fov:38},{at:_e.glass,from:[0,0,136],aim:[0,-7,0],fov:38},{at:_e.flake,from:[0,-9,188],aim:[0,-31,0],fov:38}],HM=3,VM=n=>yc.findLast(e=>n>=e.at)??yc[0];function WM(n,e){const t=(n-_e.flake)/HM;if(t<0||t>=1)return null;const[,i,s]=yc,r=t*t*t*(t*(t*6-15)+10),a=(o,l)=>[0,o[1]+(l[1]-o[1])*r,o[2]+(l[2]-o[2])*r];return{at:n,from:a([0,i.aim[1]+(i.from[1]-i.aim[1])*e,i.from[2]*e],s.from),aim:a(i.aim,s.aim),fov:s.fov}}const vf="float a = .5 + .5 * sin(t * .92 + 1.3 * sin(t * .37)), b = .5 + .5 * sin(t * .53 + 2. + .8 * sin(t * .23)); return a * a * (3. - 2. * a) * (.40 + .60 * b);";class qM{hand=new ke;charge=0;to=new ke;roll(e){this.to.lerp(this.hand,.03),this.rock.rotation.set(.25+.13*Math.sin(e*.17)-.3*this.to.y,.085*e+.32*Math.sin(e*.13)+.42*this.to.x,.1*Math.sin(e*.11+1))}group=new Mn;uniforms={...zt,uTime:{value:0},uGlow:{value:0},uOpen:{value:0},uFade:{value:1},uAir:{value:1}};rock;air;constructor(){const e=`uniform float uTime;
      float breath(float t) { ${vf} }
      vec4 cells(vec3 p) { vec3 i = floor(p), f = fract(p), id = vec3(0.); float a = 8., b = 8.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), o = h33(i + g), r = g + o - f; float d = dot(r, r); if (d < a) { b = a; a = d; id = i + g + o; } else if (d < b) b = d; } return vec4(id, sqrt(b) - sqrt(a)); }
      vec3 warp(vec3 p) { return p * .98 + .75 * (vec3(vnoise(p * 1.9), vnoise(p * 1.9 + 9.), vnoise(p * 1.9 + 21.)) - .5) + .20 * (vec3(vnoise(p * 7.), vnoise(p * 7. + 9.), vnoise(p * 7. + 21.)) - .5); }
      float seam(vec3 p) { return cells(warp(p)).w; }
      // a breath goes through the stone from one side to the other, and that side wanders
      float late(vec3 p) { return 1.1 * (1. + dot(normalize(p + .01), normalize(vec3(sin(uTime * .11), cos(uTime * .17), sin(uTime * .07 + 2.) + .3)))); }
      float shape(vec3 p) { vec4 c = cells(warp(p)); float up = .035 * breath(uTime - late(c.xyz)) + .05 * vnoise(c.xyz * 3. + uTime * .16); // every plate rides on it for itself
        return 1. + .34 * (fbm(p * 1.4 + 3.) - .45) + .13 * (abs(vnoise(p * 2.6 + 8.) - .5) * 2. - .4) + .03 * (vnoise(p * 7.) - .5) - .07 * smoothstep(.12, .0, c.w) + up * smoothstep(.0, .10, c.w); }`;this.rock=new xt(new Hc(1,60),new vt({uniforms:this.uniforms,transparent:!0,vertexShader:`centroid varying vec3 vL, vW, vN; uniform float uOpen; ${Yt} ${e}
          void main() { vec3 p = normalize(position), t = normalize(cross(p, vec3(.31, .9, .2))), b = cross(p, t); float e = .012; vec3 a0 = p * shape(p), a1 = normalize(p + t * e), a2 = normalize(p + b * e); a1 *= shape(a1); a2 *= shape(a2); vec3 n = normalize(cross(a1 - a0, a2 - a0)); if (dot(n, p) < 0.) n = -n; vL = p; vN = normalize(mat3(modelMatrix) * n); vec4 w = modelMatrix * vec4(a0, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`centroid varying vec3 vL, vW, vN; uniform float uGlow, uOpen, uFade; ${Yt} ${ui} ${e}
          void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); n = normalize(n - (dnoise(vL * 9.) - n * dot(dnoise(vL * 9.), n)) * .16 - (dnoise(vL * 26.) - n * dot(dnoise(vL * 26.), n)) * .06);
            float s = seam(vL), px = min(fwidth(s), .05) + .002, facing = smoothstep(.04, .34, dot(normalize(vN), v)), now = breath(uTime - late(vL)), live = .34 + .55 * vnoise(vL * 2.2 + vec3(0., -uTime * .32, uTime * .11)) + .55 * now, alive = smoothstep(.30, .56, vnoise(vL * 1.5 + 11.)), wide = (.006 + .075 * pow(vnoise(vL * 2.7 + 4.), 2.)) * (.25 + .75 * uGlow) * (1. + .45 * now) * alive + uOpen * 1.6; float core = smoothstep(wide + px, wide * .35, s) * facing, lip = exp(-max(s - wide, 0.) * 26.) * alive * facing; // at the rim a crack is thinner than a pixel, and would glitter
            float rough = fbm3(vL * 3.); vec3 rock = mix(vec3(.006, .005, .008), vec3(.034, .027, .038), rough * rough * 1.6) * (.25 + 1.6 * max(dot(n, normalize(vec3(-.5, .8, .5))), 0.)); vec3 c = rock + (.04 + .3 * rough) * studio(reflect(-v, n), .35) * (.04 + .18 * pow(1. - max(dot(n, v), 0.), 4.));
            float vein = .55 + .9 * vnoise(vL * 5. + vec3(0., -uTime * .55, 0.)); c += vec3(.24, .085, .80) * lip * .60 * uGlow * live * vein; c = mix(c, (vec3(1.5, .85, 3.4) + vec3(3.4, 2.7, 3.2) * smoothstep(wide * .5, 0., s)) * vein * live * 1.35, core * smoothstep(0., .15, uGlow)); c += vec3(2.2, 1.5, 4.) * uOpen * uOpen; gl_FragColor = vec4(c, uFade); }`})),this.air=new xt(new Ai(1,1),new vt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,depthTest:!1,blending:ws,vertexShader:"varying vec2 q; void main() { q = position.xy * 2.; vec4 c = viewMatrix * modelMatrix[3]; c.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec2 q; uniform float uTime, uGlow, uOpen, uAir; ${Yt} float breath(float t) { ${vf} } void main() { float r = length(q); vec2 d = q / max(r, .001); float ray = .55 + .9 * vnoise(vec3(d * 2.6, uTime * .13)) * vnoise(vec3(d * 7., uTime * .21 + 4.)), smoke = .6 + .8 * fbm(vec3(q * 3.2 + vec2(0., -uTime * .06), uTime * .05)); float a = (exp(-r * r * 9.) * .55 + exp(-r * 4.2) * .5 * ray) * smoke * smoothstep(1., .55, r); gl_FragColor = vec4(vec3(.100, .066, .32) * a * uGlow * (.78 + .32 * breath(uTime - 1.1)) * (1. + 14. * uOpen) * uAir, 1.); }`})),this.air.frustumCulled=!1,this.air.renderOrder=.5,this.rock.renderOrder=1,this.group.add(this.rock,this.air)}place(e,t,i,s,r,a){this.uniforms.uAir.value=(1-s)**1.5;const o=1-(1-s)**2,l=o<.4?1+3.5*o:2.4+5*(o-.4);this.uniforms.uTime.value=t;const c=this.charge;this.uniforms.uGlow.value=i*(1+.35*c),this.uniforms.uOpen.value=Math.min(1,.55*Math.min(1,o*1.6)+.07*c*c*(1-o)),this.uniforms.uFade.value=Math.max(0,1-Math.max(0,(o-.35)/.6))**3.5;const h=(2.6+3.6*Math.min(1,i))*l*r*(1+.5*c*o)*(1-.07*c*(1-o));this.rock.scale.setScalar(Math.max(.001,h)),this.roll(t),this.rock.material.depthTest=a,this.rock.renderOrder=a?1:7,this.air.scale.setScalar(74*r*(1+.35*(l-1))),this.group.position.copy(e);{const u=.1*c*c*(1-o)*r;this.group.position.x+=u*Math.sin(t*71),this.group.position.y+=u*Math.sin(t*83+1)}this.group.visible=s<1}}const il=1.36,XM=.97,$M=.5,_f=25,xf=.04;class YM{constructor(e,t){this.rest=e,this.n=e.length/3,this.now=e.slice(),this.last=e.slice(),this.hold=new Float32Array(this.n),this.busy=new Uint8Array(e.length);const i=new Set,s=[];for(let r=0;r<t.length;r+=3)for(let a=0;a<3;a++){const o=t[r+a],l=t[r+(a+1)%3],c=Math.min(o,l)*65536+Math.max(o,l);i.has(c)||(i.add(c),s.push(o,l))}this.thread=Uint16Array.from(s,r=>r*3),this.length=Float32Array.from({length:s.length/2},(r,a)=>Math.hypot(...[0,1,2].map(o=>e[s[a*2]*3+o]-e[s[a*2+1]*3+o])))}rest;hooks=[];strain=0;stirred=0;get settled(){return this.hooks.length>0&&this.held<0&&this.strain-this.stirred>1.8}get hung(){let e=0;for(const t of this.hooks)e+=Math.min(1,Math.hypot(t.at.x-this.rest[t.point],t.at.y-this.rest[t.point+1],t.at.z-this.rest[t.point+2])/30);return e}firm(){const e=new Float32Array(this.n);for(let t=0;t<e.length;t++)e[t]=Math.max(0,(this.hold[t]-.42)/.58);return e}hang(){this.held<0||(this.hooks.push({point:this.held,hold:this.firm(),at:this.goal.clone(),since:this.strain}),this.held=-1,this.near=null,this.stirred=this.strain)}unhook(e,t){let i=t,s=-1;if(this.hooks.forEach((l,c)=>{const h=Math.hypot(l.at.x-e.x,l.at.y-e.y);h<i&&(i=h,s=c)}),s<0)return!1;this.near=null,this.stirred=this.strain;const[r]=this.hooks.splice(s,1),a=this.rest,o=r.point;this.held=o;for(let l=0;l<this.n;l++){const c=Math.hypot(a[l*3]-a[o],a[l*3+1]-a[o+1],a[l*3+2]-a[o+2]);this.hold[l]=c<_f?Math.max(0,1-xf*c):0}return this.goal.copy(r.at),this.grip.set(a[o],a[o+1],a[o+2]),!0}drop(){return this.stirred=this.strain,this.hooks.shift()!==void 0}now;last;n;thread;length;hold;held=-1;busy;near=null;awake=0;goal=new U;tension=0;lean=new U;grip=new U(0,0,-999);get stirs(){return this.awake>0}get holding(){return this.held>=0}grab(e){let t=1/0;const i=this.now,s=this.rest;for(let a=0;a<i.length;a+=3){const o=(i[a]-e.x)**2+(i[a+1]-e.y)**2+(i[a+2]-e.z)**2;o<t&&(t=o,this.held=a)}const r=this.held;this.near=null;for(let a=0;a<this.n;a++){const o=Math.hypot(s[a*3]-s[r],s[a*3+1]-s[r+1],s[a*3+2]-s[r+2]);this.hold[a]=o<_f?Math.max(0,1-xf*o):0}this.grip.set(s[r],s[r+1],s[r+2]),this.goal.set(i[r],i[r+1],i[r+2])}drag(e){this.goal.copy(e)}release(){this.held=-1}reset(){this.hooks.length=0,this.held=-1,this.awake=0,this.now.set(this.rest),this.last.set(this.rest),this.tension=0,this.lean.set(0,0,0)}stretch(e){this.strain+=e/120;const{now:t,rest:i,n:s}=this,r=this.held>=0?[...this.hooks,{point:this.held,hold:this.hold,at:this.goal}]:this.hooks,a=r.map((o,l)=>{const c=l<this.hooks.length?Math.max(0,this.strain-this.hooks[l].since-.42):0,h=l<this.hooks.length?1-.13*(1-Math.exp(-6*c)*Math.cos(11*c))+.022*Math.sin(this.strain*1.35+l*1.9):1,u=o.point;return[i[u]+(o.at.x-i[u])*h-t[u],i[u+1]+(o.at.y-i[u+1])*h-t[u+1],i[u+2]+(o.at.z-i[u+2])*h-t[u+2]]});if(!this.near){const o=new Uint16Array(s);let l=0;for(let c=0;c<s;c++)for(let h=0;h<r.length;h++)if(r[h].hold[c]>0){o[l++]=c;break}this.near=o.subarray(0,l)}for(const o of this.near){const l=o*3;this.busy[l]=1;let c=0,h=0,u=0,f=0,d=0;for(let g=0;g<r.length;g++){const _=r[g].hold[o];if(_>0){const v=_*_*_;c+=a[g][0]*_*v,h+=a[g][1]*_*v,u+=a[g][2]*_*v,f+=v,d++}}d&&f>1e-6&&(t[l]+=c/f,t[l+1]+=h/f,t[l+2]+=u/f)}}step(e=1){const{now:t,last:i,rest:s,n:r,thread:a,length:o,hold:l,busy:c,held:h}=this;if(h>=0||this.hooks.length?this.awake=150:this.awake>0&&this.awake--,this.awake<=0)return this.tension>0?(this.reset(),!0):!1;for(let u=0;u<r*3;u+=3){const f=t[u],d=t[u+1],g=t[u+2],_=s[u]-f,v=s[u+1]-d,m=s[u+2]-g,x=_*_+v*v+m*m;c[u]=x>1e-7||(f-i[u])**2+(d-i[u+1])**2+(g-i[u+2])**2>1e-7?1:0;const M=x<(s[u]-i[u])**2+(s[u+1]-i[u+1])**2+(s[u+2]-i[u+2])**2?$M:XM;t[u]+=(f-i[u])*M+_*il,t[u+1]+=(d-i[u+1])*M+v*il,t[u+2]+=(g-i[u+2])*M+m*il,i[u]=f,i[u+1]=d,i[u+2]=g}for(let u=0;u<2;u++){if(this.hooks.length)this.stretch(e);else if(h>=0){const f=this.goal.x-t[h],d=this.goal.y-t[h+1],g=this.goal.z-t[h+2];for(let _=0,v=0;_<r;_++,v+=3){const m=l[_];m>0&&(c[v]=1,t[v]+=f*m,t[v+1]+=d*m,t[v+2]+=g*m)}}for(let f=0,d=o.length;f<d;f++){const g=u?d-1-f:f,_=a[g*2],v=a[g*2+1];if(!(c[_]|c[v]))continue;const m=t[v]-t[_],x=t[v+1]-t[_+1],M=t[v+2]-t[_+2],w=Math.sqrt(m*m+x*x+M*M);if(w===0)continue;const A=.5*(1-o[g]/w);t[_]+=m*A,t[_+1]+=x*A,t[_+2]+=M*A,t[v]-=m*A,t[v+1]-=x*A,t[v+2]-=M*A}}return h>=0?this.lean.set(t[h]-s[h],t[h+1]-s[h+1],t[h+2]-s[h+2]):this.lean.multiplyScalar(.8),this.tension=Math.min(1,this.lean.length()/30),!0}}const Ss=1,KM=.5,ZM=9,JM=.66,ap=8,Wn=1/60/ap,yf=12;function*QM(n,e,t=130){const i=fi(11),s=n.position,r=s.length/3,a=[],o=new Float32Array(r).fill(1e9),l=y=>{let T=1;for(const b of e)T=Math.min(T,.52+.48*Math.min(1,Math.hypot(s[y*3]-b.on[0],s[y*3+1]-b.on[1],s[y*3+2]-b.on[2])/13));return T},c=new Float32Array(r);for(let y=0;y<r;y++)c[y]=(.75+.5*i())/l(y);for(let y=7,T=0;T<t;T++){yield,a.push(y);let b=-1,C=0;for(let P=0;P<r;P++){const L=Math.hypot(s[P*3]-s[y*3],s[P*3+1]-s[y*3+1],s[P*3+2]-s[y*3+2]);L<o[P]&&(o[P]=L);const N=o[P]*c[P];N>b&&(b=N,C=P)}y=C}const h=Float64Array.from(a.flatMap(y=>[s[y*3],s[y*3+1],s[y*3+2]])),u=(y,T)=>Math.hypot(s[y*3]-h[T*3],s[y*3+1]-h[T*3+1],s[y*3+2]-h[T*3+2]),f=[],d=new Map,g=[],_=[],v=[],m=[],x=[],M=new Int16Array(r),w=new Map;for(let y=0;y<r;y++){y%256===0&&(yield);let T=1e9,b=0;const C=new Float32Array(t);for(let L=0;L<t;L++)C[L]=u(y,L),C[L]<T&&(T=C[L],b=L);M[y]=b;const P=[];for(let L=0;L<t;L++)C[L]<T+1.7&&P.push(L);f.push(P)}const A=(y,T)=>{const b=y*256+T;let C=d.get(b);if(C===void 0){C=g.length/3,d.set(b,C);for(let P=0;P<3;P++)g.push(s[y*3+P]),_.push(n.normal[y*3+P]);for(let P=0;P<4;P++)v.push(n.info[y*4+P]);m.push(T)}return C},S=new Float64Array(t),p=new Float64Array(t*3);for(let y=0;y<n.index.length;y+=3){y%1536===0&&(yield);const[T,b,C]=[n.index[y],n.index[y+1],n.index[y+2]],P=new Set([...f[T],...f[b],...f[C]]);for(const N of P)x.push(A(T,N),A(b,N),A(C,N));const L=M[T];S[L]++;for(let N=0;N<3;N++)p[L*3+N]+=s[T*3+N];for(const[N,I]of[[T,b],[b,C],[C,T]]){const z=Math.min(M[N],M[I]),O=Math.max(M[N],M[I]);if(z!==O){const q=w.get(z*256+O)??[0,0,0,0];q[0]++;for(let W=0;W<3;W++)q[W+1]+=(s[N*3+W]+s[I*3+W])/2;w.set(z*256+O,q)}}}return{R:i,S:h,pos:g,nor:_,inf:v,own:m,idx:x,area:S,sum:p,touch:w,n:t}}class jM{constructor({R:e,S:t,pos:i,nor:s,inf:r,own:a,idx:o,area:l,sum:c,touch:h,n:u},f,d,g,_){this.begin=f,this.knocks=d,this.pose=g,this.water=_,this.count=u;const v=this.geometry;v.setAttribute("position",new ot(i,3)),v.setAttribute("aRest",new ot(i,3)),v.setAttribute("normal",new ot(s,3)),v.setAttribute("aInfo",new Ke(Uint8Array.from(r),4,!0)),v.setAttribute("aShard",new ot(a,1)),v.setIndex(o),v.boundingSphere=new di(new U,120);const m=p=>new Float64Array(u*p),x=[...h.entries()].filter(([,p])=>p[0]>3);this.c=m(3),this.r=m(1),this.mass=m(1),this.p=m(3),this.q=m(4),this.v=m(3),this.w=m(3),this.p0=m(3),this.q0=m(4),this.held=new Uint8Array(u),this.grip=m(1),this.lost=new Uint8Array(u),this.free=new Uint8Array(u);for(let p=0;p<u;p++){const y=Math.max(1,l[p]);for(let T=0;T<3;T++)this.c[p*3+T]=l[p]?c[p*3+T]/y:t[p*3+T];this.r[p]=Math.max(.6,Math.sqrt(y*.055)),this.mass[p]=Math.max(.15,y/550)}this.pair=new Int16Array(x.length*2),this.mid=new Float64Array(x.length*3),this.force=new Float64Array(x.length),this.whole=new Uint8Array(x.length),this.slot=new Int32Array(x.length*2).fill(-1);const M=yf+1,w=new Float32Array(M*u*4).fill(-1),A=new Uint8Array(u);for(let p=0;p<u;p++)w.set([t[p*3],t[p*3+1],t[p*3+2],this.r[p]],p*M*4);x.forEach(([p,y],T)=>{const b=p>>8,C=p&255;this.pair[T*2]=b,this.pair[T*2+1]=C;for(let P=0;P<3;P++)this.mid[T*3+P]=y[P+1]/y[0];this.force[T]=Math.sqrt(y[0])*(.35+1.3*e()*e())});for(let p=0;p<u;p++){const y=Array.from({length:u},(C,P)=>P).filter(C=>C!==p).sort((C,P)=>Math.hypot(t[C*3]-t[p*3],t[C*3+1]-t[p*3+1],t[C*3+2]-t[p*3+2])-Math.hypot(t[P*3]-t[p*3],t[P*3+1]-t[p*3+1],t[P*3+2]-t[p*3+2])),T=y.filter(C=>h.has(Math.min(C,p)*256+Math.max(C,p))),b=[...T,...y.filter(C=>!T.includes(C))].slice(0,yf);for(const C of b){const P=(p*M+1+A[p])*4;w.set([t[C*3],t[C*3+1],t[C*3+2],0],P),x.forEach((L,N)=>{this.pair[N*2]===p&&this.pair[N*2+1]===C&&(this.slot[N*2]=P+3),this.pair[N*2]===C&&this.pair[N*2+1]===p&&(this.slot[N*2+1]=P+3)}),A[p]++}}const S=(p,y,T)=>{const b=new Fc(p,y,T,Nn,mn);return b.needsUpdate=!0,b};this.map=S(w,M,u),this.pieces=S(new Float32Array(u*8),2,u),this.clock=f,this.reset()}begin;knocks;pose;water;geometry=new Et;count;pieces;map;c;r;mass;p;q;v;w;p0;q0;pair;mid;force;whole;held;grip;lost;slot;clock;splashes=[];struck=[];free;onBreak=()=>{};onSplash=()=>{};listen=-1;worn;running=[];blows=[];burstAt=-1;onBurst=()=>{};ends=1/0;hairlines=[];drawn=0;burst(e=new U(0,3,9)){this.burstAt>=0||this.left===0||(this.struck.push({at:this.clock+.001,on:[e.x,e.y,e.z],push:[0,14,92],reach:60,all:!0}),this.burstAt=this.clock,this.now-this.clock<.3&&this.onBurst())}slowed(e){const t=e-this.burstAt;return this.burstAt<0||t<.13?e:this.burstAt+(t<Ss?.13+(t-.13)*.09:.13+(Ss-.13)*.09+t-Ss)}strained=0;head=new lt;turn=new Ht;reset(){const e=fi(5);this.clock=this.begin,this.frame(this.begin),this.splashes.length=0,this.was=1,this.listen=-1,this.worn=new Float64Array(this.whole.length),this.running.length=this.blows.length=0,this.strained=0,this.burstAt=-1,this.now=-1,this.drawn=0,this.struck.length=0;const t=new U;for(let s=0;s<this.count;s++)t.set(this.c[s*3],this.c[s*3+1],this.c[s*3+2]).applyMatrix4(this.head),this.p.set([t.x,t.y,t.z],s*3),this.q.set([this.turn.x,this.turn.y,this.turn.z,this.turn.w],s*4),this.held[s]=1,this.lost[s]=this.free[s]=0,this.grip[s]=1.1+1.6*e();this.v.fill(0),this.w.fill(0),this.whole.fill(1);const i=this.map.image.data;for(const s of this.slot)s>=0&&(i[s]=0);this.map.needsUpdate=!0}frame(e){const t=this.pose(e);this.turn.copy(t.q),this.head.makeRotationFromQuaternion(this.turn).setPosition(t.x,t.y,t.z)}get broken(){let e=0;for(const t of this.whole)e+=1-t;return e/this.whole.length}get sound(){return!this.struck.length&&!this.blows.length&&!this.drawn&&!this.knocks.some(e=>e.at>this.begin&&e.at-1/30<=this.clock)}get left(){let e=0;for(const t of this.held)e+=t;return e/this.count}nearest(e,t,i){let s=8,r=-1;for(let a=0;a<this.count;a++)if(this.held[a]){const o=Math.hypot(this.c[a*3]-e,this.c[a*3+1]-t,this.c[a*3+2]-i);o<s&&(s=o,r=a)}return r}strike(e,t){if(this.nearest(e.x,e.y,e.z)<0)return!1;if(this.crack(e)<1)return!0;if(this.left<JM)return this.burst(e),!0;const i=Math.min(3,this.struck.filter(r=>Math.hypot(r.on[0]-e.x,r.on[1]-e.y,r.on[2]-e.z)<9).length),s=new U(e.x*.07,.25+e.y*.012,.8).normalize().addScaledVector(t,-.3).multiplyScalar(62+10*i);return this.struck.push({at:this.clock+.001,on:[e.x,e.y,e.z],push:[s.x,s.y,s.z],reach:5.8+1.2*i}),!0}crack(e){const{mid:t,worn:i,whole:s,force:r,running:a}=this,o=this.blows.reduce((f,d)=>f+Math.exp(-d.distanceToSquared(e)/60),0),l=6.5+1.6*Math.min(5,o);this.blows.push(e.clone());let c=-1,h=9;for(let f=0;f<i.length;f++)if(s[f]){const d=Math.hypot(t[f*3]-e.x,t[f*3+1]-e.y,t[f*3+2]-e.z);d<h&&(h=d,c=f)}for(let f=0;f<i.length;f++){const d=Math.hypot(t[f*3]-e.x,t[f*3+1]-e.y,t[f*3+2]-e.z),g=i[f],_=.5+.8*(r[f]*7.31%1);i[f]+=f===c?1.3:Math.max(Math.exp(-(((d-h)/2.2)**2)),KM*Math.exp(-((d/l)**2))),s[f]&&g<_&&i[f]>=_&&a.push([f,this.clock+d*.045])}const u=.35*(1-this.left)*this.count*.1;return this.strained=Math.min(1,(1+o+Math.min(1.5,u)+.03*this.blows.length)/ZM)}now=-1;asleep=!1;to(e){if(this.asleep)return;for(e<this.now-1e-4&&this.reset(),this.now=e,this.burstAt<0&&e>=this.ends&&this.left>0&&(this.run(this.ends),this.burst());this.drawn<this.hairlines.length&&this.hairlines[this.drawn][0]<=e;){const[i,s,r,a,o]=this.hairlines[this.drawn++],{mid:l,worn:c,whole:h,force:u}=this;if(!(this.burstAt>=0))for(let f=0;f<c.length;f++){const d=Math.hypot(l[f*3]-s,l[f*3+1]-r,l[f*3+2]-a),g=c[f],_=.5+.8*(u[f]*7.31%1);c[f]+=.95*Math.exp(-((d/o)**2)),h[f]&&g<_&&c[f]>=_&&this.running.push([f,i+d*.03])}}const t=this.slowed(e);t<this.clock-1e-4&&this.reset(),this.run(t)}run(e){if(this.running.length)for(let i=this.running.length-1;i>=0;i--)this.running[i][1]<=e&&(this.part(this.running[i][0]),this.running.splice(i,1));const t=Math.min(...[...this.knocks,...this.struck].map(i=>i.at>this.begin?i.at:1/0))-1/60;if(this.clock<t){this.clock=Math.min(e,t),this.frame(this.clock);const i=new U;for(let s=0;s<this.count;s++)i.set(this.c[s*3],this.c[s*3+1],this.c[s*3+2]).applyMatrix4(this.head).toArray(this.p,s*3),this.turn.toArray(this.q,s*4)}for(;this.clock+1/60<=e+1e-6;)this.step(this.clock+1/60)}step(e){const{p:t,v:i,w:s,c:r,mass:a,count:o,lost:l,r:c}=this,h=new U;for(const u of[...this.knocks,...this.struck])if(u.at>this.clock&&u.at<=e){this.frame(u.at-.001);const f=this.struck.includes(u);if(f&&this.listen<0&&(this.listen=e+.07,this.was=this.left),f)if(u.all)this.held.fill(0);else{const d=this.nearest(...u.on);d>=0&&(this.held[d]=0,this.free[d]=1)}for(let d=0;d<o;d++){const g=d*3,_=Math.hypot(r[g]-u.on[0],r[g+1]-u.on[1],r[g+2]-u.on[2])/u.reach,v=Math.exp(-_*_);if(v<.01)continue;f&&(v>.3||u.all)&&(this.free[d]=1),h.set(r[g]-u.on[0],r[g+1]-u.on[1],r[g+2]-u.on[2]+5).normalize().multiplyScalar(.75*Math.hypot(...u.push)).add(new U(...u.push).multiplyScalar(.55)).multiplyScalar(v/Math.sqrt(a[d]+.35)).applyQuaternion(this.turn),i[g]+=h.x,i[g+1]+=h.y,i[g+2]+=h.z;const m=1.6*v/c[d];s[g]+=h.y*m,s[g+1]-=h.x*m,s[g+2]+=(h.x-h.y)*m*.5}}this.frame(this.clock);for(let u=0;u<ap;u++)this.sub(this.clock+(u+1)*Wn);for(let u=0;u<o;u++)l[u]===1&&t[u*3+1]<this.water&&(l[u]=2,this.splashes.push([this.burstAt<0?e:this.now,t[u*3],t[u*3+2],c[u]]),this.free[u]&&this.onSplash(c[u]),i[u*3]*=.2,i[u*3+1]*=.15,i[u*3+2]*=.2);this.clock=e,this.listen>0&&e>=this.listen&&(this.listen=-1,this.burstAt<0&&this.onBreak(Math.round((this.was-this.left)*this.count)))}was=1;sub(e){const{p:t,q:i,v:s,w:r,p0:a,q0:o,c:l,count:c,held:h,lost:u,grip:f,pair:d,mid:g,force:_,whole:v,r:m}=this,x=new U,M=this.turn;for(let S=0;S<c;S++)if(h[S]){const p=S*3;x.set(l[p],l[p+1],l[p+2]).applyMatrix4(this.head),t[p]-=x.x,t[p+1]-=x.y,t[p+2]-=x.z}const w=M.clone().invert(),A=new Ht;this.frame(e),w.premultiply(M);for(let S=0;S<c;S++)if(h[S]){const p=S*3;x.set(l[p],l[p+1],l[p+2]).applyMatrix4(this.head),t[p]+=x.x,t[p+1]+=x.y,t[p+2]+=x.z,A.fromArray(i,S*4).premultiply(w).toArray(i,S*4)}for(let S=0;S<c;S++){const p=S*3,y=S*4;if(u[S]){s[p+1]-=(u[S]===2?5:46)*Wn;const O=Math.exp(-(u[S]===2?3:.15)*Wn);for(let q=0;q<3;q++)s[p+q]*=O,r[p+q]*=O}else if(!h[S]){x.set(l[p]*1.16,l[p+1]*1.05,l[p+2]*1.2+1.5).applyMatrix4(this.head);const O=Math.exp(-2.1*Wn);for(let W=0;W<3;W++)s[p+W]=(s[p+W]+((W?W===1?x.y:x.z:x.x)-t[p+W])*9*Wn)*O,r[p+W]*=Math.exp(-.55*Wn);const q=Math.hypot(x.x-t[p],x.y-t[p+1],x.z-t[p+2]);(this.free[S]?q>5:q>13&&S*.618%1>.66)&&(u[S]=1)}h[S]&&Math.hypot(s[p],s[p+1],s[p+2])>17*f[S]&&(h[S]=0);for(let O=0;O<3;O++)a[p+O]=t[p+O],t[p+O]+=s[p+O]*Wn;const T=i[y],b=i[y+1],C=i[y+2],P=i[y+3],L=Wn*.5,N=r[p],I=r[p+1],z=r[p+2];o[y]=T,o[y+1]=b,o[y+2]=C,o[y+3]=P,this.put(y,T+L*(N*P+I*C-z*b),b+L*(I*P+z*T-N*C),C+L*(z*P+N*b-I*T),P-L*(N*T+I*b+z*C))}for(let S=0;S<v.length;S++){if(!v[S])continue;const p=d[S*2],y=d[S*2+1];this.arm(p,g,S*3,Zs),this.arm(y,g,S*3,Js);const T=t[y*3]+Js[0]-t[p*3]-Zs[0],b=t[y*3+1]+Js[1]-t[p*3+1]-Zs[1],C=t[y*3+2]+Js[2]-t[p*3+2]-Zs[2],P=Math.hypot(T,b,C),L=1-Math.abs(i[p*4]*i[y*4]+i[p*4+1]*i[y*4+1]+i[p*4+2]*i[y*4+2]+i[p*4+3]*i[y*4+3]);if(P>.055*_[S]||L>9e-4*_[S]||u[p]||u[y]){this.part(S);continue}P>1e-7&&this.pull(p,y,Zs,Js,T/P,b/P,C/P,P);for(let N=0;N<4;N++){const I=i[p*4]*i[y*4]+i[p*4+1]*i[y*4+1]+i[p*4+2]*i[y*4+2]+i[p*4+3]*i[y*4+3]<0?-1:1,z=(i[p*4+N]+I*i[y*4+N])/2;i[p*4+N]+=(z-i[p*4+N])*.5,i[y*4+N]+=(I*z-i[y*4+N])*.5}this.norm(p*4),this.norm(y*4)}for(let S=0;S<c;S++){const p=S*3,y=S*4;if(h[S]){x.set(l[p],l[p+1],l[p+2]).applyMatrix4(this.head);const T=x.x-t[p],b=x.y-t[p+1],C=x.z-t[p+2];if(Math.hypot(T,b,C)>.075*f[S])h[S]=0;else{t[p]+=T*.55,t[p+1]+=b*.55,t[p+2]+=C*.55;const L=i[y]*M.x+i[y+1]*M.y+i[y+2]*M.z+i[y+3]*M.w<0?-1:1;i[y]+=(L*M.x-i[y])*.5,i[y+1]+=(L*M.y-i[y+1])*.5,i[y+2]+=(L*M.z-i[y+2])*.5,i[y+3]+=(L*M.w-i[y+3])*.5,this.norm(y)}}else if(!u[S]){x.set(t[p],t[p+1],t[p+2]).applyMatrix4(eS.copy(this.head).invert());const T=x.x/10.5,b=(x.y-2)/13,C=(x.z+1)/12,P=Math.hypot(T,b,C);P<1&&P>0&&(x.set(x.x/P,(x.y-2)/P+2,(x.z+1)/P-1).applyMatrix4(this.head),t[p]+=(x.x-t[p])*.12,t[p+1]+=(x.y-t[p+1])*.12,t[p+2]+=(x.z-t[p+2])*.12)}}for(let S=0;S<c;S++)if(!h[S]&&u[S]<2){for(let p=S+1;p<c;p++)if(!h[p]&&u[p]<2){const y=t[p*3]-t[S*3],T=t[p*3+1]-t[S*3+1],b=t[p*3+2]-t[S*3+2],C=(m[S]+m[p])*.42,P=y*y+T*T+b*b;if(P<C*C&&P>0){const L=Math.sqrt(P),N=(C-L)/L*.25;t[S*3]-=y*N,t[S*3+1]-=T*N,t[S*3+2]-=b*N,t[p*3]+=y*N,t[p*3+1]+=T*N,t[p*3+2]+=b*N}}}for(let S=0;S<c;S++){const p=S*3,y=S*4;for(let te=0;te<3;te++)s[p+te]=(t[p+te]-a[p+te])/Wn;const T=Math.hypot(s[p],s[p+1],s[p+2]);if(T>160)for(let te=0;te<3;te++)s[p+te]*=160/T;const b=i[y],C=i[y+1],P=i[y+2],L=i[y+3],N=-o[y],I=-o[y+1],z=-o[y+2],O=o[y+3],q=L*O-b*N-C*I-P*z,W=2/Wn*(q<0?-1:1);r[p]=W*(L*N+b*O+C*z-P*I),r[p+1]=W*(L*I-b*z+C*O+P*N),r[p+2]=W*(L*z+b*I-C*N+P*O);const V=Math.hypot(r[p],r[p+1],r[p+2]);if(V>14)for(let te=0;te<3;te++)r[p+te]*=14/V}}part(e){this.whole[e]=0;const t=this.map.image.data;for(const i of[this.slot[e*2],this.slot[e*2+1]])i>=0&&(t[i]=1);this.map.needsUpdate=!0}arm(e,t,i,s){const r=this.q,a=e*4,o=t[i]-this.c[e*3],l=t[i+1]-this.c[e*3+1],c=t[i+2]-this.c[e*3+2],h=r[a],u=r[a+1],f=r[a+2],d=r[a+3],g=2*(u*c-f*l),_=2*(f*o-h*c),v=2*(h*l-u*o);s[0]=o+d*g+u*v-f*_,s[1]=l+d*_+f*g-h*v,s[2]=c+d*v+h*_-u*g}pull(e,t,i,s,r,a,o,l){const{p:c,mass:h,r:u}=this,f=2.5/(u[e]*u[e])/h[e],d=2.5/(u[t]*u[t])/h[t],g=i[1]*o-i[2]*a,_=i[2]*r-i[0]*o,v=i[0]*a-i[1]*r,m=s[1]*o-s[2]*a,x=s[2]*r-s[0]*o,M=s[0]*a-s[1]*r,w=1/h[e],A=1/h[t],S=l/(w+A+(g*g+_*_+v*v)*f+(m*m+x*x+M*M)*d);c[e*3]+=r*S*w,c[e*3+1]+=a*S*w,c[e*3+2]+=o*S*w,c[t*3]-=r*S*A,c[t*3+1]-=a*S*A,c[t*3+2]-=o*S*A,this.spin(e*4,g*S*f,_*S*f,v*S*f),this.spin(t*4,-m*S*d,-x*S*d,-M*S*d)}spin(e,t,i,s){const r=this.q,a=r[e],o=r[e+1],l=r[e+2],c=r[e+3];t*=.5,i*=.5,s*=.5,this.put(e,a+t*c+i*l-s*o,o+i*c+s*a-t*l,l+s*c+t*o-i*a,c-t*a-i*o-s*l)}norm(e){const t=this.q;this.put(e,t[e],t[e+1],t[e+2],t[e+3])}put(e,t,i,s,r){const a=this.q,o=Math.hypot(t,i,s,r);a[e]=t/o,a[e+1]=i/o,a[e+2]=s/o,a[e+3]=r/o}show(){this.frame(this.clock);const e=this.pieces.image.data,t=this.head.clone().invert(),i=this.turn.clone().invert(),s=new U,r=new Ht;for(let a=0;a<this.count;a++){s.set(this.p[a*3],this.p[a*3+1],this.p[a*3+2]).applyMatrix4(t),r.set(this.q[a*4],this.q[a*4+1],this.q[a*4+2],this.q[a*4+3]).premultiply(i);const o=a*3;let l=this.held[a]?0:1;this.lost[a]&&(l=2);const c=new U(this.c[o],this.c[o+1],this.c[o+2]),h=s.sub(c.clone().applyQuaternion(r));e.set([h.x,h.y,h.z,l,r.x,r.y,r.z,r.w],a*8)}this.pieces.needsUpdate=!0}}const Zs=new Float64Array(3),Js=new Float64Array(3),eS=new lt;class tS{grid;nx;nxy;max;at;step;unit;band;constructor(e){const t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));this.grid=new Int8Array(e,4+t),this.nx=i.n[0],this.nxy=i.n[0]*i.n[1],this.max=i.n.map(s=>s-1.001),this.at=i.at,this.step=i.step,this.band=i.band,this.unit=i.band/127}far(e,t,i){const s=(e-this.at[0])/this.step,r=(t-this.at[1])/this.step,a=(i-this.at[2])/this.step,o=this.max;if(!(s>0&&r>0&&a>0&&s<o[0]&&r<o[1]&&a<o[2]))return this.band;const l=s|0,c=r|0,h=a|0,u=s-l,f=r-c,d=a-h,g=this.grid,_=this.nx,v=this.nxy,m=l+_*c+v*h,x=g[m]+(g[m+1]-g[m])*u,M=g[m+_]+(g[m+_+1]-g[m+_])*u,w=g[m+v]+(g[m+v+1]-g[m+v])*u,A=g[m+v+_]+(g[m+v+_+1]-g[m+v+_])*u,S=x+(M-x)*f;return(S+(w+(A-w)*f-S)*d)*this.unit}out(e,t,i,s){const a=this.far(e+.4,t,i)-this.far(e-.4,t,i),o=this.far(e,t+.4,i)-this.far(e,t-.4,i),l=this.far(e,t,i+.4)-this.far(e,t,i-.4),c=Math.hypot(a,o,l);if(c<1e-6){const h=Math.hypot(e,t*.4,i)||1;s[0]=e/h,s[1]=t*.4/h,s[2]=i/h;return}s[0]=a/c,s[1]=o/c,s[2]=l/c}}class nS{target=new Qt(1024,512,{type:hn,depthBuffer:!1,wrapS:Vi});scene=new Ic;eye=new qc(-1,1,1,-1,0,1);constructor(){const{uBack:e,uWorldTime:t}=zt,i=new xt(new Ai(2,2),new vt({uniforms:{uBack:e,uWorldTime:t},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 u; uniform vec3 uBack; uniform float uWorldTime; ${Yt} ${Fy} void main() { float a = (u.x - .5) * 6.2831853, e = (u.y - .5) * 3.1415927; vec3 d = vec3(sin(a) * cos(e), sin(e), -cos(a) * cos(e)); gl_FragColor = vec4(paint(d), fbm(d * vec3(3., 7., 3.) + vec3(0., 0., uWorldTime * .02))); }`}));i.frustumCulled=!1,this.scene.add(i),zt.uAir.value=this.target.texture}async ready(e){e.setRenderTarget(this.target);const t=e.compileAsync(this.scene,this.eye);e.setRenderTarget(null),await t}paint(e){e.setRenderTarget(this.target),e.render(this.scene,this.eye)}}const iS="varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }",Cr="varying vec2 u; uniform vec2 uTexel;",sS=Cr+`
uniform sampler2D tColor, tDepth; uniform vec2 uLens; uniform float uFocus, uRange, uAperture;
float dist(vec2 p) { float z = texture2D(tDepth, p).r * 2. - 1.; return 2. * uLens.x * uLens.y / (uLens.y + uLens.x - z * (uLens.y - uLens.x)); }
void main() {
  vec3 c = vec3(0.); float w = 0., coc = 0., nearest = 1e9;
  for (int i = 0; i < 4; i++) { vec2 p = u + (vec2(float(i & 1), float(i >> 1)) - .5) * uTexel; vec3 s = min(texture2D(tColor, p).rgb, vec3(40.)); float k = 1. / (1. + max(s.r, max(s.g, s.b))); c += s * k; w += k; float d = dist(p); nearest = min(nearest, d); }
  float d = nearest; coc = (d - uFocus); coc = sign(coc) * max(abs(coc) - uRange, 0.) / d * uAperture;
  gl_FragColor = vec4(c / w, clamp(coc, -1., 1.));
}`,rS=Cr+`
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
}`,aS=Cr+`
uniform sampler2D tIn; uniform float uFirst, uKnee;
void main() {
  vec2 t = uTexel; vec3 a = texture2D(tIn, u + t * vec2(-1., -1.)).rgb, b = texture2D(tIn, u + t * vec2(1., -1.)).rgb, c = texture2D(tIn, u + t * vec2(-1., 1.)).rgb, d = texture2D(tIn, u + t * vec2(1., 1.)).rgb, e = texture2D(tIn, u).rgb;
  vec3 s = (a + b + c + d) * .125 + e * .5;
  if (uFirst > .5) { float l = max(s.r, max(s.g, s.b)); s *= smoothstep(uKnee * .5, uKnee * 1.6, l) / (1. + l * .05); }
  gl_FragColor = vec4(s, 1.);
}`,oS=Cr+`
uniform sampler2D tIn, tAdd; uniform float uSpread;
void main() { vec3 s = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += texture2D(tIn, u + vec2(float(x), float(y)) * uTexel).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(s / 16. * uSpread + texture2D(tAdd, u).rgb, 1.); }`,lS=Cr+`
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
}`,Qs=(n,e,t={})=>new vt({vertexShader:iS,fragmentShader:n,uniforms:{uTexel:{value:new ke},...e},defines:t,depthTest:!1,depthWrite:!1}),st=n=>({value:n});class cS{constructor(e,t,i){this.renderer=e;const s=hn;this.target=new Qt(4,4,{type:s,samples:t,depthTexture:new qi(4,4,Un)}),this.half=[0,1].map(()=>new Qt(4,4,{type:s,depthBuffer:!1}));for(let r=0;r<6;r++)this.chain.push(new Qt(4,4,{type:s,depthBuffer:!1})),this.up.push(new Qt(4,4,{type:s,depthBuffer:!1}));this.blur=Qs(rS,{tPrep:st(null),uRadius:st(1),uJitter:st(0)},{TAPS:i}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}renderer;look={focus:160,range:14,aperture:1.25,exposure:1,bloom:.5,knee:1,grain:.05,vignette:.62,fringe:.006,white:0,black:0,sat:1,iris:0,streak:0,ring:0,ringAt:0,ringX:0,ringY:0,time:0};whiteColor=new He("#f3ecff");tint=new He(1,1,1);shadow=new He(.012,.009,.026);target;blind=!1;half;chain=[];up=[];scene=new Ic;eye=new qc(-1,1,1,-1,0,1);quad=new xt(new Ai(2,2));prep=Qs(sS,{tColor:st(null),tDepth:st(null),uLens:st(new ke),uFocus:st(1),uRange:st(1),uAperture:st(1)});blur;down=Qs(aS,{tIn:st(null),uFirst:st(0),uKnee:st(1)});rise=Qs(oS,{tIn:st(null),tAdd:st(null),uSpread:st(.9)});print=Qs(lS,{tColor:st(null),tBlur:st(null),tBloom:st(null),tPrep:st(null),uExposure:st(1),uBloom:st(0),uGrain:st(0),uTime:st(0),uVignette:st(0),uFringe:st(0),uWhite:st(0),uBlack:st(0),uAspect:st(1),uSat:st(1),uIris:st(0),uStreak:st(0),uRing:st(new at),uWhiteColor:st(this.whiteColor),uShadow:st(this.shadow),uTint:st(this.tint)});async ready(){for(const[e,t]of[[this.prep,this.half[0]],[this.blur,this.half[0]],[this.down,this.half[0]],[this.rise,this.half[0]],[this.print,null]]){this.quad.material=e,this.renderer.setRenderTarget(t);const i=this.renderer.compileAsync(this.scene,this.eye);this.renderer.setRenderTarget(null),await i}}settle(){this.renderer.readRenderTargetPixels(this.chain[5],0,0,1,1,new Uint16Array(4))}resize(e,t){this.target.setSize(e,t);for(const i of this.half)i.setSize(Math.ceil(e/2),Math.ceil(t/2));this.chain.forEach((i,s)=>{const r=4<<s;i.setSize(Math.max(2,Math.ceil(e/r)),Math.max(2,Math.ceil(t/r))),this.up[s].setSize(i.width,i.height)})}draw(e,t,i){e.uniforms.uTexel.value.set(1/i.width,1/i.height),this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.eye)}render(e,t){const i=this.look,s=this.renderer,r=(c,h)=>{for(const u in h)c.uniforms[u].value=h[u]};s.setRenderTarget(this.target),s.clear(),s.render(e,t);const[a,o]=this.half;this.prep.uniforms.uLens.value.set(t.near,t.far),r(this.prep,{tColor:this.target.texture,tDepth:this.target.depthTexture,uFocus:i.focus,uRange:i.range,uAperture:i.aperture}),this.draw(this.prep,a,this.target),r(this.blur,{tPrep:a.texture,uRadius:a.height*.03}),this.draw(this.blur,o,a);let l=a;this.chain.forEach((c,h)=>{r(this.down,{tIn:l.texture,uFirst:h===0?1:0,uKnee:i.knee}),this.draw(this.down,c,l),l=c});for(let c=this.chain.length-2;c>=0;c--)r(this.rise,{tIn:l.texture,tAdd:this.chain[c].texture}),this.draw(this.rise,this.up[c],l),l=this.up[c];this.print.uniforms.uRing.value.set(i.ringX,i.ringY,i.ringAt,i.ring),r(this.print,{tColor:this.target.texture,tBlur:o.texture,tBloom:l.texture,tPrep:a.texture,uExposure:i.exposure,uBloom:i.bloom,uGrain:i.grain,uTime:i.time,uVignette:i.vignette,uFringe:i.fringe,uWhite:i.white,uBlack:i.black,uAspect:this.target.width/this.target.height,uSat:i.sat,uIris:i.iris,uStreak:i.streak}),this.blind||this.draw(this.print,null,this.target)}}const uS=[...eM.map(([n,e])=>[n,e*.12]),...Sa.map(n=>[n.at,n.force]),[Ln,1.4,0],[Ln+.06,2.4,0]],sl=2.2,hS=new U(0,-14,128),fS=new U(0,1,0),dS=new ke,ua=new U,rl=new U;function al(n,e,t){const i=n*e+t*17.13,s=Math.floor(i),r=i-s,a=o=>{const l=Math.sin(o*127.1+t*311.7)*43758.5453;return(l-Math.floor(l))*2-1};return Pt(a(s),a(s+1),r*r*r*(r*(r*6-15)+10))}function pS(n){const e=(i,s,r)=>n<i?0:s*(1-Math.exp(-(n-i)/.18))*Math.exp(-(n-i)/r);return Ft(n,[[0,0],[6.5,.17],[16,.13],[23,.19],[28.4,.02],[29.5,.02],[37,.09],[44,.04],[45.3,.04],[54,.1],[63.5,0]])*(1+.28*Math.sin(n*.61+.8)+.16*Math.sin(n*.27+2))+e(_e.soften,.52,2.4)+e(_e.light+.34,.42,2.1)+.16*Zd(n)+Wa.reduce((i,s,r)=>i+e(s,.16+.05*r,.75),0)*(1-Be((n-61)/2.4))}class Mf extends kn{constructor(e){super(),this.one=e}one;traverse(e){e(this.one)}traverseVisible(){}}class mS{constructor(e,t,i){this.renderer=e,this.post=new cS(e,t,i),this.scene.add(this.dust,this.seed.group)}renderer;scene=new Ic;camera=new _n(38,1,2,2200);post;forest=new dM;swarm;sky=new OM;instrument=new GM;dust=BM();seed=new qM;waited=0;chamber;lake;mask;face;ages;vines;rubberAtRest;quarrel;thrown=1;brokeAt=-9;breakImage(){this.time-this.brokeAt>.25&&(this.thrown*=-1,this.brokeAt=this.time,this.quarrel.jolt(this.thrown))}onWin=()=>{};winner=1;onDip=()=>{};onGather=()=>{};runes;get sunk(){const e=this.time;return Be((e-Ln+.05)/.06)*(1-Be((e-zi-.1)/2.6))}springs;shell;touch;skin;turn=1;lean=0;hand=new U(0,0,60);handSeen=0;company=!1;veil;shoved=new U;shoving=new U;shove(e,t,i){this.shoving.add(ua.set(e,t,i)).clampLength(0,60)}orbit=0;spun=0;last=-1;time=0;look={angle:.6,tilt:-.72,far:96,speed:.8};async load(e,t){const i=new Dm,s=async M=>{const w=await M;return t(),w},[,r,a,o,l,c,h,u,f,d,,g]=await Promise.all([s(this.forest.load(i,e).then(()=>{this.scene.add(this.forest.group)})),s(fetch(`${e}data/her.bin`).then(M=>{if(!M.ok)throw new Error(`her ${M.status}`);return M.arrayBuffer()})),s(i.loadAsync(`${e}tex/stone.webp`)),s(i.loadAsync(`${e}tex/stone-n.webp`)),s(i.loadAsync(`${e}img/portrait.webp`)),s(i.loadAsync(`${e}tex/carving.webp`)),s(i.loadAsync(`${e}tex/rubber.webp`)),s(i.loadAsync(`${e}tex/rubber-grain.webp`)),s(fetch(`${e}data/song.bin`).then(M=>M.arrayBuffer())),s(fetch(`${e}data/touch.bin`).then(M=>{if(!M.ok)throw new Error(`touch ${M.status}`);return M.arrayBuffer()})),s(document.fonts.load('600 40px "Gelasio"')),s(i.loadAsync(`${e}tex/skin.webp`))]);this.pulse=new Uint8Array(f),this.wind();const[_,v]=pM(r);this.skin=await rr($a.grow(_)),this.swarm=new FM(new tS(d)),this.springs=new YM(_.cage,_.faces),this.mask=new xt(this.skin.geometry,(this.ages=cf(Zo,Ma,of))[0]),this.veil=new xt(this.skin.geometry,Yy(this.mask.material)),this.vines=new bM(this.forest.uniforms),this.scene.add(this.vines.group),this.rubberAtRest=_.cage,this.mask.material.uniforms.uLaced.value=this.vines.laced,this.mask.material.uniforms.uOut.value=this.vines.out,this.veil.frustumCulled=!1,this.veil.renderOrder=.99,this.scene.add(this.veil);const m={position:this.skin.position,normal:this.skin.normal,info:this.skin.geometry.attributes.aInfo.array,index:this.skin.geometry.index.array};this.shell=new jM(await rr(QM(m,hf)),_e.glass,hf,Xa,Bt-3),this.shell.ends=_e.flake,this.shell.hairlines=iM,await ki(),this.mask.material.uniforms.uPieces.value=this.shell.pieces,this.mask.material.uniforms.uMap.value=this.shell.map;const x=new Et().setAttribute("position",new Ke(this.springs.now,3)).setIndex(new Ke(_.faces,1));x.boundingSphere=new di(new U(0,3,0),90),this.touch=new xt(x),this.touch.matrixAutoUpdate=!1;{const M=await rr($a.grow(v));this.face=new xt(M.geometry,cf(lf)[0]),this.quarrel=new gM(M.geometry,$y(this.face.material,Zo,lf,Ma)),this.scene.add(this.quarrel.group),await ki()}u.wrapS=u.wrapT=Vi,u.anisotropy=8,this.mask.material.uniforms.uCap.value=h,this.mask.material.uniforms.uGrain.value=u,this.face.material.uniforms.uShut.value=.16,this.face.material.uniforms.uCap.value=h,this.face.material.uniforms.uGrain.value=u,this.face.material.uniforms.uBehind.value=this.behind.texture,g.anisotropy=8,this.face.material.uniforms.uSkin.value=g,c.anisotropy=8,this.mask.material.uniforms.uCarve.value=this.face.material.uniforms.uCarve.value=c,this.mask.material.uniforms.uBehind.value=this.behind.texture,this.mask.renderOrder=1,this.face.renderOrder=2,this.mask.frustumCulled=this.face.frustumCulled=!1;{const M=this.face.geometry,w=Gy(M.attributes.aRest.array,M.attributes.normal.array,M.index.array,g.image);await ki(),this.chamber=new Wy(a,o,l,w),this.runes=new MM(w,Bt),this.scene.add(this.runes.points)}await ki();{const M=this.forest.uniforms;this.lake=new Jy(M.uBark.value,M.uBarkN.value,await rr(Zy())),this.scene.add(this.lake.group)}this.scene.add(this.sky.mesh,this.swarm.group,this.face,this.mask,this.instrument.group,this.chamber.group),this.lens()}meets(e){return this.mask.updateMatrixWorld(),this.touch.matrixWorld.copy(this.mask.matrixWorld),e.intersectObject(this.touch,!1)[0]?.point??null}async first(){await this.post.ready(),await this.make(this.seed.group),await this.make(this.dust)}async make(e){this.renderer.setRenderTarget(this.post.target);const t=this.renderer.compileAsync(e,this.camera,this.scene);this.renderer.setRenderTarget(null),await t}async warm(e){const t=new Set,i=[],s=new Set,r=new Set(this.quarrel.group.children);this.scene.traverse(h=>{const u=h.material;if(!(!u||r.has(h))&&!t.has(u)){t.add(u),i.push(h);for(const f of Object.values(u.uniforms??{}))f.value instanceof Kt&&f.value.image&&!f.value.isRenderTargetTexture&&s.add(f.value)}});let a=0;const o=[3,40,80,100,117,123,126,128,132,138],l=s.size+i.length+3+this.ages.length+9+8+o.length,c=()=>(e(++a/l),ki());for(const h of s){const u=h.image;u.decode&&await u.decode().catch(()=>{}),this.renderer.initTexture(h),await c()}for(const h of i)await this.make(new Mf(h)),await c();for(const h of r)await this.make(new Mf(h)),await c();for(const h of this.ages){const u=new xt(this.shell.geometry,h);await this.make(u),await c()}await this.air.ready(this.renderer),this.post.blind=this.shell.asleep=!0;for(let h=0;h<9;h++)this.forest.solo=h,this.draw(3),this.post.settle(),await c();this.forest.solo=-1,await this.rehearse(c);for(const h of o)this.draw(h),this.post.settle(),await c();this.post.blind=this.shell.asleep=!1,this.reset()}touched(){this.flare=1,this.flaredAt=this.waited}flare=0;flaredAt=-9;wait(e,t,i){const s=this.post.look;this.flare*=Math.exp(-3.2*Math.max(0,e-this.waited)),this.waited=e;for(const a of this.scene.children)a.visible=a===this.dust||a===this.seed.group;const r=this.frame(0,!0);this.glow=t*(1+.35*i),this.openSeed(0,Math.max(.35*this.flare,this.glow)*(1+1.6*this.flare),!0),this.seed.group.scale.setScalar(1+.07*this.flare),this.dust.material.uniforms.uTime.value=e,this.dust.material.uniforms.uShow.value=.18*t,zt.uHaze.value=0,Object.assign(s,{time:e,white:0,black:0,iris:0,streak:0,sat:1,exposure:1.12,aperture:.72,grain:.05,bloom:.62+.25*i,knee:1,vignette:.62,focus:r-8,range:22});{const a=(e-this.flaredAt)/.9;s.ring=a<1?1.1*(1-a)**1.5:0,s.ringAt=Pt(.05,.75,1-(1-gt(a))**3),s.ringX=s.ringY=0,s.bloom+=.7*this.flare,s.exposure+=.35*this.flare}this.last=-1,this.post.render(this.scene,this.camera)}glow=1;openSeed(e,t,i=!1){const s=this.forest.uniforms,r=new U(0,3,15),a=gt(e/sl),o=e+this.waited;let l=1;if(i||(this.camera.getWorldDirection(r).multiplyScalar(90).add(this.camera.position),l=90/248*(Math.tan(this.camera.fov*Math.PI/360)/Math.tan(15*Math.PI/360))),this.seed.place(r,o,t,a,l,i),a<1){const c=t*(1+this.seed.charge)*5*Be(e/.9)*(1-a)**2;s.uLamp.value.set(0,3,22).applyMatrix4(this.camera.matrixWorldInverse),s.uLampColor.value.add(new He(2.7,2,8.6).multiplyScalar(c))}}reset(){this.orbit=this.spun=0,this.last=-1,this.swarm.reset(),this.springs.reset(),this.still(),this.skin.follow(this.springs.now),this.look.angle=.6}resize(e,t,i,s=i){this.renderer.getPixelRatio()!==i&&this.renderer.setPixelRatio(i);const r=this.renderer.getSize(new ke);(r.x!==e||r.y!==t)&&this.renderer.setSize(e,t);const a=new ke(Math.round(e*s),Math.round(t*s));this.post.resize(a.x,a.y),this.behind.setSize(Math.ceil(a.x/2),Math.ceil(a.y/2)),this.camera.aspect=e/t,this.height=a.y,this.lens()}height=1;lens(){const e=Math.tan(this.camera.fov*Math.PI/360)*2;this.camera.updateProjectionMatrix(),this.forest.uniforms.uFrame.value=e/2*Math.max(.62,this.camera.aspect),this.forest.uniforms.uPixel.value=e/this.height,this.mask&&this.face&&(this.mask.material.uniforms.uPixel.value=this.face.material.uniforms.uPixel.value=e/this.height),this.runes&&(this.runes.points.material.uniforms.uPixel.value=this.height/e),this.instrument.plasma.uniforms.uPixel.value=this.dust.material.uniforms.uPixel.value=this.height/e}ahead(e){return this.read(this.way,Math.min(e,_e.glass))}climbed(e){const t=Math.max(0,e-_e.soften),i=Math.max(0,Math.min(e,69)-_e.surge);return 7e-4*t*t+.018*Math.max(0,Math.min(e,69)-Xt.last)**2.2+3.4*i**2.6}draw(e){const t=this.last<0||e<this.last||e-this.last>1?0:e-this.last,i=t===0&&e!==this.last;i&&this.jump(),this.lastStep=t,this.last=this.time=e,this.forest.uniforms.uNow.value=e,this.forest.uniforms.uStrokes.value=this.forest.uniforms.uStroke.value.some(l=>e-l.w<5&&e>=l.w)?8:0;const s=e>=_e.glass,r=e>=_e.chamber,a=this.post.look;a.time=e,zt.uWorldTime.value=e,this.feel(e,t,i)&&this.skin.follow(this.springs.now,this.forest.plain&&this.springs.stirs&&!this.springs.settled),this.seed.group.scale.setScalar(1),this.seed.group.visible=!1,this.forest.group.visible=!s,this.sky.mesh.visible=!r,this.mask.visible=!r&&e<_e.rise,this.face.visible=!r,this.quarrel.group.visible=this.veil.visible=!1,this.runes.set(e),this.swarm.group.visible=e<_e.soften,this.dust.visible=!r,this.instrument.group.visible=s&&!r,this.chamber.group.visible=r,this.post.shadow.setRGB(.012,.009,.026),a.white=a.black=a.iris=a.streak=a.ring=0,a.sat=1,a.exposure=1,a.aperture=.72,a.grain=.05,a.bloom=.5,a.knee=1,a.vignette=.62,this.watch(t);{const l=this.forest.uniforms;l.uReach.value+=((this.among&&e<_e.surge?1:0)-l.uReach.value)*(1-Math.exp(-(e<_e.soften?3.2:1.5)*t)),l.uReachWay.value.copy(this.hand).sub(this.camera.position).normalize()}this.vines.group.visible=!s,s&&this.vines.busy&&this.vines.reset(),r?this.drawChamber(e):s?this.drawOrbit(e,t):this.drawForest(e),this.mask?.material.uniforms.uScreen.value.set(this.post.target.width,this.post.target.height);const o=s&&!r;if(o&&this.air.paint(this.renderer),this.lake.group.visible=o,zt.uNight.value=o?1:0,o){const l=this.lake,c=this.post.target;l.resize(c.width,c.height),l.water.material.uniforms.uStill.value=Be((e-_e.flake)/1.5)*(1+.42*Be((e-Dt[0]+.6)/.8)*(1-Be((e-Dt[3])/1.5)));const h=e>_e.flake&&e<tl?this.inTheWater(e):null;l.set(e,this.instrument.plasma.uniforms.uPixel.value,uS,Sa,this.shell.splashes),l.reflect(this.camera),l.water.visible=!1;const u=this.dust.visible;this.dust.visible=!1,this.renderer.setRenderTarget(l.mirror),this.renderer.clear(),l.pillars(.45),this.renderer.render(this.scene,l.eye),l.pillars(1),this.dust.visible=u,l.water.visible=!0,h?.()}if(s&&this.mask.visible){const l=this.face.visible;this.mask.visible=this.face.visible=!1,this.window(e>=_e.shake||this.shell.left<1),this.renderer.setRenderTarget(this.behind),this.renderer.clear(),this.lake.pillars(.6),this.renderer.render(this.scene,this.camera),this.lake.pillars(1),this.mask.visible=!0,this.face.visible=l}this.post.render(this.scene,this.camera)}among=!1;watch(e){const t=this.face.material.uniforms.uGaze.value,i=this.company?1:0,s=this.face.position;t.lerp(dS.set(.02+i*.36*gt((this.hand.x-s.x)/34,-1,1),.04+i*.2*gt((this.hand.y-s.y-3)/26,-1,1)),1-Math.exp(-7*e))}feel(e,t,i){const s=this.swarm,r=this.springs;let a=!1;if(e<_e.soften){e<s.clock-.5&&s.reset();const o=performance.now()+this.patience;for(;s.clock+1/60<=e+1e-6&&(s.step(e-s.clock>.25),!(performance.now()>o)););}{const o=this.shoving,l=this.shoved;o.addScaledVector(l,-260*t).multiplyScalar(Math.exp(-32*t)),l.addScaledVector(o,t),this.struck*=Math.exp(-3.2*t)}if(t===0&&!i)return a;if(e<_e.soften||e>=_e.glass||t===0)return(r.tension>0||r.hooks.length)&&(r.reset(),a=!0),this.owed=0,a;if(this.forest.plain&&r.settled)return this.owed+=t,this.turns=!this.turns,this.turns?!0:(r.step(Math.min(6,this.owed*60)),this.owed=0,!1);for(this.forest.plain&&(this.owed=Math.min(this.owed+t,2/60),Math.abs(this.owed-1/60)<.4/60&&(this.owed=1/60+1e-9)),this.owed=Math.min(this.forest.plain?this.owed:this.owed+t,3/60);this.owed>=1/60;)this.owed-=1/60,a=r.step()||a;return a}owed=0;turns=!1;patience=1/0;pulled=0;lastStep=0;quarrelOn(e,t){const i=this.face,s=i.material.uniforms,r=this.quarrel.group,a=rl.copy(this.hand).project(this.camera).clone(),o=ua.copy(i.position).project(this.camera).clone(),l=(a.x-o.x)*this.camera.aspect,c=rl.set(i.position.x,2*Bt-i.position.y,i.position.z).project(this.camera).y,h=this.company&&Math.abs(l)<.42&&(Math.abs(a.y-o.y)<.4||Math.abs(a.y-c)<.45);this.quarrel.set(e,t,h?l*62-1.6:null),r.position.copy(i.position),r.scale.copy(i.scale);const[u,f]=this.quarrel.at,d=u>1?0:f<-4?2:1;d!==this.winner&&(this.winner=d,e>Dt[0]&&this.onWin(d,h)),s.uSeam.value=.9+1.4*gt((e-Dt[3])/5.6)**2,s.uSea.value=Bt}wasBefore=0;inTheWater(e){const t=this.quarrel.group,i=Be(Ms(e)/.75),s=i+.45*Be((e-Qo[0]+.5)/1.5)+.3*Be((e-Qo[1]+.3)/1.1)+.25*Be((e-Qo[2]+.2)/.8),r=this.face,a=r.visible,o=gt((e-au+.5)/1.1);return this.quarrel.show(e,Math.max(i,.55*Be((e-Dt[0])/1.5)+.45*Be((e-Dt[1]+.3)/1.1)),Pt(.12,.3,o)),r.visible=!1,t.visible=!0,t.updateMatrixWorld(!0),()=>{this.quarrel.show(e,Pt(Math.min(1,s)*.96,1,o),Pt(.45*(1-i),.3,o)),t.updateMatrixWorld(!0),t.visible=s>.001,r.visible=a&&!t.visible}}struck=0;async rehearse(e){const t=this.springs,i=new U,s=this.vines.onTight;this.vines.onTight=()=>{},this.draw(33);for(let r=0;r<8;r++){if(r===0||r===4){const a=r?-1:1;t.grab(i.set(6*a,0,12)),t.drag(i.set(30*a,3,30))}for(let a=0;a<8;a++)t.step(),this.skin.follow(t.now,a%3>0),t.hooks.length&&this.vines.step(1/60,33,t.hooks,t.now,this.rubberAtRest,this.mask);(r===3||r===5)&&t.hang(),this.last=33+r/60,this.draw(33+(r+1)/60),this.post.settle(),await e()}this.vines.onTight=s,t.reset(),this.vines.reset(),this.skin.follow(t.now)}still(){this.vines?.reset(),this.quarrel?.reset(),this.winner=1,this.brokeAt=-9}jump(){this.still(),this.orbit=0}frame(e,t=!1){const i=WM(e,Ft(_e.flake-.05,ef))??VM(e),s=Be((e-Dt[5])/3.8),r=new U(...i.aim).add(ua.set(0,2*s,0)),a=new U(...i.from).lerp(hS,s).sub(r).multiplyScalar(t?262/112:1),o=a.length(),l=t?15:i.fov;return t||a.multiplyScalar(Ft(e,ef)),a.multiplyScalar(Pt(1,.42,this.lean)*Math.min(1.5,Math.max(1,.92/this.camera.aspect))).applyAxisAngle(fS,this.orbit),r.y+=3,this.camera.position.copy(r).add(a),t&&r.set(0,3.5,14),this.camera.fov!==l&&(this.camera.fov=l,this.lens()),e>=_e.glass&&(this.camera.position.y=Math.max(this.camera.position.y,Bt+3.2)),this.camera.lookAt(r),this.camera.updateMatrixWorld(),o}way=new Float32Array(1);turned=new Float32Array(1);wind(){const e=this.pulse.length/3;this.turned=new Float32Array(e+1),this.way=new Float32Array(e+1);for(let t=0;t<e;t++)this.way[t+1]=this.way[t]+pS(t/60)/60;for(let t=_e.glass*60;t<e;t++)this.turned[t+1]=this.turned[t]+.5*this.spinSpeed(t/60)/60}read(e,t){const i=Math.max(0,Math.min(e.length-1.001,t*60)),s=Math.floor(i);return Pt(e[s],e[s+1]??e[s],i-s)}pulse=new Uint8Array(3);hits(e,t){const i=Math.max(0,e*60),s=Math.floor(i),r=this.pulse[s*3+t]??0,a=this.pulse[s*3+3+t]??0;return Pt(r,a,i-s)/255}window(e){const t=this.behind,i=t.width,s=t.height,r=new U;if(t.scissorTest=!e,e)return;let a=1,o=-1,l=1,c=-1;this.mask.updateMatrixWorld();for(let f=0;f<8;f++)r.set(f&1?15:-16,f&2?32:-25,f&4?15:-12).applyMatrix4(this.mask.matrixWorld).project(this.camera),a=Math.min(a,r.x),o=Math.max(o,r.x),l=Math.min(l,r.y),c=Math.max(c,r.y);const h=Math.max(0,Math.floor((a/2+.38)*i)),u=Math.max(0,Math.floor((l/2+.34)*s));t.scissor.set(h,u,Math.min(i,Math.ceil((o/2+.62)*i))-h,Math.min(s,Math.ceil((c/2+.66)*s))-u)}async measure(){let e=1e9;for(let t=0;t<14;t++){const i=performance.now();if(this.post.blind=!0,this.draw(80+t/60),this.post.settle(),this.post.blind=!1,e=Math.min(e,performance.now()-i),t>2&&e>150)break;await ki()}return this.reset(),e}air=new nS;behind=new Qt(4,4,{type:hn});spinSpeed(e){return Ft(e,[[67.5,1.5],[69.6,.35],[71.7,.12],[71.95,.9],[74,.15],[75.5,.12],[75.75,1],[78,.15],[79.3,.12],[79.5,.9],[81,.25],[83.15,.7],[83.35,3],[96.4,2.7],[97.6,.1],[98.3,0],[98.6,1.4],[104,2.2],[113.4,2.8],[113.6,1.1],[120,1.4],[127,.6]])}drawForest(e){const t=this.mask.material.uniforms,i=this.face.material.uniforms,s=this.forest.uniforms,r=this.post.look,a=e>=_e.soften?1:0,o=Math.max(0,e-_e.surge),l=xi(e,_e.gather,2)*(1-a),c=pn(e,_e.soften,.72),h=pn(e,_e.light+.34,1.35),u=Zd(e),f=Ry(e),d=this.springs.lean,g=this.springs.tension,_=a?Ft(e,[[Xt.strain,0],[Xt.last-.6,.5],[Xt.last+.2,.62],[_e.surge,1]]):0,v=105*o**2.6+5.5*_**1.3;this.mask.position.set(.7*Math.sin(e*.43),.9*Math.sin(e*.61+1)+v+1.2*f,6*f),this.mask.rotation.set(.03*Math.sin(e*.37+2),.055*Math.sin(e*.29),.014*Math.sin(e*.33));const m=this.frame(e);this.mask.position.add(this.shoved),this.mask.rotation.x-=this.shoved.y*.004;{const b=this.swarm.magnet;if(!a){const C=b.load/60;this.pulled+=(C-this.pulled)*.08,this.mask.rotation.y+=.16*this.pulled*gt(b.hand.x/40,-1,1),this.mask.rotation.x-=.1*this.pulled*gt((b.hand.y-3)/40,-1,1)}}this.face.position.set(this.mask.position.x+.6,this.mask.position.y-2.2,-19),this.face.rotation.copy(this.mask.rotation),this.face.scale.setScalar(.98),this.face.visible=!0,a&&this.vines.step(this.lastStep,e,this.springs.hooks,this.springs.now,this.rubberAtRest,this.mask),this.veil.visible=a===1&&this.springs.stirs,this.veil.position.copy(this.mask.position),this.veil.quaternion.copy(this.mask.quaternion);{const b=Be(_)+.8*Be(o/.6);this.mask.scale.set((1-.06*b)*(1+.035*f),(1+.11*b)*(1+.05*f),1+.06*f),this.veil.scale.copy(this.mask.scale)}this.mask.geometry=this.skin.geometry,this.mask.material=this.ages[a?Ma:Zo],t.uTime.value=e,i.uWhole.value=1,i.uInner.value=i.uMetal.value=0,i.uTime.value=e;const x=(.02+.98*Be(e/sl))*(1+l*.5+(e<27.5?.42*this.hits(e,2):0));t.uKey.value.setRGB(5,4.5,5.9).multiplyScalar(x*(1+c*3+h*5+.25*u+1.5*f)),t.uFill.value.setRGB(1.15,1.2,3.1).multiplyScalar(x*(1+h*2)),i.uKey.value.copy(t.uKey.value).multiplyScalar(.55),i.uWarm.value=a,i.uDusk.value=1,i.uHandLight.value.copy(this.hand),i.uHandColor.value.setRGB(.7,.5,.8).multiplyScalar(this.handSeen),t.uGaze.value.set(gt((this.hand.x-0)/70,-1,1)*.34*this.handSeen+.05*al(e,.7,40),gt((this.hand.y-18)/60,-1,1)*.16*this.handSeen+.03*al(e,.6,41));const M=[18.5,21.3,24.13,27.32];t.uLid.value=gt(Ft(e,[[15.62,1],[16.02,.05],[17.2,.12]])+(e>17?.04*Math.sin(e*.7)-.1*l:0)+M.reduce((b,C)=>b+(e<C?Be(1-(C-e)/.11):Be(1-(e-C-.04)/.32)),0));const w=t.uGaze.value;w.x+=Ft(e,[[15.9,-.3],[16.7,-.28],[16.84,.02],[19,.02],[19.12,.36],[21.2,.34],[21.34,-.1],[22.7,-.42],[24.5,-.4],[24.66,0],[26.4,.02],[26.52,.26],[27.15,.26],[27.3,0]]),w.y+=Ft(e,[[27.5,0],[29.3,.12]]),s.uClick.value=this.hits(e,2)*Ft(e,[[0,.5],[15,.5],[Xt.tight+.3,.8],[22.6,.9],[23,1.35],[27,1.6],[29.4,2],[29.5,.4],[45.4,.4],[52.9,.9],[58.7,1.5],[63.5,1.3]]),t.uFlash.value=l*.16+c*.6,s.uSwell.value=.12*u+.62*f,t.uCrack.value=0,t.uBass.value.setScalar(this.hits(e,0));const A=.5*Be((e-Xt.tight)/.4)+.5*Be((e-Xt.tighter)/.4),S=this.swarm.magnet.strength*(1+1.3*A);this.swarm.magnet.greed=1+.35*A+1.6*l,t.uField.value=a?.35*u+1.1*f:S*(.3+.45*this.hits(e,0)+.8*l)*(1+1.5*this.swarm.magnet.charge)+9*this.swarm.magnet.charge+16*this.struck+1.6*A+5*xi(e,Xt.melt,3.6)*(1-a)+5*pn(e,Xt.tight,1.1)+6*pn(e,Xt.tighter,1.1),t.uHeat.value=Be((e-Xt.melt)/3.4)*(1-a);const p=this.handSeen*(e<_e.soften?1:.55);if(t.uHandLight.value.copy(this.hand),t.uHandColor.value.setRGB(1.5,1.15,2.6).multiplyScalar(p),s.uLamp.value.copy(this.hand).applyMatrix4(this.camera.matrixWorldInverse),s.uLampColor.value.setRGB(a?2.6:1.1,a?.95:.85,a?1.2:2).multiplyScalar(p*.9),u){const b=Be(u*4);s.uLamp.value.lerp(rl.set(0,4,16).add(this.mask.position).applyMatrix4(this.camera.matrixWorldInverse),b),s.uLampColor.value.multiplyScalar(1-b).add(new He(9.5,5.2,8.6).multiplyScalar(.35*u+1.5*f))}s.uMoon.value.set(-96,118,92).applyMatrix4(this.camera.matrixWorldInverse),s.uMoonColor.value.setRGB(3.3,2.95,4.7).multiplyScalar(x*(.85+.25*al(e,.2,9))*(1+h*5+c*2+o+.3*u+1.7*f)),s.uTime.value=e+this.waited,s.uHer.value.copy(this.mask.position).add(new U(0,3,0)),s.uTension.value=g,s.uHand.value.copy(this.springs.grip).add(this.mask.position),s.uHandPull.value.set(d.x,d.y).multiplyScalar(.55);{const b=Be(e/1.7);s.uDim.value=b,i.uVein.value=0,t.uForestDim.value.setScalar(b),t.uAlpha.value=i.uAlpha.value=Be((e-.1)/.55)}const y=Ft(e,[[0,.08],[sl,1],[27.5,1],[29.4,2.1],[29.5,1.35],[34,1.05],[45,1.1],[64,1.35],[65.3,3]])+h*5+c*2+.5*u+2.6*f;s.uKey.value.setRGB(.62,.52,1).multiplyScalar(y),s.uMist.value.setRGB(.05,.04,.14).multiplyScalar(.55+.45*y),s.uSky.value.setRGB(.1,.09,.2).multiplyScalar(.7+.3*y);{const b=s.uHer.value.clone().applyMatrix4(this.camera.matrixWorldInverse);s.uMid.value.set(b.x/-b.z,b.y/-b.z+.05,-b.z+26),zt.uBack.value.set(0,3,0).sub(this.camera.position).normalize()}const T=Math.max(0,e-_e.soften);s.uFlesh.value=a,s.uFront.value=1.5*(1-Math.exp(-1.25*Math.max(0,T-.42))),s.uWet.value=Pt(.8,1.15,Be(T/3)),s.uBreath.value=.55*pn(e,Xt.tight,1.5)+.7*pn(e,Xt.tighter,1.5)+Ft(e,[[0,.05],[12,.12],[15.4,.22],[22.6,.24],[23.2,.36],[28,.46],[29.5,.3],[40,.2],[52.9,.22],[57,.38],[60,.46],[64,.62]])+.22*a*s.uReach.value,this.openSeed(e,Pt(this.glow,1,Be(e))),this.mask.visible=!0,this.forest.place(this.ahead(e),this.climbed(e),this.camera),a||(this.swarm.draw(this.mask),this.swarm.material.uniforms.uKey.value.copy(t.uKey.value),this.swarm.material.uniforms.uShow.value=x*(1+h*1.5)),this.dust.material.uniforms.uTime.value=e,this.dust.material.uniforms.uShow.value=.1+.25*l+h+.5*u+.5*f+.12*this.handSeen,zt.uHaze.value=0;{const b=Be(T/2.4);this.post.tint.setRGB(Pt(1,1.05,b),Pt(1,.97,b),1),this.post.shadow.setRGB(Pt(.012,.026,b),Pt(.009,.006,b),Pt(.026,.018,b))}r.focus=m-4,r.range=26,r.aperture=1.05,r.white=c**1.4+.42*h**1.6,r.bloom=.5+l*.5+c*1.6+h*1.1+.2*u+.7*f,r.exposure=1.12+o*.4,r.streak=gt((o-.75)/.6)*.34+.16*f*u,this.wave(e,_e.soften,1.4,.06,.84),this.wave(e,Wa[3],1.5,.08,.86,.5),this.wave(e,Wa[6],1.7,.06,.9,.9),r.iris=e>=_e.light&&e<_e.light+.34?.3*Be((e-_e.light)/.34):0,r.black=Be((e-_e.black)/.12)}wave(e,t,i,s,r,a=.95){const o=(e-t)/i,l=this.post.look;if(o<0||o>=1)return;const c=(t>=Ln?new U(0,Bt,0):this.mask.position.clone().add(new U(0,3,0))).project(this.camera);l.ring=a*(1-o),l.ringAt=Pt(s,r,1-(1-o)**4),l.ringX=c.x/2,l.ringY=c.y/2}drawOrbit(e,t){const i=this.mask.material.uniforms,s=this.face.material.uniforms,r=this.post.look;this.orbit+=(this.turn<0?-.16:this.orbit<-.004?.16:0)*t,this.turn>0&&this.orbit>0&&(this.orbit=0),this.spun=this.read(this.turned,e);const a=M=>Sa.reduce((w,A)=>{const S=e-M-A.at;return S<0||S>4?w:w+A.force*(1-Math.exp(-26*S))*Math.exp(-2.1*S)*(.78+.22*Math.cos(6.5*S))},0),o=e*.45,l=e>=_e.shake,c=Math.max(0,e-_e.flake),h=xi(e,81.6,1.4)*(1-xi(e,Xt.groove,.12)),u=(l?.55:e>Xt.groove?.9:.22)*(c?0:1)*this.hits(e,0),f=this.frame(e),d=Ey.some(M=>e>=M&&e<M+Ty)&&e<_e.flake,g=Be((c-1.4)/1.6),_=xc(e,1-Ms(e));this.face.quaternion.copy(_.q),this.face.position.set(.4,-.5-g,-7.5+g*3.5).applyQuaternion(_.q).add(ua.set(_.x,_.y,_.z)),this.face.position.y-=mM(e),s.uVein.value=.9*[125.58,125.95,126.3,126.67].reduce((M,w)=>e<w?M:Math.max(M,Math.exp(-5*(e-w))*(.45+(w-125.58)*.5)),0),this.face.visible=e<tl,this.face.scale.setScalar(.62+.2*g),e>_e.flake&&e<tl?this.quarrelOn(e,t):s.uSea.value=-999;{const M=e-Ln-.02,w=this.lake.crown;w.visible=M>0&&M<.62,w.material.uniforms.uE.value=M}for(const[M,w]of[[Ln,this.onDip],[zi,this.onGather]])this.wasBefore<M&&e>=M&&e-M<.3&&w();this.lake.water.material.uniforms.uDeep.value=.35*pn(e,Ln+.05,1.5)+.85*Be((e-zi+.9)/1.6)*(1-.9*Be((e-zi-2)/3)),this.wasBefore=e,this.mask.geometry=this.shell.geometry,this.mask.material=this.ages[of],this.mask.scale.set(1,1,1);{this.shell.to(e);const M=Xa(this.shell.burstAt<0?e:this.shell.clock);this.mask.position.set(M.x,M.y,M.z),this.mask.quaternion.copy(M.q),this.mask.visible=M.z<150||this.shell.burstAt>=0,this.shell.burstAt>=0&&e-this.shell.burstAt>3.7&&(this.mask.visible=!1),this.mask.visible&&(this.shell.show(),i.uSplit.value=this.shell.sound?0:1)}if(this.shell.burstAt<0&&e<_e.flake){const M=rM(e);this.mask.position.x+=1.5*M,this.mask.position.y+=.5*M,this.mask.rotation.z+=.05*M,this.mask.rotation.y+=.1*M,this.face.position.x+=.9*M,this.face.rotation.y-=.22*M}s.uWhole.value=1,s.uWarm.value=s.uDusk.value=0,i.uAlpha.value=s.uAlpha.value=1;for(const M of[i,s])M.uTime.value=o,M.uFlash.value=M===i?h*(.1+.09*Math.sin(e*46))+.35*pn(e,Xt.groove,.5)+.4*pn(e,_e.shake,.5):0,M.uKey.value.setRGB(4.4,3.9,5.6);i.uMetal.value=Ft(e,[[67.5,.16],[76,.44],[98.4,.6],[113.5,.7]])+.14*Math.abs(a(.12)),i.uCrack.value=l?Sa.reduce((M,w)=>M+.085*(.5+Math.abs(w.force))*xi(e,w.at,.1),0)+.55*aM(e):1;for(const M of[i,s])M.uBass.value.setScalar(u);s.uInner.value=Ft(e,[[98.4,0],[120,.25],[127,.8]]),s.uMetal.value=Ft(e,[[98.4,0],[120,.42],[122.9,.5],[125.4,.1]]);const v=e>=_e.handLight&&e<_e.shake?this.handSeen*xi(e,_e.handLight,1.2):0;for(const M of[i,s])M.uHandLight.value.copy(this.hand),M.uHandColor.value.setRGB(3.4,3,5).multiplyScalar(v);zt.uBack.value.set(0,3,0).sub(this.camera.position).normalize().add(new U(0,.1,0)).normalize(),zt.uHaze.value=d?0:Ft(e,[[67.5,1],[Xt.groove-.02,1],[Xt.groove+.1,.16],[90,.24],[97,.12],[98.38,.06],[98.55,1],[124,1],[126,1.15]]);const m=this.instrument;m.metal.uniforms.uShow.value=Ft(e,[[70,1],[73,.62],[83.1,.62],[83.3,.95],[97,.7],[98.5,.55]])*(1-xi(e,_e.flake,8)),m.metal.uniforms.uTime.value=e,m.plasma.uniforms.uTime.value=o,m.plasma.uniforms.uShow.value=Ft(e,[[67.5,.8],[70,1],[78,1],[88,.7]])*(1-xi(e,_e.flake,8)),m.plasma.uniforms.uWild.value=.25+.6*Math.abs(a(.05)),m.halo.position.y=Ft(e,[[96,-7],[98.4,-19],[113,-19],[115,-9]]),m.place(this.spun,1.6*a(.02),new U(0,3,0),this.camera.position),this.dust.material.uniforms.uTime.value=e,this.dust.material.uniforms.uShow.value=.35,r.focus=f-5,r.range=f>122?90:f>90?26:13,r.aperture=.75*(1-Be((e-Ln)/.5)),r.bloom=d?.16:.24,r.knee=1.7,r.vignette=.5;const x=Be((e-119)/4);if(this.post.tint.setRGB(Pt(.93,1.07,x),Pt(1,.99,x),Pt(1.07,.93,x)),this.shell.burstAt>=0){const M=e-this.shell.burstAt,w=Be((M-.08)/.3)*(1-Be((M-Ss+.15)/1.6)),A=this.shell.burstAt;r.white=Math.max(r.white,.62*pn(e,A,.28)),this.wave(e,A,.95,.02,.9),r.sat=1-.55*w,r.exposure=1-.3*w+.14*Be((M-Ss)/.5)*(1-Be((M-Ss-.5)/1.4)),r.vignette=.5+.35*w,r.bloom+=.5*w+.6*pn(e,A,.5),r.streak=.22*pn(e,A,.35)}{const M=Ms(e);r.fringe=.006+.014*M,r.streak+=.07*M}r.bloom+=.3*pn(e,Ln,.6),e>zi&&(r.bloom*=.5),zt.uHaze.value*=1-.72*Be((e-Ln-.05)/.9),r.black=1-(1-(1-gt((e-_e.black-2.52)/.26))**2)}drawChamber(e){this.post.tint.setRGB(1,1,1);const t=this.chamber,i=this.post.look,s=this.look,r=15+s.far*Math.sin(s.tilt),a=s.far*Math.cos(s.tilt);this.camera.position.set(Math.sin(s.angle)*a,r,Math.cos(s.angle)*a),this.camera.fov!==42&&(this.camera.fov=42,this.lens()),this.camera.lookAt(0,15+25*Be((e-_e.chamber-.4)/4),0),this.camera.updateMatrixWorld(),t.update(e,this.camera,this.instrument.plasma.uniforms.uPixel.value),i.focus=s.far+40,i.range=220,i.aperture=.35,i.bloom=.16,i.vignette=.6,i.exposure=1}}function gS(n,e){const t=Math.min(Math.max(n,e?1:1.5),e?1.5:2),i=[t,...[1.5,1.25].filter(r=>r<t)],s=i[i.length-1];return[...i.map(r=>({fine:r,plain:e})),...e?[]:[{fine:s,plain:!0}],...[1,.8].filter(r=>r<s).map(r=>({fine:r,plain:!0,...e?{bare:!0}:{}}))]}class vS{constructor(e){this.list=e}list;step=0;mean=1/60;slow=0;well=0;since=0;climbed=!1;best=0;from=0;before=0;settled=!1;get now(){return this.list[this.step]}begin(e,t){this.heavy=this.fit(e,t),this.light=this.fit(e*.8,t),this.enter(!1)}fit(e,t){let i=0;const s=this.list.length-1,r=()=>e*(this.list[i].fine/this.list[0].fine)**2*(this.list[i].plain&&!this.list[0].plain?.85:1);for(;i<s&&r()>13.5;)i++;for(;e>9&&i<s&&this.list[i].fine>t&&this.list[i+1].fine>=t&&!this.list[i+1].plain;)i++;return i}heavy=0;light=0;inHeavy=!1;enter(e){this.inHeavy!==e&&(this.inHeavy?this.heavy=this.step:(this.heavy=Math.max(this.heavy,this.step),this.light=this.step)),this.inHeavy=e;const t=e?this.heavy:this.light,i=t!==this.step;return this.go(t,!1),this.best=Math.max(0,t-1),this.before=0,this.mean=1/60,this.settled=!1,i}feel(e,t){if(this.mean+=(e-this.mean)*.05,this.since+=e,this.settled)return!1;if(this.slow=this.mean>1/50?this.slow+e:0,this.well=this.mean<1/56?this.well+e:0,this.slow>(this.mean>1/35?.5:1.2)&&this.since>1.5){if(this.climbed&&this.since<12&&(this.best=this.step+1),!this.before||this.step<=this.from)this.from=this.step,this.before=this.mean;else if(this.area(this.step)<.6*this.area(this.from)&&this.mean>this.before*.93)return this.settled=!0,this.go(this.from,!0);let i=this.step;const s=this.list.length-1;for(;i<s&&(i===this.step||this.area(i)*this.mean>this.area(this.step)*1/52);)i++;if(i!==this.step)return this.go(i,!1)}return t&&this.well>6&&this.step>this.best?(this.before=0,this.go(this.step-1,!0)):!1}area(e){return this.list[e].fine**2*(this.list[e].plain?.85:1)}go(e,t){return this.step=e,this.climbed=t,this.slow=this.well=this.since=0,!0}}const _S="./",op=new URLSearchParams(location.search),lp=matchMedia("(pointer: coarse)").matches,Us=new Dx({antialias:!1,powerPreference:"high-performance"});document.body.append(Us.domElement);const Jt=new jy,At=new mS(Us,4,lp?28:48),ou=()=>Math.min(devicePixelRatio,2),oi=new vS(gS(ou(),lp)),yr=()=>{At.resize(innerWidth,innerHeight,ou(),oi.now.fine),At.forest.plain=oi.now.plain,At.forest.bare=oi.now.bare??!1,At.lake&&(At.lake.plain=oi.now.plain)};addEventListener("resize",yr);yr();const lu=op.has("still");let Gi=performance.now(),Sf=0,ol=0,ll=0;const xS=n=>{const e=Math.min(.1,(n-Gi)/1e3);Gi=n,Sf+=e,ol+=(.12+.88*Jt.grown-ol)*(1-Math.exp(-e*1.8)),ll+=((Jt.near?1:0)-ll)*(1-Math.exp(-e*5)),At.seed.charge=Math.min(1,Math.max(0,At.seed.charge+(Jt.leaving?e/1.4:Jt.holding?e/2.8:-e*1.6))),At.seed.hand.set(Jt.hand.x,Jt.hand.y),At.wait(Sf,ol,ll)};lu||At.first().then(()=>{Gi=performance.now(),Us.setAnimationLoop(xS)});Jt.onTouch=()=>{At.touched(),Ye.core.resume().then(()=>{bt(Ye.hand.stone,1,-9),bt(Ye.hand.knock,.6,-14),(Jt.leaving||Jt.holding)&&Mc()})};const Mc=()=>{Ye.charge.cells.activeVoices.value===0&&Ye.charge.trigger({offset:1.8})};try{let n=0,e=0;const t=()=>Jt.progress(n*.225+e/12*.225);await Promise.all([Cy((i,s)=>{n=i/s,t()}),At.load(_S,()=>{e++,t()})]),lu||(await At.warm(i=>Jt.progress(.45+.52*i)),oi.begin(await At.measure(),ou()),yr(),Jt.progress(1))}catch(n){throw Jt.fail("the light did not catch — please reload"),n}At.lake.plain=oi.now.plain;const yS=Qy(At,Us.domElement);Object.assign(window,{__show:{at:n=>At.draw(n),show:At,engine:Ye,renderer:Us,quality:oi,post:At.post,songTime:jd,startSong:Qd},__ready:!0});if(lu)Jt.remove();else{Jt.onHold=t=>{t?Ye.core.resume().then(()=>{Jt.holding&&Mc()}):Ye.charge.stopAll()},Ly(At.chamber.which,At.chamber.verse.lines.length),await Jt.ready();const n=Number(op.get("t")??0);await Ye.core.resume(),n||(Mc(),await new Promise(t=>setTimeout(t,550))),await Qd(n,n?.4:1.9),Ye.charge.stopAll(),Gi=performance.now(),At.patience=7;let e=!1;Us.setAnimationLoop(t=>{const i=Math.min(.1,(t-Gi)/1e3),s=Gi;Gi=t,yS(i);const r=jd(),a=r>=_e.black+.2&&r<_e.chamber;a!==e&&(e=a,oi.enter(a)&&yr()),At.draw(r),!(document.hidden||t-s>400)&&oi.feel(i,At.post.look.white>.9||At.post.look.black>.97)&&yr()})}
