(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const mc="188",op=0,du=1,lp=2,ua=1,cp=2,Js=3,Si=0,sn=1,Bt=2,xs=0,sr=1,Ms=2,pu=3,mu=4,gc=5,ps=100,up=101,hp=102,fp=103,dp=104,pp=200,Sa=201,mp=202,gp=203,vf=204,ur=205,vp=206,_p=207,xp=208,yp=209,Mp=210,Sp=211,wp=212,bp=213,Ep=214,sl=0,hr=1,rl=2,fr=3,al=4,ol=5,ll=6,cl=7,_f=0,Tp=1,Ap=2,ai=0,xf=1,yf=2,Mf=3,Sf=4,wf=5,bf=6,Ef=7,Tf=300,wi=301,Hi=302,ha=303,fa=304,Vi=1e3,si=1001,ul=1002,Dt=1003,Qa=1004,gu=1005,un=1006,Rp=1007,Ss=1008,yn=1009,Af=1010,Rf=1011,dr=1012,vc=1013,Un=1014,mn=1015,fn=1016,_c=1017,xc=1018,ws=1020,Cf=35902,Pf=35899,Lf=1021,Df=1022,Nn=1023,ci=1026,ti=1027,yc=1028,Mc=1029,Wi=1030,Sc=1031,wc=1033,da=33776,pa=33777,ma=33778,ga=33779,hl=35840,fl=35841,dl=35842,pl=35843,ml=36196,gl=37492,vl=37496,_l=37488,xl=37489,wa=37490,yl=37491,Ml=37808,Sl=37809,wl=37810,bl=37811,El=37812,Tl=37813,Al=37814,Rl=37815,Cl=37816,Pl=37817,Ll=37818,Dl=37819,Nl=37820,Il=37821,Ul=36492,Fl=36494,Ol=36495,kl=36283,zl=36284,ba=36285,Bl=36286,Cp=3200,vu=0,Pp=1,xi="",cn="srgb",Ea="srgb-linear",Ta="linear",_t="srgb",ja=7680,Lp=519,Dp=512,Np=513,Ip=514,Nf=515,Up=516,Fp=517,If=518,Uf=519,Op=35044,Aa=35048,_u="300 es",In=2e3,Ra=2001;function kp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zp(){const n=pr("canvas");return n.style.display="block",n}const xu={};function yu(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ff(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=Ff(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=Ff(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ri(...n){const e=n.join(" ");e in xu||(xu[e]=!0,qe(...n))}function Bp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Gp={[sl]:sl,[rl]:ll,[al]:al,[fr]:ol,[hr]:hr,[ll]:rl,[cl]:cl,[ol]:fr};class Xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eo=Math.PI/180,Gl=180/Math.PI;function yr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function Hp(n,e){return(n%e+e)%e}function to(n,e,t){return(1-t)*n+t*e}function Hl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function bc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=bc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Wp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=bc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class Fe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||c!==d||l!==f||h!==m){let v=c*d+l*f+h*m+u*_;v<0&&(d=-d,f=-f,m=-m,_=-_,v=-v);let g=1-o;if(v<.9995){const y=Math.acos(v),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+_*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+_*o;const y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return no.copy(this).projectOnVector(e),this.sub(no)}reflect(e){return this.sub(no.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const no=new O,Mu=new Gt;class $e{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],v=s[3],g=s[6],y=s[1],M=s[4],w=s[7],A=s[2],S=s[5],p=s[8];return r[0]=a*_+o*y+c*A,r[3]=a*v+o*M+c*S,r[6]=a*g+o*w+c*p,r[1]=l*_+h*y+u*A,r[4]=l*v+h*M+u*S,r[7]=l*g+h*w+u*p,r[2]=d*_+f*y+m*A,r[5]=d*v+f*M+m*S,r[8]=d*g+f*w+m*p,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=u*_,e[1]=(s*l-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(io.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(io.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const io=new $e,Su=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qp(){const n={enabled:!0,workingColorSpace:Ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ea]:{primaries:e,whitePoint:i,transfer:Ta,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}const ot=qp();function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Yi;class Xp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yi===void 0&&(Yi=pr("canvas")),Yi.width=e.width,Yi.height=e.height;const s=Yi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Yi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=pr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(oi(t[i]/255)*255):t[i]=oi(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $p=0;class Ec{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(so(s[a].image)):r.push(so(s[a]))}else r=so(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function so(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}let Yp=0;const ro=new O;class Yt extends Xi{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,i=si,s=si,r=un,a=Ss,o=Nn,c=yn,l=Yt.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=yr(),this.name="",this.source=new Ec(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ro).x}get height(){return this.source.getSize(ro).y}get depth(){return this.source.getSize(ro).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Tf;Yt.DEFAULT_ANISOTROPY=1;class lt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=st(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],v=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+v)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,w=(f+1)/2,A=(g+1)/2,S=(h+d)/4,p=(u+_)/4,x=(m+v)/4;return M>w&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=p/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=x/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=p/r,s=x/r),this.set(i,s,r,t),this}let y=Math.sqrt((v-m)*(v-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(v-m)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kp extends Xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ec(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qt extends Kp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Of extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zp extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ht{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,m,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,m,_,v)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,m,_,v){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,m=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d+_*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,f=a*u,m=o*h,_=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,m=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*c,f=a*l,m=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jp,e,Qp)}lookAt(e,t,i){const s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),di.crossVectors(i,dn),di.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),di.crossVectors(i,dn)),di.normalize(),Lr.crossVectors(dn,di),s[0]=di.x,s[4]=Lr.x,s[8]=dn.x,s[1]=di.y,s[5]=Lr.y,s[9]=dn.y,s[2]=di.z,s[6]=Lr.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],v=i[10],g=i[14],y=i[3],M=i[7],w=i[11],A=i[15],S=s[0],p=s[4],x=s[8],T=s[12],E=s[1],C=s[5],P=s[9],L=s[13],N=s[2],U=s[6],B=s[10],I=s[14],W=s[3],q=s[7],X=s[11],se=s[15];return r[0]=a*S+o*E+c*N+l*W,r[4]=a*p+o*C+c*U+l*q,r[8]=a*x+o*P+c*B+l*X,r[12]=a*T+o*L+c*I+l*se,r[1]=h*S+u*E+d*N+f*W,r[5]=h*p+u*C+d*U+f*q,r[9]=h*x+u*P+d*B+f*X,r[13]=h*T+u*L+d*I+f*se,r[2]=m*S+_*E+v*N+g*W,r[6]=m*p+_*C+v*U+g*q,r[10]=m*x+_*P+v*B+g*X,r[14]=m*T+_*L+v*I+g*se,r[3]=y*S+M*E+w*N+A*W,r[7]=y*p+M*C+w*U+A*q,r[11]=y*x+M*P+w*B+A*X,r[15]=y*T+M*L+w*I+A*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],v=e[11],g=e[15],y=c*f-l*d,M=o*f-l*u,w=o*d-c*u,A=a*f-l*h,S=a*d-c*h,p=a*u-o*h;return t*(_*y-v*M+g*w)-i*(m*y-v*A+g*S)+s*(m*M-_*A+g*p)-r*(m*w-_*S+v*p)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],v=e[14],g=e[15],y=t*o-i*a,M=t*c-s*a,w=t*l-r*a,A=i*c-s*o,S=i*l-r*o,p=s*l-r*c,x=h*_-u*m,T=h*v-d*m,E=h*g-f*m,C=u*v-d*_,P=u*g-f*_,L=d*g-f*v,N=y*L-M*P+w*C+A*E-S*T+p*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return e[0]=(o*L-c*P+l*C)*U,e[1]=(s*P-i*L-r*C)*U,e[2]=(_*p-v*S+g*A)*U,e[3]=(d*S-u*p-f*A)*U,e[4]=(c*E-a*L-l*T)*U,e[5]=(t*L-s*E+r*T)*U,e[6]=(v*w-m*p-g*M)*U,e[7]=(h*p-d*w+f*M)*U,e[8]=(a*P-o*E+l*x)*U,e[9]=(i*E-t*P-r*x)*U,e[10]=(m*S-_*w+g*y)*U,e[11]=(u*w-h*S-f*y)*U,e[12]=(o*T-a*C-c*x)*U,e[13]=(t*C-i*T+s*x)*U,e[14]=(_*M-m*A-v*y)*U,e[15]=(h*A-u*M+d*y)*U,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,_=a*h,v=a*u,g=o*u,y=c*l,M=c*h,w=c*u,A=i.x,S=i.y,p=i.z;return s[0]=(1-(_+g))*A,s[1]=(f+w)*A,s[2]=(m-M)*A,s[3]=0,s[4]=(f-w)*S,s[5]=(1-(d+g))*S,s[6]=(v+y)*S,s[7]=0,s[8]=(m+M)*p,s[9]=(v-y)*p,s[10]=(1-(d+_))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ki.set(s[0],s[1],s[2]).length();const o=Ki.set(s[4],s[5],s[6]).length(),c=Ki.set(s[8],s[9],s[10]).length();r<0&&(a=-a),An.copy(this);const l=1/a,h=1/o,u=1/c;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=In,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let m,_;if(c)m=r/(a-r),_=a*r/(a-r);else if(o===In)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ra)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=In,c=!1){const l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let m,_;if(c)m=1/(a-r),_=a/(a-r);else if(o===In)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ra)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ki=new O,An=new ht,Jp=new O(0,0,0),Qp=new O(1,1,1),di=new O,Lr=new O,dn=new O,bu=new ht,Eu=new Gt;class $n{constructor(e=0,t=0,i=0,s=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class Tc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jp=0;const Tu=new O,Zi=new Gt,Zn=new ht,Dr=new O,Us=new O,em=new O,tm=new Gt,Au=new O(1,0,0),Ru=new O(0,1,0),Cu=new O(0,0,1),Pu={type:"added"},nm={type:"removed"},Ji={type:"childadded",child:null},ao={type:"childremoved",child:null};let oo=!0,lo=!0;class kn extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();const e=new O,t=new $n,i=new Gt,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new $e}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=oo,this.matrixWorldAutoUpdate=lo,this.matrixWorldNeedsUpdate=!1,this.layers=new Tc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(Au,e)}rotateY(e){return this.rotateOnAxis(Ru,e)}rotateZ(e){return this.rotateOnAxis(Cu,e)}translateOnAxis(e,t){return Tu.copy(e).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Au,e)}translateY(e){return this.translateOnAxis(Ru,e)}translateZ(e){return this.translateOnAxis(Cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dr.copy(e):Dr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Us,Dr,this.up):Zn.lookAt(Dr,Us,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Zn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pu),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nm),ao.child=e,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pu),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lo=e}}kn.DEFAULT_UP=new O(0,1,0);class Mn extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const im={type:"move"};class co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),g=this._getHandJoint(l,_);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(im)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Pi={h:0,s:0,l:0};function uo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=Hp(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=uo(a,r,e+1/3),this.g=uo(a,r,e),this.b=uo(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function i(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){const i=kf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return ot.workingToColorSpace(nn.copy(this),e),Math.round(st(nn.r*255,0,255))*65536+Math.round(st(nn.g*255,0,255))*256+Math.round(st(nn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(nn.copy(this),t);const i=nn.r,s=nn.g,r=nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=cn){ot.workingToColorSpace(nn.copy(this),e);const t=nn.r,i=nn.g,s=nn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(Pi),Rn.s===0&&(Rn.h=Pi.h),Pi.s===0&&(Pi.h=Rn.h);const i=to(Rn.h,Pi.h,t),s=to(Rn.s,Pi.s,t),r=to(Rn.l,Pi.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Ve;Ve.NAMES=kf;class Ac extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Cn=new O,Jn=new O,ho=new O,Qn=new O,Qi=new O,ji=new O,Lu=new O,fo=new O,po=new O,mo=new O,go=new lt,vo=new lt,_o=new lt;class yi{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Cn.subVectors(e,t),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Cn.subVectors(s,t),Jn.subVectors(i,t),ho.subVectors(e,t);const a=Cn.dot(Cn),o=Cn.dot(Jn),c=Cn.dot(ho),l=Jn.dot(Jn),h=Jn.dot(ho),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return go.setScalar(0),vo.setScalar(0),_o.setScalar(0),go.fromBufferAttribute(e,t),vo.fromBufferAttribute(e,i),_o.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(go,r.x),a.addScaledVector(vo,r.y),a.addScaledVector(_o,r.z),a}static isFrontFacing(e,t,i,s){return Cn.subVectors(i,t),Jn.subVectors(e,t),Cn.cross(Jn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Cn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return yi.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Qi.subVectors(s,i),ji.subVectors(r,i),fo.subVectors(e,i);const c=Qi.dot(fo),l=ji.dot(fo);if(c<=0&&l<=0)return t.copy(i);po.subVectors(e,s);const h=Qi.dot(po),u=ji.dot(po);if(h>=0&&u<=h)return t.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(Qi,a);mo.subVectors(e,r);const f=Qi.dot(mo),m=ji.dot(mo);if(m>=0&&f<=m)return t.copy(r);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(ji,o);const v=h*m-f*u;if(v<=0&&u-h>=0&&f-m>=0)return Lu.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Lu,o);const g=1/(v+_+d);return a=_*g,o=d*g,t.copy(i).addScaledVector(Qi,a).addScaledVector(ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ei{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nr.copy(i.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fs),Ir.subVectors(this.max,Fs),es.subVectors(e.a,Fs),ts.subVectors(e.b,Fs),ns.subVectors(e.c,Fs),!xo(sm,es,ts,ns,Ir)))return!1;pi.subVectors(ts,es),mi.subVectors(ns,ts),Li.subVectors(es,ns);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Li.z,Li.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Li.z,0,-Li.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Li.y,Li.x,0];return xo(t,es,ts,ns,Ir)?(Ur.crossVectors(pi,mi),t=[Ur.x,Ur.y,Ur.z],xo(t,es,ts,ns,Ir)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const jn=[new O,new O,new O,new O,new O,new O,new O,new O],Pn=new O,Nr=new Ei,es=new O,ts=new O,ns=new O,pi=new O,mi=new O,Li=new O,Fs=new O,Ir=new O,Ur=new O,Di=new O,sm=[1,0,0,0,1,0,0,0,1];function xo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Di.fromArray(n,r);const o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),c=e.dot(Di),l=t.dot(Di),h=i.dot(Di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ut=new O,Fr=new Fe;let rm=0;class Ke extends Xi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Op,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?bc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix3(e),this.setXY(t,Fr.x,Fr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vp(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wp(e,this.array)}}class zf extends Ke{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Bf extends Ke{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends Ke{constructor(e,t,i){super(new Float32Array(e),t,i)}}const am=new Ei,Os=new O,yo=new O;class hi{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):am.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);const t=Os.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Os,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(yo)),this.expandByPoint(Os.copy(e.center).sub(yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let om=0;const vn=new ht,Mo=new kn,is=new O,pn=new Ei,ks=new Ei,Gn=new O,Or=new O,kr=new O;class bt extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kp(e)?Bf:zf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return Mo.lookAt(e),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,pn.min),kr.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Or),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Or.addVectors(pn.min,ks.min),kr.addVectors(pn.max,ks.max),pn.expandByPoint(Or),pn.expandByPoint(kr)):(pn.expandByPoint(ks.min),pn.expandByPoint(ks.max))}pn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Gn.fromBufferAttribute(o,l),c&&(is.fromBufferAttribute(e,l),Gn.add(is)),s=Math.max(s,i.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new O,c[T]=new O;const h=new O,u=new O,d=new O,f=new Fe,m=new Fe,_=new Fe,v=new O,g=new O;function y(T,E,C){l[T]=l[E]=l[C]=1,h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,C),u.sub(h),d.sub(h),m.sub(f),_.sub(f);const P=1/(m.x*_.y-_.x*m.y);isFinite(P)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(P),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(P),o[T].add(v),o[E].add(v),o[C].add(v),c[T].add(g),c[E].add(g),c[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,E=M.length;T<E;++T){const C=M[T],P=C.start,L=C.count;for(let N=P,U=Math.min(e.count,P+L);N<U;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const w=new O,A=new O,S=new O,p=new O;function x(T){S.fromBufferAttribute(s,T),p.copy(S);const E=o[T];w.copy(E),w.sub(S.multiplyScalar(S.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),A.crossVectors(p,E);const P=A.dot(c[T])<0?-1:1;a.setXYZW(T,w.x,w.y,w.z,P)}for(let T=0,E=i.count;T<E;++T)l[T]&&x(T);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ke(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),_=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,v),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let _=0,v=c.length;_<v;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let g=0;g<h;g++)d[m++]=l[f++]}return new Ke(d,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bt,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const So=new O,lm=new O,cm=new $e;class Dn{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=So.subVectors(i,t).cross(lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(So),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||cm.getNormalMatrix(e),s=this.coplanarPoint(So).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let um=0;class Mr extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=sr,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vf,this.blendDst=ur,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ja,this.stencilZFail=ja,this.stencilZPass=ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Dn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ei=new O,wo=new O,zr=new O,Br=new O;class Rc{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wo.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),Br.copy(this.origin).sub(wo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(zr),o=Br.dot(this.direction),c=-Br.dot(zr),l=Br.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wo).addScaledVector(zr,d),f}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);const i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,_=t.y-a.y,v=t.z-a.z,g=i.x-a.x,y=i.y-a.y,M=i.z-a.z,w=Math.abs(c),A=Math.abs(l),S=Math.abs(h);let p,x,T,E,C,P,L,N,U,B,I,W;if(w>=A&&w>=S?(T=c,P=u,U=m,W=g,c>=0?(p=l,x=h,E=d,C=f,L=_,N=v,B=y,I=M):(p=h,x=l,E=f,C=d,L=v,N=_,B=M,I=y)):A>=S?(T=l,P=d,U=_,W=y,l>=0?(p=h,x=c,E=f,C=u,L=v,N=m,B=M,I=g):(p=c,x=h,E=u,C=f,L=m,N=v,B=g,I=M)):(T=h,P=f,U=v,W=M,h>=0?(p=c,x=l,E=u,C=d,L=m,N=_,B=g,I=y):(p=l,x=c,E=d,C=u,L=_,N=m,B=y,I=g)),T===0)return null;const q=p/T,X=x/T,se=1/T,he=E-q*P,Le=C-X*P,$=L-q*U,ce=N-X*U,fe=B-q*W,we=I-X*W,F=fe*ce-we*$,V=he*we-Le*fe,re=$*Le-ce*he;if(s){if(F<0||V<0||re<0)return null}else if((F<0||V<0||re<0)&&(F>0||V>0||re>0))return null;const Q=F+V+re;if(Q===0)return null;const j=se*(F*P+V*U+re*W);return(Q>0?j<0:j>0)?null:this.at(j/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gf extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=_f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Du=new ht,Ni=new Rc,Gr=new hi,Nu=new O,Hr=new O,Vr=new O,Wr=new O,Iu=new O,Uu=new O,Fu=new O,qr=new Fe,Xr=new Fe,$r=new Fe,bo=new lt,Yr=new lt,Ou=new O,Kr=new O;class xt extends kn{constructor(e=new bt,t=new Gf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const c=this.morphTargetInfluences;if(a&&c){Yr.setScalar(0);for(let l=0,h=a.length;l<h;l++){const u=c[l];u!==0&&(bo.fromBufferAttribute(a[l],t),o?Yr.addScaledVector(bo,u):Yr.addScaledVector(bo.sub(i),u))}i.add(Yr)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(Gr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Gr,Nu)===null||Ni.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Du.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Du),!(i.boundingBox!==null&&Ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const v=d[m],g=a[v.materialIndex],y=Math.max(v.start,f.start),M=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let w=y,A=M;w<A;w+=3){const S=o.getX(w),p=o.getX(w+1),x=o.getX(w+2);s=Zr(this,g,e,i,l,h,u,S,p,x),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let v=m,g=_;v<g;v+=3){const y=o.getX(v),M=o.getX(v+1),w=o.getX(v+2);s=Zr(this,a,e,i,l,h,u,y,M,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const v=d[m],g=a[v.materialIndex],y=Math.max(v.start,f.start),M=Math.min(c.count,Math.min(v.start+v.count,f.start+f.count));for(let w=y,A=M;w<A;w+=3){const S=w,p=w+1,x=w+2;s=Zr(this,g,e,i,l,h,u,S,p,x),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let v=m,g=_;v<g;v+=3){const y=v,M=v+1,w=v+2;s=Zr(this,a,e,i,l,h,u,y,M,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function hm(n,e,t,i,s,r,a,o){let c;if(e.side===sn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Si,o),c===null)return null;Kr.copy(o),Kr.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Kr);return l<t.near||l>t.far?null:{distance:l,point:Kr.clone(),object:n}}function Zr(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Hr),n.getVertexAttribute("position",c,Vr),n.getVertexAttribute("position",l,Wr);const h=hm(n,e,t,i,Hr,Vr,Wr,Ou);if(h){const u=new O;yi.getBarycoord(Ou,Hr,Vr,Wr,u),s&&(n.getVertexAttribute("uv",o,qr),n.getVertexAttribute("uv",c,Xr),n.getVertexAttribute("uv",l,$r),h.uv=new Fe().addScaledVector(qr,u.x).addScaledVector(Xr,u.y).addScaledVector($r,u.z)),r&&(n.getVertexAttribute("uv1",o,qr),n.getVertexAttribute("uv1",c,Xr),n.getVertexAttribute("uv1",l,$r),h.uv1=new Fe().addScaledVector(qr,u.x).addScaledVector(Xr,u.y).addScaledVector($r,u.z)),a&&(n.getVertexAttribute("normal",o,Iu),n.getVertexAttribute("normal",c,Uu),n.getVertexAttribute("normal",l,Fu),h.normal=new O().addScaledVector(Iu,u.x).addScaledVector(Uu,u.y).addScaledVector(Fu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new O,materialIndex:0};yi.getNormal(Hr,Vr,Wr,d.normal),h.face=d,h.barycoord=u}return h}class Cc extends Yt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Dt,h=Dt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ca extends Ke{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ss=new ht,ku=new ht,Jr=[],zu=new Ei,fm=new ht,zs=new xt,Bs=new hi;class Pc extends xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ca(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ss),zu.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(zu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ss),Bs.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(i),e.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),ku.multiplyMatrices(i,ss),zs.matrixWorld=ku,zs.raycast(e,Jr);for(let a=0,o=Jr.length;a<o;a++){const c=Jr[a];c.instanceId=r,c.object=this,t.push(c)}Jr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cc(new Float32Array(s*this.count),s,this.count,yc,mn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ii=new hi,dm=new Fe(.5,.5),Qr=new O;class Pa{constructor(e=new Dn,t=new Dn,i=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=In,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],v=r[10],g=r[11],y=r[12],M=r[13],w=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,g-m,A-y).normalize(),s[1].setComponents(l+a,f+h,g+m,A+y).normalize(),s[2].setComponents(l+o,f+u,g+_,A+M).normalize(),s[3].setComponents(l-o,f-u,g-_,A-M).normalize(),i)s[4].setComponents(c,d,v,w).normalize(),s[5].setComponents(l-c,f-d,g-v,A-w).normalize();else if(s[4].setComponents(l-c,f-d,g-v,A-w).normalize(),t===In)s[5].setComponents(l+c,f+d,g+v,A+w).normalize();else if(t===Ra)s[5].setComponents(c,d,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);const t=dm.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Qr.x=s.normal.x>0?e.max.x:e.min.x,Qr.y=s.normal.y>0?e.max.y:e.min.y,Qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bu=new ht;class Lc{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Pa),i[s].setFromProjectionMatrix(Bu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Pa),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Lc().copy(this)}}class pm extends Mr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Gu=new ht,Vl=new Rc,jr=new hi,ea=new O;class Sr extends kn{constructor(e=new bt,t=new pm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,e.ray.intersectsSphere(jr)===!1)return;Gu.copy(s).invert(),Vl.copy(e.ray).applyMatrix4(Gu);const o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,_=f;m<_;m++){const v=l.getX(m);ea.fromBufferAttribute(u,v),Hu(ea,v,c,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)ea.fromBufferAttribute(u,m),Hu(ea,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Hu(n,e,t,i,s,r,a){const o=Vl.distanceSqToPoint(n);if(o<t){const c=new O;Vl.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Hf extends Yt{constructor(e=[],t=wi,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vf extends Yt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qi extends Yt{constructor(e,t,i=Un,s,r,a,o=Dt,c=Dt,l,h=ci,u=1){if(h!==ci&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ec(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Wf extends qi{constructor(e,t=Un,i=wi,s,r,a=Dt,o=Dt,c,l=ci){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class qf extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ps extends bt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function m(_,v,g,y,M,w,A,S,p,x,T){const E=w/p,C=A/x,P=w/2,L=A/2,N=S/2,U=p+1,B=x+1;let I=0,W=0;const q=new O;for(let X=0;X<B;X++){const se=X*C-L;for(let he=0;he<U;he++){const Le=he*E-P;q[_]=Le*y,q[v]=se*M,q[g]=N,l.push(q.x,q.y,q.z),q[_]=0,q[v]=0,q[g]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(he/p),u.push(1-X/x),I+=1}}for(let X=0;X<x;X++)for(let se=0;se<p;se++){const he=d+se+U*X,Le=d+se+U*(X+1),$=d+(se+1)+U*(X+1),ce=d+(se+1)+U*X;c.push(he,Le,ce),c.push(Le,$,ce),W+=6}o.addGroup(f,W,T),f+=W,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Dc extends bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new O,h=new Fe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Nc extends bt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],v=i/2;let g=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function y(){const w=new O,A=new O;let S=0;const p=(t-e)/i;for(let x=0;x<=r;x++){const T=[],E=x/r,C=E*(t-e)+e;for(let P=0;P<=s;P++){const L=P/s,N=L*c+o,U=Math.sin(N),B=Math.cos(N);A.x=C*U,A.y=-E*i+v,A.z=C*B,u.push(A.x,A.y,A.z),w.set(U,p,B).normalize(),d.push(w.x,w.y,w.z),f.push(L,1-E),T.push(m++)}_.push(T)}for(let x=0;x<s;x++)for(let T=0;T<r;T++){const E=_[T][x],C=_[T+1][x],P=_[T+1][x+1],L=_[T][x+1];(e>0||T!==0)&&(h.push(E,C,L),S+=3),(t>0||T!==r-1)&&(h.push(C,P,L),S+=3)}l.addGroup(g,S,0),g+=S}function M(w){const A=m,S=new Fe,p=new O;let x=0;const T=w===!0?e:t,E=w===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,v*E,0),d.push(0,E,0),f.push(.5,.5),m++;const C=m;for(let P=0;P<=s;P++){const N=P/s*c+o,U=Math.cos(N),B=Math.sin(N);p.x=T*B,p.y=v*E,p.z=T*U,u.push(p.x,p.y,p.z),d.push(0,E,0),S.x=U*.5+.5,S.y=B*.5*E+.5,f.push(S.x,S.y),m++}for(let P=0;P<s;P++){const L=A+P,N=C+P;w===!0?h.push(N,N+1,L):h.push(N+1,N,L),x+=3}l.addGroup(g,x,w===!0?1:2),g+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ic extends bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new O,w=new O,A=new O;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],w),f(t[S+2],A),c(M,w,A,y)}function c(y,M,w,A){const S=A+1,p=[];for(let x=0;x<=S;x++){p[x]=[];const T=y.clone().lerp(w,x/S),E=M.clone().lerp(w,x/S),C=S-x;for(let P=0;P<=C;P++)P===0&&x===S?p[x][P]=T:p[x][P]=T.clone().lerp(E,P/C)}for(let x=0;x<S;x++)for(let T=0;T<2*(S-x)-1;T++){const E=Math.floor(T/2);T%2===0?(d(p[x][E+1]),d(p[x+1][E]),d(p[x][E])):(d(p[x][E+1]),d(p[x+1][E+1]),d(p[x+1][E]))}}function l(y){const M=new O;for(let w=0;w<r.length;w+=3)M.x=r[w+0],M.y=r[w+1],M.z=r[w+2],M.normalize().multiplyScalar(y),r[w+0]=M.x,r[w+1]=M.y,r[w+2]=M.z}function h(){const y=new O;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const w=v(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;a.push(w,1-A)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){const M=a[y+0],w=a[y+2],A=a[y+4],S=Math.max(M,w,A),p=Math.min(M,w,A);S>.9&&p<.1&&(M<.2&&(a[y+0]+=1),w<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){const w=y*3;M.x=e[w+0],M.y=e[w+1],M.z=e[w+2]}function m(){const y=new O,M=new O,w=new O,A=new O,S=new Fe,p=new Fe,x=new Fe;for(let T=0,E=0;T<r.length;T+=9,E+=6){y.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),w.set(r[T+6],r[T+7],r[T+8]),S.set(a[E+0],a[E+1]),p.set(a[E+2],a[E+3]),x.set(a[E+4],a[E+5]),A.copy(y).add(M).add(w).divideScalar(3);const C=v(A);_(S,E+0,y,C),_(p,E+2,M,C),_(x,E+4,w,C)}}function _(y,M,w,A){A<0&&y.x===1&&(a[M]=y.x-1),w.x===0&&w.z===0&&(a[M]=A/2/Math.PI+.5)}function v(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ic(e.vertices,e.indices,e.radius,e.detail)}}class Uc extends Ic{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Uc(e.radius,e.detail)}}class Ti extends bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],_=[],v=[];for(let g=0;g<h;g++){const y=g*d-a;for(let M=0;M<l;M++){const w=M*u-r;m.push(w,-y,0),_.push(0,0,1),v.push(M/o),v.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){const M=y+l*g,w=y+l*(g+1),A=y+1+l*(g+1),S=y+1+l*g;f.push(M,w,S),f.push(w,A,S)}this.setIndex(f),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fc extends bt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=e;const d=(t-e)/s,f=new O,m=new Fe;for(let _=0;_<=s;_++){for(let v=0;v<=i;v++){const g=r+v/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){const v=_*(i+1);for(let g=0;g<i;g++){const y=g+v,M=y,w=y+i+1,A=y+i+2,S=y+1;o.push(M,w,S),o.push(w,A,S)}}this.setIndex(o),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class wr extends bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new O,d=new O,f=[],m=[],_=[],v=[];for(let g=0;g<=i;g++){const y=[],M=g/i,w=a+M*o,A=e*Math.cos(w),S=Math.sqrt(e*e-A*A);let p=0;g===0&&a===0?p=.5/t:g===i&&c===Math.PI&&(p=-.5/t);for(let x=0;x<=t;x++){const T=x/t,E=s+T*r;u.x=-S*Math.cos(E),u.y=A,u.z=S*Math.sin(E),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),v.push(T+p,1-M),y.push(l++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){const M=h[g][y+1],w=h[g][y],A=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&f.push(M,w,S),(g!==i-1||c<Math.PI)&&f.push(w,A,S)}this.setIndex(f),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function bs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Vu(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Vu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function an(n){const e={};for(let t=0;t<n.length;t++){const i=bs(n[t]);for(const s in i)e[s]=i[s]}return e}function Vu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const gm={clone:bs,merge:an};var vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vt extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=mm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class xm extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ym extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mm extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Eo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Wu(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Wu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Wu(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Sm{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const wm=new Sm;class Oc{constructor(e){this.manager=e!==void 0?e:wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";const rs=new WeakMap;class bm extends Oc{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Eo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=rs.get(a);u===void 0&&(u=[],rs.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=pr("img");function c(){h(),t&&t(this);const u=rs.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}rs.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Eo.remove(`image:${e}`);const d=rs.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(u)}rs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Eo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Em extends Oc{constructor(e){super(e)}load(e,t,i,s){const r=new Yt,a=new bm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}const ta=new O,na=new Gt,Hn=new O;class $f extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ta,na,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const gi=new O,qu=new Fe,Xu=new Fe;class _n extends $f{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,qu,Xu),t.subVectors(Xu,qu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(eo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class kc extends $f{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const as=-90,os=1;class zc extends kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(as,os,e,t);s.layers=this.layers,this.add(s);const r=new _n(as,os,e,t);r.layers=this.layers,this.add(r);const a=new _n(as,os,e,t);a.layers=this.layers,this.add(a);const o=new _n(as,os,e,t);o.layers=this.layers,this.add(o);const c=new _n(as,os,e,t);c.layers=this.layers,this.add(c);const l=new _n(as,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===In)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Tm extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const $u=new ht;class Am{constructor(e,t,i=0,s=1/0){this.ray=new Rc(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Tc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $u.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(e,t=!0,i=[]){return Wl(e,this,i,t),i.sort(Yu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Wl(e[s],this,i,t);return i.sort(Yu),i}}function Yu(n,e){return n.distance-e.distance}function Wl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Wl(r[a],e,t,!0)}}function Ku(n,e,t,i){const s=Rm(i);switch(t){case Lf:return n*e;case yc:return n*e/s.components*s.byteLength;case Mc:return n*e/s.components*s.byteLength;case Wi:return n*e*2/s.components*s.byteLength;case Sc:return n*e*2/s.components*s.byteLength;case Df:return n*e*3/s.components*s.byteLength;case Nn:return n*e*4/s.components*s.byteLength;case wc:return n*e*4/s.components*s.byteLength;case da:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fl:case pl:return Math.max(n,16)*Math.max(e,8)/4;case hl:case dl:return Math.max(n,8)*Math.max(e,8)/2;case ml:case gl:case _l:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vl:case wa:case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ul:case Fl:case Ol:return Math.ceil(n/4)*Math.ceil(e/4)*16;case kl:case zl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ba:case Bl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rm(n){switch(n){case yn:case Af:return{byteLength:1,components:1};case dr:case Rf:case fn:return{byteLength:2,components:1};case _c:case xc:return{byteLength:2,components:4};case Un:case vc:case mn:return{byteLength:4,components:1};case Cf:case Pf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mc}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mc);function Yf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Cm(n){const e=new WeakMap;function t(c,l){const h=c.array,u=c.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,h){const u=l.array,d=l.updateRanges;if(n.bindBuffer(h,c),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){const _=d[f],v=d[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){const v=d[m];n.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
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
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,M0=`#ifdef USE_ANISOTROPY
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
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
#endif`,A0=`uniform sampler2D dfgLUT;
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
}`,R0=`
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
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
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform float backgroundBlurriness;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,kg=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,$g=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,Kg=`#define NORMAL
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,Qg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,ev=`#define STANDARD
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
}`,tv=`#define TOON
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
}`,nv=`#define TOON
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
}`,iv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,av=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,lv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Pm,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Nm,alphatest_fragment:Im,alphatest_pars_fragment:Um,aomap_fragment:Fm,aomap_pars_fragment:Om,batching_pars_vertex:km,batching_vertex:zm,begin_vertex:Bm,beginnormal_vertex:Gm,bsdfs:Hm,iridescence_fragment:Vm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Ym,color_fragment:Km,color_pars_fragment:Zm,color_pars_vertex:Jm,color_vertex:Qm,common:jm,defaultnormal_vertex:e0,displacementmap_pars_vertex:t0,displacementmap_vertex:n0,emissivemap_fragment:i0,emissivemap_pars_fragment:s0,colorspace_fragment:r0,colorspace_pars_fragment:a0,envmap_fragment:o0,envmap_common_pars_fragment:l0,envmap_pars_fragment:c0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:M0,envmap_vertex:h0,fog_vertex:f0,fog_pars_vertex:d0,fog_fragment:p0,fog_pars_fragment:m0,gradientmap_pars_fragment:g0,lightmap_pars_fragment:v0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:x0,lights_pars_begin:y0,lights_toon_fragment:S0,lights_toon_pars_fragment:w0,lights_phong_fragment:b0,lights_phong_pars_fragment:E0,lights_physical_fragment:T0,lights_physical_pars_fragment:A0,lights_fragment_begin:R0,lights_fragment_maps:C0,lights_fragment_end:P0,lightprobes_pars_fragment:L0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:N0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:U0,map_fragment:F0,map_pars_fragment:O0,map_particle_fragment:k0,map_particle_pars_fragment:z0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:G0,morphinstance_vertex:H0,morphcolor_vertex:V0,morphnormal_vertex:W0,morphtarget_pars_vertex:q0,morphtarget_vertex:X0,normal_fragment_begin:$0,normal_fragment_maps:Y0,normal_pars_fragment:K0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:tg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:rg,project_vertex:ag,dithering_fragment:og,dithering_pars_fragment:lg,roughnessmap_fragment:cg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:fg,shadowmap_vertex:dg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:vg,skinnormal_vertex:_g,specularmap_fragment:xg,specularmap_pars_fragment:yg,tonemapping_fragment:Mg,tonemapping_pars_fragment:Sg,transmission_fragment:wg,transmission_pars_fragment:bg,uv_pars_fragment:Eg,uv_pars_vertex:Tg,uv_vertex:Ag,worldpos_vertex:Rg,background_vert:Cg,background_frag:Pg,backgroundCube_vert:Lg,backgroundCube_frag:Dg,cube_vert:Ng,cube_frag:Ig,depth_vert:Ug,depth_frag:Fg,distance_vert:Og,distance_frag:kg,equirect_vert:zg,equirect_frag:Bg,linedashed_vert:Gg,linedashed_frag:Hg,meshbasic_vert:Vg,meshbasic_frag:Wg,meshlambert_vert:qg,meshlambert_frag:Xg,meshmatcap_vert:$g,meshmatcap_frag:Yg,meshnormal_vert:Kg,meshnormal_frag:Zg,meshphong_vert:Jg,meshphong_frag:Qg,meshphysical_vert:jg,meshphysical_frag:ev,meshtoon_vert:tv,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:av,sprite_vert:ov,sprite_frag:lv};class Bc extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Hf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:xs});r.uniforms.tEquirect.value=t;const a=new xt(s,r),o=t.minFilter;return t.minFilter===Ss&&(t.minFilter=un),new zc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Kf{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zc(1,10,null),this._boxMesh=new xt(new Ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===wi||e.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function La(n,e,t){return new Bc(n,{minFilter:Ss,generateMipmaps:e,type:fn,colorSpace:Ea,depthBuffer:t})}function Ls(n,e,t){return new vt({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:sn,blending:xs,depthTest:!1,depthWrite:!1})}function Zu(n){return Ls(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ju(n){return Ls(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const cv=256,Qu=256,uv=512;class hv{constructor(e){this._cubeMapGenerator=new Kf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hl(6/r),16),cv),o=Math.min(2*a,Qu),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=La(a,!1,!1),i.texture.minFilter=un);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fv());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===wi||e.mapping===Hi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Hl(s),Qu),uv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=La(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function fv(){return Ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ae={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Xn={basic:{uniforms:an([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:an([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:an([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:an([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:an([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ve(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:an([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:an([Ae.points,Ae.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:an([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:an([Ae.common,Ae.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:an([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:an([Ae.sprite,Ae.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:an([Ae.common,Ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:an([Ae.lights,Ae.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Xn.physical={uniforms:an([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const ia={r:0,b:0,g:0},dv=new ht,Zf=new $e;Zf.set(-1,0,0,0,1,0,0,0,1);function pv(n,e,t,i,s,r){const a=new Ve(0);let o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,m=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){const p=S.mapping;(p===wi||p===Hi||p===ha||p===fa)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=v(A):S=e.get(S)}return S}function v(A){const S=A.background;let p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));const x=A.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==x){const T=S.image;if(!(T&&(S.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;m===null&&(m=new hv(n)),p.renderTarget=m.fromTexture(S,x,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=x}return p.renderTarget.texture}function g(A){let S=!1;const p=_(A);p===null?M(a,o):p&&p.isColor&&(M(p,1),S=!0);const x=n.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(A,S){const p=_(S);p&&p.isCubeTexture?(l===void 0&&(l=new xt(new Ps(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:bs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Zf),l.material.toneMapped=ot.getTransfer(p.colorSpace)!==_t,(h!==p||u!==p.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new xt(new Ti(2,2),new vt({name:"BackgroundMaterial",uniforms:bs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ot.getTransfer(p.colorSpace)!==_t,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function M(A,S){A.getRGB(ia,Xf(n)),t.buffers.color.setClear(ia.r,ia.g,ia.b,S,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:g,addToRenderList:y,dispose:w}}function mv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(C,P,L,N,U){let B=!1;const I=u(C,N,L,P);r!==I&&(r=I,l(r.object)),B=f(C,N,L,U),B&&m(C,N,L,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,w(C,P,L,N),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,P,L,N){const U=N.wireframe===!0;let B=i[P.id];B===void 0&&(B={},i[P.id]=B);const I=C.isInstancedMesh===!0?C.id:0;let W=B[I];W===void 0&&(W={},B[I]=W);let q=W[L.id];q===void 0&&(q={},W[L.id]=q);let X=q[U];return X===void 0&&(X=d(c()),q[U]=X),X}function d(C){const P=[],L=[],N=[];for(let U=0;U<t;U++)P[U]=0,L[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:N,object:C,attributes:{},index:null}}function f(C,P,L,N){const U=r.attributes,B=P.attributes;let I=0;const W=L.getAttributes();for(const q in W)if(W[q].location>=0){const se=U[q];let he=B[q];if(he===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),se===void 0||se.attribute!==he||he&&se.data!==he.data)return!0;I++}return r.attributesNum!==I||r.index!==N}function m(C,P,L,N){const U={},B=P.attributes;let I=0;const W=L.getAttributes();for(const q in W)if(W[q].location>=0){let se=B[q];se===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(se=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(se=C.instanceColor));const he={};he.attribute=se,se&&se.data&&(he.data=se.data),U[q]=he,I++}r.attributes=U,r.attributesNum=I,r.index=N}function _(){const C=r.newAttributes;for(let P=0,L=C.length;P<L;P++)C[P]=0}function v(C){g(C,0)}function g(C,P){const L=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;L[C]=1,N[C]===0&&(n.enableVertexAttribArray(C),N[C]=1),U[C]!==P&&(n.vertexAttribDivisor(C,P),U[C]=P)}function y(){const C=r.newAttributes,P=r.enabledAttributes;for(let L=0,N=P.length;L<N;L++)P[L]!==C[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function M(C,P,L,N,U,B,I){I===!0?n.vertexAttribIPointer(C,P,L,U,B):n.vertexAttribPointer(C,P,L,N,U,B)}function w(C,P,L,N){_();const U=N.attributes,B=L.getAttributes(),I=P.defaultAttributeValues;for(const W in B){const q=B[W];if(q.location>=0){let X=U[W];if(X===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){const se=X.normalized,he=X.itemSize,Le=e.get(X);if(Le===void 0)continue;const $=Le.buffer,ce=Le.type,fe=Le.bytesPerElement,we=ce===n.INT||ce===n.UNSIGNED_INT||X.gpuType===vc;if(X.isInterleavedBufferAttribute){const F=X.data,V=F.isInterleavedBuffer===!0?F.stride:F.itemSize,re=X.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)g(q.location+Q,F.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Q=0;Q<q.locationSize;Q++)v(q.location+Q);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Q=0;Q<q.locationSize;Q++)M(q.location+Q,he/q.locationSize,ce,se,V*fe,(re+he/q.locationSize*Q)*fe,we)}else{if(X.isInstancedBufferAttribute){for(let F=0;F<q.locationSize;F++)g(q.location+F,X.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let F=0;F<q.locationSize;F++)v(q.location+F);n.bindBuffer(n.ARRAY_BUFFER,$);for(let F=0;F<q.locationSize;F++)M(q.location+F,he/q.locationSize,ce,se,he*fe,he/q.locationSize*F*fe,we)}}else if(I!==void 0){const se=I[W];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(q.location,se);break;case 3:n.vertexAttrib3fv(q.location,se);break;case 4:n.vertexAttrib4fv(q.location,se);break;default:n.vertexAttrib1fv(q.location,se)}}}}y()}function A(){T();for(const C in i){const P=i[C];for(const L in P){const N=P[L];for(const U in N){const B=N[U];for(const I in B)h(B[I].object),delete B[I];delete N[U]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;const P=i[C.id];for(const L in P){const N=P[L];for(const U in N){const B=N[U];for(const I in B)h(B[I].object),delete B[I];delete N[U]}}delete i[C.id]}function p(C){for(const P in i){const L=i[P];for(const N in L){const U=L[N];if(U[C.id]===void 0)continue;const B=U[C.id];for(const I in B)h(B[I].object),delete B[I];delete U[C.id]}}}function x(C){for(const P in i){const L=i[P],N=C.isInstancedMesh===!0?C.id:0,U=L[N];if(U!==void 0){for(const B in U){const I=U[B];for(const W in I)h(I[W].object),delete I[W];delete U[B]}delete L[N],Object.keys(L).length===0&&delete i[P]}}}function T(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:v,disableUnusedAttributes:y}}function gv(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Nn&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){const x=p===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==yn&&p!==mn&&!x&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(qe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:w,maxSamples:A,samples:S}}function _v(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Dn,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,v=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!v)r?h(null):l();else{const y=r?0:i,M=y*4;let w=g.clippingState||null;c.value=w,w=h(m,d,M,f);for(let A=0;A!==M;++A)w[A]=t[A];g.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let v=null;if(_!==0){if(v=c.value,m!==!0||v===null){const g=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<g)&&(v=new Float32Array(g));for(let M=0,w=f;M!==_;++M,w+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(v,w),v[w+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}const ju=256,xv=3,yv=20,Jf=256,Qf=16,Mv=3,Sv=new O,wv=new Ve;class Da{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Sv}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(wv));const v=new zc(i,s,h);return v.position.copy(o),v.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ju,Hl(e))}_fromTexture(e,t){e.mapping===wi||e.mapping===Hi?this._setSize(e.image.length===0?ju:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=La(e,!1,!1),i=Math.log2(e)-xv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=La(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bv(),this._integrationMaterial=Ev());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let a=0;a<=i;a++){const o=Da.lodToRoughness(a,i);if(a>i-Mv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Jf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tv());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function bv(){return Ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jf}u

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
	`)}function Ev(){return Ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function Tv(){return Ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yv}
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
	`)}function Av(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===ha||f===fa)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new Bc(m.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===ha||f===fa,_=f===wi||f===Hi;if(m||_){let v=t.get(d);const g=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Da(n)),v=m?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{const y=d.image;return m&&y&&y.height>0||_&&y&&c(y)?(i===null&&(i=new Da(n)),v=m?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",h),v.texture):null}}}return d}function o(d,f){return f===ha?d.mapping=wi:f===fa&&(d.mapping=Hi),d}function c(d){let f=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function l(d){const f=d.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Rv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ri("WebGLRenderer: "+i+" extension not supported."),s}}}function Cv(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const _=r.get(m);_&&(e.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(m){const _=m.attributes;for(const v in _)e.update(_[v],n.ARRAY_BUFFER)}function u(m){const _=m.index,v=m.attributes.position;let g=0;if(v===void 0)return;const y=_!==null?_.count:v.count-1,M=v.count>=65535?Bf:zf,w=new M(Math.ceil(y/3)*6,1),A=w.array;if(_!==null){const p=_.array;g=_.version;for(let x=0,T=0;x<y;x+=3){const E=p[x+0],C=p[x+1],P=p[x+2];A[T++]=E,A[T++]=C,A[T++]=C,A[T++]=P,A[T++]=P,A[T++]=E}}else{g=v.version;for(let p=0,x=0;p<y;p+=3){const T=p+0,E=p+1,C=p+2;A[x++]=T,A[x++]=E,A[x++]=E,A[x++]=C,A[x++]=C,A[x++]=T}}w.version=g;const S=r.get(m);S&&e.remove(S),r.set(m,w)}function d(m){const _=r.get(m);if(_){const v=m.index;v!==null&&_.version<v.version&&u(m)}else u(m);return r.get(m)}function f(){for(const m in s){const _=s[m].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Pv(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let v=0;v<f;v++)_+=d[v];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Lv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Dv(n,e,t){const i=new WeakMap,s=new lt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let T=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let w=o.attributes.position.count*M,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const S=new Float32Array(w*A*4*u),p=new Of(S,w,A,u);p.type=mn,p.needsUpdate=!0;const x=M*4;for(let E=0;E<u;E++){const C=v[E],P=g[E],L=y[E],N=w*A*4*E;for(let U=0;U<C.count;U++){const B=U*x;f===!0&&(s.fromBufferAttribute(C,U),S[N+B+0]=s.x,S[N+B+1]=s.y,S[N+B+2]=s.z,S[N+B+3]=0),m===!0&&(s.fromBufferAttribute(P,U),S[N+B+4]=s.x,S[N+B+5]=s.y,S[N+B+6]=s.z,S[N+B+7]=0),_===!0&&(s.fromBufferAttribute(L,U),S[N+B+8]=s.x,S[N+B+9]=s.y,S[N+B+10]=s.z,S[N+B+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new Fe(w,A)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Nv(n,e,t,i,s){let r=new WeakMap;function a(l){const h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Iv={[xf]:"LINEAR_TONE_MAPPING",[yf]:"REINHARD_TONE_MAPPING",[Mf]:"CINEON_TONE_MAPPING",[Sf]:"ACES_FILMIC_TONE_MAPPING",[bf]:"AGX_TONE_MAPPING",[Ef]:"NEUTRAL_TONE_MAPPING",[wf]:"CUSTOM_TONE_MAPPING"};function Uv(n,e,t,i,s,r){const a=new Qt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new bt;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));const u=new xm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xt(h,u),f=new kc(-1,1,1,-1,0,1);let m=null,_=null,v=!1,g,y=null,M=[],w=!1,A=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),c!==null&&c.setSize(S,p);for(let x=0;x<M.length;x++){const T=M[x];T.setSize&&T.setSize(S,p)}},this.setEffects=function(S){M=S,w=M.length>0&&M[0].isRenderPass===!0;const p=a.width,x=a.height;M.length>0&&o===null&&(o=new Qt(p,x,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new Qt(p,x,{type:fn,depthBuffer:!1,stencilBuffer:!1}));const T=s===!0&&M.some(E=>E.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new qi(p,x),r===!0&&(l.format=ti,l.type=ws)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let E=0;E<M.length;E++){const C=M[E];C.setSize&&C.setSize(p,x),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(S,p){if(v||S.toneMapping===ai&&M.length===0)return!1;if(y=p,p!==null){const x=p.width,T=p.height;(a.width!==x||a.height!==T)&&this.setSize(x,T)}return w===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=ai,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=g,v=!0;const p=performance.now(),x=(p-A)/1e3;A=p;let T=a,E=o;for(let C=0;C<M.length;C++){const P=M[C];P.enabled!==!1&&(P.render(S,E,T,x),P.needsSwap!==!1&&(T=E,E=E===o?c:o))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,u.defines={},ot.getTransfer(m)===_t&&(u.defines.SRGB_TRANSFER="");const C=Iv[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(y),S.render(d,f),y=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const jf=new Yt,ed=new qi(1,1),td=new Wf(1),nd=new Of,id=new Zp,sd=new Hf,eh=[],th=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);function Ds(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=eh[s];if(r===void 0&&(r=new Float32Array(s),eh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xa(n,e){let t=th[e];t===void 0&&(t=new Int32Array(e),th[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Fv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function Bv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;sh.set(i),n.uniformMatrix2fv(this.addr,!1,sh),Vt(t,i)}}function Gv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;ih.set(i),n.uniformMatrix3fv(this.addr,!1,ih),Vt(t,i)}}function Hv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;nh.set(i),n.uniformMatrix4fv(this.addr,!1,nh),Vt(t,i)}}function Vv(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function Xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function $v(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function Kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function Zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function $a(n){return n.version===0&&(n.compareFunction=Uf,n.needsUpdate=!0),n}function Jv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=$a(ed):r=jf,t.setTexture2D(e||r,s)}function Qv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||id,s)}function jv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=$a(td):r=sd,t.setTextureCube(e||r,s)}function e_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||nd,s)}function t_(n){switch(n){case 5126:return Fv;case 35664:return Ov;case 35665:return kv;case 35666:return zv;case 35674:return Bv;case 35675:return Gv;case 35676:return Hv;case 5124:case 35670:return Vv;case 35667:case 35671:return Wv;case 35668:case 35672:return qv;case 35669:case 35673:return Xv;case 5125:return $v;case 36294:return Yv;case 36295:return Kv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return e_}}function n_(n,e){n.uniform1fv(this.addr,e)}function i_(n,e){const t=Ds(e,this.size,2);n.uniform2fv(this.addr,t)}function s_(n,e){const t=Ds(e,this.size,3);n.uniform3fv(this.addr,t)}function r_(n,e){const t=Ds(e,this.size,4);n.uniform4fv(this.addr,t)}function a_(n,e){const t=Ds(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function o_(n,e){const t=Ds(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function l_(n,e){const t=Ds(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function c_(n,e){n.uniform1iv(this.addr,e)}function u_(n,e){n.uniform2iv(this.addr,e)}function h_(n,e){n.uniform3iv(this.addr,e)}function f_(n,e){n.uniform4iv(this.addr,e)}function d_(n,e){n.uniform1uiv(this.addr,e)}function p_(n,e){n.uniform2uiv(this.addr,e)}function m_(n,e){n.uniform3uiv(this.addr,e)}function g_(n,e){n.uniform4uiv(this.addr,e)}function v_(n,e,t){const i=this.cache,s=e.length,r=Xa(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=$a(ed):a=jf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function __(n,e,t){const i=this.cache,s=e.length,r=Xa(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||id,r[a])}function x_(n,e,t){const i=this.cache,s=e.length,r=Xa(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=$a(td):a=sd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function y_(n,e,t){const i=this.cache,s=e.length,r=Xa(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nd,r[a])}function M_(n){switch(n){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return a_;case 35675:return o_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return u_;case 35668:case 35672:return h_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return y_}}class S_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=t_(t.type)}}class w_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M_(t.type)}}class b_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const To=/(\w+)(\])?(\[|\.)?/g;function rh(n,e){n.seq.push(e),n.map[e.id]=e}function E_(n,e,t){const i=n.name,s=i.length;for(To.lastIndex=0;;){const r=To.exec(i),a=To.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){rh(t,l===void 0?new S_(o,n,e):new w_(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new b_(o),rh(t,u)),t=u}}}class va{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);E_(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function ah(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const T_=37297;let A_=0;function R_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const oh=new $e;function C_(n){ot._getMatrix(oh,ot.workingColorSpace,n);const e=`mat3( ${oh.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Ta:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+R_(n.getShaderSource(e),o)}else return r}function P_(n,e){const t=C_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const L_={[xf]:"Linear",[yf]:"Reinhard",[Mf]:"Cineon",[Sf]:"ACESFilmic",[bf]:"AgX",[Ef]:"Neutral",[wf]:"Custom"};function D_(n,e){const t=L_[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sa=new O;function N_(){ot.getLuminanceCoefficients(sa);const n=sa.x.toFixed(4),e=sa.y.toFixed(4),t=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function U_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function F_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Qs(n){return n!==""}function ch(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const O_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(n){return n.replace(O_,k_)}function k_(n,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ql(t)}const z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(n){return n.replace(z_,B_)}function B_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const G_={[ua]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function H_(n){return G_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const V_={[Hi]:"ENVMAP_MODE_REFRACTION"};function W_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":V_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const q_={[_f]:"ENVMAP_BLENDING_MULTIPLY",[Tp]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function X_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":q_[n.combine]||"ENVMAP_BLENDING_NONE"}function $_(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=H_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=W_(t),u=X_(t),d=I_(t),f=U_(r),m=s.createProgram();let _,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qs).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qs).join(`
`),v.length>0&&(v+=`
`)):(_=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),v=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?je.tonemapping_pars_fragment:"",t.toneMapping!==ai?D_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,P_("linearToOutputTexel",t.outputColorSpace),N_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),a=ql(a),a=ch(a,t),a=uh(a,t),o=ql(o),o=ch(o,t),o=uh(o,t),a=hh(a),o=hh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const y=g+_+a,M=g+v+o,w=ah(s,s.VERTEX_SHADER,y),A=ah(s,s.FRAGMENT_SHADER,M);s.attachShader(m,w),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(E){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(A)||"",N=C.trim(),U=P.trim(),B=L.trim();let I=!0,W=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,A);else{const q=lh(s,w,"vertex"),X=lh(s,A,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+q+`
`+X)}else N!==""?qe("WebGLProgram: Program Info Log:",N):(U===""||B==="")&&(W=!1);W&&(E.diagnostics={runnable:I,programLog:N,vertexShader:{log:U,prefix:_},fragmentShader:{log:B,prefix:v}})}s.deleteShader(w),s.deleteShader(A),p=new va(s,m),x=F_(s,m)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,T_)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=A,this}let Y_=0;class K_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Z_(e),t.set(e,i)),i}}class Z_{constructor(e){this.id=Y_++,this.code=e,this.usedTimes=0}}function J_(n){return n===Wi||n===wa||n===ba}function Q_(n,e,t,i,s,r){const a=new Tc,o=new K_,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return c.add(p),p===0?"uv":`uv${p}`}function m(p,x,T,E,C,P){const L=E.fog,N=C.geometry,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,I=e.get(p.envMap||U,B),W=d[p.type];let q=i.precision;p.precision!==null&&(q=i.getMaxPrecision(p.precision),q!==p.precision&&qe("WebGLProgram.getParameters:",p.precision,"not supported, using",q,"instead."));const X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,se=X!==void 0?X.length:0;let he=0;N.morphAttributes.position!==void 0&&(he=1),N.morphAttributes.normal!==void 0&&(he=2),N.morphAttributes.color!==void 0&&(he=3);let Le,$,ce,fe;if(W){const Te=Xn[W];Le=Te.vertexShader,$=Te.fragmentShader}else{Le=p.vertexShader,$=p.fragmentShader;const Te=o.getVertexShaderStage(p),Qe=o.getFragmentShaderStage(p);o.update(p,Te,Qe),ce=Te.id,fe=Qe.id}const we=n.getRenderTarget(),F=n.state.buffers.depth.getReversed(),V=C.isInstancedMesh===!0,re=C.isBatchedMesh===!0,Q=!!p.map,j=!!p.matcap,me=!!I,de=me&&I.isPMREMTexture===!0,Pe=!!p.aoMap,be=!!p.lightMap,Xe=!!p.bumpMap&&p.wireframe===!1,Ze=!!p.normalMap,rt=!!p.displacementMap,tt=!!p.emissiveMap,pt=!!p.metalnessMap,ut=!!p.roughnessMap,Et=p.anisotropy>0,G=p.clearcoat>0,_e=p.diffuseRoughness>0,Oe=p.dispersion>0,nt=p.retroreflectivity>0,ue=p.iridescence>0,yt=p.sheen>0,ze=p.transmission>0,Ge=Et&&!!p.anisotropyMap,D=G&&!!p.clearcoatMap,b=G&&!!p.clearcoatNormalMap,k=G&&!!p.clearcoatRoughnessMap,te=_e&&!!p.diffuseRoughnessMap,ee=ue&&!!p.iridescenceMap,pe=ue&&!!p.iridescenceThicknessMap,ve=yt&&!!p.sheenColorMap,ne=yt&&!!p.sheenRoughnessMap,Z=!!p.specularMap,le=!!p.specularColorMap,Ce=!!p.specularIntensityMap,z=ze&&!!p.transmissionMap,ie=ze&&!!p.thicknessMap,ae=!!p.gradientMap,ge=!!p.alphaMap,Me=p.alphaTest>0,Ee=!!p.alphaHash,Be=!!p.extensions;let oe=ai;p.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(oe=n.toneMapping);const Je=de?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ue={shaderID:W,shaderType:p.type,shaderName:p.name,vertexShader:Le,fragmentShader:$,defines:p.defines,customVertexShaderID:ce,customFragmentShaderID:fe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:q,batching:re,batchingColor:re&&C._colorsTexture!==null,instancing:V,instancingColor:V&&C.instanceColor!==null,instancingMorph:V&&C.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Q,matcap:j,envMap:me,envMapMode:me&&I.mapping,envMapPMREM:de,envMapMaxLod:de?Je.length-1:null,envMapSize:de?Je[0].width:null,aoMap:Pe,lightMap:be,bumpMap:Xe,normalMap:Ze,displacementMap:rt,emissiveMap:tt,normalMapObjectSpace:Ze&&p.normalMapType===Pp,normalMapTangentSpace:Ze&&p.normalMapType===vu,packedNormalMap:Ze&&p.normalMapType===vu&&J_(p.normalMap.format),metalnessMap:pt,roughnessMap:ut,anisotropy:Et,anisotropyMap:Ge,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:_e,diffuseRoughnessMap:te,dispersion:Oe,retroreflection:nt,iridescence:ue,iridescenceMap:ee,iridescenceThicknessMap:pe,sheen:yt,sheenColorMap:ve,sheenRoughnessMap:ne,specularMap:Z,specularColorMap:le,specularIntensityMap:Ce,transmission:ze,transmissionMap:z,thicknessMap:ie,gradientMap:ae,opaque:p.transparent===!1&&p.blending===sr&&p.alphaToCoverage===!1,alphaMap:ge,alphaTest:Me,alphaHash:Ee,combine:p.combine,mapUv:Q&&f(p.map.channel),aoMapUv:Pe&&f(p.aoMap.channel),lightMapUv:be&&f(p.lightMap.channel),bumpMapUv:Xe&&f(p.bumpMap.channel),normalMapUv:Ze&&f(p.normalMap.channel),displacementMapUv:rt&&f(p.displacementMap.channel),emissiveMapUv:tt&&f(p.emissiveMap.channel),metalnessMapUv:pt&&f(p.metalnessMap.channel),roughnessMapUv:ut&&f(p.roughnessMap.channel),anisotropyMapUv:Ge&&f(p.anisotropyMap.channel),clearcoatMapUv:D&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(p.sheenRoughnessMap.channel),specularMapUv:Z&&f(p.specularMap.channel),specularColorMapUv:le&&f(p.specularColorMap.channel),specularIntensityMapUv:Ce&&f(p.specularIntensityMap.channel),transmissionMapUv:z&&f(p.transmissionMap.channel),thicknessMapUv:ie&&f(p.thicknessMap.channel),alphaMapUv:ge&&f(p.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ze||Et),vertexNormals:!!N.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Q||ge),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||N.attributes.normal===void 0&&Ze===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:F,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:he,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Q&&p.map.isVideoTexture===!0&&ot.getTransfer(p.map.colorSpace)===_t,decodeVideoTextureEmissive:tt&&p.emissiveMap.isVideoTexture===!0&&ot.getTransfer(p.emissiveMap.colorSpace)===_t,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Bt,flipSided:p.side===sn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Be&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&p.extensions.multiDraw===!0||re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function _(p){const x=[];if(p.shaderID?x.push(p.shaderID):(x.push(p.customVertexShaderID),x.push(p.customFragmentShaderID)),p.defines!==void 0)for(const T in p.defines)x.push(T),x.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(v(x,p),g(x,p)),x.push(p.customProgramCacheKey),x.join()}function v(p,x){p.push(x.precision),p.push(x.outputColorSpace),p.push(x.envMapMode),p.push(x.envMapPMREM),p.push(x.envMapMaxLod),p.push(x.envMapSize),p.push(x.mapUv),p.push(x.alphaMapUv),p.push(x.lightMapUv),p.push(x.aoMapUv),p.push(x.bumpMapUv),p.push(x.normalMapUv),p.push(x.displacementMapUv),p.push(x.emissiveMapUv),p.push(x.metalnessMapUv),p.push(x.roughnessMapUv),p.push(x.anisotropyMapUv),p.push(x.clearcoatMapUv),p.push(x.clearcoatNormalMapUv),p.push(x.clearcoatRoughnessMapUv),p.push(x.diffuseRoughnessMapUv),p.push(x.iridescenceMapUv),p.push(x.iridescenceThicknessMapUv),p.push(x.sheenColorMapUv),p.push(x.sheenRoughnessMapUv),p.push(x.specularMapUv),p.push(x.specularColorMapUv),p.push(x.specularIntensityMapUv),p.push(x.transmissionMapUv),p.push(x.thicknessMapUv),p.push(x.combine),p.push(x.fogExp2),p.push(x.sizeAttenuation),p.push(x.morphTargetsCount),p.push(x.numSunLights),p.push(x.numDirLights),p.push(x.numPointLights),p.push(x.numSpotLights),p.push(x.numSpotLightMaps),p.push(x.numHemiLights),p.push(x.numRectAreaLights),p.push(x.numSunLightShadows),p.push(x.numDirLightShadows),p.push(x.numPointLightShadows),p.push(x.numSpotLightShadows),p.push(x.numSpotLightShadowsWithMaps),p.push(x.numLightProbeGrids),p.push(x.shadowMapType),p.push(x.toneMapping),p.push(x.numClippingPlanes),p.push(x.numClipIntersection),p.push(x.depthPacking)}function g(p,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){const x=d[p.type];let T;if(x){const E=Xn[x];T=gm.clone(E.uniforms)}else T=p.uniforms;return T}function M(p,x){let T=h.get(x);return T!==void 0?++T.usedTimes:(T=new $_(n,x,p,s),l.push(T),h.set(x,T)),T}function w(p){if(--p.usedTimes===0){const x=l.indexOf(p);l[x]=l[l.length-1],l.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:S}}function j_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ex(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function dh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ph(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,_,v,g){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:v,group:g},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=v,y.group=g),e++,y}function c(d,f,m,_,v,g,y){y.reversedDepth===!0&&(v=-v);const M=o(d,f,m,_,v,g);m.transmission>0?i.push(M):m.transparent===!0?s.push(M):t.push(M)}function l(d,f,m,_,v,g){const y=o(d,f,m,_,v,g);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||ex),i.length>1&&i.sort(f||dh),s.length>1&&s.sort(f||dh)}function u(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function tx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new ph,n.set(i,[a])):s>=r.length?(a=new ph,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function nx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Ve};break;case"SpotLight":t={position:new O,direction:new O,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function ix(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let sx=0;function rx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ax(n){const e=new nx,t=ix(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ht,a=new ht;function o(l){let h=0,u=0,d=0,f=0,m=0,_=0,v=0,g=0,y=0,M=0,w=0,A=0,S=0,p=0,x=0,T=0;l.sort(rx);for(let C=0,P=l.length;C<P;C++){const L=l[C],N=L.color,U=L.intensity,B=L.distance;let I=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Wi?I=L.shadow.map.texture:I=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=N.r*U,u+=N.g*U,d+=N.b*U;else if(L.isSunLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const q=L.shadow,X=t.get(L);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=X,i.sunShadowMap[m]=I;const se=q.getViewportCount();for(let he=0;he<se;he++)i.sunShadowMatrix[_+he]=q.getMatrix(he),i.sunShadowCascade[_+he]=q._cascadeData[he];_+=se,m++}i.sun[f]=W,f++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const q=L.shadow,X=t.get(L);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,i.directionalShadow[v]=X,i.directionalShadowMap[v]=I,i.directionalShadowMatrix[v]=L.shadow.matrix,A++}i.directional[v]=W,v++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(N).multiplyScalar(U),W.distance=B,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[y]=W;const q=L.shadow;if(L.map&&(i.spotLightMap[x]=L.map,x++,q.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[y]=q.matrix,L.castShadow){const X=t.get(L);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,i.spotShadow[y]=X,i.spotShadowMap[y]=I,p++}y++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(N).multiplyScalar(U),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=W,M++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const q=L.shadow,X=t.get(L);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,X.shadowCameraNear=q.camera.near,X.shadowCameraFar=q.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=W,g++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(U),W.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[w]=W,w++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const E=i.hash;(E.sunLength!==f||E.directionalLength!==v||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==M||E.hemiLength!==w||E.numSunShadows!==m||E.numDirectionalShadows!==A||E.numPointShadows!==S||E.numSpotShadows!==p||E.numSpotMaps!==x)&&(i.sun.length=f,i.directional.length=v,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=w,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,E.sunLength=f,E.directionalLength=v,E.pointLength=g,E.spotLength=y,E.rectAreaLength=M,E.hemiLength=w,E.numSunShadows=m,E.numDirectionalShadows=A,E.numPointShadows=S,E.numSpotShadows=p,E.numSpotMaps=x,i.version=sx++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0,v=0;const g=h.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){const w=l[y];if(w.isSunLight){const A=i.sun[u];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(g),u++}else if(w.isDirectionalLight){const A=i.directional[d];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(w.isSpotLight){const A=i.spot[m];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(w.isRectAreaLight){const A=i.rectArea[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){const A=i.point[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){const A=i.hemi[v];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:i}}function mh(n){const e=new ax(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function ox(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new mh(n),e.set(s,[o])):r>=a.length?(o=new mh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`,ux=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],hx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],gh=new ht,Gs=new O,Ao=new O;function fx(n,e,t){let i=new Pa;const s=new Fe,r=new Fe,a=new lt,o=new ym,c=new Mm,l={},h=t.maxTextureSize,u={[Si]:sn,[sn]:Si,[Bt]:Bt},d=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:lx,fragmentShader:cx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new bt;m.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xt(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let g=this.type;this.render=function(S,p,x){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===cp&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ua);const T=n.getRenderTarget(),E=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(xs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=g!==this.type;L&&p.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=S.length;N<U;N++){const B=S[N],I=B.shadow;if(I===void 0){qe("WebGLShadowMap:",B,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const W=I.getFrameExtents();s.multiply(W),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,I.mapSize.y=r.y));const q=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=q,I.map===null||L===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Js){if(B.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Qt(s.x,s.y,{format:Wi,type:fn,minFilter:un,magFilter:un,generateMipmaps:!1}),I.map.texture.name=B.name+".shadowMap",I.map.depthTexture=new qi(s.x,s.y,mn),I.map.depthTexture.name=B.name+".shadowMapDepth",I.map.depthTexture.format=ci,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Dt,I.map.depthTexture.magFilter=Dt}else B.isPointLight?(I.map=new Bc(s.x),I.map.depthTexture=new Wf(s.x,Un)):(I.map=new Qt(s.x,s.y),I.map.depthTexture=new qi(s.x,s.y,Un)),I.map.depthTexture.name=B.name+".shadowMap",I.map.depthTexture.format=ci,this.type===ua?(I.map.depthTexture.compareFunction=q?If:Nf,I.map.depthTexture.minFilter=un,I.map.depthTexture.magFilter=un):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Dt,I.map.depthTexture.magFilter=Dt);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);const X=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();B.isPointLight!==!0&&I.updateMatrices(B,x);const se=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:x.layers;for(let he=0;he<X;he++){const Le=I.getCamera(he);if(B.isPointLight){const $=I.camera,ce=I.matrix,fe=B.distance||$.far;fe!==$.far&&($.far=fe,$.updateProjectionMatrix()),Gs.setFromMatrixPosition(B.matrixWorld),$.position.copy(Gs),Ao.copy($.position),Ao.add(ux[he]),$.up.copy(hx[he]),$.lookAt(Ao),$.updateMatrixWorld(),ce.makeTranslation(-Gs.x,-Gs.y,-Gs.z),gh.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),I._frustum.setFromProjectionMatrix(gh,$.coordinateSystem,$.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,he),n.clear();else{he===0&&(n.setRenderTarget(I.map),n.clear());const $=I.getViewport(he);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),P.viewport(a)}i=I.getFrustum(he),w(p,x,Le,B,se,this.type)}I.isPointLightShadow!==!0&&this.type===Js&&y(I,x),I.needsUpdate=!1}g=this.type,v.needsUpdate=!1,n.setRenderTarget(T,E,C)};function y(S,p){const x=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Qt(s.x,s.y,{format:Wi,type:fn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(p,null,x,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(p,null,x,f,_,null)}function M(S,p,x,T){let E=null;const C=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=x.isPointLight===!0?c:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const P=E.uuid,L=p.uuid;let N=l[P];N===void 0&&(N={},l[P]=N);let U=N[L];U===void 0&&(U=E.clone(),N[L]=U,p.addEventListener("dispose",A)),E=U}if(E.visible=p.visible,E.wireframe=p.wireframe,T===Js?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:u[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,x.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const P=n.properties.get(E);P.light=x}return E}function w(S,p,x,T,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Js)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);const N=e.update(S),U=S.material;if(Array.isArray(U)){const B=N.groups;for(let I=0,W=B.length;I<W;I++){const q=B[I],X=U[q.materialIndex];if(X&&X.visible){const se=M(S,X,T,C);S.onBeforeShadow(n,S,p,x,N,se,q),n.renderBufferDirect(x,null,N,se,S,q),S.onAfterShadow(n,S,p,x,N,se,q)}}}else if(U.visible){const B=M(S,U,T,C);S.onBeforeShadow(n,S,p,x,N,B,null),n.renderBufferDirect(x,null,N,B,S,null),S.onAfterShadow(n,S,p,x,N,B,null)}}const L=S.children;for(let N=0,U=L.length;N<U;N++)w(L[N],p,x,T,E,C)}function A(S){S.target.removeEventListener("dispose",A);for(const x in l){const T=l[x],E=S.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function dx(n,e){function t(){let z=!1;const ie=new lt;let ae=null;const ge=new lt(0,0,0,0);return{setMask:function(Me){ae!==Me&&!z&&(n.colorMask(Me,Me,Me,Me),ae=Me)},setLocked:function(Me){z=Me},setClear:function(Me,Ee,Be,oe,Je){Je===!0&&(Me*=oe,Ee*=oe,Be*=oe),ie.set(Me,Ee,Be,oe),ge.equals(ie)===!1&&(n.clearColor(Me,Ee,Be,oe),ge.copy(ie))},reset:function(){z=!1,ae=null,ge.set(-1,0,0,0)}}}function i(){let z=!1,ie=!1,ae=null,ge=null,Me=null;return{setReversed:function(Ee){if(ie!==Ee){const Be=e.get("EXT_clip_control");Ee?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ie=Ee;const oe=Me;Me=null,this.setClear(oe)}},getReversed:function(){return ie},setTest:function(Ee){Ee?F(n.DEPTH_TEST):V(n.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!z&&(n.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if(ie&&(Ee=Gp[Ee]),ge!==Ee){switch(Ee){case sl:n.depthFunc(n.NEVER);break;case hr:n.depthFunc(n.ALWAYS);break;case rl:n.depthFunc(n.LESS);break;case fr:n.depthFunc(n.LEQUAL);break;case al:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case ll:n.depthFunc(n.GREATER);break;case cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Ee}},setLocked:function(Ee){z=Ee},setClear:function(Ee){Me!==Ee&&(Me=Ee,ie&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){z=!1,ae=null,ge=null,Me=null,ie=!1}}}function s(){let z=!1,ie=null,ae=null,ge=null,Me=null,Ee=null,Be=null,oe=null,Je=null;return{setTest:function(Ue){z||(Ue?F(n.STENCIL_TEST):V(n.STENCIL_TEST))},setMask:function(Ue){ie!==Ue&&!z&&(n.stencilMask(Ue),ie=Ue)},setFunc:function(Ue,Te,Qe){(ae!==Ue||ge!==Te||Me!==Qe)&&(n.stencilFunc(Ue,Te,Qe),ae=Ue,ge=Te,Me=Qe)},setOp:function(Ue,Te,Qe){(Ee!==Ue||Be!==Te||oe!==Qe)&&(n.stencilOp(Ue,Te,Qe),Ee=Ue,Be=Te,oe=Qe)},setLocked:function(Ue){z=Ue},setClear:function(Ue){Je!==Ue&&(n.clearStencil(Ue),Je=Ue)},reset:function(){z=!1,ie=null,ae=null,ge=null,Me=null,Ee=null,Be=null,oe=null,Je=null}}}const r=new t,a=new i,o=new s;let c={};const l=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],_=null,v=!1,g=null,y=null,M=null,w=null,A=null,S=null,p=null,x=new Ve(0,0,0),T=0,E=!1,C=null,P=null,L=null,N=null,U=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,W=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(q)[1]),I=W>=1):q.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),I=W>=2);let X=null,se={};const he=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),$=new lt().fromArray(he),ce=new lt().fromArray(Le);function fe(z,ie,ae,ge){const Me=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(z,Ee),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<ae;Be++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(ie+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Ee}const we={};we[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),F(n.DEPTH_TEST),a.setFunc(fr),Ze(!1),rt(du),F(n.CULL_FACE),be(xs);function F(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function V(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function re(z,ie){return z===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ie&&d[n.READ_FRAMEBUFFER]===ie?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ie),d[n.DRAW_FRAMEBUFFER]=ie,d[n.READ_FRAMEBUFFER]=ie,!0):d[z]===ie?!1:(n.bindFramebuffer(z,ie),d[z]=ie,!0)}function Q(z){return z===n.FRAMEBUFFER&&(z=n.DRAW_FRAMEBUFFER),d[z]||null}function j(z,ie){let ae=m,ge=!1;if(z){ae=f.get(ie),ae===void 0&&(ae=[],f.set(ie,ae));const Me=z.textures;if(ae.length!==Me.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,Be=Me.length;Ee<Be;Ee++)ae[Ee]=n.COLOR_ATTACHMENT0+Ee;ae.length=Me.length,ge=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,ge=!0);ge&&n.drawBuffers(ae)}function me(z){return _!==z?(n.useProgram(z),_=z,!0):!1}const de={[ps]:n.FUNC_ADD,[up]:n.FUNC_SUBTRACT,[hp]:n.FUNC_REVERSE_SUBTRACT};de[fp]=n.MIN,de[dp]=n.MAX;const Pe={[pp]:n.ZERO,[Sa]:n.ONE,[mp]:n.SRC_COLOR,[vf]:n.SRC_ALPHA,[Mp]:n.SRC_ALPHA_SATURATE,[xp]:n.DST_COLOR,[vp]:n.DST_ALPHA,[gp]:n.ONE_MINUS_SRC_COLOR,[ur]:n.ONE_MINUS_SRC_ALPHA,[yp]:n.ONE_MINUS_DST_COLOR,[_p]:n.ONE_MINUS_DST_ALPHA,[Sp]:n.CONSTANT_COLOR,[wp]:n.ONE_MINUS_CONSTANT_COLOR,[bp]:n.CONSTANT_ALPHA,[Ep]:n.ONE_MINUS_CONSTANT_ALPHA};function be(z,ie,ae,ge,Me,Ee,Be,oe,Je,Ue){if(z===xs){v===!0&&(V(n.BLEND),v=!1);return}if(v===!1&&(F(n.BLEND),v=!0),z!==gc){if(z!==g||Ue!==E){if((y!==ps||A!==ps)&&(n.blendEquation(n.FUNC_ADD),y=ps,A=ps),Ue)switch(z){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ms:n.blendFunc(n.ONE,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",z);break}else switch(z){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pu:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",z);break}M=null,w=null,S=null,p=null,x.set(0,0,0),T=0,g=z,E=Ue}return}Me=Me||ie,Ee=Ee||ae,Be=Be||ge,(ie!==y||Me!==A)&&(n.blendEquationSeparate(de[ie],de[Me]),y=ie,A=Me),(ae!==M||ge!==w||Ee!==S||Be!==p)&&(n.blendFuncSeparate(Pe[ae],Pe[ge],Pe[Ee],Pe[Be]),M=ae,w=ge,S=Ee,p=Be),(oe.equals(x)===!1||Je!==T)&&(n.blendColor(oe.r,oe.g,oe.b,Je),x.copy(oe),T=Je),g=z,E=!1}function Xe(z,ie){z.side===Bt?V(n.CULL_FACE):F(n.CULL_FACE);let ae=z.side===sn;ie&&(ae=!ae),Ze(ae),z.blending===sr&&z.transparent===!1?be(xs):be(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const ge=z.stencilWrite;o.setTest(ge),ge&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),pt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?F(n.SAMPLE_ALPHA_TO_COVERAGE):V(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(z){C!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),C=z)}function rt(z){z!==op?(F(n.CULL_FACE),z!==P&&(z===du?n.cullFace(n.BACK):z===lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):V(n.CULL_FACE),P=z}function tt(z){z!==L&&(I&&n.lineWidth(z),L=z)}function pt(z,ie,ae){z?(F(n.POLYGON_OFFSET_FILL),(N!==ie||U!==ae)&&(N=ie,U=ae,a.getReversed()&&(ie=-ie,ae=-ae),n.polygonOffset(ie,ae))):V(n.POLYGON_OFFSET_FILL)}function ut(z){z?F(n.SCISSOR_TEST):V(n.SCISSOR_TEST)}function Et(z){z===void 0&&(z=n.TEXTURE0+B-1),X!==z&&(n.activeTexture(z),X=z)}function G(z,ie,ae){ae===void 0&&(X===null?ae=n.TEXTURE0+B-1:ae=X);let ge=se[ae];ge===void 0&&(ge={type:void 0,texture:void 0},se[ae]=ge),(ge.type!==z||ge.texture!==ie)&&(X!==ae&&(n.activeTexture(ae),X=ae),n.bindTexture(z,ie||we[z]),ge.type=z,ge.texture=ie)}function _e(){const z=se[X];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Oe(){try{n.compressedTexImage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function ue(){try{n.texSubImage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function yt(){try{n.texSubImage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function D(){try{n.texStorage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function b(){try{n.texStorage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function k(){try{n.texImage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function te(){try{n.texImage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function ee(z){return u[z]!==void 0?u[z]:n.getParameter(z)}function pe(z,ie){u[z]!==ie&&(n.pixelStorei(z,ie),u[z]=ie)}function ve(z){$.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),$.copy(z))}function ne(z){ce.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ce.copy(z))}function Z(z,ie){let ae=l.get(ie);ae===void 0&&(ae=new WeakMap,l.set(ie,ae));let ge=ae.get(z);ge===void 0&&(ge=n.getUniformBlockIndex(ie,z.name),n.uniformBlockBinding(ie,ge,ge),ae.set(z,ge))}function le(z,ie,ae){const Me=l.get(ie).get(z);c[Me]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,ae),c[Me]=ae)}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,se={},d={},c={},f=new WeakMap,m=[],_=null,v=!1,g=null,y=null,M=null,w=null,A=null,S=null,p=null,x=new Ve(0,0,0),T=0,E=!1,C=null,P=null,L=null,N=null,U=null,$.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:F,disable:V,bindFramebuffer:re,getBoundFramebuffer:Q,drawBuffers:j,useProgram:me,setBlending:be,setMaterial:Xe,setFlipSided:Ze,setCullFace:rt,setLineWidth:tt,setPolygonOffset:pt,setScissorTest:ut,activeTexture:Et,bindTexture:G,unbindTexture:_e,compressedTexImage2D:Oe,compressedTexImage3D:nt,texImage2D:k,texImage3D:te,pixelStorei:pe,getParameter:ee,updateUBOMapping:Z,uniformBlockBinding:le,texStorage2D:D,texStorage3D:b,texSubImage2D:ue,texSubImage3D:yt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ge,scissor:ve,viewport:ne,reset:Ce}}function px(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,_=new FinalizationRegistry(D=>m.delete(D));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,b){return v?new OffscreenCanvas(D,b):pr("canvas")}function y(D,b,k){let te=1;const ee=Ge(D);if((ee.width>k||ee.height>k)&&(te=k/Math.max(ee.width,ee.height)),te<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const pe=Math.floor(te*ee.width),ve=Math.floor(te*ee.height);d===void 0&&(d=g(pe,ve));const ne=b?g(pe,ve):d;return ne.width=pe,ne.height=ve,ne.getContext("2d").drawImage(D,0,0,pe,ve),qe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+pe+"x"+ve+")."),ne}else return"data"in D&&qe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),D;return D}function M(D){return D.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function w(D){n.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,b,k,te,ee,pe=!1){if(D!==null){if(n[D]!==void 0)return n[D];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ve;te&&(ve=e.get("EXT_texture_norm16"),ve||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=b;if(b===n.RED&&(k===n.FLOAT&&(ne=n.R32F),k===n.HALF_FLOAT&&(ne=n.R16F),k===n.UNSIGNED_BYTE&&(ne=n.R8),k===n.UNSIGNED_SHORT&&ve&&(ne=ve.R16_EXT),k===n.SHORT&&ve&&(ne=ve.R16_SNORM_EXT)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(ne=n.R8UI),k===n.UNSIGNED_SHORT&&(ne=n.R16UI),k===n.UNSIGNED_INT&&(ne=n.R32UI),k===n.BYTE&&(ne=n.R8I),k===n.SHORT&&(ne=n.R16I),k===n.INT&&(ne=n.R32I)),b===n.RG&&(k===n.FLOAT&&(ne=n.RG32F),k===n.HALF_FLOAT&&(ne=n.RG16F),k===n.UNSIGNED_BYTE&&(ne=n.RG8),k===n.UNSIGNED_SHORT&&ve&&(ne=ve.RG16_EXT),k===n.SHORT&&ve&&(ne=ve.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(ne=n.RG8UI),k===n.UNSIGNED_SHORT&&(ne=n.RG16UI),k===n.UNSIGNED_INT&&(ne=n.RG32UI),k===n.BYTE&&(ne=n.RG8I),k===n.SHORT&&(ne=n.RG16I),k===n.INT&&(ne=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),k===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),k===n.UNSIGNED_INT&&(ne=n.RGB32UI),k===n.BYTE&&(ne=n.RGB8I),k===n.SHORT&&(ne=n.RGB16I),k===n.INT&&(ne=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),k===n.UNSIGNED_INT&&(ne=n.RGBA32UI),k===n.BYTE&&(ne=n.RGBA8I),k===n.SHORT&&(ne=n.RGBA16I),k===n.INT&&(ne=n.RGBA32I)),b===n.RGB&&(k===n.UNSIGNED_SHORT&&ve&&(ne=ve.RGB16_EXT),k===n.SHORT&&ve&&(ne=ve.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),b===n.RGBA){const Z=pe?Ta:ot.getTransfer(ee);k===n.FLOAT&&(ne=n.RGBA32F),k===n.HALF_FLOAT&&(ne=n.RGBA16F),k===n.UNSIGNED_BYTE&&(ne=Z===_t?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&ve&&(ne=ve.RGBA16_EXT),k===n.SHORT&&ve&&(ne=ve.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function p(D,b){let k;return D?b===null||b===Un||b===ws?k=n.DEPTH24_STENCIL8:b===mn?k=n.DEPTH32F_STENCIL8:b===dr&&(k=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Un||b===ws?k=n.DEPTH_COMPONENT24:b===mn?k=n.DEPTH_COMPONENT32F:b===dr&&(k=n.DEPTH_COMPONENT16),k}function x(D,b){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Dt&&D.minFilter!==un?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function T(D){const b=new WeakRef(D);i.get(D).__ref=b,m.add(b),_.register(D,b,b)}function E(D){const b=i.get(D).__ref;b!==void 0&&(m.delete(b),_.unregister(b))}function C(D){L(D.target)}function P(D){N(D.target)}function L(D){D.removeEventListener("dispose",C),E(D),B(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function N(D){D.removeEventListener("dispose",P),E(D),W(D)}function U(){for(const D of m){const b=D.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):L(b))}m.clear(),u.clear()}function B(D){const b=i.get(D);if(b.__webglInit===void 0)return;const k=D.source,te=f.get(k);if(te){const ee=te[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&I(D),Object.keys(te).length===0&&f.delete(k)}i.remove(D)}function I(D){const b=i.get(D);n.deleteTexture(b.__webglTexture);const k=D.source,te=f.get(k);delete te[b.__cacheKey],a.memory.textures--}function W(D){const b=i.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();const k=D.depthTexture;if(k&&k.renderTarget===D&&L(k),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let pe=0;pe<b.__webglFramebuffer[ee].length;pe++)n.deleteFramebuffer(b.__webglFramebuffer[ee][pe]);else n.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)n.deleteFramebuffer(b.__webglFramebuffer[ee]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const te=D.textures;for(let ee=0,pe=te.length;ee<pe;ee++){const ve=i.get(te[ee]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),i.remove(te[ee])}i.remove(D)}let q=0;function X(){q=0}function se(){return q}function he(D){q=D}function Le(){const D=q;return D>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,D}function $(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function ce(D,b){const k=i.get(D);if(D.isVideoTexture&&yt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&k.__version!==D.version){const te=D.image;if(te===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{be(k,D,b);return}}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function fe(D,b){const k=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){be(k,D,b);return}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function we(D,b){const k=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){be(k,D,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function F(D,b){const k=i.get(D);if(D.version>0&&k.__version!==D.version){Xe(k,D,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}const V={[Vi]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[ul]:n.MIRRORED_REPEAT},re={[Dt]:n.NEAREST,[Qa]:n.NEAREST_MIPMAP_NEAREST,[gu]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Rp]:n.LINEAR_MIPMAP_NEAREST,[Ss]:n.LINEAR_MIPMAP_LINEAR},Q={[Dp]:n.NEVER,[Uf]:n.ALWAYS,[Np]:n.LESS,[Nf]:n.LEQUAL,[Ip]:n.EQUAL,[If]:n.GEQUAL,[Up]:n.GREATER,[Fp]:n.NOTEQUAL};function j(D,b){let k=b.magFilter,te=b.minFilter;if(b.type===mn&&b.format!==ci&&b.format!==ti&&e.has("OES_texture_float_linear")===!1&&((k!==Dt||te!==Dt&&te!==Qa)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Dt,te=te!==Dt&&te!==un&&b.mipmaps.length>0?Qa:Dt),n.texParameteri(D,n.TEXTURE_WRAP_S,V[b.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,V[b.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,V[b.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,re[k]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,re[te]),b.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Dt||b.minFilter!==gu&&b.minFilter!==Ss||b.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function me(D,b){let k=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",C),T(b));const te=b.source;let ee=f.get(te);ee===void 0&&(ee={},f.set(te,ee));const pe=$(b);if(pe!==D.__cacheKey){ee[pe]===void 0&&(ee[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ee[pe].usedTimes++;const ve=ee[D.__cacheKey];ve!==void 0&&(ee[D.__cacheKey].usedTimes--,ve.usedTimes===0&&I(b)),D.__cacheKey=pe,D.__webglTexture=ee[pe].texture}return k}function de(D,b,k){return Math.floor(Math.floor(D/k)/b)}function Pe(D,b,k,te){const pe=D.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,k,te,b.data);else{pe.sort((Ce,z)=>Ce.start-z.start);let ve=0;for(let Ce=1;Ce<pe.length;Ce++){const z=pe[ve],ie=pe[Ce],ae=z.start+z.count,ge=de(ie.start,b.width,4),Me=de(z.start,b.width,4);ie.start<=ae+1&&ge===Me&&de(ie.start+ie.count-1,b.width,4)===ge?z.count=Math.max(z.count,ie.start+ie.count-z.start):(++ve,pe[ve]=ie)}pe.length=ve+1;const ne=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Ce=0,z=pe.length;Ce<z;Ce++){const ie=pe[Ce],ae=Math.floor(ie.start/4),ge=Math.ceil(ie.count/4),Me=ae%b.width,Ee=Math.floor(ae/b.width),Be=ge,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,Me,Ee,Be,oe,k,te,b.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function be(D,b,k){let te=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=n.TEXTURE_3D);const ee=me(D,b),pe=b.source;t.bindTexture(te,D.__webglTexture,n.TEXTURE0+k);const ve=i.get(pe);if(pe.version!==ve.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const oe=ot.getPrimaries(ot.workingColorSpace),Je=b.colorSpace===xi?null:ot.getPrimaries(b.colorSpace),Ue=b.colorSpace===xi||oe===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Z=y(b.image,!1,s.maxTextureSize);Z=ze(b,Z);const le=r.convert(b.format,b.colorSpace),Ce=r.convert(b.type);let z=S(b.internalFormat,le,Ce,b.normalized,b.colorSpace,b.isVideoTexture);j(te,b);let ie;const ae=b.mipmaps,ge=b.isVideoTexture!==!0,Me=ve.__version===void 0||ee===!0,Ee=pe.dataReady,Be=x(b,Z);if(b.isDepthTexture)z=p(b.format===ti,b.type),Me&&(ge?t.texStorage2D(n.TEXTURE_2D,1,z,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,z,Z.width,Z.height,0,le,Ce,null));else if(b.isDataTexture)if(ae.length>0){ge&&Me&&t.texStorage2D(n.TEXTURE_2D,Be,z,ae[0].width,ae[0].height);for(let oe=0,Je=ae.length;oe<Je;oe++)ie=ae[oe],ge?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ie.width,ie.height,le,Ce,ie.data):t.texImage2D(n.TEXTURE_2D,oe,z,ie.width,ie.height,0,le,Ce,ie.data);b.generateMipmaps=!1}else ge?(Me&&t.texStorage2D(n.TEXTURE_2D,Be,z,Z.width,Z.height),Ee&&Pe(b,Z,le,Ce)):t.texImage2D(n.TEXTURE_2D,0,z,Z.width,Z.height,0,le,Ce,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ge&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,z,ae[0].width,ae[0].height,Z.depth);for(let oe=0,Je=ae.length;oe<Je;oe++)if(ie=ae[oe],b.format!==Nn)if(le!==null)if(ge){if(Ee)if(b.layerUpdates.size>0){const Ue=Ku(ie.width,ie.height,b.format,b.type);for(const Te of b.layerUpdates){const Qe=ie.data.subarray(Te*Ue/ie.data.BYTES_PER_ELEMENT,(Te+1)*Ue/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Te,ie.width,ie.height,1,le,Qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ie.width,ie.height,Z.depth,le,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,z,ie.width,ie.height,Z.depth,0,ie.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ie.width,ie.height,Z.depth,le,Ce,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,z,ie.width,ie.height,Z.depth,0,le,Ce,ie.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ge&&Me&&t.texStorage2D(n.TEXTURE_2D,Be,z,ae[0].width,ae[0].height);for(let oe=0,Je=ae.length;oe<Je;oe++)ie=ae[oe],b.format!==Nn?le!==null?ge?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,ie.width,ie.height,le,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,z,ie.width,ie.height,0,ie.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ie.width,ie.height,le,Ce,ie.data):t.texImage2D(n.TEXTURE_2D,oe,z,ie.width,ie.height,0,le,Ce,ie.data)}else if(b.isDataArrayTexture)if(ge){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,z,Z.width,Z.height,Z.depth),Ee)if(b.layerUpdates.size>0){const oe=Ku(Z.width,Z.height,b.format,b.type);for(const Je of b.layerUpdates){const Ue=Z.data.subarray(Je*oe/Z.data.BYTES_PER_ELEMENT,(Je+1)*oe/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,Z.width,Z.height,1,le,Ce,Ue)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,Ce,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,Z.width,Z.height,Z.depth,0,le,Ce,Z.data);else if(b.isData3DTexture)ge?(Me&&t.texStorage3D(n.TEXTURE_3D,Be,z,Z.width,Z.height,Z.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,Ce,Z.data)):t.texImage3D(n.TEXTURE_3D,0,z,Z.width,Z.height,Z.depth,0,le,Ce,Z.data);else if(b.isFramebufferTexture){if(Me)if(ge)t.texStorage2D(n.TEXTURE_2D,Be,z,Z.width,Z.height);else{let oe=Z.width,Je=Z.height;for(let Ue=0;Ue<Be;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,z,oe,Je,0,le,Ce,null),oe>>=1,Je>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==oe){oe.appendChild(Z),u.add(b),oe.onpaint=Qe=>{const It=Qe.changedElements;for(const En of u)It.includes(En.image)&&(En.needsUpdate=!0)},oe.requestPaint();return}let Je;try{Je=oe.getElementImageDefaultSize(Z)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;oe.requestPaint();return}const Ue=Math.ceil(Je.width),Te=Math.ceil(Je.height);if(Ue===0||Te===0)return;(Me||D.__width!==Ue||D.__height!==Te)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ue,Te,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=Ue,D.__height=Te),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Ue,height:Te}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ge&&Me){const oe=Ge(ae[0]);t.texStorage2D(n.TEXTURE_2D,Be,z,oe.width,oe.height)}for(let oe=0,Je=ae.length;oe<Je;oe++)ie=ae[oe],ge?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,le,Ce,ie):t.texImage2D(n.TEXTURE_2D,oe,z,le,Ce,ie);b.generateMipmaps=!1}else if(ge){if(Me){const oe=Ge(Z);t.texStorage2D(n.TEXTURE_2D,Be,z,oe.width,oe.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Ce,Z)}else t.texImage2D(n.TEXTURE_2D,0,z,le,Ce,Z);M(b)&&b.mipmapsAutoUpdate===!0&&w(te),ve.__version=pe.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Xe(D,b,k){if(b.image.length!==6)return;const te=me(D,b),ee=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+k);const pe=i.get(ee);if(ee.version!==pe.__version||te===!0){t.activeTexture(n.TEXTURE0+k);const ve=ot.getPrimaries(ot.workingColorSpace),ne=b.colorSpace===xi?null:ot.getPrimaries(b.colorSpace),Z=b.colorSpace===xi||ve===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const le=b.isCompressedTexture||b.image[0].isCompressedTexture,Ce=b.image[0]&&b.image[0].isDataTexture,z=[];for(let Te=0;Te<6;Te++)!le&&!Ce?z[Te]=y(b.image[Te],!0,s.maxCubemapSize):z[Te]=Ce?b.image[Te].image:b.image[Te],z[Te]=ze(b,z[Te]);const ie=z[0],ae=r.convert(b.format,b.colorSpace),ge=r.convert(b.type);let Me=S(b.internalFormat,ae,ge,b.normalized,b.colorSpace);const Ee=b.isVideoTexture!==!0,Be=pe.__version===void 0||te===!0,oe=ee.dataReady;let Je=x(b,ie);j(n.TEXTURE_CUBE_MAP,b);let Ue;if(b.isDepthTexture){if(Me=p(b.format===ti,b.type),Be)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,ie.width,ie.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,ie.width,ie.height,0,ae,ge,null)}else if(le){Ee&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,Me,ie.width,ie.height);for(let Te=0;Te<6;Te++){Ue=z[Te].mipmaps;for(let Qe=0;Qe<Ue.length;Qe++){const It=Ue[Qe];b.format!==Nn?ae!==null?Ee?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,0,0,It.width,It.height,ae,It.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,Me,It.width,It.height,0,It.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,0,0,It.width,It.height,ae,ge,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,Me,It.width,It.height,0,ae,ge,It.data)}}}else{if(Ue=b.mipmaps,Ee&&Be){Ue.length>0&&Je++;const Te=Ge(z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,Me,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ce){Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,z[Te].width,z[Te].height,ae,ge,z[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,z[Te].width,z[Te].height,0,ae,ge,z[Te].data);for(let Qe=0;Qe<Ue.length;Qe++){const En=Ue[Qe].image[Te].image;Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,0,0,En.width,En.height,ae,ge,En.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,Me,En.width,En.height,0,ae,ge,En.data)}}else{Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ae,ge,z[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,ae,ge,z[Te]);for(let Qe=0;Qe<Ue.length;Qe++){const It=Ue[Qe];Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,0,0,ae,ge,It.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,Me,ae,ge,It.image[Te])}}}M(b)&&b.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),pe.__version=ee.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Ze(D,b,k,te,ee,pe){const ve=r.convert(k.format,k.colorSpace),ne=r.convert(k.type),Z=S(k.internalFormat,ve,ne,k.normalized,k.colorSpace),le=i.get(b),Ce=i.get(k);if(Ce.__renderTarget=b,!le.__hasExternalTextures){const z=Math.max(1,b.width>>pe),ie=Math.max(1,b.height>>pe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,pe,Z,z,ie,b.depth,0,ve,ne,null):t.texImage2D(ee,pe,Z,z,ie,0,ve,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),ue(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ee,Ce.__webglTexture,0,nt(b)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ee,Ce.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(D,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,D),b.depthBuffer){const te=b.depthTexture,ee=te&&te.isDepthTexture?te.type:null,pe=p(b.stencilBuffer,ee),ve=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(b),pe,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(b),pe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,pe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,D)}else{const te=b.textures;for(let ee=0;ee<te.length;ee++){const pe=te[ee],ve=r.convert(pe.format,pe.colorSpace),ne=r.convert(pe.type),Z=S(pe.internalFormat,ve,ne,pe.normalized,pe.colorSpace);ue(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(b),Z,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(b),Z,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Z,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tt(D,b,k){const te=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(b.depthTexture);ee.__renderTarget=b;const pe=te?b.depthTexture.image[0]:b.depthTexture.image;(!ee.__webglTexture||pe.width!==b.width||pe.height!==b.height)&&(pe.width=b.width,pe.height=b.height,b.depthTexture.needsUpdate=!0),te?F(b.depthTexture,0):ce(b.depthTexture,0);const ve=ee.__webglTexture,ne=nt(b),Z=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,le=b.depthTexture.format===ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===ci)ue(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Z,ve,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,le,Z,ve,0);else if(b.depthTexture.format===ti)ue(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Z,ve,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,le,Z,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(D){const b=i.get(D),k=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const te=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",ee)};te.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=te}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)tt(b.__webglFramebuffer[te],D,te);else D.texture.mipmaps.length>0?tt(b.__webglFramebuffer[0],D,0):tt(b.__webglFramebuffer,D,0);else if(k){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=n.createRenderbuffer(),rt(b.__webglDepthbuffer[te],D,!1);else{const ee=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,pe)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),rt(b.__webglDepthbuffer,D,!1);else{const ee=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(D,b,k){const te=i.get(D);b!==void 0&&Ze(te.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&pt(D)}function Et(D){const b=D.texture,k=i.get(D),te=i.get(b);D.addEventListener("dispose",P),T(D);const ee=D.textures,pe=D.isWebGLCubeRenderTarget===!0,ve=ee.length>1;if(ve||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=b.version,a.memory.textures++),pe){k.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0){k.__webglFramebuffer[ne]=[];for(let Z=0;Z<b.mipmaps.length;Z++)k.__webglFramebuffer[ne][Z]=n.createFramebuffer()}else k.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ne=0;ne<b.mipmaps.length;ne++)k.__webglFramebuffer[ne]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ve)for(let ne=0,Z=ee.length;ne<Z;ne++){const le=i.get(ee[ne]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&ue(D)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ne=0;ne<ee.length;ne++){const Z=ee[ne];k.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ne]);const le=r.convert(Z.format,Z.colorSpace),Ce=r.convert(Z.type),z=S(Z.internalFormat,le,Ce,Z.normalized,Z.colorSpace,D.isXRRenderTarget===!0),ie=nt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,z,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,k.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(k.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),j(n.TEXTURE_CUBE_MAP,b);for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Ze(k.__webglFramebuffer[ne][Z],D,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Z);else Ze(k.__webglFramebuffer[ne],D,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);M(b)?w(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ne=0,Z=ee.length;ne<Z;ne++){const le=ee[ne],Ce=i.get(le);let z=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,Ce.__webglTexture),j(z,le),Ze(k.__webglFramebuffer,D,le,n.COLOR_ATTACHMENT0+ne,z,0),M(le)&&w(z)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ne=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,te.__webglTexture),j(ne,b),b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Ze(k.__webglFramebuffer[Z],D,b,n.COLOR_ATTACHMENT0,ne,Z);else Ze(k.__webglFramebuffer,D,b,n.COLOR_ATTACHMENT0,ne,0);M(b)?w(ne):b.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&pt(D)}function G(D){const b=D.textures;for(let k=0,te=b.length;k<te;k++){const ee=b[k];if(M(ee)&&ee.mipmapsAutoUpdate===!0){const pe=A(D),ve=i.get(ee).__webglTexture;t.bindTexture(pe,ve),w(pe),t.unbindTexture()}}}const _e=[];function Oe(D){if(D.samples>0){if(ue(D)===!1){const b=D.textures,k=D.width,te=D.height;let ee=n.COLOR_BUFFER_BIT;const pe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(D),ne=b.length>1;if(ne)for(let le=0;le<b.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let le=0;le<b.length;le++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[le]);const Ce=i.get(b[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ce,0)}n.blitFramebuffer(0,0,k,te,0,0,k,te,ee,n.NEAREST),c===!0&&(_e.length=0,_e.push(n.COLOR_ATTACHMENT0+le),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&_e.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let le=0;le<b.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,ve.__webglColorRenderbuffer[le]);const Ce=i.get(b[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,Ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){const b=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function nt(D){return Math.min(s.maxSamples,D.samples)}function ue(D){const b=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function yt(D){const b=a.render.frame;h.get(D)!==b&&(h.set(D,b),D.update())}function ze(D,b){const k=D.colorSpace,te=D.format,ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||k!==Ea&&k!==xi&&(ot.getTransfer(k)===_t?(te!==Nn||ee!==yn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",k)),b}function Ge(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=Le,this.resetTextureUnits=X,this.getTextureUnits=se,this.setTextureUnits=he,this.setTexture2D=ce,this.setTexture2DArray=fe,this.setTexture3D=we,this.setTextureCube=F,this.rebindTextures=ut,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=ue,this.dispose=U}function mx(n,e){function t(i,s=xi){let r;const a=ot.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Af)return n.BYTE;if(i===Rf)return n.SHORT;if(i===dr)return n.UNSIGNED_SHORT;if(i===vc)return n.INT;if(i===Un)return n.UNSIGNED_INT;if(i===mn)return n.FLOAT;if(i===fn)return n.HALF_FLOAT;if(i===Lf)return n.ALPHA;if(i===Df)return n.RGB;if(i===Nn)return n.RGBA;if(i===ci)return n.DEPTH_COMPONENT;if(i===ti)return n.DEPTH_STENCIL;if(i===yc)return n.RED;if(i===Mc)return n.RED_INTEGER;if(i===Wi)return n.RG;if(i===Sc)return n.RG_INTEGER;if(i===wc)return n.RGBA_INTEGER;if(i===da||i===pa||i===ma||i===ga)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hl||i===fl||i===dl||i===pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ml||i===gl||i===vl||i===_l||i===xl||i===wa||i===yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ml||i===gl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_l)return r.COMPRESSED_R11_EAC;if(i===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wa)return r.COMPRESSED_RG11_EAC;if(i===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ml||i===Sl||i===wl||i===bl||i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Ll||i===Dl||i===Nl||i===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===El)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ul||i===Fl||i===Ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ul)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kl||i===zl||i===ba||i===Bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`;class _x{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new qf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vt({vertexShader:gx,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xx extends Xi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",v=new _x,g={},y=t.getContextAttributes();let M=null,w=null;const A=[],S=[],p=new Fe;let x=null,T=null;const E=new _n;E.viewport=new lt;const C=new _n;C.viewport=new lt;const P=[E,C],L=new Tm;let N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ce=A[$];return ce===void 0&&(ce=new co,A[$]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function($){let ce=A[$];return ce===void 0&&(ce=new co,A[$]=ce),ce.getGripSpace()},this.getHand=function($){let ce=A[$];return ce===void 0&&(ce=new co,A[$]=ce),ce.getHandSpace()};function B($){const ce=S.indexOf($.inputSource);if(ce===-1)return;const fe=A[ce];fe!==void 0&&(fe.update($.inputSource,$.frame,l||a),fe.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",W);for(let $=0;$<A.length;$++){const ce=S[$];ce!==null&&(S[$]=null,A[$].disconnect(ce))}N=null,U=null,v.reset();for(const $ in g)delete g[$];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,w=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(p.width,p.height,!1),T!==null){const $=T.camera;$.fov=T.fov,$.zoom=T.zoom,$.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",I),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,we=null,F=null;y.depth&&(F=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=y.stencil?ti:ci,we=y.stencil?ws:Un);const V={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(V),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Qt(d.textureWidth,d.textureHeight,{format:Nn,type:yn,depthTexture:new qi(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const fe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Qt(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W($){for(let ce=0;ce<$.removed.length;ce++){const fe=$.removed[ce],we=S.indexOf(fe);we>=0&&(S[we]=null,A[we].disconnect(fe))}for(let ce=0;ce<$.added.length;ce++){const fe=$.added[ce];let we=S.indexOf(fe);if(we===-1){for(let V=0;V<A.length;V++)if(V>=S.length){S.push(fe),we=V;break}else if(S[V]===null){S[V]=fe,we=V;break}if(we===-1)break}const F=A[we];F&&F.connect(fe)}}function q($,ce){ce===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ce.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ce=$.near,fe=$.far;v.texture!==null&&(v.depthNear>0&&(ce=v.depthNear),v.depthFar>0&&(fe=v.depthFar)),L.near=C.near=E.near=ce,L.far=C.far=E.far=fe,(N!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,U=L.far),L.layers.mask=$.layers.mask|6,E.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;const we=$.parent,F=L.cameras;q(L,we);for(let V=0;V<F.length;V++)q(F[V],we);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&$.isPerspectiveCamera&&(T={camera:$,fov:$.fov,zoom:$.zoom}),X($,L,we)};function X($,ce,fe){fe===null?$.matrix.copy(ce.matrixWorld):($.matrix.copy(fe.matrixWorld),$.matrix.invert(),$.matrix.multiply(ce.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ce.projectionMatrix),$.projectionMatrixInverse.copy(ce.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Gl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(L)},this.getCameraTexture=function($){return g[$]};let se=null;function he($,ce){if(h=ce.getViewerPose(l||a),m=ce,h!==null){const fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let we=!1;fe.length!==L.cameras.length&&(L.cameras.length=0,we=!0);for(let Q=0;Q<fe.length;Q++){const j=fe[Q];let me=null;if(f!==null)me=f.getViewport(j);else{const Pe=u.getViewSubImage(d,j);me=Pe.viewport,Q===0&&(e.setRenderTargetTextures(w,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(w))}let de=P[Q];de===void 0&&(de=new _n,de.layers.enable(Q),de.viewport=new lt,P[Q]=de),de.matrix.fromArray(j.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(j.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(me.x,me.y,me.width,me.height),Q===0&&(L.matrix.copy(de.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),we===!0&&L.cameras.push(de)}const F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const Q=u.getDepthInformation(fe[0]);Q&&Q.isValid&&Q.texture&&v.init(Q,s.renderState)}if(F&&F.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Q=0;Q<fe.length;Q++){const j=fe[Q].camera;if(j){let me=g[j];me||(me=new qf,g[j]=me);const de=u.getCameraImage(j);me.sourceTexture=de}}}}for(let fe=0;fe<A.length;fe++){const we=S[fe],F=A[fe];we!==null&&F!==void 0&&F.update(we,ce,l||a)}se&&se($,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),m=null}const Le=new Yf;Le.setAnimationLoop(he),this.setAnimationLoop=function($){se=$},this.dispose=function(){}}}const yx=new ht,rd=new $e;rd.set(-1,0,0,0,1,0,0,0,1);function Mx(n,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function i(v,g){g.color.getRGB(v.fogColor.value,Xf(n)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,y,M,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),u(v,g)):g.isMeshPhongMaterial?(r(v,g),h(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),d(v,g),g.isMeshPhysicalMaterial&&f(v,g,w)):g.isMeshMatcapMaterial?(r(v,g),m(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),_(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?c(v,g,y,M):g.isSpriteMaterial?l(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===sn&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===sn&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);const y=e.get(g),M=y.envMap,w=y.envMapRotation;M&&(v.envMap.value=M,v.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(rd),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function c(v,g,y,M){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*y,v.scale.value=M*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function l(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function u(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function d(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function f(v,g,y){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function _(v,g){const y=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sx(n,e,t,i){let s={},r={};function a(y,M){const w=M.program;i.uniformBlockBinding(y,w,s[y.id])}function o(y,M){let w=s[y.id];w===void 0&&(m(y),w=c(y),s[y.id]=w,y.addEventListener("dispose",v));const A=M.program;i.updateUBOMapping(y,A);const S=e.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){const M=n.createBuffer(),w=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(y){const M=s[y.id],w=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,p=w.length;S<p;S++){const x=w[S];if(Array.isArray(x))for(let T=0,E=x.length;T<E;T++)h(x[T],S,T,A);else h(x,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,M,w,A){if(d(y,M,w,A)===!0){const S=y.__offset,p=y.value;if(Array.isArray(p)){let x=0;for(let T=0;T<p.length;T++){const E=p[T],C=_(E,!0);u(E,y.__data,x),x+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function u(y,M,w){typeof y=="number"||typeof y=="boolean"?M[w]=y:y.isMatrix3?(M[w]=y.elements[0],M[w+1]=y.elements[1],M[w+2]=y.elements[2],M[w+3]=0,M[w+4]=y.elements[3],M[w+5]=y.elements[4],M[w+6]=y.elements[5],M[w+7]=0,M[w+8]=y.elements[6],M[w+9]=y.elements[7],M[w+10]=y.elements[8],M[w+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-w),w):y.toArray(M,w)}function d(y,M,w,A){const S=y.value,p=M+"_"+w;if(Array.isArray(S)){A[p]===void 0&&(A[p]=[]);const x=A[p];let T=!1;for(let E=0;E<S.length;E++)f(S[E],x,E)===!0&&(T=!0);return T}return f(S,A,p)}function f(y,M,w){if(M[w]===void 0)return typeof y=="number"||typeof y=="boolean"?M[w]=y:ArrayBuffer.isView(y)?M[w]=y.slice():M[w]=y.clone(),!0;{const A=M[w];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return M[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function m(y){const M=y.uniforms;let w=0;const A=16;for(let p=0,x=M.length;p<x;p++){const T=Array.isArray(M[p])?M[p]:[M[p]];for(let E=0,C=T.length;E<C;E++){const P=T[E],L=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(M[p])||Array.isArray(P.value);let U=w;for(let I=0,W=L.length;I<W;I++){const q=L[I],X=_(q,N),se=w%A,he=se%X.boundary,Le=se+he;w+=he,Le!==0&&A-Le<X.storage&&(w+=A-Le),I===0&&(U=w),w+=X.storage}const B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((w-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}const S=w%A;return S>0&&(w+=A-S),y.__size=w,y.__cache={},this}function _(y,M){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function v(y){const M=y.target;M.removeEventListener("dispose",v),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}const wx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vn=null;function bx(){return Vn===null&&(Vn=new Cc(wx,16,16,Wi,fn),Vn.name="DFG_LUT",Vn.minFilter=un,Vn.magFilter=un,Vn.wrapS=si,Vn.wrapT=si,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}class Ex{constructor(e={}){const{canvas:t=zp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=f,v=new Set([wc,Sc,Mc]),g=new Set([yn,Un,dr,ws,_c,xc]),y=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,S=null;const p=[],x=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,P=null,L=null,N=null,U=null;this._outputColorSpace=cn;let B=0,I=0,W=null,q=-1,X=null;const se=new lt,he=new lt;let Le=null;const $=new Ve(0);let ce=0,fe=t.width,we=t.height,F=1,V=null,re=null;const Q=new lt(0,0,fe,we),j=new lt(0,0,fe,we);let me=!1;const de=new Pa,Pe=new Lc;let be=!1,Xe=!1;const Ze=new ht,rt=new O,tt=new lt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function Et(){return W===null?F:1}let G=i;function _e(R,H){return t.getContext(R,H)}let Oe,nt,ue,yt,ze,Ge,D,b,k,te,ee,pe,ve,ne,Z,le,Ce,z,ie,ae,ge,Me,Ee;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mc}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Te,!1),G===null){const H="webgl2";if(G=_e(H,R),G===null)throw _e(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(R){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),dt("WebGLRenderer: "+R.message),R}function Be(){Oe=new Rv(G),Oe.init(),ge=new mx(G,Oe),nt=new vv(G,Oe,e,ge),ue=new dx(G,Oe),nt.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),L=G.createFramebuffer(),N=G.createFramebuffer(),U=G.createFramebuffer(),yt=new Lv(G),ze=new j_,Ge=new px(G,Oe,ue,ze,nt,ge,yt),D=new Av(E),b=new Cm(G),Me=new mv(G,b),k=new Cv(G,b,yt,Me),te=new Nv(G,k,b,Me,yt),z=new Dv(G,nt,Ge),Z=new _v(ze),ee=new Q_(E,D,Oe,nt,Me,Z),pe=new Mx(E,ze),ve=new tx,ne=new ox(Oe),Ce=new pv(E,D,ue,te,m,c),le=new fx(E,te,nt),Ee=new Sx(G,yt,nt,ue),ie=new gv(G,Oe,yt),ae=new Pv(G,Oe,yt),yt.programs=ee.programs,E.capabilities=nt,E.extensions=Oe,E.properties=ze,E.renderLists=ve,E.shadowMap=le,E.state=ue,E.info=yt}_!==yn&&(T=new Uv(_,t.width,t.height,o,s,r));const oe=new xx(E,G);this.xr=oe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const R=Oe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Oe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R===void 0||R===F||(F=R,this.setSize(fe,we,!1))},this.getSize=function(R){return R.set(fe,we)},this.setSize=function(R,H,J=!0){if(oe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=R,we=H,t.width=Math.floor(R*F),t.height=Math.floor(H*F),J===!0&&(t.style.width=R+"px",t.style.height=H+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(fe*F,we*F).floor()},this.setDrawingBufferSize=function(R,H,J){fe=R,we=H,F=J,t.width=Math.floor(R*J),t.height=Math.floor(H*J),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(_===yn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(se)},this.getViewport=function(R){return R.copy(Q)},this.setViewport=function(R,H,J,Y){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,H,J,Y),ue.viewport(se.copy(Q).multiplyScalar(Et()).round())},this.getScissor=function(R){return R.copy(j)},this.setScissor=function(R,H,J,Y){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,H,J,Y),ue.scissor(he.copy(j).multiplyScalar(Et()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(R){ue.setScissorTest(me=R)},this.setOpaqueSort=function(R){V=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,J=!0){let Y=0;if(R){let K=!1;if(W!==null){const xe=W.texture.format;K=v.has(xe)}if(K){const xe=W.texture.type,De=g.has(xe),ye=Ce.getClearColor(),Re=Ce.getClearAlpha(),ke=ye.r,He=ye.g,it=ye.b;De?(y[0]=ke,y[1]=He,y[2]=it,y[3]=Re,G.clearBufferuiv(G.COLOR,0,y)):(M[0]=ke,M[1]=He,M[2]=it,M[3]=Re,G.clearBufferiv(G.COLOR,0,M))}else Y|=G.COLOR_BUFFER_BIT}H&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),T!==null&&T.dispose(),Ce.dispose(),ve.dispose(),ne.dispose(),Ge.dispose(),ze.dispose(),D.dispose(),te.dispose(),k.dispose(),Me.dispose(),Ee.dispose(),ee.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",iu),oe.removeEventListener("sessionend",su),Ai.stop()};function Je(R){R.preventDefault(),yu("WebGLRenderer: Context Lost."),C=!0}function Ue(){yu("WebGLRenderer: Context Restored."),C=!1;const R=yt.autoReset,H=le.enabled,J=le.autoUpdate,Y=le.needsUpdate,K=le.type;Be(),yt.autoReset=R,le.enabled=H,le.autoUpdate=J,le.needsUpdate=Y,le.type=K}function Te(R){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Qe(R){const H=R.target;H.removeEventListener("dispose",Qe),It(H)}function It(R){En(R),ze.remove(R)}function En(R){const H=ze.get(R).programs;H!==void 0&&(H.forEach(function(J){ee.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,J,Y,K,xe){H===null&&(H=pt);const De=K.isMesh&&K.matrixWorld.determinantAffine()<0,ye=sp(R,H,J,Y,K);ue.setMaterial(Y,De);let Re=J.index,ke=1;if(Y.wireframe===!0){if(Re=k.getWireframeAttribute(J),Re===void 0)return;ke=2}const He=J.drawRange,it=J.attributes.position;let Ie=He.start*ke,et=(He.start+He.count)*ke;xe!==null&&(Ie=Math.max(Ie,xe.start*ke),et=Math.min(et,(xe.start+xe.count)*ke)),Re!==null?(Ie=Math.max(Ie,0),et=Math.min(et,Re.count)):it!=null&&(Ie=Math.max(Ie,0),et=Math.min(et,it.count));const Pt=et-Ie;if(Pt<0||Pt===1/0)return;Me.setup(K,Y,ye,J,Re);let wt,Mt=ie;if(Re!==null&&(wt=b.get(Re),Mt=ae,Mt.setIndex(wt)),K.isMesh)Y.wireframe===!0?(ue.setLineWidth(Y.wireframeLinewidth*Et()),Mt.setMode(G.LINES)):Mt.setMode(G.TRIANGLES);else if(K.isLine){let jt=Y.linewidth;jt===void 0&&(jt=1),ue.setLineWidth(jt*Et()),K.isLineSegments?Mt.setMode(G.LINES):K.isLineLoop?Mt.setMode(G.LINE_LOOP):Mt.setMode(G.LINE_STRIP)}else K.isPoints?Mt.setMode(G.POINTS):K.isSprite&&Mt.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Mt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const jt=K._multiDrawStarts,Ne=K._multiDrawCounts,rn=K._multiDrawCount,mt=Re?b.get(Re).bytesPerElement:1,Ri=ze.get(Y).currentProgram.getUniforms();for(let en=0;en<rn;en++)Ri.setValue(G,"_gl_DrawID",en),Mt.render(jt[en]/mt,Ne[en])}else if(K.isInstancedMesh)Mt.renderInstances(Ie,Pt,K.count);else if(J.isInstancedBufferGeometry){const jt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ne=Math.min(J.instanceCount,jt);Mt.renderInstances(Ie,Pt,Ne)}else Mt.render(Ie,Pt)};function nu(R,H,J,Y){P!==null&&R.isNodeMaterial&&P.setObject(Y,R),be===!0&&Z.setState(R,J,!1),R.transparent===!0&&R.side===Bt&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,Is(R,H,Y),R.side=Si,R.needsUpdate=!0,Is(R,H,Y),R.side=Bt):Is(R,H,Y)}this.compile=function(R,H,J=null){J===null&&(J=R),P!==null&&P.renderStart(R,H,J),S=ne.get(J),S.init(H),x.push(S),J.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),R!==J&&R.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),Xe=this.localClippingEnabled,be=Z.init(this.clippingPlanes,Xe),be===!0&&Z.setGlobalState(this.clippingPlanes,H),P!==null&&le.render(S.state.shadowsArray,J,H);const Y=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const xe=K.material;if(xe)if(Array.isArray(xe))for(let De=0;De<xe.length;De++){const ye=xe[De];nu(ye,J,H,K),Y.add(ye)}else nu(xe,J,H,K),Y.add(xe)}),S=x.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(R,H,J=null){const Y=this.compile(R,H,J);return new Promise(K=>{function xe(){if(Y.forEach(function(De){const Re=ze.get(De).currentProgram;(Re===void 0||Re.isReady())&&Y.delete(De)}),Y.size===0){K(R);return}setTimeout(xe,10)}Oe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Za=null;function np(R){Za&&Za(R)}function iu(){Ai.stop()}function su(){Ai.start()}const Ai=new Yf;Ai.setAnimationLoop(np),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(R){Za=R,oe.setAnimationLoop(R),R===null?Ai.stop():Ai.start()},oe.addEventListener("sessionstart",iu),oe.addEventListener("sessionend",su),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(R,H);const J=oe.enabled===!0&&oe.isPresenting===!0,Y=T!==null&&(W===null||J)&&T.begin(E,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(H),H=oe.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,H,W),S=ne.get(R,x.length),S.init(H),S.state.textureUnits=Ge.getTextureUnits(),x.push(S),Ze.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Pe.setFromArrayCamera(H):de.setFromProjectionMatrix(Ze,In,H.reversedDepth),Xe=this.localClippingEnabled,be=Z.init(this.clippingPlanes,Xe),A=ve.get(R,p.length),A.init(),p.push(A),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const De=E.xr.getDepthSensingMesh();De!==null&&Ja(De,H,-1/0,E.sortObjects)}Ja(R,H,0,E.sortObjects),A.finish(),P!==null&&P.updateLights(S.state.lightsArray),E.sortObjects===!0&&A.sort(V,re),ut=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ut&&Ce.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),be===!0&&Z.beginShadows();const K=S.state.shadowsArray;if(le.render(K,R,H),be===!0&&Z.endShadows(),(Y&&T.hasRenderPass())===!1){const De=A.opaque,ye=A.transmissive;if(S.setupLights(),H.isArrayCamera){const Re=H.cameras;if(ye.length>0)for(let ke=0,He=Re.length;ke<He;ke++){const it=Re[ke];au(De,ye,R,it)}ut&&Ce.render(R);for(let ke=0,He=Re.length;ke<He;ke++){const it=Re[ke];ru(A,R,it,it.viewport)}}else ye.length>0&&au(De,ye,R,H),ut&&Ce.render(R),ru(A,R,H)}W!==null&&I===0&&(Ge.updateMultisampleRenderTarget(W),Ge.updateRenderTargetMipmap(W)),Y&&T.end(E),R.isScene===!0&&R.onAfterRender(E,R,H),Me.resetDefaultState(),q=-1,X=null,x.pop(),x.length>0?(S=x[x.length-1],Ge.setTextureUnits(S.state.textureUnits),be===!0&&Z.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,P!==null&&P.renderEnd()};function Ja(R,H,J,Y){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){const De=H.isArrayCamera?Pe:de;if(!R.frustumCulled||R.intersectsFrustum(De)){Y&&tt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ze);const ye=te.update(R),Re=R.material;Re.visible&&A.push(R,ye,Re,J,tt.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){const De=H.isArrayCamera?Pe:de;if(!R.frustumCulled||R.intersectsFrustum(De)){const ye=te.update(R),Re=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),tt.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),tt.copy(ye.boundingSphere.center)),tt.applyMatrix4(R.matrixWorld).applyMatrix4(Ze)),Array.isArray(Re)){const ke=ye.groups;for(let He=0,it=ke.length;He<it;He++){const Ie=ke[He],et=Re[Ie.materialIndex];et&&et.visible&&A.push(R,ye,et,J,tt.z,Ie,H)}}else Re.visible&&A.push(R,ye,Re,J,tt.z,null,H)}}}const xe=R.children;for(let De=0,ye=xe.length;De<ye;De++)Ja(xe[De],H,J,Y)}function ru(R,H,J,Y){const{opaque:K,transmissive:xe,transparent:De}=R;S.setupLightsView(J),be===!0&&Z.setGlobalState(E.clippingPlanes,J),Y&&ue.viewport(se.copy(Y)),K.length>0&&Cr(K,H,J),xe.length>0&&Cr(xe,H,J),De.length>0&&Cr(De,H,J),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function au(R,H,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){const Ie=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new Qt(1,1,{generateMipmaps:!0,type:Ie?fn:yn,minFilter:Ss,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const xe=S.state.transmissionRenderTarget[Y.id],De=Y.viewport||se;xe.setSize(De.z*E.transmissionResolutionScale,De.w*E.transmissionResolutionScale);const ye=E.getRenderTarget(),Re=E.getActiveCubeFace(),ke=E.getActiveMipmapLevel();E.setRenderTarget(xe),E.getClearColor($),ce=E.getClearAlpha(),ce<1&&E.setClearColor(16777215,.5),E.clear(),ut&&Ce.render(J);const He=E.toneMapping;E.toneMapping=ai;const it=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),be===!0&&Z.setGlobalState(E.clippingPlanes,Y),Cr(R,J,Y),Ge.updateMultisampleRenderTarget(xe),Ge.updateRenderTargetMipmap(xe),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let et=0,Pt=H.length;et<Pt;et++){const wt=H[et],{object:Mt,geometry:jt,material:Ne,group:rn}=wt;if(Ne.side===Bt&&Mt.layers.test(Y.layers)){const mt=Ne.side;Ne.side=sn,Ne.needsUpdate=!0,ou(Mt,J,Y,jt,Ne,rn),Ne.side=mt,Ne.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ge.updateMultisampleRenderTarget(xe),Ge.updateRenderTargetMipmap(xe))}E.setRenderTarget(ye,Re,ke),E.setClearColor($,ce),it!==void 0&&(Y.viewport=it),E.toneMapping=He}function Cr(R,H,J){const Y=H.isScene===!0?H.overrideMaterial:null;for(let K=0,xe=R.length;K<xe;K++){const De=R[K],{object:ye,geometry:Re,group:ke}=De;let He=De.material;He.allowOverride===!0&&Y!==null&&(He=Y),ye.layers.test(J.layers)&&ou(ye,H,J,Re,He,ke)}}function ou(R,H,J,Y,K,xe){P!==null&&K.isNodeMaterial&&P.setObject(R,K),R.onBeforeRender(E,H,J,Y,K,xe),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(E,H,J,Y,R,xe),K.transparent===!0&&K.side===Bt&&K.forceSinglePass===!1?(K.side=sn,K.needsUpdate=!0,E.renderBufferDirect(J,H,Y,K,R,xe),K.side=Si,K.needsUpdate=!0,E.renderBufferDirect(J,H,Y,K,R,xe),K.side=Bt):E.renderBufferDirect(J,H,Y,K,R,xe),R.onAfterRender(E,H,J,Y,K,xe)}function lu(R){let H=0;for(const J of R)J.texture!==null&&H++;return H}function Is(R,H,J){H.isScene!==!0&&(H=pt);const Y=ze.get(R),K=S.state.lights,xe=S.state.shadowsArray,De=K.state.version,ye=ee.getParameters(R,K.state,xe,H,J,S.state.lightProbeGridArray),Re=ee.getProgramCacheKey(ye);let ke=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;const He=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=D.get(R.envMap||Y.environment,He),Y.envMapRotation=Y.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,ke===void 0&&(R.addEventListener("dispose",Qe),ke=new Map,Y.programs=ke,Y.programVariants=new Map);let it=ke.get(Re);if(it!==void 0){if(Y.currentProgram===it&&Y.lightsStateVersion===De)return uu(R,ye),it}else ye.uniforms=ee.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,J,ye),R.onBeforeCompile(ye,E),it=ee.acquireProgram(ye,Re),ke.set(Re,it),Y.uniforms=ye.uniforms;const Ie=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ie.clippingPlanes=Z.uniform),uu(R,ye),Y.needsLights=ap(R),Y.lightsStateVersion=De,Y.needsLights&&(Ie.ambientLightColor.value=K.state.ambient,Ie.sunLights.value=K.state.sun,Ie.sunLightShadows.value=K.state.sunShadow,Ie.directionalLights.value=K.state.directional,Ie.directionalLightShadows.value=K.state.directionalShadow,Ie.spotLights.value=K.state.spot,Ie.spotLightShadows.value=K.state.spotShadow,Ie.rectAreaLights.value=K.state.rectArea,Ie.ltc_1.value=K.state.rectAreaLTC1,Ie.ltc_2.value=K.state.rectAreaLTC2,Ie.pointLights.value=K.state.point,Ie.pointLightShadows.value=K.state.pointShadow,Ie.hemisphereLights.value=K.state.hemi,Ie.sunShadowMatrix.value=K.state.sunShadowMatrix,Ie.sunShadowCascade.value=K.state.sunShadowCascade,Ie.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ie.spotLightMatrix.value=K.state.spotLightMatrix,Ie.spotLightMap.value=K.state.spotLightMap,Ie.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=lu(S.state.lightProbeGridArray),Y.currentProgram=it,Y.uniformsList=null,it}function ip(R,H,J,Y,K){const xe=ze.get(R),De=xe.currentProgram.id+","+Y+","+K;let ye=xe.programVariants.get(De);return ye===void 0?(ye=Is(R,H,J),xe.programVariants.set(De,ye)):(xe.currentProgram=ye,xe.uniformsList=null,xe.outputColorSpace=Y,xe.toneMapping=K),ye}function cu(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=va.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function uu(R,H){const J=ze.get(R);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function sp(R,H,J,Y,K){H.isScene!==!0&&(H=pt),Ge.resetTextureUnits();const xe=H.fog,De=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,ye=W===null?E.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ot.workingColorSpace,Re=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,ke=D.get(Y.envMap||De,Re),He=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,it=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ie=!!J.morphAttributes.position,et=!!J.morphAttributes.normal,Pt=!!J.morphAttributes.color;let wt=ai;Y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(wt=E.toneMapping);const Mt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,jt=Mt!==void 0?Mt.length:0,Ne=ze.get(Y),rn=S.state.lights;if(be===!0&&(Xe===!0||R!==X)){const Tt=R===X&&Y.id===q;Z.setState(Y,R,Tt)}let mt=!1,Ri=!1;Y.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==rn.state.version||K.isBatchedMesh&&Ne.batching===!1||!K.isBatchedMesh&&Ne.batching===!0||K.isBatchedMesh&&Ne.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ne.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ne.instancing===!1||!K.isInstancedMesh&&Ne.instancing===!0||K.isSkinnedMesh&&Ne.skinning===!1||!K.isSkinnedMesh&&Ne.skinning===!0||K.isInstancedMesh&&Ne.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ne.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ne.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ne.instancingMorph===!1&&K.morphTexture!==null||Ne.envMap!==ke||Y.fog===!0&&Ne.fog!==xe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Z.numPlanes||Ne.numIntersection!==Z.numIntersection)||Ne.vertexAlphas!==He||Ne.vertexTangents!==it||Ne.morphTargets!==Ie||Ne.morphNormals!==et||Ne.morphColors!==Pt||Ne.morphTargetsCount!==jt||Ne.numLightProbeGrids!==lu(S.state.lightProbeGridArray)?mt=!0:(Ne.outputColorSpace!==ye||Ne.toneMapping!==wt)&&(Ri=!0):(mt=!0,Ne.__version=Y.version);let en=Ne.currentProgram;(mt===!0||Ri===!0)&&(en=Ri===!0?ip(Y,H,K,ye,wt):Is(Y,H,K),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,en,Ne));let Pr=!1,fi=!1,Ci=!1;const ft=en.getUniforms(),Wt=Ne.uniforms;if(ue.useProgram(en.program)&&(Pr=!0,fi=!0,Ci=!0),Y.id!==q&&(q=Y.id,fi=!0),Pr||X!==R){ue.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ft.setValue(G,"projectionMatrix",R.projectionMatrix),ft.setValue(G,"viewMatrix",R.matrixWorldInverse);const Ot=ft.map.cameraPosition;Ot!==void 0&&Ot.setValue(G,rt.setFromMatrixPosition(R.matrixWorld)),nt.logarithmicDepthBuffer&&ft.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ft.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),X!==R&&(X=R,fi=!0,Ci=!0)}if(Ne.needsLights&&(rn.state.sunShadowMap.length>0&&ft.setValue(G,"sunShadowMap",rn.state.sunShadowMap,Ge),rn.state.directionalShadowMap.length>0&&ft.setValue(G,"directionalShadowMap",rn.state.directionalShadowMap,Ge),rn.state.spotShadowMap.length>0&&ft.setValue(G,"spotShadowMap",rn.state.spotShadowMap,Ge),rn.state.pointShadowMap.length>0&&ft.setValue(G,"pointShadowMap",rn.state.pointShadowMap,Ge)),K.isSkinnedMesh){ft.setOptional(G,K,"bindMatrix"),ft.setOptional(G,K,"bindMatrixInverse");const Tt=K.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ft.setValue(G,"boneTexture",Tt.boneTexture,Ge))}K.isBatchedMesh&&(ft.setOptional(G,K,"batchingTexture"),ft.setValue(G,"batchingTexture",K._matricesTexture,Ge),ft.setOptional(G,K,"batchingIdTexture"),ft.setValue(G,"batchingIdTexture",K._indirectTexture,Ge),ft.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&ft.setValue(G,"batchingColorTexture",K._colorsTexture,Ge));const Tn=J.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&z.update(K,J,en),(fi||Ne.receiveShadow!==K.receiveShadow)&&(Ne.receiveShadow=K.receiveShadow,ft.setValue(G,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(Wt.envMapIntensity.value=H.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=bx()),fi){if(ft.setValue(G,"toneMappingExposure",E.toneMappingExposure),Ne.needsLights&&rp(Wt,Ci),xe&&Y.fog===!0&&pe.refreshFogUniforms(Wt,xe),pe.refreshMaterialUniforms(Wt,Y,F,we,S.state.transmissionRenderTarget[R.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const Tt=w;let Ot=0;for(const Bn of S.state.lightProbeGridArray)Bn.texture!==null&&(Tt.textures[Ot]=Bn.texture,Tt.min[Ot]=Bn.boundingBox.min,Tt.max[Ot]=Bn.boundingBox.max,Tt.resolution[Ot]=Bn.resolution,Tt.intensity[Ot]=Bn.intensity,Ot++);for(const Bn in Tt)Tt[Bn].length=Ot;Wt.probesSH.value=Tt.textures,Wt.probesMin.value=Tt.min,Wt.probesMax.value=Tt.max,Wt.probesResolution.value=Tt.resolution,Wt.probesIntensity.value=Tt.intensity}va.upload(G,cu(Ne),Wt,Ge)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(va.upload(G,cu(Ne),Wt,Ge),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ft.setValue(G,"center",K.center),ft.setValue(G,"modelViewMatrix",K.modelViewMatrix),ft.setValue(G,"normalMatrix",K.normalMatrix),ft.setValue(G,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){const Tt=Y.uniformsGroups;for(let Ot=0,Bn=Tt.length;Ot<Bn;Ot++){const fu=Tt[Ot];Ee.update(fu,en),Ee.bind(fu,en)}}return en}function rp(R,H){R.ambientLightColor.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function ap(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,H,J){const Y=ze.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ze.get(R.texture).__webglTexture=H,ze.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const J=ze.get(R);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,J=0){W=R,B=H,I=J;let Y=null,K=!1,xe=!1;if(R){const ye=ze.get(R);if(ye.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(G.FRAMEBUFFER,ye.__webglFramebuffer),se.copy(R.viewport),he.copy(R.scissor),Le=R.scissorTest,ue.viewport(se),ue.scissor(he),ue.setScissorTest(Le),q=-1;return}else if(ye.__webglFramebuffer===void 0)Ge.setupRenderTarget(R);else if(ye.__hasExternalTextures)Ge.rebindTextures(R,ze.get(R.texture).__webglTexture,ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const He=R.depthTexture;if(ye.__boundDepthTexture!==He){if(He!==null&&ze.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(R)}}const Re=R.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(xe=!0);const ke=ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ke[H])?Y=ke[H][J]:Y=ke[H],K=!0):R.samples>0&&Ge.useMultisampledRTT(R)===!1?Y=ze.get(R).__webglMultisampledFramebuffer:Array.isArray(ke)?Y=ke[J]:Y=ke,se.copy(R.viewport),he.copy(R.scissor),Le=R.scissorTest}else se.copy(Q).multiplyScalar(F).round(),he.copy(j).multiplyScalar(F).round(),Le=me;if(J!==0&&(Y=L),ue.bindFramebuffer(G.FRAMEBUFFER,Y)&&ue.drawBuffers(R,Y),ue.viewport(se),ue.scissor(he),ue.setScissorTest(Le),K){const ye=ze.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,ye.__webglTexture,J)}else if(xe){const ye=H;for(let Re=0;Re<R.textures.length;Re++){const ke=ze.get(R.textures[Re]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Re,ke.__webglTexture,J,ye)}}else if(R!==null&&J!==0){const ye=ze.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ye.__webglTexture,J)}q=-1};function hu(R){const H=ze.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=nt.textureFormatReadable(R.format),H.__typeReadable=nt.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,J,Y,K,xe,De,ye=0){if(!(R&&R.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re){const ke=ue.getBoundFramebuffer(G.READ_FRAMEBUFFER);ue.bindFramebuffer(G.READ_FRAMEBUFFER,Re);try{const He=R.textures[ye],it=He.format,Ie=He.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ye);const et=hu(He);if(et.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Y&&J>=0&&J<=R.height-K&&G.readPixels(H,J,Y,K,ge.convert(it),ge.convert(Ie),xe)}finally{ue.bindFramebuffer(G.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(R,H,J,Y,K,xe,De,ye=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re)if(H>=0&&H<=R.width-Y&&J>=0&&J<=R.height-K){const ke=ue.getBoundFramebuffer(G.READ_FRAMEBUFFER);ue.bindFramebuffer(G.READ_FRAMEBUFFER,Re);const He=R.textures[ye],it=He.format,Ie=He.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ye);const et=hu(He);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Pt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Pt),G.bufferData(G.PIXEL_PACK_BUFFER,xe.byteLength,G.STREAM_READ),G.readPixels(H,J,Y,K,ge.convert(it),ge.convert(Ie),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(G.READ_FRAMEBUFFER,ke);const wt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Bp(G,wt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Pt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Pt),G.deleteSync(wt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,J=0){const Y=Math.pow(2,-J),K=Math.floor(R.image.width*Y),xe=Math.floor(R.image.height*Y),De=H!==null?H.x:0,ye=H!==null?H.y:0;Ge.setTexture2D(R,0),ue.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,De,ye,K,xe),ue.unbindTexture()},this.copyTextureToTexture=function(R,H,J=null,Y=null,K=0,xe=0){let De,ye,Re,ke,He,it,Ie,et,Pt;const wt=R.isCompressedTexture?R.mipmaps[xe]:R.image;if(J!==null)De=J.max.x-J.min.x,ye=J.max.y-J.min.y,Re=J.isBox3?J.max.z-J.min.z:1,ke=J.min.x,He=J.min.y,it=J.isBox3?J.min.z:0;else{const ft=Math.pow(2,-K);De=Math.floor(R.width*ft),ye=Math.floor(R.height*ft),R.isDataArrayTexture?Re=wt.depth:R.isData3DTexture?Re=Math.floor(wt.depth*ft):Re=1,ke=0,He=0,it=0}Y!==null?(Ie=Y.x,et=Y.y,Pt=Y.z):(Ie=0,et=0,Pt=0);const Mt=ge.convert(H.format),jt=ge.convert(H.type);let Ne;H.isData3DTexture?(Ge.setTexture3D(H,0),Ne=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ge.setTexture2DArray(H,0),Ne=G.TEXTURE_2D_ARRAY):(Ge.setTexture2D(H,0),Ne=G.TEXTURE_2D),ue.activeTexture(G.TEXTURE0),ue.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),ue.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ue.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);const rn=ue.getParameter(G.UNPACK_ROW_LENGTH),mt=ue.getParameter(G.UNPACK_IMAGE_HEIGHT),Ri=ue.getParameter(G.UNPACK_SKIP_PIXELS),en=ue.getParameter(G.UNPACK_SKIP_ROWS),Pr=ue.getParameter(G.UNPACK_SKIP_IMAGES);ue.pixelStorei(G.UNPACK_ROW_LENGTH,wt.width),ue.pixelStorei(G.UNPACK_IMAGE_HEIGHT,wt.height),ue.pixelStorei(G.UNPACK_SKIP_PIXELS,ke),ue.pixelStorei(G.UNPACK_SKIP_ROWS,He),ue.pixelStorei(G.UNPACK_SKIP_IMAGES,it);const fi=R.isDataArrayTexture||R.isData3DTexture,Ci=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const ft=ze.get(R),Wt=ze.get(H),Tn=ze.get(ft.__renderTarget),Tt=ze.get(Wt.__renderTarget);ue.bindFramebuffer(G.READ_FRAMEBUFFER,Tn.__webglFramebuffer),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ot=0;Ot<Re;Ot++)fi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(R).__webglTexture,K,it+Ot),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(H).__webglTexture,xe,Pt+Ot)),G.blitFramebuffer(ke,He,ke+De,He+ye,Ie,et,Ie+De,et+ye,G.DEPTH_BUFFER_BIT,G.NEAREST);ue.bindFramebuffer(G.READ_FRAMEBUFFER,null),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||ze.has(R)){const ft=ze.get(R),Wt=ze.get(H);ue.bindFramebuffer(G.READ_FRAMEBUFFER,N),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,U);for(let Tn=0;Tn<Re;Tn++)fi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ft.__webglTexture,K,it+Tn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ft.__webglTexture,K),Ci?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.__webglTexture,xe,Pt+Tn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Wt.__webglTexture,xe),K!==0?G.blitFramebuffer(ke,He,ke+De,He+ye,Ie,et,Ie+De,et+ye,G.COLOR_BUFFER_BIT,G.NEAREST):Ci?G.copyTexSubImage3D(Ne,xe,Ie,et,Pt+Tn,ke,He,De,ye):G.copyTexSubImage2D(Ne,xe,Ie,et,ke,He,De,ye);ue.bindFramebuffer(G.READ_FRAMEBUFFER,null),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ci?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Ne,xe,Ie,et,Pt,De,ye,Re,Mt,jt,wt.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Ne,xe,Ie,et,Pt,wt.width,wt.height,Re,Mt,wt.data):G.texSubImage3D(Ne,xe,Ie,et,Pt,De,ye,Re,Mt,jt,wt):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,xe,Ie,et,De,ye,Mt,jt,wt.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,xe,Ie,et,wt.width,wt.height,Mt,wt.data):G.texSubImage2D(G.TEXTURE_2D,xe,Ie,et,De,ye,Mt,jt,wt);ue.pixelStorei(G.UNPACK_ROW_LENGTH,rn),ue.pixelStorei(G.UNPACK_IMAGE_HEIGHT,mt),ue.pixelStorei(G.UNPACK_SKIP_PIXELS,Ri),ue.pixelStorei(G.UNPACK_SKIP_ROWS,en),ue.pixelStorei(G.UNPACK_SKIP_IMAGES,Pr),xe===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Ne),ue.unbindTexture()},this.initRenderTarget=function(R){ze.get(R).__webglFramebuffer===void 0&&Ge.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ge.setTextureCube(R,0):R.isData3DTexture?Ge.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ge.setTexture2DArray(R,0):Ge.setTexture2D(R,0),ue.unbindTexture()},this.resetState=function(){B=0,I=0,W=null,ue.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}function Tx({update:n,notify:e,unwatched:t}){return{link:i,unlink:s,propagate:r,checkDirty:a,shallowPropagate:o};function i(l,h,u){const d=h.depsTail;if(d!==void 0&&d.dep===l)return;const f=d!==void 0?d.nextDep:h.deps;if(f!==void 0&&f.dep===l){f.version=u,h.depsTail=f;return}const m=l.subsTail;if(m!==void 0&&m.version===u&&m.sub===h)return;const _=h.depsTail=l.subsTail={version:u,dep:l,sub:h,prevDep:d,nextDep:f,prevSub:m,nextSub:void 0};f!==void 0&&(f.prevDep=_),d!==void 0?d.nextDep=_:h.deps=_,m!==void 0?m.nextSub=_:l.subs=_}function s(l,h=l.sub){const{dep:u,prevDep:d,nextDep:f,nextSub:m,prevSub:_}=l;return f!==void 0?f.prevDep=d:h.depsTail=d,d!==void 0?d.nextDep=f:h.deps=f,m!==void 0?m.prevSub=_:u.subsTail=_,_!==void 0?_.nextSub=m:(u.subs=m)===void 0&&t(u),f}function r(l,h){let u=l.nextSub,d;e:do{const f=l.sub;let m=f.flags;if(m&60?m&12?m&4?!(m&48)&&c(l,f)?(f.flags=m|40,m&=1):m=0:f.flags=m&-9|32:m=0:(f.flags=m|32,h&&(f.flags|=8)),m&2&&e(f),m&1){const _=f.subs;if(_!==void 0){const v=(l=_).nextSub;v!==void 0&&(d={value:u,prev:d},u=v);continue}}if((l=u)!==void 0){u=l.nextSub;continue}for(;d!==void 0;)if(l=d.value,d=d.prev,l!==void 0){u=l.nextSub;continue e}break}while(!0)}function a(l,h){let u,d=0,f=!1;e:do{const m=l.dep,_=m.flags;if(h.flags&16)f=!0;else if((_&17)===17){const v=m.subs;n(m)&&(v.nextSub!==void 0&&o(v),f=!0)}else if((_&33)===33){u={value:l,prev:u},l=m.deps,h=m,++d;continue}if(!f){const v=l.nextDep;if(v!==void 0){l=v;continue}}for(;d--;){if(l=u.value,u=u.prev,f){const g=h.subs;if(n(h)){g.nextSub!==void 0&&o(g),h=l.sub;continue}f=!1}else h.flags&=-33;h=l.sub;const v=l.nextDep;if(v!==void 0){l=v;continue e}}return f&&!!h.flags}while(!0)}function o(l){do{const h=l.sub,u=h.flags;(u&48)===32&&(h.flags=u|16,(u&6)===2&&e(h))}while((l=l.nextSub)!==void 0)}function c(l,h){let u=h.depsTail;for(;u!==void 0;){if(u===l)return!0;u=u.prevDep}return!1}}const Na=64;let Ya=0,mr=0,Gc=0,Ui=0,rr=0,wn;const ni=[],{link:Hc,unlink:br,propagate:Ax,checkDirty:ad,shallowPropagate:od}=Tx({update(n){return"getter"in n?hd(n):"currentValue"in n?fd(n):(n.flags=1,!0)},notify(n){let e=rr,t=e;do if(ni[e++]=n,n.flags&=-3,n=n.subs?.sub,n===void 0||!(n.flags&2))break;while(!0);for(rr=e;t<--e;){const i=ni[t];ni[t++]=ni[e],ni[e]=i}},unwatched(n){"getter"in n?n.depsTail!==void 0&&(n.flags=17,vd(n)):"currentValue"in n||("fn"in n?md.call(n):gd.call(n))}});function ld(){return wn}function Sn(n){const e=wn;return wn=n,e}function Rx(){++Gc}function Cx(){--Gc||dd()}function cd(n){return Dx.bind({currentValue:n,pendingValue:n,subs:void 0,subsTail:void 0,flags:1})}function ud(n){return Lx.bind({value:void 0,subs:void 0,subsTail:void 0,deps:void 0,depsTail:void 0,flags:0,getter:n})}function Es(n){const e={fn:n,cleanup:void 0,subs:void 0,subsTail:void 0,deps:void 0,depsTail:void 0,flags:6},t=Sn(e);t!==void 0&&(Hc(e,t,0),t.flags|=Na);try{++mr,e.cleanup=e.fn()}finally{--mr,wn=t,e.flags&=-5}return md.bind(e)}function hd(n){if(n.flags&Na){let t=n.depsTail;for(;t!==void 0;){const i=t.prevDep,s=t.dep;!("getter"in s)&&!("currentValue"in s)&&br(t,n),t=i}}n.depsTail=void 0,n.flags=5;const e=Sn(n);try{++Ya;const t=n.value;return t!==(n.value=n.getter(t))}finally{wn=e,n.flags&=-5,_d(n)}}function fd(n){return n.flags=1,n.currentValue!==(n.currentValue=n.pendingValue)}function Px(n){const e=n.flags;if(e&16||e&32&&ad(n.deps,n)){if(e&Na){let i=n.depsTail;for(;i!==void 0;){const s=i.prevDep,r=i.dep;!("getter"in r)&&!("currentValue"in r)&&br(i,n),i=s}}if(n.cleanup&&(pd(n),!n.flags))return;n.depsTail=void 0,n.flags=6;const t=Sn(n);try{++Ya,++mr,n.cleanup=n.fn()}finally{--mr,wn=t,n.flags&=-5,_d(n)}}else n.deps!==void 0&&(n.flags=2|e&Na)}function dd(){try{for(;Ui<rr;){const n=ni[Ui];ni[Ui++]=void 0,Px(n)}}finally{for(;Ui<rr;){const n=ni[Ui];ni[Ui++]=void 0,n.flags|=10}Ui=0,rr=0}}function Lx(){const n=this.flags;if(n&16||n&32&&(ad(this.deps,this)||(this.flags=n&-33,!1))){if(hd(this)){const t=this.subs;t!==void 0&&od(t)}}else if(!n){this.flags=5;const t=Sn(this);try{this.value=this.getter()}finally{wn=t,this.flags&=-5}}const e=wn;return e!==void 0&&Hc(this,e,Ya),this.value}function Dx(...n){if(n.length){if(this.pendingValue!==(this.pendingValue=n[0])){this.flags=17;const e=this.subs;e!==void 0&&(Ax(e,!!mr),Gc||dd())}}else{if(this.flags&16&&fd(this)){const t=this.subs;t!==void 0&&od(t)}const e=wn;return e!==void 0&&Hc(this,e,Ya),this.currentValue}}function pd(n){const e=n.cleanup;n.cleanup=void 0;const t=wn;wn=void 0;try{e()}finally{wn=t}}function md(){gd.call(this),this.cleanup&&pd(this)}function gd(){this.flags=0,vd(this);const n=this.subs;n!==void 0&&br(n)}function vd(n){let e=n.depsTail;for(;e!==void 0;){const t=e.prevDep;br(e,n),e=t}}function _d(n){const e=n.depsTail;let t=e!==void 0?e.nextDep:n.deps;for(;t!==void 0;)t=br(t,n)}var xd=Symbol.for("immer-nothing"),vh=Symbol.for("immer-draftable"),Kt=Symbol.for("immer-state");function gn(n,...e){throw new Error(`[Immer] minified error nr: ${n}. Full error at: https://bit.ly/3cXEKWf`)}var At=Object,bi=At.getPrototypeOf,Ia="constructor",ii="prototype",_a="configurable",ar="enumerable",js="writable",Ts="value",Yn=n=>!!n&&!!n[Kt];function Fn(n){return!n||typeof n!="object"&&typeof n!="function"?!1:Er(n)||yd(n)||!!n[vh]||!!n[Ia]?.[vh]||Tr(n)||Ar(n)}var Nx=At[ii][Ia].toString(),_h=new WeakMap;function yd(n){if(!n||!Wc(n))return!1;const e=bi(n);if(e===null||e===At[ii])return!0;const t=At.hasOwnProperty.call(e,Ia)&&e[Ia];if(t===Object)return!0;if(!ms(t))return!1;let i=_h.get(t);return i===void 0&&(i=Function.toString.call(t),_h.set(t,i)),i===Nx}function Vc(n,e,t=!0){const i=$i(n);if(i===0){const s=t?Reflect.ownKeys(n):At.keys(n);for(let r=0;r<s.length;r++){const a=s[r];e(a,n[a],n)}}else if(i===1)for(let s=0;s<n.length;s++)e(s,n[s],n);else n.forEach((s,r)=>e(r,s,n))}function $i(n){const e=n[Kt];return e?e.type_:Er(n)?1:Tr(n)?2:Ar(n)?3:0}var xh=(n,e,t=$i(n))=>t===2?n.has(e):At[ii].hasOwnProperty.call(n,e),Ka=(n,e,t=$i(n))=>t===2?n.get(e):n[e],Ua=(n,e,t,i=$i(n))=>{i===2?n.set(e,t):i===3?n.add(t):n[e]=t};function Ix(n,e){return n===e?n!==0||1/n===1/e:n!==n&&e!==e}var Er=Array.isArray,Tr=n=>n instanceof Map,Ar=n=>n instanceof Set,Wc=n=>typeof n=="object",ms=n=>typeof n=="function",Ro=n=>typeof n=="boolean";function qc(n){const e=+n;return e>>>0===e&&""+e==""+n}var xn=n=>n.copy_||n.base_,or=n=>n.modified_?n.copy_:n.base_,Ux=Array[ii][Symbol.iterator],Md=n=>typeof n=="string"&&n.charCodeAt(0)-48<10&&qc(n);function xa(n,e,t){if(Tr(n))return new Map(n);if(Ar(n))return new Set(n);if(Er(n))return At.isFrozen(n)&&At.getPrototypeOf(n)===Array[ii]&&n[Symbol.iterator]===Ux&&(e!==!0||!n.includes(void 0))?[...n]:Array[ii].slice.call(n);const i=yd(n);if(e===!0||e==="class_only"&&!i){const s=bi(n),r=s===At[ii]||s===null,a=Reflect.ownKeys(n),o=s===At[ii]?{}:At.create(s);for(let c=0;c<a.length;c++){const l=a[c];if(l===Kt)continue;const h=At.getOwnPropertyDescriptor(n,l);h.get||h.set?At.defineProperty(o,l,{[_a]:!0,[js]:!0,[ar]:h[ar],[Ts]:n[l]}):r&&h[ar]&&(h[_a]||h[js]===!1)&&l!=="__proto__"?o[l]=h[Ts]:(h[js]===!1&&(h[js]=!0,h[_a]=!0),At.defineProperty(o,l,h))}return o}else{const s=bi(n);if(s!==null&&i)return t&&!At[ii].hasOwnProperty.call(n,"__proto__")?At.assign({},n):{...n};const r=At.create(s);return At.assign(r,n)}}function Bi(n,e=!1){if(!yh(n)||!e)return n;const t=[n];function i(s){yh(s)&&t.push(s)}for(;t.length;){const s=t.pop(),r=$i(s);if(r<2){const a=r===0?At.keys(s):void 0,o=a?a.length:s.length;for(let c=0;c<o;c++)i(s[a?a[c]:c])}else s.forEach(i)}return n}function yh(n){return As(n)||Yn(n)||!Fn(n)?!1:($i(n)>1&&(At.defineProperties(n,{set:ls,add:ls,clear:ls,delete:ls}),Tr(n)&&At.defineProperties(n,{getOrInsert:ls,getOrInsertComputed:ls})),At.freeze(n),!0)}function Fx(){gn(2)}var ls={[Ts]:Fx};function As(n){return n===null||!Wc(n)?!0:At.isFrozen(n)}var Xl="MapSet",Fa="Patches",Ox="ArrayMethods",Sd={};function gr(n){const e=Sd[n];return e||gn(0,n),e}function $l(n){return Sd[n]}var vr,wd=()=>vr,kx=(n,e)=>({drafts_:[],parent_:n,immer_:e,unfinalizedDrafts_:0,handledSet_:void 0,processedForPatches_:void 0,mapSetPlugin_:$l(Xl),arrayMethodsPlugin_:$l(Ox)});function Mh(n,e){e&&(n.patchPlugin_=gr(Fa),n.patches_=[],n.inversePatches_=[],n.patchListener_=e)}function Yl(n){Kl(n),n.drafts_.forEach(zx),n.drafts_=null}function Kl(n){n===vr&&(vr=n.parent_)}var Sh=n=>vr=kx(vr,n);function zx(n){n.type_===0||n.type_===1?n.revoke_():n.revoked_=!0}function wh(n,e){e.unfinalizedDrafts_=e.drafts_.length;const t=e.drafts_[0].draft_;if(n!==void 0&&n!==t){t[Kt].modified_&&(Yl(e),gn(4)),Fn(n)&&(n=bh(e,n));const{patchPlugin_:s}=e;s&&s.generateReplacementPatches_(t[Kt].base_,n,e)}else n=bh(e,t);return bd(e)&&(Bx(e),Bi(n,!0)),Yl(e),e.patches_&&e.patchListener_(e.patches_,e.inversePatches_),n!==xd?n:void 0}function bh(n,e){if(As(e))return e;const t=e[Kt];return t?lr(t,n)?t.modified_?(t.finalized_||(Vx(n,t.callbacks_),Rd(t,n)),t.copy_):t.base_:e:Zl(e,n)}var bd=n=>!n.parent_&&n.immer_.autoFreeze_;function Bx(n){const e=n.drafts_;for(let t=e.length-1;t>=0;t--){const i=e[t],{copy_:s}=i;if(!i.modified_||!s||As(s))continue;if(!As(i.base_)||i.type_===3){Bi(s,!0);continue}const{assigned_:r}=i;if(i.type_===1&&i.allIndicesReassigned_){if(Gx(r)){Bi(s,!0);continue}}else r&&r.forEach((a,o)=>{a&&Ed(i,s,o)&&Bi(Ka(s,o,i.type_),!0)});Bi(s)}}function Gx(n){for(const[e,t]of n)if(t&&e!=="length")return!0;return!1}function Ed(n,e,t){switch(n.type_){case 2:return!0;case 1:return qc(t);default:return typeof t=="string"&&Object.prototype.propertyIsEnumerable.call(e,t)}}function Td(n){n.finalized_=!0,n.scope_.unfinalizedDrafts_--}function Co(n,e){!n.finalized_&&!(n.modified_&&e.patches_)&&Td(n)}var lr=(n,e)=>n.scope_===e,Hx=[];function Ad(n,e,t,i){const s=xn(n),r=n.type_;if(i!==void 0&&Ka(s,i,r)===e){Ua(s,i,t,r);return}if(r===1&&!n.draftLocations_&&n.scope_.drafts_.length<=16&&(n.draftLocations_={values_:s,remaining_:4}),!n.draftLocations_&&r===0&&!n.scope_.immer_.useStrictShallowCopy_&&!Object.getOwnPropertySymbols(s).length&&(n.draftLocations_={values_:Object.values(s),remaining_:16}),n.draftLocations_&&!(n.draftLocations_ instanceof Map)){const o=n.draftLocations_;if(o.absent_===e)return;if(o.remaining_>0){if(o.remaining_--,r===1){let c=0;for(;(c=Array.prototype.indexOf.call(s,e,c))!==-1;)s[c++]=t;return}if(!o.values_.includes(e)){o.absent_=e;return}}else if(r===0&&!o.values_.some(Yn)){n.draftLocations_=new Map;return}n.draftLocations_=void 0}if(!n.draftLocations_){const o=n.draftLocations_=new Map;Vc(s,(c,l)=>{if(Yn(l)){const h=o.get(l)||[];h.push(c),o.set(l,h)}})}const a=n.draftLocations_.get(e)??Hx;for(const o of a)Ua(s,o,t,r)}function Vx(n,e){const t=n.drafts_,i=n.mapSetPlugin_;for(let r=t.length-1;r>=0;r--){const a=t[r];i?.fixSetContents(a);const o=a.parent_;o?.copy_&&a.key_!==void 0&&Ad(o,a.draft_,or(a),a.key_)}for(;e.length>0;)e.pop()(n);const{patchPlugin_:s}=n;for(let r=t.length-1;r>=0;r--){const a=t[r];a.parent_&&a.key_!==void 0?Rd(a,n):a.modified_&&s&&s.generatePatches_(a,[],n)}}function Rd(n,e){if(n.modified_&&!n.finalized_&&(n.type_===3||n.type_===1&&n.allIndicesReassigned_||(n.assigned_?.size??0)>0)){const{patchPlugin_:i}=e;if(i){const s=i.getPath(n);s&&i.generatePatches_(n,s,e)}Td(n)}}function Wx(n,e,t){const{scope_:i}=n;if(Yn(t)){const s=t[Kt];lr(s,i)&&s.callbacks_.push(function(){vs(n,e);const a=or(s);Ad(n,t,a,e)})}else Fn(t)&&n.callbacks_.push(function(){const r=xn(n);if(n.type_===3)r.has(t)&&Zl(t,i);else{if(i.drafts_.length<2||!n.copy_)return;const{assigned_:a,allIndicesReassigned_:o}=n;(Ka(r,e,n.type_)===t?a.get(e)===!0:o&&r.includes(t))&&Zl(t,i,Ed(n,n.copy_,e))}})}function Zl(n,e,t=!0){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return n;if(!Yn(n)&&Fn(n)){const i=e.immer_.shouldUseStrictIteration(),s=t&&!i&&bd(e);qx(n,e,s?void 0:e.handledSet_??(e.handledSet_=new Set),i,s)}return n}function qx(n,e,t,i,s){const r=[n];for(;r.length;){const a=r.pop();if(As(a)||t?.has(a))continue;if(!i){if(Er(a)){const l=a.length;let h=!1;for(let u=0;u<l;u++){const d=a[u];if(d===null||typeof d!="object")continue;h=!0;const f=d[Kt];if(f){if(lr(f,e)){const m=or(f);a[u]=m,Co(f,e),s&&!f.modified_&&r.push(m)}}else r.push(d)}t&&(h||l>8)&&t.add(a),s&&Object.freeze(a);continue}if(bi(a)===Object.prototype){let l=!1,h=0;for(const u in a){h++;const d=a[u];if(d===null||typeof d!="object")continue;l=!0;const f=d[Kt];if(f){if(lr(f,e)){const m=or(f);a[u]=m,Co(f,e),s&&!f.modified_&&r.push(m)}}else r.push(d)}t&&(l||h>8)&&t.add(a),s&&Object.freeze(a);continue}if(!Fn(a))continue}const o=$i(a);t?.add(a);const c=o===3?new Set(a):a;o===3&&a.clear(),Vc(c,(l,h)=>{if(h===null||typeof h!="object"&&typeof h!="function")o===3&&a.add(h);else if(Yn(h)){const u=h[Kt];if(lr(u,e)){const d=or(u);Ua(a,l,d,o),Co(u,e),s&&!u.modified_&&r.push(d)}else o===3&&a.add(h)}else Fn(h)&&r.push(h),o===3&&a.add(h)},i),s&&Bi(a)}}function Xx(n,e){const t=Er(n),i={type_:t?1:0,scope_:e?e.scope_:wd(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:e,base_:n,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0,childKey_:void 0,childDraft_:void 0,baseIsDraft_:!!n[Kt]};let s=i,r=_r;t&&(s=[i],r=Oa);const{revoke:a,proxy:o}=Proxy.revocable(s,r);return i.draft_=o,i.revoke_=a,[o,i]}var Eh=Object.prototype.hasOwnProperty,_r={get(n,e){if(e===Kt)return n;const t=xn(n);if(!Eh.call(t,e)){if(n.type_===1&&typeof e=="string"){const s=n.scope_.arrayMethodsPlugin_;if(s?.isArrayOperationMethod(e))return s.createMethodInterceptor(n,e)}return Yx(n,t,e)}const i=t[e];if(n.finalized_||i===null||typeof i!="object"&&typeof i!="function")return i;if(i===(n.baseIsDraft_?Po(n.base_,e):n.base_[e])||$x(n,e,i)){if(!Fn(i)||n.type_===1&&n.operationMethod&&typeof e=="string"&&qc(e))return i;const s=n.type_===1?+e:e;if(!n.copy_){if(n.childDraft_===void 0)return n.childKey_=s,n.childDraft_=ka(n.scope_,i,n,s);if(n.childKey_===s)return n.childDraft_}vs(n,e);const r=ka(n.scope_,i,n,s);return n.copy_[s]=r}return i},has(n,e){return e in xn(n)},ownKeys(n){return Reflect.ownKeys(xn(n))},set(n,e,t){const i=xn(n),s=Eh.call(i,e)?void 0:Cd(i,e);if(s?.set)return s.set.call(n.draft_,t),!0;if(!n.modified_){const r=Jl(n,e)??Po(xn(n),e),a=r?.[Kt];if(a&&a.base_===t)return vs(n,e),n.copy_[e]=t,n.assigned_.delete(e),!0;if(Ix(t,r)&&(t!==void 0||xh(n.base_,e,n.type_)))return!0;vs(n,e),Th(n)}return n.copy_[e]===t&&(t!==void 0||xh(n.copy_,e,n.type_))||Number.isNaN(t)&&Number.isNaN(n.copy_[e])||(n.copy_[e]=t,n.assigned_.set(e,!0),Wx(n,e,t)),!0},deleteProperty(n,e){return vs(n,e),Po(n.base_,e)!==void 0||e in n.base_?(n.assigned_.set(e,!1),Th(n)):n.assigned_.delete(e),n.copy_&&delete n.copy_[e],!0},getOwnPropertyDescriptor(n,e){const t=xn(n),i=Reflect.getOwnPropertyDescriptor(t,e);return i&&{[js]:!0,[_a]:n.type_!==1||e!=="length",[ar]:i[ar],[Ts]:Jl(n,e)??t[e]}},defineProperty(){gn(11)},getPrototypeOf(n){return bi(n.base_)},setPrototypeOf(){gn(12)}},Oa={get(n,e,t){return _r.get(n[0],e,t)},has(n,e){return e in xn(n[0])},ownKeys(n){return Reflect.ownKeys(xn(n[0]))},getOwnPropertyDescriptor(n,e){return _r.getOwnPropertyDescriptor(n[0],e)},defineProperty(){gn(11)},getPrototypeOf(n){return bi(n[0].base_)},setPrototypeOf(){gn(12)}};Oa.deleteProperty=function(n,e){return Oa.set.call(this,n,e,void 0)};Oa.set=function(n,e,t){const i=n[0];if(e!=="length"||!$l(Fa))return _r.set.call(this,i,e,t,i);const s=xn(i).length,r=_r.set.call(this,i,e,t,i),a=Math.min(s,i.base_.length);for(let o=+t;o<a;o++)i.assigned_.set(""+o,!0);return r};function Jl(n,e){if(n.copy_||n.childDraft_===void 0)return;const t=n.type_===1?+e:e;return n.childKey_===t?n.childDraft_:void 0}function Po(n,e){const t=n[Kt];return t?Jl(t,e)??xn(t)[e]:n[e]}function $x(n,e,t){if(n.type_!==1||!n.allIndicesReassigned_||!Fn(t)||t[Kt])return!1;const i=n;return(i.baseRefs_??(i.baseRefs_=new Set(i.base_))).has(t)}function Yx(n,e,t){const i=Cd(e,t);return i?Ts in i?i[Ts]:i.get?.call(n.draft_):void 0}function Cd(n,e){if(!(e in n))return;let t=bi(n);for(;t;){const i=Object.getOwnPropertyDescriptor(t,e);if(i)return i;t=bi(t)}}function Th(n){let e=n;for(;e&&!e.modified_;){e.modified_=!0;const t=e.parent_;t&&!t.copy_&&t.type_<2&&vs(t,e.key_),e=t}}function vs(n,e){if(!n.copy_){n.assigned_=new Map,n.copy_=xa(n.base_,n.scope_.immer_.useStrictShallowCopy_,n.type_===0&&Md(e));const t=n.childDraft_;if(t!==void 0){const i=n;n.copy_[i.childKey_]=t,i.childKey_=i.childDraft_=void 0}}}var Kx=class{constructor(n){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(t,i,s)=>{if(ms(t)&&!ms(i)){const a=i;i=t;const o=this;return function(l=a,...h){return o.produce(l,u=>i.call(this,u,...h))}}ms(i)||gn(6),s!==void 0&&!ms(s)&&gn(7);let r;if(Fn(t)){const a=Sh(this),o=ka(a,t,void 0);let c=!0;try{r=i(o),c=!1}finally{c?Yl(a):Kl(a)}return Mh(a,s),wh(r,a)}else if(!t||!Wc(t)){if(r=i(t),r===void 0&&(r=t),r===xd&&(r=void 0),this.autoFreeze_&&Bi(r,!0),s){const a=[],o=[];gr(Fa).generateReplacementPatches_(t,r,{patches_:a,inversePatches_:o}),s(a,o)}return r}else gn(1,t)},this.produceWithPatches=(t,i)=>{if(ms(t)){const o=i,c=this;return function(h=o,...u){return c.produceWithPatches(h,d=>t.call(this,d,...u))}}let s,r;return[this.produce(t,i,(o,c)=>{s=o,r=c}),s,r]},Ro(n?.autoFreeze)&&this.setAutoFreeze(n.autoFreeze);const e=n?.useStrictShallowCopy;(Ro(e)||e==="class_only")&&this.setUseStrictShallowCopy(e),Ro(n?.useStrictIteration)&&this.setUseStrictIteration(n.useStrictIteration)}createDraft(n){Fn(n)||gn(8),Yn(n)&&(n=Zx(n));const e=Sh(this),t=ka(e,n,void 0);return t[Kt].isManual_=!0,Kl(e),t}finishDraft(n,e){const t=n&&n[Kt];(!t||!t.isManual_)&&gn(9);const{scope_:i}=t;return Mh(i,e),wh(void 0,i)}setAutoFreeze(n){this.autoFreeze_=n}setUseStrictShallowCopy(n){this.useStrictShallowCopy_=n}setUseStrictIteration(n){this.useStrictIteration_=n}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(n,e){let t;for(t=e.length-1;t>=0;t--){const s=e[t];if(s.path.length===0&&s.op==="replace"){n=s.value;break}}t>-1&&(e=e.slice(t+1));const i=gr(Fa).applyPatches_;return Yn(n)?i(n,e):this.produce(n,s=>i(s,e))}};function ka(n,e,t,i){const[s,r]=Tr(e)?gr(Xl).proxyMap_(e,t):Ar(e)?gr(Xl).proxySet_(e,t):Xx(e,t);return(t?.scope_??wd()).drafts_.push(r),r.callbacks_=t?.callbacks_??[],r.key_=i,s}function Zx(n){return Yn(n)||gn(10,n),Ql(n)}function Ql(n){if(!Fn(n)||As(n))return n;const e=n[Kt],t=e&&Yn(e.base_);let i,s=!0,r;if(e){if(!e.modified_)return t?Ql(e.base_):e.base_;s=e.scope_.immer_.shouldUseStrictIteration();const{copy_:h}=e;e.type_===0?(r=s?Reflect.ownKeys(h):Object.keys(h),i=xa(h,e.scope_.immer_.useStrictShallowCopy_,Md(r[0]))):i=xa(e.type_===3?n:h,e.scope_.immer_.useStrictShallowCopy_)}else i=xa(n,!0);const a=i,o=Ar(i);o&&(i=new Set);const c=e&&!o&&!t?e.base_:void 0,l=(h,u)=>{if(c!==void 0&&u===Ka(c,h,e.type_))return;const d=Ql(u);(o||d!==u)&&Ua(i,h,d)};if(r)for(let h=0;h<r.length;h++)l(r[h],a[r[h]]);else Vc(a,l,s);return i}var Jx=globalThis.Iterator;Jx?.from;var Qx=new Kx,jx=Qx.produce;function Pd(n,e){return e?(e(n()),((...t)=>{if(t.length===0)return n();e(t[0]),n(t[0])})):n}function Xc(n,e,t){let i=!0;const s=ld();Sn(void 0);try{return Es(()=>{const r=n(),a=i;if(i=!1,a&&!t?.immediate)return;const o=Sn(void 0);try{e(r)}finally{Sn(o)}})}finally{Sn(s)}}var jl=class{$;constructor(n,e){this.$=Pd(cd(n),e?.validate)}subscribe=(n,e)=>Xc(()=>this.$(),n,e);get value(){return this.$()}set value(n){this.$(n)}update(n){this.$(jx(this.$(),n))}};function hn(n,e){return new jl(n,e)}var Ld=class{$;constructor(n){const e=ud(typeof n=="function"?n:()=>n.$());this.$=()=>e()}subscribe=(n,e)=>Xc(()=>this.$(),n,e);get value(){return this.$()}};function On(n){return new Ld(n)}function Ft(n){const e=Sn(void 0);try{return n()}finally{Sn(e)}}function ec(n){Rx();try{return n()}finally{Cx()}}function Dd(n,e){if(n==="log"&&!(e!==void 0&&e>0))throw new RangeError(`Param scale "log" needs a positive min; got ${e}.`)}const tc=(n,e)=>Number.isFinite(n)&&Number.isFinite(e)&&n<e;function Nd(n){if(!tc(n.min,n.max))throw new RangeError(`Normalized position needs a finite min below max; got ${n.min} to ${n.max}.`);Dd(n.scale,n.min)}function e1(n,e){if(Nd(n),!Number.isFinite(e))return NaN;const{min:t,max:i}=n,s=n.scale==="log"?Math.log(Math.min(i,Math.max(t,e))/t)/Math.log(i/t):(e-t)/(i-t);return Math.min(1,Math.max(0,s))}const Ah=n=>{const[e="",t="0"]=String(n).split("e");return Math.max(0,(e.split(".")[1]?.length??0)-Number(t))};function t1(n,e){if(Nd(n),!Number.isFinite(e))return NaN;const{min:t,max:i,step:s}=n,r=Math.min(1,Math.max(0,e)),a=r===0?t:r===1?i:n.scale==="log"?t*Math.exp(r*Math.log(i/t)):t+r*(i-t);if(s===void 0||!(s>0))return a;let o=Math.round((a-t)/s);return t+o*s>i&&(o-=1),Number((t+o*s).toFixed(Math.min(20,Math.max(Ah(s),Ah(t)))))}const n1={hz:"Hz",hertz:"Hz",s:"s",sec:"s",seconds:"s",ms:"ms",milliseconds:"ms",db:"dB",decibel:"dB",decibels:"dB","%":"%",percent:"%",normalized:"normalized",st:"st",semitones:"st"};function Hs(n){return n===0?"0":String(Math.abs(n)>=100?Math.round(n):Number(n.toPrecision(3)))}function i1(n,e){if(Number.isNaN(n))return"NaN";const t=e===void 0||e===""?void 0:n1[e.toLowerCase()]??e;return Number.isFinite(n)?t===void 0?Hs(n):t==="Hz"&&Math.abs(n)>=1e3?`${Hs(n/1e3)} kHz`:t==="s"&&Math.abs(n)<1?`${Hs(n*1e3)} ms`:t==="normalized"?`${Hs(n*100)} %`:`${Hs(n)} ${t}`:`${n<0?"-":""}∞${t===void 0||t==="normalized"?"":` ${t}`}`}const Vs=n=>typeof n=="string"?JSON.stringify(n):String(n),Lo=n=>n===null?"null":typeof n,Id=n=>n.map(e=>String(e)).join(", ");function s1(n,e){return n?t=>{if(!n.includes(t))throw new RangeError(`${JSON.stringify(t)} is not one of the choices: ${Id(n)}.`);e?.(t)}:e}var er=class{$;label;min;max;step;choices;unit;scale;defaultValue;display;_stopEffect;_validate;subscribe=(n,e)=>Xc(()=>this.$(),n,e);constructor(n){const e=n.bind?.get?.(),t=n.choices===void 0?void 0:Object.freeze([...n.choices]);if(t){if(t.length===0)throw new RangeError("Param choices must not be empty.");if(!t.includes(n.default))throw new RangeError(`Param default ${JSON.stringify(n.default)} is not one of its choices: ${Id(t)}.`)}Dd(n.scale,n.min);const i=s1(t,n.validate);if(this._validate=i,this.$=Pd(cd(e===void 0?n.default:e),i),this.defaultValue=n.default,this.unit=n.unit,this.scale=n.scale??"linear",this.choices=t,this.label=n.label,this.min=n.min,this.max=n.max,this.step=n.step,this.display=n.display,n.bind?.set){const s=n.bind.set,r=ld();Sn(void 0);try{this._stopEffect=Es(()=>{s(this.value)})}finally{Sn(r)}}}get value(){return this.$()}set value(n){this.$(n)}get kind(){return this.choices?"choice":typeof this.defaultValue=="boolean"?"toggle":typeof this.defaultValue=="number"?"number":"other"}get position(){const n=this.$(),{min:e,max:t}=this;return typeof n!="number"||e===void 0||t===void 0||!tc(e,t)?NaN:e1({min:e,max:t,scale:this.scale},n)}set position(n){const{min:e,max:t}=this;if(typeof this.defaultValue!="number"||e===void 0||t===void 0||!tc(e,t))throw new RangeError(`Param position needs a numeric param with a finite min below max; this one has min ${this.min}, max ${this.max}.`);if(typeof n!="number"||!Number.isFinite(n))throw new RangeError(`Param position must be a finite number between 0 and 1; got ${Vs(n)}.`);this.$(t1({min:e,max:t,scale:this.scale,step:this.step},n))}format(n=this.$()){return this.display?this.display(n):typeof n=="number"?i1(n,this.unit):typeof n=="boolean"?n?"on":"off":String(n)}reset(){this.$(this.defaultValue)}check(n){const e=t=>({ok:!1,message:t});if(this.choices){if(!this.choices.includes(n))return e(`${Vs(n)} is not one of the choices: ${this.choices.map(Vs).join(", ")}.`)}else{const t=Lo(this.$());if(Lo(n)!==t)return e(`expected a ${t}, got ${Lo(n)}.`);if(typeof n=="number"){const{min:i,max:s}=this,r=i!==void 0&&s!==void 0?`${i} to ${s} (inclusive)`:i!==void 0?`at least ${i}`:s!==void 0?`at most ${s}`:"any finite number";if(!Number.isFinite(n))return e(`${Vs(n)} is not a finite number; allowed: ${r}.`);if(i!==void 0&&n<i||s!==void 0&&n>s)return e(`${Vs(n)} is outside ${r}; nothing is clamped.`)}}try{this._validate?.(n)}catch(t){return e(t instanceof Error?t.message:String(t))}return{ok:!0,value:n}}dispose(){this._stopEffect?.(),this._stopEffect=void 0}[Symbol.dispose](){this.dispose()}};const r1=100,Rh=new WeakMap;var Ch=class Ud{_params=new Map;_rafId=null;static for(e){let t=Rh.get(e);return t||(t=new Ud,Rh.set(e,t)),t}constructor(){}register(e,t=r1){this._params.set(e,{intervalMs:t,lastSyncTime:0}),this._params.size===1&&this._start()}unregister(e){this._params.delete(e),this._params.size===0&&this._stop()}get size(){return this._params.size}get running(){return this._rafId!==null}_start(){this._rafId===null&&this._loop()}_stop(){this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null)}_loop=()=>{try{const e=performance.now();for(const[t,i]of this._params)if(e-i.lastSyncTime>=i.intervalMs){i.lastSyncTime=e;try{t.syncFromAudio()}catch(s){queueMicrotask(()=>{throw s})}}}finally{this._rafId=this._params.size>0?requestAnimationFrame(this._loop):null}}};const Ph=.01;var gs=class extends er{_audioParam;_audioContext;_signal;_ready=!1;_settleAt=0;_to;_from;smoothing=0;get audioParam(){return this._audioParam}constructor(n){super(n);const e=n.map?.to??(s=>s);this._to=e,this._from=n.map?.from??(s=>s);const t=this.$;this._signal=t;const i=((...s)=>{if(s.length===0)return t();t(s[0]),this.smoothing>0&&this._ready&&this._audioContext.currentTime>0?(this._audioParam.setTargetAtTime(e(s[0]),this._audioContext.currentTime+Ph,this.smoothing/5),this._settleAt=this._audioContext.currentTime+Ph+this.smoothing):(this._audioParam.value=e(s[0]),this._settleAt=0)});this.$=i,this._audioContext=n.audioContext,this._audioParam=n.audioParam,Ch.for(this._audioContext).register(this,n.syncInterval),this.value=n.default,this.smoothing=n.smoothing??0,this._ready=!0}rebind(n,e){this._audioParam=n,(e?.reassert??!0)&&(this._audioParam.value=this._to(this.value))}read(){return this._from(this._audioParam.value)}syncFromAudio(){if(this._audioContext.currentTime<this._settleAt)return;const n=this._audioParam.value;Math.fround(this._to(this._signal()))!==n&&this._signal(this._from(n))}setValueAtTime(n,e){return this._settleAt=0,this._audioParam.setValueAtTime(this._to(n),e),this}linearRampToValueAtTime(n,e){return this._settleAt=0,this._audioParam.linearRampToValueAtTime(this._to(n),e),this}exponentialRampToValueAtTime(n,e){return this._settleAt=0,this._audioParam.exponentialRampToValueAtTime(this._to(n),e),this}setTargetAtTime(n,e,t){return this._settleAt=0,this._audioParam.setTargetAtTime(this._to(n),e,t),this}cancelScheduledValues(n){return this._settleAt=0,this._audioParam.cancelScheduledValues(n),this}cancelAndHoldAtTime(n){return this._settleAt=0,this._audioParam.cancelAndHoldAtTime(n),this}dispose(){super.dispose(),Ch.for(this._audioContext).unregister(this)}};const Do={audioIn:(n={})=>({...n,direction:"in",signal:"audio"}),audioOut:(n={})=>({...n,direction:"out",signal:"audio"}),controlIn:(n={})=>({...n,direction:"in",signal:"control"}),controlOut:(n={})=>({...n,direction:"out",signal:"control"})};var bn=class{name;label;description;direction;signal;moves;depth;port;voices;copy;kind;spread;node;owner;connected;constructor(n){this.name=n.name,this.label=n.label,this.description=n.description,this.direction=n.direction,this.signal=n.signal,this.moves=n.moves,this.depth=n.depth,this.port=n.port,this.voices=n.voices===!0,this.copy=n.copy!==!1,this.kind=n.kind,this.spread=n.spread,this.node=n.node,this.owner=n.owner;const e={links:0,cell:hn(!1),onLink:n.onLink};this.connected=On(e.cell),Fd.set(this,e),Od.set(this.node,this)}};const Fd=new WeakMap;function Lh(n,e){const t=Fd.get(n);t.links=Math.max(0,t.links+e);const i=t.links>0;i!==Ft(()=>t.cell.value)&&(t.cell.value=i,t.onLink?.(i))}const Od=new WeakMap;function Dh(n){return n instanceof AudioParam?void 0:Od.get(n)}const kd=Symbol.for("audiorective.module");var $c=class extends Error{constructor(){super("defineGraph: node not present in the last solve"),this.name="NodeNotInSolveError"}};const tr=new WeakMap,_s=new WeakMap,Yc=(n,e)=>e??n.constructor.name;function zd(n,e){if(typeof AudioWorkletNode<"u"&&n instanceof AudioWorkletNode)throw new Error(`defineGraph: ${Yc(n,e)} is a bare AudioWorkletNode — it has unknowable latency; wrap it in an AudioProcessor that declares latency`)}const Rs=n=>n instanceof zn&&n[kd]===!0,Nh=n=>typeof DelayNode<"u"&&n instanceof DelayNode,nc=n=>n.id??n.title;function Cs(n){return n instanceof bn?`${nc(n.owner)}.${n.name}`:Rs(n)?nc(n):n.constructor.name}const za=(n,e,t)=>t||`${Cs(n)} -> ${Cs(e)}`,a1=(n,e)=>{if(n instanceof bn)return{node:n.node,owner:n.owner};if(n instanceof zn){const t=n.output;if(!t)throw new Error(`defineGraph: ${Yc(n,e)} used as source has no output`);return{node:t,owner:n}}return zd(n,e),{node:n}},o1=(n,e)=>{if(n instanceof bn)return{node:n.node,owner:n.owner};if(n instanceof zn){const t=n.input;if(!t)throw new Error(`defineGraph: ${Yc(n,e)} used as sink has no input`);return{node:t,owner:n}}return n instanceof gs?{node:n.audioParam}:n instanceof AudioParam?{node:n}:(zd(n,e),{node:n})};function No(n,e,t){const i=za(n,e,t);if(n instanceof bn&&n.direction!=="out")return`defineGraph: ${i}: ${Cs(n)} is an input jack, and an edge starts at an output jack`;if(e instanceof bn&&e.direction!=="in")return`defineGraph: ${i}: ${Cs(e)} is an output jack, and an edge ends at an input jack`}function Ba(n,e){return n instanceof bn?n:Rs(n)?Object.values(n.jacks).find(t=>t.direction===e):void 0}function Io(n,e,t){const i=Ba(n,"out");if(!i||i.direction!=="out"||!i.voices)return;const s=Ba(e,"in");if(!s?.voices)return`defineGraph: ${za(n,e,t)}: ${Cs(i)} carries one signal per voice and ${Cs(s??e)} takes a single signal; fold the voices down first (a VoiceMix module sums them), or give the receiving jack voices: true`}function l1(n,e){const t=Ba(e,"in");if(!t?.spread)return;const i=Ba(n,"out");return i?.voices&&i.owner.voices>1?void 0:t.spread}function c1(n){return Rs(n)?Object.values(n.jacks).filter(e=>e.direction==="in").map(e=>e.node):n.input?[n.input]:[]}function Uo(n){const e=[];for(const t of n){if(Rs(t)){for(const r of t.paths){const a=t.jack(r.from),o=t.jack(r.to);a&&o&&e.push({fromNode:a.node,to:o.node,output:0,input:0,virtual:!0,delays:r.delays})}continue}const i=t.input,s=t.output;i&&s&&i!==s&&e.push({fromNode:i,to:s,output:0,input:0,virtual:!0,delays:!0})}return e}function Ws(n,e){return`${e(n.fromNode)}>${e(n.to)}@${n.output},${n.input}`}function u1(n,e,t){const i=new Map([[e,null]]),s=[e];for(;s.length>0;){const r=s.pop();if(r===t){const a=[];for(let o=r;o;o=i.get(o))a.unshift(o);return a}for(const a of n.get(r)??[])i.has(a)||(i.set(a,r),s.push(a))}}function Fo(n,e,t){const i=n.get(e);i?i.push(t):n.set(e,[t])}const Oo=n=>!(n.to instanceof AudioParam)&&!n.breaks;function h1(n){n.to instanceof AudioParam?n.fromNode.connect(n.to,n.output):n.fromNode.connect(n.via??n.to,n.output,n.via?0:n.input)}function f1(n){try{n.to instanceof AudioParam?n.fromNode.disconnect(n.to,n.output):n.fromNode.disconnect(n.via??n.to,n.output,n.via?0:n.input)}catch{}}function qs(n,e,t){const i=n.get(e);i?i.push(t):n.set(e,[t])}const ko=.003,d1=8;function p1(n,e,t,i){const s=new Set;for(const p of n)p.to instanceof AudioParam||(s.add(p.fromNode),s.add(p.to));for(const p of e)s.add(p.fromNode),s.add(p.to);const r=new Map,a=p=>{let x=r.get(p)??p;for(;r.get(x)&&r.get(x)!==x;)x=r.get(x);return r.set(p,x),x},o=(p,x)=>{const T=a(p),E=a(x);T!==E&&r.set(T,E)};for(const p of e)o(p.fromNode,p.to);const c=new Map,l=new Set;for(const p of n){if(p.to instanceof AudioParam)continue;const x=a(p.fromNode);l.add(x),l.add(a(p.to)),qs(c,x,p)}const h=0,u=1,d=2,f=new Map,m=new Set;for(const p of l){if(f.has(p))continue;const x=[{node:p,edges:c.get(p)??[],idx:0}];for(f.set(p,u);x.length>0;){const T=x[x.length-1];if(T.idx<T.edges.length){const E=T.edges[T.idx++],C=a(E.to),P=f.get(C)??h;P===h?(f.set(C,u),x.push({node:C,edges:c.get(C)??[],idx:0})):P===u&&m.add(E)}else f.set(T.node,d),x.pop()}}const _=new Map,v=new Map;for(const p of n)p.to instanceof AudioParam||m.has(p)||(qs(_,p.fromNode,p),qs(v,p.to,p));for(const p of e)qs(_,p.fromNode,p),qs(v,p.to,p);const g=new Map;for(const p of s)g.set(p,(v.get(p)??[]).length);const y=[];for(const p of s)g.get(p)===0&&y.push(p);const M=[];for(;y.length>0;){const p=y.shift();M.push(p);for(const x of _.get(p)??[]){const T=x.to,E=(g.get(T)??0)-1;g.set(T,E),E===0&&y.push(T)}}const w=new Map;for(const p of M){if(p===i){w.set(p,0);continue}const x=v.get(p)??[];let T=0;for(const E of x){if(E.noComp)continue;const C=(w.get(E.fromNode)??0)+t(E.fromNode);C>T&&(T=C)}w.set(p,T)}const A=new Map;for(const p of M){const x=v.get(p)??[];if(x.length===0)continue;const T=w.get(p)??0;for(const E of x){if(E.noComp)continue;const C=(w.get(E.fromNode)??0)+t(E.fromNode);A.set(E,T-C)}}const S=new Map;for(const[p,x]of _)S.set(p,x.map(T=>T.to));return{arrival:w,diffs:A,backEdges:m,forwardAdj:S}}function zo(n){return n instanceof bn?n.node:n instanceof zn?n.output:n}function Kc(n,e){const t=e.context,i=e.fade??0;if(!Number.isFinite(i)||i<0)throw new Error(`defineGraph: fade must be a finite number of seconds, 0 or more; got ${i}`);let s=new Map;const r=new WeakMap;let a=1;const o=F=>r.get(F)??(r.set(F,a),a++),c=128/t.sampleRate,l=new Map,h=new Set,u=new Set;let d=!1,f=new Map,m=new Map,_=new Map,v=[],g=new Set,y=new Map,M=new Map,w=new Set,A=0;const S=hn([]);let p=[],x=new Set,T=new Set;function E(F){F.retire!==void 0&&(clearTimeout(F.retire),u.delete(F.retire),F.retire=void 0)}function C(F,V){E(V);try{F.wire.fromNode.disconnect(V.delay??V.gate,F.wire.output)}catch{}V.delay?.disconnect(),V.gate.disconnect(),F.branches.delete(V),F.branches.size===0&&h.delete(F)}function P(F,V,re){const Q=new GainNode(t,{gain:re});Q.gain.setValueAtTime(re,t.currentTime);const j=V>0?new DelayNode(t,{delayTime:V,maxDelayTime:V}):void 0,me={gate:Q,delay:j,seconds:V};return F.wire.fromNode.connect(j??Q,F.wire.output),j&&j.connect(Q),F.wire.to instanceof AudioParam?Q.connect(F.wire.to):Q.connect(F.wire.via??F.wire.to,0,F.wire.via?0:F.wire.input),F.branches.add(me),me}function L(F,V){const re=t.currentTime;F.gate.gain.setValueAtTime(0,re),F.gate.gain.linearRampToValueAtTime(1,re+V)}function N(F,V,re,Q=!1){E(V);const j=()=>{V.retire!==void 0&&u.delete(V.retire),V.retire=void 0,!(d||!F.branches.has(V))&&(t.state!=="closed"&&t.currentTime<re?me():(Q||F.target!==V)&&C(F,V))},me=()=>{V.retire=setTimeout(j,Math.min(50,Math.max(1,(re-t.currentTime)*1e3+5))),u.add(V.retire)};me()}function U(F,V){const re=Dh(F.fromNode);re&&Lh(re,V);const Q=Dh(F.to);Q&&Lh(Q,V)}function B(F,V){U(V,1);const re=V.fade??0;if(re<=0&&(V.to instanceof AudioParam||V.noComp))return h1(V);const Q={wire:V,branches:new Set,target:void 0,fresh:!0,fade:re};Q.target=P(Q,0,re>0?0:1),re>0&&L(Q.target,re),l.set(F,Q)}function I(F,V){U(V,-1);const re=l.get(F);if(!re)return f1(V);if(l.delete(F),re.fade>0&&!d&&t.state!=="closed"){const Q=t.currentTime,j=Q+re.fade;re.until=j+2*c,h.add(re);for(const me of re.branches)me.gate.gain.cancelAndHoldAtTime(Q),me.gate.gain.setTargetAtTime(0,Q,re.fade/d1),me.gate.gain.setValueAtTime(0,j),N(re,me,re.until,!0);return}for(const Q of[...re.branches])C(re,Q)}function W(F,V){for(const[re,Q]of F){const j=l.get(re);if(!j)continue;const me=Math.max(0,V.get(Q)??0)/t.sampleRate;if(j.target.seconds!==me)if(j.fresh||t.currentTime===0){for(const de of[...j.branches])C(j,de);j.target=P(j,me,j.fade>0?0:1),j.fade>0&&L(j.target,j.fade)}else{const de=t.currentTime+me+256/t.sampleRate,Pe=de+10*ko,be=P(j,me,0);j.target=be;for(const Xe of j.branches)Xe!==be&&(Xe.gate.gain.cancelAndHoldAtTime(de),Xe.gate.gain.setTargetAtTime(0,de,ko),Xe.gate.gain.setValueAtTime(0,Pe),N(j,Xe,Pe));be.gate.gain.setValueAtTime(0,de),be.gate.gain.setTargetAtTime(1,de,ko),be.gate.gain.setValueAtTime(1,Pe)}j.fresh=!1}}const q=F=>{const[V,re,Q]=F,j=a1(V,Q?.label),me=o1(re,Q?.label),de=Q?.fade??i;if(!Number.isFinite(de)||de<0)throw new Error(`defineGraph: fade must be a finite number of seconds, 0 or more; got ${de}`);const Pe=be=>be!==void 0&&!Rs(be);return{fromNode:j.node,to:me.node,output:Q?.output??0,input:Q?.input??0,label:Q?.label,fromOwner:j.owner,toOwner:me.owner,via:l1(V,re),fade:de,noComp:e.compensate===!1||Q?.compensate===!1,breaks:Nh(j.node)||!(me.node instanceof AudioParam)&&Nh(me.node)||Pe(j.owner)||Pe(me.owner)}},X=(F,V)=>Oo(F)?u1(V,F.to,F.fromNode):void 0,se=(F,V,re)=>{const Q=[],j=[];for(const me of V){const de=re.get(me),Pe=de?nc(de.owner):me.constructor.name;de&&Q[Q.length-1]!==de.owner&&Q.push(de.owner),j[j.length-1]!==Pe&&j.push(Pe)}return{ok:!1,reason:"delay-free-loop",message:`defineGraph: ${za(F[0],F[1],F[2]?.label)} would close a delay-free loop (${j.join(" -> ")} -> ${j[0]}). A feedback loop needs a DelayNode, a module path declared with delays: true, or an AudioProcessor in it.`,loop:Q}},he=F=>{const V=new Map;for(const re of F)if(Rs(re))for(const Q of Object.values(re.jacks))V.set(Q.node,Q);return V},Le=(F,V)=>{const re=new Map;for(const Q of V)Q.delays||Fo(re,Q.fromNode,Q.to);for(const Q of F)Oo(Q)&&Fo(re,Q.fromNode,Q.to);return re},$={dispose(){if(!d){d=!0,we();for(const[F,V]of s)I(F,V);for(const F of[...h])for(const V of[...F.branches])C(F,V);h.clear();for(const F of u)clearTimeout(F);u.clear(),s=new Map,f=new Map,m=new Map,_=new Map,v=[],g=new Set,y=new Map,M=new Map,w=new Set;for(const F of T)tr.get(F)?.delete($);T=new Set}},refused:On(S),check(F,V){const re=No(F[0],F[1],F[2]?.label);if(re)return{ok:!1,reason:"direction",message:re};const Q=Io(F[0],F[1],F[2]?.label);if(Q)return{ok:!1,reason:"voices",message:Q};const j=q(F),me=new Set((V?.without??[]).filter(be=>!No(be[0],be[1],be[2]?.label)&&!Io(be[0],be[1],be[2]?.label)).map(be=>Ws(q(be),o)));if(s.has(Ws(j,o))&&!me.has(Ws(j,o)))return{ok:!1,reason:"duplicate",message:`defineGraph: ${za(F[0],F[1],F[2]?.label)} is already in the graph`};const de=new Set(w);j.fromOwner&&de.add(j.fromOwner),j.toOwner&&de.add(j.toOwner);const Pe=X(j,Le([...s].filter(([be])=>!me.has(be)).map(([,be])=>be),Uo(de)));return Pe?se(F,Pe,he(de)):{ok:!0}},arrivalOf(F){const V=zo(F);if(!V||!f.has(V))throw new $c;return(f.get(V)??0)+(m.get(V)?.latency.value??0)},snapshot(){const F=new Map,V=[],re=j=>m.get(j)?.latency.value??0,Q=j=>{const me=o(j);if(F.has(me))return me;const de=m.get(j)??_.get(j);return F.set(me,{id:me,kind:de?"processor":"native",label:(de??j).constructor.name,latency:re(j),arrival:f.get(j)??0}),me};for(const j of s.values()){const me=Q(j.fromNode);if(j.to instanceof AudioParam){const Xe=o(j.to);F.has(Xe)||F.set(Xe,{id:Xe,kind:"native",label:"AudioParam",latency:0,arrival:0}),V.push({from:me,to:Xe,label:j.label,kind:"param",compensationSamples:0});continue}const de=Q(j.to),Pe=g.has(j)?"back":"audio",be=Pe==="audio"&&e.compensate!==!1&&!j.noComp?y.get(j)??0:0;V.push({from:me,to:de,label:j.label,kind:Pe,compensationSamples:be})}for(const j of v){const me=Q(j.fromNode),de=Q(j.to);V.push({from:me,to:de,kind:"virtual",compensationSamples:0})}return{solveId:A,nodes:[...F.values()],edges:V}},idOf(F){if(F instanceof bn)return o(F.node);if(F instanceof zn){const V=F.output;if(!V)throw new Error(`defineGraph: ${F.constructor.name} has no output`);return o(V)}return o(F)},reaches(F,V){const re=zo(F),Q=zo(V);if(!re||!Q)return!1;if(re===Q)return!0;const j=new Set([re]),me=[re];for(;me.length>0;){const de=me.pop();for(const Pe of M.get(de)??[]){if(Pe===Q)return!0;j.has(Pe)||(j.add(Pe),me.push(Pe))}}return!1}};_s.set($,{wireCount:()=>s.size,busyUntil:F=>{let V=0;const re=t.currentTime;for(const Q of s.values())(Q.fromOwner===F||Q.toOwner===F)&&(Q.fade??0)>0&&(V=Math.max(V,re+Q.fade+2*c));for(const Q of h)(Q.wire.fromOwner===F||Q.wire.toOwner===F)&&Q.until!==void 0&&(V=Math.max(V,Q.until));return V}});const ce=F=>{const V=new Set;for(const{edge:re,message:Q}of F){const j=`${o(re[0])}>${o(re[1])}@${re[2]?.output??0},${re[2]?.input??0}`;if(!x.has(j)&&!V.has(j))try{Ft(()=>console.warn(`${Q.replace(/\.$/,"")}. The edge is left out of the graph, and listed in \`refused\` on the graph's handle.`))}catch{}V.add(j)}x=V},fe=F=>{const V=[],re=[],Q=new Set,j=new Set;for(const _e of F){if(!_e)continue;const Oe=No(_e[0],_e[1],_e[2]?.label);if(Oe){V.push({edge:_e,reason:"direction",message:Oe});continue}const nt=Io(_e[0],_e[1],_e[2]?.label);if(nt){V.push({edge:_e,reason:"voices",message:nt});continue}const ue=q(_e),yt=Ws(ue,o);Q.has(yt)||(Q.add(yt),re.push({edge:_e,wire:ue}),ue.fromOwner&&j.add(ue.fromOwner),ue.toOwner&&j.add(ue.toOwner))}const me=Le([],Uo(j)),de=he(j),Pe=[];for(const _e of re){const Oe=X(_e.wire,me);if(Oe){const{reason:nt,message:ue,loop:yt}=se(_e.edge,Oe,de);V.push({edge:_e.edge,reason:nt,message:ue,loop:yt});continue}Oo(_e.wire)&&Fo(me,_e.wire.fromNode,_e.wire.to),Pe.push(_e)}const be=new Map,Xe=new Map,Ze=new Set,rt=new Set,tt=e.owner??e.context.destination;for(const{wire:_e}of Pe){const Oe=_e.to instanceof AudioParam;_e.fromOwner&&(Xe.set(_e.fromNode,_e.fromOwner),Ze.add(_e.fromOwner),Oe||rt.add(_e.fromOwner)),_e.toOwner&&(Ze.add(_e.toOwner),rt.add(_e.toOwner)),be.set(Ws(_e,o),_e)}for(const _e of rt){let Oe=tr.get(_e);Oe||(Oe=new Map,tr.set(_e,Oe)),Oe.set($,{owner:e.owner,sink:tt})}for(const _e of T)rt.has(_e)||tr.get(_e)?.delete($);T=rt;for(const[_e,Oe]of s)be.has(_e)||I(_e,Oe);for(const[_e,Oe]of be)s.has(_e)||B(_e,Oe);s=be,m=Xe,w=Ze;const pt=Uo(Ze),ut=new Map;for(const _e of Ze)for(const Oe of c1(_e))ut.set(Oe,_e);const Et=_e=>Xe.get(_e)?.latency.value??0,G=p1([...s.values()],pt,Et,e.owner?.input);if(f=G.arrival,_=ut,v=pt,g=G.backEdges,y=G.diffs,M=G.forwardAdj,A++,e.compensate!==!1&&W(s,G.diffs),e.owner&&!e.owner.declaredLatency){const _e=e.owner.output;if(_e){const Oe=(f.get(_e)??0)+Et(_e);e.owner.latency.value!==Oe&&(e.owner.latency.value=Oe)}}ce(V),V.length===p.length&&V.every((_e,Oe)=>_e.edge===p[Oe].edge&&_e.reason===p[Oe].reason)||(p=V,S.value=V),e.onSolve?.($)},we=Ft(()=>Es(()=>fe(n())));return $}const Ga=new WeakMap;function Bd(n){let e=Ga.get(n);if(e)return e;const t=hn([]),i=new Set;return e={edges:t,handle:Ft(()=>Kc(()=>t.value,{context:n,onSolve:s=>{for(const r of[...i])r(s)}})),listeners:i},Ga.set(n,e),e}function m1(n,e,t,i,s){const r=Bd(n),a=Ft(()=>r.edges.value);for(const o of a)if(o[0]===e&&o[1]===t&&(o[2]?.output??0)===i&&(o[2]?.input??0)===s)return;r.edges.value=[...a,[e,t,{output:i,input:s}]]}function ic(n,e){const t=Ga.get(n);if(!t)return;const i=Ft(()=>t.edges.value),s=i.filter(r=>!e(r[0],r[1],{output:r[2]?.output??0,input:r[2]?.input??0}));s.length!==i.length&&(t.edges.value=s)}function g1(n,e){const t=Bd(n);return t.listeners.add(e),e(t.handle),()=>{t.listeners.delete(e)}}function v1(n){const e=Ga.get(n);return e?_s.get(e.handle)?.wireCount()??0:0}const cs=new WeakMap,sc={add(n,e){let t=cs.get(n);t||cs.set(n,t=new Set),t.add(e)},remove(n,e){const t=cs.get(n);t&&(t.delete(e),t.size===0&&cs.delete(n))},releaseAll(n){const e=cs.get(n);if(e){cs.delete(n);for(const t of[...e])t.unregister(n)}}},Bo=new WeakMap;var zn=class rc{context;params;cells;latency;declaredLatency;_silencer;_ownsLatency;_constantSources=new Set;_effects=[];_graphs=[];_worklets=new Set;_watched=new Map;_settleSeq=0;_settleWaiters=new Map;_workletError=new jl(null);workletError=On(this._workletError);_nativeWires=[];_disposed=!1;constructor(e,t){this.context=e,this._silencer=new GainNode(e),this._silencer.gain.value=0,this._silencer.connect(e.destination);const i=t({param:(r=>{const{bind:a}=r;if(a&&"param"in a&&a.param instanceof AudioParam){const{bind:o,...c}=r;return new gs({...c,audioContext:e,audioParam:a.param,map:{to:a.map,from:a.unmap}})}if(a instanceof AudioParam){const{bind:o,...c}=r;return new gs({...c,audioContext:e,audioParam:a})}return new er(r)}),schedulableParam:r=>{const{bind:a,...o}=r;if(a)return new gs({...o,audioContext:e,audioParam:a});const c=e.createConstantSource();return c.connect(this._silencer),c.start(),this._constantSources.add(c),new gs({...o,audioContext:e,audioParam:c.offset})},cell:(r,a)=>new jl(r,a),worklet:(r,a,o)=>{const c=new AudioWorkletNode(e,r,a);return this._worklets.add(c),this.watchWorklet(c,{label:r,...o}),c}});this.params=Object.freeze(i.params??{}),this.cells=Object.freeze(i.cells??{});const s="latency"in i?i.latency:void 0;this.declaredLatency=s!==void 0,this._ownsLatency=!(s instanceof er),this.latency=s instanceof er?s:new er({default:s??0})}get input(){}computed(e){return ud(e)}effect(e){const t=Ft(()=>Es(e));return this._effects.push(t),t}watchWorklet(e,t={}){this.unwatch(e);const i=t.label??"worklet",s=c=>{const l=c.message?`: ${c.message}`:"",h=new Error(`${this.constructor.name}: AudioWorkletNode "${i}" threw in process() and is silent from now on${l}`);this._workletError.value=h,console.error(h)},r=e.onprocessorerror,a=function(c){s(c),r?.call(this,c)};e.onprocessorerror=a;const o={label:i,settles:t.settles===!0,handler:a,previous:r};if(o.settles){o.onMessage=l=>{const h=l.data?.settled;typeof h=="number"&&this._settleWaiters.get(h)?.()},e.port.addEventListener("message",o.onMessage),e.port.start();let c=Bo.get(this.context);c||Bo.set(this.context,c=new Set),c.add(this)}return this._watched.set(e,o),e}unwatch(e){const t=this._watched.get(e);t&&(e.onprocessorerror===t.handler&&(e.onprocessorerror=t.previous),t.onMessage&&e.port.removeEventListener("message",t.onMessage),this._watched.delete(e),[...this._watched.values()].some(i=>i.settles)||Bo.get(this.context)?.delete(this))}async settled(e=2e3){const t=[...this._watched].filter(([,i])=>i.settles);await Promise.all(t.map(([i,s])=>new Promise((r,a)=>{const o=++this._settleSeq,c=()=>{clearTimeout(l),this._settleWaiters.delete(o),r()},l=setTimeout(()=>{this._settleWaiters.delete(o),a(new Error(`${this.constructor.name}.settled: worklet "${s.label}" did not answer { settle: ${o} } with { settled: ${o} } within ${e} ms`))},e);this._settleWaiters.set(o,c),i.port.postMessage({settle:o})})))}defineGraph(e,t){const i=Kc(e,{context:this.context,compensate:t?.compensate,owner:this});return this._graphs.push(i),i}connect(e,t=0,i=0){const s=this.constructor.name;if(this._disposed)throw new Error(`${s} is disposed.`);const r=this.output;if(!r)throw new Error(`AudioProcessor.connect: ${s} has no output`);if(e instanceof rc&&!e.input)throw new Error(`AudioProcessor.connect: ${e.constructor.name} has no input`);return typeof AudioWorkletNode<"u"&&e instanceof AudioWorkletNode?(this._nativeWires.some(a=>a.to===e&&a.output===t&&a.input===i)||(r.connect(e,t,i),this._nativeWires.push({to:e,output:t,input:i})),e):(m1(this.context,this,e,t,i),e)}disconnect(e,t,i){const s=l=>l instanceof bn?l.node:l instanceof rc?l.input:l instanceof gs?l.audioParam:l,r=e===void 0?void 0:s(e),a=(l,h)=>t!==void 0&&h.output!==t||i!==void 0&&h.input!==i?!1:e===void 0||l===e?!0:r!==void 0&&s(l)===r;ic(this.context,(l,h,u)=>l===this&&a(h,u));const o=this.output,c=[];for(const l of this._nativeWires)if(a(l.to,l))try{o?.disconnect(l.to,l.output,l.input)}catch{}else c.push(l);this._nativeWires=c}dispose(){if(!this._disposed){this._disposed=!0,sc.releaseAll(this),this.disconnect(),ic(this.context,(e,t)=>t===this);for(const e of this._graphs)e.dispose();this._graphs=[];for(const e of this._effects)e();this._effects=[];for(const e of Object.values(this.params))e.dispose();this._ownsLatency&&this.latency.dispose();for(const e of this._constantSources){try{e.stop()}catch{}e.disconnect()}this._constantSources=new Set;for(const e of[...this._watched.keys()])this.unwatch(e);for(const e of[...this._settleWaiters.values()])e();for(const e of this._worklets)e.port.onmessage=null,e.port.postMessage({dispose:!0}),e.port.close(),e.disconnect();this._worklets=new Set,this._silencer.disconnect()}}[Symbol.dispose](){this.dispose()}},_1=class extends Error{constructor(n){super(`registerWorklet: this AudioContext has no audioWorklet, so "${n}" cannot be loaded. Run in a browser with AudioWorklet support.`),this.name="WorkletUnavailableError"}};const Ih=new WeakMap;function ac(n,e,t){if(!n.audioWorklet)return Promise.reject(new _1(e));let i=Ih.get(n);i||(i=new Map,Ih.set(n,i));let s=i.get(e);if(!s){const r=URL.createObjectURL(new Blob([t],{type:"application/javascript"}));s=n.audioWorklet.addModule(r).finally(()=>URL.revokeObjectURL(r)).catch(a=>{throw i.delete(e),a}),i.set(e,s)}return s}const Zc="ar-meter-bank",nr=32,x1=30,y1=.3,M1=`class ArMeterBank extends AudioWorkletProcessor {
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
registerProcessor(${JSON.stringify(Zc)}, ArMeterBank);
`,S1=Object.freeze({peak:0,rms:0,hold:0}),oc=new WeakSet,lc=new WeakMap;async function w1(n){oc.has(n)||(await ac(n,Zc,M1),oc.add(n))}function b1(n,e){let t=lc.get(n);t||lc.set(n,t=new Map);let i=t.get(e);i||t.set(e,i=[]);let s=i.find(r=>r.free.length>0);if(!s){const r=new AudioWorkletNode(n,Zc,{numberOfInputs:nr,numberOfOutputs:0,...e===0?{channelCountMode:"max"}:{channelCount:e,channelCountMode:"explicit"},channelInterpretation:"discrete",processorOptions:{slots:nr}});s={width:e,node:r,free:Array.from({length:nr},(o,c)=>nr-1-c),taps:new Map};const a=s;r.port.onmessage=o=>{ec(()=>{for(const c of o.data){const l=a.taps.get(c[0]);if(!l)continue;const h=c[1],u=[];for(let d=0;d<h;d++)u.push({peak:c[2+d*3],rms:c[3+d*3],hold:c[4+d*3]});l(u)}})},i.push(s)}return{bank:s,slot:s.free.pop()}}function E1(n,e,t){if(e.taps.delete(t),e.node.port.postMessage({remove:t}),e.free.push(t),e.free.length===nr){e.node.port.postMessage({dispose:!0}),e.node.port.onmessage=null,e.node.port.close(),e.node.disconnect();const i=lc.get(n).get(e.width);i.splice(i.indexOf(e),1)}}var T1=class extends Ld{_ready;_tap;_stop;constructor(n,e,t){super(n),this._tap=e,this._stop=t;const i=this.subscribe,s=this.$;Object.defineProperty(this,"subscribe",{value:(...r)=>(this.ready,i(...r))}),Object.defineProperty(this,"$",{value:()=>(this.ready,s())})}get ready(){return this._ready??=this._tap()}get value(){return this.ready,super.value}get peak(){let n=0;for(const e of this.value)e.hold>n&&(n=e.hold);return n}get rms(){let n=0;for(const e of this.value)e.rms>n&&(n=e.rms);return n}dispose(){this._stop()}[Symbol.dispose](){this.dispose()}};function A1(n,e,t={}){const i=t.rate??x1,s=t.decay??y1;if(!Number.isFinite(i)||i<1||i>120)throw new RangeError(`meter: rate must be from 1 to 120 per second; got ${i}`);if(!Number.isFinite(s)||s<=0)throw new RangeError(`meter: decay must be a positive number of seconds; got ${s}`);if(t.voices!==void 0&&(!Number.isInteger(t.voices)||t.voices<1||t.voices>16))throw new RangeError(`meter: voices must be a whole number from 1 to 16; got ${t.voices}`);let r,a=1,o;if(e instanceof bn)r=e.node,e.voices&&(a=e.owner.voices,t.voices===void 0&&(o=e.owner));else if(e instanceof zn){const y=e.output;if(!y)throw new Error(`meter: ${e.constructor.name} has no output to listen to`);r=y}else r=e;let c=t.voices??(o?o.activeVoices:16);a=Math.min(a,c);const l=hn(Array.from({length:a},()=>S1)),h=y=>typeof e=="object"&&e instanceof bn?e.voices?Math.min(16,2**Math.ceil(Math.log2(y))):1:0;let u=!1,d,f;const m=()=>{d=b1(n,h(c));const{bank:y,slot:M}=d;y.taps.set(M,w=>{l.value=w.length>c?w.slice(0,c):w}),y.node.port.postMessage({add:M,rate:i,decay:s,limit0:c}),r.connect(y.node,0,M)},_=()=>{if(d){try{r.disconnect(d.bank.node,0,d.slot)}catch{}E1(n,d.bank,d.slot),d=void 0}},v=()=>{u||(m(),o&&(f=o.onActiveVoices(y=>{c=y,l.value.length>y&&(l.value=l.value.slice(0,y)),d&&d.bank.width!==h(y)?(_(),m()):d&&d.bank.node.port.postMessage({limit:d.slot,n:y})})))},g=()=>{if(u)return Promise.resolve();if(oc.has(n))return v(),Promise.resolve();const y=w1(n).then(v);return y.catch(()=>{}),y};return new T1(l,g,()=>{u||(u=!0,f?.(),_())})}const Ha="__voices",Uh=["window","document","navigator","localStorage","sessionStorage","location","performance","requestAnimationFrame"];function Go(n,e,t){if(typeof n!="function")throw new Error(`defineModule "${t}": dsp ${e} must be a function; got ${typeof n}`);const i=Function.prototype.toString.call(n).trim();if(/\{\s*\[native code\]\s*\}$/.test(i))throw new Error(`defineModule "${t}": dsp ${e} is a native or bound function and cannot be copied into the worklet; write it as a plain function`);return/^(async\s+)?function\b/.test(i)||i.startsWith("(")||/^(async\s+)?[A-Za-z_$][\w$]*\s*=>/.test(i)||i.startsWith("class")?`(${i})`:`(function ${i})`}const ra=n=>JSON.stringify(n),Fh=1048576,R1=.005,C1=`let __fi = 0;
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
}`;function cc(n,e){const{type:t,kernel:i}=e,s=JSON.stringify,r=[...e.params.map(d=>({name:d.key,defaultValue:d.default,minValue:d.min,maxValue:d.max,automationRate:"k-rate"})),{name:Ha,defaultValue:16,minValue:1,maxValue:16,automationRate:"k-rate"}],a=d=>e.mods.filter(f=>f.param===d),o=i.reportRate??30,c=[],l=Object.entries(i.tables??{}),h=l.length>0;c.push(i.prelude??""),h&&c.push(C1),c.push(`const __sample = ${Go(i.sample,"sample",t)};`),c.push(`const __state = ${i.state?Go(i.state,"state",t):"null"};`),c.push(`class __Dsp extends AudioWorkletProcessor {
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
    this.repEvery = Math.max(1, Math.round(sampleRate / ${ra(o)}));
    const self = this;
    this.io = { inputs: {}, outputs: {}, params: {}, state: undefined, sampleRate: sampleRate, connected: this.conn, voice: 0,
      report: function (o) { const r = self.rep; for (const k in o) if (r[k] !== o[k]) { r[k] = o[k]; self.repDirty = true; } } };
    this.alive = true;
${h?`    this.tabs = {};
    this.io.tables = {};
${l.map(([d,f])=>`    { const T = __tableMake(${ra(f.length)}, ${f.init?Go(f.init,`table "${d}" init`,t):"null"}); this.tabs[${s(d)}] = T; this.io.tables[${s(d)}] = T.api; }`).join(`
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
    let act = parameters[${s(Ha)}][0] | 0;
    act = act < 1 ? 1 : act > this.nv ? this.nv : act;
    // a voice that is no longer computed lets go of its state, so it starts clean when it is switched on again
    for (let v = act; v < this.nv; v++) if (this.live[v]) { this.states[v] = __state ? __state() : undefined; this.live[v] = false; }`);for(const d of e.params)d.kind==="number"&&a(d.key).length>0?c.push(`    const b_${e.params.indexOf(d)} = parameters[${s(d.key)}][0];`):c.push(`    par[${s(d.key)}] = parameters[${s(d.key)}][0];`);h&&c.push(`    let __s = 0;
    while (__s < n) {
    let __e = n;
    for (const k in this.tabs) { const e = __tableStep(this.tabs[k], currentFrame + __s, currentFrame, __s, n); if (e < __e) __e = e; }`),c.push(`    for (let v = 0; v < act; v++) {
      this.live[v] = true;
      io.state = this.states[v];
      io.voice = v;`),e.inputs.forEach((d,f)=>c.push(`      const i${f} = inputs[${f}] ? inputs[${f}][${d.voices?"v":"0"}] : undefined;`)),e.outputs.forEach((d,f)=>c.push(`      const o${f} = outputs[${f}] ? ${d.voices?`outputs[${f}][v]`:`(v === 0 ? outputs[${f}][0] : undefined)`} : undefined;`)),c.push(h?`      for (let i = __s; i < __e; i++) {
        __fi = i;`:"      for (let i = 0; i < n; i++) {");const u=new Set(e.mods.map(d=>d.port));e.inputs.forEach((d,f)=>{u.has(f)||c.push(`        ins[${s(d.key)}] = i${f} ? i${f}[i] : 0;`)});for(const d of e.params){const f=a(d.key);if(d.kind!=="number"||f.length===0)continue;const m=f.filter(M=>typeof M.depth=="number"),_=f.filter(M=>typeof M.depth!="number"),v=M=>`(i${M.port} ? i${M.port}[i] : 0)`;let g=`b_${e.params.indexOf(d)}`;for(const M of m)g+=` + ${ra(M.depth)} * ${v(M)}`;const y=_.map(M=>`${ra(M.depth.octaves)} * ${v(M)}`).join(" + ");c.push(`        par[${s(d.key)}] = ${_.length?`(${g}) * Math.pow(2, ${y})`:g};`)}for(const d of e.outputs)c.push(`        outs[${s(d.key)}] = 0;`);return c.push("        __sample(io);"),e.outputs.forEach((d,f)=>c.push(`        if (o${f}) o${f}[i] = outs[${s(d.key)}];`)),c.push(`      }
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
registerProcessor(${s(n)}, __Dsp);`),c.join(`
`)}function P1(n,e){const t=cc(n,e),i=c=>new Proxy({},{get(){throw new ReferenceError(`${c} is not defined`)}});let s;try{s=new Function("AudioWorkletProcessor","registerProcessor","sampleRate","currentFrame",...Uh,t)}catch(c){if(c instanceof EvalError)return;throw new Error(`defineModule "${e.type}": the dsp kernel does not compile as worklet code: ${c instanceof Error?c.message:String(c)}`)}let r;class a{port={onmessage:null,postMessage(){}}}const o=c=>{const l=c instanceof Error?c.message:String(c),h=/^(\w+) is not defined/.exec(l)?.[1];throw c instanceof ReferenceError&&h?new Error(`defineModule "${e.type}": the dsp kernel uses "${h}", which does not exist inside the worklet. The kernel functions are serialised into an AudioWorklet, so they cannot use variables from the surrounding code or the page; put constants and helpers in the kernel's prelude string, or inside the function.`):c};try{if(s(a,(u,d)=>{r=d},48e3,0,...Uh.map(i)),!r)return;const c=new r({processorOptions:{voices:1,...e.kernel.options?.processorOptions??{}}}),l=()=>[new Float32Array(128)],h={[Ha]:new Float32Array([1])};for(const u of e.params)h[u.key]=new Float32Array([u.default]);c.process(e.inputs.map(l),e.outputs.map(l),h)}catch(c){c instanceof ReferenceError&&o(c)}}const Jc="ar-octaves",L1=`class ArOctaves extends AudioWorkletProcessor {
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
registerProcessor(${JSON.stringify(Jc)}, ArOctaves);
`,Oh=16,kh={number:n=>({...n,kind:"number"}),choice:n=>({...n,kind:"choice"}),toggle:n=>({...n,kind:"toggle"})},D1=n=>Object.keys(n).join(", ");function Nt(n,e){throw new Error(`defineModule "${n}": ${e}`)}const N1=n=>(n.max-n.min)/2;function I1(n){const e=n.type;if(typeof e!="string"||e==="")throw new Error('defineModule: needs a type, a non-empty string such as "vcf"');if((typeof n.title!="string"||n.title==="")&&Nt(e,"needs a title"),[n.worklet,n.build,n.dsp].filter(f=>f!==void 0).length!==1&&Nt(e,"give exactly one of worklet, build and dsp"),n.dsp){(typeof n.dsp!="object"||typeof n.dsp.sample!="function")&&Nt(e,"dsp needs a kernel with a sample function (see dsp())");for(const m of Object.keys(n.params))m.startsWith("__")&&Nt(e,`param "${m}" starts with "__", which dsp modules reserve for the library`);const f=n.dsp.reportRate;f!==void 0&&(!Number.isFinite(f)||f<1||f>120)&&Nt(e,`dsp reportRate must be from 1 to 120 per second; got ${f}`);for(const[m,_]of Object.entries(n.dsp.tables??{}))(typeof _!="object"||_===null||!Number.isInteger(_.length)||_.length<2||_.length>Fh)&&Nt(e,`dsp table "${m}" needs a length that is a whole number from 2 to ${Fh}; got ${String(_===null||typeof _!="object"?_:_.length)}`),_.init!==void 0&&typeof _.init!="function"&&Nt(e,`dsp table "${m}" init must be a function; got ${typeof _.init}`)}const t=Object.entries(n.params).filter(([,f])=>f.kind==="number"),i=Object.entries(n.jacks),s={type:e,title:n.title,params:{},jacks:{},paths:[]};n.description!==void 0&&(s.description=n.description);for(const[f,m]of Object.entries(n.params)){const _={kind:m.kind,label:m.label??f,default:m.default};m.kind==="number"?(_.min=m.min,_.max=m.max,m.step!==void 0&&(_.step=m.step),m.unit!==void 0&&(_.unit=m.unit),_.scale=m.scale??"linear"):m.kind==="choice"&&(_.choices=[...m.choices]),s.params[f]=_}let r=!1;const a={in:new Map,out:new Map},o={in:0,out:0};for(const[f,m]of i){const _={label:m.label??f,direction:m.direction,signal:m.signal};if(m.description!==void 0&&(_.description=m.description),m.voices===!0&&(_.voices=!0),m.copy!==void 0&&!(m.voices===!0&&m.direction==="in")&&Nt(e,`jack "${f}" has copy but is not a voices input`),m.copy===!1&&(_.copy=!1),m.kind!==void 0&&((m.signal!=="control"||m.kind!=="pitch"&&m.kind!=="gate")&&Nt(e,`jack "${f}" has kind ${JSON.stringify(m.kind)}; only a control jack takes kind "pitch" or "gate"`),_.kind=m.kind),m.moves!==void 0){m.direction!=="in"&&Nt(e,`jack "${f}" is an output and cannot move a param`),m.port!==void 0&&Nt(e,`jack "${f}" has both port and moves; a moves jack feeds a param, not a worklet port`);const v=n.params[m.moves];(!v||v.kind!=="number")&&Nt(e,`jack "${f}" moves "${m.moves}", which is not a number param; number params: ${t.map(([M])=>M).join(", ")||"(none)"}`),m.voices===!0&&!n.dsp&&Nt(e,`jack "${f}" moves "${m.moves}" and carries voices; a voices control input that moves a param needs a dsp module (per-voice params)`);const g=m.depth,y=M=>typeof M=="number"&&Number.isFinite(M);g!==void 0&&!y(g)&&!(typeof g=="object"&&g!==null&&y(g.octaves))&&Nt(e,`jack "${f}" depth must be a finite number in the param's unit, or { octaves: number }`),typeof g=="object"&&g!==null&&(n.worklet&&Nt(e,`jack "${f}" has an octave depth { octaves }, which a custom worklet module cannot apply; use a dsp or build module`),r=!0),_.moves=m.moves,_.depth=g??N1(v)}else m.depth!==void 0&&Nt(e,`jack "${f}" has a depth but moves no param`);if(n.dsp&&m.port!==void 0&&Nt(e,`a dsp module wires its jacks by order, so jack "${f}" cannot have a port`),n.dsp||n.worklet&&m.moves===void 0){const v=m.direction,g=m.port??o[v];(!Number.isInteger(g)||g<0)&&Nt(e,`jack "${f}" needs a port that is a whole number from 0; got ${g}`);const y=a[v].get(g);y!==void 0&&Nt(e,`jacks "${y}" and "${f}" both use ${v==="in"?"input":"output"} port ${g}`),a[v].set(g,f),m.port!==void 0&&(_.port=m.port),o[v]++}else m.port!==void 0&&!n.worklet&&!n.dsp&&(_.port=m.port);s.jacks[f]=_}const c=i.filter(([,f])=>f.direction==="in").map(([f])=>f),l=i.filter(([,f])=>f.direction==="out").map(([f])=>f),h=[];if(n.paths)for(const f of n.paths){const m=`path ${f.from} -> ${f.to}`;c.includes(f.from)||Nt(e,`${m}: "${f.from}" is not an input jack; inputs: ${c.join(", ")||"(none)"}`),l.includes(f.to)||Nt(e,`${m}: "${f.to}" is not an output jack; outputs: ${l.join(", ")||"(none)"}`),h.push({from:f.from,to:f.to,delays:f.delays===!0})}else for(const f of c)for(const m of l)h.push({from:f,to:m,delays:!1});s.paths=h.map(f=>({...f}));let u=n.worklet,d;if(n.dsp){const f=n.dsp,m=M=>i.filter(([,w])=>w.direction===M).map(([w,A])=>({key:w,voices:A.voices===!0})),_=Object.entries(n.params).map(([M,w])=>w.kind==="number"?{key:M,kind:"number",default:w.default,min:w.min,max:w.max}:w.kind==="choice"?{key:M,kind:"choice",default:w.choices.indexOf(w.default),min:0,max:Math.max(0,w.choices.length-1)}:{key:M,kind:"toggle",default:w.default?1:0,min:0,max:1}),v=m("in").map(M=>M.key),g=[];for(const[M,w]of i)w.moves!==void 0&&g.push({port:v.indexOf(M),param:w.moves,depth:s.jacks[M].depth});d={type:e,kernel:f,inputs:m("in"),outputs:m("out"),params:_,mods:g};const y=`ar-dsp-${e}-${U1(cc("x",d))}`;P1(y,d),u={name:y,source:cc(y,d),latency:f.latency,options:f.options}}return{definition:n,description:s,paths:h,needsLoad:u!==void 0||n.load!==void 0||r,loaded:new WeakSet,worklet:u,dspSpec:d,needsOctaves:r}}function zh(n,e,t){const i=new GainNode(n,{channelCount:1,channelCountMode:"explicit"});if(t.push(i),e.channelCount===1)e.connect(i);else{const s=new ChannelSplitterNode(n,{numberOfOutputs:e.channelCount});e.connect(s);for(let r=0;r<e.channelCount;r++)s.connect(i,r,0);t.push(s)}return i}function U1(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return(e>>>0).toString(36)}var F1=class extends zn{type;title;id;voices;jacks;paths;worklet;[kd]=!0;state;_state=hn(Object.freeze({}));tables;_tableSent=0;_tableAcked=0;_tableWaiters=new Map;_links={};_sent=0;_acked=0;_answers=!1;_settledWaiters=[];_make;_internals;_jackList;_extraNodes;_signals;_cleanups;_activeParam;_active;_activeListeners=new Set;_built;_moduleDisposed=!1;constructor(n,e,t){const{definition:i}=e,s=i.type;if(e.needsLoad&&!e.loaded.has(n))throw new Error(`Module "${s}" is not loaded for this context: await the module class's load(context) once before constructing it (a catalog's load(context) loads every type).`);const r=t?.voices??1;if(!Number.isInteger(r)||r<1||r>Oh)throw new Error(`Module "${s}": voices must be a whole number from 1 to ${Oh}; got ${r}`);const a={},o={},c=Object.entries(i.jacks),l=[];for(const[w,A]of c){const S=new GainNode(n,A.voices===!0?{channelCount:r,channelCountMode:"explicit",channelInterpretation:"discrete"}:void 0);if(a[w]=S,A.voices===!0&&A.direction==="in"&&A.copy!==!1&&r>1){const p=new GainNode(n,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete"}),x=new ChannelMergerNode(n,{numberOfInputs:r});for(let T=0;T<r;T++)p.connect(x,0,T);x.connect(S),o[w]=p,l.push(p,x)}}const h={},u=new Map,d=[];let f;const m=[];let _,v,g,y;super(n,w=>{v=w.worklet;const A=new Map;if(e.worklet){const p=e.worklet,x=e.dspSpec!==void 0,T=c.filter(([,B])=>B.direction==="in"&&(x||B.moves===void 0)),E=c.filter(([,B])=>B.direction==="out"),C=(B,I)=>{const W=B.findIndex(([q])=>q===I);return i.jacks[I].port??W},P=B=>B.reduce((I,[W])=>Math.max(I,C(B,W)+1),0),L={numberOfInputs:P(T),numberOfOutputs:E.length===0?0:P(E),...x?{channelInterpretation:"discrete"}:{},...p.options};if(x&&(L.processorOptions={...p.options?.processorOptions,voices:r}),L.outputChannelCount===void 0&&L.numberOfOutputs>0){const B=Array(L.numberOfOutputs).fill(1);for(const[I,W]of E)W.voices===!0&&(B[C(E,I)]=r);L.outputChannelCount=B}const N=w.worklet(p.name,L);_=N;for(const[B]of T)a[B].connect(N,0,C(T,B));for(const[B]of E)N.connect(a[B],C(E,B),0);const U=B=>N.parameters.get(B);for(const B of Object.keys(i.params)){if(!x&&i.params[B].kind!=="number")continue;const I=U(B);if(!I)throw new Error(`Module "${s}": worklet "${p.name}" has no AudioParam "${B}"; its AudioParams: ${[...N.parameters.keys()].join(", ")||"(none)"}`);i.params[B].kind==="number"?A.set(B,I):u.set(B,I)}x&&(f=U(Ha),f&&(f.value=r))}else{for(const[p,x]of Object.entries(i.params)){if(x.kind!=="number")continue;const T=new ConstantSourceNode(n,{offset:0});T.start(),h[p]=T,m.push(T),A.set(p,T.offset)}for(const p of Object.keys(h))for(const[x,T]of c){if(T.moves!==p||typeof T.depth!="object")continue;const E=w.worklet(Jc,{numberOfInputs:2,numberOfOutputs:1,outputChannelCount:[1],channelCount:1,channelCountMode:"explicit",processorOptions:{octaves:T.depth.octaves}});h[p].connect(E,0,0),a[x].connect(E,0,1),h[p]=E,l.push(E)}}const S={};for(const[p,x]of Object.entries(i.params))x.kind==="number"?S[p]=w.param({default:x.default,min:x.min,max:x.max,step:x.step,label:x.label??p,unit:x.unit,scale:x.scale,smoothing:x.smoothing,bind:A.get(p)}):x.kind==="choice"?S[p]=w.param({default:x.default,choices:x.choices,label:x.label??p}):S[p]=w.param({default:x.default,label:x.label??p});for(const[p,x]of u){const T=i.params[p],E=T.kind==="choice"?C=>T.choices.indexOf(C):C=>C?1:0;d.push(S[p].subscribe(C=>{x.value=E(C)},{immediate:!0}))}for(const[p,x]of c){if(x.moves===void 0||e.dspSpec)continue;const T=e.description.jacks[p].depth;if(typeof T!="number")continue;let E=a[p];if(T!==1){const C=new GainNode(n,{gain:T});E.connect(C),l.push(C),E=C}E.connect(A.get(x.moves))}if(t?.params)for(const[p,x]of Object.entries(t.params)){const T=S[p];if(!T)throw new Error(`Module "${s}" has no param "${p}"; it has: ${D1(S)}`);const E=T.check(x);if(!E.ok)throw new Error(`Module "${s}": param "${p}": ${E.message}`);T.value=x}if(i.build){const p=T=>zh(n,T,l),x={context:n,id:t?.id,voices:r,params:S,jacks:a,signals:h,sum:p,worklet:w.worklet};g=i.build(x)||void 0,y=g?.latency}else y=e.worklet.latency;return{params:S,latency:y}}),this.type=s,this.voices=r,this.title=i.title,this.id=t?.id,this.paths=e.paths,this.worklet=_,this.state=On(this._state),this.tables=this.makeTables(e),_&&(_.port.addEventListener("message",w=>{const A=w.data;A&&(A.state&&(this._state.value=Object.freeze({...A.state})),A.ready&&this.sendLinks(),A.tableAck!==void 0&&(this._tableAcked=Math.max(this._tableAcked,A.tableAck),this._tableWaiters.get(A.tableAck)?.({frame:A.frame??0,late:A.late===!0}),this._tableWaiters.delete(A.tableAck),this.releaseSettled()),A.linkAck!==void 0&&(this._answers=!0,this._acked=Math.max(this._acked,A.linkAck),this.releaseSettled()))}),_.port.start()),this._internals=e,this._make=v,this._extraNodes=l,this._signals=m,this._built=g,this._cleanups=d,this._activeParam=f,this._active=r;const M={};for(const[w,A]of c){const S=e.description.jacks[w];M[w]=new bn({name:w,label:S.label,description:S.description,direction:A.direction,signal:A.signal,moves:S.moves,depth:S.depth,port:S.port,voices:A.voices===!0,copy:A.copy,kind:A.kind,spread:o[w],node:a[w],owner:this,onLink:this.worklet&&A.direction==="in"?p=>{this._links[w]=p,this.sendLinks()}:void 0})}this.jacks=Object.freeze(M),this._jackList=Object.values(M)}get input(){return this._jackList.find(n=>n.direction==="in")?.node}get output(){return this._jackList.find(n=>n.direction==="out")?.node}createWorklet(n,e){return this._make(n,e)}sendLinks(){!this.worklet||this._moduleDisposed||this.worklet.port.postMessage({connected:{...this._links},linkSeq:++this._sent})}makeTables(n){const e=n.dspSpec?.kernel.tables??{},t={};for(const[s,r]of Object.entries(e))t[s]=Object.freeze({length:r.length,set:(a,o)=>this.setTable(s,r.length,a,o)});const i=this.type;return new Proxy(Object.freeze(t),{get(s,r){if(typeof r=="symbol"||r in s)return Reflect.get(s,r);throw new Error(`Module "${i}" has no table "${r}"; its tables: ${Object.keys(s).join(", ")||"none"}`)}})}setTable(n,e,t,i){const s=this.type;if(t.length!==e)throw new RangeError(`Module "${s}": table "${n}" takes exactly ${e} samples; got ${t.length}`);const r=i?.fade??R1;if(!Number.isFinite(r)||r<0)throw new RangeError(`Module "${s}": table "${n}" fade must be a finite number of seconds, 0 or more; got ${r}`);const a=i?.at;if(a!==void 0&&!Number.isFinite(a))throw new RangeError(`Module "${s}": table "${n}" at must be a finite context time in seconds; got ${a}`);const o=i?.transfer===!0&&t instanceof Float32Array&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength,c=o?t:Float32Array.from(t);for(let u=0;u<c.length;u++)if(!Number.isFinite(c[u]))throw new RangeError(`Module "${s}": table "${n}" has a value that is not finite at index ${u}; got ${c[u]}`);if(!this.worklet||this._moduleDisposed)return Promise.resolve({frame:0,late:!1});const l=this.context.sampleRate,h=++this._tableSent;return new Promise(u=>{this._tableWaiters.set(h,u),this.worklet.port.postMessage({table:n,data:c,at:a===void 0?void 0:Math.round(a*l),fade:Math.round(r*l),seq:h},o?[c.buffer]:[])})}releaseSettled(){if(this._acked>=this._sent&&this._tableAcked>=this._tableSent)for(const n of this._settledWaiters.splice(0))n()}settled(){return!(this.worklet&&(this._internals.dspSpec!==void 0||this._answers))||this._answers&&this._acked>=this._sent&&this._tableAcked>=this._tableSent?Promise.resolve():new Promise(n=>{this._settledWaiters.push(n),setTimeout(n,2e3)})}get activeVoices(){return this._active}set activeVoices(n){if(!Number.isInteger(n)||n<1||n>this.voices)throw new Error(`Module "${this.type}": activeVoices must be a whole number from 1 to ${this.voices}; got ${n}`);this._active=n,this._activeParam&&(this._activeParam.value=n);for(const e of[...this._activeListeners])e(n)}onActiveVoices(n){return this._activeListeners.add(n),()=>{this._activeListeners.delete(n)}}sumVoices(n){if(n.owner!==this||!n.voices)throw new Error(`Module "${this.type}": sumVoices: jack "${n.name}" does not carry voices`);return zh(this.context,n.node,this._extraNodes)}jack(n){return Object.prototype.hasOwnProperty.call(this.jacks,n)?this.jacks[n]:void 0}describe(){const n=this._internals.description,e={};for(const[i,s]of Object.entries(n.params))e[i]={...s,value:this.params[i].value};const t={...structuredClone({...n,params:{}}),params:e,voices:this.voices};return this.id!==void 0&&(t.id=this.id),t}reset(){this.worklet?.port.postMessage({reset:!0}),this._built?.reset?.()}dispose(){if(this._moduleDisposed)return;this._moduleDisposed=!0;for(const[,e]of this._tableWaiters)e({frame:0,late:!1});this._tableWaiters.clear();const n=new Set(this._jackList);ic(this.context,(e,t)=>n.has(e)||n.has(t)),this._built?.dispose?.();for(const e of this._cleanups)e();for(const e of this._jackList)e.node.disconnect();for(const e of this._extraNodes)e.disconnect();for(const e of this._signals){try{e.stop()}catch{}e.disconnect()}super.dispose()}};function O1(n){const e=I1(n),t=e.definition;class i extends F1{static type=t.type;static title=t.title;constructor(r,a){super(r,e,a)}static describe(){return structuredClone(e.description)}static async load(r){e.loaded.has(r)||(e.worklet&&await ac(r,e.worklet.name,e.worklet.source),e.needsOctaves&&t.build&&await ac(r,Jc,L1),t.load&&await t.load(r),e.loaded.add(r))}}return e.dspSpec&&Object.defineProperty(i,k1,{value:e.dspSpec}),i}const k1=Symbol.for("audiorective.dspSpec");var z1=class extends Error{constructor(n){super(n),this.name="EngineEnvironmentError"}},Ho=class extends Error{constructor(n){super(`${n}'s path latency is unknown: it hasn't appeared in a defineGraph or a connect edge. Place it in a defineGraph — either its own processor's or the engine's — or connect it with processor.connect(...) to make its path latency known.`),this.name="LatencyUnknownError"}};function B1(){if(!(typeof AudioContext<"u"))throw new z1(typeof window>"u"?"createEngine() is client-only: this environment has no AudioContext (a server or build-time render). audiorective does not run under SSR — render the audio subtree client-only (next/dynamic with ssr: false, Astro client:only) so its modules are never evaluated on the server. See the docs guide on server-rendered frameworks.":"createEngine() found no AudioContext constructor in this environment (a DOM without Web Audio, e.g. jsdom). Pass a context explicitly — createEngine(setup, { context }) — or run in a browser.")}const G1=50,H1=500,aa=5,V1=4e3,W1=400,q1=100,X1=3e4,$1=320,Y1=.006,K1=3,Z1=.05,J1=.0015,Bh=1e3,Gh=1.5;function oa(n){const e=[...n].sort((i,s)=>i-s),t=e.length>>1;return e.length%2?e[t]:(e[t-1]+e[t])/2}var Q1=class{context;graphLatency;samples=[];history=[];steps=[];lastContextTime=NaN;lastPerformanceTime=NaN;deviantRun=0;sampler;pending=new Set;constructor(n,e={}){this.context=n,this.graphLatency=e.graphLatency??(()=>0);const t=()=>this.context.state==="running"?this.startSampling():this.stopSampling();n.addEventListener?.("statechange",t),t()}get heard(){return this.heardAt(performance.now())}heardAt(n){return this.outputAt(n)-this.graphLatency()}outputAt(n){const e=this.offset();if(e!==void 0)return e+n/1e3;const t=typeof this.context.outputLatency=="number"?this.context.outputLatency:0;return this.context.currentTime-t+(n-performance.now())/1e3}performanceAt(n){const e=this.offset();if(e!==void 0)return(n+this.graphLatency()-e)*1e3;const t=typeof this.context.outputLatency=="number"?this.context.outputLatency:0;return performance.now()+(n+this.graphLatency()-(this.context.currentTime-t))*1e3}atHeard(n,e){let t;const i=()=>{t!==void 0&&clearTimeout(t),t=void 0,this.pending.delete(i)},s=()=>{const r=this.performanceAt(n)-performance.now();if(r<=Gh){i(),e();return}t=setTimeout(s,Math.max(1,r-Gh))};return this.pending.add(i),t=setTimeout(s,0),i}watch(n={}){const e=n.since??performance.now();let t;const i=()=>t??this.report(e),s=()=>{t??=this.report(e),this.pending.delete(s)};return this.pending.add(s),{get stable(){return i().stable},get reason(){return i().reason},get stats(){return i().stats},dispose:s}}dispose(){for(const n of[...this.pending])n()}startSampling(){if(this.sampler!==void 0)return;const n=new WeakRef(this),e=setInterval(()=>{const t=n.deref();t?t.offset():clearInterval(e)},G1);e.unref?.(),this.sampler=e}stopSampling(){this.sampler!==void 0&&clearInterval(this.sampler),this.sampler=void 0}report(n){this.offset();const e=performance.now(),t=this.history.filter(m=>m.at>=n),i=this.steps.filter(m=>m.at>=n),s=t[0],r=t[t.length-1],a=s&&r?r.at-s.at:0;let o=0;if(a>=Bh){const m=Math.max(1,Math.min(8,t.length>>1)),_=t.slice(0,m),v=t.slice(-m),g=(Hh(v.map(y=>y.at))-Hh(_.map(y=>y.at)))/1e3;g>0&&(o=Math.abs(oa(v.map(y=>y.offset))-oa(_.map(y=>y.offset)))/g)}let c=0;if(t.length>=aa){const m=t.map(_=>_.offset).sort((_,v)=>_-v);c=m[Math.floor(.9*(m.length-1))]-m[Math.floor(.1*(m.length-1))]}const l=i[i.length-1],h={pairs:t.length,duration:a/1e3,spread:c,step:i.reduce((m,_)=>Math.max(m,_.size),0),slew:o,sinceStep:l?(e-l.at)/1e3:Number.POSITIVE_INFINITY},u=m=>(m*1e3).toFixed(1);let d=!1,f;return this.context.state!=="running"?f=`context is not running (${this.context.state})`:l?f=`stepped ${u(h.step)} ms, ${h.sinceStep.toFixed(1)} s ago`:o>J1?f=`slewing ${u(o)} ms per second`:(d=!0,f=this.samples.length===0?"no output timestamp pair (the map reads currentTime minus outputLatency)":a<Bh?`steady so far: no step in ${h.duration.toFixed(1)} s (a slew needs 1 s to show)`:`steady: spread ${u(c)} ms, slew ${u(o)} ms per second over ${h.duration.toFixed(1)} s`),{stable:d,reason:f,stats:h}}offset(){const n=this.context.getOutputTimestamp?.(),e=performance.now();if(n&&typeof n.contextTime=="number"&&typeof n.performanceTime=="number"&&Number.isFinite(n.contextTime)&&Number.isFinite(n.performanceTime)&&n.contextTime>0&&n.performanceTime>0&&(n.contextTime!==this.lastContextTime||n.performanceTime!==this.lastPerformanceTime)&&(this.lastContextTime=n.contextTime,this.lastPerformanceTime=n.performanceTime,this.add({at:e,offset:n.contextTime-n.performanceTime/1e3})),this.samples.length===0)return;const t=this.samples.filter(i=>e-i.at<=H1);return oa((t.length>=aa?t:this.samples.slice(-1)).map(i=>i.offset))}add(n){const e=this.samples.slice(-21);if(e.length>=aa){const r=oa(e.map(c=>c.offset));Math.abs(n.offset-r)>Y1?this.deviantRun++:this.deviantRun=0;const a=Math.abs(n.offset-r),o=a>Z1;(this.deviantRun>=K1||o)&&(this.samples=o?[]:this.samples.slice(-2),this.steps.push({at:n.at,size:a}),this.deviantRun=0)}this.samples.push(n);const t=this.history[this.history.length-1];(!t||n.at-t.at>=q1)&&this.history.push(n);const i=n.at-X1;for(;this.history.length>$1||this.history.length>0&&this.history[0].at<i;)this.history.shift();for(;this.steps.length>0&&this.steps[0].at<i;)this.steps.shift();const s=n.at-V1;for(;this.samples.length>W1||this.samples.length>aa&&this.samples[0].at<s;)this.samples.shift()}};function Hh(n){let e=0;for(const t of n)e+=t;return e/n.length}const Vh=new WeakMap;function j1(n,e){let t=Vh.get(n);return t?e?.graphLatency&&(t.graphLatency=e.graphLatency):(t=new Q1(n,e),Vh.set(n,t)),t}const ey=["click","keydown","touchstart"];function Gd(n){const e=tr.get(n);if(!e||e.size===0)throw new Ho(n.constructor.name);let t,i=!1;for(const[s,{owner:r,sink:a}]of e){if(!s.reaches(n,a))continue;let o;try{o=s.arrivalOf(a)-s.arrivalOf(n)}catch(h){if(!(h instanceof $c))throw h;continue}if(o<0)continue;let c;if(r)try{c=o+Gd(r)}catch(h){if(!(h instanceof Ho))throw h;continue}else c=o;const l=r===void 0;(t===void 0||l&&!i||l===i&&c>t)&&(t=c,i=l)}if(t===void 0||t<0)throw new Ho(n.constructor.name);return t}var ty=class{_context;_processors=[];_stateCell=hn("suspended");state=On(this._stateCell);_waiters=[];_ownsContext;_onStateChange;_cachedPromise=null;_heldSuspended=!1;_disposed=!1;_abortSignal;_onAbort=()=>this.dispose();_stopWatchingConnections;_graphs=[];_keyeds=new Set;_meters=new Set;_time;_graphLatency=new Map;_latencyCell=hn(0);latency=On(this._latencyCell);constructor(n,e){n===void 0&&B1(),this._ownsContext=n===void 0,this._context=n??new AudioContext,this._stateCell.value=this._contextState(),this._onStateChange=()=>this._syncState(),this._context.addEventListener("statechange",this._onStateChange);const t={};this._stopWatchingConnections=g1(this._context,i=>this._recordSolve(t,i)),this._abortSignal=e?.signal,this.time,this._abortSignal?.aborted?this.dispose():this._abortSignal?.addEventListener("abort",this._onAbort,{once:!0})}_contextState(){const n=this._context.state;return n==="running"||n==="closed"?n:"suspended"}_peek(){return Ft(()=>this._stateCell.value)}_syncState(){this._disposed||this._setState(this._contextState())}_rejectWaiters(){this._cachedPromise=null;const n=this._waiters;this._waiters=[];const e=new Error("AudioEngine disposed before it became ready");for(const t of n)t.reject(e)}_setState(n){if(this._stateCell.value=n,n==="closed"&&this._rejectWaiters(),n==="running"){this._cachedPromise=null;const e=this._waiters;this._waiters=[];for(const t of e)t.resolve()}}_recordSolve(n,e){try{this._graphLatency.set(n,e.arrivalOf(this._context.destination))}catch(t){if(!(t instanceof $c))throw t;this._graphLatency.delete(n)}this._recomputeLatency()}get context(){return this._context}get time(){return this._time??=j1(this._context,{graphLatency:()=>this._latencyCell.value/this._context.sampleRate})}defineGraph(n,e){const t={},i=Kc(n,{...e,context:this._context,onSolve:a=>{this._recordSolve(t,a),e?.onSolve?.(a)}}),s={dispose:()=>{i.dispose(),this._graphLatency.delete(t),this._recomputeLatency();const a=this._graphs.indexOf(s);a!==-1&&this._graphs.splice(a,1)},arrivalOf:a=>i.arrivalOf(a),snapshot:()=>i.snapshot(),idOf:a=>i.idOf(a),reaches:(a,o)=>i.reaches(a,o),check:(a,o)=>i.check(a,o),refused:i.refused},r=_s.get(i);return r&&_s.set(s,r),this._graphs.push(s),this._disposed&&s.dispose(),s}_recomputeLatency(){let n=0;for(const e of this._graphLatency.values())e>n&&(n=e);this._latencyCell.value=n}meter(n,e){this._assertLive();const t=A1(this._context,n,e);this._meters.add(t);const i=t.dispose.bind(t);return t.dispose=()=>{this._meters.delete(t),i()},t}resources(){let n=v1(this._context);for(const e of this._graphs)n+=_s.get(e)?.wireCount()??0;return{processors:this._processors.length,edges:n}}keyed(n,e){this._assertLive();const t=hn(new Map);let i=new Map;const s=new Map;let r=!1;const a=f=>{let m=0;for(const _ of this._graphs)m=Math.max(m,_s.get(_)?.busyUntil(f)??0);return m},o=f=>{if(this._context.state==="closed"||a(f)<=this._context.currentTime)return f.dispose();const m=()=>{const _=a(f);this._disposed||this._context.state==="closed"||_<=this._context.currentTime?(s.delete(f),f.dispose()):s.set(f,setTimeout(m,Math.min(50,Math.max(1,(_-this._context.currentTime)*1e3+5))))};s.set(f,setTimeout(m,1))},c=f=>{const m=new Map;for(const g of f){const y=e.key(g);if(m.has(y))throw new Error(`AudioEngine.keyed: two items have the key "${y}"; keys must be unique`);let M=i.get(y);M===void 0&&(M=e.create(g),M instanceof zn&&this.register(M)),m.set(y,M)}const _=[...i].filter(([g])=>!m.has(g)).map(([,g])=>g),v=m.size===i.size&&[...m].every(([g,y],M)=>[...i][M]?.[0]===g&&i.get(g)===y);i=m,v||(t.value=m);for(const g of _)o(g)};let l,h=!0;const u=Ft(()=>Es(()=>{if(r)return;const f=n();Ft(()=>{try{c(f)}catch(m){if(!h)throw m;l=m}})}));h=!1;const d={get:f=>t.value.get(f),values:()=>[...t.value.values()],dispose:()=>{if(r)return;r=!0,u(),this._keyeds.delete(d);for(const[m,_]of s)clearTimeout(_),m.dispose();s.clear();const f=[...i.values()];i=new Map,t.value=new Map;for(const m of f)m.dispose()}};if(this._keyeds.add(d),l!==void 0)throw d.dispose(),l;return d}getPathLatency(n){return Gd(n)}untilReady(){const n=this._peek();return n==="running"?Promise.resolve():n==="closed"?Promise.reject(new Error("AudioEngine disposed before it became ready")):(this._cachedPromise??=new Promise((e,t)=>{this._waiters.push({resolve:e,reject:t})}),this._cachedPromise)}_assertLive(){if(this._disposed)throw new DOMException("AudioEngine is disposed.","InvalidStateError")}async suspend(){this._assertLive(),this._heldSuspended=!0,this._context.state==="running"&&await this._context.suspend(),!(this._disposed||this._peek()==="closed")&&this._setState("suspended")}async resume(){this._assertLive(),this._heldSuspended=!1,this._context.state!=="running"&&await this._context.resume(),!(this._disposed||this._peek()==="closed")&&this._setState("running")}register(n){return this._disposed?n.dispose():this._processors.includes(n)||(this._processors.push(n),sc.add(n,this)),n}unregister(n){const e=this._processors.indexOf(n);return e!==-1&&this._processors.splice(e,1),sc.remove(n,this),n}autoStart(n,e){const t=e?.events??ey;let i=null;const s=()=>{if(i)return;const o=()=>{this._heldSuspended||(r(),this.resume().catch(()=>{}))};for(const c of t)n.addEventListener(c,o);i=()=>{for(const c of t)n.removeEventListener(c,o);i=null}},r=()=>{i?.()},a=Es(()=>{const o=this._stateCell.value;if(o==="closed"){r();return}o!=="running"?s():r()});return()=>{a(),r()}}dispose(){if(this._disposed)return;this._disposed=!0,this._abortSignal?.removeEventListener("abort",this._onAbort),this._stopWatchingConnections();for(const e of[...this._graphs])e.dispose();this._graphs=[],this._graphLatency.clear();for(const e of[...this._keyeds])e.dispose();this._keyeds.clear();for(const e of[...this._meters])e.dispose();this._meters.clear(),this.time.dispose();const n=this._processors;this._processors=[];for(const e of n)e.dispose();this._context.removeEventListener("statechange",this._onStateChange),this._ownsContext&&this._context.state!=="closed"&&this._context.close(),this._setState("closed")}[Symbol.dispose](){this.dispose()}};function ny(n,e){const t=new ty(e?.context,{signal:e?.signal}),i=n(t.context,{defineGraph:(s,r)=>t.defineGraph(s,r)});if("core"in i)throw new Error('createEngine: setup returned reserved key "core"');for(const s of Object.values(i))s instanceof zn&&t.register(s);return{...i,core:t}}async function Hd(n,e){const t=await fetch(e);if(!t.ok)throw new Error(`loadAudioBuffer: failed to fetch ${e} (${t.status})`);const i=await t.arrayBuffer();return n.decodeAudioData(i)}var Vo=class{segments=[];constructor(n,e){this.param=n,this.initial=e}value(n){const e=this.segments.findLast(t=>t.start<=n);return e?n>=e.end?e.to:e.from+(e.to-e.from)*(n-e.start)/(e.end-e.start):this.initial}write(n,e,t,i){const s=this.value(e),r=this.segments.findLastIndex(a=>a.start<=n);for(r>0&&this.segments.splice(0,r);this.segments.length&&this.segments.at(-1).start>=e;)this.segments.pop();this.segments.push({start:e,end:t,from:s,to:i}),this.param.cancelAndHoldAtTime(e),t===e?this.param.setValueAtTime(i,e):(this.param.setValueAtTime(s,e),this.param.linearRampToValueAtTime(i,t))}freeze(n){this.param.cancelAndHoldAtTime(n),this.segments=this.segments.filter(t=>t.start<n);const e=this.segments.at(-1);e&&e.end>n&&(e.to=this.value(n),e.end=n)}},iy=class{pitch;gain;bend;level;constructor(n,e,t,i){this.source=n,this.output=e,this.destination=t,this.scoredPitch=i}apply(n,e,t){const i=this.source.context,s=i.currentTime,{when:r=s,ramp:a=0,gain:o,gainFactor:c,pitchCents:l}=n,h=Math.max(s,e,r);if(Number.isFinite(r)&&h>=t)return!1;const u=h+a;if(o!==void 0&&c!==void 0)throw new Error("Supply either gain or gainFactor.");const d=c===void 0?o:(this.gain?.value(h)??1)*c;if(l===void 0&&d===void 0||a<0||!Number.isFinite(u)||!Number.isFinite(r)||l!==void 0&&!Number.isFinite(Math.fround(l))||c!==void 0&&(!Number.isFinite(c)||c<0)||d!==void 0&&(!Number.isFinite(Math.fround(d))||d<0))throw new Error("Supply a finite pitchCents or nonnegative gain or gainFactor, finite when and nonnegative ramp seconds.");return l!==void 0&&(this.pitch||(this.scoredPitch?(this.bend=new ConstantSourceNode(i,{offset:0}),this.bend.connect(this.source.detune),this.bend.start(),this.pitch=new Vo(this.bend.offset,0)):this.pitch=new Vo(this.source.detune,0)),this.pitch.write(s,h,u,l),u>t&&this.pitch.freeze(t)),d!==void 0&&(this.gain||(this.level=new GainNode(i),this.output.disconnect(this.destination),this.output.connect(this.level).connect(this.destination),this.gain=new Vo(this.level.gain,1)),this.gain.write(s,h,u,d),u>t&&this.gain.freeze(t)),!0}freeze(n){this.pitch?.freeze(n),this.gain?.freeze(n)}dispose(){this.bend?.stop(),this.bend?.disconnect(),this.level?.disconnect()}};const sy='Sound needs a note name like "C4", an AudioBuffer or a sound factory function.',ry=/^([A-G])([#b]?)(-?\d+)$/,ay={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function Vd(n){const e=ry.exec(n);if(!e)return;const t=12*(Number(e[3])+1)+ay[e[1]]+(e[2]==="#"?1:e[2]==="b"?-1:0);return 440*Math.pow(2,(t-69)/12)}function uc(n){if(typeof n!="function"&&!(typeof n=="string"&&Vd(n)!==void 0)&&!(typeof AudioBuffer<"u"&&n instanceof AudioBuffer))throw new Error(sy)}const oy=/^([A-Ga-g])([#b]?)(-?\d+)$/,ly={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function Wo(n){let e;if(typeof n=="number")e=n;else{const t=oy.exec(String(n));t&&(e=12*(Number(t[3])+1)+ly[t[1].toUpperCase()]+(t[2]==="#"?1:t[2]==="b"?-1:0))}if(e===void 0||!Number.isFinite(e)||e<0||e>127)throw new Error('Note needs a MIDI number from 0 to 127 or a note name like "C4".');return e}const Wh=n=>typeof n=="object"&&n!==null&&typeof n.start=="function"&&typeof n.stop=="function",qh=.5,cy=.004,uy=.05,hy=.02;function Xh(n,e,t,i){n.setValueAtTime(i+e[0].value,t);for(const s of e)s.time>0&&n.linearRampToValueAtTime(i+s.value,t+s.time)}function fy(n,e,t,i){const s=(t.detune??0)!==0||!!t.expression?.pitch?.length,r=!!t.expression?.gain?.length,a=h=>{if(!r)return h;const u=new GainNode(n,{gain:0});return Xh(u.gain,t.expression.gain,t.when,0),h.connect(u),u},o=h=>{s&&Xh(h.detune,t.expression?.pitch?.length?t.expression.pitch:[{time:0,value:0}],t.when,t.detune??0)};if(typeof e=="string"){const h=new OscillatorNode(n,{type:"triangle",frequency:Vd(e)*2**(t.pitch/12)});o(h);const u=new GainNode(n);h.connect(u);const{when:d}=t,f=a(u);if(u.gain.setValueAtTime(0,d),u.gain.linearRampToValueAtTime(qh,d+cy),!Number.isFinite(t.duration))return{output:f,sources:[h],own:void 0};const m=Math.max(t.duration,uy);return u.gain.exponentialRampToValueAtTime(Math.max(qh*.001,1e-5),d+m),u.gain.setValueAtTime(0,d+m+1e-4),{output:f,sources:[h],own:m+hy}}if(typeof e!="function"){const h=2**(t.pitch/12),u=new AudioBufferSourceNode(n,{buffer:e,playbackRate:h});return o(u),i.loop?(u.loop=!0,i.loop.start!==void 0&&(u.loopStart=i.loop.start),i.loop.end!==void 0&&(u.loopEnd=i.loop.end),{output:a(u),sources:[u],own:void 0,start:[i.offset,void 0]}):{output:a(u),sources:[u],own:void 0,start:[i.offset,i.span]}}const c=e(n,t);if(Wh(c))return{output:c,sources:[c],own:void 0};const l=c;if(l&&typeof l=="object"&&l.output instanceof AudioNode&&Array.isArray(l.sources)&&l.sources.length>0&&l.sources.every(Wh)){if(l.duration!==void 0&&(!Number.isFinite(l.duration)||l.duration<0))throw new Error("Sound factory duration needs finite seconds from 0.");return{output:l.output,sources:l.sources,own:l.duration}}throw new Error("Sound factory needs to return an AudioScheduledSourceNode or { output, sources } with at least one source.")}var dy=class{note;when;state=hn(!0);playing=On(this.state);begun=hn(!0);started=On(this.begun);gain;output;sources;velocity;release;onFree;startTimer;freed=!1;context;limit;heldEnd=1/0;explicit=null;open=0;done=!1;live;express;constructor(n,e,t,i,s,r){const a=r.hold??!0;this.onFree=r.onFree,this.context=n,this.note=r.note??null,this.when=i.when,this.release=s,this.velocity=i.velocity;const{output:o,sources:c,own:l,start:h}=fy(n,e,i,{offset:r.offset??0,span:r.span,loop:r.loop?{start:r.loopStart,end:r.loopEnd}:void 0});this.output=o,this.sources=c,this.limit=l===void 0?1/0:i.when+l,this.gain=new GainNode(n,{gain:i.velocity}),o.connect(this.gain),this.gain.connect(t),h&&(this.express=u=>{if(this.done||n.state==="closed")return!1;const d=Math.min(this.heldEnd,this.explicit??1/0);return n.currentTime>=d?!1:(this.live??=new iy(c[0],o,this.gain,!!(i.detune||i.expression?.pitch?.length)),this.live.apply(u,i.when,d))}),i.when>n.currentTime&&(this.begun.value=!1,this.awaitStart()),this.open=c.length;for(const u of c)u.addEventListener("ended",()=>this.ended(),{once:!0}),h&&u instanceof AudioBufferSourceNode?u.start(i.when,h[0],h[1]):u.start(i.when);if(l!==void 0)for(const u of c)u.stop(i.when+l);else(!h||r.loop)&&a&&Number.isFinite(i.duration)&&(this.heldEnd=i.when+Math.max(0,i.duration),this.fade())}fade(){const n=Math.min(this.heldEnd,this.explicit??1/0);if(!Number.isFinite(n))return;this.live?.freeze(n);const{gain:e}=this.gain;e.cancelScheduledValues(0),e.setValueAtTime(this.velocity,n);const t=Math.max(0,this.release());e.linearRampToValueAtTime(0,n+t);for(const i of this.sources)try{i.stop(Math.min(n+t,this.limit))}catch{}}awaitStart(){const n=Math.max(1,Math.ceil((this.when-this.context.currentTime)*1e3));this.startTimer=setTimeout(()=>{this.startTimer=void 0,!this.done&&(this.context.currentTime>=this.when?this.begun.value=!0:this.awaitStart())},n)}stop(n){if(this.done)return;const e=this.context.currentTime;if(this.explicit!==null&&this.explicit<=e)return;const t=Math.max(n??e,e);if(this.explicit=t,t<=this.when){for(const i of this.sources)try{i.stop(t)}catch{}this.cleanup(),this.finish();return}this.fade(),t<=e&&this.finish()}ended(){--this.open>0||(this.cleanup(),this.finish())}cleanup(){this.output.disconnect(),this.gain.disconnect(),!this.freed&&(this.freed=!0,this.live?.dispose(),this.onFree?.())}finish(){this.done||(this.done=!0,this.startTimer!==void 0&&clearTimeout(this.startTimer),this.startTimer=void 0,this.state.value=!1)}};function py(n,e,t,i,s={}){if(uc(e),!Number.isFinite(i.when))throw new Error("Sound hit needs a finite time in seconds.");if(!Number.isFinite(i.velocity))throw new Error("Sound hit needs a velocity from 0 to 1.");if(!Number.isFinite(i.pitch))throw new Error("Sound hit needs finite semitones for pitch.");if(i.detune!==void 0&&!Number.isFinite(i.detune))throw new Error("Sound hit needs finite cents for detune.");for(const c of[i.expression?.pitch,i.expression?.gain,i.expression?.timbre])if(c!==void 0&&!(Array.isArray(c)&&c.every(l=>Number.isFinite(l?.time)&&l.time>=0&&Number.isFinite(l?.value))))throw new Error("Sound hit needs expression curves of finite points with times from 0.");for(const c of[s.offset,s.span])if(c!==void 0&&(!Number.isFinite(c)||c<0))throw new Error("Sound hit needs finite seconds from 0 for offset and duration.");for(const c of[s.loopStart,s.loopEnd])if(c!==void 0&&(!Number.isFinite(c)||c<0))throw new Error("Sound hit needs finite seconds from 0 for loopStart and loopEnd.");const r=s.release,a=typeof r=="function"?r:()=>r??.005,o=Math.max(i.when,n.currentTime);return new dy(n,e,t,{...i,when:o,velocity:Math.min(1,Math.max(0,i.velocity))},a,s)}var my=class extends zn{appliesExpression=!0;_output;_active;_held;_sound;_rootNote;_lowNote;_highNote;_polyphony;_steal;_signal;_onAbort=()=>this.dispose();_voices=[];_sustained=new Set;_released=new WeakMap;_closed=!1;constructor(n,e={}){const t=new GainNode(n,{gain:e.volume??1}),i=hn(0),s=hn([]);super(n,({param:r})=>({params:{volume:r({default:e.volume??1,bind:t.gain,min:0,max:1}),release:r({default:Math.max(0,e.release??.005),min:0}),sustain:r({default:!1})},cells:{activeVoices:On(i),heldNotes:On(s)}})),e.sound!==void 0&&uc(e.sound),this._output=t,this._active=i,this._held=s,this._sound=hn(e.sound??null),this._rootNote=e.rootNote!==void 0?Wo(e.rootNote):60,this._lowNote=e.lowNote??0,this._highNote=e.highNote??127,this._polyphony=Math.max(1,e.polyphony??32),this._steal=e.steal??"oldest",this.effect(()=>{this.params.sustain.value||Ft(()=>this.releaseSustained())}),this._signal=e.signal,this._signal&&(this._signal.aborted?this.dispose():this._signal.addEventListener("abort",this._onAbort,{once:!0}))}get output(){return this._output}get sound(){return this._sound.value}set sound(n){n!==null&&uc(n),this._sound.value=n}trigger(n={}){return this.start(null,n.pitch??0,n)}noteOn(n,e={}){const t=Wo(n);return t<this._lowNote||t>this._highNote?null:this.start(t,t-this._rootNote+(e.pitch??0),e)}releaseSustained(){for(const n of[...this._sustained])this._sustained.delete(n),this._released.set(n,this.context.currentTime),n.stop()}noteOff(n,e){const t=Wo(n),i=e??this.context.currentTime,s=Ft(()=>this.params.sustain.value);for(const r of[...this._voices]){if(r.note!==t||this._sustained.has(r))continue;const a=this._released.get(r);if(a!==void 0){i<a&&(this._released.set(r,i),r.stop(i));continue}r.when>i||(s?this._sustained.add(r):(this._released.set(r,i),r.stop(e)))}}stopAll(n){for(const e of[...this._voices])e.stop(n)}dispose(){if(!this._closed){this._closed=!0,this._signal?.removeEventListener("abort",this._onAbort);for(const n of[...this._voices])n.stop();this._output.disconnect(),super.dispose()}}publish(){const n=this._voices.filter(t=>Ft(()=>t.started.value&&t.playing.value)),e=[...new Set(n.map(t=>t.note).filter(t=>t!==null))].sort((t,i)=>t-i);ec(()=>{this._active.value=n.length;const t=Ft(()=>this._held.value);(t.length!==e.length||t.some((i,s)=>i!==e[s]))&&(this._held.value=e)})}start(n,e,t){if(this._closed)throw new Error("Sampler is disposed.");const i=Ft(()=>this._sound.value);if(!i)return null;let s;if(this._voices.length>=this._polyphony){if(this._steal==="none")return null;s=this._voices[0]}const r=py(this.context,i,this._output,{when:t.when??this.context.currentTime,velocity:t.velocity??1,pitch:e,duration:t.duration??1/0,...t.detune?{detune:t.detune}:{},...t.expression?{expression:t.expression}:{}},{release:()=>Ft(()=>this.params.release.value),note:n,offset:t.offset,span:t.duration,loop:t.loop,loopStart:t.loopStart,loopEnd:t.loopEnd});return ec(()=>{s&&this._voices.shift(),this._voices.push(r),r.started.subscribe(()=>this.publish());const a=r.playing.subscribe(o=>{if(o)return;a();const c=this._voices.indexOf(r);c!==-1&&this._voices.splice(c,1),this._sustained.delete(r),this.publish()});s?.stop(),this.publish()}),r}},gy=class extends zn{_output;_baseRate;_playing;_source=null;constructor(n,e={}){const t=new GainNode(n,{gain:e.volume??1}),i=hn(!1),s={};super(n,({param:r,schedulableParam:a})=>({params:{volume:r({default:e.volume??1,bind:t.gain,min:0,max:1}),rate:a({default:e.playbackRate??1}),buffer:r({default:e.buffer??null}),loop:r({default:e.loop??!1,bind:{set:o=>s.player?._applyLoop(o)}}),loopStart:r({default:e.loopStart??0,bind:{set:o=>s.player?._applyLoopStart(o)}}),loopEnd:r({default:e.loopEnd??0,bind:{set:o=>s.player?._applyLoopEnd(o)}})},cells:{isPlaying:On(i)}})),s.player=this,this._playing=i,this._output=t,this._baseRate=e.playbackRate??1}get output(){return this._output}get buffer(){return this.params.buffer.value}set buffer(n){this.params.buffer.value=n}start(n=this.context.currentTime,e=0){const{buffer:t,loop:i,loopStart:s,loopEnd:r}=Ft(()=>({buffer:this.params.buffer.value,loop:this.params.loop.value,loopStart:this.params.loopStart.value,loopEnd:this.params.loopEnd.value}));if(this._source||!t)return;const a=new AudioBufferSourceNode(this.context,{buffer:t,loop:i,playbackRate:this._baseRate});i&&(a.loopStart=s,a.loopEnd=r||t.duration),a.connect(this._output),a.onended=()=>{a===this._source&&this._finish()},this.params.rate.rebind(a.playbackRate,{reassert:!1}),this.params.rate.value=this._baseRate,a.start(n,e),this._source=a,this._playing.value=!0}stop(n){const e=this._source;if(e){if(n!=null&&n>this.context.currentTime){try{e.stop(n)}catch{}return}this._source=null;try{e.stop()}catch{}e.disconnect(),this._playing.value=!1}}get loop(){return this.params.loop.value}set loop(n){this.params.loop.value=n}get loopStart(){return this.params.loopStart.value}set loopStart(n){this.params.loopStart.value=n}get loopEnd(){return this.params.loopEnd.value}set loopEnd(n){this.params.loopEnd.value=n}_applyLoop(n){if(this._source&&(this._source.loop=n,n)){const{loopStart:e,loopEnd:t}=Ft(()=>({loopStart:this.params.loopStart.value,loopEnd:this.params.loopEnd.value}));this._source.loopStart=e,this._source.loopEnd=t||Ft(()=>this.params.buffer.value)?.duration||0}}_applyLoopStart(n){this._source&&(this._source.loopStart=n)}_applyLoopEnd(n){this._source&&(this._source.loopEnd=n||Ft(()=>this.params.buffer.value)?.duration||0)}dispose(){this.stop(),this._output.disconnect(),super.dispose()}_finish(){this._source?.disconnect(),this._source=null,this._playing.value=!1}};O1({type:"voice-mix",title:"Voice mix",description:"Sums the voices of a voices input into a stereo pair, spread across the stereo field.",params:{level:kh.number({label:"Level",default:1,min:0,max:2,unit:"x"}),spread:kh.number({label:"Spread",default:0,min:0,max:1,unit:"%"})},jacks:{in:Do.audioIn({label:"In",description:"The voices to fold down.",voices:!0}),left:Do.audioOut({label:"Left"}),right:Do.audioOut({label:"Right"})},build:({context:n,jacks:e,params:t,signals:i,voices:s,sum:r})=>{const a=new GainNode(n,{gain:0}),o=new GainNode(n,{gain:0});i.level.connect(a.gain),i.level.connect(o.gain),a.connect(e.left),o.connect(e.right);const c=[a,o];let l=()=>{};if(s===1){const h=r(e.in);h.connect(a),h.connect(o)}else{const h=new ChannelSplitterNode(n,{numberOfOutputs:s});e.in.connect(h);const u=[],d=[];for(let f=0;f<s;f++){const m=new GainNode(n),_=new GainNode(n);h.connect(m,f,0),h.connect(_,f,0),m.connect(a),_.connect(o),u.push(m),d.push(_)}c.push(h,...u,...d),l=t.spread.subscribe(f=>{for(let m=0;m<s;m++){const _=f*(2*m/(s-1)-1);u[m].gain.value=Math.min(1,1-_),d[m].gain.value=Math.min(1,1+_)}},{immediate:!0})}return{dispose:()=>{l();for(const h of c)h.disconnect()}}}});const Se={begin:0,gather:27.5,soften:29.5,light:45,surge:64,black:65.3,glass:67.5,handLight:69.8,shake:98.4,flake:113.5,rise:124,turn:127,chamber:136.6},vy=[3.849,9.519,15.188,20.857,26.526],_y=[98.4,100.25,102.1,103.95,120,120.8,121.6,122.4,124],xy=.1,qt={tight:15.1,tighter:22.7,melt:25.4,strain:52.9,last:59.7,groove:83.2},yy=[[11.7,1],[16.9,.87],[22.7,.87],[28.5,.79],[29.49,.79],[29.52,1],[52.9,1],[58.7,.92],[63.8,.84],[65.4,.84],[65.6,1],[83.18,1],[83.75,.86],[97,.8],[98.39,.8],[98.5,.88],[111.5,.78],[113.45,.78],[113.5,1]],My=128.52,gt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Lt=(n,e,t)=>n+(e-n)*t,We=n=>{const e=gt(n);return e*e*(3-2*e)},vi=(n,e,t)=>We((n-e)/t),on=(n,e,t)=>n<e?0:(1-gt((n-e)/t))**2;function Zt(n,e){if(n<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(n<e[t][0])return Lt(e[t-1][1],e[t][1],We((n-e[t-1][0])/(e[t][0]-e[t-1][0])));return e[e.length-1][1]}const Wd=n=>`./sounds/${n}.mp3`,ln=n=>10**(n/20),Ye=ny((n,{defineGraph:e})=>{const t=new gy(n),i=(I,W=.02,q=1)=>new my(n,{volume:Math.min(1,I),release:W,polyphony:q,steal:"none"}),s=i(ln(-4)),r=i(ln(-2)),a=i(1,.02,3),o=i(1),c=new GainNode(n,{gain:ln(15)}),l=Array.from({length:10},()=>i(ln(-8),.02,3)),h=Array.from({length:3},()=>i(ln(-10),1.5)),u=i(ln(-2.5)),d=(I,W)=>Array.from({length:I},()=>i(ln(W),.05,3)),f={knock:d(4,0),run:d(6,-1)},m={break:Array.from({length:6},()=>i(ln(-5),.05,2)),water:Array.from({length:8},()=>i(ln(-9),.05,2))},_=(I,W,q=.05)=>Array.from({length:I},()=>i(ln(W),q,3)),v={knock:_(8,-9),litter:_(5,-11),creak:_(6,-7),ripple:_(8,-9),swirl:_(5,-9),breath:_(5,-8),stone:_(8,-7)},g=i(0,.3),y=i(ln(-5),.5),M=i(ln(-9),.6),w=Array.from({length:6},()=>i(1,.35)),A=new AnalyserNode(n,{fftSize:1024}),S=i(1,.2),p=i(1,.2),x=i(1,.2),T=i(ln(-18),.2),E=i(ln(-12),.4);for(const I of[S,p,x,T,E])I.output.connect(n.destination);const C=i(1,2.5),P=new BiquadFilterNode(n,{type:"lowpass",frequency:1200,Q:0}),L=new BiquadFilterNode(n,{type:"lowshelf",frequency:170,gain:-6}),N=new BiquadFilterNode(n,{type:"peaking",frequency:520,Q:.8,gain:3}),U=new GainNode(n,{gain:0});C.output.connect(P).connect(L).connect(N).connect(U).connect(n.destination);for(const I of w)I.output.connect(A);A.connect(n.destination);const B=new BiquadFilterNode(n,{type:"lowpass",frequency:22e3,Q:0});t.output.connect(B).connect(n.destination);for(const I of[u,...Object.values(f).flat(),s,r,a,...l,...h,...Object.values(m).flat(),...Object.values(v).flat(),y,M,g])I.output.connect(n.destination);return o.output.connect(c).connect(n.destination),{song:t,pull:s,letGo:r,fly:a,roll:o,hits:l,hum:h,glass:m,hand:v,charge:y,field:M,rustle:g,voice:w,ear:A,skin:B,finale:u,blow:f,after:C,room:P,bed:U,plunge:S,weight:p,spray:x,under:T,rise:E}});let hc=null,fc=0;async function Sy(n){const{song:e,pull:t,letGo:i,fly:s,roll:r,hits:a,hum:o,glass:c,hand:l,charge:h,field:u,rustle:d}=Ye,f=[["bgm",_=>e.buffer=_],["mask_pull",_=>t.sound=_],["mask_release",_=>i.sound=_],["ball_fly2",_=>s.sound=_],["ball_roll",_=>r.sound=_],...a.map((_,v)=>[`collide/${v+1}`,g=>_.sound=g]),...o.map((_,v)=>[`light${v+1}`,g=>_.sound=g]),...Object.entries(c).flatMap(([_,v])=>v.map((g,y)=>[`glass/${_}${y+1}`,M=>g.sound=M])),...Object.entries(l).flatMap(([_,v])=>v.map((g,y)=>[`hand/${_}${y+1}`,M=>g.sound=M])),["glass/finale",_=>Ye.finale.sound=_],...Object.entries(Ye.blow).flatMap(([_,v])=>v.map((g,y)=>[`glass/${_}${y+1}`,M=>g.sound=M])),["after/hum",_=>Ye.after.sound=_],["water/splash",_=>Ye.plunge.sound=_],["water/weight",_=>Ye.weight.sound=_],["water/spray",_=>Ye.spray.sound=_],["water/below",_=>Ye.under.sound=_],["water/gather",_=>Ye.rise.sound=_],["hand/charge",_=>h.sound=_],["hand/field",_=>u.sound=_],["hand/rustle",_=>d.sound=_]];let m=0;await Promise.all(f.map(async([_,v])=>{try{v(await Hd(Ye.core.context,Wd(_)))}catch(g){if(_==="bgm")throw g;console.warn(`no sound for ${_}`,g)}n(++m,f.length)}))}const wy=2.6;function by(n,e){for(let t=0;t<e;t++)Hd(Ye.core.context,Wd(`voice/${n+1}-${t+1}`)).then(i=>Ye.voice[t].sound=i).catch(i=>console.warn(`no voice for line ${t+1}`,i))}function Ey(n,e=!1){if(!e)for(const t of Ye.voice)t.stopAll();Ye.voice[n]?.trigger()}function Ty(n,e,t){const{after:i,room:s,bed:r,core:a}=Ye,o=a.context.currentTime,c=i.sound;n&&c&&i.cells.activeVoices.value===0?i.trigger({loop:!0,loopStart:.5,loopEnd:c.duration-.5}):!n&&i.cells.activeVoices.value>0&&i.stopAll();const l=Math.min(1,t*3);r.gain.setTargetAtTime(n?(.68+.22*e)*(1-.45*l):0,o,n?l>.1?.25:1.1:.2),s.frequency.setTargetAtTime(1500*7**e,o,.9)}const Ay=n=>{const e=Ye.voice[n]?.sound;return e?e.duration-wy:3.4},qo=new Float32Array(1024);function Ry(){Ye.ear.getFloatTimeDomainData(qo);let n=0;for(const e of qo)n+=e*e;return Math.min(1,Math.sqrt(n/qo.length)*7)}async function qd(n=0,e=0){await Ye.core.resume(),Ye.song.stop();const t=Ye.core.context.currentTime+.03,i=Ye.song.params.volume;i.cancelScheduledValues(0),e?i.setValueAtTime(.03,t).linearRampToValueAtTime(.3,t+e*.5).linearRampToValueAtTime(1,t+e):i.setValueAtTime(1,t),n<My&&Ye.song.start(t,n),hc=t,fc=n}function Xd(){return hc===null?0:Math.max(fc,fc+Ye.core.time.heard-hc)}const $h=new Map;function St(n,e=1,t=0){let i=Math.floor(Math.random()*(n.length-1));i>=($h.get(n)??n.length)&&i++,$h.set(n,i),n[i].trigger({velocity:e,pitch:t})}function la(n){n.cells.activeVoices.value===0&&n.trigger()}const $t=`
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
`,li=`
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
`,Cy=`
vec3 paint(vec3 d) { // backlit: hot behind her, deep violet at the edge of the picture
  float k = max(dot(d, uBack), 0.), a = atan(d.x, -d.z + 1e-4);
  float veil = fbm(d * vec3(2.1, 1.2, 2.1) + vec3(0., -uWorldTime * .025, uWorldTime * .012) + .8 * fbm(d * 3.3 + 7.)); float smoke = .45 + 1.1 * smoothstep(.28, .74, veil);
  vec3 c = vec3(.016, .010, .050) + vec3(.075, .046, .190) * smoothstep(-.7, .9, d.y) * smoke;
  c += (vec3(.17, .115, .36) * pow(k, 4.) + vec3(.34, .26, .58) * pow(k, 16.) + vec3(.40, .34, .52) * pow(k, 70.)) * (.62 + .38 * smoke);
  float shaft = .5 + .5 * sin(a * 9. + sin(a * 4. + uWorldTime * .05) * 2.); c += vec3(.40, .31, .66) * pow(shaft, 3.) * smoothstep(.05, .95, d.y) * (.35 + .65 * k);
  return c;
}
`;function ui(n){let e=n;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Py=()=>new wr(1,32,20),Ly=Float32Array.from(Array.from({length:150},(n,e)=>{const t=1-(2*e+1)/150,i=Math.sqrt(1-t*t),s=e*2.39996323;return[Math.cos(s)*i,t,Math.sin(s)*i]}).flat()),Dy=12,Ny=9,Iy='600 %px "Gelasio", Georgia, serif',Xo="ABCDEFGHIJKLMNOPQRSTUVWXYZ,.:;?'-—",us=8,Xs=100,Qc=n=>Math.min(1,Math.max(0,n)),hs=n=>{const e=Qc(n);return e*e*(3-2*e)},Yh=(n,e)=>Math.max(Math.exp(-(((Math.abs(n+.42)-5.65)/2.9)**4)-((e-8.7)/1.5)**4),.8*Math.exp(-(((n+1.1)/4.3)**4)-((e+2.9)/1.9)**4));function Uy(n,e,t,i,s=4400){const r=document.createElement("canvas");r.width=256,r.height=366;const a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0,256,366);const o=a.getImageData(0,0,256,366).data,c=ui(41),l=t.length/3,h=new Float64Array(l+1),u=n,d=e;for(let v=0;v<l;v++){const[g,y,M]=[t[v*3]*3,t[v*3+1]*3,t[v*3+2]*3],w=d[g+2]>.18&&u[g+2]>0&&u[g+1]>-13;h[v+1]=h[v]+(w?Math.abs((u[y]-u[g])*(u[M+1]-u[g+1])-(u[y+1]-u[g+1])*(u[M]-u[g]))*(1+7*Yh((u[g]+u[y]+u[M])/3,(u[g+1]+u[y+1]+u[M+1])/3)):0)}const f=new Float32Array(s*3),m=new Float32Array(s),_=new Float32Array(s);for(let v=0,g=0;v<s&&g<s*40;g++){const y=c()*h[l];let M=0,w=l;for(;w-M>1;){const I=M+w>>1;h[I]<=y?M=I:w=I}const[A,S,p]=[t[M*3]*3,t[M*3+1]*3,t[M*3+2]*3];let x=c(),T=c();x+T>1&&(x=1-x,T=1-T);const E=[0,1,2].map(I=>u[A+I]+(u[S+I]-u[A+I])*x+(u[p+I]-u[A+I])*T),C=(Math.min(365,Math.max(0,Math.round((20-E[1])/40*366)))*256+Math.min(255,Math.max(0,Math.round((E[0]+14)/28*256))))*4,P=Math.abs(E[0]+.5)<11.5&&E[1]<17&&E[1]>-10,L=P?(.3*o[C]+.55*o[C+1]+.15*o[C+2])/255:.33,N=Yh(E[0],E[1]),U=N+(1-N)*(.34+.72*Math.max(0,-.3*d[A]+.34*d[A+1]+.89*d[A+2])),B=Qc((L*2.2-.26-.1*N)*U);c()>.05+.95*B||(f.set(E,v*3),_[v]=.95-.52*N+.25*B*(1-N),m[v++]=B)}return{at:f,light:m,size:_}}class Fy{constructor(e,t,i){this.heart=t,this.likeness=i;const s=document.createElement("canvas");s.width=s.height=1024;const r=s.getContext("2d"),a=1024/us,o=a*.7;r.font=Iy.replace("%",String(o));const c=y=>r.measureText(y).width/o,l=ui(5),h=3.05;this.lines=e.map((y,M)=>{const w=13+M*(e.length>4?3.9:5.2),A=new xt(new Fc(w-1.9,w+2.2,64),new Gf({side:Bt}));return A.visible=!1,{text:y,radius:w,mesh:A,caught:!1,since:0,open:0,near:0,angle:l()*6.28,way:(M%2?-1:1)*(.16-M*.012),tilt:.2,phase:M*.22}});let u=0;this.lines.forEach((y,M)=>{const w=c(y.text)+.02*y.text.length,A=Math.max(1,Math.floor(2*Math.PI*y.radius/h/(w+1.6))),S=2*Math.PI/A;u=Math.max(u,w);for(let p=0;p<A;p++){let x=0;for(const T of y.text){const E=c(T)+.02;T!==" "&&this.letters.push({line:M,copy:p,x:x+E/2-w/2,ring:p*S+(x+E/2)/(w+1.6)*S}),x+=E}}}),this.widest=u;const d=this.letters.length,f=this.n=Math.max(d,i.light.length+this.letters.filter(y=>y.copy===0).length),m=new Float32Array(f);this.at=new Float32Array(f*3),this.form=new Float32Array(f*3),this.seed=Float32Array.from({length:f*3},l);let _=0;for(const y of this.lines)for(let M=0;this.letters.filter(A=>A.line===this.lines.indexOf(y)&&A.copy===M).length;M++)for(const A of y.text)A!==" "&&(m[_++]=Math.max(0,Xo.indexOf(A)));for(;_<f;_++)m[_]=Math.floor(l()*26);r.textAlign="center",r.textBaseline="alphabetic",r.fillStyle="#fff";for(let y=0;y<Xo.length;y++)r.fillText(Xo[y],(y%us+.5)*a,(Math.floor(y/us)+.5)*a+o*.34);const v=new Vf(s);v.flipY=!1,v.anisotropy=4;const g=new bt;g.setAttribute("position",new Ke(this.at,3).setUsage(Aa)),g.setAttribute("aForm",new Ke(this.form,3).setUsage(Aa)),g.setAttribute("aSign",new Ke(m,1)),this.points=new Sr(g,new vt({transparent:!0,depthWrite:!1,blending:Ms,uniforms:{uSigns:{value:v},uPixel:{value:800}},vertexShader:`attribute vec3 aForm; attribute float aSign; uniform float uPixel; varying float vA, vTurn; varying vec2 vSign; void main() { vec4 mv = viewMatrix * vec4(position, 1.); gl_Position = aForm.z < .004 ? vec4(0., 0., 3., 1.) : projectionMatrix * mv; gl_PointSize = clamp(aForm.x * ${(1/.7).toFixed(3)} * uPixel / -mv.z, 2., 400.); vA = aForm.z; vTurn = aForm.y; vSign = vec2(mod(aSign, ${us}.), floor(aSign / ${us}.)); }`,fragmentShader:`varying float vA, vTurn; varying vec2 vSign; uniform sampler2D uSigns; void main() { vec2 q = vec2(gl_PointCoord.x - .5, .5 - gl_PointCoord.y); float c = cos(vTurn), s = sin(vTurn); q = vec2(q.x * c - q.y * s, q.x * s + q.y * c); if (max(abs(q.x), abs(q.y)) > .49) discard; vec2 u = (vSign + vec2(q.x, -q.y) + .5) / ${us}.; float core = texture2D(uSigns, u).r, glow = textureLod(uSigns, u, 3.2).r; gl_FragColor = vec4((vec3(1.12, 1., 1.55) * core + vec3(.40, .25, 1.1) * glow * .32) * vA, 1.); }`})),this.points.frustumCulled=!1,this.points.renderOrder=6}heart;likeness;points;lines;letters=[];n;at;form;seed;widest;whole=-1;said=0;face=0;over=null;fit=1;voice=0;say=()=>{};length=()=>3.4;get reading(){return this.whole>=0}get free(){return this.reading?[]:this.lines.filter(e=>!e.caught).map(e=>e.mesh)}spot(e,t=2.2){const i=this.lines[e];return new O(Math.cos(t)*i.radius,Math.sin(t)*i.radius,0).applyMatrix4(i.mesh.matrixWorld)}pin(e,t){const i=this.lines.findIndex(r=>r.mesh===e),s=this.lines[i];!s||s.caught||this.reading||(s.caught=!0,s.since=t,this.lines.every(r=>r.caught)?this.gather(t):this.say(i,!1))}gather(e){if(!this.reading){this.whole=e,this.said=0;for(const t of this.lines)t.caught=!1,t.since=e}}begins(e){let t=2.6;for(let i=0;i<e;i++)t+=this.length(i)+.75;return t}right=new O;up=new O;to=new O;m=new ht;update(e,t,i,s){const{right:r,up:a,to:o,m:c,lines:l,at:h,form:u,seed:d}=this,f=this.whole<0?-1:e-this.whole,m=l.length,_=this.begins(m)+Ny;if(f>_){this.whole=-1;for(const X of l)X.open=Math.min(X.open,1)}const v=this.whole>=0;v&&this.said<m&&f>=this.begins(this.said)&&this.say(this.said++,this.said>1),this.face=Math.min(1,Math.max(0,this.face+(v&&f<_-1.5?t/2.3:-t/1.8))),i.matrixWorld.extractBasis(r,a,o);const g=Math.tan(i.fov*Math.PI/360)*Xs,y=g*i.aspect,M=i.position,w=Math.min(2.9,y*1.8/this.widest),A=w*1.5,S=this.heart.clone().sub(M).normalize(),p=M.clone().addScaledVector(S,Xs/Math.max(.3,-S.dot(o))),x=this.fit=Math.min(1,y*(this.heart.distanceTo(M)/Xs)*.97/(l[m-1].radius+2));l.forEach((X,se)=>{X.caught&&e-X.since>Dy&&(X.caught=!1);const he=v?f>this.begins(se)-.5&&f<_:X.caught;X.open=Qc(X.open+(he?t/1.3:-t/1.6));const Le=!v&&!X.caught&&this.over===X.mesh;X.near+=((Le?1:0)-X.near)*(1-Math.exp(-t*7)),X.angle+=X.way*t*(1-.9*X.near);const $=X.tilt*Math.sin(e*.23+X.phase),ce=X.tilt*Math.cos(e*.19+X.phase*1.7),fe=o.clone().addScaledVector(r,$).addScaledVector(a,ce).normalize(),we=a.clone().cross(fe).normalize(),F=fe.clone().cross(we);X.mesh.matrixAutoUpdate=!1,c.makeBasis(we.multiplyScalar(x),F.multiplyScalar(x),fe).setPosition(this.heart),X.mesh.matrix.copy(c),X.mesh.matrixWorld.copy(c)});const T=.16*Math.sin(e*.4),E=Math.cos(T),C=Math.sin(T),P=g*1.02/40,L=new O,N=new O,U=new O,B=l.map(X=>{const se=new O,he=new O,Le=new O;return X.mesh.matrixWorld.extractBasis(se,he,Le),[se,he]}),I=Math.max(...l.map(X=>hs(X.open))),W=-g*.3;let q=0;for(let X=0;X<this.n;X++){const se=d[X*3],he=d[X*3+1],Le=d[X*3+2],$=this.letters[X],ce=$?.copy===0;let fe=.9,we=0,F=0;if($){const V=l[$.line],re=hs((e-Se.chamber-.9-$.line*.28-se*.4)/1.7),Q=Math.PI/2-V.angle-$.ring,j=5+(V.radius-5)*re,[me,de]=B[$.line],Pe=Math.cos(Q),be=Math.sin(Q);U.set(me.x*Pe+de.x*be,me.y*Pe+de.y*be,me.z*Pe+de.z*be),L.copy(this.heart).addScaledVector(U,j),we=Math.atan2(U.dot(r),U.dot(a)),fe=3.05*x,F=re*(.5+.1*Math.sin(e*.7+V.phase)+.75*V.near)*(1-.82*this.face),U.copy(L).sub(M),I>0&&U.dot(a)/Math.max(1,-U.dot(o))*Xs<W&&(F*=1-.88*I);const Xe=hs(V.open*1.5-.5*he);if(ce){const Ze=-g*.36-($.line+(6-m)*.35)*A;U.copy(M).addScaledVector(o,-Xs).addScaledVector(r,$.x*w).addScaledVector(a,Ze);const rt=Math.sin(Xe*Math.PI)*(4+7*Le);L.lerp(U,Xe).addScaledVector(a,rt*(se-.3)).addScaledVector(o,rt),we*=1-Xe,fe+=(w-fe)*Xe;const tt=v&&this.said-1===$.line?.5*this.voice+.25:V.caught?.4*this.voice:0;F+=(1+tt-F)*Xe}else F*=1-hs(V.open*2)}else{const V=se*6.283+e*(.02+.03*he),re=38+26*he**1.5;L.copy(this.heart).addScaledVector(r,Math.cos(V)*re).addScaledVector(a,Math.sin(V)*re*.92).addScaledVector(o,(Le-.5)*30),we=Le*6.28+e*.1*(he-.5),fe=.6+.9*Le,F=.07*hs((e-133-3*he)/3)*(.6+.4*Math.sin(e*.8+se*40))}if(!ce&&this.face>0){const V=q++%this.likeness.light.length,re=this.likeness.at,Q=re[V*3]+1,j=re[V*3+1]-3,me=re[V*3+2]-6,de=hs(this.face*1.7-.7*he),Pe=this.likeness.light[V];N.copy(p).addScaledVector(r,(Q*E+me*C)*P).addScaledVector(a,(j+.15*Math.sin(e*1.3))*P+g*.1).addScaledVector(o,(me*E-Q*C)*P);const be=Math.sin(de*Math.PI)*14;L.lerp(N,de).addScaledVector(r,be*(se-.5)).addScaledVector(o,be*Le),we+=((Le-.5)*.7-we%6.283)*de,fe+=(this.likeness.size[V]*P*1.2-fe)*de,F+=((.03+.46*Pe**1.6)*(.92+.1*Math.sin(e*3+se*50))*(1+.55*this.voice)-F)*de}else ce||q++;L.toArray(h,X*3),u[X*3]=fe,u[X*3+1]=we,u[X*3+2]=F}this.points.geometry.attributes.position.needsUpdate=this.points.geometry.attributes.aForm.needsUpdate=!0,this.points.material.uniforms.uPixel.value=s}}const Kh=[["IN EVERY AGE WE CARVED A FACE","TO HOLD THE THINGS WE CHOSE TO TRUST,","FROM PRIMAL ROOT TO POST-TECH GRACE —","SHE ROSE FROM US, RETURNS TO DUST.","AND IF YOU ASK WHAT FUTURES GLEAM:","ONLY THE SAME RETURNING DREAM."],["FROM PRIMAL ROOT TO POST-TECH LIGHT","WE SHAPED HER FACE TO LEAD OUR FLIGHT,","AND ALL THE FUTURES WE PURSUE","ARE VISIONS DREAMING US ANEW."],["WHAT COMES NEXT? THE STONE REPLIES:","ANOTHER FACE, ANOTHER RISE —","FOR EVERY AGE MUST DREAM HER TRUE,","THE OLDEST VISION, EVER NEW."]],Oy="https://www.facebook.com/events/1852794901530594/",$o=new O(400,280,400);class ky{group=new Mn;portrait;which=Math.floor(Math.random()*Kh.length);verse;near=!1;last=0;lamps=Array.from({length:12},()=>new lt);touches=Array.from({length:5},()=>new lt);marks=0;touch(e){this.touches[this.marks++%5].set(e.x,e.y,e.z,1)}wall;constructor(e,t,i,s){for(const a of[e,t])a.wrapS=a.wrapT=Vi,a.anisotropy=16;this.wall=new vt({uniforms:{uStone:{value:e},uSlope:{value:t},uLamps:{value:this.lamps},uTouch:{value:this.touches},uTime:{value:0},uShow:{value:1},uPoem:{value:0}},side:sn,vertexShader:"varying vec3 vP, vN; void main() { vP = position; vN = -normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vP, vN; uniform sampler2D uStone, uSlope; uniform vec4 uLamps[12], uTouch[5]; uniform float uTime, uShow, uPoem; ${$t}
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
          gl_FragColor = vec4(col * uShow, 1.); }`.replace("SIZE_","vec3(400., 280., 400.)")});const r=new xt(new Ps($o.x,$o.y,$o.z),this.wall);i.colorSpace=cn,this.portrait=new xt(new wr(8,64,48),new vt({uniforms:{uMap:{value:i},uTime:{value:0},uShow:{value:1},uSeen:{value:0}},vertexShader:"varying vec2 vUv; varying vec3 vN, vW; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec2 vUv; varying vec3 vN, vW; uniform sampler2D uMap; uniform float uTime, uShow, uSeen; ${$t} void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); float f = pow(1. - max(dot(n, v), 0.), 2.6); vec3 smoke = mix(vec3(.05, .03, .12), vec3(.42, .32, .80), smoothstep(.3, .75, fbm(n * 1.6 + vec3(0., -uTime * .12, uTime * .05)))); vec2 q = vUv + (n.xy - v.xy) * .035; vec3 pic = texture2D(uMap, q).rgb; pic = mix(vec3(dot(pic, vec3(.3, .6, .1))) * vec3(.92, .82, 1.18), pic, .55); vec3 c = mix(smoke, pic * .85, uSeen * smoothstep(.0, .35, uSeen + fbm(n * 3.) - .5)) * (1.15 - .35 * f) + vec3(.55, .40, 1.15) * f * 1.5; vec3 h = normalize(normalize(vec3(-.35, .86, .5)) + v); c += vec3(.8, .75, 1.) * pow(max(dot(n, h), 0.), 120.) * 1.2; gl_FragColor = vec4(c * uShow, 1.); }`})),this.portrait.position.set(0,52,0),this.verse=new Fy(Kh[this.which],this.portrait.position,s),this.group.add(r,this.portrait,this.verse.points,...this.verse.lines.map(a=>a.mesh)),this.group.visible=!1}update(e,t,i){const s=Math.min(.05,Math.max(0,e-this.last)),r=this.verse;this.last=e;for(const h of this.touches)h.w*=Math.exp(-1.5*s);r.update(e,s,t,i);const a=this.portrait.position.y,o=Math.min(1,Math.max(0,(e-Se.chamber-1)/2)),c=r.face;this.lamps[0].set(0,a,0,(1.75+.12*Math.sin(e*.8))*(1-.55*c));for(let h=1;h<12;h++){const u=h*2.4+e*.12,d=26+5*(h%4);this.lamps[h].set(Math.cos(u)*d,a-8+14*Math.sin(u*1.7),Math.sin(u)*d,o*(.2+.22*c*(1+r.voice)))}this.portrait.lookAt(t.position),this.portrait.rotateX(-.36),this.portrait.rotateY(-1.06+.1*Math.sin(e*.3)),this.wall.uniforms.uTime.value=e;const l=this.portrait.material.uniforms;l.uTime.value=e,l.uSeen.value+=((this.near||e>146?1:0)-l.uSeen.value)*Math.min(1,s*1.6),this.portrait.scale.setScalar(Math.max(.001,(1-c*1.6)*r.fit)),this.wall.uniforms.uShow.value=1-.62*c}}const $d=`
uniform vec4 uLaced[6], uOut[6];
attribute vec3 aRest; attribute vec4 aInfo;
attribute float aShard; uniform highp sampler2D uPieces; varying vec2 vShard; uniform float uLid, uTime, uPixel;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI;
${$t}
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
}`,zy=`
uniform float uSeam, uSea; uniform vec2 uRange;
const vec2 EYE_L = vec2(-6.2, 9.15), EYE_R = vec2(5.85, 8.75);
uniform vec4 uBass; uniform highp sampler2D uMap; varying vec2 vShard; uniform float uHeat, uShut, uLid, uCrack, uWhole; uniform float uMetal, uTime, uFlash, uAlpha, uCarved, uInner, uSeen, uField; uniform vec3 uHandLight; uniform vec2 uGaze; uniform vec3 uHandColor, uKey, uFill, uForestDim;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI; uniform float uWarm, uDusk, uSplit, uVein; uniform sampler2D uCap, uGrain, uCarve, uBehind, uSkin; uniform vec2 uScreen; uniform mat3 normalMatrix;
${$t}
${li}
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
}`,kt={uAir:{value:null},uHaze:{value:0},uWorldTime:{value:0},uBack:{value:new O(0,0,-1)},uNight:{value:0}};function By(){const n=e=>({value:e});return{...kt,uMetal:n(0),uTime:n(0),uFlash:n(0),uAlpha:n(1),uCarved:n(.5),uGaze:{value:new Fe},uCarve:{value:null},uSkin:{value:null},uInner:n(0),uSeen:n(1),uField:n(0),uPixel:n(.001),uLid:n(0),uShut:n(0),uHeat:n(0),uPieces:{value:null},uMap:{value:null},uWhole:n(1),uCap:{value:null},uWarm:n(0),uDusk:n(0),uVein:n(0),uSplit:n(1),uSeam:n(0),uSea:n(-999),uLaced:{value:Array.from({length:6},()=>new lt)},uOut:{value:Array.from({length:6},()=>new lt(1,0,0,2))},uGrain:{value:null},uCrack:n(0),uBass:{value:new lt},uBehind:{value:null},uScreen:{value:new Fe(1,1)},uHandLight:{value:new O(0,0,60)},uHandColor:{value:new Ve(0,0,0)},uKey:{value:new Ve(3.1,2.7,4.6)},uFill:{value:new Ve(.9,1,2.6)},uForestDim:{value:new Ve(1,1,1)}}}const Yo=0,ya=1,Zh=2,Jh=3;function Qh(...n){return Yd(n,By())}function Gy(n,...e){return e.map(t=>Yd([t],{...n.uniforms,uRange:{value:new Fe}},{RANGE:1})[0])}function Hy(n){return new vt({defines:{AGE:ya},uniforms:n.uniforms,transparent:!0,colorWrite:!1,depthFunc:hr,side:Bt,vertexShader:$d.replace(/}\s*$/," gl_Position.z = gl_Position.w * .999999; }"),fragmentShader:"void main() { gl_FragColor = vec4(0.); }"})}function Yd(n,e,t={}){return n.map(i=>new vt({defines:{AGE:i,...t},vertexShader:$d,fragmentShader:zy,uniforms:e,blending:gc,blendSrc:Sa,blendDst:ur,blendSrcAlpha:Sa,blendDstAlpha:ur,transparent:!0,depthWrite:!0,side:Bt}))}const zt=-35,Va=`
uniform float uNight;
vec3 night(vec3 d) { float k = max(dot(d, uBack), 0.), veil = .5 + .8 * air_(d).a; float h = exp(-abs(d.y - .02) * 9.); return vec3(.0025, .002, .007) + uNight * (vec3(.030, .023, .075) + vec3(.13, .10, .27) * pow(k, 10.)) * h * veil; }
vec3 deep(vec3 d) { float k = max(dot(d, uBack), 0.); return haze(d) * mix(vec3(.20, .17, .25), vec3(1.02, .98, 1.), smoothstep(.78, .995, k)); }
vec3 air(vec3 d) { return mix(night(d), deep(d), uHaze); }`,Kd=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};class Vy{pos=[];nor=[];uv=[];idx=[];stand=[];at=[0,0,0];tube(e,t,i,s,r){const a=this.pos.length/3,o=new O(1,0,.2);for(let c=0;c<=t;c++){const l=c/t,[h,u,d,f]=e(l),m=e(Math.max(0,l-.012)),_=e(l+.012),v=new O(_[0]-m[0],_[1]-m[1],_[2]-m[2]).normalize(),g=o.addScaledVector(v,-o.dot(v)).normalize(),y=v.clone().cross(g);for(let M=0;M<=i;M++){const w=M%i/i*Math.PI*2,A=f*(1+s*(Math.sin(w*2+l*9+r)*.5+Math.sin(w*3-l*15+r*2)*.35+Math.sin(l*40+r)*.2)),S=o.clone().multiplyScalar(Math.cos(w)).addScaledVector(y,Math.sin(w));this.pos.push(h+S.x*A,u+S.y*A,d+S.z*A),this.nor.push(S.x,S.y,S.z),this.uv.push(M/i*Math.max(1,Math.round(f/3.2)),c/t*11+r),this.stand.push(...this.at)}}for(let c=0;c<t;c++)for(let l=0;l<i;l++){const h=a+c*(i+1)+l,u=h+i+1;this.idx.push(h,h+1,u,u,h+1,u+1)}}parts=[];sorted(){return this.parts.map(([t,i],s)=>({far:i,own:this.idx.slice(t,this.parts[s+1]?.[0])})).sort((t,i)=>t.far-i.far).flatMap(t=>t.own)}done(){const e=new bt;return e.setAttribute("position",new ct(this.pos,3)),e.setAttribute("normal",new ct(this.nor,3)),e.setAttribute("uv",new ct(this.uv,2)),e.setAttribute("aStand",new ct(this.stand,3)),e.setIndex(this.sorted()),e.computeVertexNormals(),e}}function*Wy(){const n=new Vy,e=Kd(7),t=function*(i,s,r){const a=Math.hypot(i,s-110),o=a>420,c=Math.sign(i),l=26,h=(e()-.5)*2.4;n.at=[i,s,r+24],n.parts.push([n.idx.length,a]);for(let u=0;u<l;u++){const d=u/l*6.283+e()*.5,f=u%5===0?.25:1,m=r*(.09+.17*e()**1.5),_=e()*6,v=e()*6,g=e(),y=330+90*e(),M=.8+.5*e(),w=e()**2;yield,n.tube(A=>{const S=zt-14+y*A**2.1,p=Math.max(0,S-zt),x=1+(.9+1.3*w)*M*Math.exp(-p/19)+.5*Math.exp(-p/90),T=Math.max(0,p-110)/200,E=d+h*A+.4*Math.sin(A*7+_),C=r*.62*f*x*(1+.9*T*T);return[i+Math.cos(E)*C+5*Math.sin(p*.02+v)-c*T*T*(30+60*g),S,s+Math.sin(E)*C+5*Math.sin(p*.017+_),m*(1-.45*A)*(1+.25*Math.exp(-p/30))]},o?30:46,o?6:8,.13,u*1.7+i)}for(let u=0;u<9;u++){const d=i-c*r*(.4+2.2*e()),f=s+(e()-.5)*r*5,m=.5+1.3*e()*e(),_=e()*6,v=e()<.6?zt-4:zt+20+90*e();n.at=[d,f,24],n.tube(g=>{const y=v+(300-v)*g;return[d+3*Math.sin(y*.03+_),y,f+3*Math.cos(y*.024+_),m*(.7+.8*g)]},26,5,.1,u)}};for(let i=0;i<9;i++)for(const s of[-1,1]){const r=300-i*122+(e()-.5)*46;yield*t(s*(128+e()*26+Math.max(0,i-5)*-7),r,25+12*e()),i>1&&(yield*t(s*(250+e()*90),r-60,32+14*e()))}return yield,n.done()}const Ko=640;function jh(n){const e=new bt,t=new Float32Array(Ko*4*4),i=Kd(3),s=new Float32Array(Ko*4);for(let o=0;o<t.length;o++)t[o]=i();for(let o=0;o<s.length;o++)s[o]=o%4;e.setAttribute("position",new Ke(new Float32Array(Ko*12),3)),e.setAttribute("aSeed",new Ke(t,4)),e.setAttribute("aWho",new Ke(s,1));const r=new vt({transparent:!0,depthWrite:!1,uniforms:{...kt,uTime:{value:0},uPixel:{value:800},uDrop:{value:Array.from({length:4},()=>new lt(0,0,-99,0))}},vertexShader:`attribute vec4 aSeed; attribute float aWho; uniform float uTime, uPixel; uniform vec4 uDrop[4]; varying float vA; void main() {${n?" vec4 d = uDrop[int(aWho + .5)]; float e = uTime - d.z - aSeed.w * .10, f = abs(d.w), s_ = sign(d.w); vec3 v = vec3(s_ * (16. + 44. * aSeed.x * aSeed.x), 20. * (aSeed.y - .25), 30. * (aSeed.z - .4)) * (.5 + .7 * f); vec3 p = vec3(d.x + s_ * 7. + 5. * (aSeed.w - .5), d.y + (aSeed.y - .45) * 40., 2. + 10. * aSeed.z) + v * (e + .02) - vec3(0., 26. * e * e, 0.); vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = (.20 + .95 * pow(fract(aSeed.x * 17.3 + aSeed.y * 5.), 6.)) * step(fract(aSeed.z * 31.), .22 + .4 * f); gl_PointSize = clamp(s * uPixel / -mv.z, 0., 14.); vA = step(0., e) * step(LEVEL_, p.y) * step(.02, f) * step(.01, s) * smoothstep(1.7, 1.2, e) * clamp(s * uPixel / -mv.z, .25, 1.); } void unused() {".replace("LEVEL_",zt.toFixed(1)):""} vec4 d = uDrop[int(aWho + .5)]; float e = uTime - d.z - aSeed.w * .07, a = aSeed.x * 6.2832, pow_ = d.w * (.45 + .75 * aSeed.y * aSeed.y); vec3 v = vec3(cos(a) * (9. + 13. * aSeed.z), 52. * (.35 + .65 * aSeed.w), sin(a) * (9. + 13. * aSeed.z)) * pow_; vec3 p = vec3(d.x, ${zt.toFixed(1)}, d.y) + vec3(cos(a), 0., sin(a)) * (4. + 5. * d.w) + v * e - vec3(0., 34. * e * e, 0.); vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = (.22 + 1.15 * pow(aSeed.z, 4.)); gl_PointSize = clamp(s * uPixel / -mv.z, 1., 14.); vA = step(0., e) * step(${zt.toFixed(1)}, p.y) * step(.02, d.w) * clamp(s * uPixel / -mv.z, .25, 1.); }`,fragmentShader:`varying float vA; ${$t} ${li} ${Va} void main() { vec2 q = (gl_PointCoord - .5) * 2.; float r = dot(q, q); if (r > 1. || vA < .01) discard; vec3 n = vec3(q.x, -q.y, sqrt(1. - r)); float k = pow(max(dot(n, normalize(vec3(-.5, .7, .5))), 0.), 12.); vec3 c = mix(vec3(.05, .04, .11), vec3(.55, .45, .85), pow(1. - n.z, 1.5)) * (.6 + .8 * uHaze) + vec3(2.6, 2.4, 3.2) * k; gl_FragColor = vec4(c, vA * smoothstep(1., .8, r)); }`}),a=new Sr(e,r);return a.frustumCulled=!1,a.renderOrder=5,a}class qy{drops=jh(!1);crown=new xt(new Nc(1,1,1,144,20,!0).translate(0,.5,0),new vt({transparent:!0,depthWrite:!1,side:Bt,uniforms:{...kt,uE:{value:-1}},vertexShader:`uniform float uE; varying vec3 vW; varying float vH, vEdge; ${$t} vec3 at(float a, float h) { float k = clamp(uE / .62, 0., 1.), up = sin(3.1416 * pow(k, .62)), n = .45 + .9 * vnoise(vec3(cos(a) * 3.2, sin(a) * 3.2, 2.)) + .45 * vnoise(vec3(cos(a) * 11., sin(a) * 11., uE * 3.)), H = 23. * up * n, r = 13. + 26. * uE + h * h * (5. + 11. * k); return vec3(cos(a) * r, ${zt.toFixed(1)} - .5 + H * h, sin(a) * r - 4.); }
      void main() { float a = atan(position.z, position.x); vec3 p = at(a, position.y); vW = p; vH = position.y; vEdge = vnoise(vec3(cos(a) * 14., sin(a) * 14., position.y * 5. - uE * 9.)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform float uE; varying vec3 vW; varying float vH, vEdge; ${$t} ${li} void main() { float k = clamp(uE / .62, 0., 1.); if (vEdge < smoothstep(.45, 1., vH) * .62 + k * k * .75 - .12) discard; vec3 v = normalize(cameraPosition - vW), n = normalize(cross(dFdx(vW), dFdy(vW))); if (dot(n, v) < 0.) n = -n; n = normalize(n + .55 * (vec3(vnoise(vW * .5), vnoise(vW * .5 + 9.), vnoise(vW * .5 + 17.)) - .5)); float f = .06 + .94 * pow(1. - max(dot(n, v), 0.), 4.); vec3 c = world(reflect(-v, n), .06) * (.25 + f) + vec3(1.8, 1.6, 2.4) * pow(max(dot(n, normalize(normalize(vec3(-.5, .7, .5)) + v)), 0.), 40.) * .6 + vec3(.20, .15, .36) * .5; gl_FragColor = vec4(c, (.30 + .55 * f + .25 * vH) * (1. - k * .6)); }`}));spray=jh(!0);plain=!1;group=new Mn;water;giants;mirror=new Qt(4,4,{type:fn,samples:2});eye=new _n;constructor(e,t,i){this.giants=new xt(i,new vt({side:Bt,uniforms:{...kt,uMap:{value:e},uSlope:{value:t}},vertexShader:"attribute vec3 aStand; varying vec3 vW, vN; varying vec2 vUv; varying float vClear; void main() { vec2 a = cameraPosition.xz, d = -a; float l = length(d), k = dot(aStand.xy - a, d) / (l * l); vClear = k > 1. - 30. / l || k < -.2 ? 99. : length(aStand.xy - a - d * max(k, 0.)) - aStand.z; /* whole roots give way when they come between the lens and her */ vW = position; vN = normal; vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vW, vN; varying vec2 vUv; uniform sampler2D uMap, uSlope; varying float vClear; ${$t} ${li} ${Va}
        void main() {
          vec3 V = vW - cameraPosition; float dist = length(V); V /= dist; if (dist < 90. && vnoise(vW * .16) > (dist - 28.) / 62.) discard; if (vClear < 5. && vClear < 5. * vnoise(vW * .16)) discard; vec3 n = normalize(vN); if (dot(n, V) > 0.) n = -n;
          vec3 dx = dFdx(vW), dy = dFdy(vW); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 a = cross(dy, n), b = cross(n, dx), T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float q = max(dot(T, T), dot(B, B)); vec3 s = texture2D(uSlope, vUv).xyz * 2. - 1.; if (q > 1e-14) n = normalize(n + (T * s.x + B * s.y) * inversesqrt(q) * 2.6 * (1. - smoothstep(250., 700., dist)));
          vec3 al = pow(texture2D(uMap, vUv).rgb, vec3(1.6)); al = mix(vec3(dot(al, vec3(.33))), al, .4) * 1.25; float h = vW.y - (${zt.toFixed(1)}); float wet = exp(-max(h, 0.) / 13.); al *= mix(1., .35, wet); float ao = mix(.45, 1., smoothstep(0., 60., h)) * mix(1., .55 + .45 * smoothstep(-.4, .6, n.y + dot(n, -V)), .8);
          float day = uHaze, rim = pow(1. - max(dot(n, -V), 0.), 2.6);
          vec3 back = normalize(vec3(uBack.x, .25, uBack.z)); float graze = pow(max(dot(n, back) * .5 + .5, 0.), 3.);
          vec3 key = normalize(vec3(-.55, .75, .35)); vec3 L = mix(vec3(.10, .085, .21), vec3(.36, .27, .74), day) * (.35 + .65 * n.y * .5 + .3) + mix(vec3(.60, .54, 1.05), vec3(1.0, .82, 1.55), day) * max(dot(n, key), 0.) * .8 + vec3(1.1, .85, 1.9) * graze * mix(.5, 1.2, day);
          vec3 c = al * L * ao + (rim * .20 + pow(max(dot(reflect(V, n), back), 0.), mix(14., 40., wet)) * (.10 + .5 * wet)) * mix(vec3(.18, .15, .36), vec3(.75, .6, 1.25), day) * ao;
          float f = 1. - exp(-pow(dist / mix(620., 640., uHaze), 1.6)); f = max(f, (1. - exp(-dist / 260.)) * exp(-max(h, 0.) / 20.) * .42); // mist lies on the water
          gl_FragColor = vec4(mix(c, air(normalize(vec3(V.x, V.y, V.z))), clamp(f, 0., 1.)), 1.); }`})),this.giants.frustumCulled=!1;const s=new Dc(1500,96);s.rotateX(-Math.PI/2),this.water=new xt(s,new vt({side:Bt,uniforms:{...kt,uMirror:{value:this.mirror.texture},uMat:{value:new ht},uDrop:{value:Array.from({length:8},()=>new lt(0,0,-99,0))},uTime:{value:0},uStill:{value:0},uDeep:{value:0}},vertexShader:"varying vec3 vW; varying vec4 vM; uniform mat4 uMat; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vM = uMat * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW; varying vec4 vM; uniform sampler2D uMirror; uniform vec4 uDrop[8]; uniform float uTime, uStill, uDeep; ${$t} ${li} ${Va}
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
          float f = 1. - exp(-pow(dist / 900., 2.4)); vec3 hd = normalize(vec3(V.x, max(V.y, 0.) + .004, V.z)); gl_FragColor = vec4(mix(c, air(hd), clamp(f, 0., 1.)), 1.); }`})),this.water.position.y=zt,this.water.renderOrder=-4,this.water.frustumCulled=!1,this.crown.frustumCulled=!1,this.crown.visible=!1,this.crown.renderOrder=4,this.group.add(this.crown),this.group.add(this.drops,this.spray,this.water,this.giants)}touches=[];touch(e,t,i,s){this.touches.push([e,s,t,i]),this.touches.length>10&&this.touches.shift()}resize(e,t){const i=this.plain?.28:.5;this.mirror.setSize(Math.ceil(e*i),Math.ceil(t*i))}reflect(e){const t=this.eye;t.position.copy(e.position),t.position.y=2*zt-t.position.y;const i=new O(0,0,-1).applyQuaternion(e.quaternion),s=new O(0,1,0).applyQuaternion(e.quaternion);i.y*=-1,s.y*=-1,t.up.copy(s),t.lookAt(t.position.clone().add(i)),t.updateMatrixWorld(),t.projectionMatrix.copy(e.projectionMatrix),t.near=e.near,t.far=e.far,this.water.material.uniforms.uMat.value.copy(t.projectionMatrix).multiply(t.matrixWorldInverse);const r=new Dn(new O(0,1,0),-zt+.05).applyMatrix4(t.matrixWorldInverse),a=new lt(r.normal.x,r.normal.y,r.normal.z,r.constant),o=t.projectionMatrix.elements,c=new lt((Math.sign(a.x)+o[8])/o[0],(Math.sign(a.y)+o[9])/o[5],-1,(1+o[10])/o[14]);a.multiplyScalar(2/a.dot(c)),o[2]=a.x,o[6]=a.y,o[10]=a.z+1,o[14]=a.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}set(e,t,i,s,r){const a=this.water.material.uniforms,o=[];for(const[f,m,_,v]of r)o.push([f,.1+.1*v,m,_]);o.push(...this.touches),a.uTime.value=e;for(let f=25;f<34;f++)(f<26||f>29)&&o.push([.07+f*480/127,.42,0]);for(const f of i)o.push([f[0]+.06,.45+.6*Math.abs(f[1]),f[2]??13*f[1]]);const c=this.drops.material.uniforms,l=i.filter(f=>f[0]+.05<=e&&e-f[0]<3).slice(-4);c.uTime.value=e,c.uPixel.value=t,c.uDrop.value.forEach((f,m)=>{const _=l[m];_?f.set(_[2]??13*_[1],0,_[0]+.05,.35+.75*Math.abs(_[1])):f.set(0,0,-99,0)});const h=this.spray.material.uniforms,u=s.filter(f=>f.at<=e&&e-f.at<2.2).slice(-4);h.uTime.value=e,h.uPixel.value=t,h.uDrop.value.forEach((f,m)=>{const _=u[m];_?f.set(_.x*.4,1+_.y,_.at,_.force):f.set(0,0,-99,0)});const d=o.filter(f=>f[0]<=e&&e-f[0]<9).sort((f,m)=>m[0]-f[0]).slice(0,8);a.uDrop.value.forEach((f,m)=>{const _=d[m];_?f.set(_[2],_[3]??0,_[0],_[1]):f.set(0,0,-99,0)})}}function Xy(n,e){const t=new Fe(0,0),i=new Am,s=new Dn,r=new O,a=new ht,o=new Map;let c=!1,l=!1,h=0,u=!1,d=!1,f=0,m=0;const _=b=>{t.set(b.clientX/innerWidth*2-1,-(b.clientY/innerHeight)*2+1),i.setFromCamera(t,n.camera)},v=()=>n.time<Se.soften,g=()=>n.time>=Se.soften&&n.time<Se.glass,y=()=>n.time>=Se.chamber,{pull:M,letGo:w,fly:A,hum:S,hits:p,roll:x,glass:T,hand:E,field:C,rustle:P}=Ye,{skin:L,blow:N}=Ye;let U=0,B=-1,I=0,W=0,q=0,X=-9;const se=()=>{const b=n.camera.position.clone().sub(n.mask.position).normalize();if(s.setFromNormalAndCoplanarPoint(b,n.mask.position.clone().addScaledVector(b,10)),!l){a.copy(n.mask.matrixWorld).invert();const k=i.ray.intersectPlane(s,r)!==null&&n.springs.unhook(r.clone().applyMatrix4(a),7),te=k?null:n.meets(i);if(!te&&!k)return;l=!0,te&&n.springs.grab(te.clone().applyMatrix4(a)),la(M),U=0,e.style.cursor="grabbing"}if(i.ray.intersectPlane(s,r)){const k=n.springs.grip,te=Math.hypot(r.x-n.mask.position.x-k.x,r.y-n.mask.position.y-k.y),ee=gt((te-10)/20);s.setFromNormalAndCoplanarPoint(b,n.mask.position.clone().addScaledVector(b,10+26*ee*ee*(3-2*ee)))}i.ray.intersectPlane(s,r)&&n.springs.drag(r.clone().applyMatrix4(a.copy(n.mask.matrixWorld).invert()));{const k=[.5,.75,.95].filter(te=>n.springs.tension>te).length;k>U&&(M.stopAll(),M.trigger({velocity:.55+.12*k,pitch:2*k-3}),St(E.creak,.25+.15*k,-9+k)),U=k}},he=()=>{if(l){const b=n.springs,k=b.grip.x+b.lean.x,te=b.grip.y+b.lean.y,ee=h<6&&b.hooks.length>0;M.stopAll(),g()&&b.hooks.length<6&&((k+.4)/17)**2+((te-3.4)/33)**2>1&&b.tension>.3?(b.hang(),St(E.litter,.7,-2),St(E.creak,.45,3),n.forest.brush(i.ray.direction,F.set(-b.lean.x,-b.lean.y).normalize().multiplyScalar(5),n.time,!1)):(b.release(),ee?(B=.15,n.vines.loosen(),St(E.creak,.6,5)):la(w))}l=c=!1,e.style.cursor=""},Le=b=>{n.swarm.scatter(b),A.trigger()},$=()=>n.time>=Se.handLight&&n.time<Se.flake+2.6,ce=()=>{const b=n.meets(i);if(b&&(a.copy(n.mask.matrixWorld).invert(),n.shell.strike(b.applyMatrix4(a),i.ray.direction.clone().transformDirection(a))&&n.shell.burstAt<0)){const k=n.shell.strained,te=Math.random()-.5;St(N.knock,.8+.2*k,2*te),St(N.run,.35+.65*k,1.5*te)}},fe=new Fe,we=new Fe,F=new Fe,V=new O,re=new Dn(new O(0,1,0),-zt),Q=new Ei(new O(-200,-140,-200),new O(200,140,200));let j=0,me=-9,de=0,Pe=0,be=0,Xe=0,Ze=0,rt=0,tt=0,pt=0;const ut=(b,k)=>j-b>k,Et=()=>n.time>=Se.glass+1&&n.time<Se.chamber,G=b=>{F.set((t.x-fe.x)*n.camera.aspect,t.y-fe.y);const k=F.length();if(k<b)return null;const te=k/Math.max(.016,j-de);return fe.copy(t),de=j,te},_e=()=>{if(!ut(Pe,.2))return;const b=G(.05);if(b===null||b<.2)return;const k=Math.min(1,b/3);if(Pe=j,g()){n.forest.brush(i.ray.direction,F.normalize().multiplyScalar(1.4+2.2*k),n.time,!1),k>.15&&ut(be,1.5+Math.random())&&(be=j,St(E.creak,.35+.5*k,-11+4*Math.random())),ut(pt,5)&&(pt=j,St(E.breath,.55,-7+2*Math.random()));return}n.forest.brush(i.ray.direction,F.normalize().multiplyScalar(2.5+9*k),n.time),k>.3&&ut(Xe,.45+.5*Math.random())&&(Xe=j,St(E.knock,.3+.7*k,-3+5*Math.random())),k>.45&&ut(be,2.6)&&(be=j,St(E.creak,.3+.5*k,-3+4*Math.random())),k>.5&&ut(Ze,1.8)&&(Ze=j,St(E.litter,.4+.6*k,-2+4*Math.random()))},Oe=(b,k=0)=>{!i.ray.intersectPlane(re,V)||V.length()>420||(n.lake.touch(n.time,V.x,V.z,b),b>.3&&n.breakImage(),k>2.4&&ut(be,.7)?(be=Pe=j,St(E.swirl,Math.min(1,k/6))):ut(Pe,.13)&&(Pe=j,St(E.ripple,Math.min(1,.35+b),-4+8*Math.random())))},nt=()=>{G(.09)===null||!i.ray.intersectBox(Q,V)||(n.chamber.touch(V),ut(Pe,.24)&&(Pe=j,St(E.stone,.2+.2*Math.random(),-4+5*Math.random())))};e.addEventListener("pointerdown",b=>{if(e.setPointerCapture(b.pointerId),o.set(b.pointerId,{x:b.clientX,y:b.clientY}),_(b),n.handSeen=Math.max(n.handSeen,.5),h=0,o.size===2){const[k,te]=[...o.values()];m=Math.hypot(k.x-te.x,k.y-te.y),he();return}b.button===0&&(c=!0,g()?se():$()&&n.meets(i)?ce():Et()?Oe(.55):v()&&(q=b.timeStamp))}),e.addEventListener("pointermove",b=>{const k=o.get(b.pointerId),te=k?b.clientX-k.x:0,ee=k?b.clientY-k.y:0;if(k&&(k.x=b.clientX,k.y=b.clientY,h+=Math.abs(te)+Math.abs(ee)),o.size===2){const[pe,ve]=[...o.values()],ne=Math.hypot(pe.x-ve.x,pe.y-ve.y);yt((ne-m)*.006),m=ne;return}_(b),u=!0,c&&y()&&(n.look.angle-=te*.0042,n.look.tilt=gt(n.look.tilt+ee*.0035,-1.25,1.25))});const ue=b=>{if(o.delete(b.pointerId),c&&v()&&tt<.2&&b.timeStamp-q<220&&b.type==="pointerup"&&(Le(b.timeStamp-X<420),X=b.timeStamp),c&&y()&&h<6){const k=i.intersectObjects(n.chamber.verse.free,!1)[0];k?n.chamber.verse.pin(k.object,n.time):i.intersectObject(n.chamber.portrait,!1)[0]&&window.open(Oy,"_blank","noopener")}he()};e.addEventListener("pointerup",ue),e.addEventListener("pointercancel",ue),e.addEventListener("pointerleave",()=>{u=!1,c||(d=!1)});const yt=b=>{y()?n.look.far=gt(n.look.far*(1-b*.6),24,150):n.lean=gt(n.lean+b*.35)};e.addEventListener("wheel",b=>{b.preventDefault(),yt(-Math.sign(b.deltaY)*Math.min(.3,Math.abs(b.deltaY)*.0022))},{passive:!1}),window.addEventListener("keydown",b=>{b.key==="ArrowLeft"&&(n.turn=-1),b.key==="ArrowRight"&&(n.turn=1)});let ze=0;n.swarm.onHit=b=>{const k=performance.now();if(b<.16||k-ze<55+90*(1-b))return;ze=k,p[Math.floor(Math.random()*p.length)].trigger({velocity:.35+.65*b})},n.vines.onTight=()=>{St(E.creak,.9,-7),St(E.knock,.45,-9)},n.onDip=()=>{Ye.weight.trigger(),Ye.plunge.trigger(),Ye.spray.trigger(),setTimeout(()=>Ye.under.trigger(),320)},n.onGather=()=>Ye.rise.trigger(),n.onWin=(b,k)=>{const te=k?.9:.4;b===0?(St(E.stone,te,-8),St(E.knock,.6*te,-8)):b===2?(w.stopAll(),w.trigger({velocity:.55*te,pitch:-4})):St(E.breath,te,0)},n.swarm.onRoll=()=>la(x),n.swarm.magnet.onPluck=b=>{const k=performance.now();k-W<45||(W=k,p[Math.floor(Math.random()*p.length)].trigger({velocity:.22,pitch:5+Math.min(9,b*.2)}))};let Ge=0;n.swarm.magnet.onHome=(b,k,te)=>{{const ee=performance.now();b>.35&&ee-Ge>110&&(Ge=ee,St(E.knock,.5+.5*b,-11))}n.struck=Math.min(1,n.struck+.12*b),n.shove(-k*.12*b,-(te-3)*.04*b,-5.5*b)},n.shell.onBurst=()=>{St(N.run,1,5),Ye.finale.trigger()},n.shell.onBreak=b=>{b&&St(T.break,Math.min(1,.45+b*.08))},n.chamber.verse.say=Ey,n.chamber.verse.length=Ay;let D=0;return n.shell.onSplash=b=>{const k=performance.now();k-D<70||(D=k,St(T.water,Math.min(1,.35+b*.12)))},b=>{if(i.setFromCamera(t,n.camera),j+=b,u?me=j:j-me>.15&&(fe.copy(t),de=j),c&&g()?se():l&&he(),n.springs.hooks.length&&n.time>=Se.surge&&B<0&&(B=.1,n.vines.loosen()),B>=0&&(B-=b)<0){const Z=n.springs,le=Z.hooks.length;Z.drop()?(w.stopAll(),w.trigger({velocity:le===1?1:.6,pitch:le===1?-8:le-5}),le===1&&St(E.knock,.8,-14),n.shove(0,0,le===1?-26:-9),B=le>1?.09:-1):B=-1}{const Z=n.springs,le=n.shell.burstAt<0?9:n.time-n.shell.burstAt,Ce=g()?Math.min(1,(l?Z.tension:0)+.38*Z.hung):le<.98?.85:.8*n.sunk;I+=(Ce-I)*(1-Math.exp(-b*(Ce>I?9:30))),L.frequency.setTargetAtTime(22e3*.016**I,Ye.core.context.currentTime,.012),L.Q.setTargetAtTime(9*I,Ye.core.context.currentTime,.012)}s.setFromNormalAndCoplanarPoint(n.camera.getWorldDirection(new O).negate(),n.camera.position.clone().setLength(30)),i.ray.intersectPlane(s,r)&&n.hand.lerp(r,1-Math.exp(-b*9)),n.handSeen+=((u||c?1:.25)-n.handSeen)*(1-Math.exp(-b*2.5)),n.company=c||j-me<5,tt=c&&v()?tt+b:0;const k=n.swarm.magnet.hand,te=k.on;k.on=tt>.2,k.on?(a.copy(n.mask.matrixWorld).invert(),s.setFromNormalAndCoplanarPoint(new O(0,0,1),new O(0,0,22)),i.ray.intersectPlane(s,r)&&(V.copy(r).applyMatrix4(a),k.x=V.x,k.y=V.y,k.z=V.z),te||C.trigger({loop:!0,loopStart:.5,loopEnd:4.5})):C.cells.activeVoices.value>0&&C.stopAll(),rt+=(Math.hypot((t.x-we.x)*n.camera.aspect,t.y-we.y)/Math.max(b,.004)-rt)*(1-Math.exp(-b*10)),we.copy(t),u||n.time>=Se.surge?n.among=n.time>1&&n.time<Se.surge&&!l&&!k.on&&n.meets(i)===null:j-me>2.5&&(n.among=!1);const ee=n.among?Math.min(1,rt/2.4)**.8:0,pe=P.params.volume;if(pe.value+=(.62*ee-pe.value)*(1-Math.exp(-b*(ee>pe.value?14:3.5))),ee>.03&&P.cells.activeVoices.value===0?P.trigger({loop:!0,loopStart:.5,loopEnd:5.1,offset:.5+4*Math.random()}):pe.value<.002&&P.cells.activeVoices.value>0&&P.stopAll(),u&&n.among)_e();else if(u&&Et()&&!($()&&d)){const Z=G(.06);Z!==null&&Z>.2&&Oe(Math.min(.3,.07+.05*Z),Z)}n.time>Se.flake+2.6&&n.time<Se.turn&&n.company&&ut(pt,3.6)&&(V.copy(n.face.position).project(n.camera),Math.hypot((V.x-t.x)*n.camera.aspect,V.y-t.y)<.55&&(pt=j,St(E.breath,.9)));const ve=n.time>=Se.handLight&&n.time<Se.shake;$()&&u&&(d=n.meets(i)!==null),ve&&u&&d?la(S[f]):S[f].cells.activeVoices.value>0&&(!ve||!u||!d)&&(S[f].stopAll(),f=(f+1)%S.length),v()&&!c?u&&(e.style.cursor=n.meets(i)?"grab":""):v()?e.style.cursor=k.on?"grabbing":"":g()&&u&&!c?e.style.cursor=n.meets(i)?"grab":"":$()?u&&(e.style.cursor=d?"pointer":""):!g()&&!y()&&!c&&(e.style.cursor="");const ne=u;u=!1;{const Z=n.chamber.verse;Ty(n.time>Se.turn,n.time<Se.chamber?0:Math.max(Z.face,1-Z.free.length/Z.lines.length),Z.voice)}if(y()){const Z=!c&&i.intersectObject(n.chamber.portrait,!1).length>0;n.chamber.near=Z,ne&&!Z&&!c&&nt(),n.chamber.verse.voice+=(Ry()-n.chamber.verse.voice)*(1-Math.exp(-b*16)),n.chamber.verse.over=Z||c?null:i.intersectObjects(n.chamber.verse.free,!1)[0]?.object??null,e.style.cursor=Z||n.chamber.verse.over?"pointer":c?"grabbing":"grab";const le=n.look,Ce=n.turn;le.speed=Z?Math.min(46,le.speed+b*14):le.speed+(.8-le.speed)*(1-Math.exp(-b*2.2)),n.chamber.verse.reading&&(le.speed*=Math.exp(-b*4)),c||(le.angle-=le.speed*Ce*b*(n.chamber.verse.reading?.01:.105)),le.speed>30&&n.chamber.verse.gather(n.time)}}}class $y{root=document.querySelector("#opening");seed;grown=0;near=!1;holding=!1;leaving=!1;onHold=()=>{};onTouch=()=>{};early=!1;open=!1;hand={x:0,y:0};constructor(){this.root.addEventListener("pointermove",e=>{this.hand.x=e.clientX/innerWidth*2-1,this.hand.y=1-e.clientY/innerHeight*2}),this.seed=this.root.querySelector("button"),this.root.addEventListener("pointerdown",e=>{e.button!==0||this.leaving||(this.onTouch(),this.open||(this.early=!0,this.root.classList.add("early")))});for(const[e,t]of[["pointerenter","pointerleave"],["focus","blur"]])this.seed.addEventListener(e,()=>this.near=!0),this.seed.addEventListener(t,()=>this.near=!1)}progress(e){this.grown=Math.max(this.grown,Math.min(1,e));const t=Math.floor(this.grown*100),i=this.root.querySelector(".ring");i.style.setProperty("--done",String(100-this.grown*100)),i.setAttribute("aria-valuenow",String(t)),this.root.querySelector(".wait span").textContent=`${t}%`}say(e){this.root.querySelector(".hint").textContent=e}ready(){return this.root.classList.add("ready"),this.open=!0,this.say("touch the light, sound on"),this.seed.disabled=!1,new Promise(e=>{const t=this.seed,i=this.root;let s=!1;const r=()=>{s||(s=this.leaving=!0,this.holding=!1,this.root.classList.add("lit"),setTimeout(()=>this.root.remove(),1300),e())};i.addEventListener("pointerdown",a=>{a.button===0&&(this.holding=!0,this.onHold(!0))}),i.addEventListener("pointerup",()=>{this.holding&&r()});for(const a of["pointerleave","pointercancel"])i.addEventListener(a,()=>{this.holding&&!s&&(this.holding=!1,this.onHold(!1))});t.addEventListener("contextmenu",a=>a.preventDefault()),t.addEventListener("click",r),this.early&&r()})}fail(e){this.say(e),this.root.classList.add("failed")}remove(){this.root.remove()}}const Yy=[[68.1,.8],[71.88,1],[74,.6],[74.7,.6],[75.18,.55],[75.67,1.1],[79.45,1],[81.53,.7],[83.22,.8],[84.98,.5],[86.53,.5],[87.02,.8],[89.72,.7],[90.8,.9],[92.42,.5],[94.57,.8],[97.27,.6]],ef=[111.57,111.78,111.9,112.25,112.6,112.97,113.33],Zd=[[87.02,.5,[-8.5,20,5],[-52,20,34],6],[90.8,.8,[6.5,17,8],[44,26,58],7.5],[94.57,-.75,[-8,-14,7],[-54,12,40],7],[98.4,.9,[-.5,3,12],[30,16,84],9.5],[100.25,-.62,[9.5,-6,7],[-64,-6,-10],4.5],[102.13,.78,[-9,-10,7],[66,5,-12],5.2],[104.02,-1,[2,24,8],[-14,40,62],6.5],[105.91,1.35,[-9,4,8],[70,8,-10],6.5],[107.8,-.6,[8,20,6],[-56,-10,-8],5],[109.69,-.95,[9,-2,8],[-74,8,-12],6],[110.62,.5,[-10,16,5],[60,10,10],4.6],[111.57,.6,[-6,-14,8],[46,14,-10],5],[112.25,-.45,[10,12,5],[-56,8,14],4.6],[112.61,.45,[-9,8,6],[54,12,12],4.6],[112.97,-.5,[8,-14,6],[-52,16,12],4.8]],tf=Zd.map(([n,,e,t,i])=>({at:n,on:e,push:t,reach:i})),nf=n=>n<1.43?1.8*n*n:3.7+5.1*(n-1.43)+38*(n-1.43)**2,Ky=()=>({x:0,y:0,z:0,q:new Gt});function Wa(n){return n<Se.flake?{x:0,y:.9*Math.sin(n*.61+1),z:0,q:new Gt().setFromEuler(new $n(0,.05*Math.sin(n*.29),0))}:{...Ky(),y:.9*Math.sin(n*.61+1)*(1-gt((n-Se.flake)/2)),x:.24*nf(n-Se.flake),z:nf(n-Se.flake)}}const Rt=[115.31,117.2,119.09,120.98,122.87,124.76,126.65],Jd=[[115.91,0],[116.15,1],[116.62,2],[117.2,0],[117.81,1],[118.51,2],[118.87,0],[119.1,1],[119.69,0],[119.93,2],[120.4,1],[120.99,0],[121.35,1],[121.7,2],[122.05,0],[122.3,1],[122.65,0],[122.88,2],[123.23,1],[123.59,0],[124.06,1],[124.41,2],[124.76,0],[125.01,1],[125.25,0],[125.6,1],[125.95,0],[126.18,1],[126.3,0]],Zy=[[116.15,-5.2,2.4],[117.2,9,11.5],[118.15,-12.5,-10],[119.09,-5.4,2.4]],Zo=[Rt[2]+.945,Rt[3]+.945,Rt[4]+.945],Jy=[[71.88,6,-3,9,3.4],[75.67,-7,5,8,3.8],[79.45,1,14,11,4.2],[81.53,-6,-11,8,4],[83.22,0,2,12,7.5],[85,8,9,7,5],[86.53,-8,19,5,5.5],[88.6,6,17,8,6],[89.72,-9,17,5,5],[92.42,-6,-14,8,6.5],[97.27,0,3,12,9]];function Qy(n){return n<Rt[0]||n>Rt[6]+.3?0:.16*gt((n-Rt[0])/1.9)+.13*Rt.slice(1,6).reduce((e,t)=>e+gt((n-t)/.12),0)+.25*Jd.reduce((e,[t])=>n<t?e:Math.exp(-6*(n-t)),0)*gt((n-Rt[0])/3.8)}function dc(n,e=0){if(n<Se.flake)return Wa(n);const t=Qy(n)*(1-.92*e),i=n*(127/60)*2*Math.PI,s=(d,f)=>Math.sin(i*d+f),r=s(2,0),o=.86*(Math.sign(r)*Math.abs(r)**.45)*(.72+.28*s(.37,1))+.16*s(3,1.3),c=.2*s(1.5,.6)+.13*s(3.3,2),l=.17*s(1.25,2.2)+.1*s(2.6,.4),h=gt((n-Se.rise)/5),u=.012*Math.sin(n*1.9);return{x:t*1.6*s(2,.5),y:t*.9*s(1.7,1)+3.2*h*h,z:0,q:new Gt().setFromEuler(new $n(t*c+u-.05*h,t*o,t*l))}}const Ma=Zd.map(([n,e])=>{const t=Wa(n+.01);return{at:n,force:e,x:t.x,y:t.y}}),jy=n=>ef.reduce((e,t)=>e+gt((n-t)/.05)*(.8+.2*Math.exp(-6*Math.max(0,n-t))),0)/ef.length,ki=()=>new Promise(n=>{document.hidden?setTimeout(n,16):requestAnimationFrame(()=>n())});async function ir(n){for(let e=performance.now();;){const t=n.next();if(t.done)return t.value;performance.now()-e>6&&(await ki(),e=performance.now())}}const sf=[1.15,.62,.2,.2];function*eM(n){const e=new DataView(n).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e)));let i=4+e;const s=new Uint16Array(n,i,t.nodes*3);i+=t.nodes*6;const r=new Uint16Array(n,i,t.nodes);i+=t.nodes*2;const a=new Uint8Array(n,i,t.verts),o=new Uint8Array(n,i+t.verts,t.verts),c=new Uint8Array(n,i+2*t.verts,t.verts),l=[];let h=0,u=0;for(let d=0;d<3;d++){const f=t.strands.filter(C=>C[4]===d),m=f.reduce((C,P)=>C+P[0]*(P[1]+1),0),_=f.reduce((C,P)=>C+(P[0]-1)*P[1]*6,0),v=new Float32Array(m*3),g=new Int8Array(m*4),y=new Int8Array(m*4),M=new Float32Array(m),w=new Float32Array(m*2),A=new Uint8Array(m*4),S=new Uint32Array(_),p=new Float32Array(m*2);let x=0,T=0;for(const[C,P,L,N]of f){yield;const U=[];for(let F=0;F<C;F++)U.push(new O(...[0,1,2].map(V=>t.lo[V]+s[(h+F)*3+V]/65535*(t.hi[V]-t.lo[V]))));const B=Math.imul(h+1,2654435761)>>>24&255,I=new O,W=new O,q=new O,X=new O(0,1,0),se=[];for(let F=0;F<C;F++)N&&(F===0||F===C-1)?I.copy(U[1]).sub(U[C-2]).add(new O(0,0,t.height)):I.copy(U[Math.min(F+1,C-1)]).sub(U[Math.max(F-1,0)]),I.normalize(),W.crossVectors(I,X).normalize(),q.crossVectors(I,W),se.push({a:W.clone(),b:q.clone(),t:I.clone(),r:r[h+F]/65535*t.rmax});const he=se.reduce((F,V)=>F+V.r,0)/C,Le=Math.max(1,Math.round(2*Math.PI*he/sf[L])),$=U.reduce((F,V)=>F+V.x,0)/C,ce=U.reduce((F,V)=>F+V.y,0)/C;let fe=0;const we=x;for(let F=0;F<C;F++){F&&(fe+=U[F].distanceTo(U[F-1]));const V=se[F];for(let re=0;re<=P;re++){const Q=re%P,j=2*Math.PI*Q/P,me=u+F*P+Q,de=V.r*(.5+a[me]/255),Pe=Math.cos(j),be=Math.sin(j),Xe=Pe*V.a.x+be*V.b.x,Ze=Pe*V.a.y+be*V.b.y,rt=Pe*V.a.z+be*V.b.z,tt=V.r*(.5+a[u+F*P+(Q+1)%P]/255),pt=V.r*(.5+a[u+F*P+(Q+P-1)%P]/255),ut=(tt-pt)/(2*Math.max(de,1e-5)*(2*Math.PI/P)),Et=Xe-ut*(-be*V.a.x+Pe*V.b.x),G=Ze-ut*(-be*V.a.y+Pe*V.b.y),_e=rt-ut*(-be*V.a.z+Pe*V.b.z),Oe=Math.hypot(Et,G,_e);if(v.set([U[F].x,U[F].z,-U[F].y],x*3),g.set([Xe*127,rt*127,-Ze*127,0],x*4),p.set([$,-ce],x*2),y.set([Et/Oe*127,_e/Oe*127,-G/Oe*127,0],x*4),M[x]=!N&&(F===0||F===C-1)?de*.04:!N&&L===1&&(F===1||F===C-2)?de*.7:de,w.set([re/P*Le,fe/sf[L]+B*.37],x*2),A.set([o[me],c[me],L*85,B],x*4),F<C-1&&re<P){const nt=we+F*(P+1)+re,ue=nt+P+1;S.set([nt,ue,nt+1,nt+1,ue,ue+1],T),T+=6}x++}}h+=C,u+=C*P}const E=new bt;E.setAttribute("position",new Ke(v,3)),E.setAttribute("aOut",new Ke(g,4,!0)),E.setAttribute("normal",new Ke(y,4,!0)),E.setAttribute("aSize",new Ke(M,1)),E.setAttribute("uv",new Ke(w,2)),E.setAttribute("aLight",new Ke(A,4,!0)),E.setAttribute("aStand",new Ke(p,2)),E.setIndex(new Ke(S,1)),E.userData.light=[t.keyMax,t.skyMax],yield,l.push([E,tM(E,f)]),yield}return{depth:t.depth,height:t.height,curtains:l}}function tM(n,e){const t=[];let i=0;e.forEach(([r,a,o],c)=>{if(o<2||o===2&&c%4===0||o===3&&r>20&&c%4===0){const l=a%2===0?2:1,h=r>90?3:r>40?2:3;for(let u=0;u<r-1;u+=h)for(let d=0;d<a;d+=l){const f=Math.min(r-1,u+h),m=i+u*(a+1)+d,_=i+f*(a+1)+d;t.push(m,_,m+l,m+l,_,_+l)}}i+=r*(a+1)});const s=new bt;for(const r in n.attributes)s.setAttribute(r,n.attributes[r]);return s.setIndex(new Ke(new Uint32Array(t),1)),s}const qn=26,nM=`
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
}`,iM=`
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
}`,sM=36;function rM(n){const e=new Ti(1,1),t=sM*8,i=ui(17);e.setAttribute("aBit",new Ca(Float32Array.from({length:t*4},i),4)),e.setAttribute("aWhich",new Ca(Float32Array.from({length:t},(a,o)=>o%8),1));const s=new vt({uniforms:n,side:Bt,vertexShader:`attribute vec4 aBit; attribute float aWhich; uniform vec4 uStroke[8]; uniform vec2 uPush[8]; uniform float uNow; varying float vA; varying vec3 vN; varying vec2 q;
      void main() { int i = int(aWhich + .5); float e = uNow - uStroke[i].w - aBit.w * .5, life = 1.6 + 1.4 * aBit.y; q = position.xy; vA = 0.; gl_Position = vec4(0., 0., 3., 1.); if (e < 0. || e > life || length(uPush[i]) * .11 < aBit.w) return;
        float far = 62. + 66. * aBit.z; vec3 way = uStroke[i].xyz, p = cameraPosition + way * (far / max(-(mat3(viewMatrix) * way).z, .05)); p += vec3((aBit.x - .5) * 15., (aBit.y - .2) * 16., 0.) + vec3(uPush[i] * .25 * (1. - exp(-3. * e)), 0.); float heavy = .4 + aBit.x; p.y -= 13. * heavy * (e - (1. - exp(-2.2 * e)) / 2.2); p.x += (1.4 - heavy) * 1.1 * sin(e * (3. + 3. * aBit.z) + aBit.x * 30.);
        float a = e * (2. + 7. * aBit.y) + aBit.x * 6.3, b = e * (3. + 5. * aBit.x), s = .22 + .50 * aBit.z * aBit.y; vec3 u = vec3(cos(a), sin(a), 0.), w = vec3(-sin(a) * cos(b), cos(a) * cos(b), sin(b)); vN = normalize(mat3(viewMatrix) * cross(u, w)); vA = min(1., e * 8.) * min(1., (life - e) * 2.5); gl_Position = projectionMatrix * viewMatrix * vec4(p + (u * position.x * 1.8 + w * position.y) * s * vA, 1.); }`,fragmentShader:"varying float vA; varying vec3 vN; varying vec2 q; uniform vec3 uKey, uMoonColor; void main() { if (length(q * vec2(1., 1. + 1.2 * abs(q.x))) > .5) discard; float l = abs(dot(normalize(vN), normalize(vec3(-.5, .7, .5)))); gl_FragColor = vec4(vec3(.075, .066, .125) * (uKey * .35 + uMoonColor * l * .55), 1.); }"}),r=new Pc(e,s,t);return r.frustumCulled=!1,r.visible=!1,r}class aM{group=new Mn;uniforms={uTime:{value:0},uPixel:{value:.001},uClick:{value:0},uFrame:{value:.6},uTension:{value:0},uStroke:{value:Array.from({length:8},()=>new lt(0,0,0,-99))},uPush:{value:Array.from({length:8},()=>new Fe)},uStrokes:{value:0},uReachWay:{value:new O(0,0,-1)},uReach:{value:0},uBreath:{value:0},uFlesh:{value:0},uFront:{value:0},uNow:{value:0},uHer:{value:new O(0,3,0)},uHand:{value:new O(0,0,-999)},uHandPull:{value:new Fe},uBark:{value:null},uBarkN:{value:null},uFine:{value:null},uFineN:{value:null},uKey:{value:new Ve(.62,.52,1)},uSky:{value:new Ve(.1,.09,.2)},uFog:{value:new Ve(.0028,.0024,.0085)},uGlow:{value:new Ve(.3,.25,.6)},uMist:{value:new Ve(0,0,0)},uMid:{value:new O},uScale:{value:new Fe(1,1)},uFogDensity:{value:.0058},uWet:{value:.8},uFade:{value:1},uDim:{value:1},uLamp:{value:new O},uLampColor:{value:new Ve(0,0,0)},uMoon:{value:new O},uMoonColor:{value:new Ve}};meshes=[];plain=!1;tile;m=new ht;async load(e,t){const[i,...s]=await Promise.all([fetch(`${t}data/forest.bin`).then(c=>{if(!c.ok)throw new Error(`forest ${c.status}`);return c.arrayBuffer()}),...["hackberry","hackberry-n","camphor","camphor-n"].map(c=>e.loadAsync(`${t}tex/${c}.webp`))]);s.forEach((c,l)=>{c.wrapS=c.wrapT=Vi,c.anisotropy=8,l%2===0&&(c.colorSpace=cn)}),[this.uniforms.uBark.value,this.uniforms.uBarkN.value,this.uniforms.uFine.value,this.uniforms.uFineN.value]=s,this.tile=await ir(eM(i));const[r,a]=this.tile.curtains[0][0].userData.light;this.uniforms.uScale.value.set(r,a);const o=new vt({uniforms:this.uniforms,vertexShader:nM,fragmentShader:iM,alphaToCoverage:!0,side:Si});for(const c of this.tile.curtains){this.group.add(this.litter);const l=c.map(h=>{const u=new Pc(h,o,24);return u.frustumCulled=!1,this.group.add(u),u});this.meshes.push(l)}}litter=rM(this.uniforms);solo=-1;next=0;brush(e,t,i,s=!0){const r=this.uniforms,a=this.next++%8;r.uStroke.value[a].set(e.x,e.y,e.z,i),r.uPush.value[a].copy(t),this.litter.visible=s}place(e,t,i,s=13.5){const{depth:r,height:a}=this.tile,o=r/3,c=i.position.z/qn,l=i.position.length()/qn,h=Math.tan(i.fov*Math.PI/360);this.meshes.forEach((u,d)=>{const f=[0,0],m=[99,99];for(let _=-3;_<=4;_++){const v=_*r-(e%r+r)%r,g=v+d*o,y=g+o;if(y<-c-.3||g>s)continue;const M=!this.plain&&g<3.1&&y>-.7?0:1,w=(Math.max(y+l,.5)*h*1.15+Math.abs(i.position.y/qn)*1.4+1.5)*1.05;for(let A=-4;A<=4;A++){const S=A*a-(t%a+a)%a-2.25;if(S>w||S+a<-w)continue;this.m.makeScale(qn,qn,qn).setPosition(0,S*qn+3,-v*qn);const p=M===0&&S<2.3&&S+a>-2.3?0:1;m[p]=Math.min(m[p],Math.abs(g+o/2+c)),f[p]<24&&u[p].setMatrixAt(f[p]++,this.m)}}u.forEach((_,v)=>{_.count=f[v],_.renderOrder=m[v]*.005,_.visible=f[v]>0&&(this.solo<0||this.solo===d*2+v),_.instanceMatrix.needsUpdate=!0})})}}function oM(n){const e=new DataView(n).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e;let s=i;return t.map(({v:r,f:a,lo:o,hi:c})=>{const l=new Uint16Array(n,s,r*3),h=new Uint16Array(n,s+r*6,a*3);s+=r*6+a*6,s+=(4-(s-i)%4)%4;const u=new Uint8Array(n,s,r*4);return s+=r*4,{cage:Float32Array.from(l,(d,f)=>o[f%3]+d/65535*(c[f%3]-o[f%3])),faces:h,info:u}})}class qa{constructor(e,t,i){this.shape=e;const{cage:s,faces:r,info:a}=e;this.count=t.length,this.start=new Uint32Array(this.count+1),t.forEach((l,h)=>this.start[h+1]=this.start[h]+l.length),this.from=Uint32Array.from(t.flatMap(l=>l.map(h=>h[0]))),this.weight=Float32Array.from(t.flatMap(l=>l.map(h=>h[1]))),this.index=new Uint32Array(r.length*4);for(let l=0,h=0;l<r.length;l+=3){const[u,d,f]=[r[l],r[l+1],r[l+2]],m=i(u,d),_=i(d,f),v=i(f,u);for(const g of[u,m,v,m,d,_,v,_,f,m,_,v])this.index[h++]=g}this.position=new Float32Array(this.count*3),this.normal=new Float32Array(this.count*3);const o=new Uint8Array(this.count*4);for(let l=0;l<this.count;l++)for(let h=0;h<4;h++){let u=0;for(let d=this.start[l];d<this.start[l+1];d++)u+=a[this.from[d]*4+h]*this.weight[d];o[l*4+h]=u}const c=this.geometry;this.follow(s),c.setAttribute("position",new Ke(this.position,3).setUsage(Aa)),c.setAttribute("normal",new Ke(this.normal,3).setUsage(Aa)),c.setAttribute("aRest",new Ke(this.position.slice(),3)),c.setAttribute("aInfo",new Ke(o,4,!0)),c.setIndex(new Ke(this.index,1)),c.boundingSphere=new hi(new O,80)}shape;geometry=new bt;count;start;from;weight;index;position;normal;static*grow(e){const{cage:t,faces:i}=e,s=t.length/3,r=new Map,a=Array.from({length:s},()=>new Set),o=Array.from({length:s},()=>[]),c=(u,d)=>u<d?u*65536+d:d*65536+u;let l=s;for(let u=0;u<i.length;u+=3)for(let d=0;d<3;d++){d===0&&u%1536===0&&(yield);const f=i[u+d],m=i[u+(d+1)%3],_=i[u+(d+2)%3],v=r.get(c(f,m));a[f].add(m),a[m].add(f),v?v.o.push(_):r.set(c(f,m),{a:f,b:m,o:[_],id:l++})}for(const u of r.values())u.o.length===1&&(o[u.a].push(u.b),o[u.b].push(u.a));const h=[];for(let u=0;u<s;u++){u%1024===0&&(yield);const d=[...a[u]],f=d.length;if(o[u].length===2)h.push([[u,.75],[o[u][0],.125],[o[u][1],.125]]);else if(o[u].length||f<3)h.push([[u,1]]);else{const m=f===3?.1875:3/(8*f);h.push([[u,1-f*m],...d.map(_=>[_,m])])}}for(const u of r.values())h[u.id]=u.o.length===2?[[u.a,.375],[u.b,.375],[u.o[0],.125],[u.o[1],.125]]:[[u.a,.5],[u.b,.5]];return yield,new qa(e,h,(u,d)=>r.get(c(u,d)).id)}rest;lean0;lean;follow(e){const{start:t,from:i,weight:s,position:r,normal:a,count:o}=this,c=this.geometry.attributes,l=!this.lean;for(let h=0,u=0;h<o;h++,u+=3){let d=0,f=0,m=0;for(let _=t[h];_<t[h+1];_++){const v=i[_]*3,g=s[_];d+=e[v]*g,f+=e[v+1]*g,m+=e[v+2]*g}r[u]=d,r[u+1]=f,r[u+2]=m}if(this.lean??=new Float32Array(e.length),rf(e,this.shape.faces,this.lean),l)this.lean0=this.lean.slice(),rf(r,this.index,a),this.rest=a.slice();else{const h=this.lean,u=this.lean0,d=this.rest;for(let f=0,m=0;f<o;f++,m+=3){let _=d[m],v=d[m+1],g=d[m+2];for(let M=t[f];M<t[f+1];M++){const w=i[M]*3,A=s[M];_+=(h[w]-u[w])*A,v+=(h[w+1]-u[w+1])*A,g+=(h[w+2]-u[w+2])*A}const y=Math.sqrt(_*_+v*v+g*g)||1;a[m]=_/y,a[m+1]=v/y,a[m+2]=g/y}}c.position&&(c.position.needsUpdate=c.normal.needsUpdate=!0)}}function rf(n,e,t){t.fill(0);for(let i=0;i<e.length;i+=3){const s=e[i]*3,r=e[i+1]*3,a=e[i+2]*3,o=n[r]-n[s],c=n[r+1]-n[s+1],l=n[r+2]-n[s+2],h=n[a]-n[s],u=n[a+1]-n[s+1],d=n[a+2]-n[s+2],f=c*d-l*u,m=l*h-o*d,_=o*u-c*h;t[s]+=f,t[s+1]+=m,t[s+2]+=_,t[r]+=f,t[r+1]+=m,t[r+2]+=_,t[a]+=f,t[a+1]+=m,t[a+2]+=_}for(let i=0;i<t.length;i+=3){const s=Math.sqrt(t[i]*t[i]+t[i+1]*t[i+1]+t[i+2]*t[i+2])||1;t[i]/=s,t[i+1]/=s,t[i+2]/=s}}const jc=Rt[6]-.12,Ln=Rt[6]+.01,Jo=Ln+.16,zi=Rt[6]+3.5,lM=n=>Math.min(90,980*Math.max(0,n-jc)**2);class cM{group=new Mn;bounds=[new Fe(-99,-5.4),new Fe(-5.4,2.6),new Fe(2.6,99)];a=-5.4;b=2.6;va=0;vb=0;constructor(e,t){t.forEach((i,s)=>{i.uniforms.uRange.value=this.bounds[s];const r=new xt(e,i);r.frustumCulled=!1,r.renderOrder=2,this.group.add(r)}),this.group.visible=!1}reset(){this.a=-30,this.b=30,this.va=this.vb=0}set(e,t,i){const s=gt((e-Rt[0])/.5),r=Jd.findLast(([_])=>_<=e),a=r?Math.exp(-3.2*(e-r[0])):0,o=r?.[1]??2,c=Math.sin(e*5.1)*1.6+Math.sin(e*8.3+1)*1.1;let l=-5.4+c,h=2.4+c*.8;o===0?(l+=9*a,h+=7*a):o===1&&(l-=7*a,h-=9*a);const u=Zy.find(([_])=>e<_);u&&(l=u[1],h=u[2]),i!==null&&(i<-5?(l=7,h=9.5):i>2?(l=-11.5,h=-9):(l=-12.5+c*.6,h=9+c*.6)),e>jc-.12&&(l=-5.2,h=2.4),s===0&&(l=-30,h=30);const d=gt((e-Rt[2])/7),f=190+420*d,m=17+9*d;for(let _=0,v=Math.max(1,Math.ceil(t*240)),g=t/v;_<v;_++)this.va+=((l-this.a)*f-this.va*m)*g,this.vb+=((h-this.b)*f-this.vb*m)*g,this.a+=this.va*g,this.b+=this.vb*g;this.b=Math.max(this.b,this.a+.8)}jolt(e){this.va+=e*260,this.vb+=e*230}show(e,t,i){const s=We(t),r=-17+(this.a+17)*s,a=14+(this.b-14)*s,o=dc(e,1).q,c=1+.55*gt((e-Rt[2])/7)+1.3*gt((e-Rt[6]+.62)/.5)**2;this.bounds[0].y=this.bounds[1].x=r,this.bounds[1].y=this.bounds[2].x=a,this.group.children.forEach((l,h)=>{const u=h-1;l.quaternion.copy(o).slerp(fM.copy(dc(e-.07*(h+1),h===1?Math.max(i,.55):i).q).multiply(hM.setFromEuler(uM.set(0,u*.1*c,-u*.04*c))),s),l.position.set(u*.9*c*s,0,h===1?0:-.4*s)})}get at(){return[this.a,this.b]}}const uM=new $n,hM=new Gt,fM=new Gt,af="INEVERYAGEWECARVEDFACETOHLDSHPURMQBKXZJ",$s=8;function dM(){const n=document.createElement("canvas");n.width=n.height=1024;const e=n.getContext("2d"),t=1024/$s;e.font=`600 ${t*.72}px "Gelasio", Georgia, serif`,e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff";for(let s=0;s<$s*$s;s++)e.fillText(af[s%af.length],(s%$s+.5)*t,(Math.floor(s/$s)+.54)*t);const i=new Vf(n);return i.flipY=!1,i}class pM{points;constructor(e,t){const i=e.light.length,s=ui(61),r=new bt;r.setAttribute("position",new Ke(e.at,3)),r.setAttribute("aLight",new Ke(e.light,1)),r.setAttribute("aSize",new Ke(e.size,1)),r.setAttribute("aSeed",new Ke(Float32Array.from({length:i*4},s),4)),this.points=new Sr(r,new vt({transparent:!0,depthWrite:!1,depthTest:!1,blending:gc,blendSrc:Sa,blendDst:ur,uniforms:{uSigns:{value:dM()},uT:{value:0},uPixel:{value:800}},vertexShader:`attribute vec4 aSeed; attribute float aLight, aSize; uniform float uT, uPixel; varying float vA, vTurn, vHot; varying vec2 vSign; ${$t}
        void main() {
          const float LAST = ${(Se.chamber-zi).toFixed(3)}; float eyes = exp(-dot(position.xy - vec2(-.4, 8.6), (position.xy - vec2(-.4, 8.6)) * vec2(.016, .07))), mouth = exp(-dot(position.xy - vec2(-1.2, -2.9), (position.xy - vec2(-1.2, -2.9)) * vec2(.05, .16))), T = min(uT, LAST), in_ = max(uT - LAST, 0.), order_ = clamp(.70 * pow(aSeed.z, .55) + .14 * vnoise(position * .22 + 4.) + .30 * max(eyes, mouth) - .05, 0., 1.), d = 3.25 * order_, k0 = clamp((T - d) / (1.35 + .45 * aSeed.w), 0., 1.), k = k0 * k0 * (3. - 2. * k0); gl_Position = vec4(0., 0., 3., 1.); vA = vHot = 0.; if (T < d) return;
          vec3 to = position * .84 + vec3(.6, -12.5, -3.), from = vec3(to.x * 1.5 + (aSeed.x - .5) * 44., ${(t-4).toFixed(1)}, to.z + (aSeed.y - .5) * 40.);
          vec3 p = mix(from, to, k); p += sin(k * 3.1416) * vec3(9. * (vnoise(vec3(aSeed.xy * 30., uT * .5)) - .5), 2. + 9. * aSeed.w, 7. * (aSeed.x - .5)); { float a = (1. - k) * (1. - k) * (1.5 * aSeed.x - .3), c = cos(a), s = sin(a); p.xz = mat2(c, -s, s, c) * p.xz; }
          p += .22 * vec3(sin(uT * 7. + aSeed.x * 40.), sin(uT * 6. + aSeed.y * 40.), 0.) * k;
          float L = max(0., T - LAST + .75 * aSeed.y) * .8; p += normalize(vec3(position.x, 4., position.z)) * 16. * L + vec3(0., 24. * L + 70. * L * L * (.5 + aSeed.w), 0.); // and up
          float home = smoothstep(0., 1., (in_ - .7 * aSeed.z) / 2.1); vec3 way = vec3(0., 52., 0.) - p; p += way * home * home + cross(normalize(way + .01), vec3(0., 1., 0.)) * sin(home * 3.1416) * 16.;
          vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = aSize * mix(2.2 + 4.2 * smoothstep(.95, 1., aSeed.w), 1.5, k) * (1. - .6 * home); gl_PointSize = clamp(s * uPixel / -mv.z, 2., 60.);
          float dry = in_ > 0. ? 1. : smoothstep(${(t-.6).toFixed(1)}, ${(t+.8).toFixed(1)}, p.y); vHot = .45 * (1. - k) + exp(-abs(T - d - 1.2) * 5.) * .55; /* it lights up when it finds its place */ vA = dry * mix(.42, .03 + .85 * aLight * aLight, k) * (1. - smoothstep(.80, 1., home)) * smoothstep(8., 26., -mv.z); vTurn = (1. - k) * (aSeed.z - .5) * 6. + (aSeed.z - .5) * (.25 + 5. * L); float c = floor(aSeed.x * 64.); vSign = vec2(mod(c, 8.), floor(c / 8.)); }`,fragmentShader:"varying float vA, vTurn, vHot; varying vec2 vSign; uniform sampler2D uSigns; void main() { vec2 q = gl_PointCoord - .5; float c = cos(vTurn), s = sin(vTurn); q = mat2(c, -s, s, c) * q * 1.25; if (max(abs(q.x), abs(q.y)) > .5 || vA < .01) discard; vec2 u = (vSign + q + .5) / 8.; float core = texture2D(uSigns, u).r, glow = textureLod(uSigns, u, 3.).r; gl_FragColor = vec4(mix(vec3(1.05, .86, 1.5), vec3(2.2, 1.9, 2.8), vHot) * core * min(vA, 1.5) + vec3(.20, .12, .55) * glow * .28 * vA, min(core * vA, 1.) * .8); }"})),this.points.frustumCulled=!1,this.points.renderOrder=8,this.points.visible=!1}set(e){const t=e-zi;this.points.visible=t>0&&e<Se.chamber+4,this.points.material.uniforms.uT.value=t}}const _i=132,Fi=9,mM=8,gM=2.35,of=1.75;class vM{group=new Mn;laced=Array.from({length:6},()=>new lt);out=Array.from({length:6},()=>new lt(1,0,0,2));veil=new vt({transparent:!0,colorWrite:!1,depthFunc:hr,side:Bt,vertexShader:"void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .999999; }",fragmentShader:"void main() { gl_FragColor = vec4(0.); }"});all=[];material;onTight=()=>{};constructor(e){this.material=new vt({side:Bt,transparent:!0,uniforms:{uFine:e.uFine,uFineN:e.uFineN,uKey:e.uKey,uMoon:{value:new O(-96,118,92)}},vertexShader:"attribute float aThick; varying vec3 vN, vW; varying vec2 vUv; varying float vT; void main() { vW = position; vN = normal; vUv = uv; vT = aThick; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 vN, vW; varying vec2 vUv; varying float vT; uniform sampler2D uFine, uFineN; uniform vec3 uKey, uMoon;
        void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; vec3 dx = dFdx(vW), dy = dFdy(vW); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 a = cross(dy, n), b = cross(n, dx), T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float q = max(dot(T, T), dot(B, B)); vec3 s = texture2D(uFineN, vUv).xyz * 2. - 1.; if (q > 1e-14) n = normalize(n + (T * s.x + B * s.y) * inversesqrt(q) * 1.5);
          vec3 al = pow(texture2D(uFine, vUv).rgb, vec3(1.7)); float L = dot(al, vec3(.3, .6, .1)) * 1.15, key = max(dot(n, normalize(uMoon - vW)), 0.), rim = pow(1. - max(dot(n, v), 0.), 3.), wet = pow(max(dot(n, normalize(normalize(uMoon - vW) + v)), 0.), 46.);
          float l = L * (.05 + 1.25 * key * key + .12 * max(n.y, 0.)) + .035 * rim + wet * .30 * smoothstep(.02, .2, L); l *= .35 + .65 * smoothstep(-.5, .6, dot(n, v)); vec3 c = l * mix(vec3(1.95, .50, .92), vec3(2.15, .82, .98), smoothstep(0., .35, l)) + vec3(.016, .003, .008); gl_FragColor = vec4(c * 1.25, 1.); }`})}reset(){for(const e of this.all)this.group.remove(e.mesh),e.mesh.geometry.dispose();this.all.length=0;for(const e of this.laced)e.w=0}loosen(){for(const e of this.all)e.left<0&&(e.left=0)}get busy(){return this.all.length>0}step(e,t,i,s,r,a){for(const c of i)if(!this.all.some(l=>l.hook===c)&&this.all.length<mM){const l=new bt,h=_i*(Fi+1),u=[];l.setAttribute("position",new Ke(new Float32Array(h*3),3)),l.setAttribute("normal",new Ke(new Float32Array(h*3),3)),l.setAttribute("uv",new Ke(new Float32Array(h*2),2)),l.setAttribute("aThick",new Ke(new Float32Array(h),1));for(let m=0;m<_i-1;m++)for(let _=0;_<Fi;_++){const v=m*(Fi+1)+_,g=v+Fi+1;u.push(v,g,v+1,g,g+1,v+1)}l.setIndex(u);const d=new xt(l,this.material);d.frustumCulled=!1,d.renderOrder=1.5,this.group.add(d);{const m=new xt(l,this.veil);m.frustumCulled=!1,m.renderOrder=.98,d.add(m)}const f=c.at.x-r[c.point];this.all.push({hook:c,age:0,left:-1,side:Math.abs(f)>4?Math.sign(f):c.at.x<-.4?-1:1,seed:this.all.length*2.39+Math.abs(c.at.y),tip:new O,into:new O,neck:new O,thick:4,mesh:d})}for(const c of this.laced)c.w=0;a.updateMatrixWorld(),EM.copy(a.matrixWorld).invert();let o=0;for(let c=this.all.length-1;c>=0;c--){const l=this.all[c],h=l.age;if(l.age+=e,l.hook&&!i.includes(l.hook)&&(l.hook=null,l.left<0&&(l.left=0)),l.left>=0&&(l.left+=e),l.left>1.9){this.group.remove(l.mesh),l.mesh.geometry.dispose(),this.all.splice(c,1);continue}if(l.hook){const f=l.hook.point;l.tip.set(s[f],s[f+1],s[f+2]),l.into.set(r[f],r[f+1],r[f+2]-3).sub(l.tip).normalize();const[m,_,v]=[l.tip.x,l.tip.y,l.tip.z],[g,y,M]=[l.into.x,l.into.y,l.into.z];let w=0,A=0,S=0,p=0,x=0;for(let T=0;T<s.length;T+=3){const E=s[T]-m,C=s[T+1]-_,P=s[T+2]-v,L=E*g+C*y+P*M;L<4||L>6.4||E*E+C*C+P*P-L*L>170||(w++,A+=E,S+=C,p+=P)}if(w>5){fs.set(m+A/w,_+S/w,v+p/w);for(let E=0;E<s.length;E+=3){const C=s[E]-m,P=s[E+1]-_,L=s[E+2]-v,N=C*g+P*y+L*M;if(N<4||N>6.4||C*C+P*P+L*L-N*N>170)continue;const U=s[E]-fs.x,B=s[E+1]-fs.y,I=s[E+2]-fs.z,W=U*g+B*y+I*M;x+=U*U+B*B+I*I-W*W}const T=l.age<.03?1:1-Math.exp(-14*e);l.neck.lerp(fs,T),l.thick+=(Math.sqrt(x/w)-l.thick)*T}}const u=We((l.age-.1)/.42)*(l.left<0?1:1-We(l.left/.24)),d=We((l.age-.46)/.22)*(l.left<0?1:1-We(l.left/.1));h<.5&&l.age>=.5&&l.left<0&&this.onTight(),l.hook&&o<6&&d>0&&(this.laced[o].set(l.neck.x,l.neck.y,l.neck.z,d),this.out[o++].set(-l.into.x,-l.into.y,-l.into.z,of)),this.draw(l,t,u,d,a.matrixWorld)}}draw(e,t,i,s,r){const a=Math.max(0,e.left),o=_M.copy(e.neck).applyMatrix4(r),c=xM.copy(e.into).transformDirection(r),l=e.left<0?0:9*Math.exp(-2.2*a)*Math.sin(7.5*a),h=78*(1-We(e.age/.34))+115*We((a-.45)/1.35),u=yM.set(o.x+e.side*(11+3*Math.sin(e.seed))+.6*Math.sin(t*.7+e.seed),84,o.z-5),d=Lt(Math.max(4.5,e.thick*1.45+1.4),of+.75,s)+.1*Math.sin(t*1.7+e.seed),f=MM.copy(u).sub(o);f.addScaledVector(c,-f.dot(c)).normalize();const m=SM.copy(c).cross(f).multiplyScalar(e.side),_=Math.PI/2,v=.56,g=.8,y=wM.copy(o).addScaledVector(m,d).addScaledVector(c,-1.7),M=e.mesh.geometry,w=M.attributes.position.array,A=M.attributes.normal.array,S=M.attributes.uv.array,p=u.distanceTo(y),x=TM;for(let T=0;T<_i;T++){const E=T/(_i-1),C=x[T];if(E<v){const N=E/v,U=N*N,B=U*N,I=2*B-3*U+1,W=B-2*U+N,q=-2*B+3*U,X=B-U;C.copy(u).multiplyScalar(I).addScaledVector(bM,W*p*1.15).addScaledVector(y,q).addScaledVector(f,-X*p*.75)}else{const N=Math.min(1,(E-v)/(g-v)),U=_+N*gM*6.2832,B=d*(1+.05*Math.sin(U*1.3+e.seed));if(C.copy(o).addScaledVector(f,Math.cos(U)*B).addScaledVector(m,Math.sin(U)*B).addScaledVector(c,-1.7+3.6*N),E>g){const I=(E-g)/(1-g),W=15;C.addScaledVector(f,-Math.sin(U)*I*W*.55).addScaledVector(m,Math.cos(U)*I*W*.55),C.y-=W*I*I*.8,C.x+=e.side*W*.5*I*I+Math.sin(I*5+t*1.1+e.seed)*.8*I,C.z+=2.5*I}}const P=lf.set(u.x+e.side*3+Math.sin(E*5+e.seed)*1.6+l*E*E,84-E*(84-o.y+26),o.z-3+Math.cos(E*4+e.seed)*1.5),L=gt(i*1.35-.35*(1-E));C.lerp(P,1-L),C.y+=h}Oi.set(0,0,1);for(let T=0,E=0;T<_i;T++){const C=T/(_i-1),P=lf.copy(x[Math.min(_i-1,T+1)]).sub(x[Math.max(0,T-1)]).normalize();Oi.addScaledVector(P,-Oi.dot(P)).normalize();const L=fs.copy(P).cross(Oi),N=(C<v?Lt(1.7,.98,C/v):C<g?.98-.26*((C-v)/(g-v)):.72*(1-((C-g)/(1-g))**1.6)+.05)*(1+.1*Math.sin(C*61+e.seed)+.07*Math.sin(C*23));for(let U=0;U<=Fi;U++,E++){const B=U/Fi*6.2832,I=Math.cos(B),W=Math.sin(B),q=Oi.x*I+L.x*W,X=Oi.y*I+L.y*W,se=Oi.z*I+L.z*W;w[E*3]=x[T].x+q*N,w[E*3+1]=x[T].y+X*N,w[E*3+2]=x[T].z+se*N,A[E*3]=q,A[E*3+1]=X,A[E*3+2]=se,S[E*2]=U/Fi,S[E*2+1]=C*15+e.seed}}M.attributes.position.needsUpdate=M.attributes.normal.needsUpdate=!0,M.attributes.uv.needsUpdate=!0}}const Kn=()=>new O,_M=Kn(),xM=Kn(),yM=Kn(),MM=Kn(),SM=Kn(),wM=Kn(),lf=Kn(),fs=Kn(),Oi=Kn(),bM=new O(0,-1,0),EM=new ht,TM=Array.from({length:_i},Kn),ds=[[-.4,30,2,1.5],[-6.5,27.5,5,1.1],[6,27.5,5,1.1],[-.4,27,9,.8],[-8.6,21,2,1],[7.8,21,2,1],[-7.2,14.5,7,.8],[6.6,14.5,7,.8],[-.4,9.5,11,.7],[-10.5,6,2,1],[9.7,6,2,1],[-11,-1,4,1],[10.2,-1,4,1],[-.4,4,12,.6],[-9.5,-8,6,1],[8.7,-8,6,1],[-7,-13.5,8,.9],[6.2,-13.5,8,.9],[-4.5,-19,8,1.2],[3.7,-19,8,1.2],[-.4,-23,6,1.6],[-.4,-17.5,10.5,.7]],Qd=6,Xt=1/60/Qd;class AM{constructor(e,t){this.count=e,this.touch=t;const i=s=>new Float64Array(e*s);this.p=i(3),this.v=i(3),this.w=i(3),this.p0=i(3),this.q=i(4),this.q0=i(4),this.size=i(1),this.touched=i(1),this.sat=i(1),this.depth=i(1),this.eager=i(1),this.was=i(1),this.calm=i(1),this.lay=i(3),this.strain=i(1),this.carried=new Uint8Array(e),this.back=new Uint8Array(e),this.reset()}count;touch;p;q;size;v;w;p0;q0;touched;sat;pole=new Float64Array(ds.length);was;calm;lay;asleep(e){return this.calm[e]>18}n=new Float64Array(3);depth;eager;off=0;fling=0;rnd=ui(7);strength=0;hand={on:!1,x:0,y:0,z:0};carried;strain;back;get load(){let e=0;for(const t of this.carried)e+=t;return e}charge=0;greed=1;onPluck=()=>{};onHome=()=>{};onHit=()=>{};onRoll=()=>{};reset(){const e=this.rnd=ui(7);for(let t=0;t<this.count;t++){this.size[t]=.3+.92*e()**2;const i=e()*6.283,s=60+e()*60,r=t*3;this.eager[t]=9+62*(t*.618%1)**2,this.p[r]=Math.cos(i)*s,this.p[r+1]=(e()-.5)*120,this.p[r+2]=Math.sin(i)*s*.8-10;for(let u=0;u<3;u++)this.v[r+u]=0,this.w[r+u]=(e()-.5)*6;const a=e()-.5,o=e()-.5,c=e()-.5,l=e()-.5,h=Math.hypot(a,o,c,l);this.q.set([a/h,o/h,c/h,l/h],t*4),this.touched[t]=-9,this.sat[t]=this.calm[t]=0}this.off=this.fling=this.strength=this.charge=0,this.hand.on=!1,this.carried.fill(0),this.back.fill(0),this.strain.fill(0)}scatter(e){this.fling=e?2:1}contend(){const{p:e,v:t,size:i,hand:s,carried:r,strain:a,back:o}=this,c=Math.hypot(s.x+.4,(s.y-3)*.75);let l=this.load;for(let h=0;h<this.count;h++){const u=h*3,d=(112-e[u+2])/(112-s.z),f=Math.hypot(e[u]-s.x*d,e[u+1]-s.y*d);if(r[h]){if(s.on&&!(c>34&&this.rnd()<(c-34)/40*(.2+.012*l)*(1.5-i[h])/60))continue;const m=Math.max(-9.5,Math.min(8.8,e[u])),_=Math.max(-19,Math.min(29,e[u+1])),v=m*.85-e[u],g=_*.9-e[u+1],y=2-e[u+2],M=Math.hypot(v,g,y)||1,w=Math.min(165,55+2.6*M)/M;t[u]=v*w,t[u+1]=g*w,t[u+2]=y*w,r[h]=0,o[h]=1,l--}else s.on&&!o[h]&&l<80&&f<(this.sat[h]>0?14:24)&&(this.sat[h]<=0||e[u+2]>-3)?(a[h]+=(this.sat[h]>0?(1-f/14)*9:30)/(.5+i[h])/60,a[h]>1&&(a[h]=0,r[h]=1,l++,this.touched[h]=-9,t[u+2]+=46,this.onPluck(l))):a[h]*=.9}}step(e,t){const{p:i,v:s,w:r,size:a,count:o,pole:c}=this,l=this.rnd;if(this.fling){const u=this.fling;this.fling=0,this.off=.22;for(let d=0;d<o;d++){const f=d*3,m=!this.carried[d]&&(u===2||l()>.25),_=l(),v=l(),g=l(),y=l();if(!m)continue;const M=i[f]+.4,w=(i[f+1]-3.2)*.45,A=i[f+2]-1.5,S=Math.hypot(M,w,A)||1,p=(u===2?120:74)*(.55+_*.75);s[f]=(M/S+(v-.5)*.7)*p,s[f+1]=(w/S+(g-.35)*.8)*p,s[f+2]=(A/S+(y-.5)*.7)*p;for(let x=0;x<3;x++)r[f+x]=(l()-.5)*16;this.sat[d]=0}}this.contend(),this.off=Math.max(0,this.off-1/60);{const u=this.off>0?0:1;this.strength+=(u-this.strength)*(u<this.strength?.3:.07)}for(let u=0;u<c.length;u++){let d=0;for(let f=0;f<o;f++){if(this.sat[f]<=0)continue;const m=f*3;(i[m]-ds[u][0])**2+(i[m+1]-ds[u][1])**2+(i[m+2]-ds[u][2])**2<49&&(d+=a[f]**2)}c[u]=ds[u][3]/(1+.78*d)}(this.off>0||this.hand.on)&&this.calm.fill(0);const h=new Float64Array(o);for(let u=0;u<Qd;u++)this.sub(e,h);for(let u=0;u<o;u++){{const f=u*3,m=this.lay;this.sat[u]<.6||Math.abs(i[f]-m[f])+Math.abs(i[f+1]-m[f+1])+Math.abs(i[f+2]-m[f+2])>.09?(this.calm[u]=0,m[f]=i[f],m[f+1]=i[f+1],m[f+2]=i[f+2]):this.calm[u]++}const d=this.depth[u]>-.06&&!this.carried[u];if(this.back[u]&&d){const f=Math.min(1,h[u]/110);this.back[u]=0,this.charge=Math.min(1,this.charge+.009*f),this.onHome(f,i[u*3],i[u*3+1])}h[u]>9&&!t&&(e-this.touched[u]>.2?this.onHit(Math.min(1,h[u]/80)):this.onRoll()),d?(this.touched[u]=e,this.sat[u]+=1/60):e-this.touched[u]>.1&&(this.sat[u]=0)}}sub(e,t){const{p:i,v:s,w:r,q:a,p0:o,q0:c,size:l,count:h,n:u,pole:d,touch:f,depth:m}=this,_=this.off>0?0:1;for(let v=0;v<h;v++){if(this.asleep(v)){const W=v*3,q=v*4;for(let X=0;X<3;X++)o[W+X]=i[W+X];for(let X=0;X<4;X++)c[q+X]=a[q+X];continue}const g=v*3,y=i[g],M=i[g+1],w=i[g+2];let A=0,S=0,p=0;if(this.carried[v]){const W=this.hand.x-y,q=this.hand.y-M,X=this.hand.z-w,se=Math.hypot(W,q,X)||1,he=Math.min(900,60*se)/se,Le=70/(6+se);this.sat[v]=0,s[g]+=(W*he-q*Le)*Xt,s[g+1]+=(q*he+W*Le)*Xt,s[g+2]+=X*he*Xt;const $=Math.exp(-3.4*Xt);s[g]*=$,s[g+1]*=$,s[g+2]*=$}else{for(let $=0;$<d.length;$++){const ce=ds[$],fe=ce[0]-y,we=ce[1]-M,F=ce[2]-w,V=fe*fe+we*we+F*F+3,re=d[$]/(V*V);A+=fe*re,S+=we*re,p+=F*re}const W=Math.hypot(A,S,p)||1,q=Math.hypot(y+.4,(M-3.2)*.5,w-1.5),X=Math.max(0,Math.min(1,(26-q)/12));let se=_*(this.eager[v]+900/Math.max(9,q))*this.greed*(1+X*1.6);const he=X>0?.6+X*1.6:.9;if(this.sat[v]>0){f.out(y,M,w,u);const $=this.was[v]>l[v]*.22,ce=$?-160:_*340;s[g]+=(-u[0]*ce+A/W*se*.1)*Xt,s[g+1]+=(-u[1]*ce+S/W*se*.1-.6)*Xt,s[g+2]+=(-u[2]*ce+p/W*se*.1)*Xt,se=0}else s[g]+=A/W*se*Xt,s[g+1]+=(S/W*se-5)*Xt,s[g+2]+=p/W*se*Xt,q>26&&(s[g]-=p/W*26*Xt,s[g+2]+=A/W*26*Xt);const Le=Math.exp(-he*Xt);for(let $=0;$<3;$++)s[g+$]*=Le}const x=Math.exp(-(this.sat[v]>0?5:.5)*Xt);for(let W=0;W<3;W++)r[g+W]*=x,o[g+W]=i[g+W],i[g+W]+=s[g+W]*Xt;const T=v*4,E=a[T],C=a[T+1],P=a[T+2],L=a[T+3],N=Xt*.5,U=r[g],B=r[g+1],I=r[g+2];c[T]=E,c[T+1]=C,c[T+2]=P,c[T+3]=L,this.put(T,E+N*(U*L+B*P-I*C),C+N*(B*L+I*E-U*P),P+N*(I*L+U*C-B*E),L-N*(U*E+B*C+I*P)),this.was[v]=m[v],m[v]=-9}for(let v=0;v<h;v++)for(let g=v+1;g<h;g++){const y=v*3,M=g*3,w=i[M]-i[y],A=i[M+1]-i[y+1],S=i[M+2]-i[y+2],p=(l[v]+l[g])*.9,x=w*w+A*A+S*S;if(x>=p*p||x===0)continue;const T=this.asleep(v),E=this.asleep(g);if(T&&E)continue;const C=Math.sqrt(x),P=p-C<.25,L=T&&P?0:1/l[v]**3,N=E&&P?0:1/l[g]**3,U=(p-C)/C/(L+N);i[y]-=w*U*L,i[y+1]-=A*U*L,i[y+2]-=S*U*L,i[M]+=w*U*N,i[M+1]+=A*U*N,i[M+2]+=S*U*N}for(let v=0;v<h;v++){const g=v*3,y=v*4,M=l[v];if(this.asleep(v)||f.far(i[g],i[g+1],i[g+2])>M*1.55)continue;const w=Ly,A=2.5/(M*M);for(let S=0;S<w.length;S+=3){const p=w[S]*M,x=w[S+1]*M,T=w[S+2]*M,E=a[y],C=a[y+1],P=a[y+2],L=a[y+3],N=2*(C*T-P*x),U=2*(P*p-E*T),B=2*(E*x-C*p),I=p+L*N+C*B-P*U,W=x+L*U+P*N-E*B,q=T+L*B+E*U-C*N,X=i[g]+I,se=i[g+1]+W,he=i[g+2]+q,Le=-f.far(X,se,he);if(Le>m[v]&&(m[v]=Le),Le<=0)continue;f.out(X,se,he,u);const $=u[0],ce=u[1],fe=u[2],we=s[g]*$+s[g+1]*ce+s[g+2]*fe;-we>t[v]&&e-this.touched[v]>.03&&(t[v]=-we);const F=Math.min(Le,.35*M);this.shove(g,y,I,W,q,$,ce,fe,F/(1+this.lever(I,W,q,$,ce,fe,A)),A);const V=w[S]*M,re=w[S+1]*M,Q=w[S+2]*M,j=c[y],me=c[y+1],de=c[y+2],Pe=c[y+3],be=2*(me*Q-de*re),Xe=2*(de*V-j*Q),Ze=2*(j*re-me*V);let rt=X-(o[g]+V+Pe*be+me*Ze-de*Xe),tt=se-(o[g+1]+re+Pe*Xe+de*be-j*Ze),pt=he-(o[g+2]+Q+Pe*Ze+j*Xe-me*be);const ut=rt*$+tt*ce+pt*fe;rt-=ut*$,tt-=ut*ce,pt-=ut*fe;const Et=Math.hypot(rt,tt,pt);if(Et<1e-7)continue;const G=Math.min(Et,F*2.2+(this.sat[v]>.05?.004:0))/Et;rt*=-G,tt*=-G,pt*=-G;const _e=Math.hypot(rt,tt,pt)||1;this.shove(g,y,I,W,q,rt/_e,tt/_e,pt/_e,_e/(1+this.lever(I,W,q,rt/_e,tt/_e,pt/_e,A)),A)}}for(let v=0;v<h;v++){const g=v*3,y=v*4;for(let U=0;U<3;U++)s[g+U]=(i[g+U]-o[g+U])/Xt;const M=a[y],w=a[y+1],A=a[y+2],S=a[y+3],p=-c[y],x=-c[y+1],T=-c[y+2],E=c[y+3],C=S*E-M*p-w*x-A*T,P=2/Xt*(C<0?-1:1);r[g]=P*(S*p+M*E+w*T-A*x),r[g+1]=P*(S*x-M*T+w*E+A*p),r[g+2]=P*(S*T+M*x-w*p+A*E);const L=Math.hypot(s[g],s[g+1],s[g+2]);if(L>170)for(let U=0;U<3;U++)s[g+U]*=170/L;const N=Math.hypot(r[g],r[g+1],r[g+2]);if(N>22)for(let U=0;U<3;U++)r[g+U]*=22/N}}lever(e,t,i,s,r,a,o){const c=t*a-i*r,l=i*s-e*a,h=e*r-t*s;return(c*c+l*l+h*h)*o}shove(e,t,i,s,r,a,o,c,l,h){const{p:u,q:d}=this;u[e]+=a*l,u[e+1]+=o*l,u[e+2]+=c*l;const f=(s*c-r*o)*l*h*.5,m=(r*a-i*c)*l*h*.5,_=(i*o-s*a)*l*h*.5,v=d[t],g=d[t+1],y=d[t+2],M=d[t+3];this.put(t,v+f*M+m*y-_*g,g+m*M+_*v-f*y,y+_*M+f*g-m*v,M-f*v-m*g-_*y)}put(e,t,i,s,r){const a=this.q,o=Math.hypot(t,i,s,r);a[e]=t/o,a[e+1]=i/o,a[e+2]=s/o,a[e+3]=r/o}}const Qo=110;class RM{group=new Mn;material;magnet;mesh;clock=Se.begin;constructor(e){this.material=new vt({uniforms:{...kt,uKey:{value:new Ve(3.1,2.7,4.6)},uShow:{value:1},uDim:{value:new Ve(1,1,1)}},vertexShader:"varying vec3 vN, vW, vL; void main() { mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.); vW = w.xyz; vL = position + vec3(instanceMatrix[3].w); vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vN, vW, vL; uniform vec3 uKey, uDim; uniform float uShow; ${$t} ${li}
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
          c *= uDim * uShow; c = c / (1. + max(c.r, max(c.g, c.b)) * .55); float air = 1. - exp(-pow(max(length(cameraPosition - vW) - 60., 0.) * .0062, 1.3)); c = mix(c, haze(-v), air * uHaze); gl_FragColor = vec4(c, 1.); }`}),this.magnet=new AM(Qo,e),this.mesh=new Pc(Py(),this.material,Qo),this.mesh.frustumCulled=!1,this.group.add(this.mesh)}set onHit(e){this.magnet.onHit=e}set onRoll(e){this.magnet.onRoll=e}reset(){this.magnet.reset(),this.clock=Se.begin}scatter(e){this.magnet.scatter(e)}step(e){const t=this.clock+.016666666666666666;this.magnet.charge<1&&vy.some(i=>i>this.clock&&i<=t)&&this.scatter(!1),this.magnet.step(t,e),this.clock=t}draw(e){const t=this.magnet,i=new ht,s=new O,r=new Gt,a=new O;e.updateMatrixWorld();for(let o=0;o<Qo;o++)this.mesh.setMatrixAt(o,i.compose(s.fromArray(t.p,o*3),r.fromArray(t.q,o*4),a.setScalar(t.size[o])).premultiply(e.matrixWorld));this.mesh.instanceMatrix.needsUpdate=!0}}class CM{mesh;constructor(){this.mesh=new xt(new wr(900,48,32),new vt({side:sn,depthWrite:!1,uniforms:{...kt,uShow:{value:1}},vertexShader:"varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform float uShow; ${$t} ${li} ${Va} void main() { vec3 n = normalize(d); vec3 c = mix(mix(vec3(.002, .0018, .006), night(n), uNight), mix(haze(n), deep(n), uNight), uHaze); gl_FragColor = vec4(c * uShow, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9}}const PM=Math.PI*2;function LM(n,e,t){const i=t*.28,s=e/2,r=t/2,a=[[-s+i,r],[s-i,r],[s,r-i],[s,-r+i],[s-i,-r],[-s+i,-r],[-s,-r+i],[-s,r-i]],o=[],c=[],l=[],h=[],u=256;for(let f=0;f<8;f++){const m=a[f],_=a[(f+1)%8],v=_[0]-m[0],g=_[1]-m[1],y=Math.hypot(v,g),M=-g/y,w=v/y,A=o.length/3;for(let S=0;S<=u;S++)for(const[p,x]of[[m,0],[_,1]]){const T=S/u*PM,E=n+p[1];o.push(Math.cos(T)*E,Math.sin(T)*E,p[0]),c.push(Math.cos(T)*w,Math.sin(T)*w,M),l.push(S/u,f===0?1+(x?1-i/e:i/e)*.98:f===4?3+x:-1)}for(let S=0;S<u;S++){const p=A+S*2;h.push(p,p+2,p+1,p+1,p+2,p+3)}}const d=new bt;return d.setAttribute("position",new ct(o,3)),d.setAttribute("normal",new ct(c,3)),d.setAttribute("uv",new ct(l,2)),d.setIndex(h),d}function DM(){const e=new bt,t=ui(31),i=Float32Array.from({length:1500*4},t);e.setAttribute("position",new Ke(new Float32Array(1500*3),3)),e.setAttribute("aSeed",new Ke(i,4));const s=new vt({transparent:!0,depthWrite:!1,blending:Ms,uniforms:{uTime:{value:0},uShow:{value:0},uPixel:{value:800}},vertexShader:"attribute vec4 aSeed; uniform float uTime, uPixel, uShow; varying float vA; void main() { vec3 p = (aSeed.xyz - .5) * vec3(230., 170., 250.) + vec3(sin(uTime * .11 + aSeed.w * 40.) * 9., mod(uTime * (.5 + aSeed.w) * 1.3 + aSeed.y * 170., 170.) - aSeed.y * 170., cos(uTime * .09 + aSeed.x * 40.) * 9.); vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = .10 + .34 * pow(aSeed.w, 6.); gl_PointSize = clamp(s * uPixel / -mv.z, 1., 7.); vA = uShow * clamp(s * uPixel / -mv.z, .15, 1.) * (.4 + .6 * sin(uTime * .8 + aSeed.x * 60.)) * smoothstep(6., 30., -mv.z); }",fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(1.0, .88, 1.5) * max(vA, 0.) * smoothstep(.5, .1, d), 1.); }"}),r=new Sr(e,s);return r.frustumCulled=!1,r.renderOrder=6,r}class NM{group=new Mn;metal;plasma;rings=[];halo;constructor(){this.metal=new vt({side:Bt,transparent:!0,uniforms:{...kt,uShow:{value:0},uTime:{value:0},uNone:{value:0}},vertexShader:"varying vec3 vN, vW; varying vec2 vUv; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vN, vW; varying vec2 vUv; uniform float uShow, uTime; ${$t} ${li}
        float groove(float x, float w) { float d = fwidth(x); return 1. - smoothstep(w, w + max(d, .002) * 1.5, abs(x)); }
        float cut(vec2 p) { // graduations and invented characters, engraved in the outer and inner face
          float a = p.x * 360., s = 0.; s = max(s, groove(p.y - .10, .012)); s = max(s, groove(p.y - .90, .012)); s = max(s, groove(p.y - .36, .008));
          float f1 = abs(fract(a) - .5), f10 = abs(fract(a / 10.) - .5); s = max(s, (1. - smoothstep(.06, .06 + fwidth(a) * 1.5, .5 - f1)) * step(.10, p.y) * step(p.y, .24)); s = max(s, (1. - smoothstep(.012, .012 + fwidth(a / 10.) * 1.5, .5 - f10)) * step(.10, p.y) * step(p.y, .36));
          vec2 g = vec2(a / 5., (p.y - .42) / .42); if (g.y > 0. && g.y < 1.) { vec2 id = vec2(floor(g.x), 3.), q = vec2(fract(g.x), g.y); vec3 r = h33(vec3(id, 1.)), t = h33(vec3(id, 7.)); float d = 9.; vec2 A = vec2(.25 + .5 * r.x, .12 + .3 * r.y), B = vec2(.25 + .5 * t.x, .6 + .3 * t.y), C = vec2(.25 + .5 * r.z, .5); vec2 e = B - A, u = q - A; d = min(d, length(u - e * clamp(dot(u, e) / dot(e, e), 0., 1.))); e = C - B; u = q - B; d = min(d, length(u - e * clamp(dot(u, e) / dot(e, e), 0., 1.))); d = min(d, abs(length(q - vec2(.5, .34 + .3 * t.z)) - .13 * step(.45, t.x) - 9. * step(t.x, .45))); s = max(s, 1. - smoothstep(.045, .045 + fwidth(g.x) * 1.4, d)); }
          return s; }
        void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; float s = 0.; if (vUv.y > .999) { vec2 p = vec2(vUv.x, fract(vUv.y - (vUv.y >= 3. ? 3. : 1.))); s = cut(p); }
          float brush = vnoise(vec3(vUv.x * 2600., vUv.y * 40., 1.)); n = normalize(n + (brush - .5) * .10 * vec3(0., 0., 1.)); vec3 rf = reflect(-v, n); float wear = fbm(vW * .11); vec3 f0 = mix(vec3(.34, .31, .42), vec3(.66, .61, .74), wear); float fr = pow(1. - max(dot(n, v), 0.), 5.);
          vec3 c = (f0 + (1. - f0) * fr) * (studio(rf, .24) * .42 + haze(rf) * uHaze * .34); c = mix(c, vec3(.030, .022, .060) + vec3(.55, .42, 1.2) * .10, s * .92);
          float dist = length(cameraPosition - vW); vec3 air = mix(vec3(.004, .0035, .011), haze(-v) , uHaze); c = mix(c, air, (1. - exp(-pow(max(dist - 120., 0.) * .0034, 1.4))) * .85); gl_FragColor = vec4(c, uShow); }`});const e=[[58,3,1,.045,[.4,0,0]],[43.5,1.6,.7,.11,[.46,4.3,0]]];for(const[r,a,o,c,l]of e){const h=new xt(LM(r,a,o),this.metal);h.renderOrder=3,this.rings.push({mesh:h,speed:c,lean:l[0],phase:l[1]}),this.group.add(h)}const t=42e3,i=new Float32Array(t*4);for(let r=0;r<t*4;r++)i[r]=Math.random();const s=new bt;s.setAttribute("position",new Ke(new Float32Array(t*3),3)),s.setAttribute("aSeed",new Ke(i,4)),this.plasma=new vt({transparent:!0,depthWrite:!0,blending:Ms,uniforms:{uTime:{value:0},uShow:{value:0},uRadius:{value:47},uPixel:{value:800},uWild:{value:.3}},vertexShader:`attribute vec4 aSeed; uniform float uTime, uRadius, uPixel, uWild, uShow; varying float vA; varying vec3 vC; ${$t}
        void main() { float life = fract(aSeed.w + uTime * (.22 + .3 * aSeed.z)), a = aSeed.x * 6.28318 + uTime * .55 + life * .9 * (aSeed.z - .2); vec3 ring = vec3(cos(a), 0., sin(a)); vec3 q = ring * 2.4 + vec3(0., uTime * .5, 0.);
          vec3 tear = vec3(vnoise(q * 1.7) - .5, vnoise(q * 1.7 + 17.) - .5, vnoise(q * 1.7 + 41.) - .5); float loose = pow(aSeed.y, 1.7) * (1. + 5. * uWild * vnoise(q * .8 + 5.)); float rag = smoothstep(.30, .62, vnoise(ring * 3.1 + vec3(0., uTime * .7, 0.))); vec3 p = ring * (uRadius + (aSeed.z - .5) * 1.6) + tear * (3.2 + 15. * loose * life) + vec3(0., (aSeed.y - .5) * .7, 0.) + ring * loose * life * 7.;
          vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = mix(.75, .22, loose) * (1. - life * .6); gl_PointSize = clamp(s * uPixel / -mv.z * .58, 1.2, 6.5); vA = (1. - life) * smoothstep(0., .1, life) * uShow * mix(.62, .8, loose) * (.22 + .95 * rag); vC = mix(vec3(1.6, 1.5, 2.6), vec3(.42, .36, 1.9), smoothstep(.0, .8, loose + life * .5)); }`,fragmentShader:"varying float vA; varying vec3 vC; void main() { float d = length(gl_PointCoord - .5); if (d > .46 || vA < .02) discard; float a = smoothstep(.5, .08, d); gl_FragColor = vec4(vC * a * vA * .62, 1.); }"}),this.halo=new Sr(s,this.plasma),this.halo.frustumCulled=!1,this.halo.renderOrder=4,this.group.add(this.halo)}place(e,t,i,s){const r=new O(0,0,1),a=new O(1,0,0),o=new Gt,c=new Gt().setFromUnitVectors(r,s.clone().sub(i).normalize());this.group.position.copy(i);for(const l of this.rings){const h=l.phase+e*l.speed*9,u=l.lean+.13*Math.sin(e*.8+l.phase)+t*.12;l.mesh.quaternion.copy(c).multiply(o.setFromAxisAngle(r,h)).multiply(new Gt().setFromAxisAngle(a,u)).multiply(new Gt().setFromAxisAngle(r,e*l.speed*4-h))}this.halo.rotation.set(.3+.07*Math.sin(e*.5)+t*.05,0,.1+.05*Math.cos(e*.37))}}const cf=[{at:-1,from:[0,0,112],aim:[0,0,0],fov:38},{at:Se.glass,from:[0,0,136],aim:[0,-7,0],fov:38},{at:Se.flake,from:[0,-9,188],aim:[0,-31,0],fov:38}],IM=n=>cf.findLast(e=>n>=e.at)??cf[0],uf="float a = .5 + .5 * sin(t * .92 + 1.3 * sin(t * .37)), b = .5 + .5 * sin(t * .53 + 2. + .8 * sin(t * .23)); return a * a * (3. - 2. * a) * (.40 + .60 * b);";class UM{hand=new Fe;charge=0;to=new Fe;roll(e){this.to.lerp(this.hand,.03),this.rock.rotation.set(.25+.13*Math.sin(e*.17)-.3*this.to.y,.085*e+.32*Math.sin(e*.13)+.42*this.to.x,.1*Math.sin(e*.11+1))}group=new Mn;uniforms={...kt,uTime:{value:0},uGlow:{value:0},uOpen:{value:0},uFade:{value:1},uAir:{value:1}};rock;air;constructor(){const e=`uniform float uTime;
      float breath(float t) { ${uf} }
      vec4 cells(vec3 p) { vec3 i = floor(p), f = fract(p), id = vec3(0.); float a = 8., b = 8.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), o = h33(i + g), r = g + o - f; float d = dot(r, r); if (d < a) { b = a; a = d; id = i + g + o; } else if (d < b) b = d; } return vec4(id, sqrt(b) - sqrt(a)); }
      vec3 warp(vec3 p) { return p * .98 + .75 * (vec3(vnoise(p * 1.9), vnoise(p * 1.9 + 9.), vnoise(p * 1.9 + 21.)) - .5) + .20 * (vec3(vnoise(p * 7.), vnoise(p * 7. + 9.), vnoise(p * 7. + 21.)) - .5); }
      float seam(vec3 p) { return cells(warp(p)).w; }
      // a breath goes through the stone from one side to the other, and that side wanders
      float late(vec3 p) { return 1.1 * (1. + dot(normalize(p + .01), normalize(vec3(sin(uTime * .11), cos(uTime * .17), sin(uTime * .07 + 2.) + .3)))); }
      float shape(vec3 p) { vec4 c = cells(warp(p)); float up = .035 * breath(uTime - late(c.xyz)) + .05 * vnoise(c.xyz * 3. + uTime * .16); // every plate rides on it for itself
        return 1. + .34 * (fbm(p * 1.4 + 3.) - .45) + .13 * (abs(vnoise(p * 2.6 + 8.) - .5) * 2. - .4) + .03 * (vnoise(p * 7.) - .5) - .07 * smoothstep(.12, .0, c.w) + up * smoothstep(.0, .10, c.w); }`;this.rock=new xt(new Uc(1,60),new vt({uniforms:this.uniforms,transparent:!0,vertexShader:`centroid varying vec3 vL, vW, vN; uniform float uOpen; ${$t} ${e}
          void main() { vec3 p = normalize(position), t = normalize(cross(p, vec3(.31, .9, .2))), b = cross(p, t); float e = .012; vec3 a0 = p * shape(p), a1 = normalize(p + t * e), a2 = normalize(p + b * e); a1 *= shape(a1); a2 *= shape(a2); vec3 n = normalize(cross(a1 - a0, a2 - a0)); if (dot(n, p) < 0.) n = -n; vL = p; vN = normalize(mat3(modelMatrix) * n); vec4 w = modelMatrix * vec4(a0, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`centroid varying vec3 vL, vW, vN; uniform float uGlow, uOpen, uFade; ${$t} ${li} ${e}
          void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); n = normalize(n - (dnoise(vL * 9.) - n * dot(dnoise(vL * 9.), n)) * .16 - (dnoise(vL * 26.) - n * dot(dnoise(vL * 26.), n)) * .06);
            float s = seam(vL), px = min(fwidth(s), .05) + .002, facing = smoothstep(.04, .34, dot(normalize(vN), v)), now = breath(uTime - late(vL)), live = .34 + .55 * vnoise(vL * 2.2 + vec3(0., -uTime * .32, uTime * .11)) + .55 * now, alive = smoothstep(.30, .56, vnoise(vL * 1.5 + 11.)), wide = (.006 + .075 * pow(vnoise(vL * 2.7 + 4.), 2.)) * (.25 + .75 * uGlow) * (1. + .45 * now) * alive + uOpen * 1.6; float core = smoothstep(wide + px, wide * .35, s) * facing, lip = exp(-max(s - wide, 0.) * 26.) * alive * facing; // at the rim a crack is thinner than a pixel, and would glitter
            float rough = fbm3(vL * 3.); vec3 rock = mix(vec3(.006, .005, .008), vec3(.034, .027, .038), rough * rough * 1.6) * (.25 + 1.6 * max(dot(n, normalize(vec3(-.5, .8, .5))), 0.)); vec3 c = rock + (.04 + .3 * rough) * studio(reflect(-v, n), .35) * (.04 + .18 * pow(1. - max(dot(n, v), 0.), 4.));
            float vein = .55 + .9 * vnoise(vL * 5. + vec3(0., -uTime * .55, 0.)); c += vec3(.24, .085, .80) * lip * .60 * uGlow * live * vein; c = mix(c, (vec3(1.5, .85, 3.4) + vec3(3.4, 2.7, 3.2) * smoothstep(wide * .5, 0., s)) * vein * live * 1.35, core * smoothstep(0., .15, uGlow)); c += vec3(2.2, 1.5, 4.) * uOpen * uOpen; gl_FragColor = vec4(c, uFade); }`})),this.air=new xt(new Ti(1,1),new vt({uniforms:this.uniforms,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ms,vertexShader:"varying vec2 q; void main() { q = position.xy * 2.; vec4 c = viewMatrix * modelMatrix[3]; c.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec2 q; uniform float uTime, uGlow, uOpen, uAir; ${$t} float breath(float t) { ${uf} } void main() { float r = length(q); vec2 d = q / max(r, .001); float ray = .55 + .9 * vnoise(vec3(d * 2.6, uTime * .13)) * vnoise(vec3(d * 7., uTime * .21 + 4.)), smoke = .6 + .8 * fbm(vec3(q * 3.2 + vec2(0., -uTime * .06), uTime * .05)); float a = (exp(-r * r * 9.) * .55 + exp(-r * 4.2) * .5 * ray) * smoke * smoothstep(1., .55, r); gl_FragColor = vec4(vec3(.100, .066, .32) * a * uGlow * (.78 + .32 * breath(uTime - 1.1)) * (1. + 14. * uOpen) * uAir, 1.); }`})),this.air.frustumCulled=!1,this.air.renderOrder=.5,this.rock.renderOrder=1,this.group.add(this.rock,this.air)}place(e,t,i,s,r,a){this.uniforms.uAir.value=(1-s)**1.5;const o=1-(1-s)**2,c=o<.4?1+3.5*o:2.4+5*(o-.4);this.uniforms.uTime.value=t;const l=this.charge;this.uniforms.uGlow.value=i*(1+.35*l),this.uniforms.uOpen.value=Math.min(1,.55*Math.min(1,o*1.6)+.07*l*l*(1-o)),this.uniforms.uFade.value=Math.max(0,1-Math.max(0,(o-.35)/.6))**3.5;const h=(2.6+3.6*Math.min(1,i))*c*r*(1+.5*l*o)*(1-.07*l*(1-o));this.rock.scale.setScalar(Math.max(.001,h)),this.roll(t),this.rock.material.depthTest=a,this.rock.renderOrder=a?1:7,this.air.scale.setScalar(74*r*(1+.35*(c-1))),this.group.position.copy(e);{const u=.1*l*l*(1-o)*r;this.group.position.x+=u*Math.sin(t*71),this.group.position.y+=u*Math.sin(t*83+1)}this.group.visible=s<1}}const jo=1.36,FM=.97,OM=.5,hf=25,ff=.04;class kM{constructor(e,t){this.rest=e,this.n=e.length/3,this.now=e.slice(),this.last=e.slice(),this.hold=new Float32Array(this.n);const i=new Set,s=[];for(let r=0;r<t.length;r+=3)for(let a=0;a<3;a++){const o=t[r+a],c=t[r+(a+1)%3],l=Math.min(o,c)*65536+Math.max(o,c);i.has(l)||(i.add(l),s.push(o,c))}this.thread=Uint16Array.from(s),this.length=Float32Array.from({length:s.length/2},(r,a)=>Math.hypot(...[0,1,2].map(o=>e[s[a*2]*3+o]-e[s[a*2+1]*3+o])))}rest;hooks=[];strain=0;get hung(){let e=0;for(const t of this.hooks)e+=Math.min(1,Math.hypot(t.at.x-this.rest[t.point],t.at.y-this.rest[t.point+1],t.at.z-this.rest[t.point+2])/30);return e}hang(){this.held<0||(this.hooks.push({point:this.held,hold:this.hold.map(e=>Math.max(0,(e-.42)/.58)),at:this.goal.clone(),since:this.strain}),this.held=-1)}unhook(e,t){let i=t,s=-1;if(this.hooks.forEach((c,l)=>{const h=Math.hypot(c.at.x-e.x,c.at.y-e.y);h<i&&(i=h,s=l)}),s<0)return!1;const[r]=this.hooks.splice(s,1),a=this.rest,o=r.point;this.held=o;for(let c=0;c<this.n;c++){const l=Math.hypot(a[c*3]-a[o],a[c*3+1]-a[o+1],a[c*3+2]-a[o+2]);this.hold[c]=l<hf?Math.max(0,1-ff*l):0}return this.goal.copy(r.at),this.grip.set(a[o],a[o+1],a[o+2]),!0}drop(){return this.hooks.shift()!==void 0}now;last;n;thread;length;hold;held=-1;awake=0;goal=new O;tension=0;lean=new O;grip=new O(0,0,-999);get stirs(){return this.awake>0}get holding(){return this.held>=0}grab(e){let t=1/0;const i=this.now,s=this.rest;for(let a=0;a<i.length;a+=3){const o=(i[a]-e.x)**2+(i[a+1]-e.y)**2+(i[a+2]-e.z)**2;o<t&&(t=o,this.held=a)}const r=this.held;for(let a=0;a<this.n;a++){const o=Math.hypot(s[a*3]-s[r],s[a*3+1]-s[r+1],s[a*3+2]-s[r+2]);this.hold[a]=o<hf?Math.max(0,1-ff*o):0}this.grip.set(s[r],s[r+1],s[r+2]),this.goal.set(i[r],i[r+1],i[r+2])}drag(e){this.goal.copy(e)}release(){this.held=-1}reset(){this.hooks.length=0,this.held=-1,this.awake=0,this.now.set(this.rest),this.last.set(this.rest),this.tension=0,this.lean.set(0,0,0)}stretch(){this.strain+=1/120;const{now:e,rest:t,n:i}=this,s=this.held>=0?[...this.hooks,{point:this.held,hold:this.hold,at:this.goal}]:this.hooks,r=s.map((a,o)=>{const c=o<this.hooks.length?Math.max(0,this.strain-this.hooks[o].since-.42):0,l=o<this.hooks.length?1-.13*(1-Math.exp(-6*c)*Math.cos(11*c))+.022*Math.sin(this.strain*1.35+o*1.9):1,h=a.point;return[t[h]+(a.at.x-t[h])*l-e[h],t[h+1]+(a.at.y-t[h+1])*l-e[h+1],t[h+2]+(a.at.z-t[h+2])*l-e[h+2]]});for(let a=0,o=0;a<i;a++,o+=3){let c=0,l=0,h=0,u=0,d=0;for(let f=0;f<s.length;f++){const m=s[f].hold[a];if(m>0){const _=m*m*m;c+=r[f][0]*m*_,l+=r[f][1]*m*_,h+=r[f][2]*m*_,u+=_,d++}}d&&u>1e-6&&(e[o]+=c/u,e[o+1]+=l/u,e[o+2]+=h/u)}}step(){const{now:e,last:t,rest:i,n:s,thread:r,length:a,hold:o,held:c}=this;if(c>=0||this.hooks.length?this.awake=150:this.awake>0&&this.awake--,this.awake<=0)return this.tension>0?(this.reset(),!0):!1;for(let l=0;l<s*3;l+=3){const h=e[l],u=e[l+1],d=e[l+2],f=i[l]-h,m=i[l+1]-u,_=i[l+2]-d,v=f*f+m*m+_*_<(i[l]-t[l])**2+(i[l+1]-t[l+1])**2+(i[l+2]-t[l+2])**2?OM:FM;e[l]+=(h-t[l])*v+f*jo,e[l+1]+=(u-t[l+1])*v+m*jo,e[l+2]+=(d-t[l+2])*v+_*jo,t[l]=h,t[l+1]=u,t[l+2]=d}for(let l=0;l<2;l++){if(this.hooks.length)this.stretch();else if(c>=0){const h=this.goal.x-e[c],u=this.goal.y-e[c+1],d=this.goal.z-e[c+2];for(let f=0,m=0;f<s;f++,m+=3){const _=o[f];_>0&&(e[m]+=h*_,e[m+1]+=u*_,e[m+2]+=d*_)}}for(let h=0,u=a.length;h<u;h++){const d=l?u-1-h:h,f=r[d*2]*3,m=r[d*2+1]*3,_=e[m]-e[f],v=e[m+1]-e[f+1],g=e[m+2]-e[f+2],y=Math.sqrt(_*_+v*v+g*g);if(y===0)continue;const M=.5*(1-a[d]/y);e[f]+=_*M,e[f+1]+=v*M,e[f+2]+=g*M,e[m]-=_*M,e[m+1]-=v*M,e[m+2]-=g*M}}return c>=0?this.lean.set(e[c]-i[c],e[c+1]-i[c+1],e[c+2]-i[c+2]):this.lean.multiplyScalar(.8),this.tension=Math.min(1,this.lean.length()/30),!0}}const cr=1,jd=8,Wn=1/60/jd,df=12;function*zM(n,e,t=130){const i=ui(11),s=n.position,r=s.length/3,a=[],o=new Float32Array(r).fill(1e9),c=x=>{let T=1;for(const E of e)T=Math.min(T,.52+.48*Math.min(1,Math.hypot(s[x*3]-E.on[0],s[x*3+1]-E.on[1],s[x*3+2]-E.on[2])/13));return T},l=new Float32Array(r);for(let x=0;x<r;x++)l[x]=(.75+.5*i())/c(x);for(let x=7,T=0;T<t;T++){yield,a.push(x);let E=-1,C=0;for(let P=0;P<r;P++){const L=Math.hypot(s[P*3]-s[x*3],s[P*3+1]-s[x*3+1],s[P*3+2]-s[x*3+2]);L<o[P]&&(o[P]=L);const N=o[P]*l[P];N>E&&(E=N,C=P)}x=C}const h=Float64Array.from(a.flatMap(x=>[s[x*3],s[x*3+1],s[x*3+2]])),u=(x,T)=>Math.hypot(s[x*3]-h[T*3],s[x*3+1]-h[T*3+1],s[x*3+2]-h[T*3+2]),d=[],f=new Map,m=[],_=[],v=[],g=[],y=[],M=new Int16Array(r),w=new Map;for(let x=0;x<r;x++){x%256===0&&(yield);let T=1e9,E=0;const C=new Float32Array(t);for(let L=0;L<t;L++)C[L]=u(x,L),C[L]<T&&(T=C[L],E=L);M[x]=E;const P=[];for(let L=0;L<t;L++)C[L]<T+1.7&&P.push(L);d.push(P)}const A=(x,T)=>{const E=x*256+T;let C=f.get(E);if(C===void 0){C=m.length/3,f.set(E,C);for(let P=0;P<3;P++)m.push(s[x*3+P]),_.push(n.normal[x*3+P]);for(let P=0;P<4;P++)v.push(n.info[x*4+P]);g.push(T)}return C},S=new Float64Array(t),p=new Float64Array(t*3);for(let x=0;x<n.index.length;x+=3){x%1536===0&&(yield);const[T,E,C]=[n.index[x],n.index[x+1],n.index[x+2]],P=new Set([...d[T],...d[E],...d[C]]);for(const N of P)y.push(A(T,N),A(E,N),A(C,N));const L=M[T];S[L]++;for(let N=0;N<3;N++)p[L*3+N]+=s[T*3+N];for(const[N,U]of[[T,E],[E,C],[C,T]]){const B=Math.min(M[N],M[U]),I=Math.max(M[N],M[U]);if(B!==I){const W=w.get(B*256+I)??[0,0,0,0];W[0]++;for(let q=0;q<3;q++)W[q+1]+=(s[N*3+q]+s[U*3+q])/2;w.set(B*256+I,W)}}}return{R:i,S:h,pos:m,nor:_,inf:v,own:g,idx:y,area:S,sum:p,touch:w,n:t}}class BM{constructor({R:e,S:t,pos:i,nor:s,inf:r,own:a,idx:o,area:c,sum:l,touch:h,n:u},d,f,m,_){this.begin=d,this.knocks=f,this.pose=m,this.water=_,this.count=u;const v=this.geometry;v.setAttribute("position",new ct(i,3)),v.setAttribute("aRest",new ct(i,3)),v.setAttribute("normal",new ct(s,3)),v.setAttribute("aInfo",new Ke(Uint8Array.from(r),4,!0)),v.setAttribute("aShard",new ct(a,1)),v.setIndex(o),v.boundingSphere=new hi(new O,120);const g=p=>new Float64Array(u*p),y=[...h.entries()].filter(([,p])=>p[0]>3);this.c=g(3),this.r=g(1),this.mass=g(1),this.p=g(3),this.q=g(4),this.v=g(3),this.w=g(3),this.p0=g(3),this.q0=g(4),this.held=new Uint8Array(u),this.grip=g(1),this.lost=new Uint8Array(u),this.free=new Uint8Array(u);for(let p=0;p<u;p++){const x=Math.max(1,c[p]);for(let T=0;T<3;T++)this.c[p*3+T]=c[p]?l[p*3+T]/x:t[p*3+T];this.r[p]=Math.max(.6,Math.sqrt(x*.055)),this.mass[p]=Math.max(.15,x/550)}this.pair=new Int16Array(y.length*2),this.mid=new Float64Array(y.length*3),this.force=new Float64Array(y.length),this.whole=new Uint8Array(y.length),this.slot=new Int32Array(y.length*2).fill(-1);const M=df+1,w=new Float32Array(M*u*4).fill(-1),A=new Uint8Array(u);for(let p=0;p<u;p++)w.set([t[p*3],t[p*3+1],t[p*3+2],this.r[p]],p*M*4);y.forEach(([p,x],T)=>{const E=p>>8,C=p&255;this.pair[T*2]=E,this.pair[T*2+1]=C;for(let P=0;P<3;P++)this.mid[T*3+P]=x[P+1]/x[0];this.force[T]=Math.sqrt(x[0])*(.35+1.3*e()*e())});for(let p=0;p<u;p++){const x=Array.from({length:u},(C,P)=>P).filter(C=>C!==p).sort((C,P)=>Math.hypot(t[C*3]-t[p*3],t[C*3+1]-t[p*3+1],t[C*3+2]-t[p*3+2])-Math.hypot(t[P*3]-t[p*3],t[P*3+1]-t[p*3+1],t[P*3+2]-t[p*3+2])),T=x.filter(C=>h.has(Math.min(C,p)*256+Math.max(C,p))),E=[...T,...x.filter(C=>!T.includes(C))].slice(0,df);for(const C of E){const P=(p*M+1+A[p])*4;w.set([t[C*3],t[C*3+1],t[C*3+2],0],P),y.forEach((L,N)=>{this.pair[N*2]===p&&this.pair[N*2+1]===C&&(this.slot[N*2]=P+3),this.pair[N*2]===C&&this.pair[N*2+1]===p&&(this.slot[N*2+1]=P+3)}),A[p]++}}const S=(p,x,T)=>{const E=new Cc(p,x,T,Nn,mn);return E.needsUpdate=!0,E};this.map=S(w,M,u),this.pieces=S(new Float32Array(u*8),2,u),this.clock=d,this.reset()}begin;knocks;pose;water;geometry=new bt;count;pieces;map;c;r;mass;p;q;v;w;p0;q0;pair;mid;force;whole;held;grip;lost;slot;clock;splashes=[];struck=[];free;onBreak=()=>{};onSplash=()=>{};listen=-1;worn;running=[];blows=[];burstAt=-1;onBurst=()=>{};ends=1/0;hairlines=[];drawn=0;burst(e=new O(0,3,9)){this.burstAt>=0||this.left===0||(this.struck.push({at:this.clock+.001,on:[e.x,e.y,e.z],push:[0,14,92],reach:60,all:!0}),this.burstAt=this.clock,this.now-this.clock<.3&&this.onBurst())}slowed(e){const t=e-this.burstAt;return this.burstAt<0||t<.13?e:this.burstAt+(t<cr?.13+(t-.13)*.09:.13+(cr-.13)*.09+t-cr)}strained=0;head=new ht;turn=new Gt;reset(){const e=ui(5);this.clock=this.begin,this.frame(this.begin),this.splashes.length=0,this.was=1,this.listen=-1,this.worn=new Float64Array(this.whole.length),this.running.length=this.blows.length=0,this.strained=0,this.burstAt=-1,this.now=-1,this.drawn=0,this.struck.length=0;const t=new O;for(let s=0;s<this.count;s++)t.set(this.c[s*3],this.c[s*3+1],this.c[s*3+2]).applyMatrix4(this.head),this.p.set([t.x,t.y,t.z],s*3),this.q.set([this.turn.x,this.turn.y,this.turn.z,this.turn.w],s*4),this.held[s]=1,this.lost[s]=this.free[s]=0,this.grip[s]=1.1+1.6*e();this.v.fill(0),this.w.fill(0),this.whole.fill(1);const i=this.map.image.data;for(const s of this.slot)s>=0&&(i[s]=0);this.map.needsUpdate=!0}frame(e){const t=this.pose(e);this.turn.copy(t.q),this.head.makeRotationFromQuaternion(this.turn).setPosition(t.x,t.y,t.z)}get broken(){let e=0;for(const t of this.whole)e+=1-t;return e/this.whole.length}get sound(){return!this.struck.length&&!this.blows.length&&!this.drawn&&!this.knocks.some(e=>e.at>this.begin&&e.at-1/30<=this.clock)}get left(){let e=0;for(const t of this.held)e+=t;return e/this.count}nearest(e,t,i){let s=8,r=-1;for(let a=0;a<this.count;a++)if(this.held[a]){const o=Math.hypot(this.c[a*3]-e,this.c[a*3+1]-t,this.c[a*3+2]-i);o<s&&(s=o,r=a)}return r}strike(e,t){if(this.nearest(e.x,e.y,e.z)<0)return!1;if(this.crack(e)<1)return!0;if(this.left<.74)return this.burst(e),!0;const i=Math.min(3,this.struck.filter(r=>Math.hypot(r.on[0]-e.x,r.on[1]-e.y,r.on[2]-e.z)<9).length),s=new O(e.x*.07,.25+e.y*.012,.8).normalize().addScaledVector(t,-.3).multiplyScalar(62+10*i);return this.struck.push({at:this.clock+.001,on:[e.x,e.y,e.z],push:[s.x,s.y,s.z],reach:5.8+1.2*i}),!0}crack(e){const{mid:t,worn:i,whole:s,force:r,running:a}=this,o=this.blows.reduce((h,u)=>h+Math.exp(-u.distanceToSquared(e)/60),0),c=6.5+1.6*Math.min(5,o);this.blows.push(e.clone());for(let h=0;h<i.length;h++){const u=Math.hypot(t[h*3]-e.x,t[h*3+1]-e.y,t[h*3+2]-e.z),d=i[h],f=.5+.8*(r[h]*7.31%1);i[h]+=Math.exp(-((u/c)**2)),s[h]&&d<f&&i[h]>=f&&a.push([h,this.clock+u*.045])}const l=.35*(1-this.left)*this.count*.1;return this.strained=Math.min(1,(1+o+Math.min(1.5,l)+.05*this.blows.length)/4.6)}now=-1;asleep=!1;to(e){if(this.asleep)return;for(e<this.now-1e-4&&this.reset(),this.now=e,this.burstAt<0&&e>=this.ends&&this.left>0&&(this.run(this.ends),this.burst());this.drawn<this.hairlines.length&&this.hairlines[this.drawn][0]<=e;){const[i,s,r,a,o]=this.hairlines[this.drawn++],{mid:c,worn:l,whole:h,force:u}=this;if(!(this.burstAt>=0))for(let d=0;d<l.length;d++){const f=Math.hypot(c[d*3]-s,c[d*3+1]-r,c[d*3+2]-a),m=l[d],_=.5+.8*(u[d]*7.31%1);l[d]+=.95*Math.exp(-((f/o)**2)),h[d]&&m<_&&l[d]>=_&&this.running.push([d,i+f*.03])}}const t=this.slowed(e);t<this.clock-1e-4&&this.reset(),this.run(t)}run(e){if(this.running.length)for(let i=this.running.length-1;i>=0;i--)this.running[i][1]<=e&&(this.part(this.running[i][0]),this.running.splice(i,1));const t=Math.min(...[...this.knocks,...this.struck].map(i=>i.at>this.begin?i.at:1/0))-1/60;if(this.clock<t){this.clock=Math.min(e,t),this.frame(this.clock);const i=new O;for(let s=0;s<this.count;s++)i.set(this.c[s*3],this.c[s*3+1],this.c[s*3+2]).applyMatrix4(this.head).toArray(this.p,s*3),this.turn.toArray(this.q,s*4)}for(;this.clock+1/60<=e+1e-6;)this.step(this.clock+1/60)}step(e){const{p:t,v:i,w:s,c:r,mass:a,count:o,lost:c,r:l}=this,h=new O;for(const u of[...this.knocks,...this.struck])if(u.at>this.clock&&u.at<=e){this.frame(u.at-.001);const d=this.struck.includes(u);if(d&&this.listen<0&&(this.listen=e+.07,this.was=this.left),d)if(u.all)this.held.fill(0);else{const f=this.nearest(...u.on);f>=0&&(this.held[f]=0,this.free[f]=1)}for(let f=0;f<o;f++){const m=f*3,_=Math.hypot(r[m]-u.on[0],r[m+1]-u.on[1],r[m+2]-u.on[2])/u.reach,v=Math.exp(-_*_);if(v<.01)continue;d&&(v>.3||u.all)&&(this.free[f]=1),h.set(r[m]-u.on[0],r[m+1]-u.on[1],r[m+2]-u.on[2]+5).normalize().multiplyScalar(.75*Math.hypot(...u.push)).add(new O(...u.push).multiplyScalar(.55)).multiplyScalar(v/Math.sqrt(a[f]+.35)).applyQuaternion(this.turn),i[m]+=h.x,i[m+1]+=h.y,i[m+2]+=h.z;const g=1.6*v/l[f];s[m]+=h.y*g,s[m+1]-=h.x*g,s[m+2]+=(h.x-h.y)*g*.5}}this.frame(this.clock);for(let u=0;u<jd;u++)this.sub(this.clock+(u+1)*Wn);for(let u=0;u<o;u++)c[u]===1&&t[u*3+1]<this.water&&(c[u]=2,this.splashes.push([this.burstAt<0?e:this.now,t[u*3],t[u*3+2],l[u]]),this.free[u]&&this.onSplash(l[u]),i[u*3]*=.2,i[u*3+1]*=.15,i[u*3+2]*=.2);this.clock=e,this.listen>0&&e>=this.listen&&(this.listen=-1,this.burstAt<0&&this.onBreak(Math.round((this.was-this.left)*this.count)))}was=1;sub(e){const{p:t,q:i,v:s,w:r,p0:a,q0:o,c,count:l,held:h,lost:u,grip:d,pair:f,mid:m,force:_,whole:v,r:g}=this,y=new O,M=this.turn;for(let S=0;S<l;S++)if(h[S]){const p=S*3;y.set(c[p],c[p+1],c[p+2]).applyMatrix4(this.head),t[p]-=y.x,t[p+1]-=y.y,t[p+2]-=y.z}const w=M.clone().invert(),A=new Gt;this.frame(e),w.premultiply(M);for(let S=0;S<l;S++)if(h[S]){const p=S*3;y.set(c[p],c[p+1],c[p+2]).applyMatrix4(this.head),t[p]+=y.x,t[p+1]+=y.y,t[p+2]+=y.z,A.fromArray(i,S*4).premultiply(w).toArray(i,S*4)}for(let S=0;S<l;S++){const p=S*3,x=S*4;if(u[S]){s[p+1]-=(u[S]===2?5:46)*Wn;const I=Math.exp(-(u[S]===2?3:.15)*Wn);for(let W=0;W<3;W++)s[p+W]*=I,r[p+W]*=I}else if(!h[S]){y.set(c[p]*1.16,c[p+1]*1.05,c[p+2]*1.2+1.5).applyMatrix4(this.head);const I=Math.exp(-2.1*Wn);for(let q=0;q<3;q++)s[p+q]=(s[p+q]+((q?q===1?y.y:y.z:y.x)-t[p+q])*9*Wn)*I,r[p+q]*=Math.exp(-.55*Wn);const W=Math.hypot(y.x-t[p],y.y-t[p+1],y.z-t[p+2]);(this.free[S]?W>5:W>13&&S*.618%1>.66)&&(u[S]=1)}h[S]&&Math.hypot(s[p],s[p+1],s[p+2])>17*d[S]&&(h[S]=0);for(let I=0;I<3;I++)a[p+I]=t[p+I],t[p+I]+=s[p+I]*Wn;const T=i[x],E=i[x+1],C=i[x+2],P=i[x+3],L=Wn*.5,N=r[p],U=r[p+1],B=r[p+2];o[x]=T,o[x+1]=E,o[x+2]=C,o[x+3]=P,this.put(x,T+L*(N*P+U*C-B*E),E+L*(U*P+B*T-N*C),C+L*(B*P+N*E-U*T),P-L*(N*T+U*E+B*C))}for(let S=0;S<v.length;S++){if(!v[S])continue;const p=f[S*2],x=f[S*2+1];this.arm(p,m,S*3,Ys),this.arm(x,m,S*3,Ks);const T=t[x*3]+Ks[0]-t[p*3]-Ys[0],E=t[x*3+1]+Ks[1]-t[p*3+1]-Ys[1],C=t[x*3+2]+Ks[2]-t[p*3+2]-Ys[2],P=Math.hypot(T,E,C),L=1-Math.abs(i[p*4]*i[x*4]+i[p*4+1]*i[x*4+1]+i[p*4+2]*i[x*4+2]+i[p*4+3]*i[x*4+3]);if(P>.055*_[S]||L>9e-4*_[S]||u[p]||u[x]){this.part(S);continue}P>1e-7&&this.pull(p,x,Ys,Ks,T/P,E/P,C/P,P);for(let N=0;N<4;N++){const U=i[p*4]*i[x*4]+i[p*4+1]*i[x*4+1]+i[p*4+2]*i[x*4+2]+i[p*4+3]*i[x*4+3]<0?-1:1,B=(i[p*4+N]+U*i[x*4+N])/2;i[p*4+N]+=(B-i[p*4+N])*.5,i[x*4+N]+=(U*B-i[x*4+N])*.5}this.norm(p*4),this.norm(x*4)}for(let S=0;S<l;S++){const p=S*3,x=S*4;if(h[S]){y.set(c[p],c[p+1],c[p+2]).applyMatrix4(this.head);const T=y.x-t[p],E=y.y-t[p+1],C=y.z-t[p+2];if(Math.hypot(T,E,C)>.075*d[S])h[S]=0;else{t[p]+=T*.55,t[p+1]+=E*.55,t[p+2]+=C*.55;const L=i[x]*M.x+i[x+1]*M.y+i[x+2]*M.z+i[x+3]*M.w<0?-1:1;i[x]+=(L*M.x-i[x])*.5,i[x+1]+=(L*M.y-i[x+1])*.5,i[x+2]+=(L*M.z-i[x+2])*.5,i[x+3]+=(L*M.w-i[x+3])*.5,this.norm(x)}}else if(!u[S]){y.set(t[p],t[p+1],t[p+2]).applyMatrix4(GM.copy(this.head).invert());const T=y.x/10.5,E=(y.y-2)/13,C=(y.z+1)/12,P=Math.hypot(T,E,C);P<1&&P>0&&(y.set(y.x/P,(y.y-2)/P+2,(y.z+1)/P-1).applyMatrix4(this.head),t[p]+=(y.x-t[p])*.12,t[p+1]+=(y.y-t[p+1])*.12,t[p+2]+=(y.z-t[p+2])*.12)}}for(let S=0;S<l;S++)if(!h[S]&&u[S]<2){for(let p=S+1;p<l;p++)if(!h[p]&&u[p]<2){const x=t[p*3]-t[S*3],T=t[p*3+1]-t[S*3+1],E=t[p*3+2]-t[S*3+2],C=(g[S]+g[p])*.42,P=x*x+T*T+E*E;if(P<C*C&&P>0){const L=Math.sqrt(P),N=(C-L)/L*.25;t[S*3]-=x*N,t[S*3+1]-=T*N,t[S*3+2]-=E*N,t[p*3]+=x*N,t[p*3+1]+=T*N,t[p*3+2]+=E*N}}}for(let S=0;S<l;S++){const p=S*3,x=S*4;for(let se=0;se<3;se++)s[p+se]=(t[p+se]-a[p+se])/Wn;const T=Math.hypot(s[p],s[p+1],s[p+2]);if(T>160)for(let se=0;se<3;se++)s[p+se]*=160/T;const E=i[x],C=i[x+1],P=i[x+2],L=i[x+3],N=-o[x],U=-o[x+1],B=-o[x+2],I=o[x+3],W=L*I-E*N-C*U-P*B,q=2/Wn*(W<0?-1:1);r[p]=q*(L*N+E*I+C*B-P*U),r[p+1]=q*(L*U-E*B+C*I+P*N),r[p+2]=q*(L*B+E*U-C*N+P*I);const X=Math.hypot(r[p],r[p+1],r[p+2]);if(X>14)for(let se=0;se<3;se++)r[p+se]*=14/X}}part(e){this.whole[e]=0;const t=this.map.image.data;for(const i of[this.slot[e*2],this.slot[e*2+1]])i>=0&&(t[i]=1);this.map.needsUpdate=!0}arm(e,t,i,s){const r=this.q,a=e*4,o=t[i]-this.c[e*3],c=t[i+1]-this.c[e*3+1],l=t[i+2]-this.c[e*3+2],h=r[a],u=r[a+1],d=r[a+2],f=r[a+3],m=2*(u*l-d*c),_=2*(d*o-h*l),v=2*(h*c-u*o);s[0]=o+f*m+u*v-d*_,s[1]=c+f*_+d*m-h*v,s[2]=l+f*v+h*_-u*m}pull(e,t,i,s,r,a,o,c){const{p:l,mass:h,r:u}=this,d=2.5/(u[e]*u[e])/h[e],f=2.5/(u[t]*u[t])/h[t],m=i[1]*o-i[2]*a,_=i[2]*r-i[0]*o,v=i[0]*a-i[1]*r,g=s[1]*o-s[2]*a,y=s[2]*r-s[0]*o,M=s[0]*a-s[1]*r,w=1/h[e],A=1/h[t],S=c/(w+A+(m*m+_*_+v*v)*d+(g*g+y*y+M*M)*f);l[e*3]+=r*S*w,l[e*3+1]+=a*S*w,l[e*3+2]+=o*S*w,l[t*3]-=r*S*A,l[t*3+1]-=a*S*A,l[t*3+2]-=o*S*A,this.spin(e*4,m*S*d,_*S*d,v*S*d),this.spin(t*4,-g*S*f,-y*S*f,-M*S*f)}spin(e,t,i,s){const r=this.q,a=r[e],o=r[e+1],c=r[e+2],l=r[e+3];t*=.5,i*=.5,s*=.5,this.put(e,a+t*l+i*c-s*o,o+i*l+s*a-t*c,c+s*l+t*o-i*a,l-t*a-i*o-s*c)}norm(e){const t=this.q;this.put(e,t[e],t[e+1],t[e+2],t[e+3])}put(e,t,i,s,r){const a=this.q,o=Math.hypot(t,i,s,r);a[e]=t/o,a[e+1]=i/o,a[e+2]=s/o,a[e+3]=r/o}show(){this.frame(this.clock);const e=this.pieces.image.data,t=this.head.clone().invert(),i=this.turn.clone().invert(),s=new O,r=new Gt;for(let a=0;a<this.count;a++){s.set(this.p[a*3],this.p[a*3+1],this.p[a*3+2]).applyMatrix4(t),r.set(this.q[a*4],this.q[a*4+1],this.q[a*4+2],this.q[a*4+3]).premultiply(i);const o=a*3;let c=this.held[a]?0:1;this.lost[a]&&(c=2);const l=new O(this.c[o],this.c[o+1],this.c[o+2]),h=s.sub(l.clone().applyQuaternion(r));e.set([h.x,h.y,h.z,c,r.x,r.y,r.z,r.w],a*8)}this.pieces.needsUpdate=!0}}const Ys=new Float64Array(3),Ks=new Float64Array(3),GM=new ht;class HM{grid;nx;nxy;max;at;step;unit;band;constructor(e){const t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));this.grid=new Int8Array(e,4+t),this.nx=i.n[0],this.nxy=i.n[0]*i.n[1],this.max=i.n.map(s=>s-1.001),this.at=i.at,this.step=i.step,this.band=i.band,this.unit=i.band/127}far(e,t,i){const s=(e-this.at[0])/this.step,r=(t-this.at[1])/this.step,a=(i-this.at[2])/this.step,o=this.max;if(!(s>0&&r>0&&a>0&&s<o[0]&&r<o[1]&&a<o[2]))return this.band;const c=s|0,l=r|0,h=a|0,u=s-c,d=r-l,f=a-h,m=this.grid,_=this.nx,v=this.nxy,g=c+_*l+v*h,y=m[g]+(m[g+1]-m[g])*u,M=m[g+_]+(m[g+_+1]-m[g+_])*u,w=m[g+v]+(m[g+v+1]-m[g+v])*u,A=m[g+v+_]+(m[g+v+_+1]-m[g+v+_])*u,S=y+(M-y)*d;return(S+(w+(A-w)*d-S)*f)*this.unit}out(e,t,i,s){const a=this.far(e+.4,t,i)-this.far(e-.4,t,i),o=this.far(e,t+.4,i)-this.far(e,t-.4,i),c=this.far(e,t,i+.4)-this.far(e,t,i-.4),l=Math.hypot(a,o,c);if(l<1e-6){const h=Math.hypot(e,t*.4,i)||1;s[0]=e/h,s[1]=t*.4/h,s[2]=i/h;return}s[0]=a/l,s[1]=o/l,s[2]=c/l}}class VM{target=new Qt(1024,512,{type:fn,depthBuffer:!1,wrapS:Vi});scene=new Ac;eye=new kc(-1,1,1,-1,0,1);constructor(){const{uBack:e,uWorldTime:t}=kt,i=new xt(new Ti(2,2),new vt({uniforms:{uBack:e,uWorldTime:t},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 u; uniform vec3 uBack; uniform float uWorldTime; ${$t} ${Cy} void main() { float a = (u.x - .5) * 6.2831853, e = (u.y - .5) * 3.1415927; vec3 d = vec3(sin(a) * cos(e), sin(e), -cos(a) * cos(e)); gl_FragColor = vec4(paint(d), fbm(d * vec3(3., 7., 3.) + vec3(0., 0., uWorldTime * .02))); }`}));i.frustumCulled=!1,this.scene.add(i),kt.uAir.value=this.target.texture}async ready(e){e.setRenderTarget(this.target);const t=e.compileAsync(this.scene,this.eye);e.setRenderTarget(null),await t}paint(e){e.setRenderTarget(this.target),e.render(this.scene,this.eye)}}const WM="varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }",Rr="varying vec2 u; uniform vec2 uTexel;",qM=Rr+`
uniform sampler2D tColor, tDepth; uniform vec2 uLens; uniform float uFocus, uRange, uAperture;
float dist(vec2 p) { float z = texture2D(tDepth, p).r * 2. - 1.; return 2. * uLens.x * uLens.y / (uLens.y + uLens.x - z * (uLens.y - uLens.x)); }
void main() {
  vec3 c = vec3(0.); float w = 0., coc = 0., nearest = 1e9;
  for (int i = 0; i < 4; i++) { vec2 p = u + (vec2(float(i & 1), float(i >> 1)) - .5) * uTexel; vec3 s = min(texture2D(tColor, p).rgb, vec3(40.)); float k = 1. / (1. + max(s.r, max(s.g, s.b))); c += s * k; w += k; float d = dist(p); nearest = min(nearest, d); }
  float d = nearest; coc = (d - uFocus); coc = sign(coc) * max(abs(coc) - uRange, 0.) / d * uAperture;
  gl_FragColor = vec4(c / w, clamp(coc, -1., 1.));
}`,XM=Rr+`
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
}`,$M=Rr+`
uniform sampler2D tIn; uniform float uFirst, uKnee;
void main() {
  vec2 t = uTexel; vec3 a = texture2D(tIn, u + t * vec2(-1., -1.)).rgb, b = texture2D(tIn, u + t * vec2(1., -1.)).rgb, c = texture2D(tIn, u + t * vec2(-1., 1.)).rgb, d = texture2D(tIn, u + t * vec2(1., 1.)).rgb, e = texture2D(tIn, u).rgb;
  vec3 s = (a + b + c + d) * .125 + e * .5;
  if (uFirst > .5) { float l = max(s.r, max(s.g, s.b)); s *= smoothstep(uKnee * .5, uKnee * 1.6, l) / (1. + l * .05); }
  gl_FragColor = vec4(s, 1.);
}`,YM=Rr+`
uniform sampler2D tIn, tAdd; uniform float uSpread;
void main() { vec3 s = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += texture2D(tIn, u + vec2(float(x), float(y)) * uTexel).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(s / 16. * uSpread + texture2D(tAdd, u).rgb, 1.); }`,KM=Rr+`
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
}`,Zs=(n,e,t={})=>new vt({vertexShader:WM,fragmentShader:n,uniforms:{uTexel:{value:new Fe},...e},defines:t,depthTest:!1,depthWrite:!1}),at=n=>({value:n});class ZM{constructor(e,t,i){this.renderer=e;const s=fn;this.target=new Qt(4,4,{type:s,samples:t,depthTexture:new qi(4,4,Un)}),this.half=[0,1].map(()=>new Qt(4,4,{type:s,depthBuffer:!1}));for(let r=0;r<6;r++)this.chain.push(new Qt(4,4,{type:s,depthBuffer:!1})),this.up.push(new Qt(4,4,{type:s,depthBuffer:!1}));this.blur=Zs(XM,{tPrep:at(null),uRadius:at(1),uJitter:at(0)},{TAPS:i}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}renderer;look={focus:160,range:14,aperture:1.25,exposure:1,bloom:.5,knee:1,grain:.05,vignette:.62,fringe:.006,white:0,black:0,sat:1,iris:0,streak:0,ring:0,ringAt:0,ringX:0,ringY:0,time:0};whiteColor=new Ve("#f3ecff");tint=new Ve(1,1,1);shadow=new Ve(.012,.009,.026);target;blind=!1;half;chain=[];up=[];scene=new Ac;eye=new kc(-1,1,1,-1,0,1);quad=new xt(new Ti(2,2));prep=Zs(qM,{tColor:at(null),tDepth:at(null),uLens:at(new Fe),uFocus:at(1),uRange:at(1),uAperture:at(1)});blur;down=Zs($M,{tIn:at(null),uFirst:at(0),uKnee:at(1)});rise=Zs(YM,{tIn:at(null),tAdd:at(null),uSpread:at(.9)});print=Zs(KM,{tColor:at(null),tBlur:at(null),tBloom:at(null),tPrep:at(null),uExposure:at(1),uBloom:at(0),uGrain:at(0),uTime:at(0),uVignette:at(0),uFringe:at(0),uWhite:at(0),uBlack:at(0),uAspect:at(1),uSat:at(1),uIris:at(0),uStreak:at(0),uRing:at(new lt),uWhiteColor:at(this.whiteColor),uShadow:at(this.shadow),uTint:at(this.tint)});async ready(){for(const[e,t]of[[this.prep,this.half[0]],[this.blur,this.half[0]],[this.down,this.half[0]],[this.rise,this.half[0]],[this.print,null]]){this.quad.material=e,this.renderer.setRenderTarget(t);const i=this.renderer.compileAsync(this.scene,this.eye);this.renderer.setRenderTarget(null),await i}}settle(){this.renderer.readRenderTargetPixels(this.chain[5],0,0,1,1,new Uint16Array(4))}resize(e,t){this.target.setSize(e,t);for(const i of this.half)i.setSize(Math.ceil(e/2),Math.ceil(t/2));this.chain.forEach((i,s)=>{const r=4<<s;i.setSize(Math.max(2,Math.ceil(e/r)),Math.max(2,Math.ceil(t/r))),this.up[s].setSize(i.width,i.height)})}draw(e,t,i){e.uniforms.uTexel.value.set(1/i.width,1/i.height),this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.eye)}render(e,t){const i=this.look,s=this.renderer,r=(l,h)=>{for(const u in h)l.uniforms[u].value=h[u]};s.setRenderTarget(this.target),s.clear(),s.render(e,t);const[a,o]=this.half;this.prep.uniforms.uLens.value.set(t.near,t.far),r(this.prep,{tColor:this.target.texture,tDepth:this.target.depthTexture,uFocus:i.focus,uRange:i.range,uAperture:i.aperture}),this.draw(this.prep,a,this.target),r(this.blur,{tPrep:a.texture,uRadius:a.height*.03}),this.draw(this.blur,o,a);let c=a;this.chain.forEach((l,h)=>{r(this.down,{tIn:c.texture,uFirst:h===0?1:0,uKnee:i.knee}),this.draw(this.down,l,c),c=l});for(let l=this.chain.length-2;l>=0;l--)r(this.rise,{tIn:c.texture,tAdd:this.chain[l].texture}),this.draw(this.rise,this.up[l],c),c=this.up[l];this.print.uniforms.uRing.value.set(i.ringX,i.ringY,i.ringAt,i.ring),r(this.print,{tColor:this.target.texture,tBlur:o.texture,tBloom:c.texture,tPrep:a.texture,uExposure:i.exposure,uBloom:i.bloom,uGrain:i.grain,uTime:i.time,uVignette:i.vignette,uFringe:i.fringe,uWhite:i.white,uBlack:i.black,uAspect:this.target.width/this.target.height,uSat:i.sat,uIris:i.iris,uStreak:i.streak}),this.blind||this.draw(this.print,null,this.target)}}const JM=[...Yy.map(([n,e])=>[n,e*.12]),...Ma.map(n=>[n.at,n.force]),[Ln,1.4,0],[Ln+.06,2.4,0]],el=2.2,QM=new O(0,-14,128),jM=new O(0,1,0),eS=new Fe,ca=new O,pf=new O;function tl(n,e,t){const i=n*e+t*17.13,s=Math.floor(i),r=i-s,a=o=>{const c=Math.sin(o*127.1+t*311.7)*43758.5453;return(c-Math.floor(c))*2-1};return Lt(a(s),a(s+1),r*r*r*(r*(r*6-15)+10))}function tS(n){const e=(i,s,r)=>n<i?0:s*(1-Math.exp(-(n-i)/.18))*Math.exp(-(n-i)/r);return Zt(n,[[0,0],[6.5,.17],[16,.13],[23,.19],[28.4,.02],[29.5,.02],[37,.09],[44,.04],[45.3,.04],[54,.1],[63.5,0]])*(1+.28*Math.sin(n*.61+.8)+.16*Math.sin(n*.27+2))+e(Se.soften,.52,2.4)+e(Se.light+.34,.42,2.1)}class mf extends kn{constructor(e){super(),this.one=e}one;traverse(e){e(this.one)}traverseVisible(){}}class nS{constructor(e,t,i){this.renderer=e,this.post=new ZM(e,t,i),this.scene.add(this.dust,this.seed.group)}renderer;scene=new Ac;camera=new _n(38,1,2,2200);post;forest=new aM;swarm;sky=new CM;instrument=new NM;dust=DM();seed=new UM;waited=0;chamber;lake;mask;face;ages;vines;rubberAtRest;quarrel;thrown=1;brokeAt=-9;breakImage(){this.time-this.brokeAt>.25&&(this.thrown*=-1,this.brokeAt=this.time,this.quarrel.jolt(this.thrown))}onWin=()=>{};winner=1;onDip=()=>{};onGather=()=>{};runes;get sunk(){const e=this.time;return We((e-Ln+.05)/.06)*(1-We((e-zi-.1)/2.6))}springs;shell;touch;skin;turn=1;lean=0;hand=new O(0,0,60);handSeen=0;company=!1;veil;shoved=new O;shoving=new O;shove(e,t,i){this.shoving.add(ca.set(e,t,i)).clampLength(0,60)}orbit=0;spun=0;last=-1;time=0;look={angle:.6,tilt:-.72,far:96,speed:.8};async load(e,t){const i=new Em,s=async M=>{const w=await M;return t(),w},[,r,a,o,c,l,h,u,d,f,,m]=await Promise.all([s(this.forest.load(i,e).then(()=>{this.scene.add(this.forest.group)})),s(fetch(`${e}data/her.bin`).then(M=>{if(!M.ok)throw new Error(`her ${M.status}`);return M.arrayBuffer()})),s(i.loadAsync(`${e}tex/stone.webp`)),s(i.loadAsync(`${e}tex/stone-n.webp`)),s(i.loadAsync(`${e}img/portrait.webp`)),s(i.loadAsync(`${e}tex/carving.webp`)),s(i.loadAsync(`${e}tex/rubber.webp`)),s(i.loadAsync(`${e}tex/rubber-grain.webp`)),s(fetch(`${e}data/song.bin`).then(M=>M.arrayBuffer())),s(fetch(`${e}data/touch.bin`).then(M=>{if(!M.ok)throw new Error(`touch ${M.status}`);return M.arrayBuffer()})),s(document.fonts.load('600 40px "Gelasio"')),s(i.loadAsync(`${e}tex/skin.webp`))]);this.pulse=new Uint8Array(d),this.wind();const[_,v]=oM(r);this.skin=await ir(qa.grow(_)),this.swarm=new RM(new HM(f)),this.springs=new kM(_.cage,_.faces),this.mask=new xt(this.skin.geometry,(this.ages=Qh(Yo,ya,Zh))[0]),this.veil=new xt(this.skin.geometry,Hy(this.mask.material)),this.vines=new vM(this.forest.uniforms),this.scene.add(this.vines.group),this.rubberAtRest=_.cage,this.mask.material.uniforms.uLaced.value=this.vines.laced,this.mask.material.uniforms.uOut.value=this.vines.out,this.veil.frustumCulled=!1,this.veil.renderOrder=.99,this.scene.add(this.veil);const g={position:this.skin.position,normal:this.skin.normal,info:this.skin.geometry.attributes.aInfo.array,index:this.skin.geometry.index.array};this.shell=new BM(await ir(zM(g,tf)),Se.glass,tf,Wa,zt-3),this.shell.ends=Se.flake,this.shell.hairlines=Jy,await ki(),this.mask.material.uniforms.uPieces.value=this.shell.pieces,this.mask.material.uniforms.uMap.value=this.shell.map;const y=new bt().setAttribute("position",new Ke(this.springs.now,3)).setIndex(new Ke(_.faces,1));y.boundingSphere=new hi(new O(0,3,0),90),this.touch=new xt(y),this.touch.matrixAutoUpdate=!1;{const M=await ir(qa.grow(v));this.face=new xt(M.geometry,Qh(Jh)[0]),this.quarrel=new cM(M.geometry,Gy(this.face.material,Yo,Jh,ya)),this.scene.add(this.quarrel.group),await ki()}u.wrapS=u.wrapT=Vi,u.anisotropy=8,this.mask.material.uniforms.uCap.value=h,this.mask.material.uniforms.uGrain.value=u,this.face.material.uniforms.uShut.value=.16,this.face.material.uniforms.uCap.value=h,this.face.material.uniforms.uGrain.value=u,this.face.material.uniforms.uBehind.value=this.behind.texture,m.anisotropy=8,this.face.material.uniforms.uSkin.value=m,l.anisotropy=8,this.mask.material.uniforms.uCarve.value=this.face.material.uniforms.uCarve.value=l,this.mask.material.uniforms.uBehind.value=this.behind.texture,this.mask.renderOrder=1,this.face.renderOrder=2,this.mask.frustumCulled=this.face.frustumCulled=!1;{const M=this.face.geometry,w=Uy(M.attributes.aRest.array,M.attributes.normal.array,M.index.array,m.image);await ki(),this.chamber=new ky(a,o,c,w),this.runes=new pM(w,zt),this.scene.add(this.runes.points)}await ki();{const M=this.forest.uniforms;this.lake=new qy(M.uBark.value,M.uBarkN.value,await ir(Wy())),this.scene.add(this.lake.group)}this.scene.add(this.sky.mesh,this.swarm.group,this.face,this.mask,this.instrument.group,this.chamber.group),this.lens()}meets(e){return this.mask.updateMatrixWorld(),this.touch.matrixWorld.copy(this.mask.matrixWorld),e.intersectObject(this.touch,!1)[0]?.point??null}async first(){await this.post.ready(),await this.make(this.seed.group),await this.make(this.dust)}async make(e){this.renderer.setRenderTarget(this.post.target);const t=this.renderer.compileAsync(e,this.camera,this.scene);this.renderer.setRenderTarget(null),await t}async warm(e){const t=new Set,i=[],s=new Set,r=new Set(this.quarrel.group.children);this.scene.traverse(h=>{const u=h.material;if(!(!u||r.has(h))&&!t.has(u)){t.add(u),i.push(h);for(const d of Object.values(u.uniforms??{}))d.value instanceof Yt&&d.value.image&&!d.value.isRenderTargetTexture&&s.add(d.value)}});let a=0;const o=[3,40,80,100,117,123,126,128,132,138],c=s.size+i.length+3+this.ages.length+6+o.length,l=()=>(e(++a/c),ki());for(const h of s){const u=h.image;u.decode&&await u.decode().catch(()=>{}),this.renderer.initTexture(h),await l()}for(const h of i)await this.make(new mf(h)),await l();for(const h of r)await this.make(new mf(h)),await l();for(const h of this.ages){const u=new xt(this.shell.geometry,h);await this.make(u),await l()}await this.air.ready(this.renderer),this.post.blind=this.shell.asleep=!0;for(let h=0;h<6;h++)this.forest.solo=h,this.draw(3),this.post.settle(),await l();this.forest.solo=-1;for(const h of o)this.draw(h),this.post.settle(),await l();this.post.blind=this.shell.asleep=!1,this.reset()}touched(){this.flare=1,this.flaredAt=this.waited}flare=0;flaredAt=-9;wait(e,t,i){const s=this.post.look;this.flare*=Math.exp(-3.2*Math.max(0,e-this.waited)),this.waited=e;for(const a of this.scene.children)a.visible=a===this.dust||a===this.seed.group;const r=this.frame(0,!0);this.glow=t*(1+.35*i),this.openSeed(0,Math.max(.35*this.flare,this.glow)*(1+1.6*this.flare),!0),this.seed.group.scale.setScalar(1+.07*this.flare),this.dust.material.uniforms.uTime.value=e,this.dust.material.uniforms.uShow.value=.18*t,kt.uHaze.value=0,Object.assign(s,{time:e,white:0,black:0,iris:0,streak:0,sat:1,exposure:1.12,aperture:.72,grain:.05,bloom:.62+.25*i,knee:1,vignette:.62,focus:r-8,range:22});{const a=(e-this.flaredAt)/.9;s.ring=a<1?1.1*(1-a)**1.5:0,s.ringAt=Lt(.05,.75,1-(1-gt(a))**3),s.ringX=s.ringY=0,s.bloom+=.7*this.flare,s.exposure+=.35*this.flare}this.last=-1,this.post.render(this.scene,this.camera)}glow=1;openSeed(e,t,i=!1){const s=this.forest.uniforms,r=new O(0,3,15),a=gt(e/el),o=e+this.waited;let c=1;if(i||(this.camera.getWorldDirection(r).multiplyScalar(90).add(this.camera.position),c=90/248*(Math.tan(this.camera.fov*Math.PI/360)/Math.tan(15*Math.PI/360))),this.seed.place(r,o,t,a,c,i),a<1){const l=t*(1+this.seed.charge)*5*We(e/.9)*(1-a)**2;s.uLamp.value.set(0,3,22).applyMatrix4(this.camera.matrixWorldInverse),s.uLampColor.value.add(new Ve(2.7,2,8.6).multiplyScalar(l))}}reset(){this.orbit=this.spun=0,this.last=-1,this.swarm.reset(),this.springs.reset(),this.still(),this.skin.follow(this.springs.now),this.look.angle=.6}resize(e,t,i,s=i){this.renderer.getPixelRatio()!==i&&this.renderer.setPixelRatio(i);const r=this.renderer.getSize(new Fe);(r.x!==e||r.y!==t)&&this.renderer.setSize(e,t);const a=new Fe(Math.round(e*s),Math.round(t*s));this.post.resize(a.x,a.y),this.behind.setSize(Math.ceil(a.x/2),Math.ceil(a.y/2)),this.camera.aspect=e/t,this.height=a.y,this.lens()}height=1;lens(){const e=Math.tan(this.camera.fov*Math.PI/360)*2;this.camera.updateProjectionMatrix(),this.forest.uniforms.uFrame.value=e/2*Math.max(.62,this.camera.aspect),this.forest.uniforms.uPixel.value=e/this.height,this.mask&&this.face&&(this.mask.material.uniforms.uPixel.value=this.face.material.uniforms.uPixel.value=e/this.height),this.runes&&(this.runes.points.material.uniforms.uPixel.value=this.height/e),this.instrument.plasma.uniforms.uPixel.value=this.dust.material.uniforms.uPixel.value=this.height/e}ahead(e){return this.read(this.way,Math.min(e,Se.glass))}climbed(e){const t=Math.max(0,e-Se.soften),i=Math.max(0,Math.min(e,69)-Se.surge);return 7e-4*t*t+.018*Math.max(0,Math.min(e,69)-qt.last)**2.2+3.4*i**2.6}draw(e){const t=this.last<0||e<this.last||e-this.last>1?0:e-this.last,i=t===0&&e!==this.last;i&&this.jump(),this.lastStep=t,this.last=this.time=e,this.forest.uniforms.uNow.value=e,this.forest.uniforms.uStrokes.value=this.forest.uniforms.uStroke.value.some(c=>e-c.w<5&&e>=c.w)?8:0;const s=e>=Se.glass,r=e>=Se.chamber,a=this.post.look;a.time=e,kt.uWorldTime.value=e,this.feel(e,t,i)&&this.skin.follow(this.springs.now),this.seed.group.scale.setScalar(1),this.seed.group.visible=!1,this.forest.group.visible=!s,this.sky.mesh.visible=!r,this.mask.visible=!r&&e<Se.rise,this.face.visible=!r,this.quarrel.group.visible=this.veil.visible=!1,this.runes.set(e),this.swarm.group.visible=e<Se.soften,this.dust.visible=!r,this.instrument.group.visible=s&&!r,this.chamber.group.visible=r,this.post.shadow.setRGB(.012,.009,.026),a.white=a.black=a.iris=a.streak=a.ring=0,a.sat=1,a.exposure=1,a.aperture=.72,a.grain=.05,a.bloom=.5,a.knee=1,a.vignette=.62,this.watch(t);{const c=this.forest.uniforms;c.uReach.value+=((this.among&&e<Se.surge?1:0)-c.uReach.value)*(1-Math.exp(-(e<Se.soften?3.2:1.5)*t)),c.uReachWay.value.copy(this.hand).sub(this.camera.position).normalize()}this.vines.group.visible=!s,s&&this.vines.busy&&this.vines.reset(),r?this.drawChamber(e):s?this.drawOrbit(e,t):this.drawForest(e),this.mask?.material.uniforms.uScreen.value.set(this.post.target.width,this.post.target.height);const o=s&&!r;if(o&&this.air.paint(this.renderer),this.lake.group.visible=o,kt.uNight.value=o?1:0,o){const c=this.lake,l=this.post.target;c.resize(l.width,l.height),c.water.material.uniforms.uStill.value=We((e-Se.flake)/1.5)*(1+.42*We((e-Rt[0]+.6)/.8)*(1-We((e-Rt[3])/1.5)));const h=e>Rt[0]&&e<Jo?this.inTheWater(e):null;c.set(e,this.instrument.plasma.uniforms.uPixel.value,JM,Ma,this.shell.splashes),c.reflect(this.camera),c.water.visible=!1;const u=this.dust.visible;this.dust.visible=!1,this.renderer.setRenderTarget(c.mirror),this.renderer.clear(),this.renderer.render(this.scene,c.eye),this.dust.visible=u,c.water.visible=!0,h?.()}if(s&&this.mask.visible){const c=this.face.visible;this.mask.visible=this.face.visible=!1,this.window(e>=Se.shake||this.shell.left<1),this.renderer.setRenderTarget(this.behind),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.mask.visible=!0,this.face.visible=c}this.post.render(this.scene,this.camera)}among=!1;watch(e){const t=this.face.material.uniforms.uGaze.value,i=this.company?1:0,s=this.face.position;t.lerp(eS.set(.02+i*.36*gt((this.hand.x-s.x)/34,-1,1),.04+i*.2*gt((this.hand.y-s.y-3)/26,-1,1)),1-Math.exp(-7*e))}feel(e,t,i){const s=this.swarm,r=this.springs;let a=!1;if(e<Se.soften)for(e<s.clock-.5&&s.reset();s.clock+1/60<=e+1e-6;)s.step(e-s.clock>.25);{const o=this.shoving,c=this.shoved;o.addScaledVector(c,-260*t).multiplyScalar(Math.exp(-32*t)),c.addScaledVector(o,t),this.struck*=Math.exp(-3.2*t)}if(t===0&&!i)return a;if(e<Se.soften||e>=Se.glass||t===0)return(r.tension>0||r.hooks.length)&&(r.reset(),a=!0),this.owed=0,a;for(this.owed=Math.min(this.owed+t,3/60);this.owed>=1/60;)this.owed-=1/60,a=r.step()||a;return a}owed=0;pulled=0;lastStep=0;quarrelOn(e,t){const i=this.face,s=i.material.uniforms,r=this.quarrel.group,a=pf.copy(this.hand).project(this.camera).clone(),o=ca.copy(i.position).project(this.camera).clone(),c=(a.x-o.x)*this.camera.aspect,l=pf.set(i.position.x,2*zt-i.position.y,i.position.z).project(this.camera).y,h=this.company&&Math.abs(c)<.42&&(Math.abs(a.y-o.y)<.4||Math.abs(a.y-l)<.45);this.quarrel.set(e,t,h?c*62-1.6:null),r.position.copy(i.position),r.scale.copy(i.scale);const[u,d]=this.quarrel.at,f=u>1?0:d<-4?2:1;f!==this.winner&&(this.winner=f,this.onWin(f,h)),s.uSeam.value=.9+1.4*gt((e-Rt[3])/5.6)**2,s.uSea.value=zt}wasBefore=0;inTheWater(e){const t=this.quarrel.group,i=.45*We((e-Zo[0])/.3)+.3*We((e-Zo[1])/.3)+.25*We((e-Zo[2])/.3),s=this.face,r=s.visible,a=gt((e-jc+.5)/1.1);return this.quarrel.show(e,.55*We((e-Rt[0])/.25)+.45*We((e-Rt[1])/.25),Lt(.12,.3,a)),s.visible=!1,t.visible=!0,t.updateMatrixWorld(!0),()=>{this.quarrel.show(e,Lt(i*.96,1,a),Lt(.45,.3,a)),t.updateMatrixWorld(!0),t.visible=i>.001,s.visible=r&&!t.visible}}struck=0;still(){this.vines?.reset(),this.quarrel?.reset(),this.winner=1,this.brokeAt=-9}jump(){this.still(),this.orbit=0}frame(e,t=!1){const i=IM(e),s=We((e-Rt[5])/3.8),r=new O(...i.aim).add(ca.set(0,2*s,0)),a=new O(...i.from).lerp(QM,s).sub(r).multiplyScalar(t?262/112:1),o=a.length(),c=t?15:i.fov;return t||a.multiplyScalar(Zt(e,yy)),a.multiplyScalar(Lt(1,.42,this.lean)*Math.min(1.5,Math.max(1,.92/this.camera.aspect))).applyAxisAngle(jM,this.orbit),r.y+=3,this.camera.position.copy(r).add(a),t&&r.set(0,3.5,14),this.camera.fov!==c&&(this.camera.fov=c,this.lens()),e>=Se.glass&&(this.camera.position.y=Math.max(this.camera.position.y,zt+3.2)),this.camera.lookAt(r),this.camera.updateMatrixWorld(),o}way=new Float32Array(1);turned=new Float32Array(1);wind(){const e=this.pulse.length/3;this.turned=new Float32Array(e+1),this.way=new Float32Array(e+1);for(let t=0;t<e;t++)this.way[t+1]=this.way[t]+tS(t/60)/60;for(let t=Se.glass*60;t<e;t++)this.turned[t+1]=this.turned[t]+.5*this.spinSpeed(t/60)/60}read(e,t){const i=Math.max(0,Math.min(e.length-1.001,t*60)),s=Math.floor(i);return Lt(e[s],e[s+1]??e[s],i-s)}pulse=new Uint8Array(3);hits(e,t){const i=Math.max(0,e*60),s=Math.floor(i),r=this.pulse[s*3+t]??0,a=this.pulse[s*3+3+t]??0;return Lt(r,a,i-s)/255}window(e){const t=this.behind,i=t.width,s=t.height,r=new O;if(t.scissorTest=!e,e)return;let a=1,o=-1,c=1,l=-1;this.mask.updateMatrixWorld();for(let d=0;d<8;d++)r.set(d&1?15:-16,d&2?32:-25,d&4?15:-12).applyMatrix4(this.mask.matrixWorld).project(this.camera),a=Math.min(a,r.x),o=Math.max(o,r.x),c=Math.min(c,r.y),l=Math.max(l,r.y);const h=Math.max(0,Math.floor((a/2+.38)*i)),u=Math.max(0,Math.floor((c/2+.34)*s));t.scissor.set(h,u,Math.min(i,Math.ceil((o/2+.62)*i))-h,Math.min(s,Math.ceil((l/2+.66)*s))-u)}async measure(){let e=1e9;for(let t=0;t<14;t++){const i=performance.now();if(this.post.blind=!0,this.draw(80+t/60),this.post.settle(),this.post.blind=!1,e=Math.min(e,performance.now()-i),t>2&&e>150)break;await ki()}return this.reset(),e}air=new VM;behind=new Qt(4,4,{type:fn});spinSpeed(e){return Zt(e,[[67.5,1.5],[69.6,.35],[71.7,.12],[71.95,.9],[74,.15],[75.5,.12],[75.75,1],[78,.15],[79.3,.12],[79.5,.9],[81,.25],[83.15,.7],[83.35,3],[96.4,2.7],[97.6,.1],[98.3,0],[98.6,1.4],[104,2.2],[113.4,2.8],[113.6,1.1],[120,1.4],[127,.6]])}drawForest(e){const t=this.mask.material.uniforms,i=this.face.material.uniforms,s=this.forest.uniforms,r=this.post.look,a=e>=Se.soften?1:0,o=Math.max(0,e-Se.surge),c=vi(e,Se.gather,2)*(1-a),l=on(e,Se.soften,.72),h=on(e,Se.light+.34,1.35),u=this.springs.lean,d=this.springs.tension,f=a?Zt(e,[[qt.strain,0],[qt.last-.6,.5],[qt.last+.2,.62],[Se.surge,1]]):0,m=105*o**2.6+5.5*f**1.3;this.mask.position.set(.7*Math.sin(e*.43),.9*Math.sin(e*.61+1)+m,0),this.mask.rotation.set(.03*Math.sin(e*.37+2),.055*Math.sin(e*.29),.014*Math.sin(e*.33));const _=this.frame(e);this.mask.position.add(this.shoved),this.mask.rotation.x-=this.shoved.y*.004;{const x=this.swarm.magnet;if(!a){const T=x.load/60;this.pulled+=(T-this.pulled)*.08,this.mask.rotation.y+=.16*this.pulled*gt(x.hand.x/40,-1,1),this.mask.rotation.x-=.1*this.pulled*gt((x.hand.y-3)/40,-1,1)}}this.face.position.set(this.mask.position.x+.6,this.mask.position.y-2.2,-19),this.face.rotation.copy(this.mask.rotation),this.face.scale.setScalar(.98),this.face.visible=!0,a&&this.vines.step(this.lastStep,e,this.springs.hooks,this.springs.now,this.rubberAtRest,this.mask),this.veil.visible=a===1&&this.springs.stirs,this.veil.position.copy(this.mask.position),this.veil.quaternion.copy(this.mask.quaternion);{const x=We(f)+.8*We(o/.6);this.mask.scale.set(1-.06*x,1+.11*x,1),this.veil.scale.copy(this.mask.scale)}this.mask.geometry=this.skin.geometry,this.mask.material=this.ages[a?ya:Yo],t.uTime.value=e,i.uWhole.value=1,i.uInner.value=i.uMetal.value=0,i.uTime.value=e;const v=(.02+.98*We(e/el))*(1+c*.5+(e<27.5?.42*this.hits(e,2):0));t.uKey.value.setRGB(5,4.5,5.9).multiplyScalar(v*(1+l*3+h*5)),t.uFill.value.setRGB(1.15,1.2,3.1).multiplyScalar(v*(1+h*2)),i.uKey.value.copy(t.uKey.value).multiplyScalar(.55),i.uWarm.value=a,i.uDusk.value=1,i.uHandLight.value.copy(this.hand),i.uHandColor.value.setRGB(.7,.5,.8).multiplyScalar(this.handSeen),t.uGaze.value.set(gt((this.hand.x-0)/70,-1,1)*.34*this.handSeen+.05*tl(e,.7,40),gt((this.hand.y-18)/60,-1,1)*.16*this.handSeen+.03*tl(e,.6,41));const g=[18.5,21.3,24.13,27.32];t.uLid.value=gt(Zt(e,[[15.62,1],[16.02,.05],[17.2,.12]])+(e>17?.04*Math.sin(e*.7)-.1*c:0)+g.reduce((x,T)=>x+(e<T?We(1-(T-e)/.11):We(1-(e-T-.04)/.32)),0));const y=t.uGaze.value;y.x+=Zt(e,[[15.9,-.3],[16.7,-.28],[16.84,.02],[19,.02],[19.12,.36],[21.2,.34],[21.34,-.1],[22.7,-.42],[24.5,-.4],[24.66,0],[26.4,.02],[26.52,.26],[27.15,.26],[27.3,0]]),y.y+=Zt(e,[[27.5,0],[29.3,.12]]),s.uClick.value=this.hits(e,2)*Zt(e,[[0,.5],[15,.5],[qt.tight+.3,.8],[22.6,.9],[23,1.35],[27,1.6],[29.4,2],[29.5,.4],[52.9,.4],[58.7,.9],[63.5,1.3]]),t.uFlash.value=c*.16+l*.6,t.uCrack.value=0,t.uBass.value.setScalar(this.hits(e,0));const M=.5*We((e-qt.tight)/.4)+.5*We((e-qt.tighter)/.4),w=this.swarm.magnet.strength*(1+1.3*M);this.swarm.magnet.greed=1+.35*M+1.6*c,t.uField.value=a?0:w*(.3+.45*this.hits(e,0)+.8*c)*(1+1.5*this.swarm.magnet.charge)+9*this.swarm.magnet.charge+16*this.struck+1.6*M+5*vi(e,qt.melt,3.6)*(1-a)+5*on(e,qt.tight,1.1)+6*on(e,qt.tighter,1.1),t.uHeat.value=We((e-qt.melt)/3.4)*(1-a);const A=this.handSeen*(e<Se.soften?1:.55);t.uHandLight.value.copy(this.hand),t.uHandColor.value.setRGB(1.5,1.15,2.6).multiplyScalar(A),s.uLamp.value.copy(this.hand).applyMatrix4(this.camera.matrixWorldInverse),s.uLampColor.value.setRGB(a?2.6:1.1,a?.95:.85,a?1.2:2).multiplyScalar(A*.9),s.uMoon.value.set(-96,118,92).applyMatrix4(this.camera.matrixWorldInverse),s.uMoonColor.value.setRGB(3.3,2.95,4.7).multiplyScalar(v*(.85+.25*tl(e,.2,9))*(1+h*5+l*2+o)),s.uTime.value=e+this.waited,s.uHer.value.copy(this.mask.position).add(new O(0,3,0)),s.uTension.value=d,s.uHand.value.copy(this.springs.grip).add(this.mask.position),s.uHandPull.value.set(u.x,u.y).multiplyScalar(.55);{const x=We(e/1.7);s.uDim.value=x,i.uVein.value=0,t.uForestDim.value.setScalar(x),t.uAlpha.value=i.uAlpha.value=We((e-.1)/.55)}const S=Zt(e,[[0,.08],[el,1],[27.5,1],[29.4,2.1],[29.5,1.35],[34,1.05],[45,1.1],[64,1.35],[65.3,3]])+h*5+l*2;s.uKey.value.setRGB(.62,.52,1).multiplyScalar(S),s.uMist.value.setRGB(.05,.04,.14).multiplyScalar(.55+.45*S),s.uSky.value.setRGB(.1,.09,.2).multiplyScalar(.7+.3*S);{const x=s.uHer.value.clone().applyMatrix4(this.camera.matrixWorldInverse);s.uMid.value.set(x.x/-x.z,x.y/-x.z+.05,-x.z+26),kt.uBack.value.set(0,3,0).sub(this.camera.position).normalize()}const p=Math.max(0,e-Se.soften);s.uFlesh.value=a,s.uFront.value=1.5*(1-Math.exp(-1.25*Math.max(0,p-.42))),s.uWet.value=Lt(.8,1.15,We(p/3)),s.uBreath.value=.55*on(e,qt.tight,1.5)+.7*on(e,qt.tighter,1.5)+Zt(e,[[0,.05],[12,.12],[15.4,.22],[22.6,.24],[23.2,.36],[28,.46],[29.5,.3],[40,.2],[52.9,.22],[57,.38],[60,.46],[64,.62]])+.22*a*s.uReach.value,this.openSeed(e,Lt(this.glow,1,We(e))),this.mask.visible=!0,this.forest.place(this.ahead(e),this.climbed(e),this.camera),a||(this.swarm.draw(this.mask),this.swarm.material.uniforms.uKey.value.copy(t.uKey.value),this.swarm.material.uniforms.uShow.value=v*(1+h*1.5)),this.dust.material.uniforms.uTime.value=e,this.dust.material.uniforms.uShow.value=.1+.25*c+h+.12*this.handSeen,kt.uHaze.value=0;{const x=We(p/2.4);this.post.tint.setRGB(Lt(1,1.05,x),Lt(1,.97,x),1),this.post.shadow.setRGB(Lt(.012,.026,x),Lt(.009,.006,x),Lt(.026,.018,x))}r.focus=_-4,r.range=26,r.aperture=1.05,r.white=l**1.4+.42*h**1.6,r.bloom=.5+c*.5+l*1.6+h*1.1,r.exposure=1.12+o*.4,r.streak=gt((o-.75)/.6)*.34,this.wave(e,Se.soften,1.4,.06,.84),r.iris=e>=Se.light&&e<Se.light+.34?.3*We((e-Se.light)/.34):0,r.black=We((e-Se.black)/.12)}wave(e,t,i,s,r){const a=(e-t)/i,o=this.post.look;if(a<0||a>=1)return;const c=(t>=Ln?new O(0,zt,0):this.mask.position.clone().add(new O(0,3,0))).project(this.camera);o.ring=.95*(1-a),o.ringAt=Lt(s,r,1-(1-a)**4),o.ringX=c.x/2,o.ringY=c.y/2}drawOrbit(e,t){const i=this.mask.material.uniforms,s=this.face.material.uniforms,r=this.post.look;this.orbit+=(this.turn<0?-.16:this.orbit<-.004?.16:0)*t,this.turn>0&&this.orbit>0&&(this.orbit=0),this.spun=this.read(this.turned,e);const a=M=>Ma.reduce((w,A)=>{const S=e-M-A.at;return S<0||S>4?w:w+A.force*(1-Math.exp(-26*S))*Math.exp(-2.1*S)*(.78+.22*Math.cos(6.5*S))},0),o=e*.45,c=e>=Se.shake,l=Math.max(0,e-Se.flake),h=vi(e,81.6,1.4)*(1-vi(e,qt.groove,.12)),u=(c?.55:e>qt.groove?.9:.22)*(l?0:1)*this.hits(e,0),d=this.frame(e),f=_y.some(M=>e>=M&&e<M+xy)&&e<Se.flake,m=We((l-1.4)/1.6),_=dc(e,1);this.face.quaternion.copy(_.q),this.face.position.set(.4,-.5-m,-7.5+m*3.5).applyQuaternion(_.q).add(ca.set(_.x,_.y,_.z)),this.face.position.y-=lM(e),s.uVein.value=.9*[125.58,125.95,126.3,126.67].reduce((M,w)=>e<w?M:Math.max(M,Math.exp(-5*(e-w))*(.45+(w-125.58)*.5)),0),this.face.visible=e<Jo,this.face.scale.setScalar(.62+.2*m),e>Rt[0]&&e<Jo?this.quarrelOn(e,t):s.uSea.value=-999;{const M=e-Ln-.02,w=this.lake.crown;w.visible=M>0&&M<.62,w.material.uniforms.uE.value=M}for(const[M,w]of[[Ln,this.onDip],[zi,this.onGather]])this.wasBefore<M&&e>=M&&e-M<.3&&w();this.lake.water.material.uniforms.uDeep.value=.35*on(e,Ln+.05,1.5)+.85*We((e-zi+.9)/1.6)*(1-.9*We((e-zi-2)/3)),this.wasBefore=e,this.mask.geometry=this.shell.geometry,this.mask.material=this.ages[Zh],this.mask.scale.set(1,1,1);{this.shell.to(e);const M=Wa(this.shell.burstAt<0?e:this.shell.clock);this.mask.position.set(M.x,M.y,M.z),this.mask.quaternion.copy(M.q),this.mask.visible=M.z<150||this.shell.burstAt>=0,this.shell.burstAt>=0&&e-this.shell.burstAt>3.7&&(this.mask.visible=!1),this.mask.visible&&(this.shell.show(),i.uSplit.value=this.shell.sound?0:1)}s.uWhole.value=1,s.uWarm.value=s.uDusk.value=0,i.uAlpha.value=s.uAlpha.value=1;for(const M of[i,s])M.uTime.value=o,M.uFlash.value=M===i?h*(.1+.09*Math.sin(e*46))+.35*on(e,qt.groove,.5)+.4*on(e,Se.shake,.5):0,M.uKey.value.setRGB(4.4,3.9,5.6);i.uMetal.value=Zt(e,[[67.5,.16],[76,.44],[98.4,.6],[113.5,.7]])+.14*Math.abs(a(.12)),i.uCrack.value=c?Ma.reduce((M,w)=>M+.085*(.5+Math.abs(w.force))*vi(e,w.at,.1),0)+.55*jy(e):1;for(const M of[i,s])M.uBass.value.setScalar(u);s.uInner.value=Zt(e,[[98.4,0],[120,.25],[127,.8]]),s.uMetal.value=Zt(e,[[98.4,0],[120,.42],[122.9,.5],[125.4,.1]]);const v=e>=Se.handLight&&e<Se.shake?this.handSeen*vi(e,Se.handLight,1.2):0;for(const M of[i,s])M.uHandLight.value.copy(this.hand),M.uHandColor.value.setRGB(3.4,3,5).multiplyScalar(v);kt.uBack.value.set(0,3,0).sub(this.camera.position).normalize().add(new O(0,.1,0)).normalize(),kt.uHaze.value=f?0:Zt(e,[[67.5,1],[qt.groove-.02,1],[qt.groove+.1,.16],[90,.24],[97,.12],[98.38,.06],[98.55,1],[124,1],[126,1.15]]);const g=this.instrument;g.metal.uniforms.uShow.value=Zt(e,[[70,1],[73,.62],[83.1,.62],[83.3,.95],[97,.7],[98.5,.55]])*(1-vi(e,Se.flake,8)),g.metal.uniforms.uTime.value=e,g.plasma.uniforms.uTime.value=o,g.plasma.uniforms.uShow.value=Zt(e,[[67.5,.8],[70,1],[78,1],[88,.7]])*(1-vi(e,Se.flake,8)),g.plasma.uniforms.uWild.value=.25+.6*Math.abs(a(.05)),g.halo.position.y=Zt(e,[[96,-7],[98.4,-19],[113,-19],[115,-9]]),g.place(this.spun,1.6*a(.02),new O(0,3,0),this.camera.position),this.dust.material.uniforms.uTime.value=e,this.dust.material.uniforms.uShow.value=.35,r.focus=d-5,r.range=d>122?90:d>90?26:13,r.aperture=.75*(1-We((e-Ln)/.5)),r.bloom=f?.16:.24,r.knee=1.7,r.vignette=.5;const y=We((e-119)/4);if(this.post.tint.setRGB(Lt(.93,1.07,y),Lt(1,.99,y),Lt(1.07,.93,y)),this.shell.burstAt>=0){const M=e-this.shell.burstAt,w=We((M-.08)/.25)*(1-We((M-cr)/.18)),A=this.shell.burstAt;r.white=Math.max(r.white,.62*on(e,A,.28)),this.wave(e,A,.95,.02,.9),r.sat=1-.55*w,r.exposure=1-.3*w+.5*on(e,A+cr,.5),r.vignette=.5+.35*w,r.bloom+=.5*w+.6*on(e,A,.5),r.streak=.22*on(e,A,.35)}r.bloom+=.3*on(e,Ln,.6),e>zi&&(r.bloom*=.5),kt.uHaze.value*=1-.72*We((e-Ln-.05)/.9),r.black=1-(1-(1-gt((e-Se.black-2.52)/.26))**2)}drawChamber(e){this.post.tint.setRGB(1,1,1);const t=this.chamber,i=this.post.look,s=this.look,r=15+s.far*Math.sin(s.tilt),a=s.far*Math.cos(s.tilt);this.camera.position.set(Math.sin(s.angle)*a,r,Math.cos(s.angle)*a),this.camera.fov!==42&&(this.camera.fov=42,this.lens()),this.camera.lookAt(0,15+25*We((e-Se.chamber-.4)/4),0),this.camera.updateMatrixWorld(),t.update(e,this.camera,this.instrument.plasma.uniforms.uPixel.value),i.focus=s.far+40,i.range=220,i.aperture=.35,i.bloom=.16,i.vignette=.6,i.exposure=1}}function iS(n,e){const t=Math.min(Math.max(n,e?1:1.5),e?1.5:2),i=[t,...[1.5,1.25].filter(r=>r<t)],s=i[i.length-1];return[...i.map(r=>({fine:r,plain:e})),...e?[]:[{fine:s,plain:!0}],...[1,.8].filter(r=>r<s).map(r=>({fine:r,plain:!0}))]}class sS{constructor(e){this.list=e}list;step=0;mean=1/60;slow=0;well=0;since=0;climbed=!1;best=0;from=0;before=0;settled=!1;get now(){return this.list[this.step]}begin(e,t){this.heavy=this.fit(e,t),this.light=this.fit(e*.8,t),this.enter(!1)}fit(e,t){let i=0;const s=this.list.length-1,r=()=>e*(this.list[i].fine/this.list[0].fine)**2*(this.list[i].plain&&!this.list[0].plain?.85:1);for(;i<s&&r()>13.5;)i++;for(;e>9&&i<s&&this.list[i].fine>t&&this.list[i+1].fine>=t&&!this.list[i+1].plain;)i++;return i}heavy=0;light=0;inHeavy=!1;enter(e){this.inHeavy!==e&&(this.inHeavy?this.heavy=this.step:(this.heavy=Math.max(this.heavy,this.step),this.light=this.step)),this.inHeavy=e;const t=e?this.heavy:this.light,i=t!==this.step;return this.go(t,!1),this.best=Math.max(0,t-1),this.before=0,this.mean=1/60,this.settled=!1,i}feel(e,t){if(this.mean+=(e-this.mean)*.05,this.since+=e,this.settled)return!1;if(this.slow=this.mean>1/50?this.slow+e:0,this.well=this.mean<1/56?this.well+e:0,this.slow>(this.mean>1/35?.5:1.2)&&this.since>1.5){if(this.climbed&&this.since<12&&(this.best=this.step+1),!this.before||this.step<=this.from)this.from=this.step,this.before=this.mean;else if(this.area(this.step)<.6*this.area(this.from)&&this.mean>this.before*.93)return this.settled=!0,this.go(this.from,!0);let i=this.step;const s=this.list.length-1;for(;i<s&&(i===this.step||this.area(i)*this.mean>this.area(this.step)*1/52);)i++;if(i!==this.step)return this.go(i,!1)}return t&&this.well>6&&this.step>this.best?(this.before=0,this.go(this.step-1,!0)):!1}area(e){return this.list[e].fine**2*(this.list[e].plain?.85:1)}go(e,t){return this.step=e,this.climbed=t,this.slow=this.well=this.since=0,!0}}const rS="./",ep=new URLSearchParams(location.search),tp=matchMedia("(pointer: coarse)").matches,Ns=new Ex({antialias:!1,powerPreference:"high-performance"});document.body.append(Ns.domElement);const Jt=new $y,Ct=new nS(Ns,4,tp?28:48),eu=()=>Math.min(devicePixelRatio,2),Mi=new sS(iS(eu(),tp)),xr=()=>{Ct.resize(innerWidth,innerHeight,eu(),Mi.now.fine),Ct.forest.plain=Mi.now.plain,Ct.lake&&(Ct.lake.plain=Mi.now.plain)};addEventListener("resize",xr);xr();const tu=ep.has("still");let Gi=performance.now(),gf=0,nl=0,il=0;const aS=n=>{const e=Math.min(.1,(n-Gi)/1e3);Gi=n,gf+=e,nl+=(.12+.88*Jt.grown-nl)*(1-Math.exp(-e*1.8)),il+=((Jt.near?1:0)-il)*(1-Math.exp(-e*5)),Ct.seed.charge=Math.min(1,Math.max(0,Ct.seed.charge+(Jt.leaving?e/1.4:Jt.holding?e/2.8:-e*1.6))),Ct.seed.hand.set(Jt.hand.x,Jt.hand.y),Ct.wait(gf,nl,il)};tu||Ct.first().then(()=>{Gi=performance.now(),Ns.setAnimationLoop(aS)});Jt.onTouch=()=>{Ct.touched(),Ye.core.resume().then(()=>{St(Ye.hand.stone,1,-9),St(Ye.hand.knock,.6,-14),(Jt.leaving||Jt.holding)&&pc()})};const pc=()=>{Ye.charge.cells.activeVoices.value===0&&Ye.charge.trigger({offset:1.8})};try{let n=0,e=0;const t=()=>Jt.progress(n*.225+e/12*.225);await Promise.all([Sy((i,s)=>{n=i/s,t()}),Ct.load(rS,()=>{e++,t()})]),tu||(await Ct.warm(i=>Jt.progress(.45+.52*i)),Mi.begin(await Ct.measure(),eu()),xr(),Jt.progress(1))}catch(n){throw Jt.fail("the light did not catch — please reload"),n}Ct.lake.plain=Mi.now.plain;const oS=Xy(Ct,Ns.domElement);Object.assign(window,{__show:{at:n=>Ct.draw(n),show:Ct,engine:Ye,renderer:Ns,quality:Mi,post:Ct.post,songTime:Xd,startSong:qd},__ready:!0});if(tu)Jt.remove();else{Jt.onHold=t=>{t?Ye.core.resume().then(()=>{Jt.holding&&pc()}):Ye.charge.stopAll()},by(Ct.chamber.which,Ct.chamber.verse.lines.length),await Jt.ready();const n=Number(ep.get("t")??0);await Ye.core.resume(),n||(pc(),await new Promise(t=>setTimeout(t,550))),await qd(n,n?.4:1.9),Ye.charge.stopAll(),Gi=performance.now();let e=!1;Ns.setAnimationLoop(t=>{const i=Math.min(.1,(t-Gi)/1e3),s=Gi;Gi=t,oS(i);const r=Xd(),a=r>=Se.black+.2&&r<Se.chamber;a!==e&&(e=a,Mi.enter(a)&&xr()),Ct.draw(r),!(document.hidden||t-s>400)&&Mi.feel(i,Ct.post.look.white>.9||Ct.post.look.black>.97)&&xr()})}
